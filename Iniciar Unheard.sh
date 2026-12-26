#!/usr/bin/env bash
# Lanzador local de Unheard v2.1.0
# Evita el Error 153 de YouTube al servir la app sobre http://127.0.0.1 en vez de file://

set -e
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT=8765
URL="http://127.0.0.1:${PORT}/index.html"

if ! ss -ltn 2>/dev/null | grep -q ":${PORT} "; then
  python3 -m http.server "${PORT}" --bind 127.0.0.1 --directory "${DIR}" >/dev/null 2>&1 &
  SERVER_PID=$!
  sleep 0.4
fi

echo "Unheard v2.1.0 activo en: ${URL}"
xdg-open "${URL}" >/dev/null 2>&1 || true

if [ -n "${SERVER_PID:-}" ]; then
  echo "Servidor local ejecutándose (PID ${SERVER_PID}). Cierra esta ventana o pulsa Ctrl+C cuando termines."
  wait "${SERVER_PID}"
fi
