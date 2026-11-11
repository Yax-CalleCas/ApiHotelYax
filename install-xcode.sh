#!/bin/bash
# Instala Xcode 16.2 desde el .xip dejado en la carpeta compartida.
# v3: quitado 'xip --check' (no existe en macOS). xip verifica la firma
#     internamente durante --expand.
set -e

SHARE="/Volumes/VMware Shared Folders/hotel"

# --- Localizar el .xip ---
XIP=""
for f in \
  "$SHARE/Xcode_16.2.xip" \
  "$SHARE/_xcode-tmp/Xcode_16.2.xip" \
  "$HOME/Downloads/Xcode_16.2.xip"
do
  if [ -f "$f" ]; then XIP="$f"; break; fi
done

if [ -z "$XIP" ]; then
  echo "ERROR: no se encontro Xcode_16.2.xip"
  exit 1
fi

echo "=== Instalador de Xcode 16.2 ==="
echo "Origen : $XIP"
echo "Tamano : $(du -h "$XIP" | cut -f1)"
echo
echo "Disco antes de empezar:"
df -h / | tail -1
echo

# --- 1. Copiar al disco local ---
DEST_XIP="$HOME/Downloads/Xcode_16.2.xip"
if [ "$XIP" != "$DEST_XIP" ]; then
  if [ -f "$DEST_XIP" ]; then
    echo "==> 1/5  Ya existe copia local, se reutiliza"
  else
    echo "==> 1/5  Copiando .xip al disco local (~2.8 GB)"
    mkdir -p "$HOME/Downloads"
    cp -f "$XIP" "$DEST_XIP" || { echo "ERROR: fallo la copia"; exit 1; }
  fi
else
  echo "==> 1/5  .xip ya esta en local"
fi
echo "         $(du -h "$DEST_XIP" | cut -f1) listos"

# --- 2. Comprobar tamano minimo (sanity check) ---
echo
echo "==> 2/5  Comprobando integridad basica"
SZ=$(stat -f%z "$DEST_XIP")
if [ "$SZ" -lt 2900000000 ]; then
  echo "ERROR: el .xip pesa solo $SZ bytes (esperado ~2969 millones)"
  echo "La descarga esta incompleta. Vuelve a descargarlo."
  exit 1
fi
echo "         tamano correcto: $SZ bytes"

# --- 3. Expandir (aqui xip verifica la firma) ---
echo
echo "==> 3/5  Expandiendo (~12 GB, 15-30 min)"
echo "         xip verifica la firma mientras expande."
echo "         NO muestra progreso. Vigilar desde otra Terminal con:"
echo "           du -sh ~/Downloads/Xcode.app"
echo
cd "$HOME/Downloads"
rm -rf "$HOME/Downloads/Xcode.app"
if ! xip --expand "$DEST_XIP"; then
  echo
  echo "ERROR: xip fallo. La descarga esta corrupta o la firma no valida."
  echo "Vuelve a descargar el .xip desde developer.apple.com"
  exit 1
fi

if [ ! -d "$HOME/Downloads/Xcode.app" ]; then
  echo "ERROR: no se creo Xcode.app"
  exit 1
fi
echo "         expandido: $(du -sh "$HOME/Downloads/Xcode.app" | cut -f1)"

# --- 4. Instalar ---
echo
echo "==> 4/5  Moviendo a /Applications (pide tu contrasena)"
sudo rm -rf /Applications/Xcode.app
sudo mv "$HOME/Downloads/Xcode.app" /Applications/

# --- 5. Configurar ---
echo
echo "==> 5/5  Configurando xcode-select + licencia + componentes"
sudo xcode-select --switch /Applications/Xcode.app
sudo xcodebuild -license accept
echo
echo "Instalando componentes adicionales (5-15 min)..."
sudo xcodebuild -runFirstLaunch

echo
echo "===== RESULTADO ====="
xcodebuild -version
echo
echo "xcode-select: $(xcode-select -p)"
echo
echo "Disco despues:"
df -h / | tail -1
echo
echo "Para recuperar 2.8 GB:"
echo "  rm -f \"$DEST_XIP\""
echo
echo "Siguiente: generar el proyecto"
echo "  cd \"$SHARE/ios-hotel\" && xcodegen generate"
