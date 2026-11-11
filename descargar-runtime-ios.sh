#!/bin/bash
# Lanza en SEGUNDO PLANO la descarga del runtime de iOS 18.2.
# Sobrevive al cierre de la Terminal (nohup). Log en ~/runtime-download.log
LOG="$HOME/runtime-download.log"

if pgrep -f "downloadPlatform" >/dev/null 2>&1; then
  echo "Ya hay una descarga en curso. Progreso:"
  tail -5 "$LOG" 2>/dev/null
  exit 0
fi

echo "=== Descarga del runtime iOS ==="
echo "Log: $LOG"
echo "Vigilar con:"
echo "  tail -f $LOG"
echo "  xcrun simctl runtime list"
echo

nohup xcodebuild -downloadPlatform iOS > "$LOG" 2>&1 &
echo "Lanzado en segundo plano (PID $!)."
echo
echo "Puedes cerrar esta Terminal sin miedo."
echo "Cuando termine, el aviso 'iOS 18.2 Not Installed' desaparece."
