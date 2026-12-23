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

const CATASTOR = 26593852, MOLE = 80344569, MARSH = 31305911, YUBEL = 78371393, CYBER = 70095154, STARDUST = 44508094, SCARECROW = 98427577, SANGAN = 26202165;
const C = (c) => S.byCode.get(c);
const mon = (code, seq, o = {}) => ({ seq, faceup: true, atkPos: true, known: true, code, atk: +C(code).atk, def: +C(code).def, level: +C(code).level, ...o });
const H = (arr) => arr.map((c) => ({ code: c, atk: +(C(c).atk || 0), def: +(C(c).def || 0), level: +(C(c).level || 0) }));
const mk = (c, seq, loc = 2) => ({ code: c, controller: 1, location: loc, sequence: seq });
const idle = (o = {}) => ({ type: 11, player: 1, summons: [], special_summons: [], pos_changes: [], monster_sets: [], spell_sets: [], activates: [], to_bp: true, ...o });
const show = (t) => { console.log('\n### ' + t); console.log(window.__DA_SUG(S.state).join('\n')); };

S.me = 1; S.meConfirmed = true; S.turn = 4; S.turnPlayer = 1; S.duel = {}; S.phase = 4;

// 1) Catastor vs Marshmallon (LIGHT, noBattle) + Cyber Dragon: Catastor tira Marshmallon e Cyber bate direto (letal em 2100 LP)
S.state = { players: [
  { lp: 2100, monsters: [mon(MARSH, 0, { atkPos: false })], spells: [], grave: [], removed: [] },
  { lp: 8000, monsters: [mon(CATASTOR, 0), mon(CYBER, 1)], spells: [], grave: [], removed: [], hand: [], deck: [], extra: [] },
], chain: [] };
S.prompt = idle();
show('Catastor tira Marshmallon (noBattle) e Cyber fecha letal');

// 2) simSlots com autoKill: 2x Catastor vs Stardust (2500) + Scrap-Iron conhecida
// Mesmo com 1 Catastor parado, o 2o Catastor ainda tira Stardust (kills = 1 em simSlots!)
S.state = { players: [
  { lp: 8000, monsters: [mon(STARDUST, 0)], spells: [{ seq: 0, faceup: false, known: true, code: SCARECROW }], grave: [], removed: [] },
  { lp: 8000, monsters: [mon(CATASTOR, 0), mon(CATASTOR, 1)], spells: [], grave: [], removed: [], hand: [], deck: [], extra: [] },
], chain: [] };
S.prompt = idle();
show('2x Catastor + Scrap-Iron conhecida vs Stardust (simSlots conta autoKill)');

// 3) Grand Mole vs Yubel (reflect + noBattle) + Cyber Dragon (2100 LP): devolve os dois e Cyber fecha letal
S.state = { players: [
  { lp: 2100, monsters: [mon(YUBEL, 0)], spells: [], grave: [], removed: [] },
  { lp: 8000, monsters: [mon(MOLE, 0), mon(CYBER, 1)], spells: [], grave: [], removed: [], hand: [], deck: [], extra: [] },
], chain: [] };
S.prompt = idle();
show('Grand Mole vs Yubel (reflect + noBattle): devolve os dois e Cyber bate direto');

// 4) Grand Mole com efeito de ataque duplo simulado nao pode atacar de novo apos devolver a si mesmo + alvo
const MOLE2 = 99001001;
S.byCode.set(MOLE2, {
  id: MOLE2, name: 'Teste Mole Duplo', nameEn: 'Test Double Mole',
  type: 33, atk: 900, def: 300, level: 3, race: 256, attribute: 1,
  desc: "Can attack twice during each Battle Phase. At the start of the Damage Step, if this card battles an opponent's monster: You can return both the opponent's monster and this card to the hand.",
});
S.state = { players: [
  { lp: 900, monsters: [mon(YUBEL, 0)], spells: [], grave: [], removed: [] },
  { lp: 8000, monsters: [mon(MOLE2, 0)], spells: [], grave: [], removed: [], hand: [], deck: [], extra: [] },
], chain: [] };
S.prompt = idle();
show('Mole com 2 ataques volta pra mao e nao pode atacar de novo (sem direto nem letal)');

// 5) Grand Mole nao conta como monstro que ficou em campo no desempate de chooseTurnPlan:
// entre Grand Mole (volta pra mao -> myMons=0) e um autoKill que fica em campo (Catastor -> myMons=1), o plano prefere quem fica em campo
S.state = { players: [
  { lp: 8000, monsters: [mon(MARSH, 0, { atkPos: false })], spells: [], grave: [], removed: [] },
  { lp: 8000, monsters: [], spells: [], grave: [], removed: [], hand: H([MOLE]), deck: [], extra: [CATASTOR] },
], chain: [] };
S.prompt = idle({ summons: [mk(MOLE, 0)], special_summons: [mk(CATASTOR, 0, 64)] });
show('Desempate myMons: Catastor fica em campo (myMons=1) vs Grand Mole volta pra mao (myMons=0)');
process.exit(0);
