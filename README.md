# deck-sense

Assistente de duelo para o duelorigins.online (Yu-Gi-Oh!, formatos Edison e GOAT). Extensão para Chrome e Firefox.

## Atualizar

Na pasta do repositório: `git pull` e depois clique em recarregar na extensão (`chrome://extensions`). No Firefox temporário, carregue o `manifest.json` de novo em `about:debugging`.

## Sobre

Painel que aparece em cima do duelorigins.online com 4 abas:

- **Jogada**: sugere o que fazer no momento: o que invocar, o que ativar, a ordem dos ataques, quando dá letal e quando usar armadilha (por exemplo, "ele declarou ataque com Mago Negro (2500), é a hora do Mirror Force").
- **Cartas**: sua mão, seu campo e o campo do oponente, com o efeito em português (clique na carta). Quando o jogo te mostra o deck ou a mão dele, essas cartas ficam guardadas aqui, com a quantidade, e saem da lista quando aparecem no duelo.
- **Partida**: LP, deck, mão e cemitério dos dois. Mostra também a chance de cada carta vir na sua próxima compra, as cartas que o oponente já mostrou e um aviso quando o deck dele estiver acabando.
- **Deck**: lê os decks salvos no site e mostra a contagem, se o deck é válido no Edison e no GOAT, e a chance de cada carta vir na mão inicial.

O assistente lê o estado direto do motor do jogo (ocgcore) que roda na página. **Ele nunca mostra a mão nem as cartas baixadas do oponente**: só aparece o que você veria na tela. Se uma carta dele já apareceu e foi virada pra baixo de novo no mesmo lugar (Livro da Lua, Espantalho de Ferro-Velho), ele lembra qual é.

## Instalar no Chrome (ou Edge, Brave, Opera)

1. Descompacte o zip numa pasta que você não vá apagar.
2. Abra `chrome://extensions`.
3. Ligue o **Modo do desenvolvedor** (canto superior direito).
4. Clique em **Carregar sem compactação** e escolha a pasta `duel-assistant`.
5. Abra (ou recarregue) o duelorigins.online.

## Instalar no Firefox (versão 128 ou mais nova)

Teste rápido, que some quando o Firefox fecha:
1. Abra `about:debugging#/runtime/this-firefox`.
2. Clique em **Carregar extensão temporária…** e escolha o arquivo `manifest.json` da pasta.
3. Recarregue o duelorigins.online.

Pra ficar instalado de vez, o Firefox exige extensão assinada. Dá pra assinar grátis no addons.mozilla.org como "não listada" (só você usa). Outra opção é usar o Firefox Developer Edition com `xpinstall.signatures.required` = `false` em `about:config`.

## Como usar

- O painel aparece no canto direito. Dá pra arrastar pelo título e minimizar no "–".
- Ele confirma qual lado é o seu na sua primeira jogada (não antes, pra nunca mostrar a mão do oponente por engano). Se precisar escolher manualmente, use os botões **Eu sou: Jogador 1 / Jogador 2**.
- As sugestões são regras simples de jogo (comparação de ATK/DEF, contagem de cartas baixadas, texto das cartas). São um guia, não uma IA perfeita: confira sempre o texto das cartas.

## Registros (pra melhorar o assistente)

Cada duelo fica salvo **neste navegador** (no armazenamento do próprio site, nada é enviado pra lugar nenhum). Ficam guardados os últimos 30 duelos. Cada registro tem:
- data, oponente, resultado (vitória, derrota ou interrompido), LP e deck no final;
- o seu deck;
- os acontecimentos do duelo (turnos, invocações, ativações, dano);
- cada decisão sua: turno, fase, sua mão, o campo visível do oponente, as opções que você tinha, **o que o assistente sugeriu** e **o que você jogou**.

Carta escondida do oponente (mão, deck ou virada pra baixo) nunca é gravada, a não ser a que ele já tinha mostrado antes de virar de volta.

Na aba **Partida**, embaixo:
- **Baixar registros (.json)** gera o arquivo pra mandar pro Claude analisar.
- **Apagar registros** pede um segundo clique pra confirmar.

## Se o site atualizar e parar de funcionar

O assistente procura os módulos do site pelo nome (`runtime-*.js` e `main-*.js`) e pelo conteúdo. Se o site mudar muito, o painel mostra uma mensagem de erro. Aí é só me mandar o print que eu ajusto.

## Decks

A pasta `decks/` tem as listas em `.ydk`: Jinzo Top 8 (DuelingBook), Jinzo OTK, Blackwing, Quickdraw Dandywarrior, Chain Burn (Ricape, 9º no DDEV06) e Warrior Aggro (guerreiros com equipamento), mais uma variação dele com 3 Breaker pra tirar armadilha, e Flip Control (flip que destrói, travas de ataque e deck out). No site, use **Import deck** e escolha o arquivo.

## Testes

Replay de duelo real: exporte os registros na aba Partida e rode `node tests/replay.js registros.json` (ou com `--gerar-cenario tests/cenarios/x.js` pra virar teste).

Precisa do Node 18 ou mais novo. Na pasta do projeto:

```
sh tests/rodar.sh
```

Os cenários ficam em `tests/cenarios/`: turnos reais dos duelos e os casos das revisões do Cursor. Cada um é comparado com o seu `.esperado.txt`. Se uma mudança alterar alguma sugestão, aparece a diferença. Se a mudança estiver certa, rode `sh tests/rodar.sh --atualizar`.
