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

const CROW = 24508238, BRD = 73580472, TWISTER = 45939841, TRAGO = 98777036, STARDUST = 44508094, DAD = 65192027, WHIRLWIND = 91351370;
const DUAS_FRASES = 99000301;
S.byCode.set(DUAS_FRASES, {
  id: DUAS_FRASES, name: 'Teste Duas Frases', nameEn: 'Test Two Sentences',
  type: 2, atk: 0, def: 0, level: 0, race: 0, attribute: 0,
  desc: 'Target 1 face-up monster your opponent controls. Destroy it.',
});

const C = (c) => S.byCode.get(c);
const mon = (code, seq, o = {}) => ({ seq, faceup: true, atkPos: true, known: true, code, atk: +C(code).atk, def: +C(code).def, level: +C(code).level, ...o });
const H = (arr) => arr.map((c) => ({ code: c, atk: +(C(c).atk || 0), def: +(C(c).def || 0), level: +(C(c).level || 0) }));
const mk = (c, seq, loc = 2) => ({ code: c, controller: 1, location: loc, sequence: seq });
const st = (me, op) => ({
  players: [
    { lp: 8000, handN: 0, deckN: 30, monsters: [], spells: [], grave: [], removed: [], ...op },
    { lp: 8000, hand: [], handN: 0, deckN: 30, monsters: [], spells: [], grave: [], removed: [], extra: [], ...me },
  ],
  chain: [],
});
const idle = (o = {}) => ({ type: 11, player: 1, summons: [], special_summons: [], pos_changes: [], monster_sets: [], spell_sets: [], activates: [], to_bp: true, ...o });
const show = (t) => { console.log('\n### ' + t); console.log(window.__DA_SUG(S.state).join('\n')); };

S.me = 1; S.meConfirmed = true; S.turn = 4; S.turnPlayer = 1; S.duel = {}; S.phase = 4;

// 1) D.D. Crow na Main Phase: alvo e so no GY, nao pode sugerir banir monstro em campo
S.state = st({ hand: H([CROW]), handN: 1 }, { monsters: [mon(STARDUST, 0)], grave: [DAD] });
S.prompt = idle({ activates: [mk(CROW, 0, 2)] });
show('D.D. Crow na Main Phase (nao e remocao de campo)');

// 2) Black Rose Dragon (efeito de ignicao na Main Phase): nao e destruicao de monstro
S.state = st({ monsters: [mon(BRD, 0)], grave: [11819616] }, { monsters: [mon(STARDUST, 0, { atkPos: false })] });
S.prompt = idle({ activates: [mk(BRD, 0, 4)] });
show('Black Rose Dragon efeito de ignicao (nao sugere destruir)');

// 3a) Twister contra so carta baixada: nao ativar
S.state = st({ hand: H([TWISTER]), handN: 1 }, { spells: [{ seq: 0, faceup: false, known: false, code: 0 }] });
S.prompt = idle({ activates: [mk(TWISTER, 0, 2)], spell_sets: [mk(TWISTER, 0, 2)] });
show('Twister vs so baixada (guardar)');

// 3b) Twister contra carta virada pra cima: destruir
S.state = st({ hand: H([TWISTER]), handN: 1 }, { spells: [{ seq: 0, faceup: true, known: true, code: WHIRLWIND }] });
S.prompt = idle({ activates: [mk(TWISTER, 0, 2)], spell_sets: [mk(TWISTER, 0, 2)] });
show('Twister vs so virada pra cima (destruir)');

// 4) Tragoedia roubando Stardust (2500 ATK): monstro roubado entra no meu campo na projecao -> letal em 3100 LP (Trago 600 + Stardust 2500)
S.state = st({ hand: H([STARDUST]), handN: 1, monsters: [mon(TRAGO, 0, { atk: 600, def: 600 })] }, { lp: 3100, monsters: [mon(STARDUST, 0)] });
S.prompt = idle({ activates: [mk(TRAGO, 0, 4)] });
show('Tragoedia rouba Stardust e projecao traz para o meu campo');

// 5) "Target 1... Destroy it." em duas frases seguidas continua funcionando
S.state = st({ hand: H([DUAS_FRASES]), handN: 1 }, { monsters: [mon(STARDUST, 0)] });
S.prompt = idle({ activates: [mk(DUAS_FRASES, 0, 2)] });
show('Duas frases seguidas Target 1... Destroy it.');
process.exit(0);
