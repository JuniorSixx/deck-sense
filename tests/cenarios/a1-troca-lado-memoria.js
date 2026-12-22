const fs = require('fs'), path = require('path');

let bodyClick = null;
const dummy = () => ({
  style: {}, classList: { toggle() {}, add() {} }, addEventListener() {}, textContent: '', innerHTML: '',
  querySelector: () => dummy(), querySelectorAll: () => [], appendChild() {}, getBoundingClientRect: () => ({}),
});
const bodyEl = {
  ...dummy(),
  addEventListener(ev, fn) { if (ev === 'click') bodyClick = fn; },
};
const rootEl = {
  innerHTML: '',
  querySelector(sel) { return sel === '.b' ? bodyEl : dummy(); },
  querySelectorAll: () => [],
};

global.window = globalThis;
global.addEventListener = () => {};
global.removeEventListener = () => {};
global.document = {
  createElement: () => ({ ...dummy(), attachShadow: () => rootEl }),
  querySelector: () => null, querySelectorAll: () => [], body: dummy(), documentElement: dummy(),
};
global.getComputedStyle = () => ({ fontFamily: '' });
const store = {};
global.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; } };
performance.getEntriesByType = () => [];

eval(fs.readFileSync(path.join(__dirname, '..', '.build', 'test.js'), 'utf8'));
const { S } = window.__DA_TEST();
for (const c of JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'cards.json'), 'utf8'))) S.byCode.set(+c.id, c);

const L = { DECK: 1, HAND: 2, MZONE: 4, SZONE: 8, GRAVE: 16 };
const MIRROR = 44095762;
const F = {
  '0:8': [{ code: MIRROR, position: 10, attack: 0, defense: 0, level: 0, isPublic: false }, null, null, null, null],
  '0:4': [null, null, null, null, null], '1:4': [null, null, null, null, null], '1:8': [null, null, null, null, null],
  '0:16': [], '1:16': [], '0:32': [], '1:32': [], '0:2': [], '1:2': [], '0:1': [], '1:1': [], '0:64': [], '1:64': [],
};
S.duel = {}; S.turn = 4; S.turnPlayer = 0; S.phase = 4;
S.lib = {
  duelQueryLocation: (d, { controller, location }) => F[controller + ':' + location] || [],
  duelQueryField: () => ({
    players: [
      { lp: 8000, deck_size: 30, hand_size: 4, grave_size: 0, banish_size: 0, extra_size: 15 },
      { lp: 8000, deck_size: 30, hand_size: 4, grave_size: 0, banish_size: 0, extra_size: 15 },
    ],
    chain: [],
  }),
};

// 1) Usuário clica por engano em Jogador 1 (lado 0)
const clickSide = (n) => bodyClick({ target: { closest: (sel) => (sel === '[data-me]' ? { dataset: { me: String(n) } } : null) } });
clickSide(0);
// Oponente (jogador 0) baixa Mirror Force da própria mão: não deve entrar em oppMem
window.__DA_MSG({ type: 50, card: MIRROR, from: { controller: 0, location: L.HAND, sequence: 0, position: 10 }, to: { controller: 0, location: L.SZONE, sequence: 0, position: 10 } });
console.log('oppMem_apos_baixar_propria_mao:', S.oppMem.size);

// Simula estado acumulado do lado errado
S.oppMem.set('0:8:0', { code: MIRROR, up: false, turn: 4 });
S.oppSeen.set(MIRROR, { n: 1, how: 'mostrou' });
S.equips = [{ eq: { controller: 0, sequence: 0 }, tg: { controller: 0, sequence: 0 } }];
S.attackCount.set('0:0', 1);
S.attackedSeqs.add('0:0');
S.attacker = { controller: 0, sequence: 0, code: 58820853 };
S.myAct = 5318639;
S.state = { dummy: true };

// 2) Usuário corrige clicando em Jogador 2 (lado 1)
clickSide(1);
console.log('limpou_estado_ao_trocar:', JSON.stringify({
  oppMem: S.oppMem.size,
  oppSeen: S.oppSeen.size,
  state: S.state,
  equips: S.equips.length,
  attackCount: S.attackCount.size,
  attackedSeqs: S.attackedSeqs.size,
  attacker: S.attacker,
  myAct: S.myAct,
}));

const st = window.__DA_READ();
const snap = window.__DA_SNAP(st, { type: 11, player: 1 });
console.log('baixada_oponente_escondida:', JSON.stringify(st.players[0].spells[0]));
console.log('snapshot_sem_vazamento:', JSON.stringify(snap.state.players[0].spells[0]));

// 3) Carta da minha mão indo virada pro campo do oponente continua sendo lembrada
window.__DA_MSG({ type: 50, card: MIRROR, from: { controller: 1, location: L.HAND, sequence: 0, position: 10 }, to: { controller: 0, location: L.SZONE, sequence: 1, position: 10 } });
console.log('minha_carta_pro_campo_dele_lembrada:', S.oppMem.has('0:8:1'));
process.exit(0);
