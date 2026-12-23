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

const KOTETSU = 73431236, BENKEI = 84430950, STARDUST = 44508094, JINZO = 77585513, CHAOS = 9596126, MST = 5318639, MESSENGER = 44656491, CYBER = 70095154;
const MACRO = 30241314, GRAVITY = 85742772;
S.byCode.set(MACRO, {
  id: MACRO, name: 'Macro Cosmos', nameEn: 'Macro Cosmos', type: 131076, atk: 0, def: 0, level: 0, race: 0, attribute: 0,
  desc: 'When this card is activated, you can Special Summon 1 "Helios - The Primordial Sun" from your hand or Deck. While this card is on the field, any card sent to the Graveyard is removed from play instead.',
});
S.byCode.set(GRAVITY, {
  id: GRAVITY, name: 'Gravity Bind', nameEn: 'Gravity Bind', type: 131076, atk: 0, def: 0, level: 0, race: 0, attribute: 0,
  desc: 'Level 4 or higher monsters cannot attack.',
});

const C = (c) => S.byCode.get(c);
const mon = (code, seq, o = {}) => ({ seq, faceup: true, atkPos: true, known: true, code, atk: +C(code).atk, def: +C(code).def, level: +C(code).level, ...o });
const H = (arr) => arr.map((c) => ({ code: c, atk: +(C(c).atk || 0), def: +(C(c).def || 0), level: +(C(c).level || 0) }));
const mk = (c, seq, loc = 2) => ({ code: c, controller: 1, location: loc, sequence: seq });
const idle = (o = {}) => ({ type: 11, player: 1, summons: [], special_summons: [], pos_changes: [], monster_sets: [], spell_sets: [], activates: [], to_bp: true, ...o });
const show = (t) => { console.log('\n### ' + t); console.log(window.__DA_SUG(S.state).join('\n')); };

S.me = 1; S.meConfirmed = true; S.turn = 4; S.turnPlayer = 1; S.duel = {}; S.phase = 4;

// 1) Kotetsu e Ben Kei NAO sao trava real: Chaos Sorcerer escolhe Stardust Dragon (2500), nao Kotetsu (500) nem Ben Kei (500)
S.myAct = CHAOS;
S.state = { players: [
  { lp: 8000, monsters: [mon(KOTETSU, 0), mon(BENKEI, 1), mon(STARDUST, 2)], spells: [], grave: [], removed: [] },
  { lp: 8000, monsters: [mon(CHAOS, 0)], spells: [], grave: [], removed: [], hand: [], deck: [], extra: [] },
], chain: [] };
S.prompt = {
  type: 15, player: 1, min: 1, max: 1,
  selects: [
    { controller: 0, location: 4, sequence: 0, code: KOTETSU },
    { controller: 0, location: 4, sequence: 1, code: BENKEI },
    { controller: 0, location: 4, sequence: 2, code: STARDUST },
  ],
};
show('SEL_CARD com Kotetsu, Ben Kei e Stardust: escolhe Stardust (nao falso lock)');

// 2) Jinzo CONTINUA sendo trava real: priorizado mesmo tendo ATK menor que Stardust (2400 < 2500)
S.state.players[0].monsters = [mon(JINZO, 0), mon(STARDUST, 1)];
S.prompt.selects = [
  { controller: 0, location: 4, sequence: 0, code: JINZO },
  { controller: 0, location: 4, sequence: 1, code: STARDUST },
];
show('SEL_CARD com Jinzo (2400) e Stardust (2500): Jinzo e trava real');

// 3) Macro Cosmos (texto pre-PSCT "removed from play instead") continua sendo trava real (gyBanish)
S.myAct = null;
S.state = { players: [
  { lp: 8000, monsters: [], spells: [{ seq: 0, faceup: true, known: true, code: MACRO }], grave: [], removed: [] },
  { lp: 8000, monsters: [mon(CYBER, 0)], spells: [], grave: [], removed: [], hand: H([MST]), deck: [], extra: [] },
], chain: [] };
S.prompt = idle({ activates: [mk(MST, 0)], spell_sets: [mk(MST, 0)] });
show('Macro Cosmos (pre-PSCT) reconhecida como trava e priorizada no MST');

// 4) Messenger of Peace continua sendo trava real (atkCap)
S.state.players[0].spells = [{ seq: 0, faceup: true, known: true, code: MESSENGER }];
show('Messenger of Peace reconhecida como trava e priorizada no MST');

// 5) Gravity Bind continua sendo trava real (lvCap)
S.state.players[0].spells = [{ seq: 0, faceup: true, known: true, code: GRAVITY }];
show('Gravity Bind reconhecida como trava e priorizada no MST');
process.exit(0);
