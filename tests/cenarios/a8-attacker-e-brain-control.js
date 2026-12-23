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

const C = (c) => S.byCode.get(c);
const mon = (code, seq, o = {}) => ({ seq, faceup: true, atkPos: true, known: true, code, atk: +C(code).atk, def: +C(code).def, level: +C(code).level, ...o });
const show = (t) => { console.log('\n### ' + t); console.log(window.__DA_SUG(S.state).join('\n')); };

const SANGAN = 26202165, STARDUST = 44508094, CYBER = 70095154, BRAIN = 87910978;
S.me = 1; S.meConfirmed = true; S.turn = 4; S.turnPlayer = 1; S.duel = {}; S.phase = 8;

// 1) Ataque na Battle Phase marca S.attacker; NEW_PHASE fora da Batalha, NEW_TURN e SEL_IDLE limpam
S.attacker = { controller: 1, sequence: 0, code: SANGAN };
window.__DA_MSG({ type: 41, phase: 256 }); // NEW_PHASE Main 2
console.log('apos_NEW_PHASE_M2:', S.attacker);

S.attacker = { controller: 1, sequence: 0, code: SANGAN };
window.__DA_MSG({ type: 40, player: 0 }); // NEW_TURN
console.log('apos_NEW_TURN:', S.attacker);

S.attacker = { controller: 1, sequence: 0, code: SANGAN };
window.__DA_MSG({ type: 11, player: 1 }); // SEL_IDLE
console.log('apos_SEL_IDLE:', S.attacker);

// 2) Brain Control na Main Phase escolhendo alvo em SEL_CARD (mesmo se S.attacker ainda estivesse sujo!)
S.turnPlayer = 1; S.phase = 4;
S.attacker = { controller: 1, sequence: 0, code: SANGAN };
S.myAct = BRAIN;
S.state = { players: [
  { lp: 8000, monsters: [mon(CYBER, 0), mon(STARDUST, 1)], spells: [], grave: [], removed: [] },
  { lp: 8000, monsters: [mon(SANGAN, 0)], spells: [], grave: [], removed: [], hand: [], deck: [], extra: [] },
], chain: [] };
S.prompt = {
  type: 15, player: 1, min: 1, max: 1,
  selects: [
    { controller: 0, location: 4, sequence: 0, code: CYBER },
    { controller: 0, location: 4, sequence: 1, code: STARDUST },
  ],
};
show('Brain Control em SEL_CARD: escolhe Stardust, nao sequestrado por S.attacker');

// 3) Ataque real na Battle Phase sem S.myAct continua escolhendo alvo do ataque
S.phase = 16; S.myAct = null; S.attacker = { controller: 1, location: 4, sequence: 0, code: STARDUST };
S.state.players[1].monsters = [mon(STARDUST, 0)];
show('Ataque real na Battle Phase sem S.myAct');
process.exit(0);
