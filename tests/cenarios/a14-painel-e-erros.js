const fs = require('fs'), path = require('path');

// Mock mínimo de DOM para verificar:
// 1) body.innerHTML não é reescrito quando o HTML é igual
// 2) .card, .step, .hero e .keep abertos continuam abertos após redesenho
// 3) erros em remember() e EQUIP disparam console.warn em vez de silenciar
let htmlWrites = 0;
const openItems = [
  { className: 'card open', dataset: { code: '58820853' }, textContent: 'Shura', classList: { add() {} } },
  { className: 'step open', dataset: {}, textContent: 'Passo 2: atacar', classList: { add() {} } },
  { className: 'hero open', dataset: {}, textContent: 'Faça agora', classList: { add() {} } },
  { className: 'keep open', dataset: {}, textContent: 'Kalut', classList: { add() {} } },
];
let nextItems = [];
const mkNext = () => [
  { className: 'card', dataset: { code: '58820853' }, textContent: 'Shura', opened: false, classList: { add(c) { if (c === 'open') this._p.opened = true; } } },
  { className: 'step', dataset: {}, textContent: 'Passo 2: atacar', opened: false, classList: { add(c) { if (c === 'open') this._p.opened = true; } } },
  { className: 'hero', dataset: {}, textContent: 'Faça agora', opened: false, classList: { add(c) { if (c === 'open') this._p.opened = true; } } },
  { className: 'keep', dataset: {}, textContent: 'Kalut', opened: false, classList: { add(c) { if (c === 'open') this._p.opened = true; } } },
].map((x) => { x.classList._p = x; return x; });

let helpClick = null;
let tabJogClick = null;
let bodyHtml = '';
const dummy = () => ({
  style: {}, classList: { toggle() {} }, addEventListener() {}, textContent: '', innerHTML: '',
  querySelector: () => dummy(), querySelectorAll: () => [], appendChild() {}, getBoundingClientRect: () => ({}),
});
const bodyEl = {
  style: {}, scrollTop: 42,
  classList: { toggle() {} },
  addEventListener() {},
  get innerHTML() { return bodyHtml; },
  set innerHTML(v) { htmlWrites++; bodyHtml = v; nextItems = mkNext(); },
  querySelectorAll(sel) {
    if (sel.includes('.open')) return openItems;
    if (sel.includes('.step')) return nextItems;
    return [];
  },
  querySelector() { return dummy(); },
};
const helpBtn = { ...dummy(), addEventListener(ev, fn) { if (ev === 'click') helpClick = fn; } };
const tabJogBtn = { ...dummy(), dataset: { t: 'jog' }, addEventListener(ev, fn) { if (ev === 'click') tabJogClick = fn; } };
const rootEl = {
  innerHTML: '',
  querySelector(sel) {
    if (sel === '.b') return bodyEl;
    if (sel === '[data-a=help]') return helpBtn;
    return dummy();
  },
  querySelectorAll(sel) {
    if (sel === '.tabs button') return [tabJogBtn];
    return [];
  },
};

global.window = globalThis;
global.addEventListener = () => {};
global.removeEventListener = () => {};
global.document = {
  createElement: () => ({ ...dummy(), attachShadow: () => rootEl }),
  querySelector: () => null,
  querySelectorAll: () => [],
  body: dummy(),
  documentElement: dummy(),
};
global.getComputedStyle = () => ({ fontFamily: '' });
const store = {};
global.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; } };
performance.getEntriesByType = () => [];

const warns = [];
console.warn = (...a) => warns.push(a.map(String).join(' '));

eval(fs.readFileSync(path.join(__dirname, '..', '.build', 'test.js'), 'utf8'));
const { S } = window.__DA_TEST();

// 1) Primeiro render na aba Jogada + clique repetido na mesma aba (HTML igual -> não reescreve)
tabJogClick();
const writesAfterFirst = htmlWrites;
tabJogClick();
const writesAfterSame = htmlWrites;
console.log('pula_redesenho_html_igual:', writesAfterFirst === 1 && writesAfterSame === 1);

// 2) Mudança de HTML (abre legenda) reescreve e mantém .open em card, step, hero e keep
helpClick();
console.log('escreve_quando_muda:', htmlWrites === 2);
console.log('abertos_mantidos:', nextItems.map((x) => `${x.className}:${x.opened}`).join(','));

// 3) catch em remember() e EQUIP disparam console.warn
const origMap = S.oppMem;
S.oppMem = null;
window.__DA_MSG({ type: 36, location: 8, cards: [] });
S.oppMem = origMap;

const origEq = S.equips;
S.equips = { filter() { throw new Error('equip_err'); } };
window.__DA_MSG({ type: 93, card: { controller: 0, sequence: 0 }, target: { controller: 0, sequence: 0 } });
S.equips = origEq;

console.log('warns_capturados:', warns.length === 2, warns.every((w) => w.includes('[assistente]')));
process.exit(0);
