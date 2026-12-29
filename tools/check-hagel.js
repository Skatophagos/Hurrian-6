/* Checks the "Hagel" readings of this page against Stefan Hagel's own MIDI files (Music of the Ancient Near East,
   https://www.oeaw.ac.at/kal/mane/, files marked "Copyright Stefan Hagel 1998"). The files are not part of this
   repository; fetch them from his site and give their folder:
     node tools/check-hagel.js <folder with RS_h_2.mid … RS_h_28.mid, RS_19164p.mid, RS_h_6.mid>
   For every piece it compares, stroke by stroke: which strings sound, when (in units of 232 ticks, from the first
   stroke) and for how long, and which string of a pair is struck harder. Result on 29 December 2026: all 17 the same. */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), dir = process.argv[2];
if (!dir) { console.error('usage: node tools/check-hagel.js <folder with the MIDI files>'); process.exit(2); }
const strip = s => s.replace(/\nif \(typeof module[^\n]*\n?/g, '\n');
const W = new Function(['engine.js', 'lar.js', 'appx.js'].map(f => strip(fs.readFileSync(path.join(root, 'src/h6', f), 'utf8'))).join('\n') + '\nreturn { FRAG, PRESETS, realize, realizePiece };')();
function midi(file) { // note-ons with their lengths, from a format 0 or 1 file
  const b = fs.readFileSync(file); if (b.toString('latin1', 0, 4) !== 'MThd') throw new Error('not a MIDI file: ' + file);
  let i = 8 + b.readUInt32BE(4); const notes = [];
  const vlq = () => { let v = 0, c; do { c = b[i++]; v = v << 7 | c & 127; } while (c & 128); return v; };
  while (i < b.length) { const end = i + 8 + b.readUInt32BE(i + 4); i += 8; let t = 0, run = 0; const open = {};
    while (i < end) { t += vlq(); let st = b[i];
      if (st === 0xff) { i += 2; const n = vlq(); i += n; continue; } if (st === 0xf0 || st === 0xf7) { i++; const n = vlq(); i += n; continue; }
      if (st & 0x80) { run = st; i++; } const hi = run & 0xf0, ch = run & 15;
      if (hi === 0xc0 || hi === 0xd0) { i++; continue; } const a = b[i++], c = b[i++];
      if (hi === 0x90 && c) (open[ch + ':' + a] = open[ch + ':' + a] || []).push({ t, p: a, v: c });
      else if (hi === 0x80 || hi === 0x90) { const o = (open[ch + ':' + a] || []).shift(); if (o) { o.d = t - o.t; notes.push(o); } } } i = end; }
  return notes;
}
const STR = { 72: 1, 70: 2, 68: 3, 67: 4, 65: 5, 63: 6, 61: 7, 60: 8, 58: 9 }, U = 232; // his nine strings, c″ down to b♭; one unit of time
const his = file => { const by = new Map(); for (const x of midi(file)) { const t = Math.round((x.t - 14) / U); if (!by.has(t)) by.set(t, { t, d: Math.round(x.d / U), s: [] }); by.get(t).s.push([STR[x.p], x.v]); } const a = [...by.values()].sort((p, q) => p.t - q.t), t0 = a[0].t; return a.map(e => ({ t: e.t - t0, d: e.d, s: e.s.sort((p, q) => p[0] - q[0]) })); };
const ours = R => { const u = R.cfg.unit, ev = R.events.filter(e => e.kind !== 'rest'), t0 = ev[0].t; return ev.map(e => ({ t: (e.t - t0) / u, d: e.d / u, s: e.s.map((s, j) => [s, e.w ? e.w[j] : 0]).sort((p, q) => p[0] - q[0]) })); };
const same = (a, b, strength) => a.length === b.length && a.every((e, i) => e.t === b[i].t && e.d === b[i].d && e.s.map(x => x[0]).join() === b[i].s.map(x => x[0]).join() && (!strength || e.s.every((x, j) => (x[1] > 100) === (b[i].s[j][1] > 1) && (x[1] < 70) === (b[i].s[j][1] < .7))));
let bad = 0, n = 0;
const row = (id, file, R, strength) => { if (!fs.existsSync(file)) return; /* he made no file of this piece */ n++; const a = his(file), b = ours(R), ok = same(a, b, strength); if (!ok) bad++; console.log(id.padEnd(12), ok ? 'the same' : 'DIFFERS', `(${a.length} strokes)`); };
for (const f of W.FRAG) row(f.id, path.join(dir, 'RS_' + f.id.replace('h.', 'h_').replace(/^RS /, '').replace(/[ .]/g, '') + '.mid'), W.realizePiece(f.id, { rule: 'hagel', text: 'L' }), true);
row('h.6', path.join(dir, 'RS_h_6.mid'), W.realize(W.PRESETS.hagel.cfg), false); // one strength throughout in his file of h.6
console.log(bad ? `${bad} of ${n} differ` : `all ${n} files reproduced`); process.exit(bad || !n ? 1 : 0);
