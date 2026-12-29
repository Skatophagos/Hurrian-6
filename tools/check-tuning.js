/* Checks the microtuning of the seven strings (src/h6/engine.js):
     node tools/check-tuning.js
   A string set by the listener sounds as it was set; one that is not set sounds as the score prints it, or plain where
   nothing is printed. What is set and what is printed are never added up. */
const path = require('path'), E = require(path.join(__dirname, '../src/h6/engine.js'));
const cfgOf = p => Object.assign({}, E.DEFAULT_CFG, E.PRESETS[p].cfg), wrong = [], near = (a, b) => Math.abs(a - b) < .01;
const sounds = cfg => { // cents above the plain string, note by note
  const R = E.realize(cfg), fr = E.freqs(cfg, 0, 0), plain = E.freqs(Object.assign({}, cfg, { micro: '' }), 0, 0);
  return R.events.filter(e => e.s.length && e.kind !== 'rest').flatMap(e => e.s.map((s, j) => ({ i: ((s - 1) % 7 + 7) % 7, c: 1200 * Math.log2(E.freqAt(fr, cfg, s) / E.freqAt(plain, cfg, s)) + (e.c ? e.c[j] : 0) })));
};
let n = 0;
for (const p of E.PRESET_ORDER) {
  const base = cfgOf(p), printed = sounds(base); if (!printed.length) continue; n++;
  for (const micro of ['0,0,0,0,0,0,0', '-68,0,0,-68,0,0,100', '10,-20,30,-40,50,-60,70', ',,-50,,,,', '-68,,,0,,,']) {
    const own = micro.split(',').map(x => x === '' ? null : +x), now = sounds(Object.assign({}, base, { micro }));
    if (now.length !== printed.length) wrong.push(`${p} ${micro}: ${now.length} notes instead of ${printed.length}`);
    now.forEach((x, k) => { const want = own[x.i] != null ? own[x.i] : printed[k].c; if (!near(x.c, want)) wrong.push(`${p} ${micro}: note ${k + 1}, string ${x.i + 1} sounds ${x.c.toFixed(1)} cents off instead of ${want.toFixed(1)}`); });
  }
}
/* what the sliders show for the maqamised score, line by line: Gibson 2026, illus. 17 */
const R = E.realize(cfgOf('dumbrill14')), l5 = E.tuningNow(R, 0).map(Math.round).join(), l9 = E.tuningNow(R, 4).map(Math.round).join();
if (l5 !== '-68,0,0,-68,0,0,100') wrong.push('l. 5 shows ' + l5); if (l9 !== '0,0,0,0,0,113,23') wrong.push('l. 9 shows ' + l9);
console.log(wrong.length ? wrong.slice(0, 20).join('\n') + `\n${wrong.length} wrong` : `${n} readings, five tunings each: a string sounds as it was set, or as printed, never both`); process.exit(wrong.length ? 1 : 0);
