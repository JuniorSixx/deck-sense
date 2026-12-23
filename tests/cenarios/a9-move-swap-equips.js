const fs = require('fs'), path = require('path');
const el = () => ({ style: {}, classList: { toggle() {} }, addEventListener() {}, textContent: '', innerHTML: '', querySelector: () => el(), querySelectorAll: () => [], appendChild() {}, getBoundingClientRect: () => ({}) });
global.window = globalThis; global.addEventListener = () => {}; global.removeEventListener = () => {};
global.document = { createElement: () => ({ ...el(), attachShadow: () => el() }), querySelector: () => null, querySelectorAll: () => [], body: el(), documentElement: el() };
global.getComputedStyle = () => ({ fontFamily: '' });
const store = {}; global.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; } };
performance.getEntriesByType = () => [];
eval(fs.readFileSync(path.join(__dirname, '..', '.build', 'test.js'), 'utf8'));
const { S } = window.__DA_TEST();
for (const c of JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'cards.json'), 'utf8'))) S.byCode.set(+c.id, c);

const L = { MZONE: 4, SZONE: 8, GRAVE: 16 };
S.me = 1; S.meConfirmed = true; S.turn = 4; S.turnPlayer = 1; S.duel = {}; S.phase = 4;

// 1) MOVE de MZONE para MZONE (ex.: Brain Control): atualiza alvo em S.equips sem perder a ligacao
S.equips = [{ eq: { controller: 0, sequence: 0 }, tg: { controller: 0, sequence: 1 } }];
window.__DA_MSG({ type: 50, card: 70095154, from: { controller: 0, location: L.MZONE, sequence: 1, position: 1 }, to: { controller: 1, location: L.MZONE, sequence: 2, position: 1 } });
console.log('move_mzone_mzone_equip:', JSON.stringify(S.equips));
console.log('move_mzone_mzone_borrowed:', [...S.borrowed]);

// 2) MOVE de MZONE para GRAVE continua removendo o equipamento
window.__DA_MSG({ type: 50, card: 70095154, from: { controller: 1, location: L.MZONE, sequence: 2, position: 1 }, to: { controller: 0, location: L.GRAVE, sequence: 0, position: 1 } });
console.log('move_mzone_grave_equip:', S.equips.length);

// 3) SWAP entre jogadores (Creature Swap): troca alvos em S.equips, zera attackCount/attackedSeqs e limpa borrowed
S.equips = [
  { eq: { controller: 1, sequence: 0 }, tg: { controller: 1, sequence: 0 } },
  { eq: { controller: 0, sequence: 1 }, tg: { controller: 0, sequence: 2 } },
];
S.attackCount = new Map([['1:0', 2], ['0:2', 1]]);
S.attackedSeqs = new Set(['1:0', '0:2']);
S.borrowed = new Set([0]);
window.__DA_MSG({
  type: 55,
  card1: { controller: 1, location: L.MZONE, sequence: 0 },
  card2: { controller: 0, location: L.MZONE, sequence: 2 },
});
console.log('swap_entre_jogadores_equips:', JSON.stringify(S.equips));
console.log('swap_entre_jogadores_ataques:', S.attackCount.size, S.attackedSeqs.size);
console.log('swap_entre_jogadores_borrowed:', [...S.borrowed]);

// 4) SWAP entre duas zonas do mesmo jogador: borrowed acompanha a zona
S.borrowed = new Set([1]);
window.__DA_MSG({
  type: 55,
  card1: { controller: 1, location: L.MZONE, sequence: 1 },
  card2: { controller: 1, location: L.MZONE, sequence: 3 },
});
console.log('swap_mesmo_jogador_borrowed:', [...S.borrowed]);

// 5) SWAP defensivo sem card1/card2 nao lanca erro
window.__DA_MSG({ type: 55 });
window.__DA_MSG({ type: 55, card1: {} });
console.log('swap_defensivo_ok:', true);
process.exit(0);
