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
const H = (arr) => arr.map((c) => ({ code: c, atk: +(C(c).atk || 0), def: +(C(c).def || 0), level: +(C(c).level || 0) }));
const mk = (c, seq, loc = 2) => ({ code: c, controller: 1, location: loc, sequence: seq });
const show = (t) => { console.log('\n### ' + t); console.log(window.__DA_SUG(S.state).join('\n')); };

// Verifica que a assinatura do cache respeita ATK, posicao, equipamentos, ataques ja feitos, baixada conhecida e LP
S.me = 1; S.meConfirmed = true; S.turn = 4; S.turnPlayer = 1; S.duel = {}; S.phase = 4;
const AXE = 40619825, BENKEI = 84430950, CYBER = 70095154, SCARECROW = 98427577;

// 1) LP 1500 vs LP 5000 muda se Ben Kei + Axe fecha letal
S.attackCount = new Map();
S.state = { players: [
  { lp: 3000, monsters: [], spells: [], grave: [], removed: [] },
  { lp: 8000, monsters: [mon(BENKEI, 0)], spells: [], grave: [], removed: [], hand: H([AXE]), deck: [], extra: [] },
], chain: [] };
S.prompt = { type: 11, player: 1, summons: [], special_summons: [], pos_changes: [], monster_sets: [], spell_sets: [mk(AXE, 0)], activates: [mk(AXE, 0)], to_bp: true };
show('Ben Kei + Axe em 3000 LP (2 ataques = letal)');

// 2) Com Scrap-Iron conhecida (para 1 ataque), nao e mais letal
S.state.players[0].spells = [{ seq: 0, faceup: false, known: true, code: SCARECROW }];
show('Ben Kei + Axe em 3000 LP com Scrap-Iron conhecida (nao e letal)');

// 3) Com 1 ataque ja feito por Ben Kei, so sobra 1 ataque (1500 < 3000)
S.state.players[0].spells = [];
S.attackCount = new Map([['1:0', 1]]);
show('Ben Kei + Axe com 1 ataque ja feito');
process.exit(0);
