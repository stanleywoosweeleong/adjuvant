// Lists every English string passed to t() by rendering all views and every
// "Choose" combination in a headless browser. Writes i18n/keys.json.
// Usage: python3 tools/build.py && node tools/extract.js
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const root = path.resolve(__dirname, '..');
  const b = await chromium.launch(); const p = await b.newPage();
  await p.addInitScript(() => localStorage.setItem('adjuvant.lang', 'en'));
  await p.goto('file://' + path.join(root, 'index.html'));
  const keys = await p.evaluate(() => {
    // every Choose combination (reasons, warnings)
    const combos = [{}];
    for (const [id, , opts] of QUESTIONS) {
      const next = []; for (const c of combos) for (const o of opts) next.push({ ...c, [id]: o[0] }); combos.splice(0, combos.length, ...next);
    }
    for (const q of combos) { const { R } = recommend(q); R.forEach(r => t(r.why)); }
    // all hardness classes, mix messages, water outputs
    ['Soft', 'Moderately hard', 'Hard', 'Very hard', 'Rows with ↺ are out of the usual order.', 'Well done!', '{ok} of {n} in the usual position.'].forEach(s => t(s));
    // strings shown only after a tap (share box status)
    ['Link copied', "Couldn't copy automatically. The link is selected; copy it from there."].forEach(s => t(s));
    for (const st of [20, 30, 40, 72]) dropSVG(st);
    COMPARE.forEach(r => cmpHTML(r.k, r.k));
    picked = [...ORDER.keys()]; renderWater(); renderMix(); picked = []; renderMix(); chrome();
    return [...KEYS];
  });
  keys.sort();
  fs.writeFileSync(path.join(root, 'i18n', 'keys.json'), JSON.stringify(keys, null, 1) + '\n');
  console.log(keys.length, 'keys');
  await b.close();
})();
