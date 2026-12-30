/* Checks what follows when a piece has been played (follows and ends in src/h6/appx.js): once, round and round, the readings
   in turn or by lot, a list of pieces as numbered or shuffled. Usage: node tools/check-lists.js */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const strip = s => s.replace(/if \(typeof module[^\n]*\n?/g, '');
const W = new Function(['engine.js', 'lar.js', 'appx.js'].map(f => strip(fs.readFileSync(path.join(root, 'src/h6', f), 'utf8'))).join('\n') + '\nreturn { PIECES, TURN, LISTS, follows, ends };')();
const { PIECES, TURN, LISTS, follows, ends } = W; let bad = 0; const ok = (what, got, want) => { const g = JSON.stringify(got), w = JSON.stringify(want); if (g !== w) { bad++; console.log('!!', what, g, 'expected', w); } };
ok('lists', [LISTS.others.length, LISTS.all.length, LISTS.all[0]], [17, 18, 'h.6']);
ok('once, one piece', follows('h.6', 'west', { list: '', loop: 'once', order: 'row' }), null);
ok('repeat, one piece', follows('h.6', 'west', { list: '', loop: 'one', order: 'row' }), { piece: 'h.6', rule: 'west' });
ok('in turn, one piece', follows('h.6', 'west', { list: '', loop: 'all', order: 'row' }), { piece: 'h.6', rule: TURN[(TURN.indexOf('west') + 1) % TURN.length] });
{ const seen = new Set(); for (let i = 0; i < 300; i++) seen.add(follows('h.6', 'west', { list: '', loop: 'rand', order: 'row' }).rule); ok('by lot: every other rule, never the same', [seen.size, seen.has('west'), seen.has('gibson')], [TURN.length - 1, false, false]); }
{ let p = PIECES[0], n = 1, r = 'kilmer'; for (;;) { const N = follows(p, r, { list: 'others', loop: 'once', order: 'row' }); if (!N) break; ok('order', N.piece, PIECES[n]); ok('same rules', N.rule, 'kilmer'); p = N.piece; n++; } ok('once through the others', n, 17); }
{ let p = 'h.6', seq = [p], r = TURN[0]; for (let i = 0; i < 20; i++) { const N = follows(p, r, { list: 'all', loop: 'all', order: 'row' }); p = N.piece; r = N.rule; seq.push(p); } ok('h.6 and the others, round and round', [seq[17], seq[18], seq[19], r], [PIECES[16], 'h.6', PIECES[0], TURN[20 % TURN.length]]); }
{ const done = []; let p = PIECES[3], seq = [p]; for (;;) { const N = follows(p, 'west', { list: 'others', loop: 'once', order: 'mix' }, done); if (!N) break; p = N.piece; seq.push(p); } ok('shuffled once: each piece once', [seq.length, new Set(seq).size], [17, 17]); }
{ const done = []; let p = PIECES[0], seq = [p]; for (let i = 0; i < 50; i++) { p = follows(p, 'west', { list: 'others', loop: 'one', order: 'mix' }, done).piece; seq.push(p); } ok('shuffled round and round: each pass has all, no piece twice running', [new Set(seq.slice(0, 17)).size, new Set(seq.slice(17, 34)).size, seq.some((x, i) => i && x === seq[i - 1])], [17, 17, false]); }
ok('a piece outside the list starts it', follows('h.6', 'west', { list: 'others', loop: 'one', order: 'row' }).piece, PIECES[0]);
ok('ends', [ends('h.6', { list: '', loop: 'one' }), ends(PIECES[16], { list: 'others', loop: 'once', order: 'row' }), ends(PIECES[15], { list: 'others', loop: 'once', order: 'row' })], [false, true, false]);
console.log(bad ? bad + ' faults' : 'what follows: no problems');
