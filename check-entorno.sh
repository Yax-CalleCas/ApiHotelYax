#!/bin/bash
# Diagnostico de entorno para compilar HotelPMS iOS
echo "===== SISTEMA ====="
sw_vers
echo
uname -m
echo
echo "===== ESPACIO EN DISCO ====="
df -h /
echo
echo "===== RAM ====="
sysctl -n hw.memsize | awk '{printf "%.1f GB\n", $1/1024/1024/1024}'
echo
echo "===== CPU ====="
sysctl -n machdep.cpu.brand_string
sysctl -n hw.ncpu
echo
echo "===== XCODE ====="
xcode-select -p 2>/dev/null || echo "xcode-select: NO configurado"
ls -d /Applications/Xcode*.app 2>/dev/null || echo "Xcode: NO instalado"
xcodebuild -version 2>/dev/null || echo "xcodebuild: NO disponible"
echo
echo "===== HERRAMIENTAS ====="
which git && git --version
which brew || echo "brew: NO instalado"
which xcodegen || echo "xcodegen: NO instalado"
echo
echo "===== PROYECTO (carpeta compartida) ====="
ls "/Volumes/VMware Shared Folders/hotel/ios-hotel" 2>/dev/null || echo "carpeta compartida NO accesible"
echo
echo "===== FIN ====="
