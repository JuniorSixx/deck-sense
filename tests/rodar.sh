#!/bin/sh
# Roda todos os cenários. Uso: sh tests/rodar.sh   (precisa de Node 18+)
cd "$(dirname "$0")" && node build.js || exit 1
for f in cenarios/*.js; do echo "=== $f"; node "$f" > ".build/$(basename "$f" .js).txt" 2>&1 || { echo "FALHOU"; cat ".build/$(basename "$f" .js).txt"; exit 1; }; done
diff -u cenarios/geral.esperado.txt .build/geral.txt && echo "OK: geral igual ao esperado"
