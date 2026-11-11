#!/bin/bash
# Diagnostico de conexion del iPhone con Xcode dentro de la VM.
# Ejecutar en Terminal de macOS con el iPhone conectado.

echo "===== 1. USB (el iPhone llega a macOS?) ====="
system_profiler SPUSBDataType 2>/dev/null \
  | grep -A 6 -i "iphone" \
  | grep -E "iPhone|Product ID|Serial Number" \
  || echo "  NO se detecta iPhone por USB"

echo
echo "===== 2. Dispositivos vistos por CoreDevice ====="
xcrun devicectl list devices 2>/dev/null || echo "  devicectl fallo"

echo
echo "===== 3. Servicios de emparejamiento ====="
ps aux | grep -E "remotepairingd|CoreDeviceService|usbmuxd" | grep -v grep \
  | awk '{print "  " $11}' || echo "  ninguno"

echo
echo "===== 4. Procesos de Xcode/DDI ====="
pgrep -fl "CoreDevice|remotepairing" | sed 's/^/  /' || echo "  ninguno"

echo
echo "===== 5. Puntos de montaje del DeviceSupport ====="
mount | grep -i "Developer" || echo "  ningun DDI montado"

echo
echo "===== 6. Runtime del simulador (referencia) ====="
xcrun simctl runtime list 2>/dev/null | head -3

echo
echo "===== FIN ====="
