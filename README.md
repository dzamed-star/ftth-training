# FTTH Training

A mobile-style web app to practice FTTH (Fiber To The Home) deployment. Plain HTML, CSS and JavaScript, no installation or build step.

**Languages:** English (default), العربية, Français

## Try it

**https://dzamed-star.github.io/ftth-training/**

<img src="qr-ftth-training.png" alt="QR code to open FTTH Training" width="300">

## Author

**M. ABDELHAKEM Mohammed**, Freelancer Developer

## Security

No backend, no tracking, no external scripts; strict Content Security Policy; local-only file handling. See [SECURITY.md](SECURITY.md) for details and recommended GitHub settings.

## Features

- Fiber-core home page (Simulation and Link test first); SRO sizing by splitter capacity (48/144/288 FO = 6/18/36 splitters, 83.33% fill)
- Maximum optical budget by SFP class (B+, C+, D/C++) and distance of the farthest home, with the allowed ONT thresholds
- History of optical fiber (1841 to today), told simply, in 3 languages
- Optical link validation (acceptance index 0 to 5) against the target optical budget, with OTDR import: import a SOR (Telcordia SR-4731, the standard exported by EXFO, VIAVI, Anritsu, Yokogawa, Fluke Networks, INNO, AFL and Wavetek; brand detected from the file; v1 read on a best-effort basis) or CSV/TXT file, or type the measured values; the file never leaves the device. Proprietary formats (TRC, FLW, OFP, MSOR, PDF) must first be exported to SOR. Built-in OTDR viewer: zoom, pan, overview map, numbered events, cursors A/B (ΔL, ΔP, dB/km), calculated curve overlay
- Live date and time banner in the header
- Works estimate (CANALISATION civil works and ODN copper-to-fiber replacement) with editable unit prices

- OTDR-style diagram of the optical budget, from the OLT to the ONT, with an event table

- 252 questions in 18 topics, including APS / APD studies and copper-to-FTTH migration, with explanations
- Practice mode (instant correction) and timed exam
- Review of your mistakes
- Illustrated guide to fiber types, cables and connectors
- Selection criteria for active and passive equipment, with illustrations
- Light / dark mode button
- Optical power budget calculator
- SRO (48/144/288 FO), PBO (8/16), cables (transport and D1 in duct 24/36/72 FO, D2 12 FO on facade or pole) and splice closure (24/36/48/72 FO) selection
- Quantity calculation notes for fibers (uplink, transport, D1, D2) and passive equipment, printable as PDF
- Installable on a phone and usable offline (PWA)
- Progress saved in the browser, dark mode button

## Run

Put all files in the same folder and open `index.html` in a browser.

## Publish with GitHub Pages

1. Create a **public** repository (for example `ftth-training`).
2. **Add file → Upload files**, add all files, then **Commit changes**.
3. **Settings → Pages → Source: Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
4. After a few minutes: `https://YOUR-NAME.github.io/ftth-training/`

## Install on a phone

Open the published address on the phone:

- **Android (Chrome):** menu ⋮ → "Install app" or "Add to Home screen"
- **iPhone (Safari):** Share → "Add to Home Screen"

## Add a question

Add a line inside a topic in `questions.en.js`:

```js
["My question?", ["Right answer", "Wrong 1", "Wrong 2", "Wrong 3"], 0, "Explanation."],
```

Add the translation at the same position in `questions.ar.js` and `questions.js` (French). Separate lines with commas. The number is the position of the right answer (0 = first). Choices are shuffled on screen.

## Use your own photos

Add a `.jpg` with the same name as an illustration (for example `olt.jpg`, `pbo.jpg`, `sc_apc.jpg`) next to `index.html`; it replaces the drawing. Use only photos you took yourself or whose license allows publication.

## Disclaimer

Educational content. Values are indicative: follow the standards and your operator's specifications.

## License

MIT, see `LICENSE`.

---

<div dir="rtl">

## بالعربية

تطبيق للتدرب على نشر شبكة FTTH: بنك من 252 سؤالاً، وامتحان موقّت، ودليل أنواع الألياف، ومعايير اختيار التجهيزات، وحاسبة الميزانية البصرية. افتح الملف `index.html`.

</div>

## En français

Application d'entraînement au déploiement FTTH : 252 questions, examen chronométré, guide des fibres, critères de choix du matériel et calculateur de bilan optique.
