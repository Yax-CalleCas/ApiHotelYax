#!/bin/bash
# Repara la instalacion de xcodegen: instala binario + share/xcodegen/SettingPresets
# xcodegen busca SettingPresets en ../share/xcodegen relativo al binario.
set -e

VER="2.46.0"
URL="https://github.com/yonaskolb/XcodeGen/releases/download/${VER}/xcodegen.zip"
PREFIX="$HOME/.local"
TMP="/tmp/xcodegen-fix-$$"

echo "==> 1/6  Preparando"
mkdir -p "$PREFIX/bin" "$PREFIX/share"
rm -rf "$TMP"; mkdir -p "$TMP"

echo "==> 2/6  Descargando xcodegen ${VER}"
curl -fL --progress-bar -o "$TMP/xcodegen.zip" "$URL"

echo "==> 3/6  Extrayendo"
unzip -q -o "$TMP/xcodegen.zip" -d "$TMP"

BIN="$(find "$TMP" -type f -name 'xcodegen' -path '*/bin/*' | head -1)"
[ -z "$BIN" ] && BIN="$(find "$TMP" -type f -name 'xcodegen' | head -1)"
SHARE="$(find "$TMP" -type d -name 'SettingPresets' | head -1)"

if [ -z "$BIN" ]; then echo "ERROR: binario no encontrado"; exit 1; fi
if [ -z "$SHARE" ]; then echo "ERROR: SettingPresets no encontrado"; exit 1; fi

echo "        binario        : ${BIN#$TMP/}"
echo "        SettingPresets : ${SHARE#$TMP/}"

echo "==> 4/6  Instalando binario en ${PREFIX}/bin"
rm -f "$PREFIX/bin/xcodegen"
cp -f "$BIN" "$PREFIX/bin/xcodegen"
chmod +x "$PREFIX/bin/xcodegen"

echo "==> 5/6  Instalando SettingPresets en ${PREFIX}/share/xcodegen"
rm -rf "$PREFIX/share/xcodegen"
mkdir -p "$PREFIX/share/xcodegen"
cp -R "$SHARE" "$PREFIX/share/xcodegen/SettingPresets"

rm -rf "$TMP"

echo "==> 6/6  Verificando"
echo
echo "===== RESULTADO ====="
"$PREFIX/bin/xcodegen" --version
echo
echo "Binario:  $PREFIX/bin/xcodegen"
echo "Settings: $PREFIX/share/xcodegen/SettingPresets"
ls "$PREFIX/share/xcodegen/SettingPresets" | head -6
echo
echo "Ahora regenera el proyecto:"
echo "  cd \"/Volumes/VMware Shared Folders/hotel/ios-hotel\""
echo "  rm -rf HotelApp.xcodeproj"
echo "  xcodegen generate"
