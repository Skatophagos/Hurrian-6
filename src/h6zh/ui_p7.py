# -*- coding: utf-8 -*-
# Dumbrill 2005: the plates of the other pieces, and where they part from his rules
P = [
("const PLATE_KIND = { open: 'last note left open (x)', low: 'an octave lower', high: 'an octave higher', dur: 'held for another length', none: 'not realised', noline: 'line not on the plate', extra: 'realised, though the text leaves it unread', other: 'other notes' };",
 "const PLATE_KIND = { open: '末音留空（x）', low: '低八度', high: '高八度', dur: '时值不同', none: '没有配音', noline: '这一行不在图版上', extra: '文本没有读出，图版却配了音', other: '音不同' };"),
('`<p class="muted">His rules from h.6, not his plate. <button type="button" class="btn small" data-byrule="0">Hear Plate ${DUM05[f.id].plate}</button></p>`',
 '`<p class="muted">这是他在 h.6 上的规则，不是他的图版。<button type="button" class="btn small" data-byrule="0">听图版 ${DUM05[f.id].plate}</button></p>`'),
('`<p class="muted">Dumbrill’s own Plate ${X.plate}, note for note; x, a note he leaves open, is a rest.${X.rem ? \' \' + esc(X.rem) : \'\'} <button type="button" class="btn small" data-byrule="1">Hear his rules instead</button></p>',
 '`<p class="muted">Dumbrill 自己的图版 ${X.plate}，逐音照奏；x 是他留空的音，这里休止。${X.rem ? esc(X.rem) : \'\'} <button type="button" class="btn small" data-byrule="1">改听他的规则</button></p>'),
('<summary>Plate against rules: ${X.diff.length} of ${X.terms} terms differ${only ? `, ${only} of them only by the open last note` : \'\'}</summary>',
 '<summary>图版与规则对照：${X.terms} 个术语里有 ${X.diff.length} 个不同${only ? `，其中 ${only} 个只差在末音留空` : \'\'}</summary>'),
("""<span class="muted">· rules: ${esc(seq(d.rule, false, d.kinds.includes('dur')) || '–')} · ${d.kinds.map(k => PLATE_KIND[k]).join(', ')}</span></div>`).join('') || '<div class="muted">Nothing else.</div>'}""",
 """<span class="muted">· 规则：${esc(seq(d.rule, false, d.kinds.includes('dur')) || '–')} · ${d.kinds.map(k => PLATE_KIND[k]).join('、')}</span></div>`).join('') || '<div class="muted">此外没有差异。</div>'}"""),
("' With his own text chosen, the eighteen pieces that Dumbrill 2005 prints in notation are played as printed; each card lists where plate and rules part.'",
 "'选用他自己的文本时，Dumbrill 2005 印成五线谱的十八件照图版演奏；每张卡片列出图版与规则不同的地方。'"),
('title="Dumbrill 2005 prints this piece in notation">Dumbrill 2005, Pl. ${DUM05[f.id].plate}</span>',
 'title="Dumbrill 2005 把这一件印成了五线谱">Dumbrill 2005，图版 ${DUM05[f.id].plate}</span>'),
]
