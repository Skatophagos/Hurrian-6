/* Deutsche Ausgabe: Übersetzung der Datenebene (überschreibt die englischen Erläuterungen in engine.js / appx.js; Umschriften, Namen und Literaturangaben bleiben) */
(() => {
const set = (o, k, v) => { if (o && o[k] !== undefined) o[k] = v; };

/* Saitennamen (Nabnītu XXXII) */
['', 'vordere', 'nächste (zweite)', 'dritte, ‚dünne‘', 'vierte, ‚kleine‘, von Ea geschaffen', 'fünfte, ‚mittlere‘', 'vierte von hinten', 'dritte von hinten', 'zweite von hinten', 'hinterste'].forEach((v, i) => { if (i) STRING_NAMES[i] = v; });

/* die vierzehn Saitenpaare */
const DG = {
  nish: ['Heben der Ferse', 'Früher nīš GABA.RI, „Heben des Gegenstücks“, gelesen; von Mirelman & Krispijn 2009 neu gelesen als nīš tuḫrim.', 'nicht auf h.6 (miš-tuḫri? auf h.30)'],
  sherum: ['Lied, Weise'], ishartum: ['gerade, in Ordnung'], shalshatum: ['(die) dritte'], embubum: ['Rohrpfeife'], rebutum: ['(die) vierte'],
  nidqablim: ['Niederwerfen der Mitte'], isqum: ['Los, Anteil', 'Fehlt in h.6, außer in Duchesne-Guillemins Ergänzung [ešgi] in Z. 5.'],
  qablitum: ['mittlere'], titurqablitim: ['Brücke der mittleren'], kitmum: ['Bedecken, Schließen'], titurishartim: ['Brücke des išartum'],
  pitum: ['Öffnen', '', 'in Ugarit nicht belegt'], zerdum: ['Bedeutung umstritten']
};
for (const k in DG) { const d = DICH[k]; if (!d) continue; d.gloss = DG[k][0]; if (DG[k][1]) d.note = DG[k][1]; if (DG[k][2]) d.gib = DG[k][2]; }

/* Editionen */
const RD = {
  DL: [null, 'An der Tafel kollationiert; der Grundtext, den Thiel, Černý, Krispijn und Gibson verwenden.'],
  L: [null, 'Ugaritica V, S. 463. Gelesen, bevor Güterbock die Termini identifizierte; die Grundlage der frühesten Übertragungen.'],
  Wu: ['Wulstan 1971 (nach Laroche)', 'Laroche 1968, wie Wulstan ihn überträgt: Er setzt in Z. 6 [šaššate] für „X-X-te“ ein und gibt tup-pu-nu in Z. 7 einen Ton. Der ungelesene Terminus in Z. 5 erhält keinen Ton.'],
  Ki: [null, 'RA 68, Abb. 4. Liest ˹ša/ši?-ni?˺ („wiederholen“), wo D&L später ša-aḫ-ri 1 i-šar-te lesen.'],
  DG: [null, 'Laroche 1968 mit ihrer Emendation em-bu-be (für tup-pu-nu), ihren Ergänzungen [ešgi] (= isqum, Saiten 1·3) in Z. 5 und [šaššate] in Z. 6 sowie [1] für die beiden verlorenen Zahlen in Z. 7 (Abb. 9 ihres Heftes von 1984).'],
  Du: [null, 'Die Zahlen seiner eigenen Umsetzung (Plate 5 der Ausgabe von 2005 seines Buches von 1998). Seine Abb. 5 druckt in Z. 7 šaššate 2 … titimišarte 2 und beendet Z. 10 mit kitme 4 qablite 4; die Notentafel spielt šaššate 1 … titimišarte 4 und hört bei kitme 2 auf. uštamari ist eine fallende Skala.'],
  Du14: [null, 'ARAM 26 (2014), „Author’s interpretation of H6“: jede Zeile 36 Achtel. Zeile 5 endet mit titimišarte 3, uštamari bezeichnet nur das Ende der Einleitung; Z. 10 hat fünf Termini.'],
  Du17: ['Dumbrill ab 2014, maqamisiert (Gibson 2026, Abb. 17)', 'Die Termini und Zahlen, die in Gibson 2026, Abb. 17, über den Notensystemen gedruckt sind. Gegenüber der Partitur in ARAM 26 (2014): Z. 5 endet mit uštamari allein, gespielt a b c mit einer Fermate; Z. 7 hat šaššate 2 irbute 3 … titimišarte 2; Z. 10 lautet kitme 2, qablite 3, kitme 1, qablite 4, kitme 4. In Z. 7 und 10 haben einige gehaltene Töne nicht die Länge der Zahl über ihnen (šaššate 2 dauert drei Schläge, titimišarte 2 vier, kitme 4 zwei); sie werden gespielt, wie sie im Notensystem stehen.'],
  T: [null, 'Folgt D&L; trennt uš-ta-ma a-ri.'],
  Kr: [null, 'Folgt D&L mit hurritischen Endungen -e/-le.'],
  Gi: [null, 'D&L, an Fotos überprüft: 4 kann in Z. 8–10 auch 5 sein; in Z. 7 irbute 1[+x]; die letzte Zahl ist beschädigt.']
};
for (const k in RD) { const r = READINGS[k]; if (!r) continue; if (RD[k][0]) r.name = RD[k][0]; r.note = RD[k][1]; }
set(READINGS.Du17, 'short', 'Dumbrill maqamisiert');

/* Feinstimmung */
set(TEMPER.pyth, 'name', 'pythagoreisch (Kette aus 3:2)');
set(TEMPER.hagelK, 'name', 'Hagel 2005, akustisch reines kitmu (c = 4:3 über g)');
set(TEMPER.hagelE, 'name', 'Hagel 2005, akustisch reines embūbu (c = 3:2 über f; seine MIDI-Dateien)');
set(TEMPER.hagelM, 'name', 'Hagel 2005, c zwischen beiden');

/* griechische Gattungen */
const GK = { Dorian: 'dorisch', Phrygian: 'phrygisch', Lydian: 'lydisch', Mixolydian: 'mixolydisch', Hypodorian: 'hypodorisch', Hypophrygian: 'hypophrygisch', Hypolydian: 'hypolydisch' };
for (const k in GREEK) GREEK[k] = GK[GREEK[k]] || GREEK[k];

/* Intervallnamen: erst bei der Anzeige übersetzt, intern gelten die englischen Namen */
const IV = { 'diatonic semitone': 'diatonischer Halbton', 'large semitone': 'großer Halbton', 'minor tone': 'kleiner Ganzton', 'pure minor third': 'reine kleine Terz', 'pure major third': 'reine große Terz', 'wide minor third': 'weite kleine Terz', 'wide fourth (wolf)': 'weite Quarte (Wolf)', 'narrow fifth (wolf)': 'enge Quinte (Wolf)', 'augmented fourth': 'übermäßige Quarte', 'diminished fifth': 'verminderte Quinte', 'pure minor sixth': 'reine kleine Sexte', 'pure major sixth': 'reine große Sexte', 'wide minor sixth': 'weite kleine Sexte', limma: 'Limma', apotome: 'Apotome', tone: 'Ganzton', 'minor third': 'kleine Terz', 'ditone (major third)': 'Ditonus (große Terz)', 'perfect fourth': 'reine Quarte', 'perfect fifth': 'reine Quinte', 'minor sixth': 'kleine Sexte', 'major sixth': 'große Sexte', 'minor seventh': 'kleine Septime', 'major seventh': 'große Septime', octave: 'Oktave', interval: 'Intervall' };
const GEN = { unison: 'Prime', semitone: 'Halbton', tone: 'Ganzton', 'minor third': 'kleine Terz', 'major third': 'große Terz', fourth: 'Quarte', tritone: 'Tritonus', fifth: 'Quinte', 'minor sixth': 'kleine Sexte', 'major sixth': 'große Sexte', 'minor seventh': 'kleine Septime', 'major seventh': 'große Septime', octave: 'Oktave', interval: 'Intervall' };
const _iv = intervalOf;
window.intervalOf = function (cfg, k, a, b) { const r = _iv(cfg, k, a, b); if (IV[r.name]) r.name = IV[r.name]; else if (/, tempered$/.test(r.name)) { const g = r.name.replace(/, tempered$/, ''); r.name = (GEN[g] || g) + ', temperiert'; } return r; };

/* Zeichen mit zwei möglichen Lesungen: „A oder B“ */
const _sn = signName;
window.signName = k => _sn(k).replace(/ or /g, ' oder ');

/* Quellen der Übertragungen */
set(PUB.wulstan, 'src', 'Wulstan 1971, Übertragung von h.6 (Achtel; Laroches Text)');
set(PUB.vitale, 'src', 'Vitale 1982, Tableau XIV (2/4-Takte in Z. 5 und 10, sonst 3/4)');
set(PUB.dumbrill, 'src', 'Dumbrill 2005, Plate 5 (zweite Auflage seines Buches von 1998)');
set(PUB.dumbrill14, 'src', 'Dumbrill ab 2014, „Oriental-style interpretation and maqamized modification“, in Gibson 2026, Abb. 17');
set(PUB.kilmer, 'src', 'Kilmer 1974, Abb. 7–8 (Zweiklänge, einer je Silbe)');
set(PUB.dg, 'src', 'Duchesne-Guillemin 1977, S. 21 (= 1984, Abb. 11), nach C. Goransons Neusatz');
if (typeof DUM05 !== 'undefined') { set(DUM05['h.4'], 'rem', 'In Z. 3 sind die fünf Schläge eine ganze Note mit übergebundener Viertel.'); set(DUM05['h.8'], 'rem', 'Der lange Ton von Z. 18 ist als ganze Note gedruckt, bezeichnet mit „– 10“.'); set(DUM05['h.20'], 'rem', 'Die Notentafel trägt die Bildunterschrift „transliteration of H20“.'); set(DUM05['h.23'], 'rem', 'Die Zeilen 3 und 4 sind als eine gedruckt, bezeichnet mit „3 + 4“; die Töne stehen hier unter Z. 3.'); }
PUB.vitale.lines[0][4] = PUB.vitale.lines[0][4].replace('!voice_enters', '!Stimme_setzt_ein');
for (const sg of PUB.kilmer.order) sg.lab = sg.lab.replace(/^lyr\. (\d)/, 'Lied Z. $1').replace(/^refrain/, 'Refrain').replace(/^closing/, 'Schluss'); // engine.js der deutschen Ausgabe prüft auf „Schluss“

/* Erläuterungen zu den Vorgaben */
set(PRESETS.dumbrill14, 'year', 'ab 2014, maqamisiert');
const BL = {
  wulstan: 'Die erste Übertragung in Notenschrift, in Achteln, nach Laroches Text. Ein primäres Paar steigt vom tieferen Ton durch seine Quinte auf, ein sekundäres fällt vom höheren Ton durch seine Terz, wobei auf die Saiten 8–9 umgebrochen wird; die Zahl sagt, wie viele Töne zu nehmen sind, nötigenfalls über das Paar hinaus (titimišarte 4 = g′ f′ e′ d′). Die 10 bleibt mit Fragezeichen stehen. Er ergänzt [šaššate] in Z. 6 und gibt tup-pu-nu einen Ton (e″). Sein Druck bezeichnet in Z. 9 šaḫri mit „2“ über einem einzigen Ton.',
  kilmer: 'Zweiklänge, einer je Silbe, auf einer von Saite 1 aufsteigenden Skala; die Zahl zählt Wiederholungen. Die Zeilen werden nicht in der Reihenfolge der Tafel gesungen: Z. 5 ist ein Refrain, der die sieben wiederholten Silben trägt (sein titimišarte 10 ist eine Schlussphrase von 5 + 5 für „wewa ḫanuku“), Z. 6–8 tragen die Liedzeilen 1 und 4, Z. 9–10 die Zeilen 2 und 3 (Abb. 7–8).',
  dg: 'Läufe von der ersten Saite zur zweiten; die Zahl fügt ebenso viele Verzierungstöne hinzu, die auf dem Ende des Laufs hin- und herpendeln (kablite 3: g′ f′ e′ d′ + e′ d′ e′), sodass die 10 nach titimišarte zu einem Triller wird. Sie ergänzt [ešgi] in Z. 5, [šaššate] in Z. 6 und zweimal [1] in Z. 7 (Abb. 9). Gespielt nach ihrer eigenen Übertragung (1977, S. 21, wiederabgedruckt als Abb. 11 des Heftes von 1984), eingegeben nach Casey Goransons sauberem Neusatz und seiner MIDI-Datei davon und an den hier genannten Stellen mit der Abbildung verglichen. Ihr Rhythmus hat Triolen, Sextolen und eine Zehnergruppe. Die Fassung nach den Regeln daneben ist schlichter (Lauftöne als Viertel, Verzierungen als Achtel) und weicht an drei Stellen von der Abbildung ab: Wo uštamari steht, schreibt sie drei ganze Noten e′ in Klammern, während die Regeln drei Schläge lang pausieren; šaḫri 2 in Z. 8 hat drei Verzierungstöne; das letzte kablite wird mit den beiden Tönen gespielt, die sie als „ou 5?“ einklammert.',
  vitale: 'Die erste absteigende Skala, nach dem Text von D&L (er liest IŠARTU 10). Jede Zahl zählt Takte, über die sich der Lauf verteilt, im 2/4-Takt für die instrumentalen Z. 5 (bis zur Mitte von išartu 10, wo die Stimme einsetzt) und Z. 10, im 3/4-Takt, wo drei Silben auf einen Takt kommen. Gespielt nach seinem Tableau XIV.',
  cerny: 'Wiederholte Zweiklänge, nach dem Text von D&L; Quarten und Quinten, die Saite 1 oder 2 berühren, werden auf 8 oder 9 in der Oktave verdoppelt.',
  west: 'Absteigende Skala; die Zahl zählt Wiederholungen der zweiten Saite jedes Paares, die die Melodie trägt (70 % der aufeinanderfolgenden zweiten Saiten bewegen sich in Schritten). Die Saiten 1 und 2 erklingen mit 8 und 9, die tiefen Töne gelten als Gesangslinie. Kein Rhythmus: „there is no point in trying to make a performing version“ (es hat keinen Sinn, eine Aufführungsfassung herstellen zu wollen).',
  koitabashi: 'Keine Fassung zum Aufführen: Koitabashi gibt keine (1996: 19–20; 1998: 378–79). Nach dem Vorbild der hebräischen Akzente (teʿamim) bezeichnet jeder Terminus eine melodische Formel, die auf seiner ersten Saite beginnt und auf seiner zweiten endet, und die Zahl zählt, wie oft die Formel wiederholt wird; er fügt hinzu, dass auf jedes Wort möglicherweise eine Formel kommt. Was zwischen dem ersten und dem letzten Ton liegt, sagt er nicht; die Seite füllt die Formel daher schrittweise aus (qablite 5–2 = g′ f′ e′ d′). Aufsteigende Skala, da er nīd qabli mit Kilmer, Crocker und Brown als lydisch auffasst; die Tondauern stammen von dieser Seite.',
  dumbrill: 'Absteigend „enneatonisch“ e″–d′. Die primären Paare sind fallende Läufe von fünf Tönen ab der ersten Saite (qablite = a′ g′ f′ e′ d′; kitme erreicht ein c′ unterhalb der Leier), die sekundären steigende Läufe von drei Tönen; die Lauftöne sind Achtel, und die Zahl hält den letzten Ton zwei Achtel je Einheit. uštamari ist eine fallende Skala ab d″. Gespielt nach Plate 5 der Ausgabe von 2005 (das Buch erschien zuerst 1998), die in Z. 7 und 10 von seiner eigenen Abb. 5 abweicht.',
  dumbrill14: 'Die maqamisierte Fassung: Nachdem er seine Lesung 2011 Maqām-Musikern vorgespielt hatte, schrieb Dumbrill deren Tonbeugungen in die Partitur, in Kommata von 22,64 Cent. Der Autor dieser Seite hat sie in einem gedruckten Band von 2014 gesehen; Gibson datiert ihre Veröffentlichung auf 2017 und die Arbeit daran auf 2005–2024. Ton für Ton eingegeben nach Gibson 2026, Abb. 17. Dieselbe Saite ist von Zeile zu Zeile verschieden gebeugt (f steht unverändert, 1 Komma, einen Halbton oder 5 Kommata höher), sodass keine einzelne Stimmung der Leier diese Fassung ergibt. Die Legende erklärt die bloßen ♯ und ♭ nicht; sie werden als 100 Cent gespielt.',
  monzo: 'Unveröffentlichte Lesung im Netz. Zweiklänge im Bassschlüssel (kablite = A + d), jeder so viele Viertel gehalten, wie die Zahl angibt.',
  krispijn: 'Wiederholte Zweiklänge auf einer absteigenden Skala, mit Kümmels uštamari = „nicht gesungen“. Er nimmt vorläufig an, dass der gesungene Ton der obere Ton jedes Zweiklangs ist (Hagel 2005, Anm. 14). Gibson beschreibt seinen Rahmen als absteigendes A-Dorisch; transponieren Sie nach Belieben.',
  hagel: 'Hagels eigene Umsetzung: die MIDI-Dateien auf seiner Website Music of the Ancient Near East (ÖAW), jede mit dem Vermerk „Copyright Stefan Hagel 1998“ auf einer Seite mit dem Datum 2006. Er sagt von ihnen, sie seien „by no means intended to represent a reconstruction“ (keineswegs als Rekonstruktion gedacht), aber „can, perhaps, give an idea of the ‘harmonic’ progression“ (könnten vielleicht eine Vorstellung vom „harmonischen“ Verlauf geben). Für h.6 verwendet er den Text von D&L: Jedes Paar erklingt als Zweiklang auf einer absteigenden Skala, die Saiten 1 und 2 stets eine Oktave tiefer durch 8 und 9 verdoppelt, die Zahl als Dauer. Das als 10 gelesene Zeichen wird sieben Einheiten lang gehalten (auch auf h.8), uštamari bleibt stumm, und das letzte qablite wird sechs Einheiten lang gehalten. Die Fassung der Lesemaschine stimmt Zweiklang für Zweiklang mit seiner h.6-Datei überein; bei den Fragmenten folgt er Laroches Text (Anhang B). Der Aufsatz von 2005 liefert eher die Theorie als eine zweite Fassung: eine reine Stimmung auf zwei reinen Dreiklängen, von der die Dateien die Variante mit c eine akustisch reine Quinte über f verwenden (die anderen stehen unter „Feinstimmung“); Wiederholung oder Dauer für die Zahlen, mit 10 als Rezitationston oder Fermate, wobei die Verteilung gegen die Dauer spricht; und ašḫuwe als zu f♯ erhöhtes f, was die Dateien nicht verwenden (eine Option in Anhang B).',
  gibson: 'Nur Tabulatur: Saitennummern, durch ± verbunden, zusammen oder nacheinander; die Zahlen bleiben ungedeutet. Beim Abspielen ist jedes Paar in drei Hörproben zu hören (a, b, a + b).'
};
for (const k in BL) if (PRESETS[k]) PRESETS[k].blurb = BL[k];

/* Anhang A: Bedeutungen */
const GL = {
  '0.0': 'Etwa drei Zeichen an der Ecke der Tafel abgebrochen.',
  '0.4': 'šin- „zwei“? Krispijn: „zwei (Opferbrote)“.',
  '0.7': 'Erstes Zeichen at? oder ak? gelesen; der Rest ḫu-ur-ni.',
  '0.8': 'taš- „geben, schenken“ mit dem Enklitikon -l(la) „sie“: „sie geben“.',
  '0.9': 'Ein Zeichen ergänzt: ki-il-[l]a.',
  '1.2': 'wandani „rechts“ + Direktiv -ta: „zur rechten (Seite)“.',
  '1.3': 'Vielleicht hurritisch ugri „Fuß“; Thiel gibt die Wendung mit „zum rechten Fuß (des göttlichen Thrones)“ wieder.',
  '1.5': 'Endet auf -lla, das Enklitikon „sie“, das den Kopf eines Satzes markiert.',
  '1.10': 'Erstes Zeichen unsicher: ú?-nu-šu.',
  '1.11': 'Als Anrede an die Göttin aufgefasst, mit dem Enklitikon -l(la).',
  '1.12': 'tad- „lieben“, eine gut belegte hurritische Wurzel: „(sie) lieben“.',
  '1.13': 'tiša „Herz“: Thiels „in ihrem Herzen lieben“.',
  '2.3': 'un- „kommen“? (wenig gesichert).',
  '2.5': 'un- „kommen“? mit -at (wenig gesichert).',
  '2.7': 'Sesam: vgl. akkadisch šamaššammū. Thiel: „Sesam-Öl mögen sie (als Opfer) hinführen“.',
  '2.9': 'Endet auf -al: der Kopf eines neuen Satzes.',
  '2.11': 'sa? und vier unlesbare Zeichen, dann ka.',
  '2.13': 'Nikkal, die Gemahlin des Mondgottes (ugaritisch Nkl), an die der Hymnus gerichtet ist.',
  '3.2': 'Zwei Zeichen halb erhalten: ni-ḫ[u]-r[a]-ša-al. Endet auf -al: Ein Satz beginnt.',
  '3.3': 'ḫan- „(ein Kind) gebären“.',
  '3.4': 'ḫan- „gebären“: Thiels „Unfruchtbare(s) mögen sie fruchtbar sein lassen“.',
  '3.5': 'atta(i) „Vater“ + ašti „Ehefrau“: die Ehepaare. Krispijn: „She let the married couples have children“ (sie ließ die Ehepaare Kinder haben).',
  '3.8': 'ḫan- „gebären“.', '3.11': 'ḫan- „gebären“.',
  '3.9': 'X-zu?-, dann etwa drei Zeichen verloren, dann -aš?-ša-a-ti.',
  '3.10': 'we- ist das hurritische Possessivum der zweiten Person: „dein“? Das ist eine grammatische Vermutung, nicht die Glosse eines Herausgebers.'
};
const SRCDE = { 'Hurrian grammar (this page)': 'hurritische Grammatik (diese Seite)' };
for (const k in GL) if (H6_GLOSS[k]) H6_GLOSS[k] = [H6_GLOSS[k][0], GL[k], SRCDE[H6_GLOSS[k][2]] || H6_GLOSS[k][2]];
const REP = { 'Part of the seven syllables that end l. 1 and open l. 2.': 'Teil der sieben Silben, die Z. 1 beenden und Z. 2 eröffnen.', 'End of the repeated group ḫumaruḫat uwari.': 'Ende der wiederholten Gruppe ḫumaruḫat uwari.', 'Part of the repeated group kalitanil nikala.': 'Teil der wiederholten Gruppe kalitanil nikala.' };
for (const k in H6_GLOSS) { const g = H6_GLOSS[k]; if (REP[g[1]]) H6_GLOSS[k] = [g[0], REP[g[1]], g[2]]; }
H6_GLOSS['2.0'] = H6_GLOSS['1.11']; H6_GLOSS['2.1'] = H6_GLOSS['1.12']; H6_GLOSS['2.2'] = H6_GLOSS['1.13']; H6_GLOSS['3.1'] = H6_GLOSS['2.13'];

const CG = [['annû', 'dies(er)', 'Akkadisch'], ['zammārum', 'Lied', 'akkadisch zamārum, „Lied“'], ['ša', 'des, von', 'Akkadisch'], ['nīd qablim', 'die Stimmung (und das primäre Paar) nīd qablim, Saiten 4·1; der mittelassyrische Katalog KAR 158 benennt ebenfalls eine Gattung danach, irâtu ša nīd qabli (viii 49)', 'CBS 10996; UET VII 74; Koitabashi 1996'], ['zaluzi', 'eine hurritische Gattung oder ein Beiname; h.15 hat zaluzi ša DINGIR.MEŠ, „… der Götter“', 'Laroche 1968; Dumbrill 2005'], ['…', 'abgebrochen: Kilmer ergänzt [ša DINGIR.MEŠ TA ᵐUrḫiya], nach h.8, h.11 und h.13', 'Kilmer 1974'], ['ŠU', '„Hand (des)“: der Schreiber', 'akkadisches Logogramm'], ['Ammurabi', 'der Name des Schreibers', 'D&L 1975']];
CG.forEach((c, i) => { if (COLO_GLOSS[i]) COLO_GLOSS[i] = c; });

/* Thiel schreibt deutsch; Krispijns englische Wendungen erhalten eine Übersetzung */
const TD = ['', '', '', '', 'bereitet zwei Opferbrote in ihren Schalen', 'zur rechten Seite (deines Thrones)', 'Du liebst die, die kommen, um bedeckt zu werden', 'Es ist Nikkal, die sie stärken wird', 'Sie ließ die Ehepaare Kinder haben'];
H6_TRANSL.forEach((t, i) => { t[3] = TD[i]; t[2] = t[2].replace(/^ll?\. /, 'Z. '); });

/* Anhang B: Fragmente */
const FN = {
  'h.2': 'Der linke Rand ist erhalten, sodass sich Zeilenanfänge vergleichen lassen: h.2 und h.10 beginnen nadqabli – šaḫri, h.6 und h.7 qablite – irbute; in jedem Fall ein primäres Paar (fallende Quinte), dann ein sekundäres (steigende Terz). Die vier neuen Termini kazae, etamašeani, bentamma und paḫita kommen alle hier vor. Dumbrill meint, h.2 sei etwa doppelt so lang gewesen wie h.6.',
  'h.3': 'šaḫri – zirte umspannt auf der absteigenden Skala f–b, einen Tritonus; Dumbrill liest bentamma als hurritisiertes pītum, das Tritonus-Paar, sodass die beiden einander entsprächen.',
  'h.4': 'Drei šaḫri haben einen Zusatz, alle turie (einmal tu-ti-e geschrieben). Dumbrills gedruckte Umschrift enthält auch drei Zeilen, die mit h.3 identisch sind (offenbar versehentlich übernommen); deshalb steht hier nur die Notation.',
  'h.5': 'pugarna nimmt nach titarqabli und šaḫri ašḫuwa den Platz der Zahl ein. Siebzehn Liedzeilen sind erhalten; Dumbrill hört Tempelwortschatz heraus: „Herr“, „sich freuen“, „Heim der Götter“.',
  'h.7': 'Beginnt wie h.6 (qablite 3 irbute 1) und teilt Folgen mit ihm: šaḫri šaššate, nitkibli titarqabli titimišarte, šaššate irbute kitme. Vier Notationszeilen statt sechs und andere Wörter, also keine Abschrift. Dieselbe Kolophonformel und Stimmung wie h.6.',
  'h.8': 'Wie bei h.6 sind die Zeilenenden sowohl des Textes als auch der Notation erhalten: 13 Liedzeilen zu 7 Notationszeilen. Das wiederholte šaḫri – zirte spiegelt den wiederholten Refrain, und h.8 hat die zweite der drei Zehnen im Corpus (zirte 10).',
  'h.9': 'Wieder ein Text mit vielen Wiederholungen, wie h.8. nadqabli – ešgi – titarqabli kehrt auf h.19 wieder.',
  'h.10': 'Beide Zusätze auf einer Tafel: šaḫri durie, irbute ašḫue, irbute durie. Hagel vergleicht nadqabli – šaḫri durie hier mit nadqabli – šaḫri auf h.6 Z. 8 und nadqabli – irbute ašḫue mit h.6 Z. 7, wo erst ein f♯ die Parallele genau macht. Die dritte 10 des Corpus steht in Z. 7.',
  'h.11': 'Überwiegend Text; MIN zeigt, wie der Schreiber sich bei einer wiederholten Wendung Mühe spart.',
  'h.12': 'Der Kolophon bestätigt erneut nīd qablim. ḫapšema steht an der Stelle eines Terminus und nimmt eine Zahl an, der beste Beleg für einen Terminus, der eine einzelne Saite meint.',
  'h.13': 'Komponist und Schreiber sind beide genannt: „von Urḫiya, Hand des Ipšali“. Hagel bemerkt, dass Ipšalis Tafeln die erweiterte Notation mit Zusätzen verwenden.',
  'h.14': 'Vom ersten Terminus ist nur „-li“ erhalten: Dumbrill ergänzt titarqabli, West nadqabli (41).',
  'h.15': 'Ein dritter Komponist, Tapšiḫuni.',
  'h.16': 'uštamari erscheint wieder, hier vor einem Terminus und nicht nach einer 10. ]še-a-ni kann das Ende von etamašeani sein.',
  'h.17': 'Teilt ašti- und ḫan- mit h.6 Z. 4; uštamari nach (vielleicht) umbube.',
  'h.18': 'Nur Text.',
  'h.19': 'nitkibli 3 – išgi 1 – titarqabli, genau wie auf h.9. West stützt sich auf die beiden šaḫri mit Zusatz für sein „höher“ = Melodie auf der üblichen Saite.',
  'h.20': 'Nur die Anfänge von vier Notationszeilen sind erhalten.',
  'h.21': 'Die reichste Notation nach h.6 und h.2, fast ohne Text. nadqabli – titarqabli – titimišarte ist die Formel von h.6 Z. 7 und h.7 Z. 10; Hagel bemerkt, dass ihr stets titur išartim folgt.',
  'h.22': 'Zwei Stücke einer Tafel (a, b). uštamari eröffnet die Notation, so wie es Z. 5 von h.6 abschließt.',
  'h.23': 'Dreimal šaḫri – zirte: die Figur von h.6 Z. 6 und 8, h.8 und h.3.',
  'h.24': 'Nur Text.',
  'h.25': 'Zwei Termini auf -li (qablite? nadqabli? titarqabli?) und bentamma nach einem irbute ohne Zusatz; deshalb schließt Hagel bentamma als Modulationszeichen aus.',
  'h.26': 'Dreimal pugarnu: Hagels Beispiel einer Tafel mit vielen vom Üblichen abweichenden Vermerken, wo die Zusätze zu erwarten wären.',
  'h.27': 'Eine Zahl und vielleicht [etama]šeani.',
  'h.28': 'qablite – titarqabli – qablite: Hagels „Brücke“ titur qablītim zwischen den Dreiklängen auf d und b.',
  'h.29': 'Text mit vielen Wiederholungen und pugarnu.',
  'h.30': 'zirte durie wäre das einzige Saitenpaar mit Zusatz ohne Saite 7 (f). Hagel zieht Laroches Kopie heran und schlägt vor, stattdessen ir-b]u-te durie zu lesen, sodass jeder Terminus mit Zusatz f enthält.',
  'RS 19.164 n': 'Hier nur aus Wests Saitenliste bekannt (Dumbrill druckt die Kopie ohne Umschrift).',
  'RS 19.164 p': 'Hier nur aus Wests Saitenliste bekannt.'
};
const FW = {
  'h.2': ['Teššub-be, „des Teššub“, des Wettergottes, an den der Hymnus gerichtet ist', 'zwei Berge, Ekuše und Pišaiš (Pišaiš ist auch der Name eines Holzes)', '„Fluss“', '„Herr“, vielleicht ein Beiname Teššubs'],
  'h.4': ['ungeklärt; Dumbrill stellt es mit kazae (h.2) als Gegensatzpaar zusammen', 'vielleicht ÈŠ.SA „höher“ (ein Logogramm in Ugarit) oder Teil von ešgi'],
  'h.5': ['„Herr“', '„sich freuen“?', 'vgl. kinnōr, kinnara „Leier“', 'vgl. zà.mì / sammû, eine Harfe', 'steht, wo eine Zahl stünde; ungeklärt'],
  'h.8': ['ein Refrain; G. Wilhelm (mündlich, 1995; hier nach der englischen Wiedergabe): „dieses törichte Mädchen (šiduri) liebte“. šiduri, „junge Frau“, ist auch der Name der Schenkin im Gilgamesch-Epos'],
  'h.9': ['ein Refrain, der jede Zeile schließt, mit wechselnden Anfängen'],
  'h.10': ['„die Herrin von Kummi“, Ḫebat, Teššubs Gemahlin'],
  'h.11': ['„dito“: Der Schreiber kürzt das wiederholte Verb ab'],
  'h.12': ['mit einer Zahl (2): vielleicht eine einzelne Saite, ḫamšum „die fünfte“'],
  'h.15': ['„zaluzi der Götter“: die in h.6 ergänzte Formel'],
  'h.17': ['vgl. ašti „Ehefrau“, wie in h.6 Z. 4', 'vgl. ḫan- „gebären“, wie in h.6 Z. 4'],
  'h.19': ['Refrainwort, das vier Zeilen schließt'],
  'h.20': ['vielleicht Teššub'],
  'h.26': ['vielleicht nīš, der Terminus von CBS 10996 für die Saiten 1·5, sonst in Ugarit nicht belegt'],
  'h.27': ['vgl. šarri „König“ / „Gott“']
};
const FA = { 'West reads ti[timišarte]': 'West liest ti[timišarte]', 'restored by West': 'von West ergänzt', 'šaḫri restored by West': 'šaḫri von West ergänzt', 'the one term in the corpus with no numeral (West 1994, n. 3)': 'der einzige Terminus im Corpus ohne Zahl (West 1994, Anm. 3)', 'titimišarte or išarte': 'titimišarte oder išarte', 'only umbube ends in -be / -bi': 'nur umbube endet auf -be / -bi', 'tup-pu-nu: Laroche’s reading; read um-bu-be since Dietrich & Loretz (h.6 l. 7)': 'tup-pu-nu: Laroches Lesung; seit Dietrich & Loretz (h.6 Z. 7) um-bu-be gelesen', '-li-te: only qablite ends so': '-li-te: nur qablite endet so' };
const SRC2 = { 'Dumbrill 2005, after von Brandenstein': 'Dumbrill 2005, nach von Brandenstein', 'Thiel 1977 (for h.6)': 'Thiel 1977 (zu h.6)', 'West 1994, n. 24': 'West 1994, Anm. 24', 'Hagel 2005, n. 117': 'Hagel 2005, Anm. 117', 'cf. Hagel 2005, n. 79': 'vgl. Hagel 2005, Anm. 79' };
for (const f of FRAG) {
  if (FN[f.id]) f.note = FN[f.id];
  (FW[f.id] || []).forEach((g, i) => { if (f.words[i]) { f.words[i][1] = g; f.words[i][2] = SRC2[f.words[i][2]] || f.words[i][2]; } });
  f.lyr = f.lyr.map(l => l === 'Traces' ? 'Spuren' : l.replace(/^\(obv\.\) /, '(Vs.) ').replace(/^\(rev\.\) /, '(Rs.) '));
  for (const [, slots] of f.mus) for (const s of slots) if (s[5] && FA[s[5]]) s[5] = FA[s[5]];
}
if (typeof LAR !== 'undefined') for (const id in LAR) for (const [, slots] of LAR[id].mus) for (const s of slots) if (s[5] && FA[s[5]]) s[5] = FA[s[5]];
QS.up = 'ašḫuwe „höher“'; QS.down = 'turie „tiefer“';
const FT = [
  ['Hurritisch ašḫ- „hoch“: „höher“. Stets nach einem Terminus, vor seiner Zahl.', ['hurritisch „hoch, höher“', 'vielleicht eine Umkehrung des Paares oder eine Oktavlage', 'die normale Lesung, Melodie auf der zweiten Saite', 'die modulierte Form: f zu f♯ erhöht, eine reine Quarte mit b (tentativ)']],
  ['Hurritisch tur- „tief“: „tiefer“.', ['hurritisch „tief, tiefer“', 'vielleicht eine Umkehrung oder eine Oktavlage', 'Melodie auf der ersten Saite: 75 tiefer = 57', 'das nicht erhöhte f (tentativ)']],
  ['An der Stelle eines Terminus, ohne Zahl (h.2, h.10, h.20; vielleicht h.16 und h.27).', ['hurritisiertes Ea-banût, „von Ea geschaffen“: Saite 4', 'eine einzelne Saite, 4', 'eine Veränderung der vierten Saite, eine vorübergehende „Tritonisierung“']],
  ['An der Stelle eines Terminus; einmal mit Zahl (h.12).', ['hurritisiertes ḫamšum, „die fünfte“: Saite 5 allein']],
  ['Ohne Zahl (h.2, h.3, h.4, h.25).', ['pant- „rechte Hand“ (+ -ma, vielleicht verneinend): ein Fingersatz', 'hurritisiertes pītum, das Tritonus-Paar', 'kein Modulationszeichen: Es steht neben šaḫri und irbute ohne Zusatz']],
  ['h.2, vor kitme.', ['paḫ-, ein Körperteil: der Zeigefinger?', '„zum Kopf hin“, vom Instrument gesagt']],
  ['h.2 und h.4.', ['kazae hat das Adverbialsuffix -ae', 'vielleicht Gegensätze']],
  ['Wo eine Zahl stünde (h.5, h.26, h.29).', ['eine von drei strukturellen Stellen für zusätzliche Wörter; Bedeutung unbekannt']],
  ['Nach der 10 auf h.6; auch h.16, h.17, h.22.', ['„nicht gesungen“', 'die Stimme setzt ein', 'eine absteigende Skala']]
];
FRAG_TERMS.forEach((t, i) => { if (!FT[i]) return; t[1] = FT[i][0]; t[2].forEach((r, j) => { if (FT[i][1][j]) r[1] = FT[i][1][j]; }); });
})();
