const fs = require('fs'), path = require('path');
const el = () => ({ style: {}, classList: { toggle() {} }, addEventListener() {}, textContent: '', innerHTML: '', querySelector: () => el(), querySelectorAll: () => [], appendChild() {}, getBoundingClientRect: () => ({}) });
global.window = globalThis; global.addEventListener = () => {}; global.removeEventListener = () => {};
global.document = { createElement: () => ({ ...el(), attachShadow: () => el() }), querySelector: () => null, querySelectorAll: () => [], body: el(), documentElement: el() };
global.getComputedStyle = () => ({ fontFamily: '' });
const store = {}; global.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; } };
performance.getEntriesByType = () => [];
eval(fs.readFileSync(path.join(__dirname, '..', '.build', 'test.js'), 'utf8'));
const { S } = window.__DA_TEST();

// Suja todos os campos de um duelo em andamento
S.me = 1; S.manualMe = false; S.meConfirmed = true; S.meZ = -4;
S.chainLen = 3; S.chainCodes = [5318639, 44095762, 19613556];
S.borrowed = new Set([0, 2]);
S.equips = [{ eq: { controller: 1, sequence: 0 }, tg: { controller: 1, sequence: 1 } }];
S.attackCount = new Map([['1:0', 2]]);
S.attackedSeqs = new Set(['1:0']);
S.attacker = { controller: 1, sequence: 0 };
S.myAct = 5318639;
S.turn = 9; S.phase = 8; S.over = 1;

window.__DA_RESET();
console.log('resetDuel_estado:', JSON.stringify({
  me: S.me,
  meConfirmed: S.meConfirmed,
  hasMeGuessed: 'meGuessed' in S,
  chainLen: S.chainLen,
  chainCodes: S.chainCodes,
  borrowed: [...S.borrowed],
  equips: S.equips.length,
  attackCount: S.attackCount.size,
  attackedSeqs: S.attackedSeqs.size,
  attacker: S.attacker,
  myAct: S.myAct,
  turn: S.turn,
  phase: S.phase,
  over: S.over,
  trusted: window.__DA_TRUST(),
}));

// Verifica que clicar "Jogar primeiro" nao confirma o lado (trusted continua false)
S.me = 0; S.meConfirmed = false; S.manualMe = false;
console.log('so_dica_nao_confirma:', window.__DA_TRUST());
process.exit(0);
