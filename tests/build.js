// Gera tests/.build/test.js a partir do assistant.js, expondo ganchos só pra teste.
const fs = require('fs'), path = require('path');
let s = fs.readFileSync(path.join(__dirname, '..', 'assistant.js'), 'utf8');
const swap = (a, b) => { if (!s.includes(a)) throw new Error('âncora não achada: ' + a); s = s.replace(a, b); };
swap('  window.__duelAssistant = true;', '  window.__duelAssistant = true; window.__DA_TEST = () => ({S});');
swap('  const adviceText = (items)', '  window.__DA_SUG = (st) => suggestions(st).map((i) => i.kind + " | " + i.html.replace(/<[^>]+>/g, ""));\n  window.__DA_RAW_SUG = (st) => suggestions(st);\n  window.__DA_SNAP = (st, m) => snapshotOf(st, m);\n  window.__DA_PLAN = (st, c) => synchroPlan(st, c); window.__DA_VOTE = voteMe; window.__DA_TRUST = trusted; window.__DA_MSG = onMessage; window.__DA_READ = readState; window.__DA_RESET = resetDuel;\n  const adviceText = (items)');
fs.mkdirSync(path.join(__dirname, '.build'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '.build', 'test.js'), s);
