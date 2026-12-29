/* Checks the plates of Dumbrill 2005 as they are entered here (DUM05 in src/h6/appx.js) against his own text and rules:
     node tools/check-plates.js        (add -v to list every term that differs)
   1. every line of a plate exists in his transliteration and has one entry for each term of that line;
   2. every entry is made of pitches and lengths only, or his x;
   3. how the plates stand to the rules taken from his h.6: counted by kind.
   The plates were read by eye from the book (Dumbrill 2005, Plates 8–52); this check cannot see the book. It only shows
   that what was entered is consistent, and it prints the places where plate and rules part so that they can be looked up. */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), verbose = process.argv.includes('-v');
const strip = s => s.replace(/\nif \(typeof module[^\n]*\n?/g, '\n');
const W = new Function(['engine.js', 'lar.js', 'appx.js'].map(f => strip(fs.readFileSync(path.join(root, 'src/h6', f), 'utf8'))).join('\n') + '\nreturn { FRAG, DUM05, realizePiece, plateDiff };')();
const NAMES = ['c', 'd', 'e', 'f', 'g', 'a', 'b'], nm = s => { const D = 37 - (s - 1); return NAMES[((D % 7) + 7) % 7] + Math.floor(D / 7); }; // string 1 = e5, falling
let bad = 0, terms = 0, differ = 0; const kinds = {};
for (const id of Object.keys(W.DUM05)) {
  const f = W.FRAG.find(x => x.id === id), P = W.DUM05[id];
  if (!f) { console.log(id, 'is not among the pieces'); bad++; continue; }
  for (const [ln, arr] of Object.entries(P.lines)) {
    const m = f.mus.find(x => x[0] === +ln);
    if (!m) { console.log(`${id} l. ${ln}: not in the text`); bad++; continue; }
    if (m[1].length !== arr.length) { console.log(`${id} l. ${ln}: ${m[1].length} terms in the text, ${arr.length} on the plate`); bad++; }
    for (const x of arr) for (const tok of x.split(/\s+/).filter(Boolean)) if (tok !== 'x' && !/^[a-g][3-5]:(\.5|[1-9]\d*)$/.test(tok)) { console.log(`${id} l. ${ln}: cannot read “${tok}”`); bad++; }
  }
  const R = W.realizePiece(id, { rule: 'dumbrill', text: 'D' }), X = W.plateDiff(id);
  if (!R.plate) { console.log(id, 'is not played from its plate'); bad++; }
  terms += X.terms; differ += X.diff.length; for (const d of X.diff) for (const k of d.kinds) kinds[k] = (kinds[k] || 0) + 1;
  console.log(`${id.padEnd(5)} Plate ${String(P.plate).padStart(2)}: ${String(R.onsets).padStart(2)} notes, ${R.events.filter(e => e.open).length} left open; ${X.diff.length} of ${X.terms} terms differ from the rules, ${X.real} by more than an open last note`);
  if (verbose) for (const d of X.diff) if (d.kinds.join() !== 'open') console.log(`      l. ${d.line} ${d.tl}: [${d.plate.map(e => nm(e.s) + ':' + e.d).join(' ')}${d.open ? ' x' : ''}] rules [${d.rule.map(e => nm(e.s) + ':' + e.d).join(' ')}] ${d.kinds.join(', ')}`);
}
console.log(`${Object.keys(W.DUM05).length} plates, ${terms} terms, ${differ} differ:`, Object.entries(kinds).map(([k, n]) => `${k} ${n}`).join(', '));
console.log(bad ? `${bad} problem${bad > 1 ? 's' : ''}` : 'plates: no problems'); process.exit(bad ? 1 : 0);
