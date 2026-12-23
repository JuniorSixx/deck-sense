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

const CYBER = 70095154, LIMITER = 23171610;
const C = (c) => S.byCode.get(c);
const mon = (code, seq, o = {}) => ({ seq, faceup: true, atkPos: true, known: true, code, atk: +C(code).atk, def: +C(code).def, level: +C(code).level, ...o });
const H = (arr) => arr.map((c) => ({ code: c, atk: +(C(c).atk || 0), def: +(C(c).def || 0), level: +(C(c).level || 0) }));
const mk = (c, seq, loc = 2) => ({ code: c, controller: 1, location: loc, sequence: seq });
const show = (t) => { console.log('\n### ' + t); console.log(window.__DA_SUG(S.state).join('\n')); };

S.me = 1; S.meConfirmed = true; S.turn = 4; S.turnPlayer = 1; S.duel = {}; S.phase = 4;

// 1) 2x Cyber Dragon + Limiter Removal vs 1 monstro virado desconhecido (4000 LP)
// Nao pode marcar letal nem mandar queimar Limiter Removal
S.state = {
  players: [
    { lp: 4000, monsters: [{ seq: 0, faceup: false, atkPos: false, known: false, code: 0, atk: 0, def: 0, level: 0 }], spells: [], grave: [], removed: [] },
    { lp: 8000, monsters: [mon(CYBER, 0), mon(CYBER, 1)], spells: [], grave: [], removed: [], hand: H([LIMITER]), deck: [] },
  ],
  chain: [],
};
S.prompt = { type: 11, player: 1, summons: [], special_summons: [], pos_changes: [], monster_sets: [], spell_sets: [mk(LIMITER, 0)], activates: [mk(LIMITER, 0)], to_bp: true };
show('2x Cyber Dragon + Limiter Removal vs 1 virado desconhecido (4000 LP): nao e letal');

// 2) Mesmo campo sem virado (8000 LP): letal garantido (8400 >= 8000) -> ativa Limiter Removal
S.state = {
  players: [
    { lp: 8000, monsters: [], spells: [], grave: [], removed: [] },
    { lp: 8000, monsters: [mon(CYBER, 0), mon(CYBER, 1)], spells: [], grave: [], removed: [], hand: H([LIMITER]), deck: [] },
  ],
  chain: [],
};
S.prompt = { type: 11, player: 1, summons: [], special_summons: [], pos_changes: [], monster_sets: [], spell_sets: [mk(LIMITER, 0)], activates: [mk(LIMITER, 0)], to_bp: true };
show('2x Cyber Dragon + Limiter Removal vs campo aberto (8000 LP): letal garantido');
process.exit(0);
