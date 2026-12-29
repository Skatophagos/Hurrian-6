# Hurrian Hymn h.6: Interpretation workbench

![Hurrian Hymn h.6: the first line of notation in cuneiform, and a nine-string lyre](hurrian-h6-card.png)

An interactive page for the Hurrian hymn h.6 from Ugarit (RS 15.30 + 15.49 + 17.387). It sets the major readings of the notation side by side and lets you hear them on a nine-string lyre.

**Open it:** <https://skatophagos.github.io/Hurrian-6/>

The page is in English, German and Chinese; switch with the English / Deutsch / 中文 buttons at the top. It is a single self-contained file, [`index.html`](index.html), so you can also download it and open it in any browser.

## What is in it

- **Reading engine**: the text and notation of h.6, realised under thirteen published readings (Wulstan, Kilmer, Duchesne-Guillemin, Vitale, Černý, West, Koitabashi, Dumbrill 1998/2005 and 2014 onwards (maqamised), Monzo, Krispijn, Hagel, Gibson), with every parameter adjustable.
- **Retuning**: the UET VII 74 tuning cycle and the CBS 1766 star.
- **String pairs**: the fourteen named intervals of CBS 10996 and Nabnītu XXXII.
- **Editions**, **Readings compared**, **Appendix A** (sign by sign) and **Sources**.
- **Appendix B**: the other Hurrian pieces, from Laroche's or Dumbrill's text, each played by any scholar's rules, as Hagel realised it in 1998, or from the plate on which Dumbrill 2005 prints it in notation (eighteen pieces, with a list of the places where plate and rules part). Where the clay is broken the page can pause, play straight on, or fill the break with made-up terms that follow one another as the terms do on the tablets; what is made up is marked.

## Sources and rights

- No photographs of the tablets are included.
- Stefan Hagel's MIDI realisations (*Music of the Ancient Near East*, ÖAW) are not included. The page reaches the same notes from the tablets' terms by his rules, with five departures from Laroche's text that his files show, and links to [his site](https://www.oeaw.ac.at/kal/mane/). `node tools/check-hagel.js <folder with his files>` compares the two stroke by stroke; on 29 December 2026 all seventeen files came out the same.
- Duchesne-Guillemin's transcription (1977, p. 21; 1984, Fig. 11) was entered from Casey Goranson's engraving and MIDI file of it.
- The eighteen plates of Dumbrill 2005 (Plates 8–52, "musical interpretation" of H2 to H30) were read by eye from the book and entered note for note; no image of them is included. `node tools/check-plates.js -v` checks the entries against his text and lists every term that differs from his rules.
- Laroche's readings of the other pieces (PRU III; Ugaritica V) are used as cited data.
- Every reading is credited to its author in the page; the full bibliography is under **Sources**.

## Versions

- **v2.2** (December 2026): the other pieces can be heard as Hagel realised them, checked against his files, and as Dumbrill 2005 prints them, plate by plate; their breaks can be paused, passed over or filled; Duchesne-Guillemin's reading is played from her own figure; a harp and a lyre to choose from, the instruments of the [Royal Game of Ur](https://github.com/Skatophagos/royal-game-of-ur), an octave below the written pitch or as written; in a played reading a string struck before is hushed by the next one beside it, quick notes are plucked more lightly, and a string plucked again ends its old tone, so that fast runs no longer pile up; where a string is struck together with its octave (West, Černý, Hagel), the lower one is plucked at its middle, so that its overtones no longer cover the upper one; "Dumbrill maqamised" shows its inflections on the microtuning sliders, line by line, and a string set by hand takes the place of what is printed instead of being added to it; strings can be retuned while a reading plays; the lyre and the readings scroll apart from each other; a German edition beside the English and the Chinese.
- **v2.1** (December 2026): "Dumbrill 2014 onwards" now plays the maqamised version, note for note from Gibson 2026 (illus. 17), with its inflections in commas; a microtuning for each string; less work for the processor, so that the sound no longer breaks up.
- **v2** (November 2026): rewritten as a standalone page, with thirteen readings, the retuning and string-pair views, both appendices, and English and Chinese in one page.
- **v1** (August 2026): the first explorer with scholar presets, kept in the history as [commit f1e6a49](https://github.com/Skatophagos/Hurrian-Hymn-6-Interpretation/tree/f1e6a498113d07568fa6c2f5905537d4646a826e).

## Building

`index.html` is generated from the files in [`src/`](src): `h6/` holds the English page, engine, instruments and data, and `h6zh/` and `h6de/` derive the Chinese and the German edition from them: lists of pairs, each an English snippet and its translation, are applied to the page and the interface, and `h6/zh_data.js` and `h6/de_data.js` translate the data when the page runs. Run `python3 src/build.py` to rebuild. An English sentence that has changed no longer matches its pair: the build lists it, and for the German edition it stops there until the pair in `h6de/` is brought up to date. `node tools/check-tuning.js` checks that a string tuned by hand and an inflection printed in a score are never added up.
