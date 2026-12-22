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

const DAD = 65192027, ARMOR = 69031175, CYBER = 70095154, SANGAN = 26202165, WABOKU = 12607053, AXE = 40619825;
const NO_DMG_DESTRUTIVEL = 99000201;
const NO_DMG_ESTE_TURNO = 99000202;
S.byCode.set(NO_DMG_DESTRUTIVEL, {
  id: NO_DMG_DESTRUTIVEL, name: 'Teste Sem Dano Destrutivel', nameEn: 'Test NoDmg Destructible',
  type: 33, atk: 1000, def: 1000, level: 4, race: 1, attribute: 1,
  desc: 'You take no battle damage from battles involving this card.',
});
S.byCode.set(NO_DMG_ESTE_TURNO, {
  id: NO_DMG_ESTE_TURNO, name: 'Teste Sem Dano Este Turno', nameEn: 'Test NoDmg This Turn',
  type: 33, atk: 1000, def: 1000, level: 4, race: 1, attribute: 1,
  desc: 'Once per turn: You take no battle damage from battles involving this card this turn.',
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
const show = (t) => { console.log('\n### ' + t); console.log(window.__DA_SUG(S.state).join('\n')); };

S.me = 1; S.meConfirmed = true; S.turn = 4; S.turnPlayer = 1; S.duel = {}; S.phase = 4;

const idle = (o = {}) => ({ type: 11, player: 1, summons: [], special_summons: [], pos_changes: [], monster_sets: [], spell_sets: [], activates: [], to_bp: true, ...o });

// 1) Armor Master (noBattle + noDmg): 2x DAD (2800) vs 2500 ATK, LP 600 -> NÃO atacar e NÃO marcar letal
S.state = st({ monsters: [mon(DAD, 0), mon(DAD, 1)] }, { lp: 600, monsters: [mon(ARMOR, 0)] });
S.prompt = idle();
show('Armor Master (noBattle + noDmg): nao atacar, nao e letal');

// 2) Monstro com noDmg mas destrutível: Cyber (2100) + Sangan (1000) vs 1000 ATK (LP 1500)
// Cyber mata causando 0 de dano; Sangan bate direto por 1000 (total 1000, não letal)
S.state = st({ monsters: [mon(CYBER, 0), mon(SANGAN, 1)] }, { lp: 1500, monsters: [mon(NO_DMG_DESTRUTIVEL, 0)] });
S.prompt = idle();
show('noDmg destrutivel: ataque vale com 0 de dano, direto soma 1000 (nao letal)');

// 3) Equipamento (simSlots) contra noDmg destrutivel (1000 ATK) com Sangan (1000) + Axe (+1000) e LP 500
// Axe permite matar o monstro (kills 0 -> 1), mas dmg continua 0 (nao pode virar letal em 500 LP)
S.state = st({ hand: H([AXE]), handN: 1, monsters: [mon(SANGAN, 0)] }, { lp: 500, monsters: [mon(NO_DMG_DESTRUTIVEL, 0)] });
S.prompt = idle({ activates: [mk(AXE, 0)] });
show('simSlots com noDmg destrutivel: equipa pra matar, mas sem dano nem letal');

// 3b) simSlots: Cyber (2100) já mata noDmg destrutível (1000 ATK); Axe (+1000) dá 0 de dano extra e 0 abates extras -> guardar Axe!
S.state = st({ hand: H([AXE]), handN: 1, monsters: [mon(CYBER, 0)] }, { lp: 1500, monsters: [mon(NO_DMG_DESTRUTIVEL, 0)] });
S.prompt = idle({ activates: [mk(AXE, 0)] });
show('simSlots com noDmg destrutivel: Cyber ja mata, Axe nao gera dano extra');

// 4) Efeito temporario ("this turn") NAO casa com noDmg -> Cyber (2100) vs 1000 ATK (LP 1100) = letal
S.state = st({ monsters: [mon(CYBER, 0)] }, { lp: 1100, monsters: [mon(NO_DMG_ESTE_TURNO, 0)] });
S.prompt = idle();
show('this turn nao casa com noDmg: letal normal (1100)');

// 5) Waboku NAO casa com noDmg no threatInfo (se fosse monstro, nao ativaria; e em campo como trap, Cyber bate)
S.state = st({ monsters: [mon(CYBER, 0)] }, { lp: 2100, monsters: [], spells: [{ seq: 0, faceup: true, known: true, code: WABOKU }] });
S.prompt = idle();
show('Waboku nao casa com noDmg');
process.exit(0);
