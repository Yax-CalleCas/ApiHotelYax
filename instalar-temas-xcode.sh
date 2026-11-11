#!/bin/bash
# Instala temas de color para el editor de Xcode.
# Los temas van a: ~/Library/Developer/Xcode/UserData/FontAndColorThemes/
set -e

THEMES="$HOME/Library/Developer/Xcode/UserData/FontAndColorThemes"
TMP="/tmp/xcthemes-$$"
mkdir -p "$THEMES" "$TMP"

echo "=== Temas para Xcode ==="
echo "Destino: $THEMES"
echo

bajar() {
  # $1 = url, $2 = nombre final
  local url="$1" nombre="$2"
  if [ -f "$THEMES/$nombre" ]; then
    echo "  ya existe: $nombre"
    return
  fi
  if curl -fsSL -o "$THEMES/$nombre" "$url"; then
    echo "  OK: $nombre"
  else
    echo "  FALLO: $nombre"
    rm -f "$THEMES/$nombre"
  fi
}

echo "==> Dracula (purpura, muy popular)"
bajar "https://raw.githubusercontent.com/dracula/xcode/master/Dracula.xccolortheme" "Dracula.xccolortheme"
bajar "https://raw.githubusercontent.com/dracula/xcode/master/Alucard.xccolortheme" "Alucard.xccolortheme"

echo "==> One Dark / One Light (Atom, sobrio y elegante)"
bajar "https://raw.githubusercontent.com/bojan/xcode-one/master/One%20(Dark).xccolortheme" "One (Dark).xccolortheme"
bajar "https://raw.githubusercontent.com/bojan/xcode-one/master/One%20(Light).xccolortheme" "One (Light).xccolortheme"

echo "==> Nord (azul artico, muy limpio)"
bajar "https://raw.githubusercontent.com/nordtheme/xcode/main/src/Nord.xccolortheme" "Nord.xccolortheme"

rm -rf "$TMP"

echo
echo "===== INSTALADOS ====="
ls -1 "$THEMES" 2>/dev/null | sed 's/^/  /'
echo
echo "Para activarlos en Xcode:"
echo "  1. Xcode > Settings (Cmd+,)"
echo "  2. Pestana 'Theming'  (en Xcode 16)  o  'Fonts & Colors' (Xcode 15-)"
echo "  3. Elige el tema en la lista de la izquierda"
echo
echo "Si no aparecen: cierra Xcode y vuelve a abrirlo."
echo
echo "Para ajustar el tamano de letra: en el mismo panel,"
echo "boton 'Font' o el campo 'Size'."
