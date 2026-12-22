#!/bin/sh
# Roda todos os cenários e compara com o esperado. Uso: sh tests/rodar.sh   (Node 18+)
# Pra aceitar uma mudança de sugestão: sh tests/rodar.sh --atualizar
cd "$(dirname "$0")" && node build.js || exit 1
falhou=0
for f in cenarios/*.js; do
  n=$(basename "$f" .js); echo "=== $n"
  node "$f" > ".build/$n.txt" 2>&1 || { echo "ERRO ao rodar"; cat ".build/$n.txt"; exit 1; }
  if [ "$1" = "--atualizar" ]; then cp ".build/$n.txt" "cenarios/$n.esperado.txt"
  elif [ -f "cenarios/$n.esperado.txt" ]; then diff -u --strip-trailing-cr "cenarios/$n.esperado.txt" ".build/$n.txt" || falhou=1
  fi
done
[ $falhou = 0 ] && echo "OK: todos iguais ao esperado" || { echo "MUDOU: veja as diferenças acima"; exit 1; }
