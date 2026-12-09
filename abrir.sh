#!/usr/bin/env bash
# Abre a Central de Missões pelo servidor local.
# Necessário porque o YouTube bloqueia o player quando a página é aberta direto do disco (file://).
cd "$(dirname "$0")" || exit 1

PORT=8000
while command -v ss >/dev/null 2>&1 && ss -ltn | grep -q ":${PORT} "; do PORT=$((PORT+1)); done

python3 -m http.server "$PORT" >/dev/null 2>&1 &
PID=$!
sleep 1

URL="http://localhost:${PORT}/index.html"
echo "✅ Central de Missões: $URL"

if command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$URL" >/dev/null 2>&1 &
elif command -v firefox >/dev/null 2>&1; then
  firefox "$URL" >/dev/null 2>&1 &
elif command -v google-chrome >/dev/null 2>&1; then
  google-chrome "$URL" >/dev/null 2>&1 &
fi

echo "Para encerrar o servidor: kill $PID"
