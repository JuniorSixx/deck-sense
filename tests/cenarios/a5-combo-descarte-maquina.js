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

const FORTRESS = 5556499, JINZO = 77585513, RETURNER = 9418534, ARMA = 28985331, GEAR = 42940404, DAD = 65192027;
const C = (c) => S.byCode.get(c);
const H = (arr) => arr.map((c) => ({ code: c, atk: +(C(c).atk || 0), def: +(C(c).def || 0), level: +(C(c).level || 0) }));
const mk = (c, seq, loc = 2) => ({ code: c, controller: 1, location: loc, sequence: seq });
const show = (t) => { console.log('\n### ' + t); console.log(window.__DA_SUG(S.state).join('\n')); };

S.me = 1; S.meConfirmed = true; S.turn = 4; S.turnPlayer = 1; S.duel = {}; S.phase = 4;

// 1) Fortress + Jinzo (nv 6) + 2x Armageddon Knight (Warrior): sem outro Maquina -> nao sugere combo ilegal
S.state = {
  players: [
    { lp: 6000, monsters: [], spells: [], grave: [], removed: [] },
    { lp: 8000, monsters: [], spells: [], grave: [], removed: [], hand: H([FORTRESS, JINZO, ARMA, ARMA]), deck: [RETURNER] },
  ],
  chain: [],
};
S.prompt = { type: 11, player: 1, summons: [mk(ARMA, 2)], special_summons: [mk(FORTRESS, 0)], pos_changes: [], monster_sets: [], spell_sets: [], activates: [], to_bp: true };
show('Sem Maquina extra na mao (2x Armageddon Knight): nao sugere combo ilegal');

// 1b) Fortress + Jinzo (nv 6) + 2x Armageddon Knight + DAD (Dragon): DAD nao e Maquina -> nao sugere combo ilegal
S.state = {
  players: [
    { lp: 6000, monsters: [], spells: [], grave: [], removed: [] },
    { lp: 8000, monsters: [], spells: [], grave: [], removed: [], hand: H([FORTRESS, JINZO, ARMA, ARMA, DAD]), deck: [RETURNER] },
  ],
  chain: [],
};
S.prompt = { type: 11, player: 1, summons: [mk(ARMA, 2)], special_summons: [mk(FORTRESS, 0)], pos_changes: [], monster_sets: [], spell_sets: [], activates: [], to_bp: true };
show('Sem Maquina extra na mao (so Armageddon e DAD): nao sugere combo ilegal');

// 2) Com Machina Gearframe (Maquina nv 4) + DAD (Dragon nv 7) na mao:
// completa nivel 8 descartando apenas o Maquina (Gearframe), nunca DAD nem Armageddon
S.state = {
  players: [
    { lp: 6000, monsters: [], spells: [], grave: [], removed: [] },
    { lp: 8000, monsters: [], spells: [], grave: [], removed: [], hand: H([FORTRESS, JINZO, ARMA, GEAR, DAD]), deck: [RETURNER] },
  ],
  chain: [],
};
S.prompt = { type: 11, player: 1, summons: [mk(ARMA, 2), mk(GEAR, 3)], special_summons: [mk(FORTRESS, 0)], pos_changes: [], monster_sets: [], spell_sets: [], activates: [], to_bp: true };
show('Com Maquina extra na mao (Gearframe): descarta Jinzo + Gearframe');
// 3) texto atual da carta ("Machine monster(s) whose total Levels equal 8 or more"): custo comum tambem so aceita Maquina
const NOVA = 99990001; // mesma carta com o texto atual (o texto fica em cache por codigo)
S.byCode.set(NOVA, { ...C(FORTRESS), id: String(NOVA), desc: 'You can discard Machine monster(s) whose total Levels equal 8 or more, then Special Summon this card (from your hand or GY).' });
S.state.players[1].hand = H([NOVA, DAD, ARMA, ARMA]);
S.prompt.special_summons = [mk(NOVA, 0)]; S.prompt.summons = [mk(ARMA, 2)];
show('Texto atual da Fortress, sem outra Maquina: nao manda descartar Armageddon nem DAD');
S.state.players[1].hand = H([NOVA, JINZO, GEAR, DAD]); S.prompt.summons = [mk(GEAR, 2)];
show('Texto atual da Fortress, com Jinzo e Gearframe: descarta os dois');
process.exit(0);
