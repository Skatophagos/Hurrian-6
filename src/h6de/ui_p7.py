# -*- coding: utf-8 -*-
# Appendix B: the plates of Dumbrill 2005
P = [
("const PLATE_KIND = { open: 'last note left open (x)', low: 'an octave lower', high: 'an octave higher', dur: 'held for another length', none: 'not realised', noline: 'line not on the plate', extra: 'realised, though the text leaves it unread', other: 'other notes' };",
 "const PLATE_KIND = { open: 'letzter Ton offen gelassen (x)', low: 'eine Oktave tiefer', high: 'eine Oktave höher', dur: 'andere Dauer', none: 'nicht umgesetzt', noline: 'Zeile nicht auf der Notentafel', extra: 'umgesetzt, obwohl der Text es ungelesen lässt', other: 'andere Töne' };"),
('`<p class="muted">His rules from h.6, not his plate. <button type="button" class="btn small" data-byrule="0">Hear Plate ${DUM05[f.id].plate}</button></p>`',
 '`<p class="muted">Seine Regeln aus h.6, nicht seine Notentafel. <button type="button" class="btn small" data-byrule="0">Plate ${DUM05[f.id].plate} hören</button></p>`'),
('`<p class="muted">Dumbrill’s own Plate ${X.plate}, note for note; x, a note he leaves open, is a rest.${X.rem ? \' \' + esc(X.rem) : \'\'} <button type="button" class="btn small" data-byrule="1">Hear his rules instead</button></p>',
 '`<p class="muted">Dumbrills eigene Notentafel, Plate ${X.plate}, Ton für Ton; x, ein Ton, den er offen lässt, ist eine Pause.${X.rem ? \' \' + esc(X.rem) : \'\'} <button type="button" class="btn small" data-byrule="1">Stattdessen seine Regeln hören</button></p>'),
("<summary>Plate against rules: ${X.diff.length} of ${X.terms} terms differ${only ? `, ${only} of them only by the open last note` : ''}</summary>",
 "<summary>Notentafel gegen Regeln: ${X.diff.length} von ${X.terms} Termini ${X.diff.length === 1 ? 'weicht' : 'weichen'} ab${only ? `, ${only} davon nur durch den offenen letzten Ton` : ''}</summary>"),
('<span class="muted">· rules: ${esc(seq(d.rule, false, d.kinds.includes(\'dur\')) || \'–\')} · ${d.kinds.map(k => PLATE_KIND[k]).join(\', \')}</span></div>`).join(\'\') || \'<div class="muted">Nothing else.</div>\'}',
 '<span class="muted">· Regeln: ${esc(seq(d.rule, false, d.kinds.includes(\'dur\')) || \'–\')} · ${d.kinds.map(k => PLATE_KIND[k]).join(\', \')}</span></div>`).join(\'\') || \'<div class="muted">Sonst nichts.</div>\'}'),
("' With his own text chosen, the eighteen pieces that Dumbrill 2005 prints in notation are played as printed; each card lists where plate and rules part.'",
 "' Ist sein eigener Text gewählt, werden die achtzehn Stücke, die Dumbrill 2005 in Notenschrift druckt, gespielt wie gedruckt; jede Karte führt auf, wo Notentafel und Regeln auseinandergehen.'"),
('title="Dumbrill 2005 prints this piece in notation">Dumbrill 2005, Pl. ${DUM05[f.id].plate}</span>',
 'title="Dumbrill 2005 druckt dieses Stück in Notenschrift">Dumbrill 2005, Pl. ${DUM05[f.id].plate}</span>'),
]
