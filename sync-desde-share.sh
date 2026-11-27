#!/bin/bash
# Sincroniza el codigo desde la carpeta compartida (editado en Windows)
# hacia la copia local de macOS, y regenera el proyecto.
#
# Uso normal:
#   bash "/Volumes/VMware Shared Folders/hotel/sync-desde-share.sh"
#
# Con espejo exacto (borra en macOS lo que ya no existe en Windows):
#   bash "/Volumes/VMware Shared Folders/hotel/sync-desde-share.sh" --limpiar
#
# Uso inverso (subir cambios hechos en Xcode al host):
#   bash "/Volumes/VMware Shared Folders/hotel/sync-desde-share.sh" --subir
#
# IMPORTANTE: `xcodegen generate` sobrescribe el .xcodeproj y deja las
# dependencias SPM sin version fijada, lo que produce el error
# "Missing package product 'FirebaseCore'". Por eso aqui se respalda y se
# restaura Package.resolved y, al final, se resuelven los paquetes.
set -e

SHARE="/Volumes/VMware Shared Folders/hotel/ios-hotel"
LOCAL="$HOME/Proyectos/ios-hotel"

# Package.resolved vive dentro del .xcodeproj, que es justo lo que se borra.
RESOLVED_REL="project.xcworkspace/xcshareddata/swiftpm/Package.resolved"
BACKUP="$HOME/Proyectos/.hotel-Package.resolved.json"

if [ ! -d "$LOCAL" ]; then
  echo "ERROR: no existe $LOCAL"
  echo "Ejecuta primero: preparar-proyecto-local.sh"
  exit 1
fi

# ---------------------------------------------------------------------------
# Subida: macOS -> Windows
# ---------------------------------------------------------------------------
if [ "$1" = "--subir" ]; then
  echo "==> Subiendo de macOS -> Windows"
  echo "    Origen : $LOCAL"
  echo "    Destino: $SHARE"
  echo
  rsync -av \
    --exclude 'HotelApp.xcodeproj' \
    --exclude '._*' \
    --exclude '.DS_Store' \
    --exclude 'DerivedData' \
    --exclude 'xcuserdata' \
    "$LOCAL/" "$SHARE/"
  echo
  echo "Listo. Cambios copiados a la carpeta compartida."
  exit 0
fi

# ---------------------------------------------------------------------------
# Bajada: Windows -> macOS
# ---------------------------------------------------------------------------
echo "==> Bajando de Windows -> macOS"
echo "    Origen : $SHARE"
echo "    Destino: $LOCAL"
echo

# --delete opcional: sin el, borrar un .swift en Windows lo deja vivo en macOS
# y el archivo se sigue compilando (declaraciones duplicadas).
OPCIONES_RSYNC=(-av
  --exclude '._*'
  --exclude '.DS_Store'
  --exclude 'DerivedData'
  --exclude 'xcuserdata')

if [ "$1" = "--limpiar" ]; then
  echo "    Modo espejo: se borrara en macOS lo que no exista en Windows."
  OPCIONES_RSYNC+=(--delete)
fi

rsync "${OPCIONES_RSYNC[@]}" "$SHARE/HotelApp/" "$LOCAL/HotelApp/"
cp -f "$SHARE/project.yml" "$LOCAL/project.yml"

# ---------------------------------------------------------------------------
# Respaldo del grafo de paquetes antes de destruir el .xcodeproj
# ---------------------------------------------------------------------------
if [ -f "$LOCAL/HotelApp.xcodeproj/$RESOLVED_REL" ]; then
  cp -f "$LOCAL/HotelApp.xcodeproj/$RESOLVED_REL" "$BACKUP"
  echo "==> Package.resolved respaldado"
elif [ -f "$BACKUP" ]; then
  echo "==> Usando el Package.resolved respaldado de la sync anterior"
else
  echo "==> Aviso: no hay Package.resolved; se resolvera desde cero (tarda varios minutos)"
fi

echo
echo "==> Regenerando proyecto"
cd "$LOCAL"

if ! command -v xcodegen >/dev/null 2>&1; then
  echo "ERROR: xcodegen no esta instalado. Ejecuta: brew install xcodegen"
  exit 1
fi

rm -rf HotelApp.xcodeproj
xcodegen generate

# Restaurar las versiones exactas que ya funcionaban.
if [ -f "$BACKUP" ]; then
  mkdir -p "$LOCAL/HotelApp.xcodeproj/project.xcworkspace/xcshareddata/swiftpm"
  cp -f "$BACKUP" "$LOCAL/HotelApp.xcodeproj/$RESOLVED_REL"
  echo "==> Package.resolved restaurado"
fi

# ---------------------------------------------------------------------------
# Resolver paquetes fuera de Xcode (mensajes de error claros)
# ---------------------------------------------------------------------------
echo
echo "==> Resolviendo paquetes SPM (puede tardar varios minutos la primera vez)"
if xcodebuild -resolvePackageDependencies \
     -project HotelApp.xcodeproj \
     -scheme HotelApp >/tmp/hotel-spm.log 2>&1; then
  echo "    Paquetes OK"
  cp -f "$LOCAL/HotelApp.xcodeproj/$RESOLVED_REL" "$BACKUP" 2>/dev/null || true
else
  echo "    FALLO la resolucion de paquetes. Ultimas lineas del log:"
  tail -20 /tmp/hotel-spm.log
  echo
  echo "    Prueba: File > Packages > Reset Package Caches en Xcode,"
  echo "    o revisa la red de la VM:"
  echo "      git ls-remote https://github.com/firebase/firebase-ios-sdk >/dev/null && echo OK"
fi

echo
echo "Listo. Cierra Xcode antes de reabrirlo, y abre SIEMPRE la copia local:"
echo "  open \"$LOCAL/HotelApp.xcodeproj\""
echo
echo "No abras el .xcodeproj de /Volumes/VMware Shared Folders: rsync y el"
echo "sistema de archivos del share no soportan bien los paquetes SPM."
