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

const DAD = 65192027, CYBER = 70095154, SANGAN = 26202165, MIRROR = 44095762, SCARECROW = 98427577, NEGATE = 14315573;
S.byCode.set(NEGATE, {
  id: NEGATE, name: 'Negate Attack', nameEn: 'Negate Attack',
  type: 1048580, atk: 0, def: 0, level: 0, race: 0, attribute: 0,
  desc: "When an opponent's monster declares an attack: Target the attacking monster; negate the attack, then end the Battle Phase.",
});

const C = (c) => S.byCode.get(c);
const mon = (code, seq, o = {}) => ({ seq, faceup: true, atkPos: true, known: true, code, atk: +C(code).atk, def: +C(code).def, level: +C(code).level, ...o });
const idle = () => ({ type: 11, player: 1, summons: [], special_summons: [], pos_changes: [], monster_sets: [], spell_sets: [], activates: [], to_bp: true });
const show = (t) => { console.log('\n### ' + t); console.log(window.__DA_SUG(S.state).join('\n')); };

S.me = 1; S.meConfirmed = true; S.turn = 4; S.turnPlayer = 1; S.duel = {}; S.phase = 4;

// 1) Mirror Force conhecida vs 3 atacantes (3000 LP): wipe -> nao marca letal e nao manda atacar
S.state = { players: [
  { lp: 3000, monsters: [], spells: [{ seq: 0, faceup: false, known: true, code: MIRROR }], grave: [], removed: [] },
  { lp: 8000, monsters: [mon(DAD, 0), mon(CYBER, 1), mon(SANGAN, 2)], spells: [], grave: [], removed: [], hand: [], deck: [], extra: [] },
], chain: [] };
S.prompt = idle();
show('Mirror Force conhecida vs 3 atacantes (3000 LP): nao ataca nem marca letal');

// 2) Negate Attack conhecida vs 3 atacantes (3000 LP): end the battle phase -> wipe
S.state.players[0].spells = [{ seq: 0, faceup: false, known: true, code: NEGATE }];
show('Negate Attack conhecida vs 3 atacantes (3000 LP): nao ataca nem marca letal');

// 3) Scrap-Iron Scarecrow conhecida + DAD (2800) + Sangan (1000) vs Cyber Dragon (2100):
// pior caso = 0 dano e 0 destruido, sem monstro virado desconhecido -> nao mandar atacar
S.state = { players: [
  { lp: 8000, monsters: [mon(CYBER, 0)], spells: [{ seq: 0, faceup: false, known: true, code: SCARECROW }], grave: [], removed: [] },
  { lp: 8000, monsters: [mon(DAD, 0), mon(SANGAN, 1)], spells: [], grave: [], removed: [], hand: [], deck: [], extra: [] },
], chain: [] };
S.prompt = idle();
show('Scrap-Iron conhecida + DAD + Sangan vs Cyber Dragon: pior caso 0 dano e 0 abates -> nao atacar');

// 4) Mesmo campo com 1 monstro virado desconhecido a mais: ainda pode atacar para testar o virado
S.state.players[0].monsters.push({ seq: 1, faceup: false, atkPos: false, known: false, code: 0, atk: 0, def: 0, level: 0 });
show('Scrap-Iron conhecida + monstro virado desconhecido: ainda permite testar o virado');
process.exit(0);
