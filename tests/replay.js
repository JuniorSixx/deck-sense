#!/usr/bin/env node
// Replay de duelos exportados pela aba Partida (formato v2 com snap em cada decisão).
// Uso:
//   node tests/replay.js <arquivo-exportado.json>
//   node tests/replay.js <arquivo-exportado.json> --gerar-cenario tests/cenarios/meu-duelo.js
//
// O que verifica em cada decisão gravada:
// 1. Privacidade: garante que o snapshot nunca guarda mão, deck ou cartas viradas do oponente.
// 2. Legalidade: roda suggestions(st) com o mesmo estado/prompt e marca se alguma sugestão saiu fora do que o motor permitiu.
// 3. Divergência: mostra onde a sugestão atual mudou frente à gravada e onde o jogador escolheu diferente (destaque em derrotas).
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const fileArg = args.find((a) => !a.startsWith('--'));
const genIdx = args.indexOf('--gerar-cenario');
const genPath = genIdx >= 0 ? args[genIdx + 1] : null;

if (!fileArg) {
  console.error('Uso: node tests/replay.js <registros.json> [--gerar-cenario <saida.js>]');
  process.exit(2);
}

// Monta ambiente mínimo para rodar tests/.build/test.js
const buildFile = path.join(__dirname, '.build', 'test.js');
if (!fs.existsSync(buildFile)) require('./build.js');

const el = () => ({
  style: {},
  classList: { toggle() {} },
  addEventListener() {},
  textContent: '',
  innerHTML: '',
  querySelector: () => el(),
  querySelectorAll: () => [],
  appendChild() {},
  getBoundingClientRect: () => ({}),
});
global.window = globalThis;
global.addEventListener = () => {};
global.removeEventListener = () => {};
global.document = {
  createElement: () => ({ ...el(), attachShadow: () => el() }),
  querySelector: () => null,
  querySelectorAll: () => [],
  body: el(),
  documentElement: el(),
};
global.getComputedStyle = () => ({ fontFamily: '' });
const store = {};
global.localStorage = {
  getItem: (k) => store[k] ?? null,
  setItem: (k, v) => { store[k] = v; },
  removeItem: (k) => { delete store[k]; },
};
if (!global.performance) global.performance = { now: () => Date.now() };
performance.getEntriesByType = () => [];

eval(fs.readFileSync(buildFile, 'utf8'));
const { S } = window.__DA_TEST();
const cardsList = JSON.parse(fs.readFileSync(path.join(__dirname, 'cards.json'), 'utf8'));
for (const c of cardsList) S.byCode.set(+c.id, c);

const MSG = { SEL_IDLE: 11, SEL_CHAIN: 16 };
const TYPE_MONSTER = 0x1;
const isMon = (code) => {
  const c = S.byCode.get(code);
  return c ? !!(Number(c.type) & TYPE_MONSTER) : false;
};

// 1) Checa se o snapshot vazou qualquer dado escondido do oponente
function checkPrivacy(snap) {
  const leaks = [];
  const me = snap?.ctx?.me;
  if (me !== 0 && me !== 1) return ['ctx.me ausente'];
  const op = snap?.state?.players?.[1 - me];
  if (!op) return ['state.players[opp] ausente'];
  if ('hand' in op) leaks.push('players[opp].hand presente no snapshot');
  if ('deck' in op) leaks.push('players[opp].deck presente no snapshot');
  if ('extra' in op) leaks.push('players[opp].extra presente no snapshot');
  for (const zone of ['monsters', 'spells']) {
    for (const m of op[zone] || []) {
      if (!m) continue;
      if (!m.faceup && (m.code || m.known) && m.mem == null) { // mem: já tinha sido mostrada antes de virar pra baixo
        leaks.push(`carta virada do oponente em ${zone}[${m.seq}] vazou code=${m.code}/known=${m.known}`);
      }
    }
  }
  return leaks;
}

// 2) Checa se toda ação sugerida realmente estava nas opções do prompt
function checkLegality(steps, prompt) {
  const errs = [];
  if (!prompt) return errs;
  const has = (arr, code) => Array.isArray(arr) && arr.some((x) => x && x.code === code);
  for (const s of steps) {
    if (!s || !s.code) continue;
    if (prompt.type === MSG.SEL_IDLE) {
      if (s.kind === 'invocar' && Array.isArray(prompt.summons) && !has(prompt.summons, s.code))
        errs.push(`invocar ${s.code} ausente em prompt.summons`);
      if (s.kind === 'especial' && Array.isArray(prompt.special_summons) && !has(prompt.special_summons, s.code))
        errs.push(`especial ${s.code} ausente em prompt.special_summons`);
      if ((s.kind === 'virar' || s.kind === 'defesa') && Array.isArray(prompt.pos_changes) && !has(prompt.pos_changes, s.code))
        errs.push(`${s.kind} ${s.code} ausente em prompt.pos_changes`);
      if (s.kind === 'baixar' && isMon(s.code) && Array.isArray(prompt.monster_sets) && !has(prompt.monster_sets, s.code))
        errs.push(`baixar monstro ${s.code} ausente em prompt.monster_sets`);
      if (s.kind === 'baixar' && !isMon(s.code) && Array.isArray(prompt.spell_sets) && !has(prompt.spell_sets, s.code))
        errs.push(`baixar M/A ${s.code} ausente em prompt.spell_sets`);
      if (s.kind === 'ativar' && Array.isArray(prompt.activates) && !has(prompt.activates, s.code) && !has(prompt.special_summons, s.code))
        errs.push(`ativar ${s.code} ausente em prompt.activates`);
    } else if (prompt.type === MSG.SEL_CHAIN) {
      const list = prompt.selects || prompt.chains;
      if (s.kind === 'ativar' && Array.isArray(list) && !has(list, s.code))
        errs.push(`ativar ${s.code} ausente em prompt.chains/selects`);
    }
  }
  return errs;
}

function hydrateEvent(ev) {
  if (!ev) return null;
  const out = { ...ev };
  if (!ev.code && ev.kind === 'activate') out.card = { code: 0, name: '', nameEn: '', textEn: '', type: 0 };
  if (ev.code) {
    const raw = S.byCode.get(ev.code);
    if (raw) out.card = { code: ev.code, name: raw.name, nameEn: raw.name, textEn: raw.desc || '', type: Number(raw.type) || 0 };
  }
  return out;
}

function restoreAndRun(duel, snap) {
  const ctx = snap.ctx;
  const st = JSON.parse(JSON.stringify(snap.state));
  if (Array.isArray(duel.meuDeckCodes) && st.players[ctx.me]) {
    st.players[ctx.me].deck = duel.meuDeckCodes.slice();
  }
  S.me = ctx.me;
  S.meConfirmed = true;
  S.duel = {};
  S.over = null;
  S.turn = ctx.turn;
  S.turnPlayer = ctx.turnPlayer;
  S.phase = ctx.phase;
  S.chainLen = ctx.chainLen || 0;
  S.chainCodes = (ctx.chainCodes || []).slice();
  S.myAct = ctx.myAct ?? null;
  S.lastEvent = hydrateEvent(ctx.lastEvent);
  S.attackedSeqs = new Set(ctx.attackedSeqs || []);
  S.attackCount = new Map(ctx.attackCount || []);
  S.equips = ctx.equips || [];
  const V = S.viu[ctx.me], visto = ctx.visto || {};
  Object.assign(V, { deck: visto.deck ? new Map(visto.deck) : null, deckTurn: visto.deckTurn || 0, hand: (visto.hand || []).slice(), late: new Map(visto.late || []) });
  S.prompt = JSON.parse(JSON.stringify(snap.prompt));
  S.state = st;
  const rawSteps = window.__DA_RAW_SUG(st);
  const lines = window.__DA_SUG(st);
  return { rawSteps, lines };
}

function stripTags(s) {
  return String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

const rawJson = JSON.parse(fs.readFileSync(fileArg, 'utf8'));
const duels = Array.isArray(rawJson) ? rawJson : [rawJson];

let totalDecs = 0;
let totalSnaps = 0;
let totalLeaks = 0;
let totalIllegal = 0;
let totalDiverged = 0;
let totalChanged = 0;
const scenarioEntries = [];

duels.forEach((duel, di) => {
  const res = duel.resultado || 'em andamento';
  console.log(`\n=== Duelo #${di + 1} (${duel.data || 'sem data'}) | resultado: ${res} | versao: ${duel.versao || 1} ===`);
  const decs = duel.decisoes || [];
  decs.forEach((d, idx) => {
    totalDecs++;
    const turn = d.turno ?? d.t ?? '?';
    const fase = d.fase || '';
    const momento = d.momento || d.prompt || '';
    if (!d.snap) {
      console.log(`  [${idx + 1}] T${turn} ${fase} (${momento}): sem snapshot (registro v1)`);
      return;
    }
    totalSnaps++;
    const leaks = checkPrivacy(d.snap);
    totalLeaks += leaks.length;
    const { rawSteps, lines } = restoreAndRun(duel, d.snap);
    const illegal = checkLegality(rawSteps, d.snap.prompt);
    totalIllegal += illegal.length;

    const topNow = lines[0] || '(sem sugestão)';
    const firstOld = Array.isArray(d.sugestao) ? d.sugestao[0] : null;
    const topOld = !firstOld ? '(nenhuma)' : typeof firstOld === 'string' ? stripTags(firstOld) : `${firstOld.k} | ${stripTags(firstOld.t)}`;
    const normNow = stripTags(topNow.replace(/^[a-z]+\s*\|\s*/i, ''));
    const normOld = stripTags(topOld.replace(/^[a-z]+\s*\|\s*/i, ''));
    // compara só o tipo da 1ª sugestão (o texto gravado está em PT, o replay roda com nomes em EN)
    const KPT = { letal: 'LETAL', ativar: 'Ativar', especial: 'Especial', invocar: 'Invocar', baixar: 'Baixar', atacar: 'Atacar', guardar: 'Guardar', depois: 'Depois', aviso: 'Atenção', info: 'Dica', ele: 'Ele ativou', virar: 'Virar', material: 'Material', defesa: 'Defesa' };
    const kNow = (rawSteps.find((x) => x.kind !== 'ele') || {}).kind;
    const kOld = typeof firstOld === 'string' ? (firstOld.split(':')[0] || '').trim() : firstOld && firstOld.k;
    const oldNonEle = Array.isArray(d.sugestao) ? d.sugestao.find((x) => !/^Ele ativou/.test(typeof x === 'string' ? x : x.k || '')) : null;
    const kOld2 = typeof oldNonEle === 'string' ? (oldNonEle.split(':')[0] || '').trim() : oldNonEle && oldNonEle.k;
    const changed = !!firstOld && !!kNow && KPT[kNow] !== kOld2 && KPT[kNow] !== kOld;
    if (changed) totalChanged++;

    const choice = String(d.jogou || d.escolha || '');
    const mainStep = rawSteps.find((s) => s.kind !== 'info');
    let diverged = false;
    if (choice && mainStep) {
      const mainName = mainStep.code && S.byCode.get(mainStep.code) ? S.byCode.get(mainStep.code).name : '';
      if (/^(Passou|Não respondeu)/i.test(choice) && (mainStep.kind === 'ativar' || mainStep.kind === 'invocar' || mainStep.kind === 'baixar')) diverged = true;
      else if (mainName && !choice.includes(mainName) && !choice.toLowerCase().includes(mainStep.kind)) diverged = true;
    }
    if (diverged) totalDiverged++;

    const flags = [];
    if (leaks.length) flags.push(`VAZAMENTO(${leaks.length})`);
    if (illegal.length) flags.push(`ILEGAL(${illegal.length})`);
    if (changed) flags.push('MUDOU');
    if (diverged) flags.push(res === 'derrota' ? 'DIVERGIU_DERROTA' : 'DIVERGIU');

    console.log(`  [${idx + 1}] T${turn} ${fase} (${momento}) ${flags.length ? '[' + flags.join(', ') + ']' : '[OK]'}`);
    console.log(`       atual: ${topNow}`);
    if (changed) console.log(`       antes: ${topOld}`);
    if (choice) console.log(`       jogou: ${choice}`);
    for (const l of leaks) console.log(`       !! PRIVACIDADE: ${l}`);
    for (const e of illegal) console.log(`       !! MOTOR: ${e}`);

    if (genPath) {
      scenarioEntries.push({
        label: `D${di + 1}.${idx + 1} T${turn} ${fase} (${momento})`,
        deck: duel.meuDeckCodes || [],
        snap: d.snap,
      });
    }
  });
});

console.log('\n--- Resumo do replay ---');
console.log(`Duelos: ${duels.length} | Decisões: ${totalDecs} | Com snapshot: ${totalSnaps}`);
console.log(`Vazamentos de privacidade: ${totalLeaks} | Sugestões ilegais: ${totalIllegal} | Mudaram vs gravado: ${totalChanged} | Divergências dono vs assistente: ${totalDiverged}`);

if (genPath && scenarioEntries.length) {
  const code = [
    '// Cenário gerado automaticamente por tests/replay.js a partir de um duelo real.',
    "const fs = require('fs'), path = require('path');",
    "const el=()=>({style:{},classList:{toggle(){}},addEventListener(){},textContent:'',innerHTML:'',querySelector:()=>el(),querySelectorAll:()=>[],appendChild(){},getBoundingClientRect:()=>({})});",
    "global.window=globalThis;global.addEventListener=()=>{};global.removeEventListener=()=>{};",
    "global.document={createElement:()=>({...el(),attachShadow:()=>el()}),querySelector:()=>null,querySelectorAll:()=>[],body:el(),documentElement:el()};",
    "global.getComputedStyle=()=>({fontFamily:''});",
    "const store={};global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};",
    "performance.getEntriesByType=()=>[];",
    "eval(fs.readFileSync(path.join(__dirname,'..','.build','test.js'),'utf8'));",
    "const {S}=window.__DA_TEST();",
    "for(const c of JSON.parse(fs.readFileSync(path.join(__dirname,'..','cards.json'),'utf8'))) S.byCode.set(+c.id,c);",
    `const ENTRIES = ${JSON.stringify(scenarioEntries, null, 2)};`,
    "for (const e of ENTRIES) {",
    "  const { ctx, state, prompt } = e.snap;",
    "  const st = JSON.parse(JSON.stringify(state));",
    "  if (e.deck.length && st.players[ctx.me]) st.players[ctx.me].deck = e.deck.slice();",
    "  S.me = ctx.me; S.meConfirmed = true; S.duel = {}; S.over = null;",
    "  S.turn = ctx.turn; S.turnPlayer = ctx.turnPlayer; S.phase = ctx.phase;",
    "  S.chainLen = ctx.chainLen || 0; S.chainCodes = (ctx.chainCodes || []).slice();",
    "  S.myAct = ctx.myAct ?? null;",
    "  S.lastEvent = ctx.lastEvent && ctx.lastEvent.code ? { ...ctx.lastEvent, card: { code: ctx.lastEvent.code, name: (S.byCode.get(ctx.lastEvent.code)||{}).name||'', nameEn: (S.byCode.get(ctx.lastEvent.code)||{}).name||'', textEn: (S.byCode.get(ctx.lastEvent.code)||{}).desc||'', type: Number((S.byCode.get(ctx.lastEvent.code)||{}).type)||0 } } : (ctx.lastEvent || null);",
    "  S.attackedSeqs = new Set(ctx.attackedSeqs || []);",
    "  S.attackCount = new Map(ctx.attackCount || []); S.equips = ctx.equips || [];",
    "  S.prompt = JSON.parse(JSON.stringify(prompt)); S.state = st;",
    "  console.log('\\n### ' + e.label);",
    "  console.log(window.__DA_SUG(S.state).join('\\n'));",
    "}",
    "process.exit(0);",
    '',
  ].join('\n');
  fs.writeFileSync(genPath, code);
  console.log(`Cenário gerado em: ${genPath}`);
}

process.exit(totalLeaks > 0 || totalIllegal > 0 ? 1 : 0);
