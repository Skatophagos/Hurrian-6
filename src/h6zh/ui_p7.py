# -*- coding: utf-8 -*-
# Dumbrill 2005: the plates of the other pieces, and where they part from his rules
P = [
("const PLATE_KIND = { open: 'last note left open (x)', low: 'an octave lower', high: 'an octave higher', dur: 'held for another length', none: 'not realised', noline: 'line not on the plate', extra: 'realised, though the text leaves it unread', other: 'other notes' };",
 "const PLATE_KIND = { open: '末音留空（x）', low: '低八度', high: '高八度', dur: '时值不同', none: '没有配音', noline: '这一行不在图版上', extra: '文本没有读出，图版却配了音', other: '音不同' };"),
('`<p class="muted">His rules from h.6, not his plate. <button type="button" class="btn small" data-byrule="0">Hear Plate ${DUM05[f.id].plate}</button></p>`',
 '`<p class="muted">这是他在 h.6 上的规则，不是他的图版。<button type="button" class="btn small" data-byrule="0">听图版 ${DUM05[f.id].plate}</button></p>`'),
('`<p class="muted">Dumbrill’s own Plate ${X.plate}, note for note, with a crotchet’s rest between the lines; x is his sign for a note he leaves open, a quaver’s rest here.${X.rem ? \' \' + esc(X.rem) : \'\'} <button type="button" class="btn small" data-byrule="1">Hear his rules instead</button></p>',
 '`<p class="muted">Dumbrill 自己的图版 ${X.plate}，逐音照奏，行与行之间停一个四分音符；x 是他表示“这个音留空不定”的记号，这里当作一个八分休止。${X.rem ? esc(X.rem) : \'\'} <button type="button" class="btn small" data-byrule="1">改听他的规则</button></p>'),
('<summary>Plate against rules: ${X.diff.length} of ${X.terms} terms differ${only ? `, ${only} of them only by the open last note` : \'\'}</summary>',
 '<summary>图版与规则对照：${X.terms} 个术语里有 ${X.diff.length} 个不同${only ? `，其中 ${only} 个只差在末音留空` : \'\'}</summary>'),
("""<span class="muted">· rules: ${esc(seq(d.rule, false, d.kinds.includes('dur')) || '–')} · ${d.kinds.map(k => PLATE_KIND[k]).join(', ')}</span></div>`).join('') || '<div class="muted">Nothing else.</div>'}""",
 """<span class="muted">· 规则：${esc(seq(d.rule, false, d.kinds.includes('dur')) || '–')} · ${d.kinds.map(k => PLATE_KIND[k]).join('、')}</span></div>`).join('') || '<div class="muted">此外没有差异。</div>'}"""),
("${FB.rule === 'dumbrill' && FB.gaps === 'asis' ? ' Dumbrill 2005 prints eighteen of the pieces in notation. With his text chosen, those plates are played as printed, note for note, whatever is set for the qualifiers and single terms; each card lists where plate and rules part. His Figure 3 sets ešgi low (C d e) and gives titarqabli, titimišarte and zirte a high and a low position: that is why the plates put ešgi, and four times titarqabli, an octave below the rules taken from his h.6.' : ''}",
 "${FB.rule === 'dumbrill' && FB.gaps === 'asis' ? 'Dumbrill 2005 把其中十八件印成了五线谱。选用他的文本时，这些图版照印出来的样子逐音演奏，修饰词和单独术语怎么设都不影响它；每张卡片列出图版与规则不同的地方。他的图 3 把 ešgi 放在低位（C d e），又给 titarqabli、titimišarte、zirte 各一个高位和一个低位：所以图版里的 ešgi，以及四处 titarqabli，比从他 h.6 得出的规则低一个八度。' : ''}"),
('title="Dumbrill 2005 prints this piece in notation">Dumbrill 2005, Pl. ${DUM05[f.id].plate}</span>',
 'title="Dumbrill 2005 把这一件印成了五线谱">Dumbrill 2005，图版 ${DUM05[f.id].plate}</span>'),
]
