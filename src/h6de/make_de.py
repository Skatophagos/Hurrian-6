# regenerate the German sources (page.html, engine.js, ui.js) from the English ones.
# Each pair in page_tr.py and ui_*.py is (English snippet, German snippet); a snippet that is no longer in the
# English source is listed and stops the build, so that no English sentence slips into the German page unnoticed.
import os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))


def rd(p):
    return open(p, encoding='utf-8').read()


def pairs(name):
    ns = {}
    exec(rd(name + '.py'), ns)
    return ns['P']


def translate(s, P):
    miss = []
    for a, b in P:
        if a not in s: miss.append(a[:100]); continue
        s = s.replace(a, b)
    return s, miss


P = pairs('page_tr')
page, page_miss = translate(rd('../h6/page.html'), P)
print('German: page pairs', len(P), 'missing:', len(page_miss)); [print('  -', m) for m in page_miss]

E = [("label: 'voice enters'", "label: 'Stimme setzt ein'"), ("label: 'l. ' + LINE_NUMS[li]", "label: 'Z. ' + LINE_NUMS[li]"),
     ("label: 'l. ' + sp.line", "label: 'Z. ' + sp.line"), ("!x.label.startsWith('closing')", "!(x.label.startsWith('closing') || x.label.startsWith('Schluss'))"),
     ("d: a + ' or ' + b", "d: a + ' oder ' + b"), ("/[?\\[x]|or/.test(p.d)", "/[?\\[x]|oder/.test(p.d)")]  # a numeral read two ways
engine, engine_miss = translate(rd('../h6/engine.js'), E)

P = []
for f in ['ui_p1', 'ui_p2', 'ui_p3', 'ui_p4', 'ui_p5', 'ui_p6', 'ui_p7', 'ui_extra']:
    P += pairs(f)
P += [("  'Editions and collations': [", "  'Editionen und Kollationen': ["), ("  'Babylonian theory texts': [", "  'Babylonische Theorietexte': ["),
      ("  'Readings of the notation': [", "  'Lesungen der Notation': ["), ("  'Music at Ugarit': [", "  'Musik in Ugarit': ["), ("  'Analysis and critique': [", "  'Analyse und Kritik': [")]
ui, ui_miss = translate(rd('../h6/ui.js'), P)
print('German: ui pairs', len(P), 'unexpected misses:', engine_miss + ui_miss)
if page_miss or engine_miss or ui_miss:
    sys.exit('The German edition is out of step with the English sources: bring the pairs above up to date in src/h6de/.')

for name, s in (('page.html', page), ('engine.js', engine), ('ui.js', ui)):
    open(name, 'w', encoding='utf-8').write(s)
