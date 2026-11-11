#!/bin/bash
# Sincroniza el codigo desde la carpeta compartida (editado en Windows)
# hacia la copia local de macOS, y regenera el proyecto.
#
# Uso normal:
#   bash "/Volumes/VMware Shared Folders/hotel/sync-desde-share.sh"
#
# Uso inverso (subir cambios hechos en Xcode al host):
#   bash "/Volumes/VMware Shared Folders/hotel/sync-desde-share.sh --subir"
set -e

SHARE="/Volumes/VMware Shared Folders/hotel/ios-hotel"
LOCAL="$HOME/Proyectos/ios-hotel"

if [ ! -d "$LOCAL" ]; then
  echo "ERROR: no existe $LOCAL"
  echo "Ejecuta primero: preparar-proyecto-local.sh"
  exit 1
fi

if [ "$1" = "--subir" ]; then
  echo "==> Subiendo de macOS -> Windows"
  echo "    Origen : $LOCAL"
  echo "    Destino: $SHARE"
  echo
  rsync -av --exclude 'HotelApp.xcodeproj' --exclude '.DS_Store' --exclude 'DerivedData' \
    "$LOCAL/" "$SHARE/"
  echo
  echo "Listo. Cambios copiados a la carpeta compartida."
  exit 0
fi

echo "==> Bajando de Windows -> macOS"
echo "    Origen : $SHARE"
echo "    Destino: $LOCAL"
echo
rsync -av --exclude 'HotelApp.xcodeproj' --exclude '.DS_Store' \
  "$SHARE/HotelApp/" "$LOCAL/HotelApp/"
cp -f "$SHARE/project.yml" "$LOCAL/project.yml"

echo
echo "==> Regenerando proyecto"
cd "$LOCAL"
rm -rf HotelApp.xcodeproj
xcodegen generate

echo
echo "Listo. Reabre el proyecto si Xcode lo tenia abierto:"
echo "  open \"$LOCAL/HotelApp.xcodeproj\""
