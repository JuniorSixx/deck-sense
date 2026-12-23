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

const HONEST = 37742478, CYBER = 70095154, NOVA = 2830619, STARDUST = 44508094, ARMA = 28985331, MARSH = 31305911;
const C = (c) => S.byCode.get(c);
const mon = (code, seq, o = {}) => ({ seq, faceup: true, atkPos: true, known: true, code, atk: +C(code).atk, def: +C(code).def, level: +C(code).level, ...o });
const H = (arr) => arr.map((c) => ({ code: c, atk: +(C(c).atk || 0), def: +(C(c).def || 0), level: +(C(c).level || 0) }));
const show = (t) => { console.log('\n### ' + t); console.log(window.__DA_SUG(S.state).join('\n')); };

S.me = 1; S.meConfirmed = true; S.turn = 4; S.turnPlayer = 1; S.duel = {}; S.phase = 32; // Damage Step

// 1) Honest com Cyber Dragon (LIGHT 2100) atacando Stardust Dragon (2500 ATK) -> +2500 = 4600, vence!
S.state = { players: [
  { lp: 8000, monsters: [mon(STARDUST, 0)], spells: [], grave: [], removed: [] },
  { lp: 8000, monsters: [mon(CYBER, 0)], spells: [], grave: [], removed: [], hand: H([HONEST]), deck: [], extra: [] },
], chain: [] };
S.lastEvent = { kind: 'attack', player: 1, attacker: { controller: 1, sequence: 0, code: CYBER }, target: { controller: 0, sequence: 0 }, turn: 4 };
S.prompt = { type: 16, player: 1, selects: [{ code: HONEST, location: 2 }] };
show('Honest + Cyber (LIGHT 2100) vs Stardust (ATK 2500): usar (+2500 = 4600)');

// 2) Honest com Nova Summoner (LIGHT 1400) atacando Stardust Dragon em DEFESA (ATK 2500 / DEF 2000):
// soma o ATK do monstro dele (+2500 = 3900 > DEF 2000) -> usar!
S.state.players[0].monsters = [mon(STARDUST, 0, { atkPos: false })];
S.state.players[1].monsters = [mon(NOVA, 0)];
S.lastEvent = { kind: 'attack', player: 1, attacker: { controller: 1, sequence: 0, code: NOVA }, target: { controller: 0, sequence: 0 }, turn: 4 };
show('Honest + Nova Summoner (LIGHT 1400) vs Stardust em DEF (ATK 2500 / DEF 2000): usa ATK (+2500)');

// 3) Honest com Nova Summoner (LIGHT 1400) vs parede em DEF com 0 ATK e 2000 DEF -> +0 nao passa, guardar!
const WALL = 99001101;
S.byCode.set(WALL, { id: WALL, name: 'Parede 0/2000', nameEn: 'Wall 0/2000', type: 17, atk: 0, def: 2000, level: 4, race: 256, attribute: 1, desc: '' });
S.state.players[0].monsters = [mon(WALL, 0, { atkPos: false })];
show('Honest + Nova Summoner (1400) vs parede 0 ATK / 2000 DEF: +0 nao passa, guardar');

// 4) Honest quando meu LIGHT (Cyber 2100) ja ganha de Nova Summoner (1400) -> guardar!
S.state.players[0].monsters = [mon(NOVA, 0)];
S.state.players[1].monsters = [mon(CYBER, 0)];
S.lastEvent = { kind: 'attack', player: 1, attacker: { controller: 1, sequence: 0, code: CYBER }, target: { controller: 0, sequence: 0 }, turn: 4 };
show('Honest quando meu LIGHT ja vence (2100 > 1400): guardar');

// 5) Monstro DARK (Armageddon Knight 1400) vs Stardust (2500): Honest exige LIGHT -> nao dispara pump!
S.state.players[0].monsters = [mon(STARDUST, 0)];
S.state.players[1].monsters = [mon(ARMA, 0)];
S.lastEvent = { kind: 'attack', player: 1, attacker: { controller: 1, sequence: 0, code: ARMA }, target: { controller: 0, sequence: 0 }, turn: 4 };
show('Honest com monstro DARK (nao LIGHT): nao recomenda usar Honest');
process.exit(0);
