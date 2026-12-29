# -*- coding: utf-8 -*-
# German only: „…“ round values that the code inserts, and the decimal comma where a number is shown as text
P = [
('· ${(f * octaveOf(S.cfg, S.k)).toFixed(1)} Hz`', "· ${(f * octaveOf(S.cfg, S.k)).toFixed(1).replace('.', ',')} Hz`"),
('<i>${esc(D.akk)}</i>, “${esc(D.gloss)}”</dd>', '<i>${esc(D.akk)}</i>, „${esc(D.gloss)}“</dd>'),
('<i>${esc(DICH[key].akk)}</i>, “${esc(DICH[key].gloss)}”<br>', '<i>${esc(DICH[key].akk)}</i>, „${esc(DICH[key].gloss)}“<br>'),
('<td class="wrap">“${esc(D.gloss)}”', '<td class="wrap">„${esc(D.gloss)}“'),
('${iv.cents.toFixed(1)}¢', "${iv.cents.toFixed(1).replace('.', ',')}¢"),
('lab += `·${+e.d.toFixed(2)}`;', "lab += `·${String(+e.d.toFixed(2)).replace('.', ',')}`;"),
('lab += `·${e.d}`;', "lab += `·${String(e.d).replace('.', ',')}`;"),
('${per.toFixed(2)}</div>', "${per.toFixed(2).replace('.', ',')}</div>"),
("Math.round(100 * a / b) + '%'", "Math.round(100 * a / b) + '\\u00a0%'"),
]
