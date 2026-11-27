#!/bin/bash
# Prepara una copia local de ios-hotel y genera el .xcodeproj.
# HGFS (carpeta compartida) no soporta crear bundles .xcodeproj -> I/O error.
set -e

SHARE="/Volumes/VMware Shared Folders/hotel/ios-hotel"
LOCAL="$HOME/Proyectos/ios-hotel"

echo "=== HotelPMS iOS - copia local ==="
echo "Origen : $SHARE"
echo "Destino: $LOCAL"
echo

if [ ! -d "$SHARE" ]; then
  echo "ERROR: no se encuentra la carpeta compartida."
  echo "Comprueba: ls \"/Volumes/VMware Shared Folders\""
  exit 1
fi

if [ ! -d "$SHARE/HotelApp" ]; then
  echo "ERROR: $SHARE no parece el proyecto (falta HotelApp/)"
  exit 1
fi

mkdir -p "$HOME/Proyectos"

if [ -d "$LOCAL" ]; then
  echo "==> Ya existe $LOCAL"
  echo "    Se actualiza solo el codigo fuente (HotelApp/ y project.yml)."
  echo "    El .xcodeproj existente se conserva."
  echo
  rsync -a --delete "$SHARE/HotelApp/" "$LOCAL/HotelApp/"
  cp -f "$SHARE/project.yml" "$LOCAL/project.yml"
else
  echo "==> Copiando proyecto completo al disco local"
  rsync -a --exclude 'HotelApp.xcodeproj' "$SHARE/" "$LOCAL/"
fi

echo "==> Generando .xcodeproj en local"
cd "$LOCAL"

# Package.resolved vive dentro del .xcodeproj. Si se borra sin respaldo, Xcode
# pierde las versiones fijadas y aparecen los 5 "Missing package product"
# (FirebaseCore, FirebaseAuth, FirebaseAnalytics, FirebaseCrashlytics,
# FacebookLogin). Se respalda y se restaura alrededor de xcodegen.
RESOLVED_REL="project.xcworkspace/xcshareddata/swiftpm/Package.resolved"
BACKUP="$HOME/Proyectos/.hotel-Package.resolved.json"

if [ -f "HotelApp.xcodeproj/$RESOLVED_REL" ]; then
  cp -f "HotelApp.xcodeproj/$RESOLVED_REL" "$BACKUP"
  echo "    Package.resolved respaldado"
fi

rm -rf HotelApp.xcodeproj
xcodegen generate

if [ -f "$BACKUP" ]; then
  mkdir -p "HotelApp.xcodeproj/project.xcworkspace/xcshareddata/swiftpm"
  cp -f "$BACKUP" "HotelApp.xcodeproj/$RESOLVED_REL"
  echo "    Package.resolved restaurado"
fi

echo
echo "===== RESULTADO ====="
ls -d "$LOCAL/HotelApp.xcodeproj" >/dev/null 2>&1 \
  && echo "OK: $LOCAL/HotelApp.xcodeproj" \
  || { echo "ERROR: no se creo el .xcodeproj"; exit 1; }
echo
echo "Abrir con:"
echo "  open \"$LOCAL/HotelApp.xcodeproj\""
echo
echo "Trabajar siempre en: $LOCAL"
echo "Cuando edites desde Windows, sincroniza con:"
echo "  bash \"/Volumes/VMware Shared Folders/hotel/sync-desde-share.sh\""
