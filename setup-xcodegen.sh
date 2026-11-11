#!/bin/bash
# Instala xcodegen SIN Homebrew (binario precompilado de 4 MB)
# v2: maneja el caso de que el zip extraiga una CARPETA con el binario dentro.
set -e

VER="2.46.0"
URL="https://github.com/yonaskolb/XcodeGen/releases/download/${VER}/xcodegen.zip"
DEST="$HOME/.local/bin"
TMP="/tmp/xcodegen-install-$$"

echo "==> 1/5  Preparando"
mkdir -p "$DEST" "$TMP"

echo "==> 2/5  Descargando xcodegen ${VER} (4 MB)"
curl -fL --progress-bar -o "$TMP/xcodegen.zip" "$URL"

echo "==> 3/5  Extrayendo"
unzip -q -o "$TMP/xcodegen.zip" -d "$TMP"

echo "        Buscando el ejecutable..."
BIN="$(find "$TMP" -type f -name 'xcodegen' -perm -u+x | head -1)"
if [ -z "$BIN" ]; then
  # Algunos zip pierden el bit de ejecucion: buscar por nombre sin filtro
  BIN="$(find "$TMP" -type f -name 'xcodegen' | head -1)"
fi

if [ -z "$BIN" ]; then
  echo "ERROR: no se encontro ningun ejecutable 'xcodegen'"
  echo "Contenido extraido:"
  find "$TMP" -maxdepth 3 | sed 's|^|  |'
  exit 1
fi
echo "        encontrado: ${BIN#$TMP/}"

echo "==> 4/5  Instalando en ${DEST}"
mv -f "$BIN" "$DEST/xcodegen"
chmod +x "$DEST/xcodegen"
rm -rf "$TMP"

echo "==> 5/5  Configurando PATH en ~/.zshrc"
if ! grep -q 'HOME/.local/bin' "$HOME/.zshrc" 2>/dev/null; then
  printf '\n# xcodegen / binarios locales\nexport PATH="$HOME/.local/bin:$PATH"\n' >> "$HOME/.zshrc"
  echo "    PATH anadido a ~/.zshrc"
else
  echo "    PATH ya estaba configurado"
fi

echo
echo "===== RESULTADO ====="
"$DEST/xcodegen" --version
echo
echo "Ruta: $DEST/xcodegen"
echo
echo "Abre una Terminal NUEVA (o ejecuta: source ~/.zshrc)"
echo "para que 'xcodegen' este en el PATH."
