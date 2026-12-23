/* Assistente de Duelo — duelorigins.online
 * Lê o estado do duelo direto do motor (ocgcore) que roda na página.
 * Regra de ouro: só mostra informação PÚBLICA do oponente (nada de mão
 * ou cartas baixadas dele), e do seu lado só o que você já sabe.
 */
(() => {
  if (window.__duelAssistant) return;
  window.__duelAssistant = true;

  // ---------- constantes do motor ----------
  const LOC = { DECK: 1, HAND: 2, MZONE: 4, SZONE: 8, GRAVE: 16, REMOVED: 32, EXTRA: 64 };
  const POS = { FU_ATK: 1, FD_ATK: 2, FU_DEF: 4, FD_DEF: 8 };
  const TYPE = { MONSTER: 0x1, SPELL: 0x2, TRAP: 0x4, NORMAL: 0x10, EFFECT: 0x20, FUSION: 0x40, RITUAL: 0x80,
    TUNER: 0x1000, SYNCHRO: 0x2000, TOKEN: 0x4000, QUICK: 0x10000, CONT: 0x20000, EQUIP: 0x40000, FIELD: 0x80000,
    COUNTER: 0x100000, FLIP: 0x200000 };
  const MSG = { WIN: 5, SEL_BATTLE: 10, SEL_IDLE: 11, SEL_EFFECTYN: 12, SEL_YESNO: 13, SEL_OPTION: 14, SEL_CARD: 15,
    SEL_CHAIN: 16, SEL_PLACE: 18, SEL_POSITION: 19, SEL_TRIBUTE: 20, SEL_SUM: 23, SEL_UNSELECT: 26,
    CONFIRM_DECKTOP: 30, CONFIRM_CARDS: 31, CONFIRM_EXTRATOP: 42, NEW_TURN: 40, NEW_PHASE: 41, SHUFFLE_SET: 36, MOVE: 50, POS_CHANGE: 53, SET: 54, SWAP: 55, SUMMONING: 60,
    SPSUMMONING: 62, FLIPSUMMONING: 64, CHAINING: 70, CHAIN_END: 74, DRAW: 90, DAMAGE: 91, RECOVER: 92,
    LPUPDATE: 94, PAY_LPCOST: 100, ATTACK: 110 };
  const SELECTS = new Set([10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 22, 23, 24, 25, 26]);
  const PHASES = { 1: 'Draw', 2: 'Standby', 4: 'Main 1', 8: 'Batalha', 16: 'Batalha', 32: 'Batalha', 64: 'Batalha', 128: 'Batalha', 256: 'Main 2', 512: 'Fim' };
  const inBattle = (ph) => ph >= 8 && ph <= 128;
  const QFLAGS = 1835795; // mesmos flags que o site usa (código, posição, nível, ATK, DEF, dono, status)

  // O que cada jogador já viu do outro (só cartas que o jogo revelou pra ele). S.viu[eu] = o que eu vi dele.
  // deck: Map código → cópias que ainda não apareceram desde que vi o deck (podem estar no deck, na mão ou baixadas)
  // hand: cartas dele que eu sei que foram pra mão; unk: quantas da mão eu não conheço; nova: quantas saíram do deck pra mão desde que vi o deck; late: baixadas que entraram depois
  function newView() { return { deck: null, deckTurn: 0, hand: [], unk: Infinity, hs: 0, fresh: 0, nova: 0, handTurn: -1, late: new Map(), picks: [], put: null }; }

  const S = {
    lib: null, data: null, pt: null, byCode: new Map(), duel: null,
    synchro: null, me: null, manualMe: false, pending: null, prompt: null, lastEvent: null,
    turn: 0, chainLen: 0, chainCodes: [], turnPlayer: null, phase: 0, log: [], oppSeen: new Map(), acts: [], state: null, over: null, meStrong: [false, false], attackedSeqs: new Set(), attackCount: new Map(), equips: [], oppMem: new Map(), viu: [newView(), newView()],
    mainMod: null, validator: null, idToPass: null,
  };

  const big = (v) => {
    if (typeof v === 'bigint') return Number(v);
    if (v == null || typeof v !== 'object') return v ?? null;
    if (Array.isArray(v)) return v.map(big);
    const o = {};
    for (const k of Object.keys(v)) { const x = v[k]; if (typeof x !== 'function') o[k] = big(x); }
    return o;
  };

  // ---------- cartas ----------
  const cardCache = new Map();
  let cardCachePt = null;
  function card(code) {
    code = Number(code);
    if (cardCachePt !== S.pt) { cardCache.clear(); cardCachePt = S.pt; } // texto em PT chegou: refaz
    const hit = cardCache.get(code);
    if (hit) return hit;
    const c = cardRaw(code);
    if (S.byCode.size) cardCache.set(code, c);
    return c;
  }
  function cardRaw(code) {
    const d = S.byCode.get(code);
    const pt = S.pt && S.pt.cards && S.pt.cards[code];
    return {
      code,
      name: (pt && pt[0]) || (d && d.name) || `#${code}`,
      nameEn: (d && d.name) || '',
      text: (pt && pt[1]) || (d && d.desc) || '',
      textEn: (d && d.desc) || '',
      type: d ? Number(d.type) : 0,
      atk: d ? Number(d.atk) : 0,
      def: d ? Number(d.def) : 0,
      level: d ? Number(d.level) & 0xff : 0,
    };
  }
  const isMonster = (c) => (c.type & TYPE.MONSTER) !== 0;
  const isTrap = (c) => (c.type & TYPE.TRAP) !== 0;
  const isSpell = (c) => (c.type & TYPE.SPELL) !== 0;
  const kindLabel = (c) => {
    if (isMonster(c)) {
      const t = c.type & TYPE.SYNCHRO ? 'Sincro' : c.type & TYPE.FUSION ? 'Fusão' : c.type & TYPE.RITUAL ? 'Ritual' : c.type & TYPE.EFFECT ? 'Efeito' : 'Normal';
      return `Monstro ${t}${c.type & TYPE.TUNER ? ' (Regulador)' : ''} · Nv ${c.level} · ${c.atk < 0 ? '?' : c.atk}/${c.def < 0 ? '?' : c.def}`;
    }
    if (isSpell(c)) return 'Magia' + (c.type & TYPE.QUICK ? ' Rápida' : c.type & TYPE.CONT ? ' Contínua' : c.type & TYPE.EQUIP ? ' de Equipamento' : c.type & TYPE.FIELD ? ' de Campo' : '');
    if (isTrap(c)) return 'Armadilha' + (c.type & TYPE.COUNTER ? ' de Resposta' : c.type & TYPE.CONT ? ' Contínua' : '');
    return '';
  };

  // ---------- localizar módulos do site ----------
  function findAsset(re) {
    for (const e of performance.getEntriesByType('resource')) if (re.test(e.name)) return e.name;
    for (const el of document.querySelectorAll('script[src],link[href]')) {
      const u = el.src || el.href;
      if (u && re.test(u)) return u;
    }
    return null;
  }

  async function boot() {
    // espera o site carregar o módulo do duelo; o motor é carregado já, para o
    // assistente estar pronto antes do primeiro duelo começar
    let runtimeUrl = null;
    for (let t = 0; !(runtimeUrl = findAsset(/\/assets\/runtime-[\w-]+\.js(\?|$)/)); t++) {
      if (t === 100) ui.status('Ainda procurando o motor do duelo… se não aparecer, o site mudou e o assistente precisa de atualização.');
      await new Promise((r) => setTimeout(r, t < 100 ? 300 : 2000));
    }
    const rt = await import(runtimeUrl);
    const loader = Object.values(rt).find((f) => typeof f === 'function' && /duel\.json|OCGCore card data/.test(String(f)));
    if (!loader) return ui.status('Não achei o motor do duelo nesta versão do site.');
    const [lib, data] = await loader();
    S.lib = lib;
    S.data = data;
    for (const c of data.cards || []) S.byCode.set(Number(c.id), c);
    patch(lib); // hook primeiro: duelo que começar enquanto o texto carrega não escapa
    try {
      const loc = (localStorage.getItem('arcana-duel.locale') || 'pt').replace(/"/g, '').slice(0, 2);
      S.pt = await fetch(`/i18n/cards/${loc === 'en' ? 'pt' : loc}.json`).then((r) => (r.ok ? r.json() : null));
    } catch { S.pt = null; }
    if (S.duel) schedule();
    ui.status('Pronto. Comece um duelo.');
    loadMain(); // para a aba Deck (não bloqueia)
  }

  async function loadMain() {
    const u = findAsset(/\/assets\/main-[\w-]+\.js(\?|$)/);
    if (!u) return;
    try {
      const m = await import(u);
      S.mainMod = m;
      for (const v of Object.values(m)) {
        if (typeof v !== 'function') continue;
        const s = String(v);
        if (!S.validator && s.includes('Main Deck has') && s.includes('edison')) S.validator = v;
        if (!S.idToPass && s.includes('startsWith("ocg_")')) S.idToPass = v;
      }
    } catch { /* aba Deck fica limitada */ }
    ui.render();
  }

  // ---------- intercepta o motor ----------
  function patch(lib) {
    if (lib.__daPatched) return;
    lib.__daPatched = true;
    const wrap = (name, after) => {
      const f = lib[name];
      if (typeof f !== 'function') return;
      lib[name] = function (...args) {
        const res = f.apply(this, args);
        try { after(args, res); } catch (e) { console.warn('[assistente]', e); }
        return res;
      };
    };
    wrap('createDuel', (a, res) => {
      finishRec('interrompido');
      S.manualMe = false; // lado manual vale só pro duelo em que foi escolhido
      resetDuel();
      S.duel = res;
      startRec();
      // "Jogar primeiro" = jogador 0 do motor; "Jogar em segundo" = jogador 1
      if (!S.manualMe && orderHint != null) S.me = orderHint;
      orderHint = null;
    });
    wrap('destroyDuel', () => { finishRec('interrompido'); S.duel = null; schedule(); });
    wrap('duelGetMessage', (a, res) => {
      S.duel = a[0];
      const list = Array.isArray(res) ? res : [res];
      for (const m of list) if (m && typeof m === 'object') onMessage(big(m));
      schedule();
    });
    wrap('duelSetResponse', (a) => {
      const p = S.pending;
      // Quem é você: soma provas. Resposta dentro do seu clique = forte; clique logo antes = fraca;
      // resposta sem nenhum clique seu desde a pergunta = é o oponente/CPU (forte).
      // Clicar numa carta dele pra ler NÃO decide sozinho: precisa somar 2 antes de mostrar qualquer coisa da mão.
      if (p && (p.type === MSG.SEL_IDLE || p.type === MSG.SEL_BATTLE)) {
        const since = lastInput > p.t;
        // só a PRIMEIRA resposta dentro do seu clique é sua; a CPU respondendo em seguida, na mesma tarefa, não conta
        const w = inputTask ? (inputUsed ? 0 : (inputUsed = true, 2)) : since && performance.now() - lastInput < 1500 ? 1 : !since ? -2 : 0;
        voteMe(p.player, w);
      }
      if (p && trusted() && p.player === S.me) recDecision(p, a[1]);
      try {
        const r = a[1];
        // custo é escolhido ANTES da mensagem de corrente: marca já a carta que você ativou
        if (p && trusted() && p.player === S.me && r) {
          const pm = p.msg || p;
          if (p.type === MSG.SEL_IDLE && r.action === 5) { const x = (pm.activates || [])[r.index]; if (x) S.myAct = x.code; }
          if (p.type === MSG.SEL_BATTLE && r.action === 0) { const x = (pm.activates || pm.chains || [])[r.index]; if (x) S.myAct = x.code; }
          if (p.type === MSG.SEL_CHAIN && r.index != null && r.index >= 0) { const x = (pm.selects || pm.chains || [])[r.index]; if (x) S.myAct = x.code; }
        }
        if (p && p.player === S.me && p.type === MSG.SEL_IDLE) {
          const pm = p.msg || p;
          const sp = r && r.action === 1 ? (pm.special_summons || [])[r.index] : null;
          S.synchro = sp && sp.location === LOC.EXTRA && S.state ? { code: sp.code, plan: synchroPlan(S.state, sp.code) } : null;
        }
        // carta da mão dele que você mesmo escolheu, logo depois de ver a mão (Trap Dustshoot)
        if (p && p.type === MSG.SEL_CARD && r && Array.isArray(r.indicies)) {
          const V = S.viu[p.player], L = (p.msg || {}).selects || [];
          if (V && V.handTurn === S.turn) V.picks = r.indicies.map((i) => L[i]).filter((x) => x && x.controller === 1 - p.player && x.location === LOC.HAND && V.hand.includes(Number(x.code))).map((x) => Number(x.code));
        }
        if (p && p.player === S.me && p.type === MSG.SEL_BATTLE && r && r.action === 1) {
          const pm = p.msg || p;
          S.attacker = (pm.attacks || pm.attackable || [])[r.index] || null;
        }
      } catch { S.synchro = null; }
      S.pending = null;
      S.prompt = null;
      schedule();
    });
  }
  let lastInput = 0;
  let inputTask = false; // true enquanto o jogo processa um clique/tecla seu (mesma tarefa do evento)
  let inputUsed = false;
  let orderHint = null;
  for (const ev of ['pointerdown', 'pointerup', 'click', 'keydown']) {
    addEventListener(ev, (e) => {
      if (e.composedPath && e.composedPath().includes(ui.host)) return; // cliques no painel não contam
      lastInput = performance.now();
      inputTask = true; inputUsed = false;
      setTimeout(() => { inputTask = false; }, 0);
    }, true);
  }
  // lado confirmado (ou escolhido por você) = só aí a extensão lê mão/deck e mostra sugestões
  const trusted = () => S.me != null && (S.manualMe || S.meConfirmed);
  function voteMe(player, w) {
    if (!w) return;
    if (S.manualMe) {
      // escolha manual vale até aparecer prova forte do contrário (o lado escolhido jogou sem clique seu)
      const strongOther = (w <= -2 && player === S.me) || (w >= 2 && player !== S.me);
      if (!strongOther) return;
      S.manualMe = false; S.meConfirmed = false; S.me = null; S.meZ = 0; S.meStrong = [false, false];
      if (S.rec) { S.rec.decisoes = []; S.rec.meuDeck = null; S.rec.eventos = []; S.rec.vistas = []; }
      S.oppSeen.clear(); S.oppMem.clear(); S.state = null; S.lastAdvice = null; S.lastAdviceFor = null; S.lastAdviceState = null; S.prompt = null;
      S.meNote = 'O lado que você escolheu jogou sem nenhum clique seu, então não é o seu. Voltei pra detecção automática.';
    }
    S.meZ = Math.max(-6, Math.min(6, S.meZ + (player === 0 ? w : -w)));
    if (Math.abs(w) >= 2) S.meStrong[w > 0 ? player : 1 - player] = true; // prova forte de quem é você
    const want = S.meZ >= 2 ? 0 : S.meZ <= -2 ? 1 : null;
    if (want == null || !S.meStrong[want]) return; // cliques de leitura no turno dele nunca decidem sozinhos
    if (S.meConfirmed && want === S.me) return;
    if (S.meConfirmed && Math.abs(S.meZ) < 4) return; // pra trocar depois de confirmado precisa de muita prova
    if (S.meConfirmed) { if (S.rec) { S.rec.decisoes = []; S.rec.meuDeck = null; S.rec.eventos = []; S.rec.vistas = []; } S.oppSeen.clear(); S.oppMem.clear(); } // registros do lado errado vão fora
    S.me = want; S.meConfirmed = true; S.meNote = null; S.meZ = want === 0 ? 2 : -2;
    S.lastAdviceFor = null; S.lastAdvice = null; S.lastAdviceState = null;
    S.prompt = S.pending && S.pending.player === S.me ? S.pending.msg : null;
  }
  addEventListener('click', (e) => {
    const b = e.target && e.target.closest && e.target.closest('button');
    const txt = ((b && b.innerText) || '').toLowerCase();
    if (/jogar primeiro|play first/.test(txt)) orderHint = 0;
    else if (/jogar em segundo|play second/.test(txt)) orderHint = 1;
  }, true);

  function resetDuel() {
    try { clearTimeout(timer); } catch {}
    S.lastAdvice = null; S.lastAdviceFor = null; S.lastAdviceState = null; locksMemo = null;
    Object.assign(S, { me: S.manualMe ? S.me : null, meConfirmed: false, meNote: null, meZ: 0, meStrong: [false, false], attackedSeqs: new Set(), attackCount: new Map(), equips: [], borrowed: new Set(), chainLen: 0, chainCodes: [], pending: null, prompt: null, lastEvent: null, turn: 0, attacker: null, myAct: null,
      turnPlayer: null, phase: 0, log: [], oppSeen: new Map(), oppMem: new Map(), viu: [newView(), newView()], acts: [], synchro: null, state: null, over: null });
  }

  const opp = () => (S.me == null ? null : 1 - S.me);
  const who = (p) => (S.me == null ? `Jogador ${p + 1}` : p === S.me ? 'Você' : 'Oponente');
  const pushLog = (t) => {
    const line = `T${S.turn} · ${t}`;
    S.log.push(line); if (S.log.length > 60) S.log.shift();
    if (S.rec && S.rec.eventos.length < 600) S.rec.eventos.push(line);
  };

  // ---------- registros (salvos neste navegador, no site) ----------
  const REC_KEY = 'duel-assistant.registros';
  const REC_MAX = 30;
  const strip = (h) => String(h).replace(/<[^>]+>/g, '');
  // nunca grava carta escondida do oponente (mão, deck ou virada pra baixo)
  const hiddenOpp = (x) => {
    if (!x || !trusted()) return true;
    if (x.controller == null) {
      const P = S.state && S.state.players[S.me];
      return !(P && [...(P.hand || []), ...P.monsters, ...P.spells].some((y) => y && y.code === x.code));
    }
    if (x.controller === S.me) return false;
    if (x.location & LOC.GRAVE) return false;
    if (x.location & (LOC.HAND | LOC.DECK | LOC.EXTRA)) return true;
    if (x.position != null && x.position !== 0) return (x.position & (POS.FU_ATK | POS.FU_DEF)) === 0;
    const sp = S.state && S.state.players[x.controller];
    const z = x.location & LOC.MZONE ? sp && sp.monsters[x.sequence] : x.location & LOC.SZONE ? sp && sp.spells[x.sequence] : null;
    return !(z && z.known && z.faceup);
  };
  const names = (list) => (list || []).map((x) => (hiddenOpp(x) ? 'carta escondida do oponente' : card(x.code).name));
  function loadRecs() { try { return JSON.parse(localStorage.getItem(REC_KEY) || '[]'); } catch { return []; } }
  function saveRecs(list) {
    while (list.length) {
      try { localStorage.setItem(REC_KEY, JSON.stringify(list)); return; } catch { list.splice(0, Math.max(1, list.length >> 1)); }
    }
  }
  function startRec() {
    S.rec = { id: Date.now(), inicio: new Date().toISOString(), versao: 2, eu: null, oponente: '', meuDeck: null, meuDeckCodes: null, eventos: [], vistas: [], decisoes: [], resultado: null };
  }
  function sanitizeItem(x) {
    if (!x || typeof x !== 'object') return null;
    const hide = hiddenOpp(x);
    const out = { code: hide ? 0 : (x.code || 0) };
    if (x.controller != null) out.controller = x.controller;
    if (x.location != null) out.location = x.location;
    if (x.sequence != null) out.sequence = x.sequence;
    if (x.position != null) out.position = x.position;
    const desc = x.description ?? x.desc;
    if (desc != null && desc !== 0) out.description = desc;
    return out;
  }
  function sanitizePrompt(m) {
    if (!m || typeof m !== 'object') return null;
    const out = { type: m.type, player: m.player };
    for (const k of ['code', 'to_bp', 'to_ep', 'can_battle_phase', 'min', 'max', 'amount', 'options']) if (m[k] != null) out[k] = m[k];
    for (const k of ['summons', 'special_summons', 'monster_sets', 'spell_sets', 'activates', 'pos_changes', 'chains', 'selects', 'selects_must', 'select_cards', 'unselect_cards', 'attacks', 'attackable']) {
      if (Array.isArray(m[k])) out[k] = m[k].map(sanitizeItem).filter(Boolean);
    }
    return out;
  }
  function snapshotOf(st, m) {
    if (!st || !trusted()) return null;
    const players = [0, 1].map((p) => {
      const P = st.players[p];
      if (!P) return null;
      const mine = p === S.me;
      const monsters = (P.monsters || []).map((x) => {
        if (!x) return null;
        if (mine || (x.known && x.faceup)) return { seq: x.seq, faceup: !!x.faceup, atkPos: !!x.atkPos, known: true, code: x.code || 0, atk: x.atk, def: x.def, level: x.level };
        if (x.known && x.mem != null) return { seq: x.seq, faceup: false, atkPos: !!x.atkPos, known: true, mem: x.mem, code: x.code, atk: x.atk, def: x.def, level: x.level }; // já tinha sido mostrada
        return { seq: x.seq, faceup: false, atkPos: !!x.atkPos, known: false, code: 0, atk: null, def: null, level: null };
      });
      const spells = (P.spells || []).map((x) => {
        if (!x) return null;
        if (mine || (x.known && x.faceup)) return { seq: x.seq, faceup: !!x.faceup, known: true, code: x.code || 0 };
        if (x.known && x.mem != null) return { seq: x.seq, faceup: false, known: true, mem: x.mem, code: x.code };
        return { seq: x.seq, faceup: false, known: false, code: 0 };
      });
      return {
        lp: P.lp, deckSize: P.deckSize, handSize: P.handSize, graveSize: P.graveSize, banishSize: P.banishSize, extraSize: P.extraSize,
        monsters, spells, grave: (P.grave || []).slice(), removed: (P.removed || []).slice(),
        ...(mine && P.hand ? { hand: P.hand.map((h) => ({ code: h.code, atk: h.atk, def: h.def, level: h.level })) } : {}),
        ...(mine && P.extra ? { extra: P.extra.slice() } : {}),
      };
    });
    const ev0 = S.lastEvent;
    let lastEvent = null;
    if (ev0) {
      if (ev0.kind === 'attack') lastEvent = { kind: 'attack', player: ev0.player, attacker: ev0.attacker || null, target: ev0.target || null, turn: ev0.turn, phase: ev0.phase };
      else if (ev0.faceDown) lastEvent = { kind: ev0.kind, player: ev0.player, faceDown: true };
      else if (ev0.card && ev0.card.code) lastEvent = { kind: ev0.kind, player: ev0.player, code: ev0.card.code, fromGrave: !!ev0.fromGrave };
    }
    return {
      ctx: {
        me: S.me, turn: S.turn, turnPlayer: S.turnPlayer, phase: S.phase,
        chainLen: S.chainLen || 0, chainCodes: (S.chainCodes || []).slice(),
        myAct: S.myAct || null, lastEvent,
        attackedSeqs: [...(S.attackedSeqs || [])],
        attackCount: [...(S.attackCount || [])],
        visto: (() => { const V = S.viu[S.me]; return { deck: V.deck ? [...V.deck] : null, deckTurn: V.deckTurn, hand: V.hand.slice(), late: [...V.late] }; })(),
        equips: (S.equips || []).map((e) => ({ eq: { controller: e.eq.controller, sequence: e.eq.sequence }, tg: { controller: e.tg.controller, sequence: e.tg.sequence } })),
      },
      state: { players },
      prompt: sanitizePrompt(m),
    };
  }
  function finishRec(resultado) {
    const r = S.rec;
    if (!r) return;
    S.rec = null;
    if (!r.decisoes.length && !r.eventos.length) return; // duelo que nem começou
    if (!r.resultado) r.resultado = resultado;
    r.fim = new Date().toISOString();
    r.eu = S.me;
    if (S.state && S.me != null) {
      r.lpFinal = { eu: S.state.players[S.me].lp, oponente: S.state.players[1 - S.me].lp };
      r.deckFinal = { eu: S.state.players[S.me].deckSize, oponente: S.state.players[1 - S.me].deckSize };
    }
    const list = loadRecs().filter((x) => x.id !== r.id);
    list.push(r);
    saveRecs(list.slice(-REC_MAX));
  }
  function optionsOf(m) {
    if (m.type === MSG.SEL_IDLE) return { invocar: names(m.summons), especial: names(m.special_summons), baixarMonstro: names(m.monster_sets), baixarMagiaArmadilha: names(m.spell_sets), ativar: names(m.activates), podeBatalhar: !!m.to_bp };
    if (m.type === MSG.SEL_BATTLE) return { atacantes: names(m.attacks || m.attackable), ativar: names(m.chains) };
    if (m.type === MSG.SEL_CHAIN) return { ativar: names(m.selects || m.chains) };
    const list = [...(m.selects_must || []), ...(m.selects || m.cards || m.select_cards || [])];
    return list.length ? { cartas: names(list) } : {};
  }
  const PROMPT_NAME = { 10: 'batalha', 11: 'main', 12: 'efeito sim/não', 13: 'sim/não', 14: 'opção', 15: 'escolher carta', 16: 'responder (corrente)', 18: 'zona', 19: 'posição', 20: 'tributo', 23: 'soma', 26: 'escolher carta' };
  // traduz a resposta do motor em palavras ("Baixou monstro: Elfa Mística")
  function describeResponse(m, r) {
    if (!r || typeof r !== 'object') return '';
    const pick = (list) => { const x = (list || [])[r.index]; return x ? names([x])[0] : '?'; };
    if (m.type === MSG.SEL_IDLE) {
      return ['Invocou: ' + pick(m.summons), 'Invocação-Especial: ' + pick(m.special_summons), 'Mudou posição: ' + pick(m.pos_changes),
        'Baixou monstro: ' + pick(m.monster_sets), 'Baixou magia/armadilha: ' + pick(m.spell_sets), 'Ativou: ' + pick(m.activates),
        'Foi pra Batalha', 'Passou o turno', 'Embaralhou a mão'][r.action] || '';
    }
    if (m.type === MSG.SEL_BATTLE) {
      return ['Ativou: ' + pick(m.chains), 'Atacou com: ' + pick(m.attacks || m.attackable), 'Foi pra Main 2', 'Passou o turno'][r.action] || '';
    }
    if (m.type === MSG.SEL_CHAIN) return r.index == null || r.index < 0 ? 'Não respondeu' : 'Ativou: ' + pick(m.selects || m.chains);
    if (m.type === MSG.SEL_EFFECTYN || m.type === MSG.SEL_YESNO) return r.yes || r.answer || r.result ? 'Sim' : 'Não';
    return '';
  }
  function recDecision(p, resp) {
    if (!S.rec) return;
    const m = p.msg || {};
    if (m.type === MSG.SEL_CHAIN && !(m.selects || m.chains || []).length) return; // sem opção, nada a registrar
    if (m.type === MSG.SEL_PLACE) return; // escolha de zona não interessa
    if (S.prompt && S.lastAdviceFor !== S.prompt) { // o debounce ainda não rodou: calcula agora
      try { S.state = readState() || S.state; S.lastAdvice = suggestions(S.state); S.lastAdviceFor = S.prompt; } catch (e) { console.warn('[assistente]', e); }
    }
    const st = S.state;
    if (!S.rec.oponente) {
      const far = [...document.querySelectorAll('.far')].map((e) => e.innerText || '').join(' ').replace(/\s+/g, ' ').trim();
      S.rec.oponente = far.slice(0, 60);
    }
    if (!S.rec.meuDeck && st && st.players[S.me].deck) {
      const me = st.players[S.me];
      const cnt = {};
      const allCodes = [...me.deck, ...(me.hand || []).map((h) => h.code), ...me.grave].sort((a, b) => a - b);
      for (const c of allCodes) { const n = card(c).name; cnt[n] = (cnt[n] || 0) + 1; }
      S.rec.meuDeck = cnt;
      S.rec.meuDeckCodes = allCodes;
    }
    if (S.rec.decisoes.length >= 400) return;
    S.rec.decisoes.push({
      turno: S.turn, fase: PHASES[S.phase] || '', momento: PROMPT_NAME[m.type] || String(m.type),
      lp: st ? { eu: st.players[S.me].lp, oponente: st.players[1 - S.me].lp } : null,
      mao: st && st.players[S.me].hand ? st.players[S.me].hand.map((h) => card(h.code).name) : null,
      campoOponente: st ? st.players[1 - S.me].monsters.filter(Boolean).map((x) => (x.known ? `${card(x.code).name} ${x.atkPos ? 'ATK ' + x.atk : 'DEF ' + x.def}${x.faceup ? '' : ' (virado)'}` : 'virado pra baixo')) : null,
      opcoes: optionsOf(m),
      sugestao: adviceText(S.lastAdvice),
      jogou: describeResponse(m, big(resp)),
      resposta: big(resp),
      snap: snapshotOf(st, m),
    });
  }
  const seen = (p, code, how) => {
    if (!trusted() || p !== opp() || !code) return;
    const prev = S.oppSeen.get(code) || { n: 0, how };
    S.oppSeen.set(code, { n: prev.n + 1, how });
  };

  // ---------- memória das cartas viradas de volta ----------
  // Só entra carta que ficou pública naquela zona (virada pra cima, ativada, vinda do cemitério). Se ela é virada
  // pra baixo sem sair do lugar (Livro da Lua, Espantalho que se baixa de novo), continua sendo a mesma carta.
  // Entrada: { code, up, turn }. turn = turno em que foi virada pra baixo.
  const isUp = (pos) => pos != null && (pos & (POS.FU_ATK | POS.FU_DEF)) !== 0;
  const memKey = (c, l, s) => `${c}:${l}:${s}`;
  const onField = (l) => l === LOC.MZONE || l === LOC.SZONE;
  function memFaceUp(c, l, s, code) { if (onField(l) && s != null && code) S.oppMem.set(memKey(c, l, s), { code: Number(code), up: true, turn: null }); }
  function memFaceDown(c, l, s) { const e = S.oppMem.get(memKey(c, l, s)); if (e && e.up) { e.up = false; e.turn = S.turn; } }
  function remember(m) {
    const t = m.type;
    if (t === MSG.MOVE) {
      const from = m.from || {}, to = m.to || {};
      const k = memKey(from.controller, from.location, from.sequence);
      const was = onField(from.location) ? S.oppMem.get(k) : null;
      if (was) S.oppMem.delete(k);
      if (!onField(to.location)) return;
      const k2 = memKey(to.controller, to.location, to.sequence);
      S.oppMem.delete(k2);
      const pubFrom = from.location === LOC.GRAVE || (from.location === LOC.REMOVED && isUp(from.position)) || (onField(from.location) && isUp(from.position)) || (trusted() && from.controller === S.me && to.controller !== S.me && from.location && from.location !== LOC.DECK);
      if (isUp(to.position)) memFaceUp(to.controller, to.location, to.sequence, m.card);
      else if (was || (pubFrom && m.card)) S.oppMem.set(k2, { code: was ? was.code : Number(m.card), up: false, turn: S.turn });
    } else if (t === MSG.POS_CHANGE) {
      if (isUp(m.prev_position) || isUp(m.position)) memFaceUp(m.controller, m.location, m.sequence, m.code);
      if (m.position != null && !isUp(m.position)) memFaceDown(m.controller, m.location, m.sequence);
    } else if (t === MSG.CHAINING) {
      if (m.controller != null) memFaceUp(m.controller, m.location, m.sequence, m.code);
    } else if (t === MSG.SWAP) {
      const a = m.card1 || {}, b = m.card2 || {};
      const ka = memKey(a.controller, a.location, a.sequence), kb = memKey(b.controller, b.location, b.sequence);
      const ea = S.oppMem.get(ka), eb = S.oppMem.get(kb);
      S.oppMem.delete(ka); S.oppMem.delete(kb);
      if (ea) S.oppMem.set(kb, ea);
      if (eb) S.oppMem.set(ka, eb);
    } else if (t === MSG.SHUFFLE_SET) {
      // embaralhou as baixadas: não dá mais pra saber qual é qual
      for (const [k, e] of [...S.oppMem]) if (!e.up && Number(k.split(':')[1]) === m.location) S.oppMem.delete(k);
    }
  }

  // ---------- cartas dele que o jogo te mostrou (deck, mão, baixadas) ----------
  // Nunca lê o código de um movimento escondido: quando ele baixa ou compra, só a contagem muda.
  const takeOne = (list, code) => { const i = list.indexOf(code); if (i >= 0) list.splice(i, 1); return i >= 0; };
  const poolTake = (V, code) => { const n = V.deck && V.deck.get(code); if (n > 1) V.deck.set(code, n - 1); else if (n) V.deck.delete(code); };
  // carta que saiu da mão dele: só desconta do deck visto se ele comprou alguma depois
  const poolTakeHand = (V, code) => { if (V.nova > 0 && V.deck && V.deck.has(code)) { poolTake(V, code); V.nova--; } };
  const poolAdd = (V, code) => { if (V.deck && code) V.deck.set(code, (V.deck.get(code) || 0) + 1); };
  // a baixada mostrou o que é: sai da lista de onde ela veio
  function lateShown(V, key, code) {
    const e = V.late.get(key);
    if (!e || !code) return;
    V.late.delete(key);
    if (!(e.hand && takeOne(V.hand, code)) && e.deck) (e.top ? poolTake : poolTakeHand)(V, code);
  }
  function trackViews(m) {
    const t = m.type;
    for (const v of [0, 1]) {
      const V = S.viu[v], o = 1 - v;
      if (t === MSG.DRAW && m.player === o) { const n = (m.drawn || m.cards || []).length; V.hs += n; V.unk += n; V.nova += n; }
      if ((t === MSG.CHAINING || t === MSG.FLIPSUMMONING || (t === MSG.POS_CHANGE && isUp(m.position))) && m.controller === o && onField(m.location)) lateShown(V, memKey(o, m.location, m.sequence), Number(m.code));
      if (t !== MSG.MOVE) continue;
      const from = m.from || {}, to = m.to || {}, code = Number(m.card);
      const upTo = to.location === LOC.GRAVE || ((to.location === LOC.REMOVED || onField(to.location)) && isUp(to.position));
      const upFrom = from.location === LOC.GRAVE || ((from.location === LOC.REMOVED || onField(from.location)) && isUp(from.position));
      const kFrom = memKey(from.controller, from.location, from.sequence), kTo = memKey(to.controller, to.location, to.sequence);
      let shown = upFrom || upTo ? code : 0; // só carta pública nas pontas do movimento
      if (from.controller === o) {
        if (from.location === LOC.HAND) {
          V.hs = Math.max(0, V.hs - 1);
          if (upTo) { if (!takeOne(V.hand, code)) { V.unk = Math.max(0, V.unk - 1); poolTakeHand(V, code); } }
          else if (V.picks.length && !onField(to.location)) { shown = V.picks.shift(); takeOne(V.hand, shown); }
          else if (onField(to.location)) {
            const cand = [...new Set(V.hand.filter((c) => isMonster(card(c)) === (to.location === LOC.MZONE)))];
            if (V.unk === 0 && cand.length === 1) { takeOne(V.hand, cand[0]); V.put = { key: kTo, code: cand[0], turn: S.turn }; } // só podia ser ela
            else V.late.set(kTo, { deck: !!V.deck && V.nova > 0, hand: cand.length > 0 });
          }
        } else if (from.location === LOC.DECK) {
          if (upTo) poolTake(V, code);
          else if (to.location === LOC.HAND) { V.fresh++; V.nova++; }
          else if (onField(to.location)) V.late.set(kTo, { deck: !!V.deck, hand: false, top: true });
        } else if (onField(from.location)) {
          const e = S.oppMem.get(kFrom);
          if (!shown && e) shown = e.code;
          if (shown) lateShown(V, kFrom, shown);
          const was = V.late.get(kFrom);
          V.late.delete(kFrom);
          if (was && onField(to.location)) V.late.set(kTo, was);
        }
      }
      if (to.controller === o && to.location === LOC.HAND && from.location !== LOC.HAND) {
        V.hs++;
        if (shown) V.hand.push(shown); else V.unk++;
      }
      if (to.controller === o && to.location === LOC.DECK && from.location !== LOC.DECK && shown) poolAdd(V, shown);
    }
  }
  function confirmed(m) {
    const v = m.player ?? S.me;
    if (v == null) return;
    const V = S.viu[v], o = 1 - v, by = new Map();
    for (const c of m.cards || []) if (c && c.controller === o && c.code) { if (!by.has(c.location)) by.set(c.location, []); by.get(c.location).push(c); }
    for (const [loc, list] of by) {
      const codes = list.map((c) => Number(c.code));
      let all = false;
      if (loc === LOC.DECK) {
        let size = Infinity;
        try { size = big(S.lib.duelQueryField(S.duel)).players[o].deck_size; } catch { /* sem o tamanho, conta como parte do deck */ }
        all = codes.length >= size;
        if (all) {
          V.nova = 0; V.deck = new Map(); V.deckTurn = S.turn;
          for (const c of codes) poolAdd(V, c);
          for (const e of V.late.values()) e.deck = false; // o que já estava baixado não veio deste deck
        }
      } else if (loc === LOC.HAND) {
        all = codes.length >= V.hs;
        if (all) { const old = V.hand.slice(); for (const c of codes) if (!takeOne(old, c)) poolTakeHand(V, c); V.hand = codes.slice(); V.unk = 0; for (const e of V.late.values()) e.hand = false; }
        else {
          // recém-buscadas entram como novas; as outras podem ser as que eu já conhecia
          const isNew = codes.length <= V.fresh, left = V.hand.slice();
          for (const c of codes) if (isNew || !takeOne(left, c)) { V.hand.push(c); V.unk = Math.max(0, V.unk - 1); poolTakeHand(V, c); }
        }
        V.fresh = 0; V.handTurn = S.turn;
      } else if (onField(loc)) {
        for (const c of list) {
          const k = memKey(o, loc, c.sequence), e = S.oppMem.get(k);
          lateShown(V, k, Number(c.code));
          if (!e) S.oppMem.set(k, { code: Number(c.code), up: false, turn: S.turn - 1 });
        }
      }
      if (!trusted() || v !== S.me) continue;
      const cnt = {};
      for (const c of codes) { const n = card(c).name; cnt[n] = (cnt[n] || 0) + 1; }
      const where = loc === LOC.DECK ? (all ? 'o deck dele' : 'parte do deck dele') : loc === LOC.HAND ? (all ? 'a mão dele' : 'parte da mão dele') : loc === LOC.EXTRA ? 'o Deck Adicional dele' : 'carta dele';
      pushLog(`você viu ${where} (${codes.length}): ${Object.entries(cnt).map(([n, q]) => (q > 1 ? `${q}× ${n}` : n)).join(', ')}`);
      if (S.rec && (S.rec.vistas = S.rec.vistas || []).length < 100) S.rec.vistas.push({ turno: S.turn, onde: where, inteiro: all, cartas: cnt, codes: codes.slice() });
    }
  }
  // o que eu sei dele agora, além do que está à vista
  function known(st) {
    const V = trusted() && S.viu[S.me], op = V && st && st.players[opp()];
    if (!op) return { hand: [], deck: [], late: [] };
    const late = [...V.late].map(([k, e]) => { const [, l, s] = k.split(':').map(Number); return { ...e, l, s, z: (l === LOC.MZONE ? op.monsters : op.spells)[s] }; }).filter((e) => e.z && !e.z.faceup && !e.z.known && (e.deck || e.hand));
    const loose = late.some((e) => e.hand);
    return { hand: op.handSize || loose ? V.hand.slice() : [], loose, deck: V.deck ? [...V.deck] : [], deckTurn: V.deckTurn, late };
  }

  function onMessage(m) {
    try { trackViews(m); } catch (e) { console.warn('[assistente]', e); }
    try { remember(m); } catch (e) { console.warn('[assistente]', e); }
    for (const V of S.viu) if (V.put) { S.oppMem.set(V.put.key, { code: V.put.code, up: false, turn: V.put.turn }); V.put = null; }
    const t = m.type;
    if (SELECTS.has(t)) {
      if (t === MSG.SEL_IDLE) S.attacker = null;
      S.pending = { type: t, player: m.player, t: performance.now(), msg: m };
      const emptyChain = t === MSG.SEL_CHAIN && !(m.selects || m.chains || []).length;
      if (trusted() && m.player === S.me && !emptyChain) S.prompt = m;
      return;
    }
    switch (t) {
      case MSG.NEW_TURN: S.borrowed = new Set(); S.chainLen = 0; S.chainCodes = []; S.attackedSeqs.clear(); S.attackCount.clear(); S.attacker = null; S.turn++; S.turnPlayer = m.player; S.acts = []; S.synchro = null; S.lastEvent = null; pushLog(`turno de ${who(m.player)}`); break;
      case MSG.NEW_PHASE: S.chainLen = 0; S.chainCodes = []; S.phase = m.phase; if (!inBattle(m.phase)) { S.lastEvent = null; S.attacker = null; } break;
      case MSG.WIN:
        S.over = m.player;
        pushLog(`fim de jogo — venceu ${who(m.player)}`);
        if (S.rec) S.rec.resultado = S.me == null ? `venceu jogador ${m.player + 1}` : m.player === S.me ? 'vitória' : 'derrota';
        { const duelRef = S.duel; setTimeout(() => { if (S.duel !== duelRef) return; S.state = readState() || S.state; finishRec(); ui.render(); }, 200); }
        break;
      case MSG.SUMMONING: case MSG.SPSUMMONING: case MSG.FLIPSUMMONING: {
        const p = m.controller ?? m.player;
        const pos = m.position ?? m.pos;
        if (pos != null && (pos & (POS.FD_ATK | POS.FD_DEF)) && !(trusted() && p === S.me)) {
          S.lastEvent = { kind: 'summon', player: p, card: { code: 0, name: 'um monstro virado pra baixo', nameEn: '', textEn: '', type: 1, atk: -1 }, atk: -1, faceDown: true };
          pushLog(`${who(p)} baixou um monstro`);
          break;
        }
        const c = card(m.code ?? m.card);
        S.lastEvent = { kind: 'summon', player: p, card: c, atk: c.atk };
        seen(p, c.code, 'invocou');
        pushLog(`${who(p)} invocou ${c.name}`);
        break;
      }
      case MSG.CHAIN_END: S.myAct = null; S.chainLen = 0; S.chainCodes = []; break;
      case MSG.CHAINING: {
        const p = m.controller ?? m.player;
        const c = card(m.code ?? m.card);
        S.lastEvent = { kind: 'activate', player: p, card: c, fromGrave: m.location === LOC.GRAVE };
        S.chainLen = (S.chainLen || 0) + 1;
        (S.chainCodes = S.chainCodes || []).push(c.code);
        S.acts.push({ player: p, code: c.code }); if (S.acts.length > 4) S.acts.shift();
        if (trusted() && p === S.me) S.myAct = c.code;
        seen(p, c.code, 'ativou');
        pushLog(`${who(p)} ativou ${c.name}`);
        break;
      }
      case 93: { // EQUIP
        try {
          const eq = m.card || (m.cards && m.cards[0]);
          const tg = m.target || m.equip_target || (m.cards && m.cards[1]);
          if (eq && tg) { S.equips = (S.equips || []).filter((x) => !(x.eq.controller === eq.controller && x.eq.sequence === eq.sequence)); S.equips.push({ eq, tg }); }
        } catch (e) { console.warn('[assistente]', e); }
        break;
      }
      case MSG.ATTACK: {
        const a = m.attacker || m.card || {};
        const p = a.controller ?? m.player;
        S.lastEvent = { kind: 'attack', player: p, attacker: a, target: m.target || m.defender || null, turn: S.turn, phase: S.phase };
        if (a.sequence != null) { const k = `${p}:${a.sequence}`; S.attackedSeqs.add(k); S.attackCount.set(k, (S.attackCount.get(k) || 0) + 1); }
        break;
      }
      case MSG.DAMAGE: case MSG.PAY_LPCOST: pushLog(`${who(m.player)} perdeu ${m.amount} LP`); break;
      case MSG.RECOVER: pushLog(`${who(m.player)} ganhou ${m.amount} LP`); break;
      case MSG.MOVE: {
        // só registra cartas do oponente quando ficam públicas
        const to = m.to || {}; const from = m.from || {};
        const faceup = (to.position & (POS.FU_ATK | POS.FU_DEF)) !== 0;
        const publicDest = to.location === LOC.GRAVE || (to.location === LOC.REMOVED && faceup) ||
          ((to.location === LOC.MZONE || to.location === LOC.SZONE) && faceup);
        // carta vai pro cemitério/banidos do DONO (roubada volta pro dono)
        const owner = to.location === LOC.GRAVE || to.location === LOC.REMOVED ? to.controller ?? from.controller : from.controller ?? to.controller;
        if (publicDest && m.card && !S.oppSeen.has(Number(m.card))) seen(owner, m.card, 'mostrou');
        // monstro dele que veio pro meu campo (Brain Control): volta no fim do turno, tributo de graça
        if (from.location === LOC.MZONE && to.location === LOC.MZONE && S.me != null && from.controller === opp() && to.controller === S.me) (S.borrowed = S.borrowed || new Set()).add(to.sequence);
        if (S.borrowed && from.location === LOC.MZONE && from.controller === S.me && !(to.location === LOC.MZONE && to.controller === S.me)) S.borrowed.delete(from.sequence);
        if (from.location === LOC.MZONE) { const k = `${from.controller}:${from.sequence}`; S.attackedSeqs.delete(k); S.attackCount.delete(k); } // quem entrar nessa zona ainda não atacou
        // equipamento ou monstro equipado saiu da zona (ou mudou de zona no MZONE)
        if (S.equips && S.equips.length && (from.location === LOC.MZONE || from.location === LOC.SZONE)) {
          const same = (x) => x && x.controller === from.controller && x.sequence === from.sequence;
          if (from.location === LOC.MZONE && to.location === LOC.MZONE && to.controller != null && to.sequence != null) {
            for (const e of S.equips) if (same(e.tg)) e.tg = { ...e.tg, controller: to.controller, sequence: to.sequence };
          } else {
            S.equips = S.equips.filter((e) => !(from.location === LOC.SZONE ? same(e.eq) : same(e.tg)));
          }
        }
        break;
      }
      case MSG.SWAP: {
        const a = m.card1, b = m.card2;
        if (!a || !b || a.controller == null || a.sequence == null || b.controller == null || b.sequence == null) break;
        const same = (x, y) => x && x.controller === y.controller && x.sequence === y.sequence;
        if (S.equips && S.equips.length) {
          for (const e of S.equips) {
            if (a.location === LOC.MZONE && b.location === LOC.MZONE) {
              if (same(e.tg, a)) e.tg = { ...e.tg, controller: b.controller, sequence: b.sequence };
              else if (same(e.tg, b)) e.tg = { ...e.tg, controller: a.controller, sequence: a.sequence };
            }
            if (a.location === LOC.SZONE && b.location === LOC.SZONE) {
              if (same(e.eq, a)) e.eq = { ...e.eq, controller: b.controller, sequence: b.sequence };
              else if (same(e.eq, b)) e.eq = { ...e.eq, controller: a.controller, sequence: a.sequence };
            }
          }
        }
        for (const x of [a, b]) if (x.location === LOC.MZONE) {
          const k = `${x.controller}:${x.sequence}`;
          S.attackedSeqs.delete(k); S.attackCount.delete(k);
        }
        if (a.location === LOC.MZONE && b.location === LOC.MZONE && S.me != null) {
          S.borrowed = S.borrowed || new Set();
          if (a.controller !== b.controller) {
            const mineSeq = a.controller === S.me ? a.sequence : b.controller === S.me ? b.sequence : null;
            if (mineSeq != null) S.borrowed.delete(mineSeq);
          } else if (a.controller === S.me) {
            const hadA = S.borrowed.has(a.sequence), hadB = S.borrowed.has(b.sequence);
            if (hadA) S.borrowed.add(b.sequence); else S.borrowed.delete(b.sequence);
            if (hadB) S.borrowed.add(a.sequence); else S.borrowed.delete(a.sequence);
          }
        }
        break;
      }
      case MSG.CONFIRM_DECKTOP: case MSG.CONFIRM_EXTRATOP: // o jogo mostra pros dois
        for (const c of m.cards || []) seen(c.controller, c.code, 'revelou');
        break;
      case MSG.CONFIRM_CARDS:
        confirmed(m);
        if (trusted() && (m.player == null || m.player === S.me)) for (const c of m.cards || []) seen(c.controller, c.code, 'revelou');
        break;
      default:
    }
  }

  // ---------- leitura do estado ----------
  function q(controller, location) {
    try { return big(S.lib.duelQueryLocation(S.duel, { flags: QFLAGS, controller, location })) || []; }
    catch { return []; }
  }
  function readState() {
    if (!S.lib || !S.duel) return null;
    let f;
    try { f = big(S.lib.duelQueryField(S.duel)); } catch { return null; }
    const me = S.me;
    const players = [0, 1].map((p) => {
      const fp = f.players[p];
      const mine = trusted() && p === me;
      const pub = (x) => x && (mine || (x.isPublic && x.position != null && (x.position & (POS.FU_ATK | POS.FU_DEF)) !== 0));
      const mon = q(p, LOC.MZONE).map((x, i) => x && {
        seq: i, pos: x.position, faceup: (x.position & (POS.FU_ATK | POS.FU_DEF)) !== 0,
        atkPos: (x.position & (POS.FU_ATK | POS.FD_ATK)) !== 0,
        known: pub(x), code: pub(x) ? x.code : 0, atk: pub(x) ? x.attack : null, def: pub(x) ? x.defense : null, level: pub(x) ? x.level : null,
      });
      const st = q(p, LOC.SZONE).map((x, i) => x && {
        seq: i, faceup: (x.position & (POS.FU_ATK | POS.FU_DEF)) !== 0, known: pub(x), code: pub(x) ? x.code : 0,
      });
      const grave = q(p, LOC.GRAVE).filter(Boolean).map((x) => x.code);
      const removed = q(p, LOC.REMOVED).filter(Boolean).filter((x) => x.isPublic || mine).map((x) => x.code);
      const hand = mine ? q(p, LOC.HAND).filter(Boolean).map((x) => ({ code: x.code, atk: x.attack, def: x.defense, level: x.level })) : null;
      const deck = mine ? q(p, LOC.DECK).filter(Boolean).map((x) => x.code).sort((a, b) => a - b) : null; // só contagem, nunca a ordem
      const extra = mine ? q(p, LOC.EXTRA).filter(Boolean).map((x) => x.code) : null;
      // confere a memória com o que está à vista e devolve a identidade das que foram viradas de volta
      for (const [l, list] of [[LOC.MZONE, mon], [LOC.SZONE, st]]) list.forEach((x, i) => {
        const k = memKey(p, l, i);
        if (!x) { S.oppMem.delete(k); return; }
        if (x.faceup) { if (pub(x) || x.known) memFaceUp(p, l, i, x.code); return; }
        memFaceDown(p, l, i);
        const e = S.oppMem.get(k);
        if (mine || !e || !trusted()) return;
        const c = card(e.code);
        Object.assign(x, { known: true, code: e.code, mem: e.turn }, l === LOC.MZONE ? { atk: c.atk, def: c.def, level: c.level } : {});
      });
      return {
        lp: fp.lp > 0x7fffffff ? 0 : fp.lp, deckSize: fp.deck_size, handSize: fp.hand_size ?? q(p, LOC.HAND).filter(Boolean).length, graveSize: fp.grave_size,
        banishSize: fp.banish_size, extraSize: fp.extra_size,
        monsters: mon, spells: st, grave, removed, hand, deck, extra,
      };
    });
    return { players, chain: f.chain || [] };
  }

  // ---------- cérebro: sugestões ----------
  // Cada sugestão é um passo: { kind, code, html }. kind define a cor/ícone na tela.
  const KIND = {
    letal: 'LETAL', ativar: 'Ativar', especial: 'Especial', invocar: 'Invocar', baixar: 'Baixar',
    atacar: 'Atacar', guardar: 'Guardar', depois: 'Depois', aviso: 'Atenção', info: 'Dica', ele: 'Ele ativou', virar: 'Virar', material: 'Material', defesa: 'Defesa',
  };
  // meta (estruturada, nunca parseada do HTML): use = cópias que o passo consome [{code, role, zone}]
  // zone 'hand' (cópias na mão) ou 'field' (cópias no campo); alvo = seq do monstro dele; solo = efeito de atacante único
  const step = (kind, code, html, meta = {}) => ({ kind, code: code || 0, html, ...meta });
  const use = (code, role, zone) => ({ code, role, zone });
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const pct = (x) => `${Math.round(x * 100)}%`;
  function textHas(c, re) { return re.test(c.textEn || '') || re.test(c.text || ''); }
  function attackersFrom(prompt) {
    const list = prompt.attacks || prompt.attackable || prompt.attackers || prompt.attack_cards || [];
    return list.map((a) => ({ ...a, c: card(a.code) }));
  }

  // efeito que se usa da mão (Kalut, Gorz, Honest, Kuriboh…): vale guardar
  const handEffect = (c) => isMonster(c) && textHas(c, /(send|discard) this card from your hand|you can discard this card(?: to the (?:gy|graveyard))?[;:,]|special summon this card from your hand.*(damage|take|battle)|when you take (battle )?damage.*special summon this card|during the damage step.*this card from your hand/i);
  const isHandTrapOnly = (c) => handEffect(c) && (c.atk || 0) <= 500 && (c.def || 0) <= 500;
  const isAttackBanishDraw = (c) => isMonster(c) && /targeted for an attack.{0,40}banish this card.{0,40}draw 1 card.{0,30}end the battle phase/i.test(c.textEn || '');
  const isBanishTwoDraw = (c) => isMonster(c) && /target 1 face-up monster you control and this card.{0,40}banish both.{0,40}draw 2 cards/i.test(c.textEn || '');
  // normaliza variações antigas e novas do texto em inglês (pré-PSCT vs PSCT)
  const normText = (t) => String(t || '')
    .replace(/\bLife Points\b/gi, 'LP')
    .replace(/\bpoints of damage\b/gi, 'damage')
    .replace(/\bremove from play\b|\bremoved from play\b/gi, 'banish')
    .replace(/\bGraveyard\b/gi, 'GY')
    .replace(/\bhis\/her side of the field\b|\bhis side of the field\b/gi, 'their field')
    .replace(/\byour opponent'?s side of the field\b/gi, "your opponent's field");
  const isLossBulletEn = (b) => /banish this card.{0,80}(?:top of your deck|place .{0,40}on (?:the )?top)/i.test(normText(b)) && !/\bdraw\b|special summon|destroy|opponent/i.test(b);
  // divide carta com vários efeitos (●) em lista estruturada, casando EN e PT pelo índice
  const cardBullets = (c) => {
    const en = (c && c.textEn || '').split('●').slice(1);
    const pt = (c && c.text || '').split('●').slice(1);
    return en.map((rawEn, idx) => {
      const txt = (pt.length === en.length ? pt[idx] : rawEn).trim().replace(/\s+/g, ' ');
      return { idx, num: idx + 1, en: rawEn.trim(), pt: txt.length > 120 ? txt.slice(0, 117) + '…' : txt, isLoss: isLossBulletEn(rawEn) };
    });
  };
  // mapeia a descrição do ocgcore (code*16 + índice do efeito) pro ● exato da carta
  const effectFromDesc = (c, desc) => {
    const d = Number(desc);
    if (!c || !c.code || !d || d < 16) return null;
    if (Math.floor(d / 16) !== Number(c.code)) return null;
    const idx = d % 16;
    const bs = cardBullets(c);
    return bs[idx] || null;
  };
  // carta com vários efeitos (●): devolve o texto em PT do efeito que casa com reEn, pra pessoa achar a opção certa no jogo
  const bulletPt = (c, reEn) => {
    const hit = cardBullets(c).find((b) => reEn.test(b.en) || reEn.test(normText(b.en)));
    return hit ? hit.pt : '';
  };
  // efeito que só bane carta sua e devolve carta da mão pro deck: perde carta, nunca sugerir
  const lossBullet = (c) => { const hit = cardBullets(c).find((b) => b.isLoss); return hit ? hit.pt : ''; };
  // monstro que gera valor ao chegar no cemitério (fichas, volta carta pra mão…): o melhor custo/descarte/material
  const gyTrigger = (c) => isMonster(c) && /if this card is sent to the (?:gy|graveyard)[^.]{0,20}:|when this card is sent from the hand to the (?:gy|graveyard)/i.test(normText(c.textEn || ''));
  // condição de material de Sincro escrita na carta ("Cannot be used as Synchro Material, except for…")
  function synMatOk(m, sc, others) {
    const t = normText(card(m.code).textEn || '');
    if (!/cannot be used as (?:a )?synchro material/i.test(t)) return true;
    const ex = t.match(/cannot be used as (?:a )?synchro material,? except for the synchro summon of (?:a |an )?([^.]{0,90})/i);
    if (!ex) return false;
    const cond = ex[1], st = normText(sc.textEn || '');
    let ok = false;
    const lists = cond.match(/lists? (?:a |an )?"([^"]+)" tuner/i);
    if (lists) ok = new RegExp('"[^"]*' + escRe(lists[1]) + '[^"]*"', 'i').test(st);
    const race = cond.match(/^(\w[\w-]*) monster/i);
    if (!lists && race) ok = raceName(sc.code).toLowerCase() === race[1].toLowerCase();
    if (ok && /the other synchro materials?(?:\(s\))? cannot be level (\d+)/i.test(t)) {
      const bad = +t.match(/the other synchro materials?(?:\(s\))? cannot be level (\d+)/i)[1];
      if (others.some((o) => o.lv === bad)) ok = false;
    }
    return ok;
  }
  // Sincros do Extra que este regulador fecha somando um dos níveis possíveis (respeita restrição de material escrita no regulador)
  function synchroReach(tunerCode, levels, extra) {
    const t = card(tunerCode);
    const out = [];
    for (const e of [...new Set(extra || [])]) {
      const sc = card(e);
      if (!(sc.type & TYPE.SYNCHRO)) continue;
      for (const l of levels) {
        if (t.level + l !== sc.level) continue;
        const other = [{ lv: l }];
        const named = (normText(sc.textEn || '').match(/^"([^"]+)"\s*\+/) || [])[1];
        const sub = (normText(t.textEn || '').match(/substitute this card for any 1 "([^"]+)" tuner/i) || [])[1];
        if (named && !(t.nameEn === named || (sub && named.includes(sub)))) continue;
        if (!synMatOk({ code: tunerCode }, sc, other)) continue;
        out.push(sc); break;
      }
    }
    return out.sort((a, b) => (b.atk || 0) - (a.atk || 0));
  }
  const isHandResetFlip = (c) => isMonster(c) && (Number((S.byCode.get(c.code) || {}).type) & TYPE.FLIP) !== 0 && /both players discard their entire hands?,? then draw (\d+)/i.test(c.textEn || '');
  const isDefenseTokens = (c) => !isMonster(c) && /special summon (\d|two|three|four) .{0,40}tokens?.{0,60}defense position/i.test(normText(c.textEn || '')) && !/opponent'?s field/i.test(normText(c.textEn || ''));
  const isSearchOnFieldGY = (c) => isMonster(c) && /(?:sent|goes) from the field to the gy.{0,40}add 1 .*monster.*from your deck to your hand/i.test(normText(c.textEn || ''));
  // efeito no cemitério (Vayu, Plaguespreader…): prefere cemitério a banir
  const graveEffect = (c) => textHas(c, /(if|while) this card is in (the|your) (graveyard|gy)|this card in your (graveyard|gy)|banish this card from your (graveyard|gy)|remove (this card in your graveyard|this card from your graveyard) from play|remove from play this card/i);

  // "If you control a "Blackwing" monster other than "X", you can Special Summon this card (from your hand)"
  function freeSummonAfter(c) {
    const m = (c.textEn || '').match(/if you control (?:a|an) "([^"]+)" monster(?: other than "([^"]+)")?,? you can special summon this card \(from your hand\)/i);
    return m ? { arche: m[1], except: m[2] || '' } : null;
  }

  // monstro que tira o alvo no começo da Etapa de Dano, sem olhar ATK (Catastor, Grand Mole)
  const _autoKill = new Map();
  const autoKillText = (code) => {
    if (_autoKill.has(code)) return _autoKill.get(code);
    const m = (card(code).textEn || '').match(/at the start of the damage step, if this card battles (?:a|an) (face-up )?(?:non-(\w+) )?(?:opponent's )?monster:? (?:you can )?(destroy that monster|return both)/i);
    if (S.byCode.size) _autoKill.set(code, m);
    return m;
  };
  const autoKill = (code, t) => {
    const m = t && autoKillText(code);
    if (!m) return null;
    if (m[1] && !t.faceup) return null;
    if (m[2] && attrName(t.code) === m[2].toUpperCase()) return null;
    return /return both/i.test(m[3]) ? 'bounce' : 'destroy';
  };
  // ---------- ataques múltiplos e equipamentos (qualquer deck, pelo texto da carta) ----------
  const _multi = new Map();
  // quantas vezes o monstro ataca: n fixo, perEquip (Ben Kei) e defAgain (ataca de novo ao atacar monstro em defesa)
  function multiAtk(code) {
    if (_multi.has(code)) return _multi.get(code);
    const c = card(code), t = isMonster(c) ? normText(c.textEn) : '';
    const r = {
      n: /can (?:make a second attack|attack twice|make (?:up to )?(?:2|two) attacks) during (?:each|your|the same|the) battle phase/i.test(t) ? 2 : 1,
      perEquip: +((t.match(/for each equip card equipped to this card, it gains (\d+) additional attack/i) || [])[1] || 0),
      defAgain: /if this card attacks a defense position monster, it can make a second attack in a row/i.test(t),
    };
    r.special = r.n > 1 || r.perEquip > 0 || r.defAgain;
    if (S.byCode.size) _multi.set(code, r);
    return r;
  }
  const _equip = new Map();
  // magia de equipamento que fortalece: quanto dá, por carta/monstro, perfurante, em quem pode equipar
  function equipInfo(code) {
    if (_equip.has(code)) return _equip.get(code);
    const c = card(code), t = normText(c.textEn);
    let r = null;
    if (isSpell(c) && (Number(c.type) & TYPE.EQUIP) && !/equipped monster cannot (?:declare an )?attack|take control|loses \d+ atk/i.test(t)) {
      const m = t.match(/equipped monster gains (\d+) ATK(?:\s*(?:\/|and)\s*DEF)?(?: for each ([^.]+))?/i);
      const pierce = /equipped monster attacks a defense position monster.{0,60}(?:piercing|inflict)/i.test(t);
      const per = !m || !m[2] ? null : /spell.{0,8}trap/i.test(m[2]) && /you control/i.test(m[2]) ? 'st' : /monster/i.test(m[2]) && /you control/i.test(m[2]) ? 'mon' : 'x';
      if ((m || pierce) && per !== 'x') {
        const only = t.match(/equip(?:ped)? only to (?:a |an )?(?:"([^"]+)"|([\w-]+?)(?:-type)? monster)/i);
        r = { code, plus: m ? +m[1] : 0, per, pierce, arche: only && only[1], kind: only && only[2] && !/^(?:face-up|effect|normal)$/i.test(only[2]) ? only[2].toLowerCase() : null, banishes: /leaves the field.{0,20}banish the equipped monster/i.test(t) };
      }
    }
    if (S.byCode.size) _equip.set(code, r);
    return r;
  }
  const canEquip = (ei, code) => (!ei.arche || inArche(code, ei.arche)) && (!ei.kind || raceName(code).toLowerCase() === ei.kind || attrName(code).toLowerCase() === ei.kind);
  const equipPlus = (ei, P) => (!ei ? 0 : ei.plus * (ei.per === 'st' ? P.spells.filter(Boolean).length : ei.per === 'mon' ? P.monsters.filter((m) => m && m.faceup).length : 1));
  // equipamentos já presos num monstro meu (códigos), pela ligação que o motor informou
  function equipsOn(st, seq) {
    const out = [];
    for (const e of S.equips || []) {
      if (!e.tg || e.tg.controller !== S.me || e.tg.sequence !== seq) continue;
      const z = ((st.players[e.eq.controller] || {}).spells || [])[e.eq.sequence];
      if (z && z.faceup && z.known) out.push(z.code);
    }
    return out;
  }
  const plusOf = (m, P) => (m.eqs || []).reduce((s, code) => s + equipPlus(equipInfo(code), P), 0);
  // bônus que muda com o campo (Mage Power, United We Stand): acerta o ATK depois de cada mudança
  function syncEquips(P) {
    for (const m of P.monsters) {
      if (!m || !m.eqs) continue;
      const now = plusOf(m, P);
      m.atk = Math.max(0, (m.atk || 0) + now - (m.eqNow || 0)); m.eqNow = now;
    }
  }
  const freeST = (P) => Math.max(0, 5 - P.spells.slice(0, 5).filter(Boolean).length);
  function withEquips(proj, list, seq) {
    const P0 = proj.players[S.me];
    const P = { ...P0, monsters: P0.monsters.map((m) => (m ? { ...m, eqs: (m.eqs || []).slice() } : null)), spells: P0.spells.slice() };
    const m = P.monsters.find((x) => x && x.seq === seq);
    for (const e of list) {
      if (e.from !== 'szone') {
        let i = [0, 1, 2, 3, 4].find((k) => !P.spells[k]);
        if (i == null) i = P.spells.length;
        P.spells[i] = { seq: i, faceup: true, known: true, code: e.code };
      }
      m.eqs.push(e.code);
    }
    syncEquips(P);
    return { ...proj, players: proj.players.map((x, i) => (i === S.me ? P : x)) };
  }
  // baixadas dele que eu já conheço e que param ataque. all = tira o monstro todo; senão só nega um ataque
  // carta baixada neste turno não ativa: a que já parou um ataque e se baixou de novo está gasta até o próximo turno
  const memSpent = (x) => !!(x && !x.faceup && x.known && x.mem != null && x.mem === S.turn && !isMonster(card(x.code)));
  const isSetST = (x) => !!x && !x.faceup && !memSpent(x);
  function atkStops(P) {
    return P.spells.filter((x) => x && x.known && isSetST(x) && /(?:opponent'?s|a|an) monster declares an attack/i.test(normText(card(x.code).textEn || '')))
      .map((x) => {
        const t = normText(card(x.code).textEn || '');
        const wipe = /destroy all .*attack position|end the battle phase/i.test(t);
        return { code: x.code, all: wipe || !/negate (?:the|that) attack/i.test(t), wipe };
      });
  }
  // baixada que pode tirar o monstro equipado (a que só nega ataque eu já desconto à parte)
  const equipRisk = (P) => { const soft = new Set(atkStops(P).filter((x) => !x.all).map((x) => x.code)); return P.spells.some((x) => isSetST(x) && !(x.known && soft.has(x.code))); };
  // conta com o pior caso: ele usa no ataque mais forte
  function dropStopped(pool, stops) {
    if (stops.some((s) => s.wipe)) return [];
    let left = pool.slice();
    for (const s of stops) {
      const top = left.slice().sort((a, b) => b.atk - a.atk)[0];
      if (!top) break;
      left = left.filter((a) => (s.all && top.seq != null ? a.seq !== top.seq : a !== top));
    }
    return left;
  }
  // cada ataque vira uma vaga: Ben Kei com 2 equipamentos são 3 vagas do mesmo monstro
  function attackSlots(list, inTurn) {
    const out = [];
    for (const a of list) {
      const ma = multiAtk(a.code), eqs = a.eqs || [];
      const used = inTurn && a.seq != null ? S.attackCount.get(`${S.me}:${a.seq}`) || 0 : 0;
      const n = Math.max(1, ma.n + ma.perEquip * eqs.length - used);
      const base = { ...a, pierce: piercing(a.code) || eqs.some((e) => (equipInfo(e) || {}).pierce), again: { left: ma.defAgain && !used ? 1 : 0 } };
      for (let i = 0; i < n; i++) out.push({ ...base });
    }
    return out;
  }
  // qual vaga gastar neste alvo: a que perde menos dano direto (perfurante e "ataca de novo" saem quase de graça)
  function pickAttacker(pool, t, need) {
    let i = -1, bl = 0;
    const loss = (a) => (t.atkPos ? a.atk : (a.pierce ? need : a.atk) - (a.again.left ? a.atk : 0));
    pool.forEach((a, j) => { if (a.atk > need) { const l = loss(a); if (i < 0 || l < bl) { i = j; bl = l; } } });
    return i;
  }
  const slotNames = (pool) => {
    const g = new Map();
    for (const a of pool) { const k = a.seq != null ? a.seq : a; if (!g.has(k)) g.set(k, { a, n: 0 }); g.get(k).n++; }
    return [...g.values()].map(({ a, n }) => `<b>${esc(a.name)}</b>${n > 1 ? ` (${n} vezes)` : ''}`);
  };
  // melhor uso dos equipamentos disponíveis neste campo: em quem e quais. Só gasta o que rende.
  function bestEquipPlay(proj, avail, risky) {
    const op = proj.players[opp()], P = proj.players[S.me];
    if (!avail.length) return null;
    const L0 = locks(proj), stops0 = L0.trapLock ? [] : atkStops(op);
    const fight = (pr) => simBattle(pr.players[S.me].monsters.filter((m) => m && m.faceup && m.atkPos && !m.cantAttack && canAttackUnder(L0, m)), op, true, stops0);
    const oppTop = Math.max(0, ...op.monsters.filter((m) => m && m.known && m.faceup).map((m) => m.atk || 0));
    const U = (r, n) => r.dmg + 800 * r.kills - n * (risky ? 1200 : 700);
    const base = fight(proj);
    if (base.dmg >= op.lp) return null;
    const tgs = P.monsters.filter((m) => m && m.faceup && m.atkPos && !m.cantAttack && !(L0.blockedSeq && L0.blockedSeq.has(m.seq)));
    const pool = avail.slice(0, 5);
    const room = freeST(P);
    const seen = new Set();
    let best = null;
    for (let mask = 1; mask < 1 << pool.length; mask++) {
      const list = pool.filter((_, i) => mask & (1 << i));
      if (list.filter((e) => e.from !== 'szone').length > room || list.filter((e) => e.search).length > 1) continue;
      const key = list.map((e) => e.code).sort().join(',');
      if (seen.has(key)) continue;
      seen.add(key);
      for (const m of tgs) {
        if (!list.every((e) => canEquip(equipInfo(e.code), m.code))) continue;
        const pr1 = withEquips(proj, list, m.seq);
        const r = fight(pr1);
        const stays = pr1.players[S.me].monsters.find((x) => x && x.seq === m.seq).atk <= oppTop; // ainda perde pro maior dele: morre com tudo no próximo turno
        const x = { seq: m.seq, mcode: m.code, list, r, lethal: r.dmg >= op.lp, u: U(r, list.length) - list.filter((e) => equipInfo(e.code).banishes).length * 150 - (stays ? 900 : 0) };
        const win = !best || (x.lethal !== best.lethal ? x.lethal : x.lethal ? (list.length !== best.list.length ? list.length < best.list.length : x.u > best.u) : x.u > best.u);
        if (win) best = x;
      }
    }
    return best && (best.lethal || best.u > U(base, 0)) ? best : null;
  }
  // equipamentos que dá pra usar neste turno (mão ou baixados), fora os que os passos já gastam
  function equipAvail(st, steps, proj) {
    const P = st.players[S.me], p = S.prompt || {};
    const face = st.players.some((x) => x.monsters.some((m) => m && m.faceup));
    const act = new Set((p.activates || []).map((a) => a.code));
    const spent = new Map();
    for (const s of steps || []) for (const u of s.use || []) if (u.zone === 'hand') spent.set(u.code, (spent.get(u.code) || 0) + 1);
    const out = [];
    for (const h of P.hand || []) {
      if (!equipInfo(h.code)) continue;
      if (spent.get(h.code)) { spent.set(h.code, spent.get(h.code) - 1); continue; }
      if (face && !act.has(h.code)) continue; // o jogo não deixa ativar agora
      out.push({ code: h.code, from: 'hand' });
    }
    for (const a of p.activates || []) if (a.location === LOC.SZONE && equipInfo(a.code)) out.push({ code: a.code, from: 'szone' });
    for (const code of (proj && proj.returned) || []) if (equipInfo(code)) out.push({ code, from: 'hand' });
    if ((steps || []).some((s) => s.searchEquip)) {
      const PJ = proj.players[S.me];
      const b = [...new Set([...(P.deck || []), ...P.grave])].map(equipInfo).filter(Boolean).sort((x, y) => equipPlus(y, PJ) - equipPlus(x, PJ))[0];
      if (b) out.unshift({ code: b.code, from: 'hand', search: true });
    }
    return out;
  }
  // "quando for Normal Summon: invoque 1 monstro da mão" (Marauding Captain)
  function nsFromHand(c) {
    const m = isMonster(c) && normText(c.textEn).match(/when this card is normal summoned:? (?:you can )?special summon 1 (?:level (\d+) or lower )?(?:"([^"]+)" |(\w[\w-]*?)(?:-type)? )?monster (?:with (\d+) or less atk )?from your hand/i);
    return m ? { lv: +m[1] || 0, arche: m[2], kind: m[3] && m[3].toLowerCase(), atk: m[4] ? +m[4] : null } : null;
  }
  const fitsFromHand = (f, x) => isMonster(x) && (!f.lv || x.level <= f.lv) && (!f.arche || inArche(x.code, f.arche)) && (!f.kind || raceName(x.code).toLowerCase() === f.kind || attrName(x.code).toLowerCase() === f.kind) && (f.atk == null || (x.atk || 0) <= f.atk);
  // dano que o monstro promete com os equipamentos da mão (compara Ben Kei, Mataza e atacante comum)
  function strikeValue(c, st, deep) {
    const P = st.players[S.me];
    const eq = (P.hand || []).map((h) => equipInfo(h.code)).filter((e) => e && canEquip(e, c.code)).slice(0, freeST(P));
    const cnt = { spells: [...P.spells.filter(Boolean), ...eq], monsters: [...P.monsters.filter((m) => m && m.faceup), { faceup: true }] };
    const ma = multiAtk(c.code);
    let v = (Math.max(0, c.atk || 0) + eq.reduce((s, e) => s + equipPlus(e, cnt), 0)) * (ma.n + ma.perEquip * eq.length);
    const f = !deep && nsFromHand(c);
    if (f) v = (c.atk || 0) + Math.max(0, ...(P.hand || []).map((h) => card(h.code)).filter((x) => x.code !== c.code && fitsFromHand(f, x)).map((x) => strikeValue(x, st, true)));
    return v;
  }
  const bestPartner = (f, codes, st) => [...new Set(codes)].map(card).filter((x) => fitsFromHand(f, x)).sort((a, b) => strikeValue(b, st, true) - strikeValue(a, st, true));
  // limpa todas as magias/armadilhas do campo: destruindo ou devolvendo
  const wipesST = (c) => (/return all spell and trap cards on the field to the hand/i.test(c.textEn || '') ? 'return' : /destroy all spell (?:and|or) trap cards|destroy all spell\/trap/i.test(c.textEn || '') ? (/your opponent controls/i.test(c.textEn) ? 'opp' : 'all') : null);

  // o plano de ataque já descontando as baixadas que você conhece
  function planBattle(st, attackers) {
    const out = planBattleRaw(st, attackers);
    const op = st.players[opp()];
    const lockT = locks(st).trapLock;
    const stops = lockT ? [] : atkStops(op);
    if (!out.some((s) => s.kind === 'atacar')) return out;
    if (!stops.length) {
      const spent = lockT ? null : op.spells.find((x) => memSpent(x) && /declares an attack/i.test(card(x.code).textEn || ''));
      if (spent) out.push(step('info', spent.code, `<b>${esc(card(spent.code).name)}</b> já foi usada e se baixou de novo: neste turno ela não ativa outra vez.`));
      return out;
    }
    const me = st.players[S.me];
    const list = attackers.map((a) => { const m = me.monsters.find((x) => x && x.seq === a.sequence); return { code: a.code, atk: (m || {}).atk ?? a.atk ?? a.c.atk, seq: a.sequence, eqs: (m || {}).eqs || equipsOn(st, a.sequence) }; }).filter((a) => a.atk > 0);
    const slots = attackSlots(list, true), left = dropStopped(slots, stops);
    const nm = [...new Set(stops.map((x) => `<b>${esc(card(x.code).name)}</b>`))].join(' e ');
    const code = stops[0].code;
    const which = op.spells.filter((x) => x && !x.faceup).length > stops.length ? 'Entre as baixadas dele tem' : stops.length > 1 ? 'As baixadas dele são' : 'A baixada dele é';
    if (!left.length) {
      const res = out.filter((s) => s.kind === 'aviso' && s.noAtk != null);
      const wipe = stops.some((x) => x.wipe);
      res.push(step('aviso', code, `Atacar não dá dano agora: ${which.charAt(0).toLowerCase() + which.slice(1)} ${nm}, que você já viu, e ela ${wipe ? 'para todos os seus ataques' : stops.some((x) => x.all) ? 'tira o seu atacante' : `nega ${slots.length > 1 ? 'os ataques que você tem' : 'o único ataque que você tem'}`}. Não gaste carta por este ataque.`, { noAtk: -1, mem: true }));
      res.stats = { lethal: 0, dmg: 0, killed: 0, soft: 0 };
      return res;
    }
    const sim = simBattle(list, op, false, stops, true);
    if (!sim.dmg && !sim.kills && !op.monsters.some((m) => m && !m.known)) {
      const res = out.filter((s) => s.kind === 'aviso' && s.noAtk != null);
      res.push(step('aviso', code, `Atacar não rende nada agora: ${which.charAt(0).toLowerCase() + which.slice(1)} ${nm}, que você já viu, e no pior caso você não destrói nenhum monstro nem causa dano.`, { noAtk: -1, mem: true }));
      res.stats = { lethal: 0, dmg: 0, killed: 0, soft: 0 };
      return res;
    }
    const s0 = out.stats || { lethal: 0, dmg: 0, killed: 0, soft: 0 };
    const dmg = Math.min(s0.dmg, sim.dmg);
    const plain = (h) => h.replace(/,? (?:e )?ele tem \d+ LP/, '');
    const res = out.filter((s) => dmg >= op.lp || s.kind !== 'letal' || /Se o virado|campo dele limpo/.test(s.html)).map((s) => (s.kind !== 'letal' || dmg >= op.lp ? s : { ...s, kind: 'depois', html: plain(s.html) }));
    const at = res.findIndex((s) => s.kind === 'atacar');
    res.splice(at, 0, step('aviso', code, `${which} ${nm}, que você já viu: conte com ${stops.length > 1 ? `${stops.length} ataques parados` : '1 ataque parado'}.${dmg ? ` Descontando isso, sobra ${dmg} de dano${dmg >= op.lp ? ', e ainda fecha o jogo' : ''}.` : ''}${new Set(list.map((a) => a.seq)).size > 1 ? ' Comece pelo ataque mais fraco.' : ''}`, { mem: true }));
    res.stats = { ...s0, dmg, lethal: dmg >= op.lp ? 1 : 0, killed: Math.min(s0.killed, sim.kills), soft: Math.max(0, (s0.soft || 0) - Math.max(...slots.map((x) => x.atk))) };
    return res;
  }
  const NO_ATK = 'Não tem ataque bom neste turno: termine o turno sem atacar.';
  function planBattleRaw(st, attackers) {
    const me = st.players[S.me], op = st.players[opp()];
    const mons = me.monsters.filter(Boolean);
    const monAt = (a) => mons.find((x) => x.seq === a.sequence);
    const atkOf = (a) => (monAt(a) || {}).atk ?? a.atk ?? a.c.atk;
    const eqsOf = (a) => (monAt(a) || {}).eqs || equipsOn(st, a.sequence);
    const each = attackers.map((a) => ({ code: a.code, name: a.c.name, atk: atkOf(a), faceup: true, seq: a.sequence, eqs: eqsOf(a) })).filter((a) => (a.atk || 0) > 0).sort((x, y) => monValue(x) - monValue(y));
    const atk = attackSlots(each, true);
    const nSlots = (a) => atk.filter((x) => x.seq === a.seq).length;
    const targets = op.monsters.filter(Boolean);
    const setST = locks(st).trapLock ? 0 : op.spells.filter(isSetST).length; // com Jinzo/Decreto em campo as armadilhas dele não funcionam
    const out = [];
    if (!targets.length) {
      const total = atk.reduce((s, a) => s + a.atk, 0);
      if (total >= op.lp) out.push(step('letal', 0, `Ataque direto soma <b>${total}</b> e ele tem ${op.lp} LP${setST ? ', se as cartas baixadas dele não pararem' : ''}.`));
      each.forEach((a) => { const n = nSlots(a); out.push(step('atacar', a.code, `<b>${esc(a.name)}</b> ataca direto ${n > 1 ? `<b>${n} vezes</b> (${a.atk} cada, ${a.atk * n} no total)` : `(${a.atk})`}.`, { seq: a.seq })); });
      if (setST && each.length === 1 && atk.length > 1) out.push(step('aviso', 0, `Ele tem ${setST} carta(s) baixada(s): se uma delas parar o monstro, você perde todos os ataques.`));
      else if (setST) out.push(step('aviso', 0, `Ele tem ${setST} carta(s) baixada(s). Ataque um por vez, começando pelo <b>${esc(atk[0]?.name || '')}</b> (o menos valioso).`));
      out.stats = { lethal: total >= op.lp ? 1 : 0, dmg: total, killed: 0 };
      return out;
    }
    const free = (a) => !!(card(a.code).type & TYPE.TOKEN) || !!(S.borrowed && S.borrowed.has(a.seq));
    const pool = [...atk];
    let cleared = true;
    let dealt = 0; // dano que já entra atacando monstros (incluindo perfurante)
    let killed = 0;
    let soft = 0; // dano que entra se o monstro virado sair
    const sink = sinkOf(targets);
    let sinkKilled = false;
    const bouncedSeqs = new Set();
    if (sink && !atk.some((a) => a.atk > sink.atk || autoKill(a.code, sink))) out.push(step('aviso', sink.code, `<b>Não ataque ${esc(card(sink.code).name)}</b>: não é destruído em batalha e nenhum monstro seu passa o ATK dele (${sink.atk}).`, { noAtk: sink.seq }));
    const known = targets.filter((t) => t.known).sort((a, b) => (b.atkPos ? b.atk : b.def) - (a.atkPos ? a.atk : a.def));
    const boosts = (st.players[S.me].hand || []).map((h) => card(h.code)).filter((c) => /damage step/i.test(c.textEn) && /gains? (\d+) ATK/i.test(c.textEn) && handEffect(c))
      .map((c) => ({ code: c.code, plus: +c.textEn.match(/gains? (\d+) ATK/i)[1], arche: (c.textEn.match(/your "([^"]+)" monster/i) || [])[1] }));
    for (const t of known) {
      const tn = esc(card(t.code).name);
      const th = threatInfo(t.code);
      let akIdx = -1;
      pool.forEach((a, j) => { if (autoKill(a.code, t) && (akIdx < 0 || a.atk < pool[akIdx].atk)) akIdx = j; });
      if (akIdx < 0 && t === sink) { cleared = false; continue; } // fica por último: recebe os ataques que sobrarem
      if (akIdx < 0 && (th.reflect || th.noBattle)) {
        cleared = false;
        if (!th.reflect && !th.noDmg && t.atkPos) continue; // o dano vai no outro
        out.push(step('aviso', t.code, `<b>Não ataque ${tn}</b>: ${th.reflect ? 'quando é atacado, você toma dano igual ao ATK do seu atacante' : th.noDmg ? 'não é destruído em batalha e o dono não toma dano de batalha' : 'não é destruído em batalha'}${th.reflect && th.noBattle ? ' e ele não morre' : ''}. Tire ele com efeito (devolver pra mão, banir).`, { noAtk: t.seq }));
        continue;
      }
      const need = t.atkPos ? t.atk : t.def;
      // quem tira sem batalhar (Catastor/Grand Mole) tem preferência; depois, o mais fraco que passa
      let i = akIdx;
      if (i < 0) i = pickAttacker(pool, t, need);
      if (i >= 0) {
        const a = pool.splice(i, 1)[0];
        const akType = autoKill(a.code, t);
        const ak = !!akType && (th.reflect || th.noBattle || !(a.atk > need));
        const bouncesSelf = ak && akType === 'bounce';
        if (bouncesSelf) {
          for (let k = pool.length - 1; k >= 0; k--) if (a.seq != null && pool[k].seq === a.seq) pool.splice(k, 1);
          if (a.seq != null) bouncedSeqs.add(a.seq);
        }
        if (t === sink) sinkKilled = true;
        const dmg = (ak || th.noDmg) ? 0 : t.atkPos ? a.atk - t.atk : a.pierce ? a.atk - t.def : 0;
        const again = !bouncesSelf && !t.atkPos && a.again.left > 0;
        if (again) { a.again.left = 0; pool.push({ ...a }); }
        dealt += dmg;
        killed++;
        out.push(step('atacar', a.code, `<b>${esc(a.name)}</b> (${a.atk}) ataca <b>${tn}</b> (${t.atkPos ? 'ATK ' + t.atk : 'DEF ' + t.def}${t.faceup ? '' : ', virado, mas você já viu'})${bouncesSelf ? ': os dois voltam pra mão antes do cálculo de dano' : ak ? ': o efeito dele tira o alvo antes do cálculo de dano' : dmg ? ` · ${dmg} de dano` : ''}${again ? ' e ataca de novo em seguida' : ''}.${!ak && th.burnBack ? ` Quando ele morre, você toma ${a.atk} de dano, o ATK de quem atacou.` : ''}`, { alvo: t.seq, seq: a.seq, atk: a.atk, semBatalha: ak }));
      } else {
        // bônus da mão na Etapa de Dano (Kalut): vira a batalha?
        const boost = boosts.find((b) => pool.some((a) => (!b.arche || inArche(a.code, b.arche)) && a.atk + b.plus > need));
        const a = boost && pool.filter((x) => (!boost.arche || inArche(x.code, boost.arche)) && x.atk + boost.plus > need).sort((x, y) => x.atk - y.atk)[0];
        if (a) {
          boosts.splice(boosts.indexOf(boost), 1);
          pool.splice(pool.indexOf(a), 1);
          const dmg = th.noDmg ? 0 : t.atkPos ? a.atk + boost.plus - t.atk : a.pierce ? a.atk + boost.plus - t.def : 0;
          dealt += dmg;
          killed++;
          out.push(step('atacar', a.code, `<b>${esc(a.name)}</b> (${a.atk}) ataca <b>${tn}</b> e você usa <b>${esc(card(boost.code).name)}</b> da mão na batalha (+${boost.plus} = ${a.atk + boost.plus})${dmg ? ` · ${dmg} de dano` : ''}.`, { alvo: t.seq, use: [use(boost.code, 'descarte', 'hand')] }));
          continue;
        }
        cleared = false;
        if (atk.some((x) => x.atk > need)) { out.push(step('info', t.code, `Não sobra atacante pra <b>${tn}</b> (${t.atkPos ? 'ATK ' + t.atk : 'DEF ' + t.def}) neste turno.`)); continue; }
        out.push(step('aviso', t.code, `Nenhum monstro seu passa <b>${tn}</b> (${t.atkPos ? 'ATK ' + t.atk : 'DEF ' + t.def}${t.faceup ? '' : ', virado, mas você já viu'}). Não ataque ele.`));
      }
    }
    const hidden = targets.filter((t) => !t.known).length;
    if (hidden) {
      const knownCleared = cleared;
      cleared = false;
      if (pool.length) {
        // se sobra dano pra matar depois que o virado sair, testa com o mais forte que não faz falta; senão com o mais fraco
        const byAtk = pool.slice().sort((a, b) => b.atk - a.atk);
        let tester = null;
        tester = byAtk.find((a) => a.again.left && a.atk >= 1500) || null; // ataca de novo ao bater em defesa: testar sai de graça
        if (!tester && hidden === 1 && knownCleared && pool.length > 1) {
          for (const a of byAtk) { if (a.atk < 1500) break; const rest = pool.filter((x) => x !== a).reduce((s2, x) => s2 + x.atk, 0); if (rest >= op.lp) { tester = a; break; } }
          if (!tester && byAtk[0] && byAtk[0].atk >= 1500) tester = byAtk[0];
        }
        const a = tester || pool.find((x) => x.atk >= 1400 || free(x)) || pool[0];
        // virado desconhecido: defesa comum de deck (1800-2000) devolve o dano; não mande atacante fraco testar
        if (!tester && a.atk < 1400 && !free(a)) {
          out.push(step('aviso', a.code, `Não ataque o monstro virado com <b>${esc(a.name)}</b> (${a.atk}): se for um de defesa alta (muitos têm 1800-2000), você toma o dano de volta e ainda mostra seu monstro.`));
          pool.length = 0;
        } else {
        pool.splice(pool.indexOf(a), 1);
        const again = a.again.left > 0;
        if (again) { a.again.left = 0; pool.push({ ...a }); }
        out.push(step('atacar', a.code, `<b>${esc(a.name)}</b> (${a.atk}) ataca primeiro o monstro virado dele${again ? ', porque ao atacar monstro em defesa ele ataca de novo em seguida' : tester ? ', é o mais forte e passa a maioria das defesas' : ' (o que faz menos falta). Pode ser um de virar que destrói'}.`, { seq: a.seq }));
        const rest = pool.reduce((s2, x) => s2 + x.atk, 0);
        if (hidden === 1 && knownCleared && pool.length) {
          if (a.atk >= 1400) soft = rest;
          out.push(step('depois', 0, `Se o virado sair, ${slotNames(pool).join(', ')} ${slotNames(pool).length > 1 ? 'atacam' : 'ataca'} direto: ${rest} de dano${rest >= op.lp ? `, ele tem ${op.lp} LP` : ''}.`, { who: pool.map((x) => x.code) }));
        }
        }
      }
    }
    if (sink && !sinkKilled) {
      const g = new Map();
      for (const a of pool) if (a.atk > sink.atk) { const k = a.seq ?? a.name; if (!g.has(k)) g.set(k, { a, n: 0 }); g.get(k).n++; }
      for (const { a, n } of g.values()) {
        dealt += (a.atk - sink.atk) * n;
        out.push(step('atacar', a.code, `<b>${esc(a.name)}</b> (${a.atk}) ataca <b>${esc(card(sink.code).name)}</b> (ATK ${sink.atk})${n > 1 ? ` <b>${n} vezes</b>` : ''}: ele não morre em batalha, mas passa ${(a.atk - sink.atk) * n} de dano.`, { alvo: sink.seq, seq: a.seq }));
      }
      pool.length = 0;
    }
    let totalDmg = dealt;
    if (cleared && pool.length) {
      const total = pool.reduce((s, a) => s + a.atk, 0);
      const sum = total + dealt;
      totalDmg = sum;
      out.push(step(sum >= op.lp ? 'letal' : 'depois', 0, `Com o campo dele limpo, ${slotNames(pool).join(', ')} ${slotNames(pool).length > 1 ? 'atacam' : 'ataca'} direto: ${total} de dano${dealt ? ` (${sum} somando as batalhas)` : ''}${sum >= op.lp ? `, ele tem ${op.lp} LP` : ''}.`, { who: pool.map((x) => x.code) }));
    } else if (dealt >= op.lp) {
      out.unshift(step('letal', 0, `As batalhas somam <b>${dealt}</b> de dano e ele tem ${op.lp} LP${setST ? ', se as cartas baixadas dele não pararem' : ''}.`));
    }
    if (setST) out.push(step('aviso', 0, `${setST} carta(s) baixada(s) dele: ataque do menos valioso pro mais valioso.`));
    out.stats = { lethal: totalDmg >= op.lp ? 1 : 0, dmg: totalDmg, killed, soft, bounced: bouncedSeqs };
    return out;
  }

  // avalia uma magia/armadilha que dá pra ativar agora: [texto, prioridade]
  // ainda tem Battle Phase neste turno pra você?
  const bpLeft = () => (S.prompt && S.prompt.type === MSG.SEL_IDLE ? !!(S.prompt.to_bp ?? S.prompt.can_battle_phase) : S.turnPlayer === S.me && S.turn > 1 && S.phase !== 256 && S.phase !== 512);
  function adviceForActivation(c, st, ctx = {}) {
    const me = st.players[S.me], op = st.players[opp()];
    const oppMon = op.monsters.filter(Boolean).length, myMon = me.monsters.filter(Boolean).length;
    const oppST = op.spells.filter(Boolean).length, mySet = me.spells.filter((s) => s && !s.faceup).length;
    const myEqs = me.spells.filter((s) => s && s.faceup && equipInfo(s.code)).length;
    const myUp = me.spells.filter((s) => s && s.faceup && (Number(card(s.code).type) & (TYPE.CONT | TYPE.EQUIP | TYPE.FIELD))).length; // suas contínuas e equipamentos também saem
    const gy = [...me.grave, ...op.grave].map(card).filter(isMonster).sort((a, b) => b.atk - a.atk);
    const eff = effectFromDesc(c, ctx.desc);
    const lf = isMonster(c) && normText(c.textEn || '').match(/tribute 1 face-up ([\w-]+) monster; special summon 1 \1 monster from your deck/i);
    if (lf) {
      const race = lf[1].toLowerCase();
      const field = me.monsters.filter((m) => m && m.faceup && raceName(m.code).toLowerCase() === race);
      const trib = field.slice().sort((a, b) => (gyTrigger(card(b.code)) - gyTrigger(card(a.code))) || monValue(a) - monValue(b))[0];
      const best = [...new Set(me.deck || [])].map(card).filter((d) => isMonster(d) && raceName(d.code).toLowerCase() === race && !(d.type & TYPE.TOKEN)).sort((a, b) => (b.atk || 0) - (a.atk || 0))[0];
      if (trib && best) return [`tribute <b>${esc(card(trib.code).name)}</b>${gyTrigger(card(trib.code)) ? ' (no cemitério ele vira fichas)' : ''} e traga <b>${esc(best.name)}</b> (${best.atk} ATK) do deck.`, 2.3];
    }
    // efeito mapeado pela description do ocgcore que só perde carta: nunca sugerir esta entrada
    if (eff && eff.isLoss) return ['', -2];
    if (isDefenseTokens(c)) {
      const inHand = (me.hand || []).some((h) => h.code === c.code);
      return [inHand ? 'Baixe e guarde pro turno dele: use no fim do turno dele (4 escudos sem travar suas invocações) ou pra segurar um ataque direto.' : 'Guarde armada pro fim do turno dele (4 escudos pro próximo turno) ou pra segurar um ataque direto.', 0];
    }
    if (burnDeck(st) && !isMonster(c)) {
      if (locks(st).trapLock && isTrap(c)) return [`Travada por ${esc(card(locks(st).trapSrc).name)}: armadilha não ativa até tirar a trava.`, 0];
      const b = burnInfo(c);
      if (b.any || b.draw || b.stall) {
        const ib = idleBurn(st, ctx.activates);
        if (ib && ib.total >= op.lp && ib.seq.length && (b.any || b.draw)) {
          if (ib.seq[0].code === c.code) return [`Queima letal agora: ${ib.seq.map((x) => `<b>${esc(x.c.name)}</b>`).join(' → ')} (soma ${ib.total}, ele tem ${op.lp}). Comece por esta${b.fixed && b.heal ? ` escolhendo causar ${b.fixed} de dano` : ''}.`, 3];
          return ['Entra na mesma corrente da queima letal.', 0];
        }
        const inHand = (me.hand || []).some((h) => h.code === c.code);
        if (b.fixed && b.heal) {
          if (me.lp <= 2000) return [`Você está com ${me.lp} LP: ative escolhendo ganhar ${b.heal} de LP pra sobreviver${Number(c.type) & TYPE.QUICK ? ' (ou guarde rápida pro turno dele)' : ''}.`, 1.6];
          if (isSpell(c) && (Number(c.type) & TYPE.QUICK)) return [inHand ? `Baixe ou guarde rápida: no turno dele entra na corrente dando ${b.fixed} de dano (ou ganha ${b.heal} LP se você estiver em risco).` : `Guarde armada: na corrente do turno dele escolha ${b.fixed} de dano (ou ${b.heal} LP se precisar sobreviver).`, 0];
          return [`Escolha causar ${b.fixed} de dano pra fechar o jogo (ou ganhar ${b.heal} LP se estiver em risco).`, 0.5];
        }
        if (isSpell(c) && !(Number(c.type) & TYPE.QUICK) && b.fixed) return [`Tira ${b.fixed}. Mágica normal não entra em corrente: use pra fechar o jogo.`, 0.5];
        if (b.reflect || b.swap || (b.stall && !b.any)) return [inHand ? 'Baixe e guarde pro ataque dele.' : 'Guarde pro ataque dele.', 0];
        return [inHand ? 'Baixe e guarde: no turno dele, respondendo a uma jogada dele, a corrente fica maior.' : 'Guarde armada: no turno dele, respondendo a uma jogada dele, a corrente fica maior e rende mais.', 0];
      }
    }
    if (isBanishTwoDraw(c)) {
      if (eff && !/banish both.{0,40}draw 2/i.test(normText(eff.en))) return ['', -2];
      const draw2 = (eff && eff.pt) || bulletPt(c, /banish both.{0,40}draw 2/i);
      const loss = lossBullet(c);
      const optLabel = eff && ctx.sameTotal > 1 ? `a ${ctx.sameIdx}ª opção («${esc(draw2)}»)` : `«${esc(draw2 || 'banir os dois e comprar 2')}»`;
      const avoid = loss ? ` <b>Não</b> escolha ${ctx.lossIdx && ctx.sameTotal > 1 ? `a ${ctx.lossIdx}ª opção (` : 'o efeito '}«${esc(loss)}»${ctx.lossIdx && ctx.sameTotal > 1 ? ')' : ''}: ele só bane carta sua.` : '';
      let skippedSelf = false;
      const allies = me.monsters.filter((m) => {
        if (!m || !m.faceup) return false;
        if (!skippedSelf && m.code === c.code) { skippedSelf = true; return false; }
        return true;
      }).sort((a, b) => monValue(a) - monValue(b));
      // com pouco LP, os dois monstros em campo seguram os ataques dele: comprar 2 deixaria o campo vazio
      const oppAtk = op.monsters.filter((m) => m && m.faceup && m.atkPos).reduce((sum, m) => sum + (m.atk || 0), 0);
      if (allies.length && oppAtk >= me.lp) return [`Não use agora: sem <b>${esc(c.name)}</b> e <b>${esc(card(allies[0].code).name)}</b> em campo, os ataques dele (${oppAtk}) passam do seu LP (${me.lp}). Deixe os dois segurando.${avoid}`, -1];
      if (allies.length) {
        const pick = allies.find((m) => !threatInfo(m.code).noBattle && ((m.atk || 0) <= 1000 || ((Number((S.byCode.get(m.code) || {}).type) & TYPE.TOKEN) !== 0) || m.code === c.code));
        if (pick) return [`Na lista de efeitos, escolha ${optLabel} e marque <b>${esc(card(pick.code).name)}</b> como o outro monstro: compra 2 cartas.${avoid}`, 2.4];
        return [`Não vale banir <b>${esc(card(allies[0].code).name)}</b> agora: guarde <b>${esc(c.name)}</b> em campo pra encerrar a Battle Phase quando ele atacar.${avoid}`, -1];
      }
      return [`Sem outro monstro seu em campo, não ative agora: deixe ele em campo pra quando ele atacar (bane, compra 1 e encerra a Battle Phase).${avoid}`, -1];
    }
    if (textHas(c, /draw (\d|a|one|two) cards?|send the top \d+ cards? of your deck/i) && isSpell(c) && (me.deckSize || 99) <= 4) return [`Seu deck tem só ${me.deckSize} carta(s): comprar ou mandar do deck pro cemitério pode te fazer perder por falta de carta.`, -1];
    if (textHas(c, /draw (\d|a|one|two) cards?/i) && isSpell(c)) {
      let extra = '';
      if (textHas(c, /(banish|remove from play) 1 dark monster from your hand/i)) {
        const darks = (me.hand || []).map((h) => card(h.code)).filter((x) => isMonster(x) && (Number(S.byCode.get(x.code)?.attribute) & 0x20));
        // ordem de "pode banir": repetida < sem papel < efeito na mão < entra de graça < a que vai ser invocada < efeito no cemitério
        const counts = {}; for (const x of darks) counts[x.code] = (counts[x.code] || 0) + 1;
        const role = (x) => (counts[x.code] > 1 ? 0 : graveEffect(x) ? 5 : x.code === ctx.chosenCode ? 4 : freeSummonAfter(x) ? 3 : handEffect(x) ? 2 : 1);
        const ranked = darks.slice().sort((a, b) => role(a) - role(b) || a.atk - b.atk);
        const pick = ranked[0];
        if (pick) ctx.banishCode = pick.code;
        const keep = ranked.filter((x) => role(x) >= 3 && x !== pick && !(pick && x.code === pick.code));
        extra = pick ? ` Depois bane <b>${esc(pick.name)}</b>${keep.length ? `; não bane ${[...new Set(keep.map((x) => esc(x.name)))].join(', ')}` : ''}.` : ' Depois você precisa banir um monstro DARK da mão.';
      }
      return [`Compre primeiro: mais cartas, mais opções.${extra}`, 3];
    }
    // armadilha contínua que desliga as outras armadilhas (Royal Decree)
    if (isTrap(c) && /negate all (?:other )?trap (?:card )?effects on the field/i.test(c.textEn || '')) {
      const mineT = me.spells.filter((x) => x && x.code && x.code !== c.code && isTrap(card(x.code))).length;
      const oppFD = op.spells.filter((x) => x && !x.faceup).length;
      if (locks(st).trapLock) return ['As armadilhas já estão travadas. Guarde.', 0];
      if (mineT > oppFD) return [`Desligaria ${mineT} armadilha(s) sua(s). Guarde.`, 0];
      return oppFD ? [`Ative <b>antes</b> de invocar e atacar: as ${oppFD} carta(s) baixada(s) dele, se forem armadilha, param de funcionar.`, 2.9] : ['Ele não tem carta baixada. Guarde pra quando ele baixar ou ativar uma armadilha.', 0];
    }
    if (isSpell(c) && /is normal summoned/i.test(c.textEn) && /add .* from your deck to your hand/i.test(c.textEn) && !me.spells.some((x) => x && x.faceup && x.code === c.code)) return ['Ative <b>antes</b> da Normal Summon: quando você invocar, ela busca um monstro no deck.', 2.2];
    // carta que busca no deck = vantagem de graça: usa cedo, na Main 1, antes de decidir o resto do turno
    {
      const t = c.textEn || '';
      const search = /(add|banish) (1|one|up to \d) .{0,100}from your deck/i.test(t) && /to your hand/i.test(t);
      if (isSpell(c) && search && !(Number(c.type) & TYPE.FIELD) && !/is (normal )?summoned/i.test(t)) {
        const late = /second standby phase|next standby phase/i.test(t);
        // Hidden Armory: quem ativa não faz Normal Summon nem baixa monstro neste turno
        if (/cannot normal summon\/set (?:the|during the|this) turn/i.test(t)) {
          const pr = S.prompt || {};
          const nsOpen = (pr.summons || []).length || (pr.monster_sets || []).length;
          const left = [...new Set([...(me.deck || []), ...me.grave])].filter((x) => equipInfo(x)).length;
          if (/equip spell/i.test(t) && me.deck && !left) return ['Não tem mais equipamento no deck nem no cemitério. Guarde.', 0];
          if (nsOpen) {
            const fighter = bpLeft() && me.monsters.some((m) => m && m.faceup && m.atkPos);
            return [fighter ? 'Busque um equipamento agora: seu monstro em campo já ataca com ele neste turno. Você fica sem Normal Summon neste turno.' : 'Segure: quem usa esta carta não pode invocar nem baixar monstro neste turno, e agora você precisa da Normal Summon.', fighter ? 1 : 0];
          }
        }
        if (me.deck && !late) {
          const RV = Object.values(RACES).map((r) => r.toLowerCase());
          const sm = t.match(/add 1 (?:level (\d+) or lower )?(?:(earth|water|fire|wind|light|dark) )?([\w-]+?)(?:-type)? monster from your deck/i);
          const nm = t.match(/add 1 "([^"]+)"/i);
          const deckC = [...new Set(me.deck)].map(card);
          let ok = true;
          if (nm) ok = deckC.some((d) => d.nameEn.includes(nm[1]));
          else if (sm) ok = deckC.some((d) => isMonster(d) && (!sm[1] || d.level <= +sm[1]) && (!sm[2] || attrName(d.code) === sm[2].toUpperCase()) && (!RV.includes(sm[3].toLowerCase()) || raceName(d.code).toLowerCase() === sm[3].toLowerCase()));
          if (!ok) return ['Não tem nada no seu deck que ela possa buscar. Guarde (ou use de descarte).', 0];
        }
        return [`Busca no deck: ${late ? 'a carta chega na mão daqui a 2 turnos, então ative <b>já</b> e pegue o que você vai querer depois (remoção ou monstro forte)' : 'carta a mais de graça. Ative <b>antes</b> de invocar, pra jogar já sabendo o que veio'}.`, late ? 2.3 : 2.4];
      }
      if (isSpell(c) && /send 1 .{0,40}monster from your deck to the (gy|graveyard)/i.test(t)) {
        const deckC = (me.deck || []).map(card).filter(isMonster);
        const good = deckC.find((x) => gyTrigger(x)) || deckC.find((x) => graveEffect(x) || /place (?:1|one) card from your hand on (?:the )?top of (?:your |the )?deck/i.test(x.textEn || '') || reviveNames0(st).has(x.nameEn));
        return good ? [`Mande <b>${esc(good.name)}</b> do deck pro cemitério: lá ele tem uso.`, 2.1] : ['Nada no deck que ganhe estando no cemitério agora.', 0];
      }
    }
    const vm = (c.textEn || '').match(/banish both this card and that target, and if you do, special summon 1 "([^"]+)" synchro monster from your extra deck whose level equals/i);
    if (vm) {
      const arche = vm[1];
      const myLv = Number((S.byCode.get(c.code) || {}).level) & 0xff;
      const partners = [...new Set(me.grave)].map(card).filter((x) => isMonster(x) && x.code !== c.code && inArche(x.code, arche) && !isTuner(x.code));
      const opts = [];
      for (const pt of partners) for (const e of new Set(me.extra || [])) {
        const ec = card(e);
        if (inArche(e, arche) && (Number((S.byCode.get(e) || {}).level) & 0xff) === myLv + pt.level) opts.push({ pt, ec });
      }
      opts.sort((a, b) => b.ec.atk - a.ec.atk || a.pt.atk - b.pt.atk);
      if (!opts.length) return ['Sem combinação no cemitério + Extra Deck agora.', -1];
      const o = opts[0];
      return [`Efeito no <b>cemitério</b>: bane o ${esc(c.name)} junto com <b>${esc(o.pt.name)}</b> (também no cemitério) e traz <b>${esc(o.ec.name)}</b> (${o.ec.atk}) do Extra Deck, com efeitos negados. Não gasta Normal Summon.`, o.ec.atk >= 2000 ? 2 : 1];
    }
    if (textHas(c, /destroy all (face-up )?monsters (your opponent controls|on your opponent)/i)) {
      const onlyUp = textHas(c, /destroy all face-up monsters/i);
      const hit = onlyUp ? op.monsters.filter((m) => m && m.faceup).length : oppMon;
      let cost = '';
      if (/^discard 1 card/i.test(c.textEn || '')) {
        const d = cheapDiscard(st, 0, 1, c.code);
        if (d) { cost = ` Custo: descarte <b>${esc(d.set[0].c.name)}</b>.`; ctx.discardCode = d.set[0].c.code; } else return ['Precisa de outra carta na mão pra descartar.', -1];
      }
      return hit ? [`Limpa ${hit} monstro(s) ${onlyUp ? 'virado(s) pra cima ' : ''}dele sem tocar nos seus.${cost}`, hit >= 2 || op.monsters.some((m) => m && m.faceup && (m.atk || 0) > Math.max(0, ...me.monsters.filter((x) => x && x.faceup).map((x) => x.atk || 0))) ? 3 : 1.5] : [onlyUp ? 'Ele não tem monstro virado pra cima. Guarde.' : 'Ele não tem monstros agora. Guarde.', -1];
    }
    {
      const ra = (c.textEn || '').match(/banish all ([\w-]+?)(?:-type)? monsters your opponent controls/i);
      if (ra) {
        const lp = +((c.textEn || '').match(/pay (\d+) (?:LP|life points)/i) || [])[1] || 0;
        const hit = op.monsters.filter((m) => m && m.faceup && m.known && raceName(m.code).toLowerCase() === ra[1].toLowerCase());
        const gy = op.grave.filter((g) => raceName(g).toLowerCase() === ra[1].toLowerCase()).length;
        if (!hit.length) return [`Ele não tem monstro ${esc(ra[1])} em campo.${gy ? ` (${gy} no cemitério dele)` : ''} Guarde.`, -1];
        if (lp && me.lp <= lp) return [`Custa ${lp} LP e você tem ${me.lp}. Não dá.`, -1];
        return [`Bane ${hit.map((m) => `<b>${esc(card(m.code).name)}</b>`).join(', ')}${gy ? ` e mais ${gy} do cemitério dele` : ''}.${lp ? ` Custa ${lp} LP.` : ''}`, 2.6];
      }
    }
    if (textHas(c, /return all spell and trap cards on the field to the hand/i)) {
      if (!bpLeft()) return ['Devolve as cartas pra mão: só vale antes de atacar ou combar. Guarde.', -1];
      if (!oppST) return ['Ele não tem magia/armadilha. Guarde.', -1];
      const lockST = locks(st).oppTargets.some((x) => x.z === 's');
      return [`Devolve ${oppST} carta(s) dele pra mão${mySet + myUp ? ` (e ${mySet + myUp} sua(s)${myEqs ? ', inclusive os equipamentos: equipe de novo depois' : ''})` : ''}${lockST ? ', incluindo a que trava o seu ataque' : ''}. Ele pode baixar de novo depois: use <b>antes</b> de atacar e ataque no mesmo turno.`, lockST || oppST >= 2 ? 2.8 : 1];
    }
    {
      const dbl = (c.textEn || '').match(/double the atk of all ([\w-]+?)(?:-type)? monsters you (?:currently )?control/i);
      if (dbl) {
        if (!bpLeft()) return ['Só faz sentido na Main 1, antes de atacar. Guarde.', -1];
        const race = dbl[1].toLowerCase();
        const L = locks(st);
        const boosted = { ...st, players: st.players.map((P, i) => (i !== S.me ? P : { ...P, monsters: P.monsters.map((m) => (m && m.faceup && raceName(m.code).toLowerCase() === race ? { ...m, atk: (m.atk || 0) * 2 } : m)) })) };
        const attackers = boosted.players[S.me].monsters.filter((m) => m && m.faceup && m.atkPos && canAttackUnder(L, m)).map((m) => ({ code: m.code, c: card(m.code), sequence: m.seq, atk: m.atk }));
        const hit = me.monsters.filter((m) => m && m.faceup && raceName(m.code).toLowerCase() === race);
        if (!hit.length || !attackers.length) return [`Você não tem monstro ${esc(dbl[1])} pra dobrar. Guarde.`, -1];
        const plan = planBattle(boosted, attackers);
        const letal = !!(plan.stats && plan.stats.lethal);
        return letal ? [`<b>É letal</b>: dobra ${hit.map((m) => `${esc(card(m.code).name)} (${(m.atk || 0) * 2})`).join(', ')}. Ative na Main 1 e ataque com tudo. Eles são destruídos no fim do turno.`, 3.5]
          : ['Dobra o ATK, mas não fecha o jogo e seus monstros morrem no fim do turno. Guarde pro turno do letal.', -1];
      }
    }
    if (textHas(c, /destroy all monsters on the field/i)) return oppMon > myMon ? ['Ele tem mais monstros que você: vale limpar o campo.', 2] : ['Destrói os seus também. Só use se estiver perdendo o campo.', -1];
    if (textHas(c, /destroy all spell (and|or) trap cards|destroy all spell\/trap/i)) {
      const hitsMine = !textHas(c, /your opponent controls/i);
      const mine = mySet + myUp; // as que você ainda vai baixar não contam: ative antes
      if (!oppST) return ['Ele não tem magia/armadilha. Guarde.', -1];
      if (locks(st).oppTargets.some((x) => x.z === 's') && (!hitsMine || mine < oppST)) return [`Destrói ${oppST} carta(s) dele, incluindo a que trava o seu jogo (${esc(card(locks(st).oppTargets.find((x) => x.z === 's').code).name)}). Ative <b>antes</b> de baixar as suas.`, 3];
      if (hitsMine && oppST <= 1) return [`Só ${oppST} carta dele: não vale gastar.${ctx.hasSingleST ? ' Use o Tufão nela e guarde esta.' : ' Guarde pra quando ele tiver 2 ou mais.'}`, -1];
      if (hitsMine && mine >= oppST) return [`Destruiria ${mine} carta(s) sua(s) e só ${oppST} dele. Não vale agora.`, -1];
      return [`Destrói ${oppST} carta(s) dele${hitsMine && mine ? ` (e ${mine} sua(s))` : ''}. Ative <b>antes</b> de baixar suas armadilhas.`, 3];
    }
    if (textHas(c, /destroy 1 spell (or|and) trap|destroy 1 spell\/trap|spell\/trap (card )?on the field; destroy/i)) {
      const onlyFU = /face-up spell\/trap|face-up spell (?:or|and) trap/i.test(normText(c.textEn || ''));
      const L = locks(st);
      const lockSt = L.oppTargets.filter((x) => x.z === 's');
      if (lockSt.length) return [`Destrua <b>${esc(card(lockSt[0].code).name)}</b>: é ela que trava o seu jogo.`, 2.8];
      if (onlyFU) {
        const up = op.spells.find((x) => x && x.faceup && x.known);
        if (!op.spells.some((x) => x && x.faceup)) return ['Ele não tem magia/armadilha virada pra cima. Guarde.', -1];
        return [up ? `Destrua <b>${esc(card(up.code).name)}</b> (virada pra cima dele).` : 'Destrua a magia/armadilha virada pra cima dele.', 2];
      }
      if (!oppST) return ['Ele não tem carta baixada. Baixe e guarde.', -1];
      const stop = L.trapLock ? null : atkStops(op)[0];
      if (stop && me.monsters.some((m) => m && m.faceup && m.atkPos) && bpLeft()) return [`Destrua <b>${esc(card(stop.code).name)}</b>, a baixada que você já viu, <b>antes</b> de atacar.`, 2];
      if (ctx.attacking) return ['Destrua a carta baixada dele <b>antes</b> de atacar.', 2];
      return ['Melhor baixar e usar no fim do turno dele ou quando ele ativar a carta (pega ela sem chance de resposta).', 0];
    }
    if (textHas(c, /(take|gain) control/i)) {
      const best = op.monsters.filter((m) => m && m.known && (m.faceup || !/face-up/i.test(c.textEn || ''))).sort((a, b) => b.atk - a.atk)[0];
      const pr = S.prompt || {};
      // já sei qual é a baixada dele: se ela para o único ataque que eu teria, roubar o monstro não rende nada
      const stops = locks(st).trapLock ? [] : atkStops(op);
      if (best && isSpell(c) && stops.length && pr.type === MSG.SEL_IDLE && !(pr.summons || []).length) {
        const L = locks(st), rest = { ...op, monsters: op.monsters.map((m) => (m === best ? null : m)) };
        const mine = me.monsters.filter((m) => m && m.faceup && m.atkPos && canAttackUnder(L, m)).map((m) => ({ code: m.code, atk: m.atk || 0, seq: m.seq, eqs: equipsOn(st, m.seq) }));
        if (!simBattle([...mine, { code: best.code, atk: best.atk || 0, seq: 'novo' }], rest, false, stops, true).dmg) return [`Guarde: a baixada dele é <b>${esc(card(stops[0].code).name)}</b>, que você já viu, e ela para o ataque do monstro que você pegar.`, -1];
      }
      if (best && isSpell(c) && pr.type === MSG.SEL_IDLE && !bpLeft() && !(pr.summons || []).some((x) => (card(x.code).level || 0) >= 5) && !(me.hand || []).some((h) => isMonster(card(h.code)) && (card(h.code).level || 0) >= 5) && ![...me.monsters.filter(Boolean), ...(me.hand || [])].some((x) => isTuner(x.code))) return ['Sem batalha neste turno e sem tributo pra fazer com ele: guarde.', -1];
      return best ? [`Pegue <b>${esc(card(best.code).name)}</b> (${best.atk}) pra atacar ou usar de tributo.`, 2] : ['Sem monstro bom dele pra pegar.', -1];
    }
    if (textHas(c, /special summon .*(from|in) (either|your|a) (graveyard|gy)\b/i)) return gy.length ? [`Melhor alvo no cemitério: <b>${esc(gy[0].name)}</b> (${gy[0].atk}).`, gy[0].atk >= 1800 ? 2 : 1] : ['Cemitério sem monstro bom.', -1];
    if (textHas(c, /face-down defen[cs]e position/i) && isSpell(c)) return ['Melhor em resposta: no turno dele ou quando ele atacar.', 0];
    if (equipInfo(c.code)) return [bpLeft() ? '' : 'Sem batalha neste turno: guarde pro próximo.', 0]; // com batalha, quem decide é o plano do turno
    if (isSpell(c) && c.type & TYPE.EQUIP) return bpLeft() ? ['Equipe no monstro que vai atacar.', 1] : ['Sem batalha neste turno: guarde pro próximo.', 0];
    // monstro que se equipa a outro monstro dando bônus de ATK (ex.: Armory Arm)
    {
      const eq = equipMonInfo(c);
      if (eq) {
        if (!bpLeft()) return ['Sem batalha neste turno: deixe ele em campo por enquanto.', -1];
        const L = locks(st);
        const myAtk = me.monsters.filter((m) => m && m.faceup && m.atkPos && canAttackUnder(L, m));
        const self = myAtk.find((m) => m.code === c.code);
        const others = myAtk.filter((m) => m !== self);
        if (!others.length) return ['Sem outro monstro seu em ataque pra equipar.', -1];
        const opMons = op.monsters.filter((m) => m && m.known && m.faceup);
        const baseMax = Math.max(0, ...myAtk.map((m) => m.atk || 0));
        const baseDmg = simBattle(myAtk.map((m) => ({ atk: m.atk || 0, code: m.code })), op).dmg;
        let best = null;
        for (const tg of others) {
          const rest = others.map((m) => ({ atk: m === tg ? (m.atk || 0) + eq.plus : (m.atk || 0), code: m.code }));
          const sim = simBattle(rest, op);
          // se causa burn igual ao ATK do monstro destruído em batalha, soma o maior monstro que o equipado passa
          const killed = opMons.filter((o) => !threatInfo(o.code).noBattle && (tg.atk || 0) + eq.plus > (o.atkPos ? o.atk : o.def)).sort((a, b) => (b.atk || 0) - (a.atk || 0))[0];
          const burn = eq.burn && killed ? (killed.atk || 0) : 0;
          const total = sim.dmg + burn;
          const opens = opMons.some((o) => !threatInfo(o.code).noBattle && (o.atkPos ? o.atk : o.def) >= baseMax && (tg.atk || 0) + eq.plus > (o.atkPos ? o.atk : o.def));
          if (!best || (total >= op.lp && best.total < op.lp) || (opens && !best.opens) || (opens === best.opens && total > best.total)) {
            best = { tg, total, burn, opens, lethal: total >= op.lp };
          }
        }
        if (best && (best.lethal || best.opens || best.total > baseDmg)) {
          const why = best.lethal ? ' (é letal)' : best.opens ? ': assim ele passa o monstro dele' : `: dá mais dano (${best.total} vs ${baseDmg})`;
          ctx.equipTarget = best.tg.seq;
          return [`Equipe em <b>${esc(card(best.tg.code).name)}</b> (+${eq.plus} ATK → ${(best.tg.atk || 0) + eq.plus})${best.burn ? ' + dano igual ao ATK do monstro destruído' : ''}${why}.`, 2.5];
        }
        return ['Atacar com os monstros separados dá mais dano agora. Deixe ele em campo.', -1];
      }
    }
    if (/place (?:1|one) card from your hand on (?:the )?top of (?:your |the )?deck/i.test(c.textEn || '') && /special summon this card/i.test(c.textEn || '')) {
      const d = cheapDiscard(st, 0, 1, 0);
      const myLvs = me.monsters.filter((m) => m && m.faceup).map((m) => m.level || card(m.code).level || 0);
      const zs = [...new Set(me.extra || [])].map((e) => ({ c: card(e), lv: Number((S.byCode.get(e) || {}).level) & 0xff })).filter((e) => (Number(e.c.type) & TYPE.SYNCHRO) && isTuner(c.code) && myLvs.some((l) => l + (c.level || 0) === e.lv)).sort((a, b) => (b.c.atk || 0) - (a.c.atk || 0));
      if (zs.length) return [`Traz o ${esc(c.name)} do cemitério devolvendo pro topo do deck ${d ? `<b>${esc(d.set[0].c.name)}</b>` : 'a carta mais inútil da mão'} e faça Sincro de <b>${esc(zs[0].c.name)}</b> (${zs[0].c.atk}) na hora.`, 2.6];
      return [`Traz o ${esc(c.name)} do cemitério${isTuner(c.code) ? ' (Regulador, abre Sincro)' : ''} devolvendo pro topo do deck ${d ? `<b>${esc(d.set[0].c.name)}</b>, que agora não faz nada na mão` : 'a carta mais inútil da mão'}.`, isTuner(c.code) && me.monsters.some((m) => m && m.faceup) ? 2 : 1];
    }
    const ff = futureFusionAdvice(c, st);
    if (ff) return ff;
    const rm = removalAdvice(c, st, ctx) || halveAdvice(c, st);
    if (rm) return rm;
    return ['', 0];
  }

  // ---------- helpers de batalha / sincro / bomba de ATK ----------
  const isTuner = (code) => (Number((S.byCode.get(Number(code)) || {}).type) & TYPE.TUNER) !== 0;
  const inArche = (code, arche) => !!arche && card(code).nameEn.includes(arche);
  const _pierce = new Map();
  const piercing = (code) => {
    if (_pierce.has(code)) return _pierce.get(code);
    const r = /piercing|defense position monster whose def is lower than (?:the )?atk of this card, inflict the difference/i.test(card(code).textEn || '');
    if (S.byCode.size) _pierce.set(code, r);
    return r;
  };

  // o que um monstro dele faz em batalha, lido do texto da carta
  const _thr = new Map();
  function threatInfo(code) {
    if (_thr.has(code)) return _thr.get(code);
    const t = card(code).textEn || '';
    const r = {
      reflect: /(attacked|attacks?).{0,120}inflict damage to your opponent equal to (the|that) (attacking )?monster'?s? ATK|inflict damage .{0,40}equal to the ATK of the attacking monster/i.test(t),
      noBattle: /cannot be destroyed by battle|this (?:card|monster) is not destroyed (?:as a result of|by) battle/i.test(t),
      noDmg: t.split(/(?<=\.)\s+/).some((s) => /you take no battle damage from (?:battles|attacks) involving this card/i.test(s) && !/this turn/i.test(s)),
      burnBack: /destroyed by battle.{0,60}inflict damage to your opponent equal to the ATK of the monster that destroyed/i.test(t),
      onDestroy: /(when|if) this (face-up )?card (is destroyed|is removed from the field|leaves the field|is sent to the (graveyard|gy)).{0,80}special summon/i.test(t),
    };
    _thr.set(code, r);
    return r;
  }
  // carta minha que tira carta dele: como, quantas, custo
  function removalInfo(c) {
    const t = normText(c.textEn || '').replace(/\r?\n/g, ' ');
    // sem alvo: "destroy the 1 face-up monster your opponent controls that has the highest DEF"
    const fx = t.match(/destroy the 1 face-up monster your opponent controls (?:that has|with) the (highest|lowest) (atk|def)/i);
    if (fx) return { kind: 'destroy', n: 1, onlyMon: true, onlyFU: true, fixed: { dir: fx[1].toLowerCase(), stat: fx[2].toLowerCase() }, cost: '' };
    const sents = t.split(/(?<=\.)\s+/).map((s) => s.trim()).filter(Boolean);
    const REM_RE = /(destroy (?:that|those|it|them|1 |the )|banish (?:that|those|it|them|1 )|return (?:that|those|it|them) .{0,25}to the (?:owner'?s? )?hand|take control|send (?:that|the|those) (?:target|targets|card|cards|monster|monsters) to the gy)/i;
    const blocks = [];
    for (let i = 0; i < sents.length; i++) {
      const s = sents[i];
      if (/\b(?:target|select)\b/i.test(s) && !REM_RE.test(s) && sents[i + 1] && /^(?:destroy|banish|return|take control|send)\b/i.test(sents[i + 1])) {
        blocks.push(`${s} ${sents[i + 1]}`);
        i++;
      } else blocks.push(s);
    }
    for (const seg of blocks) {
      if (!/(?:\b(?:target|select)\s+(?:up to\s+)?(?:\d+|one|two|the same number|any number|the attacking|that attacking)|select,\s*destroy)/i.test(seg)) continue;
      const eff = seg.includes(';') ? seg.slice(seg.indexOf(';') + 1) : seg;
      if (!REM_RE.test(eff) || /negate the activation/i.test(eff)) continue;
      // remoção que só dispara quando ESTA carta é destruída/alvejada (Fortaleza Autômata) não é ativável na hora
      if (/^(?:if|when) this (?:face-up )?card (?:is destroyed|is sent|is targeted|leaves)|^when a card or effect .{0,40}targets this/i.test(seg)) continue;
      const tc = (seg.match(/\b(?:target|select)[^;.]*/i) || [''])[0];
      // alvo só no cemitério/mão/banido (D.D. Crow, 2º efeito do Night Assailant): não é remoção de campo
      if (/(?:in|from) (?:your|your opponent'?s|either player'?s|either|a|the) (?:gy|hand)|\bbanished\b/i.test(tc) && !/on the field|opponent controls/i.test(tc)) continue;
      // alvo só seu (monstro que você controla): não é remoção
      if (/you control/i.test(tc) && !/opponent|on the field|either/i.test(tc.replace(/you control/i, ''))) continue;
      const kind = /take control/i.test(eff) ? 'control' : /return .{0,40}hand/i.test(eff) ? 'bounce' : /\bbanish\b/i.test(eff) ? 'banish' : /send (?:that|the|those) (?:target|targets|card|cards|monster|monsters) to the gy/i.test(eff) ? 'grave' : 'destroy';
      const nm = seg.match(/\b(?:target|select) (?:up to )?(\d+|one|two)/i);
      const n = /that many|any number|the same number/i.test(seg) ? 'n' : +String(nm ? nm[1] : '1').toLowerCase().replace('one', '1').replace('two', '2') || 1;
      const onlyMon = /\b(?:target|select) (?:up to )?\d* ?(?:face-up |face-down |set )?monsters?/i.test(tc) && !/\bcards?\b/i.test(tc);
      const onlyST = /spell\/trap|spell (?:or|and) trap/i.test(tc);
      const onlyFD = /face-down|\bset\s+(?:card|monster|spell|trap)/i.test(tc); // Nobres / Destructotron: só carta virada pra baixo
      const onlyFU = /face-up/i.test(tc);
      const selfCost = (seg.match(/this card loses (\d+) atk/i) || [])[1];
      const cost = (seg.match(/^(tribute 1 [^,;]+? monster)/i) || [])[1] || (/\bdiscard\b/i.test(seg) ? 'discard' : '');
      return { kind, n, onlyMon: onlyMon || (onlyFD && /monster/i.test(tc) && !/spell|trap/i.test(tc)), onlyST: onlyST || (onlyFD && /spell|trap/i.test(tc) && !/monster/i.test(tc)), onlyFD, onlyFU, selfCost, cost };
    }
    return null;
  }
  const KIND_PT = { destroy: 'destrói', banish: 'bane', bounce: 'devolve pra mão', control: 'rouba', grave: 'manda pro cemitério' };
  function removalAdvice(c, st, ctx) {
    const ri = removalInfo(c);
    if (!ri) return null;
    const me = st.players[S.me], op = st.players[opp()];
    let mons = op.monsters.filter((m) => m && m.known && (!ri.onlyFU || m.faceup) && !ri.onlyFD).map((m) => ({ m, th: threatInfo(m.code), cc: card(m.code) }));
    if (ri.fixed) { // sem escolha: o efeito pega um monstro certo
      const k = ri.fixed.stat === 'def' ? 'def' : 'atk';
      mons = mons.filter((x) => x.m.faceup).sort((a, b) => (ri.fixed.dir === 'highest' ? (b.m[k] || 0) - (a.m[k] || 0) : (a.m[k] || 0) - (b.m[k] || 0))).slice(0, 1);
      if (!mons.length) return ['Ele não tem monstro virado pra cima. Guarde.', -1];
      const x = mons[0], myBest0 = Math.max(0, ...me.monsters.filter((m) => m && m.faceup).map((m) => m.atk || 0));
      const good = x.m.atk > myBest0 || x.th.reflect || x.th.noBattle || isRealLock(lockKind(x.m.code));
      return [`Destrói <b>${esc(x.cc.name)}</b> (o de ${ri.fixed.dir === 'highest' ? 'maior' : 'menor'} ${ri.fixed.stat.toUpperCase()} dele, não tem escolha).${x.th.onDestroy ? ' Cuidado: destruir ele invoca outro.' : ''}`, good ? (x.th.onDestroy ? 2.1 : 2.7) : 1];
    }
    const fdMons = ri.onlyFD && !ri.onlyST ? op.monsters.filter((m) => m && !m.faceup).length : 0;
    if (ri.onlyFD && !ri.onlyST) {
      if (!fdMons) return ['Precisa de monstro virado pra baixo dele. Guarde.', -1];
      return [`${KIND_PT[ri.kind].charAt(0).toUpperCase() + KIND_PT[ri.kind].slice(1)} o monstro virado pra baixo dele${fdMons > 1 ? ` (ele tem ${fdMons})` : ''}. Sem chance de efeito de virar.`, 2.2];
    }
    const myBest = Math.max(0, ...me.monsters.filter((m) => m && m.faceup).map((m) => m.atk || 0));
    const score = (x) => (isRealLock(lockKind(x.m.code)) ? 6000 : 0) + (x.th.reflect || x.th.noBattle ? 5000 : 0) + (x.m.atk > myBest ? 2000 : 0) + (x.m.atk || 0)
      - (x.th.onDestroy && ri.kind === 'destroy' ? 3000 : 0) + (x.th.onDestroy && ri.kind !== 'destroy' ? 1500 : 0);
    const targets = ri.onlyST ? [] : mons.sort((a, b) => score(b) - score(a));
    const setST = op.spells.filter((x) => x && !x.faceup).length;
    const upST = op.spells.filter((x) => x && x.faceup).length;
    const stAvail = ri.onlyFU ? upST : ri.onlyFD ? setST : setST + upST;
    if (!targets.length && !(stAvail && !ri.onlyMon)) return [ri.onlyFD ? 'Ele não tem carta baixada. Guarde.' : ri.onlyFU && ri.onlyST ? 'Ele não tem magia/armadilha virada pra cima. Guarde.' : 'Sem alvo bom dele agora. Guarde.', -1];
    if (ri.onlyST && ri.onlyFD) return [`${KIND_PT[ri.kind].charAt(0).toUpperCase() + KIND_PT[ri.kind].slice(1)} uma carta baixada dele${setST > 1 ? ` (a baixada há mais tempo costuma ser armadilha pronta)` : ''}.`, setST ? 2.2 : -1];
    if (ri.onlyST && ri.onlyFU) {
      const up = op.spells.find((x) => x && x.faceup && x.known);
      return [up ? `${KIND_PT[ri.kind].charAt(0).toUpperCase() + KIND_PT[ri.kind].slice(1)} <b>${esc(card(up.code).name)}</b> (virada pra cima dele).` : `${KIND_PT[ri.kind].charAt(0).toUpperCase() + KIND_PT[ri.kind].slice(1)} uma magia/armadilha virada pra cima dele.`, upST ? 2 : -1];
    }
    const many = ri.n === 'n' ? Math.min(op.monsters.filter(Boolean).length + setST, (me.handSize || (me.hand || []).length)) : ri.n;
    const picks = targets.slice(0, many).map((x) => `<b>${esc(x.cc.name)}</b>${x.th.reflect || x.th.noBattle ? ' (não dá pra tirar em batalha)' : ''}`);
    if (picks.length < many && setST && !ri.onlyMon) picks.push('uma carta baixada dele');
    let txt = `${KIND_PT[ri.kind]} ${picks.join(' e ')}.`;
    const top = targets[0];
    if (top && top.th.onDestroy && ri.kind === 'destroy') txt += ' Cuidado: destruir ele invoca outro do cemitério/deck dele.';
    if (ri.selfCost) txt += ` O seu ${esc(c.name)} perde ${ri.selfCost} de ATK/DEF.`;
    if (/tribute 1/i.test(ri.cost)) {
      const race = (ri.cost.match(/tribute 1 (.+?) monster/i) || [])[1] || '';
      const ok = me.monsters.filter((m) => m && m.faceup && new RegExp(escRe(race.replace(/-type/i, '')), 'i').test(`${raceName(m.code)}`)).sort((a, b) => monValue(a) - monValue(b));
      if (ok.length && ctx) ctx.tributeCode = ok[0].code;
      txt += ok.length ? ` Custo: tribute <b>${esc(card(ok[0].code).name)}</b> (o que faz menos falta).` : ` Custo: precisa tributar 1 monstro ${race}.`;
    } else if (ri.cost === 'discard') txt += ' Custo: descarte as cartas que você menos vai usar.';
    const urgent = top && (top.th.reflect || top.th.noBattle || top.m.atk > myBest);
    const weak = top && top.th.onDestroy && ri.kind === 'destroy';
    return [txt.charAt(0).toUpperCase() + txt.slice(1), urgent ? (weak ? 2.1 : 2.7) : 1];
  }
  const RACES = { 1: 'Warrior', 2: 'Spellcaster', 4: 'Fairy', 8: 'Fiend', 16: 'Zombie', 32: 'Machine', 64: 'Aqua', 128: 'Pyro', 256: 'Rock', 512: 'Winged Beast', 1024: 'Plant', 2048: 'Insect', 4096: 'Thunder', 8192: 'Dragon', 16384: 'Beast', 32768: 'Beast-Warrior', 65536: 'Dinosaur', 131072: 'Fish', 262144: 'Sea Serpent', 524288: 'Reptile', 1048576: 'Psychic', 2097152: 'Divine-Beast' };
  const raceName = (code) => RACES[Number((S.byCode.get(Number(code)) || {}).race)] || '';
  // reduzir ATK/DEF à metade (Ventoa/Gale) ou zerar: vale se abre um ataque
  function halveAdvice(c, st) {
    if (!/become half|halve/i.test(c.textEn || '')) return null;
    if (!bpLeft()) return ['Sem batalha neste turno: guarde.', -1];
    const me = st.players[S.me], op = st.players[opp()];
    const mine = me.monsters.filter((m) => m && m.faceup && m.atkPos).map((m) => m.atk || 0);
    const opps = op.monsters.filter((m) => m && m.known && m.faceup && !threatInfo(m.code).reflect && !threatInfo(m.code).noBattle).sort((a, b) => b.atk - a.atk);
    if (!opps.length) return ['Sem alvo virado pra cima dele que valha.', -1];
    const t = opps.find((o) => !mine.some((a) => a > o.atk) && mine.some((a) => a > Math.floor(o.atk / 2))) || opps[0];
    const opens = !mine.some((a) => a > t.atk) && mine.some((a) => a > Math.floor(t.atk / 2));
    return [`Use em <b>${esc(card(t.code).name)}</b> (${t.atk} → ${Math.floor(t.atk / 2)})${opens ? ': aí seu monstro passa ele.' : '.'} Faça antes de atacar.`, opens ? 2 : 1];
  }

  // quanto vale deixar esta armadilha/rápida baixada agora: [nota, motivo]

  // ---------- queima e corrente (qualquer deck, pelo texto da carta) ----------
  const burnMemo = new Map();
  function burnInfo(c) {
    if (!c || !c.code || isMonster(c)) return {};
    if (burnMemo.has(c.code)) return burnMemo.get(c.code);
    const t = normText(c.textEn || ''); let m; const r = {};
    // aceita texto novo e antigo (normalizado por normText: "points of damage", "his/her side of the field", "Life Points")
    const D = String.raw`(\d+) damage to (?:your|the) opponent(?:'s lp)? for each`;
    const each = t.match(new RegExp(D + String.raw` (.{0,90})`, 'i'));
    if (each) {
      const what = each[2].toLowerCase();
      if (/chain link/.test(what)) r.perLink = +each[1];
      else if (/^card/.test(what) && /hand/.test(what) && /field|control/.test(what)) r.perOppCard = +each[1];
      else if (/^effect monster/.test(what)) r.perEffMon = +each[1];
      else if (/^(?:face-up )?monster/.test(what) && /(they|your opponent|he|she|his(?:\/her)?) control|opponent'?s? field|their field/.test(what)) r.perOppMon = +each[1];
    }
    if (r.perLink || r.perOppCard || r.perEffMon || r.perOppMon) {}
    else if (/attack/i.test(t) && /inflict damage to (?:your|the) opponent(?:'s lp)? equal to (?:its|the attacking monster'?s|that monster'?s|the atk of)/i.test(t)) r.reflect = true;
    else if (/opponent takes the battle damage you would have taken|battle damage you would (?:have )?taken?.{0,40}(?:your opponent takes|to your opponent) instead/i.test(t)) r.swap = true;
    else if ((m = t.match(/inflict (\d+) damage to (?:your|the) opponent/i))) r.fixed = +m[1];
    if ((m = t.match(/special summon (\d|two|three) .{0,40}tokens?.{0,80}(?:on|to) your opponent'?s field/i))) r.oppTokens = ({ two: 2, three: 3 })[m[1].toLowerCase()] || +m[1];
    else if ((m = t.match(/special summon (\d|two|three|four) .{0,40}tokens?.{0,60}defense position/i))) r.defTokens = ({ two: 2, three: 3, four: 4 })[m[1].toLowerCase()] || +m[1];
    if ((m = t.match(/\bdraw (\d|a|one|two) cards?|\bdraw ([12])\b/i))) {
      r.draw = true;
      const w = (m[1] || m[2] || '1').toLowerCase();
      r.drawN = ({ a: 1, one: 1, two: 2 })[w] || +w || 1;
    }
    if (/cannot declare an attack/i.test(t)) { r.stall = true; r.noAtkDecl = true; }
    if (/you take no battle damage|end the battle phase|negate the attack/i.test(t)) { r.stall = true; r.noBattleDmg = true; }
    if ((m = t.match(/chain link (\d) or higher/i))) r.minLink = +m[1];
    if (/multiple cards\/effects with the same name/i.test(t)) r.noDup = true;
    if (/flip effects are not activated/i.test(t)) r.noFlip = true;
    if (/activate 1 of these effects|●/i.test(t) && (m = t.match(/gain (\d+) lp/i))) r.heal = +m[1];
    r.any = !!(r.perLink || r.perOppMon || r.perOppCard || r.perEffMon || r.reflect || r.swap || r.fixed || r.oppTokens);
    burnMemo.set(c.code, r);
    return r;
  }
  // corrida de LP: quantos turnos você aguenta de batalha vs quanto dano de queima já tem visível
  function lpRace(st) {
    const me = st.players[S.me], op = st.players[opp()];
    const oppAtkMons = op.monsters.filter((m) => m && m.faceup && m.known && m.atkPos);
    const oppDpt = oppAtkMons.reduce((s, m) => s + (m.atk || 0), 0);
    const turnsToDie = oppDpt > 0 ? Math.ceil(me.lp / oppDpt) : 99;
    const myKnown = [...(me.spells || []).filter((x) => x && x.known && x.code).map((x) => card(x.code)), ...(me.hand || []).map((h) => card(h.code))];
    let burnArm = 0;
    for (const c of myKnown) {
      const b = burnInfo(c);
      if (b.perOppMon || b.perOppCard || b.perEffMon || b.fixed) burnArm += burnValue(b, st, {});
      else if (b.perLink) burnArm += b.perLink * 3;
    }
    return { oppDpt, turnsToDie, burnArm, lethalSoon: burnArm >= op.lp };
  }
  // deck de queima: 6+ cartas que causam dano direto entre as que você conhece do seu deck
  function burnDeck(st) {
    st = st || S.state;
    if (!st || S.me == null || !st.players[S.me]) return false;
    const me = st.players[S.me];
    const codes = [...(me.deck || []), ...(me.hand || []).map((h) => h.code), ...(me.grave || []), ...(me.spells || []).filter((x) => x && x.code).map((x) => x.code)];
    let n = 0;
    for (const c of codes) if (burnInfo(card(c)).any && ++n >= 6) return true;
    return false;
  }
  function burnValue(b, st, x = {}) {
    const op = st.players[opp()], me = st.players[S.me];
    const oppMons = op.monsters.filter(Boolean).length + (x.extraMons || 0);
    if (b.perLink) return b.perLink * (x.link || 1);
    if (b.perOppMon) return b.perOppMon * oppMons;
    if (b.perOppCard) return b.perOppCard * ((op.handSize || 0) + oppMons + op.spells.filter(Boolean).length);
    if (b.perEffMon) { const eff = (P) => P.monsters.filter((m) => m && (!m.faceup || !m.known || (Number(card(m.code).type) & TYPE.EFFECT))).length; return b.perEffMon * (eff(op) + eff(me)); }
    if (b.reflect) return x.atk || 0;
    if (b.swap) return x.battleDmg || 0;
    return b.fixed || 0;
  }
  // ataque dele em andamento: ATK do atacante e o dano que você levaria
  function attackCtx(st) {
    const ev = S.lastEvent;
    if (!(ev && ev.kind === 'attack' && ev.player === opp())) return null;
    const opS = st.players[opp()], meS = st.players[S.me];
    const am = ev.attacker ? opS.monsters[ev.attacker.sequence] : null;
    const atk = am && am.known ? am.atk || 0 : 0;
    const tg = ev.target && ev.target.controller === S.me ? meS.monsters[ev.target.sequence] : null;
    const loses = tg ? (tg.atkPos ? atk >= (tg.atk || 0) : atk > (tg.def || 0)) : false;
    const dmg = !tg ? atk : tg.atkPos && loses ? atk - (tg.atk || 0) : !tg.atkPos && loses && am && piercing(am.code) ? atk - (tg.def || 0) : 0;
    return { atk, dmg, am, tg, loses };
  }
  // monta a corrente: o que entra agora, o que fica, e se a soma mata (respeita minLink, noDup e espaço pra fichas)
  function burnChainPlan(items, st, n, opts = {}) {
    const ak = attackCtx(st);
    const op = st.players[opp()];
    const freeOppZones = 5 - op.monsters.filter(Boolean).length;
    const chainCodes = (opts.chainCodes || []).filter(Boolean);
    const chainSet = new Set();
    let hasDupInChain = false;
    for (const cd of chainCodes) { if (chainSet.has(cd)) hasDupInChain = true; chainSet.add(cd); }
    const waitingAll = (opts.waiting || []).filter((w) => !(w.b.noDup && (hasDupInChain || chainSet.has(w.code))));

    const build = (pool, allowNoDup) => {
      let list = pool.slice();
      if (allowNoDup) {
        const used = new Set(chainSet);
        list = list.filter((x) => {
          if (used.has(x.code)) return false;
          used.add(x.code);
          return true;
        });
      }
      const fin = allowNoDup ? (list.find((x) => x.b.perLink) || null) : list.find((x) => x.b.perLink && !x.b.noDup) || null;
      const others = list.filter((x) => x !== fin && (!x.b.noDup || allowNoDup));
      const usableOthers = others.filter((x) => (!(x.b.reflect || x.b.swap) || ak) && (!x.b.oppTokens || freeOppZones >= x.b.oppTokens));
      const hasTokenSynergy = usableOthers.some((x) => x.b.perOppMon || x.b.perOppCard);
      const tokenItems = usableOthers.filter((x) => x.b.oppTokens && freeOppZones >= x.b.oppTokens);
      const tokens = hasTokenSynergy && tokenItems.length ? Math.max(...tokenItems.map((x) => x.b.oppTokens)) : 0;
      const val = (x, useTok = tokens) => burnValue(x.b, st, { extraMons: x.b.perOppMon || x.b.perOppCard ? useTok : 0, atk: ak ? ak.atk : 0, battleDmg: ak ? ak.dmg : 0 });
      const atkBurns = ak ? usableOthers.filter((x) => x.b.reflect || x.b.swap).map((x) => ({ x, v: val(x) })).sort((a, b) => b.v - a.v) : [];
      const plain = usableOthers.filter((x) => x.b.any && !x.b.reflect && !x.b.swap && (!x.b.oppTokens || hasTokenSynergy));
      const draws = usableOthers.filter((x) => !x.b.any && x.b.draw && (!x.b.minLink || n + 1 >= x.b.minLink));
      const gatedDraws = usableOthers.filter((x) => !x.b.any && x.b.draw && x.b.minLink && n + 1 < x.b.minLink);
      const stalls = usableOthers.filter((x) => !x.b.any && !x.b.draw && x.b.stall);
      const rest = usableOthers.filter((x) => !x.b.any && !x.b.draw && !x.b.stall);
      // ordem (LIFO): dano por monstro/carta ANTES das fichas (fichas resolvem primeiro), compras, o resto; cartas minLink/corrente por último
      const order = [
        ...(atkBurns[0] ? [atkBurns[0].x] : []),
        ...plain.filter((x) => !x.b.oppTokens).sort((a, b) => val(b) - val(a)),
        ...(hasTokenSynergy ? tokenItems : []),
        ...draws,
        ...stalls,
        ...rest,
        ...atkBurns.slice(1).map((a) => a.x),
      ];
      // cartas que dependem de elo mínimo (ex.: Accumulated Fortune no elo 4+) entram quando os elos anteriores chegam lá
      const waitCandidates = allowNoDup ? [...gatedDraws, ...waitingAll.filter((w) => !w.b.perLink)] : [];
      const waitUsed = [];
      const usedCodes = new Set([...chainSet, ...order.map((x) => x.code)]);
      for (const w of waitCandidates.sort((a, b) => (a.b.minLink || 0) - (b.b.minLink || 0))) {
        if (w.b.noDup && usedCodes.has(w.code)) continue;
        if (n + order.length + waitUsed.length + 1 >= (w.b.minLink || 1)) {
          waitUsed.push(w);
          usedCodes.add(w.code);
        }
      }
      const finWait = allowNoDup && !fin ? waitingAll.find((w) => w.b.perLink && !usedCodes.has(w.code)) || null : null;
      const effFin = fin || finWait;
      const finLink = effFin ? n + order.length + waitUsed.length + 1 : 0;
      const finOk = effFin && finLink >= (effFin.b.minLink || 2) ? effFin : null;
      const finAll = finOk ? finOk.b.perLink * finLink : 0;
      const plainSum = plain.reduce((s, x) => s + val(x), 0);
      const total = plainSum + (atkBurns[0] ? atkBurns[0].v : 0) + finAll;
      return {
        ak, fin: finOk, finIsWaiting: !!(finOk && finOk === finWait), plain, draws, gatedDraws, stalls, rest, atkBurns,
        tokenItems, tokens, hasTokenSynergy, freeOppZones, waitUsed, total, finAll, finLink, links: order.length + waitUsed.length,
        order, val, hasDupInChain, chainSet, allowNoDup,
      };
    };

    const pNoDup = build(items, !hasDupInChain);
    const hasLocalDup = new Set(items.map((x) => x.code)).size < items.length;
    if (!hasLocalDup && !hasDupInChain) return pNoDup;
    const pRaw = build(items, false);
    // se duplicar cópia já fecha letal ou dá mais dano que manter noDup, prefere o plano que mata / dá mais dano
    if (pRaw.total >= op.lp && pNoDup.total < op.lp) return pRaw;
    if (pRaw.total > pNoDup.total && !pNoDup.waitUsed.length) return pRaw;
    return pNoDup;
  }
  function chainBurnAdvice(raw, st, evRemovesMine, singleRm) {
    const me = st.players[S.me], op = st.players[opp()];
    const items = raw.map((r) => ({ code: r.code, c: card(r.code), b: burnInfo(card(r.code)) }));
    const rawCodes = new Set(items.map((x) => x.code));
    const trapLocked = locks(st).trapLock;
    // cartas suas baixadas e conhecidas com elo mínimo (ex.: Accumulated Fortune elo 4+, Chain Strike elo 2+) ainda fora de raw
    const waiting = [];
    const seenW = new Set();
    for (const s of me.spells || []) {
      if (!s || s.faceup || !s.known || !s.code || rawCodes.has(s.code) || seenW.has(s.code)) continue;
      const c = card(s.code);
      if (trapLocked && isTrap(c)) continue;
      const b = burnInfo(c);
      if (b.minLink && (b.any || b.draw)) { seenW.add(s.code); waiting.push({ code: s.code, c, b, waiting: true }); }
    }
    if (!items.some((x) => x.b.any || x.b.draw || x.b.stall || x.b.defTokens || x.b.noAtkDecl) && !waiting.length) return null;
    const n = S.chainLen || 0;
    const oppTurn = S.turnPlayer === opp();
    const P = burnChainPlan(items, st, n, { chainCodes: S.chainCodes || [], waiting });
    const race = lpRace(st);
    const freeMyZones = 5 - me.monsters.filter(Boolean).length;
    const defTokItems = items.filter((x) => x.b.defTokens && freeMyZones >= x.b.defTokens);
    const nm = (x) => `<b>${esc(x.c.name)}</b>`;
    const ours = items.filter((x) => x.b.any || x.b.draw || x.b.stall || x.b.defTokens);
    const handled = new Set(ours.map((x) => x.code));
    const steps = [];
    const ev = S.lastEvent;
    const myFDWithEff = me.monsters.filter((m) => m && !m.faceup && m.known && ((Number((S.byCode.get(m.code) || {}).type) & TYPE.FLIP) || /was face-down at the start of the damage step/i.test(card(m.code).textEn || '')));
    const tokenNote = (seq) => {
      const tok = seq.find((x) => x.b.oppTokens);
      if (!tok || !seq.some((x) => x.b.perOppMon || x.b.perOppCard)) return '';
      return ` (${nm(tok)} resolve antes e bota ${tok.b.oppTokens} fichas no campo dele antes do dano contar)`;
    };
    const modalNote = (x, mode) => (x.b.fixed && x.b.heal ? (mode === 'heal' ? ` — escolha ganhar ${x.b.heal} de LP` : ` — escolha causar ${x.b.fixed} de dano`) : '');

    // 1) queima letal
    if (P.total >= op.lp && P.order.length + (P.fin && !P.finIsWaiting ? 1 : 0) > 0) {
      const seq = [...P.order, ...P.waitUsed, ...(P.fin ? [P.fin] : [])];
      if (!seq[0].waiting) {
        for (const x of seq) handled.add(x.code);
        const finStr = P.fin ? ` (${nm(P.fin)} por último, no elo ${P.finLink}: ${P.finAll})` : '';
        steps.push(step('letal', 0, `Queima letal: ${seq.map(nm).join(' → ')} na mesma corrente${finStr}${tokenNote(seq)}. Soma ${P.total} e ele tem ${op.lp} LP.`));
        steps.push(step('ativar', seq[0].code, `${nm(seq[0])}: ative agora${modalNote(seq[0], 'dmg')}${seq.length > 1 ? ' e siga a corrente na ordem acima' : ''}.`));
        return { steps, handled };
      }
    }

    // 2) carta modal de dano/cura (ex.: Poison of the Old Man) quando está em risco de vida e não tem letal
    const ak = P.ak;
    const healer = items.find((x) => x.b.fixed && x.b.heal);
    const needHeal = healer && ((ak && ak.dmg >= me.lp && me.lp + healer.b.heal > ak.dmg) || (!ak && me.lp <= 2000 && !evRemovesMine));
    if (needHeal && !(ak && P.atkBurns[0] && P.atkBurns[0].v > 0)) {
      handled.add(healer.code);
      steps.push(step('ativar', healer.code, `${nm(healer)}: escolha <b>ganhar ${healer.b.heal} de LP</b> (${ak ? `você tomaria ${ak.dmg} e sobrevive com ${me.lp + healer.b.heal - ak.dmg} LP` : `sobe de ${me.lp} pra ${me.lp + healer.b.heal} LP`}).`));
      return { steps, handled };
    }

    // 3) destruição em massa dele (Heavy Storm / Giant Trunade): usar tudo que entra nesta corrente
    if (evRemovesMine) {
      const baseSeq = P.order.filter((x) => !(x.b.reflect || x.b.swap) && !(x.b.stall && !x.b.any));
      const seq = [...baseSeq];
      const usedW = [];
      const usedC = new Set([...P.chainSet, ...seq.map((x) => x.code)]);
      for (const w of [...P.gatedDraws, ...waiting.filter((x) => !x.b.perLink)]) {
        if (w.b.noDup && (P.hasDupInChain || usedC.has(w.code))) continue;
        if (n + seq.length + usedW.length + 1 >= (w.b.minLink || 1)) { usedW.push(w); usedC.add(w.code); }
      }
      seq.push(...usedW);
      const fin = P.fin && (!P.fin.b.noDup || (!P.hasDupInChain && !usedC.has(P.fin.code))) && n + seq.length + 1 >= (P.fin.b.minLink || 2) ? P.fin : null;
      if (fin) seq.push(fin);
      if (seq.length && !seq[0].waiting) {
        for (const x of seq) handled.add(x.code);
        const finV = fin ? fin.b.perLink * (n + seq.length) : 0;
        steps.push(step('ativar', seq[0].code, `<b>${esc(seq[0].c.name)}</b>: ative já${modalNote(seq[0], 'dmg')}. A ${esc(ev.card.name)} dele destruiria suas cartas baixadas, então use tudo nesta corrente: ${seq.map(nm).join(' → ')}${fin ? ` (${nm(fin)} por último: ${finV})` : ''}${tokenNote(seq)}.`));
        return { steps, handled };
      }
    }

    // 4) reação a ataque / bom momento de corrente
    let pick = null, why = '';
    const dmgStalls = P.stalls.filter((x) => !x.b.noAtkDecl || x.b.noBattleDmg);
    const declStalls = P.stalls.filter((x) => x.b.noAtkDecl && !x.b.noBattleDmg);
    if (ak) {
      const best = P.atkBurns[0];
      const otherAtk = op.monsters.filter((m) => m && m.known && m.faceup && m.atkPos && m !== ak.am && !S.attackedSeqs.has(`${opp()}:${m.seq}`)).reduce((s, m) => s + (m.atk || 0), 0);
      if (best && best.v > 0 && (best.v >= 1000 || best.v >= op.lp || ak.dmg >= me.lp)) { pick = best.x; why = best.x.b.reflect ? `nega o ataque e devolve ${best.v} nele.` : `o dano dessa batalha (${best.v}) vai pra ele.`; }
      else if (dmgStalls.length && (ak.dmg >= me.lp || ak.dmg >= 1000 || me.lp - ak.dmg <= 3000 || (race.lethalSoon && ak.dmg >= 800))) { pick = dmgStalls[0]; why = `segura o ataque (${ak.dmg} de dano${ak.dmg >= me.lp ? ', seria letal' : ''}).`; }
      else if (defTokItems.length && !ak.tg && (ak.dmg >= me.lp || ak.dmg >= 1000 || me.lp - ak.dmg <= 3000)) { pick = defTokItems[0]; why = `bota ${pick.b.defTokens} fichas em defesa pra travar o ataque direto (${ak.dmg} de dano).`; }
      else if (declStalls.length && otherAtk >= 1000 && ak.dmg < me.lp) { pick = declStalls[0]; why = `o ataque atual (${ak.dmg}) já foi declarado e passa, mas ela impede os outros monstros dele (+${otherAtk} de ATK) de atacar.`; }
    } else if (oppTurn && S.phase === 4 && declStalls.length && (race.oppDpt >= me.lp || race.oppDpt >= 1500 || me.lp - race.oppDpt <= 3000)) {
      pick = declStalls[0];
      why = `ative <b>antes</b> da Battle Phase: ela só impede declarar ataque (se ele já declarar o 1º golpe, não para aquele ataque). Ele soma ${race.oppDpt} de ATK em campo.`;
    }
    const good = n >= 1 || evRemovesMine || (oppTurn && S.phase === 512) || !!ak;
    // fim do turno dele: última janela antes do seu turno; carta de dano parada só corre risco (Tufão, Tempestade, Jinzo)
    const dump = oppTurn && S.phase === 512;
    const ceaseSkip = (x) => x.b.noFlip && myFDWithEff.length > 0;
    let seq = [];
    let waitInSeq = [];
    let finInSeq = null;
    if (good) {
      const usedSet = new Set(P.chainSet);
      const canAdd = (x) => !(P.allowNoDup && usedSet.has(x.code));
      const addItem = (x) => { if (canAdd(x)) { seq.push(x); usedSet.add(x.code); return true; } return false; };
      if (pick) addItem(pick);
      for (const d of P.draws) addItem(d);
      // danos que já rendem bem (>=1000) ou combo com fichas (Ojama Trio resolve antes)
      const tok = P.hasTokenSynergy && P.tokenItems.length ? P.tokenItems[0] : null;
      const plainNoTok = P.plain.filter((x) => !x.b.oppTokens && !ceaseSkip(x));
      const strong = plainNoTok.filter((x) => {
        const vNoTok = P.val(x, 0);
        const vTok = tok && (x.b.perOppMon || x.b.perOppCard) ? P.val(x, tok.b.oppTokens) : vNoTok;
        return (dump && vTok > 0) || vNoTok >= 1000 || (tok && vTok >= 1000) || (x.b.fixed >= 800 && (P.fin || P.draws.length || waiting.length));
      }).sort((a, b) => P.val(b) - P.val(a));
      for (const x of strong) addItem(x);
      if (tok && seq.some((x) => x.b.perOppMon || x.b.perOppCard)) addItem(tok);
      // fichas sozinhas: ocupam 3 zonas dele, não servem de tributo pra Invocação-Tributo e dão 300 cada quando destruídas
      else if (dump && P.tokenItems.length) addItem(P.tokenItems[0]);
      // fichas defensivas (Scapegoat) no fim do turno dele: 4 escudos pro próximo turno sem travar sua invocação
      if (dump && defTokItems.length && !seq.includes(defTokItems[0])) addItem(defTokItems[0]);
      // só puxa dano mediano (>=500) se esse elo destravar uma carta de elo mínimo (ex.: Accumulated Fortune elo 4) ou levar Chain Strike ao elo 4+
      const hasWaitingMin = waiting.some((w) => !w.b.perLink && w.b.minLink >= 4) || P.gatedDraws.length > 0;
      const needOneMore = (hasWaitingMin && n + seq.length + 1 === 3) || (P.fin && n + seq.length + 1 === 3);
      if (needOneMore) {
        const filler = plainNoTok.find((x) => !seq.includes(x) && canAdd(x) && P.val(x, seq.includes(tok) ? tok.b.oppTokens : 0) >= 500);
        if (filler) addItem(filler);
      }
      // cartas aguardando elo mínimo (ex.: Accumulated Fortune no elo 4+)
      for (const w of [...P.gatedDraws, ...waiting.filter((x) => !x.b.perLink)].sort((a, b) => (a.b.minLink || 0) - (b.b.minLink || 0))) {
        if (w.b.noDup && (P.hasDupInChain || usedSet.has(w.code))) continue;
        if (n + seq.length + 1 >= (w.b.minLink || 1)) { seq.push(w); waitInSeq.push(w); usedSet.add(w.code); }
      }
      // Chain Strike por último se atingir elo >= 3 (ou >= 4 quando é Tufão único)
      const finMinGoal = singleRm ? 4 : 3;
      if (P.fin && (!P.fin.b.noDup || (!P.hasDupInChain && !usedSet.has(P.fin.code))) && n + seq.length + 1 >= Math.max(finMinGoal, P.fin.b.minLink || 2)) {
        seq.push(P.fin);
        finInSeq = P.fin;
      }
      // reordena danos por monstro/carta ANTES das fichas caso tenham entrado depois das compras
      if (tok && seq.includes(tok)) {
        const tIdx = seq.indexOf(tok);
        const beforeTok = seq.filter((x, i) => i > tIdx && (x.b.perOppMon || x.b.perOppCard));
        if (beforeTok.length) {
          seq = [...seq.filter((x) => !beforeTok.includes(x) && x !== tok), ...beforeTok, tok, ...seq.filter((x) => x === finInSeq || waitInSeq.includes(x))].filter((x, i, a) => a.indexOf(x) === i);
        }
      }
      // se o 1º item for waiting (não está em raw ainda), não dá pra começar por ele
      if (seq.length && seq[0].waiting) { seq = []; waitInSeq = []; finInSeq = null; }
      // Tufão / remoção de 1 carta dele: não torrar a corrente inteira se a corrente for fraca
      const finLinkNow = finInSeq ? n + seq.length : 0;
      const bigChain = (finInSeq && finLinkNow >= 4) || waitInSeq.length > 0 || (strong.length >= 1 && seq.length >= 2);
      if (singleRm && !bigChain) {
        seq = [];
        waitInSeq = [];
        finInSeq = null;
        pick = null;
      }
      if (!pick && seq.length) {
        pick = seq[0];
        const vPick = P.val(pick, seq.some((x) => x.b.oppTokens) ? P.tokens : 0);
        why = pick.b.draw && !pick.b.any ? 'compra e deixa a corrente maior.'
          : pick.b.perLink ? `entra no elo ${n + 1}: ${pick.b.perLink * (n + 1)} de dano.`
            : pick.b.defTokens ? `fim do turno dele: bota ${pick.b.defTokens} fichas em defesa sem travar suas invocações no seu turno.`
              : pick.b.oppTokens ? `fim do turno dele: ocupa ${pick.b.oppTokens} zonas dele (não servem de tributo e dão 300 cada quando destruídas).`
                : `tira ${vPick}${modalNote(pick, 'dmg')}.`;
      }
    } else if (pick) seq = [pick];

    const midChainNote = n >= 2 && ev && ev.player === opp() && seq.length > 1 ? ` Ele respondeu no meio (já está no elo ${n}): continue sem repetir nome.` : '';
    if (pick) {
      const next = seq.slice(1);
      const finLink = finInSeq && next.includes(finInSeq) ? n + seq.length : 0;
      const waitStr = waitInSeq.map((w) => `${nm(w)} no elo ${n + seq.indexOf(w) + 1}${w.b.draw ? `: compra ${w.b.drawN || 1}` : ''}`).join('; ');
      const extraDetails = [
        waitStr,
        finLink ? `${nm(finInSeq)} no elo ${finLink}: ${finInSeq.b.perLink * finLink}` : '',
      ].filter(Boolean).join('; ');
      steps.push(step('ativar', pick.code, `${nm(pick)}: ${why}${midChainNote}${next.length ? ` Depois, na mesma corrente: ${next.map(nm).join(' → ')}${extraDetails ? ` (${extraDetails})` : ''}${tokenNote(seq)}.` : ''}`));
    }
    if (P.hasDupInChain && (items.some((x) => x.b.noDup) || waiting.some((x) => x.b.noDup))) {
      steps.push(step('aviso', 0, 'Já houve carta repetida nesta corrente: cartas que proíbem nome repetido na corrente não podem ativar nela.'));
    }
    if (myFDWithEff.length && items.some((x) => x.b.noFlip)) {
      const cf = items.find((x) => x.b.noFlip);
      steps.push(step('aviso', cf.code, `Cuidado com ${nm(cf)}: ela vira seu <b>${esc(card(myFDWithEff[0].code).name)}</b> pra cima <b>sem</b> ativar o efeito dele.`));
    }
    const held = ours.filter((x) => !seq.includes(x) && !seq.some((y) => y.code === x.code));
    const nextLink = n + seq.length + 1;
    const reason = (x) => {
      if (P.allowNoDup && P.chainSet.has(x.code)) return 'já foi ativada nesta corrente (repetir o nome travaria cartas que exigem nomes únicos)';
      if (ceaseSkip(x)) return `viraria seu ${esc(card(myFDWithEff[0].code).name)} sem ativar o efeito dele`;
      if (x.b.perLink) {
        const ml = x.b.minLink || 2;
        return nextLink < ml ? `só ativa a partir do elo ${ml}, guarde pro fim de uma corrente longa` : `pro fim de uma corrente longa (agora, no elo ${nextLink}, tiraria ${x.b.perLink * nextLink})`;
      }
      if (x.b.minLink && nextLink < x.b.minLink) return `só ativa no elo ${x.b.minLink}+ (sem repetir nome), junte mais cartas rápidas`;
      if (x.b.noAtkDecl && !x.b.noBattleDmg && ak) return 'não para ataque já declarado (ative antes da Battle Phase dele)';
      if (x.b.defTokens) return freeMyZones < x.b.defTokens ? `precisa de ${x.b.defTokens} espaços livres de monstro (você tem ${freeMyZones})` : 'pro fim do turno dele (4 escudos) ou ataque direto';
      if (x.b.reflect || x.b.swap) return 'pro ataque dele';
      if (x.b.oppTokens) {
        if (P.freeOppZones < x.b.oppTokens) return `ele só tem ${P.freeOppZones} espaço(s) livre(s) pra monstros (precisa de ${x.b.oppTokens})`;
        return 'no fim do turno dele: ocupa 3 zonas, não serve de tributo e cada ficha destruída dá 300 nele (com Apenas Sobremesas/Barril na mesma corrente, ative depois deles)';
      }
      if (x.b.perOppMon) { const v = P.val(x, 0); return v ? `agora tiraria só ${v} (guarde até ele ter mais monstros ou juntar com fichas)` : 'agora não tira nada (ele não tem monstros)'; }
      if (x.b.perOppCard) { const v = P.val(x, 0); return v ? `agora tiraria só ${v} (guarde pra quando mão + campo dele estiverem mais cheios)` : 'agora não tira nada'; }
      if (x.b.any) { const v = P.val(x, 0); return v ? `agora tiraria só ${v}` : 'agora não tira nada'; }
      if (x.b.draw) return 'pra alongar a corrente quando ele ativar algo ou no fim do turno dele';
      return 'pro ataque dele';
    };
    const seenH = new Set();
    const parts = held.filter((x) => !seenH.has(x.code) && seenH.add(x.code)).map((x) => `${nm(x)} ${reason(x)}`);
    if (parts.length) steps.push(step('info', 0, `Guarde: ${parts.join('; ')}.${!pick && !good ? ' Responda quando ele ativar algo, atacar ou no fim do turno dele: corrente maior tira mais.' : ''}`));
    if (singleRm) {
      const evNm = esc(ev.card.name);
      if (pick) steps.push(step('aviso', 0, `Atenção ao alvo de <b>${evNm}</b>: se ela mirou numa carta de ataque ou numa que não entra nesta corrente, deixe destruir e guarde o que não compensa.`));
      else {
        const dList = P.draws.map(nm).join(' ou ');
        steps.push(step('aviso', 0, `<b>${evNm}</b> dele destrói só 1 carta — não precisa queimar a corrente inteira agora. ${dList ? `Se ela mirou em ${dList} (ou numa carta que já renda bem), ative <b>só o alvo</b>; ` : 'Se mirou numa carta que já renda bem, ative <b>só o alvo</b>; '}se mirou em carta de ataque ou que agora tira pouco, deixe destruir e guarde o resto.`));
      }
    }
    return { steps, handled };
  }
  // no seu turno: a corrente com o que está armado já mata?
  function idleBurn(st, activates) {
    const trapLocked = locks(st).trapLock;
    const items = (activates || []).map((a) => ({ code: a.code, c: card(a.code), b: burnInfo(card(a.code)) }))
      .filter((x) => !(trapLocked && isTrap(x.c)) && (x.b.any || x.b.draw || x.b.stall));
    if (!items.length) return null;
    const P = burnChainPlan(items, st, 0, { chainCodes: [] });
    const seq = [...P.order, ...P.waitUsed, ...(P.fin ? [P.fin] : [])];
    return { total: P.total, seq };
  }
  function trapRelevance(c, st) {
    const t = c.textEn || '';
    const me = st.players[S.me], op = st.players[opp()];
    const opMons = op.monsters.filter(Boolean);
    if (burnDeck(st)) { const b = burnInfo(c); if (b.defTokens) return [3, 'armada pro fim do turno dele (4 escudos) ou pra segurar ataque direto.']; if (b.reflect || b.swap || (b.stall && !b.any)) return [3, 'armada pro ataque dele.']; if (b.any || b.draw) return [3, 'armada pra corrente: use no turno dele, respondendo a uma jogada dele.']; }
    if (/negate all (?:other )?trap (?:card )?effects on the field/i.test(t)) {
      const mineT = [...me.spells.filter((x) => x && x.code).map((x) => x.code), ...(me.hand || []).map((h) => h.code)].filter((x) => x !== c.code && isTrap(card(x))).length;
      return mineT >= 2 ? [1, `desligaria também as suas ${mineT} armadilhas.`] : [4, 'no próximo turno, ative antes de atacar: as armadilhas dele param de funcionar.'];
    }
    if (/negate the (summon|activation)|negate the summon or activation/i.test(t)) return [5, 'nega a jogada grande dele (invocação forte ou Tempestade).'];
    if (/when (your opponent|a monster|an opponent'?s monster).{0,40}(normal|special|flip)?.{0,20}summon/i.test(t)) return [4, 'pega o próximo monstro que ele invocar.'];
    if (/declares an attack/i.test(t)) return opMons.length ? [4, 'pega o ataque dele no próximo turno.'] : [3, 'pega o primeiro ataque dele.'];
    const trib = t.match(/^tribute 1 (.+?) monster/i);
    if (trib) {
      const race = trib[1].replace(/-type/i, '');
      const have = me.monsters.some((m) => m && m.faceup && new RegExp(escRe(race), 'i').test(raceName(m.code)));
      return have ? [3, `pronta: você tem ${race} em campo pra pagar o custo.`] : [1, `precisa de um monstro ${race} seu em campo pra ativar.`];
    }
    if (/4 or more cards in (their|his) hand/i.test(t)) return (op.handSize || 0) >= 3 ? [3, 'usa no começo do turno dele, com a mão cheia.'] : [1, 'só funciona com 4+ cartas na mão dele.'];
    if (/draw/i.test(t)) return [2, 'pode usar em resposta se ele tentar destruir.'];
    return [2, 'deixe armada antes de passar.'];
  }

  // travas no campo (Mensageiro da Paz, Espadas, Gravidade, Jinzo, Macro Cosmo…), lidas do texto das cartas viradas pra cima
  function lockKind(code) {
    const t = normText(card(code).textEn || '');
    const k = {};
    let m;
    if ((m = t.match(/monsters? with (\d+) or more ATK cannot (declare an )?attack/i))) k.atkCap = +m[1];
    if (/equipped monster cannot (declare an )?attack/i.test(t)) k.equipNoAtk = true;
    if ((m = t.match(/level (\d+) or (higher|more) monsters? cannot (declare an )?attack/i))) k.lvCap = +m[1];
    if (/your opponent'?s? monsters? cannot (declare an )?attack|your opponent cannot (declare an )?attack|neither player can (declare an )?attack/i.test(t)) k.noAttack = true;
    if (/trap cards?,? and their effects on the field,? cannot be activated|trap cards cannot be activated|negate all (?:other )?trap (?:card )?effects on the field/i.test(t)) k.trapLock = true;
    if (/(sent to the (gy|graveyard)).{0,40}banish(ed)? (it )?instead|banish it instead/i.test(t)) k.gyBanish = true;
    if (/gains? \d+ ATK for each|equip/i.test(t) && /^.{0,20}(equip|the equipped)/i.test(t)) k.boost = true;
    if (/inflict \d+ damage|inflict damage to your opponent equal to \d/i.test(t) && /once per turn|each|standby/i.test(t)) k.burn = true;
    return k;
  }
  const isRealLock = (k) => !!(k && (k.noAttack || k.atkCap != null || k.lvCap != null || k.trapLock || k.gyBanish || k.equipNoAtk));
  let locksMemo = null;
  function locks(st) {
    const sig = st.players.map((P) => [...P.monsters, ...P.spells].map((x) => (x && x.faceup && x.known ? `${x.code}:${x.atk || 0}:${x.level || 0}` : '-')).join(',')).join('|') + '#' + JSON.stringify(S.equips || []) + '#' + S.me;
    if (locksMemo && locksMemo.sig === sig) return locksMemo.r;
    const r0 = locksRaw(st);
    locksMemo = { sig, r: r0 };
    return r0;
  }
  function locksRaw(st) {
    const r = { atkCap: null, lvCap: null, noAttack: false, trapLock: false, gyBanish: false, equipNoAtk: 0, blockAll: false, src: [], oppTargets: [] };
    for (const pl of [S.me, opp()]) {
      const P = st.players[pl];
      const face = [...P.spells.filter((x) => x && x.faceup && x.known).map((x) => ({ code: x.code, z: 's' })),
        ...P.monsters.filter((x) => x && x.faceup && x.known).map((x) => ({ code: x.code, z: 'm' }))];
      for (const f of face) {
        const k = lockKind(f.code);
        if (!Object.keys(k).length) continue;
        if (k.atkCap != null) r.atkCap = Math.min(r.atkCap ?? 1e9, k.atkCap);
        if (k.lvCap != null) r.lvCap = Math.min(r.lvCap ?? 99, k.lvCap);
        if (k.noAttack && pl === opp()) r.noAttack = true;
        if (k.trapLock) { r.trapLock = true; r.trapSrc = r.trapSrc || f.code; }
        if (k.gyBanish) r.gyBanish = true;
        if (k.equipNoAtk && pl === opp() && f.z === 's') r.equipNoAtk++;
        const restricts = isRealLock(k);
        if (pl === opp() && restricts) { r.src.push(f.code); r.oppTargets.push({ ...f, k }); }
      }
    }
    const myFace = st.players[S.me].monsters.filter((m) => m && m.faceup);
    r.blockedSeq = new Set();
    for (const e of S.equips || []) {
      const holder = st.players[e.eq.controller];
      const z = holder && holder.spells[e.eq.sequence];
      if (!z || !z.faceup || !z.known || !lockKind(z.code).equipNoAtk) continue;
      if (e.tg.controller === S.me) r.blockedSeq.add(e.tg.sequence);
    }
    if (r.equipNoAtk && myFace.length && myFace.length <= r.equipNoAtk && !r.blockedSeq.size) r.blockAll = true;
    return r;
  }
  const canAttackUnder = (L, m) => !L.noAttack && !(L.blockAll && m.seq != null) && !(L.blockedSeq && m.seq != null && L.blockedSeq.has(m.seq)) && (L.atkCap == null || (m.atk || 0) < L.atkCap) && (L.lvCap == null || (m.level || card(m.code).level || 0) < L.lvCap);

  const reviveNames0 = (st) => { const m = st.players[S.me]; return new Set([...(m.deck || []), ...(m.hand || []).map((h) => h.code), ...m.grave].map((c) => reviveTarget(card(c))).filter(Boolean)); };
  // carta que, ao ir pro cemitério, revive outra pelo nome (Jinzo Regressado → Jinzo)
  const reviveTarget = (c) => ((c.textEn || '').match(/when this card is sent to the (?:gy|graveyard).{0,60}special summon 1 "([^"]+)" from your (?:gy|graveyard)/i) || [])[1] || null;
  // perde o momento se for mandada como custo ("When ... : You can")
  const escRe = (x) => String(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const missesAsCost = (c) => /(?:^|\.\s*)when this card is sent to the (gy|graveyard)[^.]*:\s*you can/i.test(c.textEn || '');
  // "Normal Summon: mande 1 monstro X do deck pro cemitério" (Cavaleiro do Armagedom)
  const dumpAttr = (c) => ((c.textEn || '').match(/when this card is (?:normal )?summoned[^.]{0,30}send 1 (\w+) monster from your deck to the (?:gy|graveyard)/i) || [])[1] || null;
  const ATTR = { 1: 'EARTH', 2: 'WATER', 4: 'FIRE', 8: 'WIND', 16: 'LIGHT', 32: 'DARK', 64: 'DIVINE' };
  const attrName = (code) => ATTR[Number((S.byCode.get(Number(code)) || {}).attribute)] || '';

  // força geral de uma carta na situação (buscar do deck = maior; descartar = menor)
  function cardPower(c, st) {
    const t = c.textEn || '';
    const me = st.players[S.me], op = st.players[opp()];
    const opCards = op.monsters.filter(Boolean).length + op.spells.filter(Boolean).length;
    const ei = equipInfo(c.code);
    if (ei) { // equipamento: vale o ATK que daria agora, contando ele e pelo menos 1 monstro
      const cnt = { spells: [...me.spells.filter(Boolean), 1], monsters: me.monsters.some((m) => m && m.faceup) ? me.monsters : [{ faceup: true }] };
      return 1300 + equipPlus(ei, cnt) - (ei.banishes ? 200 : 0);
    }
    if (isMonster(c)) {
      let v = (c.atk < 0 ? 1800 : c.atk || 0) + (isRealLock(lockKind(c.code)) ? 800 : 0);
      if (c.level >= 7 && !/without tributing|special summon this card/i.test(t)) v -= 900; // difícil de pôr em campo
      if (/special summon this card .{0,40}(from your hand|from your graveyard)/i.test(t)) v += 300;
      return v;
    }
    if (/destroy all (cards|monsters|spell|face-up)/i.test(t)) return opCards >= 2 ? 3200 : 1500;
    if (/take control|gain control/i.test(t)) return op.monsters.some(Boolean) ? 2900 : 1400;
    if (/draw \d|draw (a|one|two) cards?/i.test(t)) return 2000;
    if (/double the original ATK|atk becomes double|doubled/i.test(t)) return 2500;
    if (/negate the (summon|activation)/i.test(t)) return 2400;
    if (/destroy|banish|return .{0,30}hand/i.test(t)) return 2200;
    return 1500;
  }
  // monta o descarte mais barato da mão que soma pelo menos `need` de nível (ou só `count` cartas)
  // "descarte monstros [Máquina] que somem nível N" (Machina Fortress), no texto novo e no antigo
  function levelDiscard(c) {
    const m = normText(c.textEn || '').match(/discard(?:ing)? (?:([\w-]+?)(?:-type)? )?monster(?:\(s\)|s)? (?:with a |whose )?total levels? (?:of |equals? )?(\d+) or more/i);
    return m ? { need: +m[2], race: m[1] ? m[1].toLowerCase() : '' } : { need: 0, race: '' };
  }
  const raceFilter = (race) => (race ? (x) => raceName(x.c.code).toLowerCase() === race : null);
  function cheapDiscard(st, need, count, exclude, allowSeq, filter) {
    const hand = (st.players[S.me].hand || []).map((h, i) => ({ i, c: card(h.code), lv: h.level || card(h.code).level || 0 })).filter((x) => !(Array.isArray(exclude) ? exclude.includes(x.c.code) : x.c.code === exclude) && (!allowSeq || allowSeq.includes(x.i)) && (!filter || filter(x)));
    const me0 = st.players[S.me];
    const reviveNames = new Set([...(me0.deck || []), ...(me0.hand || []).map((h) => h.code), ...me0.grave].map((c) => reviveTarget(card(c))).filter(Boolean));
    const keep = (x) => cardPower(x.c, st) - (graveEffect(x.c) && !missesAsCost(x.c) ? 1200 : 0) + (missesAsCost(x.c) ? 900 : 0)
      - (reviveNames.has(x.c.nameEn) ? 1500 : 0) - (hand.filter((y) => y.c.code === x.c.code).length > 1 ? 400 : 0);
    let best = null;
    hand.forEach((x) => { x.k = keep(x); });
    const n = hand.length;
    if (n > 12 || (!need && count)) { // sem soma de nível (ou mão enorme): pega os que menos fazem falta
      const pool = hand.filter((x) => !need || isMonster(x.c)).sort((a, b) => a.k - b.k);
      const set = [];
      for (const x of pool) { if (count ? set.length >= count : need && set.reduce((a, y) => a + y.lv, 0) >= need) break; set.push(x); }
      if ((count && set.length !== count) || (need && set.reduce((a, y) => a + y.lv, 0) < need)) return null;
      return { set, cost: set.reduce((a, x) => a + x.k, 0) };
    }
    for (let mask = 1; mask < 1 << n; mask++) {
      const set = hand.filter((_, i) => mask & (1 << i));
      if (need && (set.some((x) => !isMonster(x.c)) || set.reduce((a, x) => a + x.lv, 0) < need)) continue;
      if (count && set.length !== count) continue;
      const cost = set.reduce((a, x) => a + x.k, 0);
      if (!best || cost < best.cost) best = { set, cost };
    }
    return best;
  }
  // Fusão Futura (manda materiais do deck) + fusão que fica mais forte com mais materiais (Superdragão)
  function futureFusionAdvice(c, st) {
    if (!/fusion materials? .{0,60}from your deck to the (gy|graveyard)|send the fusion materials? .{0,40}from your deck/i.test(c.textEn || '')) return null;
    const me = st.players[S.me];
    const deck = me.deck || [];
    let best = null;
    for (const e of new Set(me.extra || [])) {
      const fc = card(e);
      const t = fc.textEn || '';
      const m = t.match(/^"([^"]+)" \+ 1\+ (\w+)(?:-type)? monsters?/i);
      if (!m || /must (first )?be special summoned .{0,60}by sending/i.test(t)) continue;
      const base = m[1];
      const race = m[2];
      const hasBase = deck.some((d) => card(d).nameEn === base);
      const extra = deck.filter((d) => isMonster(card(d)) && card(d).nameEn !== base && new RegExp(escRe(race), 'i').test(raceName(d))).length;
      if (!hasBase || !extra) continue;
      const per = +((t.match(/(\d+) x the number of|(\d+) × the number|ATK becomes (\d+)/i) || []).slice(1).find(Boolean) || 0);
      const nMat = extra + 1;
      const atk = per ? per * nMat : fc.atk;
      if (!best || atk > best.atk) best = { fc, nMat, atk, multi: /number of attacks|attack .{0,30}(that many|a number of times)/i.test(t), wipe: /send all other cards you control/i.test(t) };
    }
    if (!best) return ['Não achei fusão boa pra revelar com o deck atual.', -1];
    const lockInHand = (me.hand || []).map((h) => card(h.code)).find((c2) => lockKind(c2.code).trapLock);
    const lockOnField = me.monsters.some((m) => m && m.faceup && lockKind(m.code).trapLock);
    const oppSet = st.players[opp()].spells.filter((x) => x && !x.faceup).length;
    const jFirst = lockInHand && !lockOnField && oppSet ? ` <b>Antes</b>, ponha o ${esc(lockInHand.name)} em campo: com ele, armadilha dele (Solene, Ícaro) não para a Fusão Futura; só o Tufão para.` : '';
    return [`${jFirst}Revele <b>${esc(best.fc.name)}</b>: manda ${best.nMat} materiais do deck pro cemitério e ele chega na <b>2ª Standby</b> com ${best.atk} de ATK${best.multi ? ` e pode atacar até ${best.nMat} monstros` : ''}.${best.wipe ? ' Quando ele entra, manda todas as suas outras cartas pro cemitério: deixe o campo vazio antes.' : ''} Também enche o cemitério de Máquinas.`, 2.4];
  }

  // fusão de contato (manda os materiais do campo): só vale se ganha ATK ou leva monstro dele
  function contactFusionAdvice(c, st) {
    const t = c.textEn || '';
    const m = t.match(/^"([^"]+)" \+ 1\+ (\w+)(?:-type)? monsters?/i);
    if (!m) return step('info', c.code, `<b>${esc(c.name)}</b>: dá pra invocar, mas confira se compensa os monstros que ela gasta.`);
    const [, base, race] = m;
    const per = +((t.match(/(\d+) x the number|(\d+) × the number/i) || []).slice(1).find(Boolean) || 0);
    const either = /either field|your opponent controls|on your opponent'?s field/i.test(t);
    const me = st.players[S.me], op = st.players[opp()];
    const fit = (x) => x && x.faceup && x.known !== false && (card(x.code).nameEn === base || new RegExp(escRe(race), 'i').test(raceName(x.code)));
    const mine = me.monsters.filter(fit);
    const theirs = either ? op.monsters.filter(fit) : [];
    if (!mine.length && !theirs.length) return null;
    const n = mine.length + theirs.length;
    const atk = per ? per * n : c.atk;
    const Lk = locks(st);
    const stuck = mine.filter((x) => !canAttackUnder(Lk, x));
    const lost = mine.filter((x) => x.atkPos && canAttackUnder(Lk, x)).reduce((a, x) => a + (x.atk || 0), 0);
    const names = [...mine, ...theirs].map((x) => esc(card(x.code).name)).join(' + ');
    if (theirs.length) return step('especial', c.code, `<b>${esc(c.name)}</b>: leva ${theirs.map((x) => `<b>${esc(card(x.code).name)}</b>`).join(', ')} <b>do campo dele</b> como material (${names}) e entra com ${atk} de ATK.`, { proj: { atk, removeMine: mine.map((x) => x.seq), removeOpp: theirs.map((x) => x.seq) } });
    if (atk > lost || (stuck.length && atk >= lost - 500)) return step('especial', c.code, `<b>${esc(c.name)}</b>: usando ${names}, entra com ${atk} de ATK (seus materiais que podiam atacar somavam ${lost}).${stuck.length ? ` ${stuck.map((x) => esc(card(x.code).name)).join(', ')} não podia atacar: vira material útil e o equipamento dele vai junto pro cemitério.` : ''}`, { proj: { atk, removeMine: mine.map((x) => x.seq), removeOpp: theirs.map((x) => x.seq) } });
    return step('info', c.code, `<b>${esc(c.name)}</b>: <b>não vale agora</b>. Usaria ${names} (${lost} de ATK somado) pra ficar com um monstro de ${atk}. Guarde pra quando ele tiver Máquina em campo pra você levar.`);
  }

  // quanto um monstro meu "vale" no campo (pra tributo, material e ordem de ataque)
  const monValue = (m) => (m.atk || 0) + (/when this card destroys .* by battle/i.test(card(m.code).textEn) ? 300 : 0) + (piercing(m.code) ? 150 : 0)
    - (/token/i.test(card(m.code).nameEn) ? 600 : 0) - (m.faceup === false ? 100 : 0) - (graveEffect(card(m.code)) ? 400 : 0);
  // não morre em batalha mas está em ataque: não sai do campo, só que cada ataque passa dano
  const sinkOf = (targets) => targets.filter((t) => t.known && t.faceup && t.atkPos && threatInfo(t.code).noBattle && !threatInfo(t.code).reflect && !threatInfo(t.code).noDmg).sort((a, b) => a.atk - b.atk)[0] || null;
  // simula a batalha: atacantes [{atk, code}] contra o campo público dele
  // est: supõe DEF 1800 nos virados dele (só pra decidir equipamento)
  function simBattle(attackers, op, est, stops, inTurn) {
    const slots = attackSlots(attackers.map((a) => ({ code: a.code, atk: a.atk, seq: a.seq, eqs: a.eqs })), inTurn); // só o que a conta usa: roda milhares de vezes
    if (!stops || !stops.length) return simSlots(slots, op, est);
    if (stops.some((s) => s.wipe)) return { dmg: 0, kills: 0 };
    // ele escolhe em qual ataque usar: vale o pior resultado pra mim. As demais paradas saem do mais forte
    const rest = dropStopped(slots, stops.slice(1)), s0 = stops[0], done = new Set();
    let worst = null;
    for (const a of rest) {
      const k = `${a.seq}:${a.atk}`;
      if (done.has(k)) continue;
      done.add(k);
      const r = simSlots(rest.filter((x) => (s0.all && a.seq != null ? x.seq !== a.seq : x !== a)), op, est);
      if (!worst || r.dmg < worst.dmg || (r.dmg === worst.dmg && r.kills < worst.kills)) worst = r;
    }
    return worst || { dmg: 0, kills: 0 };
  }
  function simSlots(slots, op, est) {
    const pool = slots.map((a) => ({ code: a.code, atk: a.atk, seq: a.seq, pierce: a.pierce, again: { left: a.again.left } })).sort((a, b) => a.atk - b.atk);
    const targets = op.monsters.filter(Boolean);
    let dmg = 0, kills = 0, cleared = true, sinkKilled = false;
    const sink = sinkOf(targets), anyAK = pool.some((a) => autoKillText(a.code));
    for (const t of targets.filter((t) => t.known).sort((a, b) => (b.atkPos ? b.atk : b.def) - (a.atkPos ? a.atk : a.def))) {
      const th = threatInfo(t.code);
      let akIdx = -1;
      if (anyAK) pool.forEach((a, j) => { if (autoKill(a.code, t) && (akIdx < 0 || a.atk < pool[akIdx].atk)) akIdx = j; });
      if (akIdx < 0 && (th.reflect || th.noBattle)) { cleared = false; continue; }
      const need = t.atkPos ? t.atk : t.def;
      const i = akIdx >= 0 ? akIdx : pickAttacker(pool, t, need);
      if (i < 0) { cleared = false; continue; }
      const a = pool.splice(i, 1)[0];
      const akType = autoKill(a.code, t);
      const ak = !!akType && (th.reflect || th.noBattle || !(a.atk > need));
      const bouncesSelf = ak && akType === 'bounce';
      if (bouncesSelf) {
        for (let k = pool.length - 1; k >= 0; k--) if (a.seq != null && pool[k].seq === a.seq) pool.splice(k, 1);
      }
      if (t === sink) sinkKilled = true;
      kills++;
      if (!bouncesSelf && !t.atkPos && a.again.left) { a.again.left = 0; pool.push({ ...a }); }
      if (!ak && !th.noDmg) { if (t.atkPos) dmg += a.atk - t.atk; else if (a.pierce) dmg += a.atk - t.def; }
    }
    const hidden = targets.filter((t) => !t.known).length;
    for (let h = 0; h < hidden; h++) {
      const i = est ? pickAttacker(pool, { atkPos: false, def: 1800 }, 1800) : -1;
      if (i >= 0) { const a = pool.splice(i, 1)[0]; kills++; if (a.again.left) { a.again.left = 0; pool.push({ ...a }); } continue; }
      cleared = false; if (pool.length) pool.shift();
    }
    if (cleared) dmg += pool.reduce((s, a) => s + a.atk, 0);
    else if (sink && !sinkKilled) dmg += pool.reduce((s, a) => s + Math.max(0, a.atk - sink.atk), 0);
    return { dmg, kills };
  }

  // "ganha ATK igual ao ATK total de todos os monstros X no campo, exceto ele" (Sirocco)
  // monstro que se equipa a outro monstro em campo somando ATK (ex.: Armory Arm)
  function equipMonInfo(c) {
    const t = c.textEn || '';
    if (!isMonster(c) || !/equip this card to (?:that target|1 [^.]{0,30}monster)/i.test(t)) return null;
    const m = t.match(/(?:that target|the equipped monster) gains (\d+) ATK/i);
    if (!m) return null;
    return { plus: +m[1], burn: /inflict damage to your opponent equal to the atk of the destroyed monster/i.test(t) };
  }

  // projeta o campo depois das sugestões do turno (função pura: não altera st)
  function projectState(st, steps) {
    if (!st || S.me == null) return st;
    const meI = S.me, opI = opp();
    const proj = {
      ...st,
      players: st.players.map((P) => (!P ? P : {
        ...P,
        monsters: (P.monsters || []).map((m) => (m ? { ...m } : null)),
        spells: (P.spells || []).map((x) => (x ? { ...x } : null)),
      })),
    };
    const meP = proj.players[meI], opP = proj.players[opI];
    for (const m of meP.monsters) if (m) { m.eqs = m.eqs ? m.eqs.slice() : equipsOn(st, m.seq); m.eqNow = plusOf(m, meP); }
    const addMon = (P, code, atk, def, lv) => {
      const c = card(code);
      const empty = P.monsters.findIndex((x) => !x);
      const idx = empty >= 0 ? empty : P.monsters.length;
      const m = { seq: idx, faceup: true, atkPos: true, known: true, code, atk: atk ?? c.atk ?? 0, def: def ?? c.def ?? 0, level: lv ?? c.level ?? 0 };
      if (empty >= 0) P.monsters[empty] = m; else P.monsters.push(m);
      return m;
    };
    const dropByCode = (arr, code) => {
      const idx = arr.findIndex((x) => x && x.code === code);
      if (idx >= 0) arr[idx] = null;
    };
    for (const s of steps || []) {
      // efeito de entrada que tira o monstro mais forte dele (Caius, Raiza…)
      if (s.proj && s.proj.rmOppBest) { const big = opP.monsters.filter((x) => x && x.known).sort((a, b) => (b.atk || 0) - (a.atk || 0))[0]; if (big) opP.monsters[opP.monsters.indexOf(big)] = null; }
      if (!s) continue;
      if (s.proj && s.proj.toAtk != null) { const m = meP.monsters.find((x) => x && x.seq === s.proj.toAtk); if (m) { m.faceup = true; m.atkPos = true; } continue; }
      if (s.kind === 'baixar' && s.code && !isMonster(card(s.code))) { const i = [0, 1, 2, 3, 4].find((k) => !meP.spells[k]); if (i != null) meP.spells[i] = { seq: i, faceup: false, known: true, code: s.code }; continue; }
      if (s.kind === 'defesa' && s.code) {
        const m = meP.monsters.find((x) => x && x.code === s.code && x.faceup && x.atkPos);
        if (m) m.atkPos = false;
        continue;
      }
      if (s.proj && s.proj.summons) {
        for (const sm of s.proj.summons) addMon(meP, sm.code, sm.atk, sm.def, sm.level);
        continue;
      }
      if (s.kind === 'invocar' && s.code) {
        for (const u of s.use || []) if (u.role === 'tributo' && u.zone === 'field') dropByCode(meP.monsters, u.code);
        const sm = s.proj && s.proj.summon;
        addMon(meP, sm ? sm.code : s.code, sm ? sm.atk : undefined, undefined, sm ? sm.level : undefined);
        continue;
      }
      if (s.kind === 'especial' && s.code) {
        const c = card(s.code);
        if (s.proj && s.proj.gift) {
          for (const sq of s.proj.gift) { const idx = opP.monsters.findIndex((x) => x && x.seq === sq); if (idx >= 0) opP.monsters[idx] = null; }
          const gm = addMon(opP, c.code, c.atk, c.def, c.level); gm.seq = opP.monsters.indexOf(gm);
          continue;
        }
        if (s.proj && s.proj.removeMine) {
          for (const sq of s.proj.removeMine) { const idx = meP.monsters.findIndex((x) => x && x.seq === sq); if (idx >= 0) meP.monsters[idx] = null; }
          for (const sq of s.proj.removeOpp || []) { const idx = opP.monsters.findIndex((x) => x && x.seq === sq); if (idx >= 0) opP.monsters[idx] = null; }
          addMon(meP, c.code, s.proj.atk ?? c.atk, c.def, c.level);
        } else if (Number(c.type) & TYPE.SYNCHRO) {
          const mats = (s.use || []).filter((u) => u.role === 'material' && u.zone === 'field');
          for (const u of mats) dropByCode(meP.monsters, u.code);
          addMon(meP, c.code, c.atk, c.def, c.level);
          // Sincro que bane/tira 1 monstro dele com o próprio efeito (Junk Archer): o mais forte some neste turno
          if (/target 1 monster your opponent controls; (?:banish|destroy) (?:it|that target)/i.test(normText(c.textEn || ''))) {
            const big = opP.monsters.filter((x) => x && x.known).sort((a, b) => (b.atk || 0) - (a.atk || 0))[0];
            if (big) opP.monsters[opP.monsters.indexOf(big)] = null;
          }
        } else {
          addMon(meP, c.code, c.atk, c.def, c.level);
        }
        continue;
      }
      if (s.kind === 'depois' && s.code) {
        const c = card(s.code);
        if (isMonster(c)) addMon(meP, c.code, c.atk, c.def, c.level);
        continue;
      }
      if (s.kind !== 'ativar' || !s.code) continue;
      const c = card(s.code);
      // tributo como custo de ativação (ex.: Icarus Attack)
      for (const u of s.use || []) if (u.role === 'tributo' && u.zone === 'field') dropByCode(meP.monsters, u.code);
      // especial da mão que também traz remoção (ex.: Dark Armed Dragon) entra em campo antes do efeito
      if ((s.use || []).some((u) => u.role === 'especial') && isMonster(c)) addMon(meP, c.code, c.atk, c.def, c.level);
      const t = c.textEn || '';
      // efeito tipo Sirocco: soma ATK da família em 1 monstro e trava os outros se solo
      const pi = pumpInfo(c);
      if (pi) {
        const arch = meP.monsters.filter((m) => m && m.faceup && inArche(m.code, pi.arche));
        if (arch.length >= 2) {
          const best = arch.filter((m) => m.atkPos).sort((a, b) => (b.atk || 0) - (a.atk || 0))[0] || arch[0];
          const extraAtk = arch.filter((m) => m !== best).reduce((sum, m) => sum + (m.atk || 0), 0);
          best.atk = (best.atk || 0) + extraAtk;
          if (pi.solo) for (const m of meP.monsters) if (m && m !== best) m.cantAttack = true;
        }
        continue;
      }
      // devolver ou destruir todas as magias/armadilhas
      if (/return all spell and trap cards on the field to the hand|destroy all spell (and|or) trap cards|destroy all spell\/trap/i.test(t)) {
        opP.spells = opP.spells.map(() => null);
        if (!/your opponent controls/i.test(t)) {
          if (wipesST(c) === 'return') proj.returned = [...(proj.returned || []), ...meP.spells.filter((x) => x && x.code).map((x) => x.code)];
          meP.spells = meP.spells.map(() => null);
          // equipamento saiu: o monstro perde o bônus (e some junto se for do tipo Big Bang Shot)
          meP.monsters = meP.monsters.map((m) => (m && (m.eqs || []).some((e) => (equipInfo(e) || {}).banishes) ? null : m));
          for (const m of meP.monsters) if (m) { m.atk = Math.max(0, (m.atk || 0) - (m.eqNow || 0)); m.eqs = []; m.eqNow = 0; }
        }
        continue;
      }
      // destruir 1 magia/armadilha
      if (/destroy 1 spell (or|and) trap|destroy 1 spell\/trap|spell\/trap (card )?on the field; destroy/i.test(t)) {
        const onlyFU = /face-up spell\/trap|face-up spell (?:or|and) trap/i.test(normText(t));
        const lockSt = locks(proj).oppTargets.find((x) => x.z === 's');
        const idx = lockSt ? opP.spells.findIndex((x) => x && x.code === lockSt.code) : opP.spells.findIndex((x) => x && (onlyFU ? x.faceup : !x.faceup));
        if (idx >= 0) opP.spells[idx] = null;
        continue;
      }
      // destruir todos os monstros dele
      if (/destroy all (face-up )?monsters (your opponent controls|on your opponent)/i.test(t)) {
        const onlyUp = /destroy all face-up monsters/i.test(t);
        opP.monsters = opP.monsters.map((m) => (m && (!onlyUp || m.faceup) ? null : m));
        continue;
      }
      // destruir todos os monstros no campo
      if (/destroy all monsters on the field/i.test(t)) {
        opP.monsters = opP.monsters.map(() => null);
        meP.monsters = meP.monsters.map(() => null);
        continue;
      }
      // banir todos os monstros de uma raça dele (System Down)
      const ra = t.match(/banish all ([\w-]+?)(?:-type)? monsters your opponent controls/i);
      if (ra) {
        const race = ra[1].toLowerCase();
        opP.monsters = opP.monsters.map((m) => (m && m.faceup && m.known && raceName(m.code).toLowerCase() === race ? null : m));
        continue;
      }
      // dobrar ATK por raça (Limiter Removal)
      const dbl = t.match(/double the atk of all ([\w-]+?)(?:-type)? monsters you (?:currently )?control/i);
      if (dbl) {
        const race = dbl[1].toLowerCase();
        for (const m of meP.monsters) if (m && m.faceup && raceName(m.code).toLowerCase() === race) m.atk = (m.atk || 0) * 2;
        continue;
      }
      // monstro que se equipa somando ATK (Armory Arm)
      const eq = equipMonInfo(c);
      if (eq) {
        const selfIdx = meP.monsters.findIndex((m) => m && m.code === c.code && m.faceup);
        if (selfIdx >= 0) meP.monsters[selfIdx] = null;
        const tgSeq = s.proj && s.proj.equipTarget;
        const tg = (tgSeq != null ? meP.monsters.find((m) => m && m.seq === tgSeq) : null)
          || meP.monsters.filter((m) => m && m.faceup && m.atkPos).sort((a, b) => (b.atk || 0) - (a.atk || 0))[0];
        if (tg) tg.atk = (tg.atk || 0) + eq.plus;
        continue;
      }
      // reduzir ATK pela metade (Gale)
      if (/become half|halve/i.test(t)) {
        const myA = meP.monsters.filter((m) => m && m.faceup && m.atkPos).map((m) => m.atk || 0);
        const opps = opP.monsters.filter((m) => m && m.known && m.faceup && !threatInfo(m.code).reflect && !threatInfo(m.code).noBattle).sort((a, b) => b.atk - a.atk);
        const tg = opps.find((o) => !myA.some((a) => a > o.atk) && myA.some((a) => a > Math.floor(o.atk / 2))) || opps[0];
        if (tg) { tg.atk = Math.floor((tg.atk || 0) / 2); tg.def = Math.floor((tg.def || 0) / 2); }
        continue;
      }
      // remoção direcionada ou sem escolha (Smashing Ground, Dark End, Brionac, Nobres, Chaos Sorcerer, Brain Control…)
      const ri = removalInfo(c);
      if (ri) {
        if (ri.selfCost) {
          const selfM = meP.monsters.find((m) => m && m.code === c.code && m.faceup);
          if (selfM) { selfM.atk = Math.max(0, (selfM.atk || 0) - Number(ri.selfCost)); selfM.def = Math.max(0, (selfM.def || 0) - Number(ri.selfCost)); }
        }
        if (/cannot attack the turn you activate this effect/i.test(t)) {
          const selfM = meP.monsters.find((m) => m && m.code === c.code && m.faceup);
          if (selfM) selfM.cantAttack = true;
        }
        if (ri.fixed) {
          const k = ri.fixed.stat === 'def' ? 'def' : 'atk';
          const cand = opP.monsters.map((m, idx) => ({ m, idx })).filter((x) => x.m && x.m.known && x.m.faceup)
            .sort((a, b) => (ri.fixed.dir === 'highest' ? (b.m[k] || 0) - (a.m[k] || 0) : (a.m[k] || 0) - (b.m[k] || 0)))[0];
          if (cand && !threatInfo(cand.m.code).onDestroy) opP.monsters[cand.idx] = null;
          continue;
        }
        if (ri.onlyFD && !ri.onlyST) {
          const idx = opP.monsters.findIndex((m) => m && !m.faceup);
          if (idx >= 0) opP.monsters[idx] = null;
          continue;
        }
        if (ri.onlyST && ri.onlyFD) {
          const idx = opP.spells.findIndex((x) => x && !x.faceup);
          if (idx >= 0) opP.spells[idx] = null;
          continue;
        }
        if (!ri.onlyST) {
          const myBest = Math.max(0, ...meP.monsters.filter((m) => m && m.faceup).map((m) => m.atk || 0));
          const score = (x) => (isRealLock(lockKind(x.m.code)) ? 6000 : 0) + (x.th.reflect || x.th.noBattle ? 5000 : 0) + (x.m.atk > myBest ? 2000 : 0) + (x.m.atk || 0)
            - (x.th.onDestroy && ri.kind === 'destroy' ? 3000 : 0) + (x.th.onDestroy && ri.kind !== 'destroy' ? 1500 : 0);
          const targets = opP.monsters.map((m, idx) => ({ m, idx })).filter((x) => x.m && x.m.known && (!ri.onlyFU || x.m.faceup))
            .map((x) => ({ ...x, th: threatInfo(x.m.code) })).sort((a, b) => score(b) - score(a));
          const many = ri.n === 'n' ? Math.min(targets.length, (meP.hand || []).length || 1) : ri.n;
          for (const tg of targets.slice(0, many)) {
            if (ri.kind === 'control') addMon(meP, tg.m.code, tg.m.atk, tg.m.def, tg.m.level);
            // destruído que deixa outro no lugar (Yubel, Nova…): na prática o campo dele não fica livre
            if (ri.kind === 'destroy' && tg.th.onDestroy) continue;
            opP.monsters[tg.idx] = null;
          }
        }
      }
    }
    syncEquips(meP);
    return proj;
  }

  // escolhe UM plano coerente do turno testando combinações (máx. 64) de ativar/especial/invocar
  function isBoardAct(c) {
    if (!c) return false;
    const t = c.textEn || '';
    return !!(removalInfo(c) || equipMonInfo(c) || pumpInfo(c)
      || /return all spell and trap cards on the field to the hand|destroy all spell (and|or) trap cards|destroy all spell\/trap/i.test(t)
      || /destroy 1 spell (or|and) trap|destroy 1 spell\/trap|spell\/trap (card )?on the field; destroy/i.test(t)
      || /destroy all (face-up )?monsters|banish all [\w-]+(?:-type)? monsters your opponent controls/i.test(t)
      || /double the atk of all|become half|halve|(?:take|gain) control/i.test(t));
  }
  function chooseTurnPlan(st, out, chosen, fieldBeater) {
    const P = st && S.me != null ? st.players[S.me] : null;
    if (!P) return null;
    const isOpt = (s) => s && !s.setup && (s.kind === 'especial' || s.kind === 'invocar' || s.combo3b
      || (s.proj && s.proj.toAtk != null && s.silent) || s.searchEquip
      || (s.kind === 'ativar' && s.code && (isBoardAct(card(s.code)) || (s.use || []).some((u) => u.role === 'especial'))));
    // passo de combo já montado (setup) manda: a versão solta da mesma carta sai do planejador
    const setupCodes = new Set(out.filter((s) => s && s.setup && (s.kind === 'especial' || s.kind === 'invocar')).map((s) => s.code));
    const optIdx = [];
    out.forEach((s, i) => { if (isOpt(s) && !setupCodes.has(s.code)) optIdx.push(i); });
    const anyEquip = equipAvail(st, [], null).length > 0;
    if (!optIdx.length && !anyEquip) return null;
    // se houver mais de 6 ações candidatas, mantém as 6 principais no planejador (2^6 = 64)
    // as alternativas silenciosas (outra Normal Summon, virar pra ataque) entram à parte: quase todas se excluem
    const loud = optIdx.filter((i) => !out[i].silent).slice(0, 6);
    const quiet = optIdx.filter((i) => out[i].silent).slice(0, 7);
    const activeIdx = [...loud, ...quiet].sort((a, b) => a - b);
    const maxCombos = quiet.length ? 400 : 64;
    const optSet = new Set(activeIdx);

    // pool de cópias disponíveis (descontando passos fixos de ativação/descarte que sempre ficam, ex.: Allure)
    const total = { hand: null, field: new Map() };
    if (P.hand) { total.hand = new Map(); for (const h of P.hand) if (h && h.code) total.hand.set(h.code, (total.hand.get(h.code) || 0) + 1); }
    for (const x of [...P.monsters, ...P.spells]) if (x && x.code && x.known !== false) total.field.set(x.code, (total.field.get(x.code) || 0) + 1);
    const copies = (zone, code) => (zone === 'hand' ? (total.hand ? total.hand.get(code) || 0 : Infinity) : total.field.get(code) || 0);
    const baseTaken = { hand: new Map(), field: new Map() };
    for (let i = 0; i < out.length; i++) {
      if (optSet.has(i)) continue;
      const s = out[i];
      if (s.kind === 'ativar' || s.kind === 'defesa') {
        for (const u of s.use || []) baseTaken[u.zone].set(u.code, (baseTaken[u.zone].get(u.code) || 0) + 1);
      }
    }
    // com equipamento na mão, mudar pra defesa só vale se o plano não usar o monstro pra atacar
    const fixedBoard = out.filter((s, i) => !optSet.has(i) && ((s.kind === 'defesa' && !anyEquip) || (s.kind === 'virar' && s.proj && s.proj.toAtk != null) || (s.kind === 'ativar' && s.code) || (s.setup && (s.kind === 'especial' || s.kind === 'invocar'))));
    const fixedNS = fixedBoard.some((s) => s.kind === 'invocar' || s.isNS);
    const freeAfter = out.filter((s, i) => !optSet.has(i) && s.kind === 'depois' && s.code);

    // gasto = o que sai pro cemitério/banido (descarte, tributo, material, magia usada). Pôr monstro da mão
    // no campo NÃO é gasto; invocar quem busca/compra carta é ganho.
    const stepCost = (s) => {
      const c = card(s.code);
      // Sincro/Fusão que vira um monstro mais forte que os materiais não é "gasto": é troca pra cima
      if (c && (c.type & (TYPE.SYNCHRO | TYPE.FUSION)) && (s.use || []).filter((u) => u.role === 'material').every((u) => (card(u.code).atk || 0) < (c.atk || 0))) return 0;
      let cost = (s.use || []).filter((u) => ['descarte', 'tributo', 'banir', 'material', 'ativar'].includes(u.role) && !(card(u.code).type & TYPE.TOKEN) && !(u.role === 'descarte' && gyTrigger(card(u.code))) && !(u.role === 'tributo' && S.borrowed && P.monsters.some((m) => m && m.code === u.code && S.borrowed.has(m.seq)))).length
        + (s.proj && s.proj.removeMine ? s.proj.removeMine.length : 0);
      if (s.fromSZ) cost += 1; // armadilha/magia ativada do campo (ex.: Icarus Attack)
      if (s.kind === 'ativar' && c && removalInfo(c)?.cost === 'discard' && !(s.use || []).some((u) => u.role === 'descarte')) cost += 1;
      if (s.kind === 'ativar' && c && equipMonInfo(c)) cost += 1;
      if (s.kind === 'ativar' && c && removalInfo(c)?.selfCost) cost += 0.5;
      if ((s.kind === 'invocar' || s.kind === 'especial') && c && /add .{0,80}from your deck to your hand|draw \d|draw 1/i.test(c.textEn || '')) cost -= 1;
      return cost;
    };

    const combos = [];
    const cur = [];
    const taken = { hand: new Map(baseTaken.hand), field: new Map(baseTaken.field) };
    const dfs = (pos, nsUsed) => {
      if (combos.length >= maxCombos) return;
      if (pos === activeIdx.length) { combos.push(cur.slice()); return; }
      const idx = activeIdx[pos];
      const s = out[idx];
      const isNS = s.kind === 'invocar' || !!s.isNS;
      // tenta incluir s primeiro (se respeita 1 Normal Summon e reservedCodes)
      let fits = !isNS || nsUsed < 1;
      const want = new Map();
      if (fits) {
        for (const u of s.use || []) want.set(u.zone + ':' + u.code, (want.get(u.zone + ':' + u.code) || 0) + 1);
        for (const sq of (s.proj && s.proj.removeMine) || []) {
          const m = P.monsters.find((x) => x && x.seq === sq);
          if (m && m.code) want.set('field:' + m.code, (want.get('field:' + m.code) || 0) + 1);
        }
        for (const [k, n] of want) {
          const sep = k.indexOf(':');
          const zone = k.slice(0, sep), code = Number(k.slice(sep + 1));
          if (copies(zone, code) - (taken[zone].get(code) || 0) < n) { fits = false; break; }
        }
      }
      if (fits) {
        for (const [k, n] of want) {
          const sep = k.indexOf(':');
          const zone = k.slice(0, sep), code = Number(k.slice(sep + 1));
          taken[zone].set(code, (taken[zone].get(code) || 0) + n);
        }
        cur.push(idx);
        dfs(pos + 1, nsUsed + (isNS ? 1 : 0));
        cur.pop();
        for (const [k, n] of want) {
          const sep = k.indexOf(':');
          const zone = k.slice(0, sep), code = Number(k.slice(sep + 1));
          taken[zone].set(code, (taken[zone].get(code) || 0) - n);
        }
      }
      dfs(pos + 1, nsUsed);
    };
    dfs(0, 0);

    const riskyBackrow = !locks(st).trapLock && (st.players[opp()].spells || []).some(isSetST);
    const better = (a, b) => {
      if (!b) return true;
      if (a.lethal !== b.lethal) return a.lethal > b.lethal;
      if (a.lethal) {
        if (riskyBackrow && a.oppSet !== b.oppSet) return a.oppSet < b.oppSet; // limpar as baixadas antes do letal
        // com carta baixada dele, letal sem folga é arriscado: prefere mais dano antes de economizar
        if (riskyBackrow && a.dmg !== b.dmg) return a.dmg > b.dmg;
        if (a.spent !== b.spent) return a.spent < b.spent;
        if (a.myMons !== b.myMons) return a.myMons > b.myMons;
        return a.myAtk > b.myAtk;
      }
      if (a.dmg !== b.dmg) return a.dmg > b.dmg;
      if (a.soft !== b.soft) return a.soft > b.soft;
      if (a.oppLeft !== b.oppLeft) return a.oppLeft < b.oppLeft;
      if (a.spent !== b.spent) return a.spent < b.spent;
      if (a.myMons !== b.myMons) return a.myMons > b.myMons;
      return a.myAtk > b.myAtk;
    };

    let best = null;
    const bestWith = new Map();
    const eqCache = new Map();
    const atkSig = [...S.attackCount.entries()].sort().map(([k, v]) => `${k}=${v}`).join(',') + '#' + JSON.stringify(S.equips || []) + '#' + S.turn + ':' + S.me;
    const equipSig = (pr, av, rk) => {
      const MP = pr.players[S.me], OP = pr.players[opp()];
      const mm = MP.monsters.map((m) => (m ? `${m.seq}:${m.code}:${m.atk || 0}:${m.def || 0}:${m.level || 0}:${m.faceup ? 1 : 0}:${m.atkPos ? 1 : 0}:${m.cantAttack ? 1 : 0}:${(m.eqs || []).join('.')}:${m.eqNow || 0}` : '')).join(',');
      const ms = MP.spells.map((s) => (s ? `${s.seq ?? ''}:${s.code || 0}:${s.faceup ? 1 : 0}:${s.known ? 1 : 0}` : '')).join(',');
      const om = OP.monsters.map((m) => (m ? `${m.seq}:${m.code || 0}:${m.atk || 0}:${m.def || 0}:${m.level || 0}:${m.faceup ? 1 : 0}:${m.atkPos ? 1 : 0}:${m.known ? 1 : 0}` : '')).join(',');
      const os = OP.spells.map((s) => (s ? `${s.seq ?? ''}:${s.code || 0}:${s.faceup ? 1 : 0}:${s.known ? 1 : 0}:${s.mem ?? ''}` : '')).join(',');
      const avs = av.slice(0, 5).map((e) => `${e.code}:${e.from}:${e.search ? 1 : 0}`).join(',');
      return `${mm}|${ms}|${om}|${os}|${OP.lp}|${rk ? 1 : 0}|${avs}|${atkSig}`;
    };
    for (const idxs of combos) {
      const comboSteps = idxs.map((i) => out[i]);
      if (fixedNS && comboSteps.some((s) => s.kind === 'invocar' || s.isNS)) continue;
      const hasNS = fixedNS || comboSteps.some((s) => s.kind === 'invocar' || s.isNS);
      const quietNS = comboSteps.some((s) => s.silent && (s.kind === 'invocar' || s.isNS)) || comboSteps.some((s) => s.searchEquip);
      const steps = [...fixedBoard, ...comboSteps, ...(hasNS && !quietNS ? freeAfter : [])];
      let proj = projectState(st, steps);
      if (anyEquip || comboSteps.some((s) => s.searchEquip)) {
        const sets = out.filter((s, i) => !optSet.has(i) && s.kind === 'baixar' && s.code && !isMonster(card(s.code))).slice(0, freeST(proj.players[S.me]));
        if (sets.length && !comboSteps.some((s) => wipesST(card(s.code)))) proj = Object.assign(projectState(proj, sets), { returned: proj.returned });
      }
      const oppSet = proj.players[opp()].spells.filter(isSetST).length;
      const avail = anyEquip || proj.returned || comboSteps.some((s) => s.searchEquip) ? equipAvail(st, steps, proj) : [];
      let eqp = null;
      if (avail.length) {
        const rk = riskyBackrow && equipRisk(proj.players[opp()]);
        const sig = equipSig(proj, avail, rk);
        if (eqCache.has(sig)) eqp = eqCache.get(sig);
        else { eqp = bestEquipPlay(proj, avail, rk); eqCache.set(sig, eqp); }
      }
      if (eqp) proj = withEquips(proj, eqp.list, eqp.seq);
      // monstro fraco que só presta equipado não entra pelado em campo; buscar equipamento só se for usar
      if (comboSteps.some((s) => s.frail && !(eqp && eqp.mcode === s.frail))) continue;
      if (comboSteps.some((s) => s.searchEquip) && !(eqp && eqp.list.some((e) => e.search))) continue;
      const L2 = locks(proj);
      const projMons = proj.players[S.me].monsters.filter(Boolean);
      const atk = projMons.filter((m) => m.atkPos && m.faceup && !m.cantAttack && canAttackUnder(L2, m))
        .map((m) => ({ code: m.code, sequence: m.seq, c: card(m.code), atk: m.atk }));
      const oppProjBest = proj.players[opp()].monsters.filter((m) => m && m.known && m.faceup).sort((a, b) => (b.atk || 0) - (a.atk || 0))[0];
      const boostedOnly = chosen && chosen.boost && !eqp && !fieldBeater && oppProjBest && comboSteps.some((s) => s.kind === 'invocar' && s.code === chosen.c.code);
      const rawPlan = boostedOnly ? null : planBattle(proj, atk);
      const plan = boostedOnly ? [step('atacar', 0, `Ataque <b>${esc(card(oppProjBest.code).name)}</b> com o monstro turbinado.`)] : rawPlan.filter((x) => x.kind !== 'aviso' || x.mem || /Não ataque/.test(x.html));
      const stStats = boostedOnly ? { lethal: 0, dmg: Math.max(0, (chosen.atk || 0) - (oppProjBest.atk || 0)), killed: 1 } : (rawPlan.stats || { lethal: 0, dmg: 0, killed: 0 });
      const oppMonsNow = proj.players[opp()].monsters.filter(Boolean).length;
      const oppSpellsNow = proj.players[opp()].spells.filter(Boolean).length;
      const oppLeft = Math.max(0, oppMonsNow - stStats.killed) + oppSpellsNow;
      if (!stStats.lethal && comboSteps.some((s) => s.lethalOnly)) continue;
      // Normal Summon alternativa só entra se render algo na batalha; senão é melhor baixar
      if (!stStats.dmg && !stStats.killed && !stStats.soft && comboSteps.some((s) => s.silent && (s.kind === 'invocar' || (s.proj && s.proj.toAtk != null)))) continue;
      const spent = comboSteps.reduce((sum, s) => sum + stepCost(s), 0) + (eqp ? eqp.list.length : 0);
      const bounced = stStats.bounced || new Set();
      const keptMons = projMons.filter((m) => !bounced.has(m.seq));
      const myMons = keptMons.filter((m) => !(card(m.code).type & TYPE.TOKEN)).length; // ficha e monstro que voltou pra mão não contam em campo
      const myAtk = keptMons.reduce((sum, m) => sum + (m.atk || 0), 0);
      const ev = { idxs, set: new Set(idxs), lethal: stStats.lethal, dmg: stStats.dmg, soft: stStats.soft || 0, oppLeft, spent, myMons, myAtk, plan, proj, hasNS, oppSet, eqp, avail, quietNS };
      if (better(ev, best)) best = ev;
      for (const i of idxs) if (better(ev, bestWith.get(i))) bestWith.set(i, ev);
    }
    if (!best) return null;

    // códigos já usados no combo vencedor (evita 'info' redundante pra peça que já entrou no combo3b)
    const combo3bUsed = new Set();
    for (const i of best.idxs) if (out[i].combo3b) for (const u of out[i].use || []) combo3bUsed.add(u.code);

    const whyOut = (idx) => {
      const s = out[idx];
      const nm = esc(card(s.code).name);
      const bw = bestWith.get(idx);
      if (s.searchEquip && !bw) return `<b>${nm}</b>: segure. Um equipamento a mais não resolve a batalha deste turno, e usar ela gasta sua Normal Summon.`;
      if (!bw) return `<b>${nm}</b>: ficou fora do plano deste turno (usa carta ou Normal Summon já ocupada no plano escolhido).`;
      if (best.lethal && !bw.lethal) return `<b>${nm}</b>: ficou fora do plano deste turno (sem ela fecha letal; com ela não).`;
      if (best.lethal && bw.lethal) return `<b>${nm}</b>: ficou fora do plano deste turno (já fecha letal sem gastar ela).`;
      if (bw.dmg < best.dmg) return `<b>${nm}</b>: ficou fora do plano deste turno (dá menos dano: ${bw.dmg} contra ${best.dmg} sem ela).`;
      if (bw.oppLeft > best.oppLeft) return `<b>${nm}</b>: ficou fora do plano deste turno (deixa mais cartas dele em campo).`;
      if (bw.spent > best.spent) return `<b>${nm}</b>: ficou fora do plano deste turno (dá o mesmo resultado gastando mais cartas; guarde).`;
      return `<b>${nm}</b>: ficou fora do plano deste turno (o plano escolhido deixa campo melhor).`;
    };

    const next = [];
    for (let i = 0; i < out.length; i++) {
      const s = out[i];
      if (!optSet.has(i)) {
        if (s.kind === 'depois' && s.code && (!best.hasNS || best.quietNS)) continue;
        if (s.silent) continue;
        // o plano já usa a Normal Summon: não manda baixar monstro junto
        if (s.kind === 'baixar' && s.isNS && best.hasNS && !fixedNS) continue;
        // o plano ataca com ele: não manda pra defesa
        if (s.kind === 'defesa' && anyEquip && best.plan.some((x) => (x.kind === 'atacar' && x.code === s.code) || (x.who || []).includes(s.code))) continue;
        if (s.kind === 'info' && out.some((x, k) => best.set.has(k) && x.lethalOnly && x.code === s.code)) continue;
        // opção que não coube nos 6 testados: não mostra como jogada solta (contradiria o plano)
        if (optIdx.includes(i)) { if (!s.alt) next.push(step('info', s.code, `<b>${esc(card(s.code).name)}</b>: opção a mais; o plano acima já resolve o turno sem ela.`)); continue; }
        next.push(s);
        continue;
      }
      if (best.set.has(i)) {
        // se um Sincro alternativo ("Ou ...") foi escolhido, mostra como "Sincro:"
        const chosenStep = s.alt ? step(s.kind, s.code, s.html.replace(/^Ou /, 'Sincro: '), { ...s, alt: false }) : s;
        next.push(chosenStep);
      } else {
        if (combo3bUsed.has(s.code) || s.silent) continue;
        next.push(step('info', s.code, whyOut(i)));
      }
    }
    // limpar as baixadas dele vem antes de pôr monstro ou equipamento em campo
    const wi = next.findIndex((x) => x.kind === 'ativar' && x.code && wipesST(card(x.code)));
    if (wi > 0) next.unshift(next.splice(wi, 1)[0]);
    next.push(...equipSteps(st, best));
    const attacks = best.plan.some((x) => x.kind === 'atacar' || x.kind === 'letal');
    next.push(step('depois', 0, attacks ? 'Depois vá pra Batalha:' : NO_ATK));
    best.plan.slice(0, 5).forEach((x) => next.push(x));
    // não diz "ficou fora do plano" de uma carta que o próprio plano usa
    const usedCodes = new Set(next.filter((x) => x.kind !== 'info' && x.code).map((x) => x.code));
    return next.filter((x) => !(x.kind === 'info' && x.code && usedCodes.has(x.code) && /ficou fora do plano|opção a mais/.test(x.html || '')));
  }

  // passos de equipar: em quem, quanto fica e o que segurar
  function equipSteps(st, best) {
    const out = [], P = st.players[S.me];
    const used = best.eqp ? best.eqp.list : [];
    if (best.eqp) {
      const m = best.proj.players[S.me].monsters.find((x) => x && x.seq === best.eqp.seq);
      const nm = esc(card(best.eqp.mcode).name), ma = multiAtk(best.eqp.mcode);
      const n = ma.n + ma.perEquip * (m.eqs || []).length;
      const here = P.monsters.some((x) => x && x.faceup && x.seq === m.seq && x.code === m.code);
      const groups = [];
      for (const e of used) { const g = !e.search && groups.find((x) => x.e.code === e.code && !x.e.search); if (g) g.k++; else groups.push({ e, k: 1 }); }
      groups.forEach(({ e, k }, i) => {
        const ei = equipInfo(e.code), last = i === groups.length - 1;
        const now = here && !e.search && !best.quietNS && !best.hasNS && ((S.prompt || {}).activates || []).some((a) => a.code === e.code);
        out.push(step(now ? 'ativar' : 'depois', e.code, `<b>${esc(card(e.code).name)}</b>${e.search ? ' (a que você buscar)' : k > 1 ? ` (as ${k} cópias)` : ''}: equipe em <b>${nm}</b>${ma.perEquip ? ' (cada equipamento dá +1 ataque)' : ''}.${last ? ` Ele fica com <b>${m.atk}</b> de ATK${n > 1 ? ` e <b>${n} ataques</b>` : ''}.` : ''}${ei.banishes ? ' Cuidado: se ela sair do campo, o monstro é banido.' : ''}`, { use: e.from === 'hand' && !e.search && (P.hand || []).some((h) => h.code === e.code) ? Array.from({ length: k }, () => use(e.code, 'ativar', 'hand')) : [], fromSZ: e.from === 'szone', proj: { equipTarget: m.seq } }));
      });
    }
    const left = (best.avail || []).filter((e) => !used.includes(e) && !e.search);
    for (const code of new Set(left.map((e) => e.code))) {
      const inHand = (P.hand || []).some((h) => h.code === code);
      if (inHand) out.push(step('guardar', code, `<b>${esc(card(code).name)}</b>: segure. ${best.lethal ? 'O ataque já fecha o jogo sem ela.' : 'Ela não muda a batalha deste turno o bastante, e se destruírem o monstro você perde as duas.'}`));
    }
    return out;
  }
  function pumpInfo(c) {
    const m = (c.textEn || '').match(/gains? ATK equal to the total ATK of all "([^"]+)" monsters/i);
    return m ? { arche: m[1], solo: /other than the targeted monster cannot attack|monsters other than/i.test(c.textEn) } : null;
  }
  // extra = monstros que ainda vão entrar neste turno (Normal Summon sugerida, Bora…)
  function pumpAdvice(c, st, extra = []) {
    const info = pumpInfo(c);
    if (!info) return null;
    if (!bpLeft()) return ['Sem batalha neste turno: guarde pro próximo.', -1];
    const me = st.players[S.me], op = st.players[opp()];
    const field = [...me.monsters.filter((m) => m && m.faceup).map((m) => ({ code: m.code, atk: m.atk, atkPos: m.atkPos })), ...extra.map((x) => ({ ...x, atkPos: true }))];
    const arch = field.filter((m) => inArche(m.code, info.arche));
    if (arch.length < 2) return ['Precisa de mais monstros da família em campo pra valer a pena. Invoque antes.', -1];
    const base = simBattle(field.filter((m) => m.atkPos), op);
    let best = null;
    for (const t of arch) {
      const boosted = t.atk + arch.filter((x) => x !== t).reduce((s, x) => s + x.atk, 0);
      const r = simBattle([{ code: t.code, atk: boosted }], op);
      if (!best || r.dmg > best.r.dmg || (r.dmg === best.r.dmg && piercing(t.code))) best = { t, boosted, r };
    }
    const nm = esc(card(best.t.code).name);
    const later = extra.length ? ' Faça isso depois de invocar.' : '';
    const solo = info.solo ? ' Só ele ataca neste turno; os outros ficam parados.' : '';
    if (best.r.dmg >= op.lp) return [`Use em <b>${nm}</b>: vai pra <b>${best.boosted}</b> de ATK e dá <b>${best.r.dmg}</b> de dano. É letal.${solo}${later}`, 2.5, true, !!info.solo];
    if (best.r.dmg > base.dmg) return [`Use em <b>${nm}</b>: vai pra <b>${best.boosted}</b> de ATK e causa ${best.r.dmg} de dano, contra ${base.dmg} atacando todo mundo sem o efeito.${solo}${later}`, 2.5, false, !!info.solo];
    if (best.r.dmg === 0 && base.dmg === 0) return ['Ele tem monstro virado ou mais forte: não dá pra calcular. Normalmente não vale travar os outros atacantes.', -1];
    if (best.r.dmg === base.dmg) return [`Dá o mesmo dano (${base.dmg}) com ou sem o efeito. Sem ele você ataca com todos e ainda pode destruir mais monstros dele.`, -1];
    return [`Não compensa agora: com o efeito só <b>${nm}</b> ataca (${best.boosted}) e causa ${best.r.dmg}; sem ele seus monstros causam ${base.dmg}.`, -1];
  }

  // efeito tipo Kalut/Honest: ganha ATK fixo ou igual ao ATK do monstro dele na Etapa de Dano
  function damageStepPump(c, st) {
    const t = c.textEn || '';
    if (!/damage step/i.test(t)) return null;
    const m = t.match(/gains? (\d+) ATK/i);
    const eqOpp = /gains? ATK equal to the ATK of the opponent'?s monster/i.test(t);
    if (!m && !eqOpp) return null;
    const ev = S.lastEvent;
    if (!ev || ev.kind !== 'attack' || ev.turn !== S.turn || !inBattle(S.phase)) return null;
    const me = st.players[S.me], op = st.players[opp()];
    const myAtk = ev.player === S.me;
    const mine = myAtk ? me.monsters[ev.attacker.sequence] : (ev.target ? me.monsters[ev.target.sequence] : null);
    const theirs = myAtk ? (ev.target ? op.monsters[ev.target.sequence] : null) : op.monsters[ev.attacker.sequence];
    if (!mine || (myAtk && ev.attacker.code && mine.code !== ev.attacker.code)) return null;
    const attrM = t.match(/when (?:a|an|your) (LIGHT|DARK|EARTH|WATER|FIRE|WIND|DIVINE) monster/i);
    if (attrM && attrName(mine.code) !== attrM[1].toUpperCase()) return null;
    if (myAtk && !theirs) {
      if (eqOpp) return null;
      const plus = +m[1];
      return mine.atk + plus >= op.lp ? [`+${plus} deixa o ataque direto em ${mine.atk + plus}: <b>é letal</b>.`, 3] : [`Ataque direto: +${plus} dá ${plus} de dano a mais. Vale se você não precisa dela pra defender.`, 0];
    }
    if (!theirs || !theirs.known) return [`Não dá pra ver o monstro dele. Guarde se não tiver certeza.`, 0];
    const plus = eqOpp ? (theirs.atk || 0) : +m[1];
    const need = theirs.atkPos ? theirs.atk : theirs.def;
    const nm = esc(card(theirs.code).name);
    if (mine.atk > need) return [`Seu monstro (${mine.atk}) já ganha de ${nm} (${need}). Guarde.`, -1];
    if (mine.atk + plus > need) return [`Seu monstro tem ${mine.atk} e ${nm} tem ${need}: com +${plus} vai pra ${mine.atk + plus} e <b>vence</b>. Use.`, 3];
    return [`Nem com +${plus} (${mine.atk + plus}) passa ${nm} (${need}). Guarde.`, -1];
  }

  // escolhe os materiais de Sincro que custam menos
  function synchroPlan(st, scCode) {
    const sc = card(scCode);
    const lvl = Number((S.byCode.get(scCode) || {}).level) & 0xff;
    const txt = sc.textEn || '';
    const tArche = (txt.match(/^1 "([^"]+)" Tuner/i) || [])[1];
    const tNamed = (txt.match(/^"([^"]+)"\s*\+/) || [])[1]; // "Drill Synchron" + ...: esse regulador (ou um que substitua)
    const subsOk = (m) => { const sub = (normText(card(m.code).textEn || '').match(/substitute this card for any 1 "([^"]+)" tuner/i) || [])[1]; return card(m.code).nameEn === tNamed || (sub && tNamed && tNamed.includes(sub)); };
    const minNon = +(txt.match(/(\d+)(?:\+| or more) non-Tuner/i) || [0, 1])[1];
    const nArche = (txt.match(/non-Tuner "([^"]+)" monsters?/i) || [])[1];
    const me = st.players[S.me];
    const mons = me.monsters.filter((m) => m && m.faceup && !/this (?:face-up )?card (?:on the field )?cannot be used as (?:a )?synchro material/i.test(card(m.code).textEn))
      .map((m) => ({ ...m, lv: m.level || card(m.code).level }));
    const value = monValue;
    let best = null;
    for (const t of mons.filter((m) => isTuner(m.code) && (!tArche || inArche(m.code, tArche)) && (!tNamed || subsOk(m)))) {
      const non = mons.filter((m) => m !== t && !isTuner(m.code) && (!nArche || inArche(m.code, nArche)));
      const n = non.length;
      for (let mask = 1; mask < 1 << n; mask++) {
        const set = non.filter((_, i) => mask & (1 << i));
        if (set.length < minNon) continue;
        if (t.lv + set.reduce((s, m) => s + m.lv, 0) !== lvl) continue;
        const mats = [t, ...set];
        if (!mats.every((m) => synMatOk(m, sc, mats.filter((o) => o !== m)))) continue;
        const cost = mats.reduce((s, m) => s + value(m), 0);
        if (!best || cost < best.cost) best = { mats, cost, atkLost: mats.filter((m) => m.atkPos).reduce((s, m) => s + m.atk, 0) };
      }
    }
    return best;
  }

  function synchroScore(c, st, plan) {
    const me = st.players[S.me], op = st.players[opp()];
    const opMon = op.monsters.filter(Boolean), opCards = opMon.length + op.spells.filter(Boolean).length;
    const myCards = me.monsters.filter(Boolean).length - (plan ? plan.mats.length : 0) + 1 + me.spells.filter(Boolean).length;
    const t = c.textEn || '';
    let bonus = 0; const why = [];
    let m;
    if ((m = t.match(/up to (\d+) cards? your opponent controls/i)) && /return/i.test(t) && opCards) { const n = Math.min(+m[1], opCards); bonus += 450 * n; why.push(`devolve ${n} carta(s) dele pra mão`); }
    if (/destroy all (other )?cards on the field/i.test(t)) { if (opCards > myCards) { bonus += 350 * opCards; why.push(`limpa o campo (ele tem ${opCards} cartas)`); } else { bonus -= 3000; why.push('destruiria suas cartas também'); } }
    if (/negate the activation.*destroy|negate.*card effect that would destroy/i.test(t)) { bonus += 400; why.push('protege contra destruição'); }
    if ((m = t.match(/target up to (\d+) face-up monsters.*destroy/i))) { const n = Math.min(+m[1], opMon.filter((x) => x.faceup).length); if (n) { bonus += 400 * n; why.push(`destrói ${n} monstro(s) dele (mas aí não tem Batalha)`); } }
    const hard = opMon.filter((x) => x.known && (threatInfo(x.code).reflect || threatInfo(x.code).noBattle));
    if (hard.length && /return .{0,40}hand|banish/i.test(t) && /target|up to/i.test(t)) { bonus += 1500; why.push(`tira ${esc(card(hard[0].code).name)} sem batalha`); }
    if (/take control/i.test(t) && opMon.length) { bonus += 700; why.push('rouba monstro dele'); }
    if (/target 1 monster your opponent controls; banish it/i.test(t) && opMon.length) { const big = opMon.filter((x) => x.known).sort((a, b) => (b.atk || 0) - (a.atk || 0))[0]; bonus += big && (big.atk || 0) >= (card(c.code).atk || 0) ? 1200 : 500; why.push(big ? `tira ${esc(card(big.code).name)} do campo até o fim do turno` : 'tira um monstro dele do campo'); }
    if (/destroy all defense position monsters/i.test(t)) { const d = opMon.filter((x) => !x.atkPos).length; if (d) { bonus += 350 * d; why.push(`destrói ${d} monstro(s) em defesa`); } }
    if (/piercing/i.test(t) && opMon.some((x) => !x.atkPos)) { bonus += 200; why.push('dano perfurante'); }
    if (/cannot be destroyed by battle|you take no battle damage from battles involving/i.test(t)) { bonus += 250; why.push('aguenta batalha'); }
    const atk = card(c.code).atk;
    const oppBest = opMon.filter((x) => x.known && x.atkPos && !threatInfo(x.code).noBattle && !threatInfo(x.code).reflect).sort((a, b) => b.atk - a.atk)[0];
    if (oppBest && atk > oppBest.atk) why.push(`passa ${esc(card(oppBest.code).name)}`);
    const lost = plan ? plan.atkLost : 0;
    return { score: atk + bonus - lost * 0.4, why };
  }

  // busca, compra ou outro ganho ao ser Normal Summon: vale entrar virado pra cima mesmo sem batalha
  const entryGain = (c) => /when this card is (?:normal |flip |special )?(?:or (?:normal|flip|special) )?summoned|when you normal summon this card|if this card is (?:normal )?summoned/i.test(c.textEn || '');
  const freePartner = (x, hand) => hand.some((h) => { const f = freeSummonAfter(h.c); return f && h.code !== x.c.code && inArche(x.c.code, f.arche) && x.c.nameEn !== f.except; });
  function defSet(p, hand, spent, chosen) {
    return (p.monster_sets || []).map((s) => ({ c: card(s.code), h: hand[s.sequence] && hand[s.sequence].code === s.code ? hand[s.sequence] : null }))
      .filter((x) => isMonster(x.c) && x.c.level <= 4 && !isHandTrapOnly(x.c) && !handEffect(x.c) && !isAttackBanishDraw(x.c) && !spent.includes(x.c.code) && !(/tuner/i.test(x.c.textEn || '') && x.c.def < 1000))
      .map((x) => ({ ...x, def: (x.h && x.h.def) ?? x.c.def ?? 0, flip: (Number(x.c.type) & TYPE.FLIP) !== 0, floats: /when this card is destroyed by battle.{0,60}special summon|(?:sent|goes) from the field to the (?:gy|graveyard).{0,40}add 1/i.test(x.c.textEn || '') }))
      .filter((x) => x.flip || x.floats || x.def > (chosen.atk || 0) || (x.c.code === chosen.c.code && (chosen.atk || 0) < 1500))
      .sort((a, b) => ((b.flip ? 2500 : 0) + (b.floats ? 2000 : 0) + b.def) - ((a.flip ? 2500 : 0) + (a.floats ? 2000 : 0) + a.def))[0] || null;
  }
  // atira escolhas extras pro planejador: Normal Summon que ataca mais vezes ou traz outro da mão, voltar pra ataque, limpar antes do letal
  function quietOptions(st, p, out, sums, hand, chosen, acts) {
    if (!p.to_bp) return;
    const me = st.players[S.me], op = st.players[opp()];
    const eqs = hand.filter((h) => equipInfo(h.code)).length + (p.activates || []).filter((a) => a.location === LOC.SZONE && equipInfo(a.code)).length;
    const plain = sums.filter((x) => !x.trib.length && x.lv <= 4);
    const seen = new Set();
    const opts = [];
    for (const x of plain) {
      if (seen.has(x.c.code)) continue;
      seen.add(x.c.code);
      const f = nsFromHand(x.c), ma = multiAtk(x.c.code);
      if (f) {
        const rest = hand.map((h) => h.code); rest.splice(rest.indexOf(x.c.code), 1);
        for (const y of bestPartner(f, rest, st).filter((y) => !isHandTrapOnly(y)).slice(0, 3)) {
          const frail = (y.atk || 0) < 1000 ? y.code : 0;
          opts.push({ v: x.atk + strikeValue(y, st, true), s: step('invocar', x.c.code, `<b>${esc(x.c.name)}</b> (${x.atk}): invoque e use o efeito pra trazer <b>${esc(y.name)}</b> (${y.atk}) da mão. São 2 monstros por uma Normal Summon.`, { silent: true, frail, use: [use(x.c.code, 'invocar', 'hand'), use(y.code, 'especial', 'hand')], proj: { summons: [{ code: x.c.code, atk: x.atk }, { code: y.code, atk: y.atk || 0 }] } }) });
        }
      }
      if ((ma.special || eqs) && !(Number(x.c.type) & TYPE.FLIP) && !(chosen && chosen.c.code === x.c.code && !ma.special)) {
        opts.push({ v: strikeValue(x.c, st, true), s: step('invocar', x.c.code, `<b>${esc(x.c.name)}</b> (${x.atk})${ma.n > 1 ? `: ataca ${ma.n} vezes por turno` : ma.perEquip ? ': ganha 1 ataque a mais por equipamento nele' : ma.defAgain ? ': ao atacar monstro em defesa, causa o que passar da DEF e ataca de novo' : ''}.`, { silent: true, frail: (x.atk || 0) < 1000 ? x.c.code : 0, use: [use(x.c.code, 'invocar', 'hand')] }) });
      }
    }
    opts.sort((a, b) => b.v - a.v).slice(0, 5).forEach((o) => out.push(o.s));
    // monstro forte que ficou em defesa volta pra ataque
    for (const pc of p.pos_changes || []) {
      const m = me.monsters[pc.sequence];
      if (!m || !m.faceup || m.atkPos || m.code !== pc.code || threatInfo(m.code).noBattle && (m.atk || 0) < 1500) continue;
      if ((m.atk || 0) < 1400 && !(eqs && (m.atk || 0) > 0)) continue;
      out.push(step('virar', m.code, `Mude <b>${esc(card(m.code).name)}</b> (${m.atk}) pra <b>ataque</b>: neste turno ele ataca.`, { silent: true, frail: (m.atk || 0) < 1400 ? m.code : 0, use: [use(m.code, 'posicao', 'field')], proj: { toAtk: m.seq } }));
    }
    // Tempestade/Ciclone que não valeria por 1 carta só: vale se for pra garantir o letal
    const fd = op.spells.filter((x) => x && !x.faceup).length;
    if (fd && !locks(st).trapLock) for (const x of acts.filter((y) => y.adv[1] < 1 && isSpell(y.c) && wipesST(y.c))) {
      out.unshift(step('ativar', x.c.code, `<b>${esc(x.c.name)}</b>: use primeiro. Tira ${fd > 1 ? `as ${fd} cartas baixadas` : 'a carta baixada'} dele, e aí o ataque deste turno fecha o jogo.`, { silent: true, lethalOnly: true, use: (me.hand || []).some((h) => h.code === x.c.code) ? [use(x.c.code, 'ativar', 'hand')] : [], fromSZ: x.a.location === LOC.SZONE }));
    }
  }
  function adviceIdle(st, p) {
    const out = [];
    const me = st.players[S.me], op = st.players[opp()];
    const oppBest = op.monsters.filter((m) => m && m.known && m.atkPos).sort((a, b) => b.atk - a.atk)[0];
    const oppAny = op.monsters.some(Boolean);
    const myMons = me.monsters.filter(Boolean);
    const hand = (me.hand || []).map((h) => ({ ...h, c: card(h.code) }));
    const handOf = (h) => { const x = (me.hand || [])[h.sequence]; return x && x.code === h.code ? x : null; };
    // tributos: o que a Normal Summon custa de verdade
    const borrowed = (m) => !!(S.borrowed && m && S.borrowed.has(m.seq));
    const weakest = myMons.slice().sort((a, b) => (borrowed(b) - borrowed(a)) || monValue(a) - monValue(b));
    const noTribNow = (c) => /without tributing/i.test(c.textEn) && !myMons.length && oppAny;
    const sums = (p.summons || []).map((s) => ({ s, c: card(s.code), h: handOf(s) }))
      .filter((x) => !isHandTrapOnly(x.c))
      .map((x) => {
        const atk = x.h ? x.h.atk : x.c.atk, lv = x.h ? x.h.level : x.c.level;
        const need = lv >= 7 ? 2 : lv >= 5 ? 1 : 0;
        const trib = need && !noTribNow(x.c) ? weakest.slice(0, need) : [];
        const opCards = op.monsters.filter(Boolean).length + op.spells.filter(Boolean).length;
        const trigRm = trib.length && opCards && /if this card is tribute summoned:? (?:you can )?target 1 card/i.test(x.c.textEn || '');
        return { ...x, atk, lv, trib, trigRm, net: atk - trib.reduce((s, m) => s + (borrowed(m) ? 0 : m.atk || 0), 0) + (trigRm ? 1500 : 0) };
      });
    const L0 = locks(st);
    const beats = sums.filter((x) => (!oppBest || x.atk > oppBest.atk || x.trigRm) && (!x.trib.length || x.net >= 500) && (L0.noAttack || canAttackUnder(L0, { atk: x.atk, level: x.lv, code: x.c.code })))
      .sort((a, b) => (a.trib.length - b.trib.length) || (b.atk - a.atk));
    let chosen = beats[0] || null;
    // um monstro seu já em campo passa o dele: o que você invocar ataca também
    const handSp = (p.special_summons || []).filter((x) => x.location === LOC.HAND).map((x) => ({ code: x.code, atk: (handOf(x) || {}).atk ?? card(x.code).atk, faceup: true, atkPos: true }));
    const fieldBeater = oppBest && [...myMons.filter((m) => m.faceup && m.atkPos), ...handSp].filter((m) => m.atk > oppBest.atk).sort((a, b) => b.atk - a.atk)[0];
    if (!chosen && fieldBeater) {
      const x = sums.filter((y) => !y.trib.length).sort((a, b) => b.atk - a.atk)[0];
      if (x) chosen = { ...x, boost: `seu <b>${esc(card(fieldBeater.code).name)}</b> (${fieldBeater.atk}) já passa ele${p.to_bp ? '; este entra pra atacar também' : ''}` };
    }
    // nada passa no ATK puro: vê se passa com bônus (efeito tipo Sirocco no campo, Kalut na mão)
    if (!chosen && oppBest) {
      const need = oppBest.atk;
      const fieldPump = (p.activates || []).map((a) => card(a.code)).find(pumpInfo);
      const handBoost = hand.map((h) => h.c).map((c) => ({ c, m: (c.textEn || '').match(/gains? (\d+) ATK/i), a: (c.textEn.match(/your "([^"]+)" monster/i) || [])[1] }))
        .find((x) => x.m && /damage step/i.test(x.c.textEn) && handEffect(x.c));
      for (const x of sums.filter((y) => !y.trib.length).sort((a, b) => b.atk - a.atk)) {
        if (fieldPump) {
          const arche = pumpInfo(fieldPump).arche;
          const fam = [...myMons.filter((m) => m.faceup && inArche(m.code, arche)).map((m) => m.atk), ...(inArche(x.c.code, arche) ? [x.atk] : [])];
          if (fam.length >= 2 && Math.max(...fam) + fam.reduce((a, b) => a + b, 0) - Math.max(...fam) > need) { chosen = { ...x, boost: `depois use o efeito de <b>${esc(fieldPump.name)}</b> que ele passa` }; break; }
        }
        if (handBoost && (!handBoost.a || inArche(x.c.code, handBoost.a)) && x.atk + +handBoost.m[1] > need && x.c.code !== handBoost.c.code) {
          chosen = { ...x, boost: `ataque e use <b>${esc(handBoost.c.name)}</b> da mão na batalha (+${handBoost.m[1]} = ${x.atk + +handBoost.m[1]})` }; break;
        }
      }
    }
    const toSet = new Set((p.spell_sets || []).map((x) => x.code).filter((c) => isTrap(card(c)))).size;
    const hasSingleST = (p.activates || []).concat(p.spell_sets || []).some((x) => /spell\/trap (card )?on the field; destroy|destroy 1 spell/i.test(card(x.code).textEn));
    const attacking = !!p.to_bp && (myMons.some((m) => m.atkPos && m.faceup) || !!chosen);
    const actx = { chosenCode: chosen && chosen.c.code, toSet, hasSingleST, attacking, activates: p.activates };
    const rawActs = (p.activates || []).map((a) => ({ a, c: card(a.code), desc: a.description ?? a.desc ?? 0 })).filter((x) => !pumpInfo(x.c));
    const actCounts = new Map();
    const actLossIdx = new Map();
    for (const x of rawActs) {
      const idx = (actCounts.get(x.c.code) || 0) + 1;
      actCounts.set(x.c.code, idx);
      x.sameIdx = idx;
      const ef = effectFromDesc(x.c, x.desc);
      if (ef && ef.isLoss && !actLossIdx.has(x.c.code)) actLossIdx.set(x.c.code, idx);
    }
    const acts = rawActs.map((x) => {
        // banish por ativação (meta estruturada); actx.banishCode continua global como antes
        const before = actx.banishCode;
        actx.banishCode = undefined;
        actx.desc = x.desc;
        actx.sameIdx = x.sameIdx;
        actx.sameTotal = actCounts.get(x.c.code) || 1;
        actx.lossIdx = actLossIdx.get(x.c.code) || 0;
        const adv = adviceForActivation(x.c, st, actx);
        const banish = actx.banishCode;
        actx.banishCode = banish ?? before;
        const discard = actx.discardCode; actx.discardCode = undefined;
        const equipTarget = actx.equipTarget; actx.equipTarget = undefined;
        const tribute = actx.tributeCode; actx.tributeCode = undefined;
        return { ...x, adv, banish, discard, equipTarget, tribute };
      }).filter((x) => x.adv[1] > -2).sort((x, y) => y.adv[1] - x.adv[1]);
    const pumps = (p.activates || []).map((a) => card(a.code)).filter(pumpInfo);

    // 1) compra / remoção forte
    for (const x of acts.filter((x) => x.adv[1] >= 2)) out.push(step('ativar', x.c.code, `<b>${esc(x.c.name)}</b>: ${x.adv[0]}`, {
      use: [use(x.c.code, 'ativar', 'hand'), ...(x.banish ? [use(x.banish, 'banir', 'hand')] : []), ...(x.discard ? [use(x.discard, 'descarte', 'hand')] : []), ...(x.tribute ? [use(x.tribute, 'tributo', 'field')] : [])].filter((u) => u.role !== 'ativar' || (me.hand || []).some((h) => h.code === u.code)),
      fromSZ: x.a.location === LOC.SZONE,
      desc: x.desc || 0,
      ...(x.equipTarget != null ? { proj: { equipTarget: x.equipTarget } } : {}),
    }));
    // 2) virar monstro seu que está pra baixo
    for (const pc of p.pos_changes || []) {
      const m = me.monsters[pc.sequence];
      if (!m || m.faceup || m.code !== pc.code) continue;
      const c = card(m.code);
      const flipEff = (Number((S.byCode.get(c.code) || {}).type) & TYPE.FLIP) !== 0;
      if (isHandResetFlip(c)) {
        const mySettable = (p.spell_sets || []).length;
        const afterSet = Math.max(0, hand.length - mySettable);
        const oppH = op.handSize || 0;
        if (afterSet >= 4 && oppH <= 2) {
          out.push(step('info', c.code, `<b>${esc(c.name)}</b>: não vire agora. Você ainda ficaria com ${afterSet} carta(s) na mão e ele só tem ${oppH} — virar daria 5 cartas novas pra ele.`));
        } else {
          out.push(step('virar', c.code, `<b>${esc(c.name)}</b>: ${mySettable ? 'baixe suas magias/armadilhas <b>antes</b> de virar (senão você descarta elas); depois ' : ''}vire ele (Invocação-Virar): ${afterSet ? `troca ${afterSet} carta(s) da sua mão por 5 novas` : 'você fica com 5 cartas novas'}. Não gasta sua Normal Summon.`, { use: [use(c.code, 'posicao', 'field')] }));
        }
        continue;
      }
      const weakFD = !flipEff && (m.atk || 0) < 1000 && !(!oppAny && (m.atk || 0) >= op.lp) && !(isTuner(c.code) || myMons.some((x) => x !== m && isTuner(x.code)));
      if (weakFD) {
        if (hand.some((h) => equipInfo(h.code)) && p.to_bp && multiAtk(c.code).special) out.push(step('virar', c.code, `<b>${esc(c.name)}</b> (${m.atk}): vire ele (Invocação-Virar), ele vai receber equipamento. Não gasta sua Normal Summon.`, { silent: true, frail: c.code, use: [use(c.code, 'posicao', 'field')], proj: { toAtk: m.seq } }));
        else out.push(step('info', c.code, `<b>${esc(c.name)}</b> tem só ${m.atk} de ATK: deixe virado, segurando em defesa.`));
        continue;
      }
      if (flipEff || !oppBest || m.atk > oppBest.atk) out.push(step('virar', c.code,  `<b>${esc(c.name)}</b> (${m.atk}) está virado pra baixo: vire ele (Invocação-Virar)${flipEff ? ', ativa o efeito de virar' : ''}. Não gasta sua Normal Summon.`, { use: [use(c.code, 'posicao', 'field')], ...(flipEff ? {} : { proj: { toAtk: m.seq } }) }));
      else out.push(step('info', c.code, `<b>${esc(c.name)}</b> (${m.atk}) virado não passa ${esc(card(oppBest.code).name)} (${oppBest.atk}). Deixe em defesa.`));
    }
    // 3) invocações especiais: da mão/cemitério e Sincro com plano
    const sync = [];
    const spent = []; // cartas da mão que viram custo de alguma especial
    for (const s of p.special_summons || []) {
      const c = card(s.code);
      if (s.location === LOC.EXTRA && !(Number((S.byCode.get(c.code) || {}).type) & TYPE.SYNCHRO)) { const fa = contactFusionAdvice(c, st); if (fa) out.push(fa); continue; }
      if (s.location === LOC.EXTRA) { const plan = synchroPlan(st, c.code); sync.push({ c, plan, ...synchroScore(c, st, plan) }); continue; }
      if (![LOC.HAND, LOC.GRAVE].includes(s.location)) continue;
      const gift = (c.textEn || '').match(/special summoned .{0,40}(?:to|on) your opponent'?s (?:side of the )?field by tributing (\d|two) monsters? (?:they|your opponent) controls?/i);
      if (gift) {
        const need = +gift[1] || 2;
        const opM = op.monsters.filter(Boolean).sort((a, b) => (lockKind(b.code).trapLock ? 1 : 0) - (lockKind(a.code).trapLock ? 1 : 0) || monValue(b) - monValue(a)).slice(0, need);
        const killsTrapLock = L0.trapLock && opM.some((m) => lockKind(m.code).trapLock);
        const burnT = +(((c.textEn || '').match(/take (\d+) damage/i)) || [])[1] || 0;
        const stops = [...(me.hand || []).map((h) => card(h.code)), ...me.spells.filter((x) => x && x.code).map((x) => card(x.code))].some((x) => burnInfo(x).stall || burnInfo(x).reflect || burnInfo(x).swap || (isMonster(x) && /end the battle phase/i.test(x.textEn || '')));
        const gain = opM.reduce((sum, m) => sum + monValue(m), 0);
        const good = opM.length >= need && (killsTrapLock || gain >= 2500 || (burnT && burnDeck(st))) && (stops || me.lp > c.atk * 2 || killsTrapLock);
        const blocksNS = /cannot normal summon\/set the turn you special summon this card/i.test(c.textEn || '');
        const names = opM.map((m) => (m.known ? esc(card(m.code).name) : 'monstro virado')).join(' + ');
        out.push(step(good ? 'especial' : 'info', c.code, good
          ? `<b>${esc(c.name)}</b>: vai pro campo dele tributando <b>${names}</b>${killsTrapLock ? ' (destrava suas armadilhas!)' : ''}.${burnT ? ` Ele toma ${burnT} por turno enquanto ficar lá.` : ''} Ele ataca você com ${c.atk}${stops ? ': segure com o que você tem armado.' : '.'}${blocksNS ? ' Sem Normal Summon neste turno.' : ''}`
          : `<b>${esc(c.name)}</b>: segure. ${opM.length < need ? `Ele precisa ter ${need} monstros.` : `Tirar ${names} não compensa dar um ${c.atk} pra ele${stops ? '' : ' sem nada pra parar o ataque'}.`}`,
          good ? { use: [use(c.code, 'especial', 'hand')], noAtk: true, isNS: blocksNS, blocksNS, proj: { gift: opM.map((m) => m.seq), atk: c.atk } } : {}));
        continue;
      }
      const dm = (c.textEn || '').match(/discard (?:monsters? with a total level of|(\d+) monsters?)? ?(\d+)? ?(?:or more)?/i);
      let cost = '';
      const costUse = s.location === LOC.HAND ? [use(c.code, 'especial', 'hand')] : [];
      const { need: lvNeed, race: lvRace } = levelDiscard(c);
      let synNext = '';
      const dg = !lvNeed && s.location === LOC.HAND && ((c.textEn || '').match(/by discarding (?:1|one) (?:level (\d+) or higher )?(?:(earth|water|fire|wind|light|dark) )?[\w-]*\s?monster/i)
        || (c.textEn || '').match(/by sending (?:1|one) ()()monster from your hand to the (?:gy|graveyard)/i));
      if (dg) {
        const minLv = +(dg[1] || 0), at = dg[2] ? dg[2].toUpperCase() : null;
        // custo bom: quem ativa no cemitério ou monstro fraco; nunca um monstro forte que você mesmo jogaria (Monarca, 1800+)
        const cheap = (h) => gyTrigger(h.c) || ((h.atk ?? h.c.atk ?? 0) < 1800 && (h.level || h.c.level || 0) < 5);
        const cand = hand.filter((h) => h.code !== c.code && isMonster(h.c) && (h.level || h.c.level || 0) >= minLv && (!at || attrName(h.code) === at) && (minLv > 0 || cheap(h)))
          .sort((a, b) => (gyTrigger(b.c) - gyTrigger(a.c)) || cardPower(a.c, st) - cardPower(b.c, st))[0];
        if (cand) {
          const trig = gyTrigger(cand.c) ? ` Ele ativa no cemitério: ${/special summon \d+ "[^"]+" tokens?|special summon (?:2|two) .{0,20}tokens/i.test(cand.c.textEn) ? 'vira fichas em campo (material de Sincro)' : 'devolve carta pra sua mão'}.` : '';
          if (isTuner(c.code)) {
            const tok = (cand.c.textEn || '').match(/special summon (\d|two) .{0,30}tokens?"? \([^)]*level (\d+)/i);
            const lv = new Set(me.monsters.filter((m) => m && m.faceup).map((m) => m.level || card(m.code).level));
            if (tok) { const n = ({ two: 2 })[tok[1]] || +tok[1], l = +tok[2]; for (let k = 1; k <= n; k++) lv.add(l * k); }
            const reach = synchroReach(c.code, [...lv], me.extra).sort((a, b) => synchroScore(b, st, null).score - synchroScore(a, st, null).score);
            if (reach.length) { synNext = ` Depois faça Sincro: <b>${reach.slice(0, 3).map((x) => `${esc(x.name)}</b> (${x.atk})`).join(', <b>')}.`; }
          }
          cost = /by sending/i.test(dg[0]) ? ` Custo: mande <b>${esc(cand.c.name)}</b> da mão pro cemitério.${trig}` : ` Custo: descarte <b>${esc(cand.c.name)}</b>.${trig}`; spent.push(cand.code); costUse.push(use(cand.code, 'descarte', 'hand'));
        }
        else {
          const only = hand.filter((h) => h.code !== c.code && isMonster(h.c));
          out.push(step('info', c.code, `<b>${esc(c.name)}</b>: segure. O custo seria mandar ${only.map((h) => `<b>${esc(h.c.name)}</b>`).join(' ou ') || 'um monstro'} pro cemitério, e isso vale mais que ele.`));
          continue;
        }
      }
      const bg = (c.textEn || '').match(/by banishing (\d+) (earth|water|fire|wind|light|dark)(?: and (\d+) (earth|water|fire|wind|light|dark))? monsters? from your (?:gy|graveyard)/i);
      if (bg) {
        const pick = (n, at, skip) => me.grave.filter((g) => isMonster(card(g)) && attrName(g) === at.toUpperCase() && !skip.includes(g)).sort((a, b) => cardPower(card(a), st) - cardPower(card(b), st)).slice(0, +n);
        const a1 = pick(bg[1], bg[2], []), a2 = bg[3] ? pick(bg[3], bg[4], a1) : [];
        const all = [...a1, ...a2];
        if (all.length) cost += ` Custo: bane <b>${all.map((g) => esc(card(g).name)).join(' + ')}</b> do cemitério.`;
      }
      if (lvNeed) {
        const keepNS = hand.filter((h) => dumpAttr(h.c)).map((h) => h.code);
        const d = cheapDiscard(st, lvNeed, 0, [s.location === LOC.HAND ? c.code : 0, ...keepNS], null, raceFilter(lvRace)) || cheapDiscard(st, lvNeed, 0, s.location === LOC.HAND ? c.code : 0, null, raceFilter(lvRace));
        cost = d ? ` Custo: descarte <b>${d.set.map((x) => esc(x.c.name)).join(' + ')}</b> (somam nível ${d.set.reduce((a, x) => a + x.lv, 0)}).` : ' Custo: descartar monstros que somem nível ' + lvNeed + '.';
        if (d) { spent.push(...d.set.map((x) => x.c.code)); costUse.push(...d.set.map((x) => use(x.c.code, 'descarte', 'hand'))); }
      }
      const opSetN = op.spells.filter((x) => x && !x.faceup).length;
      const alone = lvNeed && !myMons.length && opSetN >= 2 && !sums.some((x) => dumpAttr(x.c));
      let rmTxt = '';
      const rmA = removalAdvice(c, st);
      if (rmA && rmA[1] > 0 || (rmA && /banish 1 \w+ monster from your (gy|graveyard)/i.test(c.textEn))) {
        const costAttr = ((c.textEn || '').match(/banish 1 (\w+) monster from your (?:gy|graveyard)/i) || [])[1];
        const uses = costAttr ? me.grave.filter((g) => isMonster(card(g)) && attrName(g) === costAttr.toUpperCase()).length : 0;
        rmTxt = ` Depois use o efeito${uses ? ` (até ${uses} vezes, banindo ${costAttr} do cemitério)` : ''}: ${rmA[0]}`;
      }
      out.push(step(alone ? 'info' : rmTxt ? 'ativar' : 'especial', c.code, alone ? `<b>${esc(c.name)}</b> sozinha contra ${opSetN} cartas baixadas é o primeiro alvo de Buraco Sem Fundo e Prisão. Só invoque se for fazer mais coisa no turno.${cost}` : `<b>${esc(c.name)}</b>: entra sem gastar sua Normal Summon.${cost}${rmTxt}${synNext}`, { use: alone ? [] : costUse, ...(synNext ? { setup: true } : {}) }));
    }
    // o que vai pro cemitério como custo não pode ser a Normal Summon
    for (let i = sums.length - 1; i >= 0; i--) if (spent.filter((x) => x === sums[i].c.code).length >= hand.filter((h) => h.code === sums[i].c.code).length) sums.splice(i, 1);
    if (chosen && !sums.some((x) => x.c.code === chosen.c.code)) {
      chosen = null;
      const x = fieldBeater && sums.filter((y) => !y.trib.length).sort((a, b) => b.atk - a.atk)[0];
      if (x) chosen = { ...x, boost: `seu <b>${esc(card(fieldBeater.code).name)}</b> (${fieldBeater.atk}) já passa ele; este entra pra atacar também` };
    }
    // 3c) olhar 1 jogada à frente: Normal Summon que manda do deck pro cemitério um Regulador que volta sozinho → Sincro
    let line = null;
    {
      const ATTRV = { EARTH: 1, WATER: 2, FIRE: 4, WIND: 8, LIGHT: 16, DARK: 32 };
      const extra = [...new Set(me.extra || [])].map((e) => ({ e, c: card(e), lv: Number((S.byCode.get(e) || {}).level) & 0xff }))
        .filter((x) => Number(x.c.type) & TYPE.SYNCHRO);
      const selfRevive = (y) => /place (?:1|one) card from your hand on (?:the )?top of (?:your |the )?deck/i.test(y.textEn || '') || /you can special summon this card from your (gy|graveyard)/i.test(y.textEn || '');
      const handLeft = hand.length - 1;
      const pair = (x, y) => (isTuner(y.code) || isTuner(x.c.code)) && !(isTuner(y.code) && isTuner(x.c.code));
      const graveYs = [...new Map(me.grave.map((g) => [g, card(g)])).values()].filter((y) => isMonster(y) && selfRevive(y));
      for (const x of sums.filter((y) => !y.trib.length)) {
        const sentDump = (x.c.textEn || '').split(/(?<=\.)\s+/).find((q) => /send 1 .{0,30}monster from your deck to the (?:gy|graveyard)/i.test(q) && /when this card is (?:normal |flip )?summoned|^you can|once per turn/i.test(q) && !/destroyed|discard/i.test(q));
        const m = sentDump && sentDump.match(/send 1 (earth|water|fire|wind|light|dark)? ?(?:[\w-]+ )?monster from your deck to the (?:gy|graveyard)/i);
        if (!extra.length) continue;
        const want = m && m[1] ? ATTRV[m[1].toUpperCase()] : 0;
        const ys = [
          ...graveYs.filter((y) => pair(x, y)).map((y) => ({ y, from: 'gy' })),
          ...(m ? [...new Map((me.deck || []).map((d) => [d, card(d)])).values()]
            .filter((y) => isMonster(y) && (!want || Number((S.byCode.get(y.code) || {}).attribute) === want) && selfRevive(y) && pair(x, y)).map((y) => ({ y, from: 'deck' })) : []),
        ];
        for (const { y, from } of ys) {
          if (/place (?:1|one) card from your hand/i.test(y.textEn) && handLeft < 1) continue;
          const lv = (x.lv || 0) + (y.level || 0);
          const z = extra.filter((e) => e.lv === lv).sort((a, b) => (b.c.atk || 0) - (a.c.atk || 0))[0];
          if (!z) continue;
          const left = handLeft - (/place (?:1|one) card from your hand/i.test(y.textEn) ? 1 : 0);
          let rm = removalAdvice(z.c, st);
          if (rm && /discard/i.test(z.c.textEn || '') && left < 1) rm = null; // sem carta na mão pra pagar o custo
          if (rm) rm = [rm[0] + (/discard any number/i.test(z.c.textEn || '') ? ` (dá pra ${left === 1 ? '1 carta' : `até ${left} cartas`}: você fica com ${left} na mão)` : ''), rm[1]];
          const worth = !oppBest || (z.c.atk || 0) > oppBest.atk || (rm && rm[1] > 0);
          if (worth && (!line || (z.c.atk || 0) > (line.z.c.atk || 0) || (from === 'gy' && line.from !== 'gy' && (z.c.atk || 0) === (line.z.c.atk || 0)))) line = { x, y, z, rm, from };
        }
      }
      if (line && chosen && (chosen.atk || 0) >= (line.z.c.atk || 0) && !line.rm) line = null;
    }
    let nsCombo = false;
    // 3a) combo: especial que manda X da mão pro cemitério + Normal Summon que revive X → Sincro com os dois
    {
      for (const sp of (p.special_summons || []).filter((x) => x.location === LOC.HAND)) {
        const S1 = card(sp.code);
        if (!/by (?:sending|discarding) (?:1|one) monster from your hand to the (?:gy|graveyard)|by discarding (?:1|one) monster/i.test(S1.textEn || '')) continue;
        for (const ns of (p.summons || [])) {
          const N = card(ns.code);
          if (N.code === S1.code) continue;
          const m = (N.textEn || '').match(/when this card is normal summoned:? .{0,40}(?:target|select) 1 (?:level (\d+) or lower )?monster (?:with (\d+) or less atk )?in your (?:gy|graveyard)[^.]*special summon/i);
          if (!m) continue;
          const xs = hand.filter((h) => isMonster(h.c) && h.code !== S1.code && h.code !== N.code && (!m[1] || (h.c.level || 0) <= +m[1]) && (!m[2] || (h.c.atk || 0) <= +m[2]));
          let best = null;
          for (const x of xs) {
            const lvls = [x.c.level];
            const reach = [];
            if (isTuner(N.code)) reach.push(...synchroReach(N.code, lvls, me.extra).map((y) => ({ y, mats: [N, x.c] })));
            if (isTuner(S1.code)) reach.push(...synchroReach(S1.code, [x.c.level, N.level, x.c.level + N.level], me.extra).map((y) => ({ y, mats: [S1, x.c] })));
            for (const r of reach) { const sc = synchroScore(r.y, st, null).score; if (!best || sc > best.sc) best = { x, ...r, sc }; }
          }
          if (!best) continue;
          nsCombo = true;
          for (let k = out.length - 1; k >= 0; k--) if (out[k] && out[k].code === S1.code && (out[k].kind === 'especial' || out[k].kind === 'info')) out.splice(k, 1);
          spent.push(best.x.code);
          out.push(step('especial', S1.code, `Combo: <b>${esc(S1.name)}</b> entra mandando <b>${esc(best.x.c.name)}</b> da mão pro cemitério.${gyTrigger(best.x.c) ? ' Ele ativa o efeito no cemitério antes de voltar.' : ''}`, { use: [use(S1.code, 'especial', 'hand'), use(best.x.code, 'descarte', 'hand')], setup: true }));
          out.push(step('invocar', N.code, `Combo: invoque <b>${esc(N.name)}</b> e traga <b>${esc(best.x.c.name)}</b> de volta com o efeito. Depois faça Sincro de <b>${esc(best.y.name)}</b> (${best.y.atk}).`, { use: [use(N.code, 'invocar', 'hand')], setup: true, proj: { summon: { code: best.y.code, atk: best.y.atk || 0, level: best.y.level || 0 } } }));
          break;
        }
        if (out.some((x) => x.setup && x.code === S1.code)) break;
      }
    }
    // 4) Normal Summon
    // efeito "quando for Normal Summon: alvo no cemitério" sem nenhum alvo válido agora
    const wastedNS = (c) => {
      const m = (c.textEn || '').match(/when this card is normal summoned:? .{0,40}(?:target|select) 1 (?:level (\d+) or lower )?(?:"([^"]+)" )?monster (?:with (\d+) or less atk )?in your (?:gy|graveyard)/i);
      if (!m) return false;
      return ![...new Set(me.grave)].map(card).some((y) => isMonster(y) && (!m[1] || y.level <= +m[1]) && (!m[2] || y.nameEn.includes(m[2])) && (!m[3] || (y.atk || 0) <= +m[3]));
    };
    const nsRevive = sums.filter((x) => !x.trib.length).map((x) => {
      const m = (x.c.textEn || '').match(/when this card is normal summoned:? .{0,40}(?:target|select) 1 (?:level (\d+) or lower )?(?:"([^"]+)" )?monster (?:with (\d+) or less atk )?in your (?:gy|graveyard)[^.]*special summon/i);
      if (!m) return null;
      // prefere quem fecha Sincro com ele (nível do regulador + alvo = nível de um Sincro do Extra)
      const exLv = new Set((me.extra || []).map((e) => Number((S.byCode.get(e) || {}).level) & 0xff));
      const g = [...new Set(me.grave)].map(card).filter((y) => isMonster(y) && (!m[1] || y.level <= +m[1]) && (!m[2] || y.nameEn.includes(m[2])) && (!m[3] || (y.atk || 0) <= +m[3]))
        .sort((a, b) => ((isTuner(x.c.code) && exLv.has(x.c.level + b.level) ? 1 : 0) - (isTuner(x.c.code) && exLv.has(x.c.level + a.level) ? 1 : 0)) || (gyTrigger(b) - gyTrigger(a)) || (b.atk || 0) - (a.atk || 0))[0];
      return g ? { x, g } : null;
    }).filter(Boolean)[0];
    if (nsCombo) {
      chosen = null; // a Normal Summon já é a do combo 3a
    } else if (line) {
      chosen = null; // a Normal Summon é a do combo
      const { x, y, z, rm, from } = line;
      out.push(step('invocar', x.c.code, `Combo: invoque <b>${esc(x.c.name)}</b>${from === 'gy' ? `, ative <b>${esc(y.name)}</b> que já está no cemitério` : ` e use o efeito pra mandar <b>${esc(y.name)}</b> do deck pro cemitério. Ative ${esc(y.name)} no cemitério`}${/place (?:1|one) card from your hand/i.test(y.textEn) ? ' (devolve 1 carta da mão pro topo do deck)' : ''} e faça Sincro de <b>${esc(z.c.name)}</b> (${z.c.atk}) com os dois.${rm && rm[1] > 0 ? ` Depois o efeito dele: ${rm[0]}` : oppBest ? ` Ele passa ${esc(card(oppBest.code).name)} (${oppBest.atk}).` : ''}`, { use: [use(x.c.code, 'invocar', 'hand')], proj: { summon: { code: z.e, atk: z.c.atk || 0, level: z.lv || 0 } } }));
    } else if (chosen && !p.to_bp && !chosen.trib.length && (chosen.atk || 0) < 1900 && !nsRevive && !freePartner(chosen, hand) && !entryGain(chosen.c) && !isAttackBanishDraw(chosen.c) && !burnDeck(st) && defSet(p, hand, spent, chosen)) {
      // sem batalha neste turno: atacante fraco em ataque só vira alvo; baixe quem defende ou tem efeito de virar
      const x = defSet(p, hand, spent, chosen);
      chosen.setInstead = true;
      out.push(step('baixar', x.c.code, `Baixe <b>${esc(x.c.name)}</b> em defesa (DEF ${x.def})${x.flip ? ': o efeito de virar ativa quando ele atacar ou quando você virar' : ''}. Não tem batalha agora, então em ataque ele só ficaria exposto.`, { use: [use(x.c.code, 'baixar', 'hand')], isNS: true }));
    } else if (sums.length) {
      const atkDraw = sums.find((x) => !x.trib.length && isAttackBanishDraw(x.c));
      const setRank = (x) => {
        const noB = threatInfo(x.c.code).noBattle ? 3000 : 0;
        const flipR = isHandResetFlip(x.c) ? (Math.max(0, hand.length - (p.spell_sets || []).length) <= 3 ? 2500 : 500) : ((Number((S.byCode.get(x.c.code) || {}).type) & TYPE.FLIP) !== 0 ? 1500 : 0);
        return noB + flipR + (x.h?.def ?? x.c.def ?? 0);
      };
      const setWhy = (x) => {
        const def = x.h?.def ?? x.c.def;
        if (threatInfo(x.c.code).noBattle) {
          const fdBurn = +(((x.c.textEn || '').match(/face-down.{0,60}takes (\d+) damage/i)) || [])[1] || 0;
          return `Baixe <b>${esc(x.c.name)}</b> em defesa (DEF ${def}): não morre em batalha${fdBurn ? ` e causa ${fdBurn} de dano se ele atacar virado pra baixo` : ''}.`;
        }
        if (isHandResetFlip(x.c)) return `Baixe <b>${esc(x.c.name)}</b> em defesa (DEF ${def}): quando virar, renova sua mão pra 5 cartas (baixe suas magias/armadilhas antes).`;
        if (isSearchOnFieldGY(x.c) && burnDeck(st)) return `Baixe <b>${esc(x.c.name)}</b> em defesa (DEF ${def}): quando for pro cemitério, busca uma carta de defesa/compra no deck.`;
        return null;
      };
      const setsCand = (p.monster_sets || []).map((s) => ({ c: card(s.code), h: handOf(s) }))
        .filter((x) => x.c.level <= 4 && !isHandTrapOnly(x.c) && !isAttackBanishDraw(x.c) && !spent.includes(x.c.code))
        .sort((a, b) => setRank(b) - setRank(a));
      if (chosen && isAttackBanishDraw(chosen.c)) {
        out.push(step('invocar', chosen.c.code, `<b>${esc(chosen.c.name)}</b>: invoque em <b>ataque</b> (não baixe virado pra baixo). Se ele atacar, você bane, compra 1 e encerra a Battle Phase${myMons.some((m) => m.faceup) ? ' — ou já use o 2º efeito banindo junto com outro monstro seu pra comprar 2' : ''}.`, { use: [use(chosen.c.code, 'invocar', 'hand')] }));
      } else if (chosen && !oppBest && burnDeck(st) && isSearchOnFieldGY(chosen.c) && (chosen.atk || 0) < op.lp && (p.monster_sets || []).some((x) => x.code === chosen.c.code)) {
        chosen.setInstead = true;
        const pickSet = setsCand[0] && setRank(setsCand[0]) > setRank(chosen) ? setsCand[0] : chosen;
        out.push(step('baixar', pickSet.c.code, setWhy(pickSet) || `Baixe <b>${esc(pickSet.c.name)}</b> em defesa (DEF ${(pickSet.h && pickSet.h.def) || pickSet.c.def}).`, { use: [use(pickSet.c.code, 'baixar', 'hand')], isNS: true }));
      } else if (chosen && !oppBest && wastedNS(chosen.c) && (chosen.atk || 0) < 1600 && (p.monster_sets || []).some((x) => x.code === chosen.c.code)) {
        chosen.setInstead = true;
        const pickSet = setsCand[0] && setRank(setsCand[0]) > setRank(chosen) ? setsCand[0] : chosen;
        const sw = setWhy(pickSet);
        out.push(step('baixar', pickSet.c.code, sw || `Baixe <b>${esc(pickSet.c.name)}</b> em defesa (DEF ${(pickSet.h && pickSet.h.def) || pickSet.c.def}).${pickSet === chosen ? '' : ''} Não invoque <b>${esc(chosen.c.name)}</b> agora: o efeito de quando entra não tem alvo no seu cemitério e ele sozinho é só ${chosen.atk || 0} de ATK. Guarde pra quando tiver alvo.`, { use: [use(pickSet.c.code, 'baixar', 'hand')], isNS: true }));
      } else if (chosen && !oppBest && (chosen.atk || 0) < 1000 && ((chosen.h && chosen.h.def) || chosen.c.def || 0) > (chosen.atk || 0) && !(reviveTarget(chosen.c) && me.grave.some((g) => card(g).nameEn === reviveTarget(chosen.c))) && (p.monster_sets || []).some((x) => x.code === chosen.c.code)) {
        chosen.setInstead = true;
        const pickSet = setsCand[0] && setRank(setsCand[0]) > setRank(chosen) ? setsCand[0] : chosen;
        const sw = setWhy(pickSet);
        out.push(step('baixar', pickSet.c.code, sw || `Baixe <b>${esc(pickSet.c.name)}</b> em defesa (DEF ${(pickSet.h && pickSet.h.def) || pickSet.c.def}): com ${pickSet.c.atk || 0} de ATK ele só serve de escudo${reviveTarget(pickSet.c) ? `; o efeito dele só vale com o ${esc(reviveTarget(pickSet.c))} no cemitério` : ''}.`, { use: [use(pickSet.c.code, 'baixar', 'hand')], isNS: true }));
      } else if (chosen) {
        const trib = (chosen.lv >= 5 ? (chosen.trib.length ? ` (tributo: ${chosen.trib.map((m) => esc(card(m.code).name) + (borrowed(m) ? ', que é dele e voltaria no fim do turno' : '')).join(' + ')})` : ' (sem tributo agora)') : '') + (chosen.trigRm ? ' e, quando entra, o efeito tira 1 carta dele' : '');
        out.push(step('invocar', chosen.c.code, `<b>${esc(chosen.c.name)}</b> (${chosen.atk})${trib}${oppBest ? (chosen.boost ? `: sozinho não passa ${esc(card(oppBest.code).name)} (${oppBest.atk}), mas ${chosen.boost}` : chosen.trigRm && chosen.atk <= oppBest.atk ? `: mire o efeito em <b>${esc(card(oppBest.code).name)}</b> (${oppBest.atk}), que ele não passa em batalha` : `: passa ${esc(card(oppBest.code).name)} (${oppBest.atk})`) : ''}.`, { use: [use(chosen.c.code, 'invocar', 'hand'), ...(chosen.lv >= 5 ? chosen.trib : []).map((m) => use(m.code, 'tributo', 'field'))], ...(chosen.trigRm ? { proj: { rmOppBest: true } } : {}) }));
      } else if (nsRevive) {
        const { x, g } = nsRevive;
        const reachR = isTuner(x.c.code) ? synchroReach(x.c.code, [g.level], me.extra) : [];
        out.push(step('invocar', x.c.code, `Invoque <b>${esc(x.c.name)}</b> e use o efeito: traz <b>${esc(g.name)}</b> (${g.atk}) do cemitério${/defense position/i.test(x.c.textEn) ? ' em defesa' : ''}. São 2 monstros por uma Normal Summon.${reachR.length ? ` Depois faça Sincro com os dois: <b>${reachR.slice(0, 3).map((y) => `${esc(y.name)}</b> (${y.atk})`).join(', <b>')}.` : ''}`, { use: [use(x.c.code, 'invocar', 'hand')] }));
      } else if (sums.some((x) => !x.trib.length && /when this card is normal summoned.{0,60}add .{0,60}from your deck/i.test(x.c.textEn))) {
        const x = sums.find((y) => !y.trib.length && /when this card is normal summoned.{0,60}add .{0,60}from your deck/i.test(y.c.textEn));
        out.push(step('invocar', x.c.code, `<b>${esc(x.c.name)}</b>: invoque pela busca (pega uma carta do deck quando entra)${oppBest ? `. Ele não passa ${esc(card(oppBest.code).name)} (${oppBest.atk}), então não ataque com ele` : ''}.`, { use: [use(x.c.code, 'invocar', 'hand')] }));
      } else if (atkDraw && (!setsCand.length || !threatInfo(setsCand[0].c.code).noBattle)) {
        out.push(step('invocar', atkDraw.c.code, `<b>${esc(atkDraw.c.name)}</b>: invoque em <b>ataque</b> (não baixe virado pra baixo). Se ele atacar, você bane, compra 1 e encerra a Battle Phase${myMons.some((m) => m.faceup) ? ' — ou já use o 2º efeito banindo junto com outro monstro seu pra comprar 2' : ''}.`, { use: [use(atkDraw.c.code, 'invocar', 'hand')] }));
      } else if (oppBest) {
        if (setsCand.length) {
          const sw = setWhy(setsCand[0]);
          out.push(step('baixar', setsCand[0].c.code, sw || `Nada seu passa ${esc(card(oppBest.code).name)} (${oppBest.atk}) sem gastar tributo. Baixe <b>${esc(setsCand[0].c.name)}</b> em defesa (DEF ${setsCand[0].h?.def ?? setsCand[0].c.def}).`, { use: [use(setsCand[0].c.code, 'baixar', 'hand')], isNS: true }));
        }
      }
      const skipped = sums.filter((x) => x.trib.length && x.net < 500 && (!oppBest || x.atk > oppBest.atk));
      for (const x of skipped.slice(0, 1)) out.push(step('info', x.c.code, `<b>${esc(x.c.name)}</b> pediria tributar ${x.trib.map((m) => esc(card(m.code).name)).join(' + ')}. Não vale a troca.`));
    } else if ((p.monster_sets || []).some((x) => !spent.includes(x.code) && !isHandTrapOnly(card(x.code)) && !isAttackBanishDraw(card(x.code))) && !myMons.length && !handSp.length) {
      out.push(step('baixar', 0, 'Seu campo está vazio: baixe um monstro em defesa pra não tomar ataque direto.', { isNS: true }));
    }
    // 3b) combo: especial que descarta + Normal que manda o "revive" do deck → traz o descartado
    {
      const deckC = (me.deck || []).map(card);
      for (const sp of (p.special_summons || []).filter((x) => x.location === LOC.HAND)) {
        const F = card(sp.code);
        const { need, race: textRace } = levelDiscard(F);
        if (!need) continue;
        for (const a of sums.filter((x) => !x.trib.length && dumpAttr(x.c))) {
          const R = deckC.find((r) => reviveTarget(r) && attrName(r.code) === dumpAttr(a.c).toUpperCase());
          if (!R) continue;
          const J = hand.find((h) => h.c.nameEn === reviveTarget(R) && h.code !== F.code && h.code !== a.c.code);
          if (!J) continue;
          const needRace = textRace || (raceName(F.code) && raceName(F.code) === raceName(J.code) ? raceName(F.code).toLowerCase() : '');
          if (needRace && raceName(J.code).toLowerCase() !== needRace) continue;
          const lv = J.level || J.c.level;
          const extraD = lv >= need ? null : cheapDiscard(st, need - lv, 0, [F.code, a.c.code, J.code], null, raceFilter(needRace));
          if (lv < need && !extraD) continue;
          const dmg = (F.atk || 0) + (J.atk ?? J.c.atk) + a.atk;
          const lethal = !oppAny && dmg >= op.lp;
          out.push(step(lethal ? 'letal' : 'especial', F.code, `Combo: <b>${esc(F.name)}</b> descartando <b>${esc(J.c.name)}</b>${extraD ? ' + ' + extraD.set.map((x) => esc(x.c.name)).join(' + ') : ''}, depois Normal Summon de <b>${esc(a.c.name)}</b> mandando <b>${esc(R.name)}</b> pro cemitério: ele traz o ${esc(J.c.name)} de volta. Campo: ${F.atk} + ${J.atk ?? J.c.atk} + ${a.atk} = <b>${dmg}</b>${lethal ? `, é letal (${op.lp} LP)` : oppAny ? ' (tire os monstros dele antes pra virar dano)' : ''}.`, { use: [use(F.code, 'especial', 'hand'), use(J.code, 'descarte', 'hand'), ...(extraD ? extraD.set.map((x) => use(x.c.code, 'descarte', 'hand')) : []), use(a.c.code, 'invocar', 'hand')], isNS: true, combo3b: true, proj: { summons: [{ code: F.code, atk: F.atk || 0 }, { code: J.code, atk: J.atk ?? J.c.atk }, { code: a.c.code, atk: a.atk }] } }));
          break;
        }
      }
    }
    // 4a) travas no campo
    const L = locks(st);
    if (L.src.length && L.oppTargets.some((x) => Object.keys(x.k).some((k) => x.k[k]))) {
      const can = myMons.filter((m) => m.faceup && m.atkPos && canAttackUnder(L, m)).map((m) => esc(card(m.code).name));
      const parts = [];
      if (L.noAttack) parts.push('você não pode atacar');
      if (L.atkCap != null) parts.push(`só monstro com menos de ${L.atkCap} de ATK ataca`);
      if (L.lvCap != null) parts.push(`só monstro de nível menor que ${L.lvCap} ataca`);
      if (L.oppTargets.some((x) => x.k.trapLock)) parts.push('suas armadilhas não ativam');
      if (L.gyBanish) parts.push('o que iria pro cemitério é banido (efeito de cemitério não funciona)');
      if (L.equipNoAtk) parts.push(L.blockedSeq.size ? `${[...L.blockedSeq].map((q) => esc(card(me.monsters[q].code).name)).join(', ')} não pode atacar (equipado)` : L.blockAll ? 'seu monstro equipado não pode atacar' : `${L.equipNoAtk} monstro(s) seu(s) equipado(s) não pode(m) atacar`);
      const burnTrapNote = burnDeck(st) && L.oppTargets.some((x) => x.k.trapLock) ? ' No seu deck de queima isso trava quase tudo: tire primeiro (tributo no campo dele, remoção ou Tufão/Tempestade) e segure ataques com monstros e magias até destravar.' : '';
      out.push(step('aviso', L.src[0], `Trava dele (${L.src.map((c) => esc(card(c).name)).join(', ')}): ${parts.join('; ')}.${(L.atkCap != null || L.lvCap != null) && !L.noAttack ? (can.length ? ` Pode atacar: ${can.join(', ')}.` : ' Invoque um monstro pequeno pra atacar.') : ''} Prioridade: tirar essa carta (Tufão, Tempestade, remoção).${burnTrapNote}`));
    }
    // 4a) monstro que nega a 1ª ativação de cada corrente, de qualquer jogador (Light and Darkness Dragon)
    {
      const negAll = (m) => m && m.faceup && m.known && /when a spell card, trap card, or monster effect is activated:.{0,80}that activation is negated/i.test(normText(card(m.code).textEn || '')) && !/your opponent activates/i.test(card(m.code).textEn || '');
      const mine = me.monsters.find(negAll), theirs = op.monsters.find(negAll);
      if (mine) out.push(step('aviso', mine.code, `Seu <b>${esc(card(mine.code).name)}</b> nega a 1ª ativação de cada corrente, <b>inclusive as suas</b> (e perde 500). Antes de uma jogada importante, ative primeiro uma carta barata pra gastar o efeito dele.`));
      if (theirs) out.push(step('aviso', theirs.code, `O <b>${esc(card(theirs.code).name)}</b> dele nega a 1ª ativação de cada corrente (e perde 500 cada vez). Ative primeiro uma carta barata; a importante vem em seguida.`));
    }
    // 4b) defesa: monstro meu em ataque que perde pro ataque dele no próximo turno
    {
      const opFace = op.monsters.filter((m) => m && m.known && m.faceup);
      let threat = Math.max(0, ...opFace.filter((m) => m.atkPos || true).map((m) => m.atk || 0));
      let why = threat ? `${esc(card(opFace.sort((a, b) => b.atk - a.atk)[0].code).name)} (${threat})` : '';
      // monstro dele com efeito tipo Sirocco: soma o ATK da família
      for (const m of opFace) {
        const pi = pumpInfo(card(m.code));
        if (!pi) continue;
        const fam = opFace.filter((x) => inArche(x.code, pi.arche)).reduce((a, x) => a + (x.atk || 0), 0);
        if (fam > threat) { threat = fam; why = `${esc(card(m.code).name)} com o efeito dele (até ${fam})`; }
      }
      const willBattle = bpLeft() && !locks(st).noAttack;
      for (const pc of p.pos_changes || []) {
        const m = me.monsters[pc.sequence];
        if (!m || !m.faceup || !m.atkPos || m.code !== pc.code || !threat) continue;
        const beatsSomething = !oppAny || op.monsters.some((o) => o && o.known && !threatInfo(o.code).noBattle && m.atk > (o.atkPos ? o.atk : o.def));
        if (willBattle && beatsSomething) continue; // vai atacar com ele
        if (m.atk >= threat) continue;
        const c = card(m.code);
        out.push(step('defesa', c.code, `Mude <b>${esc(c.name)}</b> (${m.atk}) pra <b>defesa</b>: em ataque ele perde pra ${why} e você toma ${threat - m.atk} de dano.${(m.def || 0) > threat ? ` Em defesa (${m.def}) ele aguenta.` : ''}`, { use: [use(c.code, 'posicao', 'field')] }));
      }
    }
    // 5) combo: monstro que entra de graça depois (Bora, Gale…)
    const extraIn = [];
    if (line) extraIn.push({ code: line.z.e, atk: line.z.c.atk || 0 });
    const fieldArche = (arche, except) => myMons.some((m) => m.faceup && inArche(m.code, arche) && card(m.code).nameEn !== except);
    for (const h of hand) {
      const f = freeSummonAfter(h.c);
      if (!f || (chosen && h.code === chosen.c.code)) continue;
      if ((p.special_summons || []).some((s) => s.code === h.code)) continue; // já listado acima
      if (chosen && chosen.c.nameEn.includes(f.arche) && chosen.c.nameEn !== f.except) {
        out.push(step('depois', h.code, `Com ${esc(chosen.c.name)} em campo, <b>${esc(h.c.name)}</b> entra de graça por Invocação-Especial.`));
        extraIn.push({ code: h.code, atk: h.atk ?? h.c.atk });
      } else if (fieldArche(f.arche, f.except)) extraIn.push({ code: h.code, atk: h.atk ?? h.c.atk });
    }
    if (chosen && !chosen.setInstead) extraIn.unshift({ code: chosen.c.code, atk: chosen.atk });
    for (const h of handSp) if (!extraIn.some((x) => x.code === h.code)) extraIn.push({ code: h.code, atk: h.atk });
    // 6) Sincro: as melhores, com materiais
    sync.sort((a, b) => b.score - a.score);
    sync.slice(0, 2).forEach((x, i) => {
      const first = x.plan ? x.plan.mats.filter((m) => acts.some((a) => a.adv[1] >= 2 && a.c.code === m.code)) : [];
      const mats = (x.plan ? ` Use <b>${x.plan.mats.map((m) => esc(card(m.code).name)).join(' + ')}</b>.` : ' Escolha os materiais mais fracos.') + (first.length ? ` Use o efeito de ${first.map((m) => esc(card(m.code).name)).join(', ')} <b>antes</b>.` : '');
      out.push(step('especial', x.c.code, `${i ? 'Ou ' : 'Sincro: '}<b>${esc(x.c.name)}</b> (${x.c.atk})${x.why.length ? ': ' + x.why.join(', ') : ''}.${mats}`, { use: x.plan ? x.plan.mats.map((m) => use(m.code, 'material', 'field')) : [], alt: i > 0 }));
    });
    if (sync.length > 2) out.push(step('info', 0, `Outros Sincro possíveis agora: ${sync.slice(2).map((x) => esc(x.c.name)).join(', ')}.`));
    // 7) efeito tipo Sirocco
    for (const c of pumps) {
      const r = pumpAdvice(c, st, extraIn.filter((x) => !myMons.some((m) => m.code === x.code && m.faceup)));
      if (r) out.push(step(r[1] > 0 ? 'ativar' : 'info', c.code, `Efeito de <b>${esc(c.name)}</b>: ${r[0]}`, { solo: r[1] > 0 && !!r[3], lethal: r[2] === true }));
    }
    // 9) armadilhas pra baixar
    {
      const mySetNow = me.spells.filter((x) => x && !x.faceup).length;
      const stormSeen = [...op.grave, ...op.removed, ...S.oppSeen.keys()].some((c) => /destroy all spell(s)? (and|&) trap|destroy all spell\/trap|return all spell/i.test(card(c).textEn));
      const maxTotal = burnDeck(st) ? 5 : stormSeen ? 4 : 3;
      let room = Math.max(0, maxTotal - mySetNow);
      const uniq = [...new Map((p.spell_sets || []).map((x) => [x.code, card(x.code)])).values()]
        .filter((c) => isTrap(c) || (Number(c.type) & TYPE.QUICK))
        .filter((c) => !acts.some((a) => a.c.code === c.code && a.adv[1] >= 2))
        .map((c) => ({ c, r: trapRelevance(c, st) })).sort((a, b) => b.r[0] - a.r[0]);
      for (const x of uniq) {
        if (locks(st).trapLock && isTrap(x.c)) { out.push(step('guardar', x.c.code, `<b>${esc(x.c.name)}</b>: segure. Com ${esc(card(locks(st).trapSrc).name)} em campo${me.monsters.some((m) => m && m.faceup && m.code === locks(st).trapSrc) ? ' (o seu)' : ''}, armadilha não ativa.`)); continue; }
        if (x.r[0] >= 2 && room > 0) { room--; out.push(step('baixar', x.c.code, `<b>${esc(x.c.name)}</b>: ${x.r[1]}`, { use: [use(x.c.code, 'baixar', 'hand')] })); }
        else out.push(step('guardar', x.c.code, `<b>${esc(x.c.name)}</b>: segure na mão. ${x.r[0] < 2 ? x.r[1].charAt(0).toUpperCase() + x.r[1].slice(1) : `Você já vai ter ${maxTotal} cartas baixadas; uma Tempestade Pesada${stormSeen ? ' ou Ciclone' : ''} levaria todas.`}`));
      }
    }
    // 10) guardar cartas de efeito na mão
    const seenG = new Set();
    for (const h of hand) {
      if (!handEffect(h.c) || (chosen && chosen.c.code === h.code) || h.code === actx.banishCode || seenG.has(h.code)) continue;
      seenG.add(h.code);
      const n = hand.filter((x) => x.code === h.code).length;
      const gorz = /must control no cards/i.test(h.c.textEn);
      const endBP = /direct attack.*end the battle phase/i.test(h.c.textEn || '');
      out.push(step('guardar', h.code, `<b>${esc(h.c.name)}</b>${n > 1 ? ` (×${n})` : ''}: ${endBP ? 'guarde na mão pro ataque direto dele — entra, segura o golpe e encerra a Battle Phase inteira. Não baixe em campo.' : `o efeito é usado da mão, guarde pra hora certa.${gorz ? ' Ele só entra se você não tiver <b>nenhuma</b> carta no campo: cada carta que você baixa desliga ele.' : ''}`}`));
    }
    // 11) ativações com ressalva
    for (const x of acts.filter((x) => x.adv[1] < 2 && x.adv[0])) {
      if (x.adv[1] <= 0 && out.some((y) => y.kind === 'baixar' && y.code === x.c.code)) continue; // já mandou baixar
      const kind = x.adv[1] > 0 ? 'ativar' : /^(Melhor baixar|Baixe)/.test(x.adv[0]) ? 'baixar' : 'info';
      const inHand = (me.hand || []).some((h) => h.code === x.c.code);
      out.push(step(kind, x.c.code, `<b>${esc(x.c.name)}</b>: ${x.adv[0]}`, kind === 'info' ? { desc: x.desc || 0 } : {
        use: [...(inHand ? [use(x.c.code, kind === 'baixar' ? 'baixar' : 'ativar', 'hand')] : []), ...(x.discard ? [use(x.discard, 'descarte', 'hand')] : []), ...(x.tribute ? [use(x.tribute, 'tributo', 'field')] : [])],
        fromSZ: x.a.location === LOC.SZONE,
        desc: x.desc || 0,
        ...(kind === 'ativar' && /equip spell/i.test(x.c.textEn || '') && /cannot normal summon\/set/i.test(x.c.textEn || '') && ((p.summons || []).length || (p.monster_sets || []).length) ? { searchEquip: true, isNS: true, blocksNS: true } : {}),
      }));
    }
    quietOptions(st, p, out, sums.filter((x) => !spent.includes(x.c.code)), hand, chosen, acts);
    if (p.to_bp && (myMons.some((m) => m.atkPos && m.faceup) || extraIn.length || out.some((x) => x.silent || (x.proj && x.proj.toAtk != null)))) {
      const planned = chooseTurnPlan(st, out, chosen, fieldBeater);
      if (planned) return planned.length ? planned : [step('info', 0, 'Sem jogada óbvia. Proteja seu campo e passe.')];
      const proj = projectState(st, out);
      const L2 = locks(proj);
      const projMons = proj.players[S.me].monsters.filter(Boolean);
      const atk = projMons.filter((m) => m.atkPos && m.faceup && !m.cantAttack && canAttackUnder(L2, m))
        .map((m) => ({ code: m.code, sequence: m.seq, c: card(m.code), atk: m.atk }));
      const oppProjBest = proj.players[opp()].monsters.filter((m) => m && m.known && m.faceup).sort((a, b) => (b.atk || 0) - (a.atk || 0))[0];
      const plan = chosen && chosen.boost && !fieldBeater && oppProjBest ? [step('atacar', 0, `Ataque <b>${esc(card(oppProjBest.code).name)}</b> com o monstro turbinado.`)] : planBattle(proj, atk).filter((x) => x.kind !== 'aviso' || x.mem || /Não ataque/.test(x.html));
      const attacks = plan.some((x) => x.kind === 'atacar' || x.kind === 'letal');
      out.push(step('depois', 0, attacks ? 'Depois vá pra Batalha:' : NO_ATK));
      plan.slice(0, 5).forEach((x) => out.push(x));
    }
    if (!out.length) out.push(step('info', 0, 'Sem jogada óbvia. Proteja seu campo e passe.'));
    return out;
  }

  // gatilho de monstro meu que o jogo está oferecendo agora: [vale?, motivo]
  function ownTrigger(c, st, raw) {
    if (!isMonster(c)) return null;
    const me = st.players[S.me], t = normText(c.textEn);
    if (/when you take (?:battle |effect )?damage[^:]*:? (?:you can )?special summon this card/i.test(t) && (me.hand || []).some((h) => h.code === c.code)) {
      const v = c.atk < 0 ? +((t.match(/gains (\d+) ATK(?:\/DEF)? for each card in your hand/i) || [])[1] || 0) * Math.max(0, (me.hand || []).length - 1) : c.atk;
      return [true, `é a hora: você tomou dano e ele entra de graça da sua mão${v ? ` com ${v} de ATK` : ''}.`];
    }
    const f = nsFromHand(c);
    if (f) {
      const y = bestPartner(f, (me.hand || []).map((h) => h.code), st)[0];
      return y ? [true, `traga <b>${esc(y.name)}</b> (${y.atk}) da mão.`] : null;
    }
    if (raw && /quick effect|either player'?s turn/i.test(t)) return null;
    if (/(?:when|if) this card (?:is|destroys)[^.:]{0,90}:? (?:you can )?(?:special summon 1 [^.]*from your deck|add 1 [^.]*from your deck)/i.test(t)) {
      return [true, /add 1/i.test(t) ? 'ative, busca uma carta no deck de graça.' : 'ative, traz um monstro do deck de graça.'];
    }
    return null;
  }

  function adviceChain(st, p) {
    const sel = [...new Map((p.selects || p.chains || []).map((s) => [s.code, card(s.code)])).values()];
    if (!sel.length) return null;
    const ev = S.lastEvent && !S.lastEvent.card && S.lastEvent.kind !== 'attack' ? { ...S.lastEvent, card: { code: 0, name: 'carta virada', nameEn: '', textEn: '', type: 0 } } : S.lastEvent;
    const out = [];
    const oppTurn = S.turnPlayer === opp();
    let attackerTxt = '';
    if (ev && ev.kind === 'attack' && ev.attacker) {
      const m = st.players[ev.attacker.controller ?? opp()]?.monsters[ev.attacker.sequence];
      if (m && m.known) attackerTxt = ` com ${esc(card(m.code).name)} (${m.atk})`;
      const n = st.players[opp()].monsters.filter((x) => x && x.atkPos).length;
      if (n > 1) attackerTxt += `; ele tem ${n} monstros em ataque`;
    }
    const evRemovesMine = ev && ev.kind === 'activate' && ev.player === opp() && /destroy all spell|destroy all cards|spell\/trap .{0,30}destroy|destroy .{0,20}spell\/trap|target .{0,40}(card|spell).{0,40}destroy/i.test(ev.card.textEn || '');
    const mySetN = st.players[S.me].spells.filter((x) => x && !x.faceup).length;
    const massRm = evRemovesMine && /destroy all|destroy (?:as many|every)/i.test(ev.card.textEn || '');
    const bp = burnDeck(st) ? chainBurnAdvice(p.selects || p.chains || [], st, massRm, evRemovesMine && !massRm) : null;
    if (bp) out.push(...bp.steps);
    const rawList = p.selects || p.chains || [];
    for (const c of sel) {
      if (bp && bp.handled.has(c.code)) continue;
      const entries = rawList.filter((x) => x.code === c.code);
      const parsedEntries = entries.map((x, idx) => ({ raw: x, idx, desc: x.description ?? x.desc ?? 0, ef: effectFromDesc(c, x.description ?? x.desc ?? 0) }));
      const goodEntries = parsedEntries.filter((e) => !e.ef?.isLoss);
      if (parsedEntries.length && !goodEntries.length) continue;
      const picked = goodEntries[0] || parsedEntries[0] || { raw: {}, idx: 0, desc: 0, ef: null };
      const raw = picked.raw;
      const lossEntry = parsedEntries.find((e) => e.ef?.isLoss);
      const optHint = (targetIdx) => {
        const entry = (targetIdx != null ? parsedEntries.find((e) => e.ef && e.ef.idx === targetIdx) : null) || picked;
        if (parsedEntries.length <= 1) return entry.ef && entry.ef.pt ? ` («${esc(entry.ef.pt)}»)` : '';
        const pos = entry.idx + 1;
        const txt = entry.ef?.pt ? ` («${esc(entry.ef.pt)}»)` : '';
        const bad = lossEntry ? ` Não clique na ${lossEntry.idx + 1}ª opção${lossEntry.ef?.pt ? ` («${esc(lossEntry.ef.pt)}»)` : ''}.` : '';
        return ` — escolha a ${pos}ª opção${txt}.${bad}`;
      };
      const onMyBack = raw.location === LOC.SZONE;
      if (/would destroy (?:2|two) or more cards you control: negate/i.test(normText(c.textEn || ''))) {
        const mass = ev && ev.kind === 'activate' && ev.player === opp() && /destroy all|destroy as many/i.test(normText(ev.card.textEn || ''));
        const mine = me0 => me0.monsters.filter(Boolean).length + me0.spells.filter(Boolean).length;
        if (mass && mine(st.players[S.me]) >= 2) out.push(step('ativar', c.code, `<b>${esc(c.name)}</b>${optHint()}: nega a <b>${esc(ev.card.name)}</b> dele, que destruiria suas cartas${/stardust dragon/i.test(c.textEn) ? ', e ainda invoca Stardust Dragon do Extra' : ''}.`));
        else out.push(step('info', c.code, `<b>${esc(c.name)}</b>: guarde pra quando ele tentar destruir 2 ou mais cartas suas de uma vez.`));
        continue;
      }
      const negates = /negate the (summon|activation)|negate the summon or activation/i.test(c.textEn);
      if (negates && ev && ev.player === opp()) {
        const lp = st.players[S.me].lp;
        const half = /half your (LP|Life Points)/i.test(c.textEn) ? Math.floor(lp / 2) : 0;
        let bigWhy = '';
        if (ev.kind === 'activate' && /destroy all|destroy .{0,10}(all|every)|take control|return all/i.test(ev.card.textEn)) bigWhy = `a ${esc(ev.card.name)} dele ${/spell|trap/i.test(ev.card.textEn) && mySetN ? `destruiria ${mySetN} carta(s) sua(s)` : 'é uma jogada grande'}`;
        if (ev.kind === 'summon' && ev.card && (ev.atk > Math.max(0, ...st.players[S.me].monsters.filter((m) => m && m.faceup).map((m) => m.atk || 0)) || (Number(ev.card.type) & TYPE.SYNCHRO) || threatInfo(ev.card.code).noBattle)) bigWhy = `${esc(ev.card.name)}${ev.atk >= 0 ? ` (${ev.atk})` : ''} é mais forte que seus monstros`;
        if (bigWhy && (!half || lp - half >= 1500)) { out.push(step('ativar', c.code, `<b>${esc(c.name)}</b>: negue, ${bigWhy}.${half ? ` Custa ${half} de LP.` : ''}`)); continue; }
        out.push(step('info', c.code, `<b>${esc(c.name)}</b>: guarde pra algo maior${half ? ` (custa metade do seu LP, ${half})` : ''}.`));
        continue;
      }
      if (evRemovesMine && onMyBack && !negates && /destroy all monsters on the field/i.test(c.textEn)) {
        // vai morrer de qualquer jeito: a carta sai de graça, então só conta o que ela leva de cada lado
        const oK = st.players[opp()].monsters.filter(Boolean).length, mK = st.players[S.me].monsters.filter(Boolean).length;
        const targetsMine = /destroy (2|two) cards|target 2/i.test(ev.card.textEn || '') ? 1 : 0;
        const ok = oK > 0 && oK >= mK - targetsMine;
        out.push(step(ok ? 'ativar' : 'info', c.code, ok ? `<b>${esc(c.name)}</b>: ela vai ser destruída mesmo; ative em resposta e leve ${oK} monstro(s) dele (perde ${mK} seu(s)${targetsMine && mK ? ', mas um deles ele já ia destruir' : ''}).` : `<b>${esc(c.name)}</b>: perderia ${mK} monstro(s) seu(s) pra levar ${oK} dele. Deixe ir.`));
        continue;
      }
      // banir carta do cemitério dele em resposta a efeito que usa o cemitério (ex.: D.D. Crow)
      if (/banish|remove from play/i.test(c.textEn) && /opponent'?s (?:gy|graveyard)/i.test(c.textEn) && /discard|send this card from your hand|quick effect|during either player'?s turn/i.test(c.textEn)) {
        const oppGy = st.players[opp()].grave || [];
        const evUsesGy = ev && ev.kind === 'activate' && ev.player === opp() && (ev.fromGrave || /(?:from|in) (?:your|either|a) (?:gy|graveyard)\b|target .{0,50}in (?:your|either) (?:gy|graveyard)/i.test(ev.card?.textEn || ''));
        if (evUsesGy && oppGy.length) {
          out.push(step('ativar', c.code, `<b>${esc(c.name)}</b>: ative em resposta à <b>${esc(ev.card.name)}</b> e bana o alvo no cemitério dele pra frustrar o efeito.`));
        } else {
          out.push(step('info', c.code, `<b>${esc(c.name)}</b>: guarde pra quando ele ativar efeito que use o cemitério (reviver, buscar ou efeito no cemitério).`));
        }
        continue;
      }
      // negar ataque (Necro Gardna, Espantalho, Cyber Valley…): uma vez só, guarde pro ataque que dói
      if (/negate (the |that |the next |an? )?attack|end the battle phase/i.test(c.textEn) && !/destroy/i.test(c.textEn)) {
        if (!(ev && ev.kind === 'attack' && ev.player === opp())) { out.push(step('info', c.code, `<b>${esc(c.name)}</b>: guarde pro ataque dele.`)); continue; }
        if (isAttackBanishDraw(c)) {
          const atkEntry = parsedEntries.find((e) => e.ef && /targeted for an attack|end the battle phase/i.test(e.ef.en)) || picked;
          out.push(step('ativar', c.code, `<b>${esc(c.name)}</b>: ative agora${optHint(atkEntry.ef?.idx)} — bane ele, compra 1 carta e encerra a Battle Phase inteira.`, { desc: atkEntry.desc || 0 }));
          continue;
        }
        const opS = st.players[opp()], meS = st.players[S.me];
        const am = ev.attacker ? opS.monsters[ev.attacker.sequence] : null;
        const atk = am && am.known ? am.atk || 0 : 0;
        const tg = ev.target && ev.target.controller === S.me ? meS.monsters[ev.target.sequence] : null;
        const loses = tg ? (tg.atkPos ? atk >= (tg.atk || 0) : atk > (tg.def || 0)) : false;
        const dmg = !tg ? atk : tg.atkPos && loses ? atk - (tg.atk || 0) : !tg.atkPos && loses && am && piercing(am.code) ? atk - (tg.def || 0) : 0;
        const bigger = opS.monsters.filter((m) => m && m.known && m.faceup && m.atkPos && m !== am && (m.atk || 0) > atk && !S.attackedSeqs.has(`${opp()}:${m.seq}`));
        const lethal = dmg >= meS.lp;
        const use = lethal || (!bigger.length && (dmg >= 1000 || (loses && monValue(tg) >= 1500)));
        const what = tg ? `${loses ? `ele destruiria seu ${esc(card(tg.code).name)}` : 'seu monstro aguenta'}${dmg ? ` e você tomaria ${dmg}` : ''}` : `ataque direto de ${atk}`;
        out.push(step(use ? 'ativar' : 'info', c.code, use ? `<b>${esc(c.name)}</b>: negue agora, ${what}${lethal ? ' (seria letal)' : ''}.` : `<b>${esc(c.name)}</b>: ${what}. ${bigger.length ? `Guarde pro ataque de ${esc(card(bigger[0].code).name)} (${bigger[0].atk}).` : 'Pouco dano, guarde.'}`));
        continue;
      }
      if (evRemovesMine && onMyBack && !negates) {
        const rm = removalAdvice(c, st);
        const useful = /draw/i.test(c.textEn) || (rm && rm[1] > 0) || /gains?|special summon/i.test(c.textEn);
        out.push(step(useful ? 'ativar' : 'info', c.code, useful ? `<b>${esc(c.name)}</b>: ative <b>em resposta</b> à ${esc(ev.card.name)}. Se não ativar agora, ela é destruída sem fazer nada.${rm && rm[1] > 0 ? ' ' + rm[0] : ''}` : `<b>${esc(c.name)}</b>: vai ser destruída, mas agora ela não faz nada útil.`));
        continue;
      }
      if (isTrap(c) && /negate all (?:other )?trap (?:card )?effects on the field/i.test(c.textEn || '')) {
        const mineT = st.players[S.me].spells.filter((x) => x && x.code && x.code !== c.code && isTrap(card(x.code))).length;
        const hisTrap = ev && ev.kind === 'activate' && ev.player === opp() && isTrap(ev.card);
        const a = adviceForActivation(c, st);
        const go = !locks(st).trapLock && ((hisTrap && mineT <= 1) || (!oppTurn && a[1] >= 2 && S.phase <= 8));
        out.push(step(go ? 'ativar' : 'info', c.code, `<b>${esc(c.name)}</b>: ${go && hisTrap ? `ative em resposta: a <b>${esc(ev.card.name)}</b> dele fica sem efeito, e as próximas armadilhas também.` : go ? a[0] : 'guarde pra quando ele ativar uma armadilha, ou pro seu turno antes de atacar.'}`));
        continue;
      }
      const own = ownTrigger(c, st, raw);
      if (own) { out.push(step(own[0] ? 'ativar' : 'info', c.code, `<b>${esc(c.name)}</b>: ${own[1]}`)); continue; }
      const pu = pumpInfo(c) ? pumpAdvice(c, st) : damageStepPump(c, st);
      if (pu) { out.push(step(pu[1] > 0 ? 'ativar' : 'info', c.code, `<b>${esc(c.name)}</b>: ${pu[0]}`)); continue; }
      let why = '';
      if (ev && ev.player === opp()) {
        if (ev.kind === 'attack' && textHas(c, /declares an attack|attacking monster|attack declaration|negate the attack/i)) why = `ele declarou ataque${attackerTxt}. É a hora.`;
        else if (ev.kind === 'summon' && textHas(c, /summons? a monster|is (normal |flip |special )?summoned/i)) why = `ele invocou ${esc(ev.card.name)}${ev.atk >= 0 ? ` (${ev.atk})` : ''}. É a hora.`;
        else if (ev.kind === 'activate' && (textHas(c, /negate the activation/i) || (isMonster(ev.card) && textHas(c, /negate .{0,30}(monster effect|effect monster|activation of an? (effect )?monster)/i)))) why = `nega o ${esc(ev.card.name)} que ele ativou.`;
      }
      const opH = st.players[opp()].handSize || 0;
      if (!why && /if your opponent has 4 or more cards in (their|his) hand/i.test(c.textEn)) {
        if (opH >= 4) why = oppTurn && S.phase <= 2 ? `ele tem ${opH} cartas na mão e ainda não jogou: use agora e tire um monstro da mão dele.` : `ele tem ${opH} cartas na mão: dá pra usar e tirar um monstro.`;
        else { out.push(step('info', c.code, `<b>${esc(c.name)}</b>: ele tem só ${opH} carta(s) na mão, precisa de 4.`)); continue; }
      }
      const oppSet = st.players[opp()].spells.filter((x) => x && !x.faceup).length;
      if (!why && /spell\/trap (card )?on the field; destroy|destroy 1 spell/i.test(c.textEn)) {
        if (!oppSet) { out.push(step('info', c.code, `<b>${esc(c.name)}</b>: ele não tem carta baixada. Guarde.`)); continue; }
        if (oppTurn && S.phase === 512) why = `fim do turno dele: destrua a carta baixada dele (${oppSet}).`;
        else if (!oppTurn && S.phase === 4) why = `destrua a carta baixada dele antes de atacar.`;
      }
      if (!why && oppTurn && S.phase === 512 && textHas(c, /draw/i)) why = 'fim do turno dele, bom momento.';
      if (!why) { const rm = removalAdvice(c, st); if (rm && rm[1] >= 2.5) why = rm[0]; else if (rm && rm[1] > 0 && oppTurn && S.phase === 512) why = 'fim do turno dele: ' + rm[0]; }
      out.push(why ? step('ativar', c.code, `<b>${esc(c.name)}</b>: ${why}`) : step('info', c.code, `<b>${esc(c.name)}</b> pode ser ativada, mas sem motivo forte agora. Normalmente é melhor esperar.`));
    }
    return out;
  }

  // O que a carta que ELE ativou faz com você (só cartas já reveladas)
  function impactOf(c) {
    const t = c.nameEn ? (S.byCode.get(c.code) || {}).desc || '' : '';
    const r = [];
    const has = (re) => re.test(t);
    if (has(/destroy all (your opponent's |)attack position monsters/i)) r.push('destrói seus monstros em posição de ataque');
    else if (has(/destroy all monsters/i)) r.push('destrói todos os monstros do campo');
    else if (has(/destroy all spells? (and|&) traps?|destroy all spell and trap/i)) r.push('destrói magias e armadilhas');
    else if (has(/destroy (1|one|up to \d) (card|monster|spell|trap|face-up|face-down|target)|destroy that target|destroy it/i)) r.push('destrói carta sua');
    if (has(/take control|gain control/i)) r.push('pega um monstro seu');
    if (has(/negate (the|its|that) (activation|attack|summon|effect)/i)) r.push('nega uma jogada');
    if (has(/banish/i) && !r.length) r.push('bane carta');
    if (has(/return (it|that target|1 .*?) to the (owner's )?hand/i)) r.push('devolve carta pra mão');
    if (has(/change .*?(face-down|to face-down defense)/i)) r.push('vira monstro pra baixo');
    if (has(/inflict \d+ damage|inflict damage/i)) r.push('causa dano');
    if (has(/special summon/i)) r.push('invoca monstro');
    if (has(/draw (\d|1|2|a) cards?/i)) r.push('compra cartas');
    if (has(/add .* from (your|his) deck to (your|his) hand/i)) r.push('busca carta no deck');
    if (has(/gains? \d+ atk|equip/i)) r.push('fortalece monstro dele');
    if (has(/cannot attack|attack.*negate|end the battle phase/i)) r.push('trava seu ataque');
    return r;
  }
  function oppActSteps() {
    if (S.me == null) return [];
    return S.acts.filter((a) => a.player === opp()).slice(-2).reverse().map((a) => {
      const c = card(a.code);
      const imp = impactOf(c);
      const txt = c.text.length > 260 ? c.text.slice(0, 257) + '…' : c.text;
      return step('ele', c.code, `<b>${esc(c.name)}</b> (${esc(kindLabel(c))})${imp.length ? `: <b>${imp.join(', ')}</b>.` : '.'}<div class="eff">${esc(txt)}</div>`);
    });
  }

  // passe final: tira contradições entre passos (vale pra qualquer deck)
  // reservedCodes: contagem de cópias. Cada passo declara o que gasta (meta.use). Um passo só fica se todas
  // as cópias que ele pede ainda estão livres no turno; quem vem antes na prioridade ganha, o resto cai.
  // Mão e campo são contados à parte. Sem mão conhecida (lado não confirmado) não reserva nada.
  function coherence(steps, st) {
    const P = st && S.me != null ? st.players[S.me] : null;
    const total = { hand: null, field: new Map() };
    if (P) {
      if (P.hand) { total.hand = new Map(); for (const h of P.hand) if (h && h.code) total.hand.set(h.code, (total.hand.get(h.code) || 0) + 1); }
      for (const x of [...P.monsters, ...P.spells]) if (x && x.code && x.known !== false) total.field.set(x.code, (total.field.get(x.code) || 0) + 1);
    }
    const copies = (zone, code) => (zone === 'hand' ? (total.hand ? total.hand.get(code) || 0 : Infinity) : total.field.get(code) || 0);
    const taken = { hand: new Map(), field: new Map() };
    const hasLethal = steps.some((x) => x.kind === 'letal');
    const noAtk = new Set(steps.filter((x) => x.noAtk != null).map((x) => x.noAtk));
    const hasBlocksNS = steps.some((x) => x && x.blocksNS);
    const seen = new Set();
    const kept = new Array(steps.length);
    // ordem de decisão: letal primeiro (é o plano completo, ganha as cópias), guardar por último (só sobra se a cópia não foi gasta)
    const rank = (x) => (x.kind === 'letal' ? 0 : x.kind === 'guardar' ? 2 : 1);
    const order = steps.map((_, i) => i).sort((a, b) => rank(steps[a]) - rank(steps[b]) || a - b);
    for (const i of order) {
      const x = steps[i];
      // especial que proíbe Normal Summon/Set no turno (ex.: Lava Golem) impede invocar/baixar monstro junto
      if (hasBlocksNS && !x.blocksNS && (x.kind === 'invocar' || (x.kind === 'baixar' && x.isNS))) continue;
      // atacar um alvo que outro passo manda não atacar (alvo por seq, não por nome)
      if (x.kind === 'atacar' && x.alvo != null && noAtk.has(x.alvo)) continue;
      // guardar: cai se a última cópia na mão já foi gasta por um passo que ficou
      if (x.kind === 'guardar' && x.code && copies('hand', x.code) - (taken.hand.get(x.code) || 0) <= 0) continue;
      // efeito que deixa só um monstro atacar num turno que já é letal sem ele
      if (hasLethal && x.solo && !x.lethal) { kept[i] = step('info', x.code, x.html.replace(/^Efeito de/, 'Não precisa: efeito de')); continue; }
      // reservedCodes: cópias que este passo consome
      const want = new Map();
      if (!x.alt) for (const u of x.use || []) want.set(u.zone + ':' + u.code, (want.get(u.zone + ':' + u.code) || 0) + 1);
      let ok = true;
      for (const [k, n] of want) {
        const [zone, code] = [k.slice(0, k.indexOf(':')), Number(k.slice(k.indexOf(':') + 1))];
        if (copies(zone, code) - (taken[zone].get(code) || 0) < n) { ok = false; break; }
      }
      if (!ok) continue;
      for (const [k, n] of want) {
        const [zone, code] = [k.slice(0, k.indexOf(':')), Number(k.slice(k.indexOf(':') + 1))];
        taken[zone].set(code, (taken[zone].get(code) || 0) + n);
      }
      // repetido
      const key = x.kind + '|' + x.code + '|' + x.html.replace(/<[^>]+>/g, '').slice(0, 60);
      if (seen.has(key)) continue;
      seen.add(key);
      kept[i] = x;
    }
    return kept.filter(Boolean);
  }
  // filtro final de "não piorar": derruba ou rebaixa qualquer sugestão que viole invariantes de segurança ou o prompt do motor
  function safetyFilter(steps, st, p) {
    if (!steps || !steps.length || !st || !trusted() || !p) return steps;
    const me = st.players[S.me], op = st.players[opp()];
    const hasLethal = steps.some((x) => x.kind === 'letal');
    const ev = S.lastEvent;
    const evRemovesMine = ev && ev.kind === 'activate' && ev.player === opp() && /destroy all spell|destroy all cards|spell\/trap .{0,30}destroy|destroy .{0,20}spell\/trap|target .{0,40}(card|spell).{0,40}destroy/i.test(ev.card?.textEn || '');
    const ak = p.type === MSG.SEL_CHAIN ? attackCtx(st) : null;
    const oppAtkNow = op.monsters.filter((m) => m && m.known && m.faceup && m.atkPos).reduce((s, m) => s + (m.atk || 0), 0);
    const myMonCount = me.monsters.filter(Boolean).length;
    const hasCode = (arr, code) => Array.isArray(arr) && arr.some((x) => x && x.code === code);
    const out = [];
    for (const s of steps) {
      if (!s) continue;
      // 1) ação sugerida precisa existir no prompt que o motor liberou
      if (s.code && p.type === MSG.SEL_IDLE) {
        const c = card(s.code);
        if (s.kind === 'invocar' && Array.isArray(p.summons) && !hasCode(p.summons, s.code)) continue;
        if (s.kind === 'especial' && Array.isArray(p.special_summons) && !hasCode(p.special_summons, s.code)) continue;
        if ((s.kind === 'virar' || s.kind === 'defesa') && Array.isArray(p.pos_changes) && !hasCode(p.pos_changes, s.code)) continue;
        if (s.kind === 'baixar' && isMonster(c) && Array.isArray(p.monster_sets) && !hasCode(p.monster_sets, s.code)) continue;
        if (s.kind === 'baixar' && !isMonster(c) && Array.isArray(p.spell_sets) && !hasCode(p.spell_sets, s.code)) continue;
        if (s.kind === 'ativar' && Array.isArray(p.activates) && !hasCode(p.activates, s.code) && !hasCode(p.special_summons, s.code)) continue;
      }
      if (s.code && s.kind === 'ativar' && p.type === MSG.SEL_CHAIN) {
        const list = p.selects || p.chains;
        if (Array.isArray(list) && !hasCode(list, s.code)) continue;
      }
      // 2) nunca sugerir ativação mapeada para um efeito prejudicial (isLoss)
      if (s.kind === 'ativar' && s.code && s.desc) {
        const ef = effectFromDesc(card(s.code), s.desc);
        if (ef && ef.isLoss) continue;
      }
      // 3) não esvaziar o próprio campo de monstros na Main quando o ATK dele já passa do seu LP (sem letal e sem limpar a ameaça)
      if (!hasLethal && p.type === MSG.SEL_IDLE && s.kind === 'ativar' && s.code && myMonCount > 0 && oppAtkNow >= me.lp) {
        const c = card(s.code);
        const losesMine = isBanishTwoDraw(c) ? 2 : (s.use || []).filter((u) => u.zone === 'field' && (u.role === 'tributo' || u.role === 'banir')).length;
        const clearsOpp = /destroy all (?:face-up )?monsters|banish all/i.test(normText(c.textEn || '')) || !!removalInfo(c);
        const addsMine = steps.some((x) => x.kind === 'invocar' || x.kind === 'especial' || (x.kind === 'baixar' && x.code && isMonster(card(x.code))));
        if (losesMine > 0 && myMonCount - losesMine <= 0 && !clearsOpp && !addsMine) {
          out.push(step('info', s.code, `<b>${esc(c.name)}</b>: não vale ativar agora — deixaria seu campo vazio enquanto os ataques dele (${oppAtkNow}) passam do seu LP (${me.lp}).`));
          continue;
        }
      }
      // 4) reação a ataque: não desperdiçar resposta em ataque irrelevante nem usar "cannot declare an attack" no ataque já declarado
      if (!hasLethal && !evRemovesMine && p.type === MSG.SEL_CHAIN && ak && s.kind === 'ativar' && s.code) {
        const c = card(s.code), b = burnInfo(c);
        if (b.noAtkDecl && !b.noBattleDmg) {
          const otherAtk = op.monsters.filter((m) => m && m.known && m.faceup && m.atkPos && m !== ak.am && !S.attackedSeqs.has(`${opp()}:${m.seq}`)).reduce((acc, m) => acc + (m.atk || 0), 0);
          if (otherAtk < 1000) {
            out.push(step('info', s.code, `<b>${esc(c.name)}</b>: não para o ataque que já foi declarado (${ak.dmg} de dano). Ative antes da Battle Phase dele.`));
            continue;
          }
        }
        const isAtkResp = !!(b.reflect || b.swap || (b.stall && !b.any));
        const killsOpp = (b.reflect && ak.atk >= op.lp) || (b.swap && ak.dmg >= op.lp);
        const savesBigMon = ak.loses && ak.tg && monValue(ak.tg) >= 1500;
        if (isAtkResp && !killsOpp && !savesBigMon && ak.dmg < 1000 && ak.dmg < me.lp && me.lp - ak.dmg > 3000) {
          out.push(step('info', s.code, `<b>${esc(c.name)}</b>: ataque pequeno (${ak.dmg} de dano); guarde pra um golpe maior.`));
          continue;
        }
      }
      out.push(s);
    }
    return out;
  }
  function suggestions(st) {
    const base = safetyFilter(coherence(suggestionsCore(st), st), st, S.prompt);
    return S.over != null ? base : [...oppActSteps(), ...knownSteps(st, base)];
  }
  const listCards = (pairs) => pairs.map(([c, n]) => `${n > 1 ? `${n}× ` : ''}<b>${esc(card(c).name)}</b>`).join(', ');
  const countCodes = (codes) => { const g = new Map(); for (const c of codes) g.set(c, (g.get(c) || 0) + 1); return [...g]; };
  // no seu turno, junta às sugestões o que você já viu da mão e do deck dele
  function knownSteps(st, items) {
    const p = S.prompt;
    if (!trusted() || S.turnPlayer !== S.me || !p || (p.type !== MSG.SEL_IDLE && p.type !== MSG.SEL_BATTLE)) return items;
    const K = known(st), op = st.players[opp()];
    if (!K.hand.length && !K.late.length) return items;
    let out = items.slice();
    const add = [];
    for (const [code] of countCodes(K.hand)) {
      const c = card(code), t = normText(c.textEn);
      if (!handEffect(c) || !/damage step/i.test(t)) continue;
      const fix = t.match(/gains? (\d+) ATK/i), eq = /gains? ATK equal to the ATK of the opponent'?s monster/i.test(t);
      if (!fix && !eq) continue;
      const arche = (t.match(/your "([^"]+)" monster/i) || [])[1], attr = (t.match(/when (?:a|an|your) (LIGHT|DARK|EARTH|WATER|FIRE|WIND|DIVINE) monster/i) || [])[1];
      const who = op.monsters.filter((x) => x && x.known && x.faceup && x.atkPos && (!arche || inArche(x.code, arche)) && (!attr || attrName(x.code) === attr.toUpperCase()));
      if (!who.length || !out.some((s) => s.kind === 'atacar' || s.kind === 'letal')) continue;
      // ataque que essa carta vira contra você: não manda fazer
      const bad = new Set(out.filter((x) => { const t = x.kind === 'atacar' && x.alvo != null && !x.use && !x.semBatalha && who.find((y) => y.seq === x.alvo); return t && (eq || x.atk <= t.atk + +fix[1]); }));
      const names = [...new Set([...bad].map((x) => x.alvo))].map((q) => `<b>${esc(card(who.find((y) => y.seq === q).code).name)}</b>`);
      add.push(step('aviso', code, `Você viu <b>${esc(c.name)}</b> na mão dele: na batalha ela dá ${eq ? 'o ATK do seu monstro' : `+${fix[1]} de ATK`} pro monstro dele. ${names.length ? `Não ataque ${names.join(' nem ')}: você perderia o seu monstro.` : 'Conte com isso antes de atacar.'}`));
      if (bad.size) {
        out = out.filter((x) => !bad.has(x) && x.kind !== 'letal' && !(x.kind === 'depois' && x.who)); // o campo dele não fica mais limpo
        if (!out.some((x) => x.kind === 'atacar')) out = out.map((x) => (x.kind === 'depois' && /^Depois vá pra Batalha/.test(x.html) ? { ...x, html: NO_ATK } : x));
      } else out = out.map((x) => (x.kind === 'letal' ? { ...x, kind: 'depois', html: `${x.html} Só fecha se ele não usar <b>${esc(c.name)}</b>.` } : x));
    }
    if (K.hand.length) add.push(step('info', 0, `${K.loose ? 'Na mão dele ou baixadas' : 'Na mão dele'}, você já viu: ${listCards(countCodes(K.hand))}.`));
    const sets = K.late.filter((e) => e.l === LOC.SZONE);
    const can = sets.length ? [...K.deck.filter(() => sets.some((e) => e.deck)), ...countCodes(sets.some((e) => e.hand) ? K.hand : [])].filter(([c]) => isTrap(card(c)) || (card(c).type & TYPE.QUICK)) : [];
    if (can.length) {
      const g = new Map();
      for (const [c, n] of can) g.set(c, (g.get(c) || 0) + n);
      // primeiro as que param ataque, depois as que mexem no campo
      const w = (c) => (/declares an attack/i.test(card(c).textEn) ? 2 : /destroy|banish|negate/i.test(card(c).textEn) ? 1 : 0);
      const top = [...g].sort((a, b) => w(b[0]) - w(a[0]) || b[1] - a[1]);
      add.push(step(w(top[0][0]) ? 'aviso' : 'info', top[0][0], `${sets.length > 1 ? `${sets.length} baixadas dele entraram` : '1 baixada dele entrou'} depois que você viu as cartas. Pelo que você viu, pode ser: ${listCards(top.slice(0, 5))}${top.length > 5 ? ` e mais ${top.length - 5}` : ''}.`));
    }
    const i = out.findIndex((s) => s.kind === 'aviso');
    out.splice(i < 0 ? out.length : i, 0, ...add);
    return out;
  }
  function suggestionsCore(st) {
    if (!trusted()) return [...(S.meNote ? [step('aviso', 0, S.meNote)] : []), step('info', 0, 'Descobrindo qual lado é o seu (faça sua jogada ou escolha abaixo). Até lá não mostro nada da mão.')];
    if (S.over != null) return [step(S.over === S.me ? 'letal' : 'info', 0, S.over === S.me ? 'Você venceu!' : 'Fim de jogo.')];
    const p = S.prompt;
    if (!p) return [step('info', 0, S.turnPlayer === S.me ? 'Esperando o jogo…' : 'Turno do oponente. Eu aviso quando você puder responder.')];
    if (p.type === MSG.SEL_IDLE) return adviceIdle(st, p);
    if (p.type === MSG.SEL_BATTLE) {
      const atk = attackersFrom(p);
      return atk.length ? planBattle(st, atk) : [step('info', 0, 'Nenhum monstro pode atacar agora. Vá pra Main 2.')];
    }
    if (p.type === MSG.SEL_CHAIN) return adviceChain(st, p) || [step('info', 0, 'Nada pra responder agora.')];
    if (p.type === MSG.SEL_EFFECTYN || p.type === MSG.SEL_YESNO) {
      const c = p.code ? card(p.code) : null;
      if (c && /send 1 .{0,40}monster from your deck to the (gy|graveyard)/i.test(c.textEn || '')) {
        const me = st.players[S.me];
        const dk = (me.deck || []).map(card).filter(isMonster);
        const good = dk.find((x) => /place (?:1|one) card from your hand on (?:the )?top of (?:your |the )?deck/i.test(x.textEn || '')) || dk.find((x) => reviveNames0(st).has(x.nameEn)) || dk.find((x) => graveEffect(x));
        if (good) return [step('ativar', c.code, `<b>Sim</b>: ative ${esc(c.name)} e mande <b>${esc(good.name)}</b> do deck pro cemitério, lá ele tem uso.`)];
      }
      const own = c && ownTrigger(c, st);
      if (own) return [step(own[0] ? 'ativar' : 'info', c.code, `<b>${own[0] ? 'Sim' : 'Não'}</b>: ${own[1]}`)];
      if (c && /add .{0,80}from your deck to your hand|draw/i.test(c.textEn || '')) return [step('ativar', c.code, `<b>Sim</b>: ${esc(c.name)} te dá carta a mais.`)];
      return [step('info', c ? c.code : 0, c ? `Efeito de <b>${esc(c.name)}</b>: em geral vale ativar, é efeito seu.` : 'Decisão sim/não: leia a carta na aba Cartas.')];
    }
    if (S.synchro && [MSG.SEL_CARD, MSG.SEL_SUM, MSG.SEL_UNSELECT, MSG.SEL_TRIBUTE].includes(p.type)) return materialAdvice(st, p);
    if (p.type === MSG.SEL_TRIBUTE) return tributeAdvice(st, p);
    if (p.type === MSG.SEL_OPTION) {
      const c = S.myAct ? card(S.myAct) : null;
      const b = c ? burnInfo(c) : {};
      const optDefs = Array.isArray(p.options) ? p.options.map((d, i) => ({ i: i + 1, d, ef: c ? effectFromDesc(c, d) : null })) : [];
      const optPick = (re) => optDefs.find((o) => o.ef && (re.test(o.ef.en) || re.test(normText(o.ef.en))));
      const optFmt = (o, fallback) => (o && o.ef ? `a <b>${o.i}ª opção</b> («${esc(o.ef.pt)}»)` : fallback);
      if (c && b.fixed && b.heal) {
        const me = st.players[S.me], op = st.players[opp()];
        const ak = attackCtx(st);
        const dmgOpt = optPick(/inflict \d+ damage/i);
        const healOpt = optPick(/gain \d+ lp/i);
        if (op.lp <= b.fixed) return [step('letal', c.code, `<b>${esc(c.name)}</b>: escolha ${optFmt(dmgOpt, `causar <b>${b.fixed} de dano</b>`)} — fecha o jogo (ele tem ${op.lp} LP).`)];
        if ((ak && ak.dmg >= me.lp && me.lp + b.heal > ak.dmg) || me.lp <= 2000) return [step('ativar', c.code, `<b>${esc(c.name)}</b>: escolha ${optFmt(healOpt, `<b>ganhar ${b.heal} de LP</b>`)} — você está com ${me.lp} LP e precisa sobreviver.`)];
        return [step('ativar', c.code, `<b>${esc(c.name)}</b>: escolha ${optFmt(dmgOpt, `causar <b>${b.fixed} de dano</b>`)} nele (seu LP está seguro em ${me.lp}).`)];
      }
      if (c && isBanishTwoDraw(c)) {
        const lossOpt = optDefs.find((o) => o.ef && o.ef.isLoss);
        const loss = (lossOpt && lossOpt.ef.pt) || lossBullet(c);
        const avoid = loss ? ` <b>Não</b> escolha ${lossOpt ? `a ${lossOpt.i}ª opção (` : ''}«${esc(loss)}»${lossOpt ? ')' : ''}.` : '';
        if (S.lastEvent && S.lastEvent.kind === 'attack') {
          const atkOpt = optPick(/targeted for an attack/i);
          return [step('ativar', c.code, `<b>${esc(c.name)}</b>: escolha ${optFmt(atkOpt, `«${esc(bulletPt(c, /targeted for an attack/i) || 'banir, comprar 1 e encerrar a Battle Phase')}»`)}.${avoid}`)];
        }
        const drawOpt = optPick(/banish both.{0,40}draw 2/i);
        return [step('ativar', c.code, `<b>${esc(c.name)}</b>: escolha ${optFmt(drawOpt, `«${esc(bulletPt(c, /banish both.{0,40}draw 2/i) || 'banir os dois e comprar 2')}»`)}.${avoid}`)];
      }
      if (c && optDefs.some((o) => o.ef)) {
        const good = optDefs.find((o) => o.ef && !o.ef.isLoss);
        const bad = optDefs.find((o) => o.ef && o.ef.isLoss);
        if (good) return [step('info', c.code, `<b>${esc(c.name)}</b>: prefira ${optFmt(good, '')}.${bad ? ` <b>Não</b> escolha a ${bad.i}ª opção («${esc(bad.ef.pt)}»): só perde carta.` : ''}`)];
      }
      return [step('info', c ? c.code : 0, c ? `Escolha o efeito de <b>${esc(c.name)}</b> na tela do jogo.` : 'Escolha na tela do jogo.')];
    }
    if (p.type === MSG.SEL_CARD || p.type === MSG.SEL_UNSELECT || p.type === MSG.SEL_SUM) { const r = selectAdvice(st, p); if (r) return r; }
    if (p.type === MSG.SEL_POSITION) return positionAdvice(st, p);
    return [step('info', 0, 'Escolha na tela do jogo.')];
  }

  // ---------- telas de escolha ----------
  const fieldMon = (st, x) => x && x.location === LOC.MZONE ? (st.players[x.controller] || {}).monsters?.[x.sequence] : null;
  function tributeAdvice(st, p) {
    const cand = (p.selects || p.cards || []).map((x) => ({ x, m: fieldMon(st, x) || { code: x.code, atk: card(x.code).atk, faceup: true } }));
    if (!cand.length) return [step('info', 0, 'Escolha o tributo na tela do jogo.')];
    const need = Math.max(1, p.min || 1);
    const tribVal = (m) => monValue(m) - (isSearchOnFieldGY(card(m.code)) ? 1200 : 0) + (threatInfo(m.code).noBattle ? 2000 : 0);
    const ranked = cand.slice().sort((a, b) => tribVal(a.m) - tribVal(b.m));
    const pick = ranked.slice(0, need);
    return pick.map((c) => {
      const cc = card(c.x.code);
      const why = isSearchOnFieldGY(cc) ? 'quando vai pro cemitério, busca outro monstro no deck' : graveEffect(cc) ? 'tem efeito no cemitério, então ir pra lá é bom' : `é o que faz menos falta (${c.m.atk ?? cc.atk} ATK)`;
      return step('material', cc.code, `Tribute <b>${esc(cc.name)}</b>: ${why}.`);
    }).concat(ranked.length > need ? [step('info', 0, `Não tribute ${ranked.slice(-1).map((c) => `<b>${esc(card(c.x.code).name)}</b>`).join('')}, é o mais valioso.`)] : []);
  }

  function selectAdvice(st, p) {
    const cand = [...(p.selects_must || []), ...(p.selects || p.cards || []), ...(p.select_cards || [])];
    if (cand.length < 2) return null;
    const me = st.players[S.me], op = st.players[opp()];
    // 1) escolher do deck (Shura, Redemoinho Negro, Sangan…): no deck de queima escolhe por papel; nos demais, Regulador/ATK
    if (cand.every((x) => x.controller === S.me && x.location === LOC.DECK)) {
      const toGY = S.myAct && /from your (main )?deck to the (gy|graveyard)/i.test(card(S.myAct).textEn || '');
      if (burnDeck(st) && !toGY) {
        const race = lpRace(st);
        const hasFader = (me.hand || []).some((h) => isHandTrapOnly(card(h.code)));
        const myMonsN = me.monsters.filter(Boolean).length;
        const myHandN = (me.hand || []).length;
        const oppHandN = op.handSize || 0;
        const scored = [...new Map(cand.map((x) => [x.code, card(x.code)])).values()].map((c) => {
          let sc = 0, why = 'ajuda a segurar o jogo';
          if (isHandTrapOnly(c)) { sc = (!hasFader && (me.lp <= 3500 || race.turnsToDie <= 2)) ? 5000 : (!hasFader ? 3200 : 1200); why = 'fica na mão pra segurar ataque direto e encerrar a Battle Phase inteira'; }
          else if (isHandResetFlip(c)) { sc = myHandN <= 2 && oppHandN >= 3 ? 4200 : 1500; why = 'renova sua mão pra 5 cartas quando virar (baixe as armadilhas antes)'; }
          else if (threatInfo(c.code).noBattle) { sc = !myMonsN ? 3800 : 2400; why = 'barreira que não morre em batalha (e dá 1000 de dano se atacado virado pra baixo)'; }
          else if (isAttackBanishDraw(c)) { sc = 3000; why = 'entra em ataque pra comprar 1 e encerrar a Battle Phase (ou comprar 2 com outro monstro)'; }
          else sc = cardPower(c, st);
          return { c, sc, why };
        }).sort((a, b) => b.sc - a.sc);
        const b = scored[0];
        return [step('material', b.c.code, `Pegue <b>${esc(b.c.name)}</b>: ${b.why}.`)];
      }
      const myLv = me.monsters.filter((m) => m && m.faceup).map((m) => m.level || card(m.code).level);
      const extraLv = new Set((me.extra || []).map((e) => Number((S.byCode.get(e) || {}).level) & 0xff));
      const strikers = !toGY && ((me.hand || []).some((h) => equipInfo(h.code)) || cand.some((x) => multiAtk(x.code).special || nsFromHand(card(x.code))));
      // puxado do deck no turno dele e ele ainda tem quem ataque: entra quem se troca por outro, não o que você quer guardar
      const act1 = S.myAct ? card(S.myAct) : null;
      const midOppBattle = !toGY && S.turnPlayer === opp() && inBattle(S.phase) && act1 && /special summon 1 [^.]*from your deck/i.test(normText(act1.textEn))
        ? op.monsters.filter((m) => m && m.faceup && m.atkPos && !S.attackedSeqs.has(`${opp()}:${m.seq}`)).sort((a, b) => (b.atk || 0) - (a.atk || 0)) : [];
      const floats = (c) => /when this card is destroyed by battle.{0,60}special summon 1 [^.]*from your deck/i.test(normText(c.textEn));
      if (midOppBattle.length) {
        const big = midOppBattle[0].atk || 0;
        const b = [...new Set(cand.map((x) => x.code))].map(card).filter(isMonster).sort((x, y) => ((y.atk > big ? 9000 : 0) + (floats(y) ? 5000 : 0) + (y.atk || 0)) - ((x.atk > big ? 9000 : 0) + (floats(x) ? 5000 : 0) + (x.atk || 0)))[0];
        if (b) return [step('material', b.code, `Pegue <b>${esc(b.name)}</b>: ele ainda pode atacar com ${esc(card(midOppBattle[0].code).name)} (${big})${b.atk > big ? ', e este aguenta' : floats(b) ? ', e se este morrer ele puxa outro do deck' : ', e este é o que toma menos dano'}.`)];
      }
      const scored = [...new Map(cand.map((x) => [x.code, card(x.code)])).values()].map((c) => {
        const tuner = isTuner(c.code);
        const sync = tuner && myLv.some((l) => extraLv.has(l + c.level));
        const rv = reviveTarget(c);
        const rvReady = rv && me.grave.some((g) => card(g).nameEn === rv);
        const plague = /place (?:1|one) card from your hand on (?:the )?top of (?:your |the )?deck/i.test(c.textEn || '');
        const fromGY = /special summon this card (?:\(from your hand or (?:gy|graveyard)\)|from your hand or (?:gy|graveyard)|from your (?:gy|graveyard))/i.test(c.textEn || '');
        const gyBonus = toGY ? (rvReady ? 6000 : rv ? 1500 : plague ? 2500 : gyTrigger(c) ? 2400 : fromGY ? 2200 : graveEffect(c) ? 1800 : 0) + (isMonster(c) ? 0 : -500) : 0;
        return { c, sync, tuner, rvReady, toGY, sc: gyBonus + (sync ? 3000 : tuner ? 500 : 0) + (handEffect(c) ? -400 : 0) + (toGY ? 0 : strikers && isMonster(c) ? strikeValue(c, st) : cardPower(c, st)) };
      }).sort((a, b) => b.sc - a.sc);
      const b = scored[0];
      const why = b.rvReady ? `ele vai pro cemitério e traz de volta o ${esc(card(me.grave.find((g) => card(g).nameEn === reviveTarget(b.c))).name)} que já está lá` : b.toGY && /place (?:1|one) card from your hand/i.test(b.c.textEn) ? 'Regulador que volta do cemitério devolvendo uma carta ruim da mão pro topo do deck' : b.toGY && /special summon this card .{0,30}(gy|graveyard)/i.test(b.c.textEn || '') ? 'no cemitério ele pode voltar pro campo pelo próprio efeito' : b.toGY && reviveTarget(b.c) ? `no cemitério ele traz o ${esc(reviveTarget(b.c))} de volta quando sair do campo` : b.toGY && gyTrigger(b.c) ? 'o efeito dele ativa assim que chega no cemitério' : b.toGY ? 'é o que rende mais no cemitério' : b.sync ? `é Regulador: com ele em campo dá pra fazer Sincro (nível ${b.c.level} + o seu monstro)` : b.tuner ? 'é Regulador, abre Sincro nos próximos turnos' : equipInfo(b.c.code) ? `é o equipamento que dá mais ATK com o seu campo agora (+${cardPower(b.c, st) - 1300 + (equipInfo(b.c.code).banishes ? 200 : 0)})` : strikers && multiAtk(b.c.code).perEquip ? 'com os equipamentos da sua mão ele ataca várias vezes' : strikers && multiAtk(b.c.code).n > 1 ? `ataca ${multiAtk(b.c.code).n} vezes por turno` : strikers && nsFromHand(b.c) && strikeValue(b.c, st) > (b.c.atk || 0) ? 'quando você invoca, ele traz outro monstro da sua mão' : isMonster(b.c) ? `o monstro mais forte pra agora (${b.c.atk} ATK)` : 'é a carta que mais muda o jogo agora';
      const out = [step('material', b.c.code, `Pegue <b>${esc(b.c.name)}</b>: ${why}.`)];
      const kept = scored.find((x) => handEffect(x.c));
      if (kept && kept !== b) out.push(step('info', kept.c.code, `<b>${esc(kept.c.name)}</b> rende mais na mão (efeito da mão); deixe no deck pra comprar depois.`));
      return out;
    }
    const act0 = S.myAct ? card(S.myAct) : null;
    // 1a) em quem equipar: o que rende mais dano com ela
    const ei0 = act0 && equipInfo(act0.code);
    if (ei0 && cand.every((x) => x.location === LOC.MZONE)) {
      const opts = cand.filter((x) => x.controller === S.me).map((x) => ({ x, m: fieldMon(st, x) })).filter((o) => o.m && o.m.faceup);
      if (!opts.length) return null;
      const more = (me.hand || []).filter((h) => equipInfo(h.code)).length; // outros que ainda vêm: Ben Kei ganha mais com cada um
      const val = (o) => {
        const pr = projectState(st, []);
        const on = pr.players[S.me].spells.some((z) => z && z.faceup && z.code === act0.code && !(S.equips || []).some((e) => ((me.spells || [])[e.eq.sequence] || {}).code === act0.code));
        const m = withEquips(pr, [{ code: act0.code, from: on ? 'szone' : 'hand' }], o.m.seq).players[S.me].monsters.find((z) => z && z.seq === o.m.seq);
        const ma = multiAtk(m.code), used = S.attackCount.get(`${S.me}:${m.seq}`) || 0;
        const n = Math.max(0, ma.n + ma.perEquip * (m.eqs.length + more) - used);
        return { o, atk: m.atk, n: ma.n + ma.perEquip * m.eqs.length, v: (o.m.atkPos ? 1 : 0.5) * m.atk * Math.max(n, 0.5) };
      };
      const b = opts.map(val).sort((p1, p2) => p2.v - p1.v)[0];
      return [step('material', b.o.m.code, `Equipe <b>${esc(act0.name)}</b> em <b>${esc(card(b.o.m.code).name)}</b>: fica com ${b.atk} de ATK${b.n > 1 ? ` e ${b.n} ataques` : ''}.`)];
    }
    // 1a2) efeito que invoca ou baixa carta da mão: escolhe a melhor, não a pior
    if (act0 && cand.every((x) => x.controller === S.me && x.location === LOC.HAND)) {
      const t0 = normText(act0.textEn);
      if (/special summon 1 [^.;]{0,60}from your hand/i.test(t0) && !/discard|send 1 [^.;]{0,30}from your hand|from your hand to the/i.test(t0)) {
        const b = [...new Set(cand.map((x) => x.code))].map(card).filter(isMonster).sort((p1, p2) => strikeValue(p2, st, true) - strikeValue(p1, st, true))[0];
        if (b) { const ma = multiAtk(b.code); return [step('material', b.code, `Traga <b>${esc(b.name)}</b> (${b.atk})${ma.perEquip ? ': cada equipamento nele dá +1 ataque' : ma.n > 1 ? `: ataca ${ma.n} vezes por turno` : ': é o que mais rende em campo agora'}.`)]; }
      }
      if (/set 1 spell\/trap from your hand/i.test(t0)) {
        const b = [...new Set(cand.map((x) => x.code))].map(card).map((c) => ({ c, r: trapRelevance(c, st) })).sort((p1, p2) => ((isTrap(p2.c) || Number(p2.c.type) & TYPE.QUICK ? p2.r[0] : 0) - (isTrap(p1.c) || Number(p1.c.type) & TYPE.QUICK ? p1.r[0] : 0)))[0];
        return [step('material', b.c.code, `Baixe <b>${esc(b.c.name)}</b>: ${b.r[1]}`)];
      }
    }
    // 1b) escolher cartas da minha mão (custo de descarte)
    if (cand.every((x) => x.controller === S.me && x.location === LOC.HAND)) {
      const need = p.type === MSG.SEL_SUM ? p.amount : 0;
      const nsKeep = (st.players[S.me].hand || []).filter((h) => dumpAttr(card(h.code))).map((h) => h.code);
      const d = cheapDiscard(st, need, need ? 0 : Math.max(1, p.min || 1), nsKeep, cand.map((x) => x.sequence)) || cheapDiscard(st, need, need ? 0 : Math.max(1, p.min || 1), 0, cand.map((x) => x.sequence));
      const toTop = S.myAct && /top of (your |the )?deck/i.test(card(S.myAct).textEn || '');
      if (d) return [step('material', d.set[0].c.code, `${toTop ? 'Devolva pro topo do deck' : 'Descarte'} <b>${d.set.map((x) => esc(x.c.name)).join(' + ')}</b>: ${d.set.some((x) => reviveNames0(st).has(x.c.nameEn)) && !toTop ? 'no cemitério ele pode ser trazido de volta' : 'é o que menos faz falta agora'}${d.set.some((x) => graveEffect(x.c) && !missesAsCost(x.c)) && !toTop ? ' (e tem efeito no cemitério)' : ''}.${!toTop && (st.players[S.me].hand || []).some((h) => missesAsCost(card(h.code))) ? ' Não descarte quem tem efeito "quando for pro cemitério": como custo ele perde o momento.' : ''}`)];
    }
    const act = S.myAct ? card(S.myAct) : null;
    // 1c) devolver monstros do cemitério pro deck (Pot of Avarice): Sincro/Fusão voltam pro Extra, guarde o melhor pra reviver
    const shuf = act && normText(act.textEn || '').match(/target (\d+) monsters in your gy; shuffle/i);
    if (shuf && cand.every((x) => x.controller === S.me && x.location === LOC.GRAVE)) {
      const n = +shuf[1];
      const uniq = cand.map((x) => card(x.code));
      const isEx = (c) => (c.type & (TYPE.SYNCHRO | TYPE.FUSION)) !== 0;
      const keepBest = uniq.filter((c) => !isEx(c)).sort((a, b) => (b.atk || 0) - (a.atk || 0))[0];
      const rank = (c) => (isEx(c) ? 0 : gyTrigger(c) ? 1000 : isTuner(c.code) ? 2000 : 3000 + (c.atk || 0)) + (keepBest && c === keepBest ? 9000 : 0);
      const pick = uniq.slice().sort((a, b) => rank(a) - rank(b)).slice(0, n);
      return [step('material', pick[0].code, `Devolva <b>${pick.map((c) => esc(c.name)).join(', ')}</b>.${pick.some(isEx) ? ' Os Sincros voltam pro Extra Deck e dá pra invocar de novo.' : ''}${keepBest && !pick.includes(keepBest) ? ` Deixe <b>${esc(keepBest.name)}</b> no cemitério pra reviver depois.` : ''}`)];
    }
    // 2) alvo de efeito meu que destrói/devolve/bane: escolhe a melhor carta dele (nunca minha)
    const theirs = cand.filter((x) => x.controller !== S.me);
    const mine = cand.filter((x) => x.controller === S.me);
    if (act && theirs.length && /destroy|banish|return .* to the hand|negate|take control/i.test(act.textEn)) {
      const darkBurn = +(((normText(act.textEn || '').match(/inflict (\d+) damage to your opponent if it is a dark monster/i)) || [])[1] || 0);
      const pubTheirs = theirs.map((x) => {
        const z = x.location === LOC.MZONE ? op.monsters[x.sequence] : x.location === LOC.SZONE ? op.spells[x.sequence] : null;
        if (z && z.known && !z.faceup && x.location === LOC.SZONE) return { x, sc: atkStops(op).some((k) => k.code === z.code) ? 120 : 60, code: z.code, label: `<b>${esc(card(z.code).name)}</b> (baixada, você já viu)`, mem: true };
        if (!z || !z.known) return { x, sc: 100, label: 'carta baixada dele', dark: false };
        const cc = card(z.code);
        const lk = isRealLock(lockKind(z.code));
        const th = threatInfo(z.code);
        const isDark = darkBurn > 0 && isMonster(cc) && attrName(z.code) === 'DARK';
        const lethalDark = isDark && darkBurn >= op.lp;
        const sc = (lethalDark ? 20000 : 0) + (lk ? 8000 : 0) + (th.noBattle || th.reflect ? 5000 : 0) + (isDark ? (burnDeck(st) ? 3500 : 1200) : 0) + (z.atk || 0);
        return { x, sc, code: z.code, label: `<b>${esc(cc.name)}</b>`, lk, th, isDark, lethalDark };
      }).sort((a, b) => b.sc - a.sc);
      const best = pubTheirs[0];
      if (best && best.code) {
        const why = best.lethalDark ? `é DARK: dá ${darkBurn} de dano e <b>fecha o jogo</b> (ele tem ${op.lp} LP)`
          : best.lk ? 'é a trava dele em campo'
            : best.isDark ? `tira a ameaça e ainda dá ${darkBurn} de dano (é DARK)`
              : best.mem ? 'é ela que para o seu ataque'
              : best.th && (best.th.noBattle || best.th.reflect) ? 'não dá pra tirar em batalha'
                : 'é a carta mais forte dele em campo';
        return [step(best.lethalDark ? 'letal' : 'material', best.code, `Escolha ${best.label} com <b>${esc(act.name)}</b>: ${why}.${mine.length ? ' (Nunca escolha carta sua.)' : ''}`)];
      }
      if (mine.length) return [step('material', 0, `Escolha a carta <b>dele</b> com <b>${esc(act.name)}</b>, não a sua.${theirs.length > 1 ? ' Prefira a baixada há mais tempo (armadilha pronta).' : ''}`)];
    }
    // 3) alvo do meu ataque
    if (S.attacker && inBattle(S.phase) && !S.myAct && cand.every((x) => x.controller !== S.me && x.location === LOC.MZONE)) {
      const a = fieldMon(st, S.attacker);
      const opts = cand.map((x) => ({ x, m: fieldMon(st, x) })).filter((o) => o.m && o.m.known);
      if (a && opts.length) {
        const beat = opts.filter((o) => a.atk > (o.m.atkPos ? o.m.atk : o.m.def)).sort((u, v) => (v.m.atkPos ? v.m.atk : 0) - (u.m.atkPos ? u.m.atk : 0));
        if (beat.length) return [step('atacar', beat[0].x.code, `Ataque <b>${esc(card(beat[0].x.code).name)}</b>: seu ${esc(card(a.code).name)} (${a.atk}) passa.`)];
        return [step('aviso', 0, 'Seu monstro não passa nenhum alvo conhecido. Se puder, cancele o ataque.')];
      }
    }
    return null;
  }

  function positionAdvice(st, p) {
    const c = p.code ? card(p.code) : null;
    if (!c) return [step('info', 0, 'Posição: ataque se o ATK passa os monstros dele; senão, defesa.')];
    const op = st.players[opp()];
    const best = op.monsters.filter((m) => m && m.known && m.atkPos).sort((a, b) => b.atk - a.atk)[0];
    const L = locks(st);
    if (L.noAttack) return [step('baixar', c.code, `<b>${esc(c.name)}</b> em <b>defesa</b>: você não pode atacar neste turno (${L.src.map((x) => esc(card(x).name)).join(', ')}).`)];
    const rv = reviveTarget(c);
    const rvReady = rv && st.players[S.me].grave.some((g) => card(g).nameEn === rv);
    if ((c.atk ?? 0) < 0) return [step('info', c.code, `<b>${esc(c.name)}</b>: o ATK dele é calculado quando entra (veja na tela). Ataque se ficar maior que ${best ? `${esc(card(best.code).name)} (${best.atk})` : 'o que ele tem'}.`)];
    if (isAttackBanishDraw(c)) return [step('invocar', c.code, `<b>${esc(c.name)}</b> em <b>ataque</b>: o efeito de banir e encerrar a Battle Phase só ativa virado pra cima.`)];
    if (threatInfo(c.code).noBattle && (c.atk || 0) <= 500) return [step('baixar', c.code, `<b>${esc(c.name)}</b> em <b>defesa</b>: não morre em batalha e em defesa você não toma dano.`)];
    if (S.turnPlayer === S.me && bpLeft() && (st.players[S.me].hand || []).some((h) => equipInfo(h.code))) {
      const pr = projectState(st, [{ kind: 'especial', code: c.code }]);
      const nw = pr.players[S.me].monsters.filter((m) => m && m.code === c.code).slice(-1)[0];
      const av = st.players[S.me].hand.filter((h) => equipInfo(h.code)).map((h) => ({ code: h.code, from: 'hand' }));
      const eq = nw && bestEquipPlay(pr, av, !L.trapLock && equipRisk(op));
      if (eq && eq.mcode === c.code) return [step('invocar', c.code, `<b>${esc(c.name)}</b> em <b>ataque</b>: ele vai receber ${eq.list.map((e) => `<b>${esc(card(e.code).name)}</b>`).join(' + ')} e atacar neste turno.`)];
    }
    if ((c.atk || 0) < 1000 && (c.def || 0) > (c.atk || 0) && !rvReady) return [step('baixar', c.code, `<b>${esc(c.name)}</b> em <b>defesa</b> (DEF ${c.def}): com ${c.atk} de ATK ele não ganha batalha e em ataque você toma dano à toa.`)];
    if (!best || c.atk > best.atk) return [step('invocar', c.code, `<b>${esc(c.name)}</b> em <b>ataque</b>${best ? `: passa ${esc(card(best.code).name)} (${best.atk})` : ': o campo dele não tem monstro em ataque mais forte'}.`)];
    return [step('baixar', c.code, `<b>${esc(c.name)}</b> em <b>defesa</b>: ${esc(card(best.code).name)} (${best.atk}) passa o seu ATK (${c.atk}).`)];
  }

  function materialAdvice(st, p) {
    const sc = card(S.synchro.code);
    const plan = S.synchro.plan;
    const cand = [...(p.selects || []), ...(p.selects_must || []), ...(p.select_cards || [])];
    const chosen = (p.unselect_cards || []).map((x) => x.sequence);
    const out = [];
    if (!plan) return [step('info', sc.code, `Materiais de <b>${esc(sc.name)}</b>: escolha os monstros mais fracos ou que já usaram o efeito.`)];
    const want = plan.mats.filter((m) => !chosen.includes(m.seq) && cand.some((c) => c.location === LOC.MZONE && c.sequence === m.seq));
    if (!want.length) return [step('material', sc.code, `Materiais de <b>${esc(sc.name)}</b> escolhidos. Confirme.`)];
    want.forEach((m) => out.push(step('material', m.code, `Escolha <b>${esc(card(m.code).name)}</b> (nível ${m.lv}, ${m.atk} ATK).`)));
    out.push(step('info', sc.code, `Plano pra <b>${esc(sc.name)}</b>: ${plan.mats.map((m) => esc(card(m.code).name)).join(' + ')}. São os que fazem menos falta no campo.`));
    return out;
  }
  const adviceText = (items) => (items || []).map((i) => `${KIND[i.kind] || i.kind}: ${strip(i.html)}`);

  // ---------- deck ----------
  function readDecks() {
    const out = [];
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem('arcana-duel.ygo.decks.premade-v2') || 'null'); } catch { raw = null; }
    const visit = (name, v) => {
      if (!v || typeof v !== 'object') return;
      const d = v.deck && v.deck.main ? v.deck : v;
      if (Array.isArray(d.main)) out.push({ name: v.name || name, main: d.main, extra: d.extra || [], side: d.side || [] });
    };
    if (Array.isArray(raw)) raw.forEach((v, i) => visit(`Deck ${i + 1}`, v));
    else if (raw && typeof raw === 'object') for (const [k, v] of Object.entries(raw)) visit(k, v);
    return out;
  }
  const idCode = (id) => {
    if (typeof id === 'number') return id;
    if (/^\d+$/.test(id)) return Number(id);
    if (String(id).startsWith('ocg_')) return Number(String(id).slice(4));
    try { return S.idToPass ? Number(S.idToPass(id)) : 0; } catch { return 0; }
  };
  function comb(n, k) { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; }
  const pOpen = (N, copies, hand = 5) => 1 - comb(N - copies, hand) / comb(N, hand);

  function deckReport(d) {
    const main = d.main.map(idCode);
    const counts = new Map();
    for (const c of main) counts.set(c, (counts.get(c) || 0) + 1);
    const cards = [...counts.entries()].map(([code, n]) => ({ c: card(code), n }));
    const mons = cards.filter((x) => isMonster(x.c)).reduce((s, x) => s + x.n, 0);
    const spells = cards.filter((x) => isSpell(x.c)).reduce((s, x) => s + x.n, 0);
    const traps = cards.filter((x) => isTrap(x.c)).reduce((s, x) => s + x.n, 0);
    const N = main.length;
    const lines = [`<b>${N}</b> cartas: ${mons} monstros, ${spells} magias, ${traps} armadilhas. Extra: ${d.extra.length}.`];
    if (N > 40) lines.push(`<span class="warn">Com ${N} cartas você compra menos suas melhores cartas. Corte pra 40.</span>`);
    const easy = cards.filter((x) => isMonster(x.c) && x.c.level <= 4 && !(x.c.type & (TYPE.FUSION | TYPE.SYNCHRO | TYPE.RITUAL))).reduce((s, x) => s + x.n, 0);
    if (easy < 12) lines.push(`<span class="warn">Só ${easy} monstros de nível 4 ou menos: risco de mão sem nada pra invocar.</span>`);
    if (S.validator) {
      for (const fmt of ['edison', 'goat']) {
        try {
          const errs = S.validator({ main: d.main, extra: d.extra, side: d.side }, { format: fmt });
          lines.push(errs.length ? `<span class="warn">${fmt.toUpperCase()}: ${errs.slice(0, 4).map(esc).join(' · ')}</span>` : `<span class="ok">${fmt.toUpperCase()}: deck válido.</span>`);
        } catch { /* ignora */ }
      }
    }
    const top = cards.sort((a, b) => b.n - a.n || a.c.name.localeCompare(b.c.name));
    const table = top.map((x) => `<tr><td>${x.n}×</td><td>${esc(x.c.name)}</td><td class="r">${pct(pOpen(N, x.n))}</td></tr>`).join('');
    return lines.map((l) => (l.startsWith('<span class="warn">') ? `<div class="warn">${l.slice(19, -7)}</div>` : `<div class="sub" style="color:#cdd6ee">${l}</div>`)).join('') +
      `<h4>Chance de vir na mão inicial</h4><table>${table}</table>`;
  }

  // ---------- interface ----------
  let imgTpl = null, imgScan = 0, imgSeen = 0; const imgQ = [];
  // acha o endereço de imagem que o próprio site usa: qualquer URL carregada que tenha o código de uma carta conhecida
  const tplFrom = (u) => {
    if (!u || /^(blob|data):/i.test(u)) return null;
    const re = /\d{4,9}/g; let m;
    while ((m = re.exec(u))) {
      if (!S.byCode.has(Number(m[0]))) continue;
      const pre = u.slice(0, m.index), suf = u.slice(m.index + m[0].length);
      if (/\d$/.test(pre) || /^\d/.test(suf) || /[?&](?:v|t|ts|ver)=$/i.test(pre)) continue;
      return [pre, suf];
    }
    return null;
  };
  const IMG = (code) => {
    if (!imgTpl && S.byCode.size && performance.now() - imgScan > 1500) {
      imgScan = performance.now();
      const urls = [];
      // 1) tudo que a página baixou (pega imagem que vira blob/canvas/fundo CSS)
      if (!imgSeen) { imgSeen = 1; try { for (const e of performance.getEntriesByType('resource')) imgQ.push(e.name); new PerformanceObserver((l) => { if (!imgTpl) for (const e of l.getEntries()) imgQ.push(e.name); }).observe({ type: 'resource' }); } catch (e) {} }
      urls.push(...imgQ.splice(0));
      // 2) <img>, <image> de SVG e fundo com url(...)
      for (const im of document.images) if (!(ui.host && ui.host.contains(im))) urls.push(im.currentSrc || im.src);
      for (const im of document.querySelectorAll('image')) urls.push(im.getAttribute('href') || im.getAttribute('xlink:href'));
      for (const el of document.querySelectorAll('[style*="url("]')) { const mm = (el.getAttribute('style') || '').match(/url\(["']?([^"')]+)/); if (mm) urls.push(mm[1]); }
      for (const u of urls) { const t = tplFrom(u ? new URL(u, location.href).href : ''); if (t) { imgTpl = t; break; } }
    }
    return imgTpl ? imgTpl[0] + code + imgTpl[1] : '';
  };
  const KCOLOR = {
    letal: '#3ddc84', ativar: '#22c3a6', especial: '#f2c14e', invocar: '#f08c3a', baixar: '#9b7bff',
    atacar: '#ff5d5d', guardar: '#8a97b5', depois: '#5b8cff', aviso: '#ffcc66', info: '#8a97b5', ele: '#e0559b', virar: '#c58cff', material: '#f2c14e', defesa: '#4fc3f7',
  };
  const KICON = { letal: '🏆', ativar: '⚡', especial: '✦', invocar: '⬆', baixar: '⬇', atacar: '⚔', guardar: '✋', depois: '➜', aviso: '⚠', info: '💡', ele: '👁', virar: '↻', material: '◆', defesa: '🛡' };
  const KHELP = {
    letal: 'Jogada que ganha o duelo agora.', ativar: 'Ative esta carta ou efeito.', especial: 'Invocação-Especial (não gasta a Normal).',
    invocar: 'Invocação-Normal, virada pra cima.', baixar: 'Baixe virada pra baixo (monstro em defesa ou magia/armadilha).', atacar: 'Declare este ataque na Battle Phase.',
    virar: 'Vire seu monstro pra cima (Invocação-Virar).', defesa: 'Mude a posição do monstro.', material: 'Na tela de escolha, pegue esta carta.',
    depois: 'Próximo passo (ex.: ir pra Battle Phase).', guardar: 'Segure na mão: o efeito é usado na hora certa.', aviso: 'Cuidado: risco ou trava do oponente.',
    info: 'Dica ou motivo pra não usar agora.', ele: 'O que o oponente acabou de ativar.',
  };
  const ui = (() => {
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;top:76px;right:14px;z-index:2147483647;';
    const root = host.attachShadow({ mode: 'open' });
    const siteFont = (() => {
      try { const el = document.querySelector('.font-display') || document.body; return getComputedStyle(el).fontFamily; } catch { return ''; }
    })();
    root.innerHTML = `<style>
      :host{all:initial}
      *{box-sizing:border-box}
      .p{width:360px;max-height:74vh;display:flex;flex-direction:column;color:#e9edf7;font:13px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;
        background:linear-gradient(180deg,rgba(18,28,56,.96),rgba(9,15,32,.97));border:1px solid rgba(201,164,92,.55);border-radius:14px;
        box-shadow:0 12px 40px rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,255,255,.04);overflow:hidden;backdrop-filter:blur(6px)}
      .h{display:flex;align-items:center;gap:8px;padding:9px 12px;cursor:move;user-select:none;
        background:linear-gradient(90deg,rgba(201,164,92,.22),rgba(201,164,92,.04));border-bottom:1px solid rgba(201,164,92,.35)}
      .h .t{flex:1;font:700 14px/1 ${siteFont || 'inherit'};letter-spacing:.06em;text-transform:uppercase;color:#f3d48a}
      .h .dot{width:8px;height:8px;border-radius:50%;background:#3ddc84;box-shadow:0 0 8px #3ddc84}
      .h .dot.off{background:#8a97b5;box-shadow:none}
      .h button{background:none;border:0;color:#f3d48a;font-size:16px;line-height:1;cursor:pointer;padding:2px 4px}
      .tabs{display:flex;gap:4px;padding:8px 10px 0}
      .tabs button{flex:1;padding:6px 0;border:1px solid transparent;border-radius:8px 8px 0 0;background:none;color:#9aa6c4;cursor:pointer;font:600 12px/1 inherit;letter-spacing:.03em}
      .tabs button.on{color:#fff;background:rgba(91,140,255,.14);border-color:rgba(91,140,255,.35);border-bottom-color:transparent}
      .b{padding:10px 12px 12px;overflow:auto;border-top:1px solid rgba(91,140,255,.25)}
      .b::-webkit-scrollbar{width:8px}.b::-webkit-scrollbar-thumb{background:rgba(255,255,255,.12);border-radius:8px}
      .sub{color:#8f9bbb;font-size:11.5px;margin-bottom:8px;display:flex;gap:6px;flex-wrap:wrap}
      .pill{padding:1px 8px;border-radius:99px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}
      .step{display:grid;grid-template-columns:40px 1fr;gap:9px;align-items:start;padding:7px 8px;margin-bottom:6px;border-radius:10px;
        background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.06);border-left:3px solid var(--k)}
      .step.noimg{grid-template-columns:1fr}
      .ph{display:block;width:100%;aspect-ratio:59/86;border-radius:4px;background:linear-gradient(160deg,#3b2a1a,#1d2238)}
      .step img{width:40px;height:58px;object-fit:cover;border-radius:4px;box-shadow:0 2px 6px rgba(0,0,0,.5)}
      .chip{display:inline-block;font:700 10.5px/1 inherit;letter-spacing:.05em;text-transform:uppercase;color:#0b1020;background:var(--k);padding:3px 7px;border-radius:99px;margin-right:6px}
      .num{display:inline-block;width:18px;height:18px;border-radius:50%;background:rgba(255,255,255,.1);text-align:center;font:700 11px/18px inherit;margin-right:6px;color:#fff}
      .txt{font-size:13px}.txt b{color:#fff}
      .eff{margin-top:4px;font-size:11.5px;line-height:1.35;color:#b9c3dc;opacity:.9}
      .step.ele{background:rgba(224,85,155,.12);border:1px solid rgba(224,85,155,.45)}
      .step.letal{background:rgba(61,220,132,.12);border-color:rgba(61,220,132,.35)}
      .step.aviso{background:rgba(255,204,102,.08)}
      .step.info{opacity:.85}
      .side{display:flex;align-items:center;gap:6px;margin-top:10px;padding-top:8px;border-top:1px dashed rgba(255,255,255,.1);color:#8f9bbb;font-size:12px}
      .seg{display:inline-flex;border:1px solid rgba(91,140,255,.4);border-radius:8px;overflow:hidden}
      .seg button{background:none;border:0;color:#c9d5f5;padding:3px 9px;cursor:pointer;font:600 11.5px/1.4 inherit}
      .seg button.on{background:rgba(91,140,255,.35);color:#fff}
      h4{margin:12px 0 6px;color:#f3d48a;font:700 11px/1 inherit;letter-spacing:.08em;text-transform:uppercase}
      .card{display:grid;grid-template-columns:34px 1fr;gap:8px;align-items:center;padding:5px 6px;border-radius:8px;cursor:pointer}
      .card:hover{background:rgba(255,255,255,.05)}
      .card img{width:34px;height:49px;object-fit:cover;border-radius:3px}
      .card .n{font-weight:600;color:#fff}.card .m{color:#8f9bbb;font-size:11.5px}
      .card .tx{grid-column:1/-1;display:none;color:#cdd6ee;font-size:12px;white-space:pre-line;padding:4px 2px 2px}
      .card.open .tx{display:block}
      .fd{display:grid;grid-template-columns:34px 1fr;gap:8px;align-items:center;padding:5px 6px;color:#8f9bbb}
      .fd span{width:34px;height:49px;border-radius:3px;background:repeating-linear-gradient(45deg,#3a2414,#3a2414 4px,#5a3418 4px,#5a3418 8px);display:block}
      .stats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .pl{padding:8px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07)}
      .pl .nm{font-weight:700;color:#fff;margin-bottom:4px}
      .lp{font:800 20px/1 inherit;color:#f3d48a}.bar{height:5px;border-radius:9px;background:rgba(255,255,255,.08);margin:5px 0 6px;overflow:hidden}
      .bar i{display:block;height:100%;background:linear-gradient(90deg,#3ddc84,#f3d48a)}
      .kv{display:grid;grid-template-columns:1fr auto;font-size:12px;color:#aeb8d3}.kv b{color:#fff;font-weight:600}
      .warn{margin-top:8px;padding:6px 8px;border-radius:8px;background:rgba(255,204,102,.1);color:#ffd98a;font-size:12px}
      .ok{color:#3ddc84;font-weight:700}
      .thumbs{display:flex;flex-wrap:wrap;gap:5px}.thumbs img{width:38px;height:55px;object-fit:cover;border-radius:3px;cursor:pointer}
      table{width:100%;border-collapse:collapse;font-size:12px}td{padding:3px 4px;border-bottom:1px solid rgba(255,255,255,.06)}
      td.r{text-align:right;color:#f3d48a;font-weight:700}
      .barcell{width:70px}.barcell i{display:block;height:4px;border-radius:4px;background:#5b8cff}
      .log div{color:#8f9bbb;font-size:11.5px;padding:2px 0;border-bottom:1px dashed rgba(255,255,255,.05)}
      .btn{background:rgba(91,140,255,.16);color:#dbe4ff;border:1px solid rgba(91,140,255,.45);border-radius:8px;padding:5px 10px;cursor:pointer;font:600 12px/1.2 inherit;margin:0 6px 6px 0}
      .btn.on{border-color:#3ddc84;background:rgba(61,220,132,.15)}
      .btn.danger{border-color:rgba(255,93,93,.5);background:rgba(255,93,93,.12)}
      .empty{color:#8f9bbb;padding:14px 4px;text-align:center}
      .mini .tabs,.mini .b{display:none}
      .p{width:380px}
      .h .ic{background:rgba(243,212,138,.12);border:1px solid rgba(243,212,138,.35);border-radius:50%;width:22px;height:22px;font:700 12px/20px inherit;padding:0;text-align:center}
      .tabs button{font-size:12.5px}
      .status{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px}
      .turn{padding:3px 10px;border-radius:99px;font:700 11.5px/1.2 inherit;letter-spacing:.02em}
      .turn.me{background:rgba(61,220,132,.16);color:#7ff0b2;border:1px solid rgba(61,220,132,.4)}
      .turn.op{background:rgba(224,85,155,.14);color:#f59cc6;border:1px solid rgba(224,85,155,.4)}
      .lps{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}
      .lpb{padding:6px 8px;border-radius:9px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.06)}
      .lpb .w{display:flex;justify-content:space-between;font-size:11px;color:#9aa6c4}.lpb .w b{font:800 15px/1 inherit;color:#fff}
      .lpb .bar{margin:5px 0 0}.lpb.op .bar i{background:linear-gradient(90deg,#e0559b,#f3d48a)}
      .sec{margin:12px 0 6px;display:flex;align-items:center;gap:6px;color:#9aa6c4;font:700 10.5px/1 inherit;letter-spacing:.1em;text-transform:uppercase}
      .sec::after{content:'';flex:1;height:1px;background:rgba(255,255,255,.08)}
      .hero{display:grid;grid-template-columns:62px 1fr;gap:11px;padding:11px;border-radius:12px;border:1px solid var(--k);
        background:linear-gradient(135deg,color-mix(in srgb,var(--k) 22%,transparent),rgba(255,255,255,.02));box-shadow:0 0 0 1px rgba(0,0,0,.2),0 6px 18px color-mix(in srgb,var(--k) 18%,transparent);cursor:pointer}
      .hero.noimg{grid-template-columns:1fr}
      .hero img,.hero .ph{width:62px;height:90px;border-radius:6px;object-fit:cover;box-shadow:0 3px 10px rgba(0,0,0,.6)}
      .hero .lbl{font:800 10.5px/1 inherit;letter-spacing:.12em;text-transform:uppercase;color:var(--k);margin-bottom:5px}
      .hero .txt{font-size:14px;line-height:1.45}
      .step{cursor:pointer}
      .chip{color:#0b1020}
      .chip .i{margin-right:3px}
      .step .tx,.hero .tx{grid-column:1/-1;display:none;margin-top:6px;padding:7px 8px;border-radius:8px;background:rgba(0,0,0,.25);color:#cdd6ee;font-size:12px;white-space:pre-line}
      .open .tx{display:block}
      .ele{display:flex;gap:8px;align-items:center;padding:7px 9px;margin-bottom:6px;border-radius:10px;background:rgba(224,85,155,.12);border:1px solid rgba(224,85,155,.45);font-size:12.5px}
      .ele img,.ele .ph{width:30px;height:44px;border-radius:3px;flex:none}
      .alert{padding:7px 9px;margin-bottom:6px;border-radius:10px;background:rgba(255,204,102,.09);border:1px solid rgba(255,204,102,.35);color:#ffe2a6;font-size:12.5px}
      .keep{display:flex;gap:8px;align-items:center;padding:5px 7px;margin-bottom:5px;border-radius:9px;background:rgba(255,255,255,.03);border:1px dashed rgba(255,255,255,.12);font-size:12px;color:#c3cce3;cursor:pointer}
      .keep img,.keep .ph{width:28px;height:41px;border-radius:3px;flex:none}
      details.tips{margin-top:4px}details.tips summary{cursor:pointer;color:#9aa6c4;font:700 10.5px/1.6 inherit;letter-spacing:.1em;text-transform:uppercase;list-style:none}
      details.tips summary::before{content:'▸ ';}details.tips[open] summary::before{content:'▾ ';}
      .tip{padding:6px 8px;margin:5px 0;border-radius:8px;background:rgba(255,255,255,.03);color:#b9c3dc;font-size:12px}
      .legend{display:grid;grid-template-columns:auto 1fr;gap:6px 9px;align-items:center;font-size:12px;color:#c3cce3}
      .legend .chip{margin:0;justify-self:start}
      .lg-note{margin-top:10px;color:#9aa6c4;font-size:11.5px;line-height:1.5}
    </style>
    <div class="p"><div class="h"><span class="dot off"></span><span class="t">Assistente de Duelo</span><button class="ic" data-a="help" title="Legenda: o que cada cor e ícone quer dizer">?</button><button data-a="min" title="Minimizar">–</button></div>
    <div class="tabs"><button data-t="jog" class="on">🎯 Jogada</button><button data-t="car">🃏 Cartas</button><button data-t="par">📊 Partida</button><button data-t="deck">📚 Deck</button></div>
    <div class="b"></div></div>`;
    const panel = root.querySelector('.p');
    const body = root.querySelector('.b');
    const dot = root.querySelector('.dot');
    let tab = 'jog', statusMsg = 'Carregando…', minimized = false, deckSel = 0, clearArmed = false, lastHtml = null;
    root.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => {
      tab = b.dataset.t; root.querySelectorAll('.tabs button').forEach((x) => x.classList.toggle('on', x === b)); render();
    }));
    let help = false;
    root.querySelector('[data-a=help]').addEventListener('click', () => { help = !help; render(); });
    root.querySelector('[data-a=min]').addEventListener('click', () => {
      minimized = !minimized; panel.classList.toggle('mini', minimized); root.querySelector('[data-a=min]').textContent = minimized ? '+' : '–'; if (!minimized) render();
    });
    const h = root.querySelector('.h');
    h.addEventListener('mousedown', (e) => {
      if (e.target.tagName === 'BUTTON') return;
      const r = host.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      const mv = (ev) => { host.style.left = ev.clientX - dx + 'px'; host.style.top = ev.clientY - dy + 'px'; host.style.right = 'auto'; };
      const up = () => { removeEventListener('mousemove', mv); removeEventListener('mouseup', up); };
      addEventListener('mousemove', mv); addEventListener('mouseup', up);
    });
    body.addEventListener('click', (e) => {
      const c = e.target.closest('.card,.step,.hero,.keep'); if (c && !e.target.closest('button')) c.classList.toggle('open');
      const me = e.target.closest('[data-me]');
      if (me) {
        const nextMe = Number(me.dataset.me);
        if (S.me !== nextMe) {
          S.oppMem.clear(); S.oppSeen.clear(); S.borrowed = new Set(); S.state = null; S.equips = [];
          S.attackCount.clear(); S.attackedSeqs.clear(); S.attacker = null; S.myAct = null;
          S.lastAdvice = S.lastAdviceFor = S.lastAdviceState = null;
          if (S.rec) { S.rec.decisoes = []; S.rec.meuDeck = null; S.rec.eventos = []; S.rec.vistas = []; }
        }
        S.me = nextMe; S.manualMe = true; S.prompt = S.pending && S.pending.player === S.me ? S.pending.msg : null; schedule();
      }
      const ds = e.target.closest('[data-deck]');
      if (ds) { deckSel = Number(ds.dataset.deck); render(); }
      const rb = e.target.closest('[data-rec]');
      if (rb && rb.dataset.rec === 'baixar') {
        const blob = new Blob([JSON.stringify(loadRecs(), null, 1)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `registros-assistente-duelo-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      } else if (rb && rb.dataset.rec === 'limpar') {
        if (clearArmed) { localStorage.removeItem(REC_KEY); clearArmed = false; } else clearArmed = true;
        render();
      }
    });
    body.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') e.target.style.visibility = 'hidden'; }, true);
    (document.body || document.documentElement).appendChild(host);

    const img = (code, cls = '') => { const u = code ? IMG(code) : ''; return u ? `<img class="${cls}" loading="lazy" src="${esc(u)}" alt="">` : code ? `<span class="ph ${cls}"></span>` : ''; };
    const cardRow = (code, meta = '') => {
      const c = card(code);
      return `<div class="card" data-code="${code}">${img(code)}<div><div class="n">${esc(c.name)}</div><div class="m">${esc(kindLabel(c))}${meta ? ' · ' + meta : ''}</div></div><div class="tx">${esc(c.text)}</div></div>`;
    };
    const facedown = (label) => `<div class="fd"><span></span><div>${label}</div></div>`;
    const ACTION = new Set(['ativar', 'especial', 'invocar', 'baixar', 'atacar', 'depois']);

    const chip = (k) => `<span class="chip" title="${esc(KHELP[k] || '')}"><span class="i">${KICON[k] || ''}</span>${KIND[k] || ''}</span>`;
    const tx = (code) => (code ? `<div class="tx">${esc(card(code).text || '')}</div>` : '');
    // Jogada em blocos: o que ele fez → faça agora → em seguida → atenção → guarde → dicas
    function stepsHtml(items) {
      const ele = items.filter((i) => i.kind === 'ele');
      const letal = items.filter((i) => i.kind === 'letal');
      const acts = items.filter((i) => ACTION.has(i.kind) || ['virar', 'defesa', 'material'].includes(i.kind));
      const avisos = items.filter((i) => i.kind === 'aviso');
      const keep = items.filter((i) => i.kind === 'guardar');
      const tips = items.filter((i) => i.kind === 'info');
      let h = '';
      if (ele.length) h += ele.map((i) => `<div class="ele" style="--k:${KCOLOR.ele}">${i.code ? img(i.code) : ''}<div>${chip('ele')}${i.html}</div></div>`).join('');
      for (const i of letal) h += `<div class="hero${i.code ? '' : ' noimg'}" style="--k:${KCOLOR.letal}">${i.code ? img(i.code) : ''}<div><div class="lbl">${KICON.letal} Ganha agora</div><div class="txt">${i.html}</div></div>${tx(i.code)}</div>`;
      const first = acts[0];
      if (first) {
        const k = KCOLOR[first.kind] || '#8a97b5';
        h += `${letal.length ? '<div class="sec">Comece por</div>' : ''}<div class="hero${first.code ? '' : ' noimg'}" style="--k:${k}">${first.code ? img(first.code) : ''}<div><div class="lbl">${KICON[first.kind] || ''} Faça agora · ${KIND[first.kind] || ''}</div><div class="txt">${first.html}</div></div>${tx(first.code)}</div>`;
      } else if (!letal.length) {
        const main = tips.shift() || avisos[0];
        h += `<div class="hero noimg" style="--k:#8a97b5"><div><div class="lbl">✋ Nada pra fazer agora</div><div class="txt">${main ? main.html : 'Passe ou siga o jogo.'}</div></div></div>`;
        if (main && main.kind === 'aviso') avisos.shift();
      }
      if (acts.length > 1) {
        h += '<div class="sec">Em seguida</div>' + acts.slice(1).map((i, n) => {
          const k = KCOLOR[i.kind] || '#8a97b5';
          return `<div class="step ${i.kind}${i.code ? '' : ' noimg'}" style="--k:${k}">${i.code ? img(i.code) : ''}<div class="txt"><span class="num">${n + 2}</span>${chip(i.kind)}${i.html}</div>${tx(i.code)}</div>`;
        }).join('');
      }
      if (avisos.length) h += '<div class="sec">Atenção</div>' + avisos.map((i) => `<div class="alert">⚠ ${i.html}</div>`).join('');
      if (keep.length) h += '<div class="sec">Guarde na mão</div>' + keep.map((i) => `<div class="keep">${i.code ? img(i.code) : ''}<div>${i.html}</div>${tx(i.code)}</div>`).join('');
      if (tips.length) h += `<details class="tips"${acts.length ? '' : ' open'}><summary>Dicas e motivos (${tips.length})</summary>${tips.map((i) => `<div class="tip">💡 ${i.html}</div>`).join('')}</details>`;
      return h;
    }
    const legendHtml = () => `<div class="sec" style="margin-top:2px">Legenda</div><div class="legend">${['letal', 'ativar', 'especial', 'invocar', 'baixar', 'virar', 'atacar', 'material', 'guardar', 'aviso', 'info', 'ele'].map((k) => `<span class="chip" style="--k:${KCOLOR[k]};background:${KCOLOR[k]}"><span class="i">${KICON[k]}</span>${KIND[k]}</span><span>${KHELP[k]}</span>`).join('')}</div>
      <div class="lg-note"><b>Faça agora</b> é a primeira jogada; <b>Em seguida</b> vem na ordem dos números.<br>Clique em qualquer sugestão pra ler o efeito da carta.<br>Quando aparecer «1ª opção», é a posição na lista de efeitos que o jogo mostra.<br>Clique no <b>?</b> de novo pra voltar.</div>`;

    function render() {
      if (minimized) return;
      dot.classList.toggle('off', !S.duel);
      const st = S.state;
      const sub = S.duel
        ? `<div class="sub"><span class="pill">Turno ${S.turn}</span><span class="pill">${esc(PHASES[S.phase] || '—')}</span>${S.me != null ? `<span class="pill">${S.turnPlayer === S.me ? 'Seu turno' : 'Turno dele'}</span>` : ''}</div>`
        : `<div class="sub">${esc(statusMsg)}</div>`;
      let html = sub;
      if (help) {
        html = legendHtml();
      } else if (tab === 'jog') {
        if (!S.duel || !st) html += '<div class="empty">Entre num duelo que eu começo a ajudar.</div>';
        else {
          if (S.me != null && st.players[S.me]) {
            const P = st.players, a = S.me, b = opp();
            const lpb = (i, cls, nm) => `<div class="lpb ${cls}"><div class="w"><span>${nm}</span><b>${P[i].lp}</b></div><div class="bar"><i style="width:${Math.max(0, Math.min(100, P[i].lp / 80))}%"></i></div></div>`;
            html = `<div class="status"><span class="turn ${S.turnPlayer === S.me ? 'me' : 'op'}">${S.turnPlayer === S.me ? 'Seu turno' : 'Turno dele'}</span><span class="pill">${esc(PHASES[S.phase] || '—')}</span><span class="pill">Turno ${S.turn}</span></div><div class="lps">${lpb(a, 'me', 'Você')}${lpb(b, 'op', 'Ele')}</div>`;
          }
          html += stepsHtml(S.lastAdvice && S.lastAdviceFor === S.prompt && S.lastAdviceState === st ? S.lastAdvice : suggestions(st));
        }
        if (S.duel) html += `<div class="side">Seu lado: <span class="seg"><button data-me="0" class="${S.me === 0 ? 'on' : ''}">Jogador 1</button><button data-me="1" class="${S.me === 1 ? 'on' : ''}">Jogador 2</button></span>${S.manualMe ? '<span>(manual)</span>' : !S.meConfirmed ? '<span>(descobrindo…)</span>' : ''}</div>`;
      } else if (tab === 'car') {
        if (!st || !trusted()) html += '<div class="empty">Disponível durante o duelo (depois que eu souber seu lado).</div>';
        else {
          const me = st.players[S.me], op = st.players[opp()];
          html += '<h4>Sua mão</h4>' + ((me.hand || []).map((x) => cardRow(x.code)).join('') || '<div class="empty">vazia</div>');
          const mine = [...me.monsters, ...me.spells].filter(Boolean);
          html += '<h4>Seu campo</h4>' + (mine.map((x) => cardRow(x.code, x.atk != null ? `${x.atkPos ? 'ATK ' + x.atk : 'DEF ' + x.def}${x.faceup ? '' : ' · baixado'}` : (x.faceup ? '' : 'baixada'))).join('') || '<div class="empty">vazio</div>');
          const theirs = [...op.monsters, ...op.spells].filter(Boolean);
          html += '<h4>Campo do oponente</h4>' + (theirs.map((x) => (x.known ? cardRow(x.code, x.atk != null ? (x.atkPos ? 'ATK ' + x.atk : 'DEF ' + x.def) + (x.faceup ? '' : ' · virado, você já viu') : x.faceup ? '' : 'baixada, você já viu') : facedown('Carta virada pra baixo'))).join('') || '<div class="empty">vazio</div>');
          const K = known(st);
          if (K.hand.length) html += `<h4>${K.loose ? 'Na mão dele ou baixadas' : 'Na mão dele'} (você viu)</h4>` + countCodes(K.hand).map(([c, n]) => cardRow(c, n > 1 ? `${n} cópias` : '')).join('');
          if (K.deck.length) {
            const order = (c) => (isMonster(card(c)) ? 0 : isSpell(card(c)) ? 1 : 2);
            html += `<h4>Deck dele (visto no turno ${K.deckTurn})</h4><div class="sub">O que ainda não apareceu desde então. Pode já estar na mão ou baixado.</div>` + K.deck.sort((a, b) => order(a[0]) - order(b[0]) || b[1] - a[1]).map(([c, n]) => cardRow(c, `${n}×`)).join('');
          }
          html += '<div class="sub" style="margin-top:8px">Clique numa carta pra ler o efeito.</div>';
        }
      } else if (tab === 'par') {
        if (!st) html += '<div class="empty">Disponível durante o duelo.</div>';
        else {
          const [a, b] = S.me == null ? [0, 1] : [S.me, opp()];
          const P = st.players;
          const box = (i) => `<div class="pl"><div class="nm">${who(i)}</div><div class="lp">${P[i].lp}</div><div class="bar"><i style="width:${Math.max(0, Math.min(100, P[i].lp / 80))}%"></i></div>
            <div class="kv"><span>Deck</span><b>${P[i].deckSize}</b><span>Mão</span><b>${P[i].handSize}</b><span>Cemitério</span><b>${P[i].graveSize}</b><span>Banidas</span><b>${P[i].banishSize}</b></div></div>`;
          html += `<div class="stats">${box(a)}${box(b)}</div>`;
          if (P[b].deckSize <= 8) html += `<div class="warn">O deck do oponente está acabando: ${P[b].deckSize} carta(s).</div>`;
          if (P[a].deckSize <= 8) html += `<div class="warn">Seu deck está acabando: ${P[a].deckSize} carta(s).</div>`;
          if (S.me != null && P[a].deck) {
            const cnt = new Map(); for (const c of P[a].deck) cnt.set(c, (cnt.get(c) || 0) + 1);
            const N = P[a].deck.length;
            const rows = [...cnt.entries()].map(([c, n]) => ({ c: card(c), n })).sort((x, y) => y.n - x.n || x.c.name.localeCompare(y.c.name)).slice(0, 10);
            html += '<h4>Chance da próxima compra</h4><table>' + rows.map((x) => `<tr><td>${x.n}×</td><td>${esc(x.c.name)}</td><td class="barcell"><i style="width:${Math.round((x.n / N) * 100 * 4)}%"></i></td><td class="r">${pct(x.n / N)}</td></tr>`).join('') + '</table>';
          }
          if (S.oppSeen.size) html += '<h4>Cartas que ele já mostrou</h4><div class="thumbs">' + [...S.oppSeen.keys()].map((c) => !IMG(c) ? `<span class="nm">${esc(card(c).name)}</span>` : `<img loading="lazy" src="${esc(IMG(c))}" title="${esc(card(c).name)}">`).join('') + '</div>';
          if (P[b].grave.length) html += '<h4>Cemitério dele</h4><div class="thumbs">' + P[b].grave.map((c) => !IMG(c) ? `<span class="nm">${esc(card(c).name)}</span>` : `<img loading="lazy" src="${esc(IMG(c))}" title="${esc(card(c).name)}">`).join('') + '</div>';
          html += '<h4>Registro</h4><div class="log">' + S.log.slice(-10).reverse().map((l) => `<div>${esc(l)}</div>`).join('') + '</div>';
        }
        const recs = loadRecs();
        const v = recs.filter((r) => r.resultado === 'vitória').length, d = recs.filter((r) => r.resultado === 'derrota').length;
        html += `<h4>Registros salvos</h4><div class="sub">${recs.length} duelo(s) neste navegador · ${v} vitória(s) · ${d} derrota(s)</div>`;
        html += `<button class="btn" data-rec="baixar">Baixar registros (.json)</button><button class="btn danger" data-rec="limpar">${clearArmed ? 'Confirmar: apagar tudo' : 'Apagar registros'}</button>`;
      } else if (tab === 'deck') {
        const decks = readDecks();
        if (!S.data) html += '<div class="empty">Carregando cartas…</div>';
        else if (!decks.length) html += '<div class="empty">Não achei decks salvos neste navegador. Monte ou importe um deck no editor do site.</div>';
        else {
          deckSel = Math.min(deckSel, decks.length - 1);
          html += decks.map((d, i) => `<button class="btn ${i === deckSel ? 'on' : ''}" data-deck="${i}">${esc(d.name)}</button>`).join('');
          html += `<div style="margin-top:4px">${deckReport(decks[deckSel])}</div>`;
        }
      }
      // não perde a rolagem nem fecha a carta que você abriu pra ler
      if (html === lastHtml) return;
      lastHtml = html;
      const keepTop = body.scrollTop;
      const openKey = (e) => (e.className ? e.className.split(' ')[0] : '') + ':' + ((e.dataset && e.dataset.code) || (e.textContent || '').slice(0, 40));
      const opened = new Set([...body.querySelectorAll('.card.open,.step.open,.hero.open,.keep.open')].map(openKey));
      body.innerHTML = html;
      if (opened.size) body.querySelectorAll('.card,.step,.hero,.keep').forEach((e) => { if (opened.has(openKey(e))) e.classList.add('open'); });
      body.scrollTop = keepTop;
    }
    return { host, render, status: (m) => { statusMsg = m; render(); } };
  })();

  let timer = null;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      S.state = readState();
      S.lastAdvice = S.state && S.prompt ? suggestions(S.state) : null;
      S.lastAdviceFor = S.prompt;
      S.lastAdviceState = S.state;
      ui.render();
    }, 120);
  }
  ui.render = ui.render.bind(ui);
  boot().catch((e) => ui.status('Erro ao iniciar: ' + e.message));
})();
