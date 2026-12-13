// Lists every English string passed to t() by rendering all views and every
// "Choose" combination in a headless browser. Writes i18n/keys.json.
// Usage: python3 tools/build.py --draft && node tools/extract.js (reads .draft.html)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const root = path.resolve(__dirname, '..');
  const b = await chromium.launch(); const p = await b.newPage();
  await p.addInitScript(() => localStorage.setItem('adjuvant.lang', 'en'));
  // the draft build's page (python3 tools/build.py --draft): it has every string, even untranslated ones
  const draft = path.join(root, '.draft.html');
  if (!fs.existsSync(draft)) { console.error('.draft.html missing: run python3 tools/build.py --draft first'); process.exit(1); }
  // the draft's source fingerprint goes into keys.json, so the production build can tell if the source changed since
  const src = (fs.readFileSync(draft, 'utf-8').match(/<!--draft-src:([0-9a-f]+)-->/) || [])[1];
  if (!src) { console.error('.draft.html has no source fingerprint: run python3 tools/build.py --draft again'); process.exit(1); }
  await p.goto('file://' + draft);
  const keys = await p.evaluate(() => {
    // every Choose combination (reasons, warnings)
    // walk every combination one at a time (there are too many to hold in a list)
    const walk = (i, q) => {
      if (i === QUESTIONS.length) { const { R } = recommend(q); R.forEach(r => t(r.why)); return; }
      const [id, , groups, who] = QUESTIONS[i];
      // a question hidden for this product cannot change the answer (recommend resets it), so walk only its first option
      for (const o of (qShown(who, q.qProd) ? qOpts(groups) : qOpts(groups).slice(0, 1))) { q[id] = o[0]; walk(i + 1, q); }
    };
    walk(0, {});
    // all hardness classes, mix messages, water outputs
    ['Soft', 'Moderately hard', 'Hard', 'Very hard', 'Rows with ↺ are out of the usual order.', 'Well done!', '{ok} of {n} in the usual position.', '{p}% more than the water table'].forEach(s => t(s));
    // Choose: shown only when a warning or an empty list appears
    ['Risk of leaf burn', 'Why strong adjuvants burn leaves', 'No extra adjuvant: use the product as its label says.', 'Use each of these only if your product label allows it. You do not have to add them all.', 'Your spray, and adjuvants that may fit', 'May fit: check the label', 'How these go together', 'Only if your label names it', 'None fits without your label naming it: see below.'].forEach(s => t(s));
    Object.values(PAIR_TEXT).forEach(([a, b]) => { t(a); t(b); });
    t('Each line above compares only two adjuvants: it does not show that the whole tank mix is safe. A jar test shows whether the products mix without sludge, gel or separation; it cannot show whether the mix is safe for the crop or still works. Try a new mix on a few plants first.');
    // strings shown only after a tap (share box status)
    ['Theme: automatic', 'Theme: light', 'Theme: dark'].forEach(s => t(s));
    shareMsg();
    ['Play', 'Pause', 'Replay', '15–30 min', '10–15 min'].forEach(s => t(s));
    // Choose status box: shown only when rain is likely within the hour
    ['Postpone spraying', "Rain is likely within an hour: wait, and spray after it has passed and the leaves are dry. Spray now only if the label's rain-free time is shorter than the time left before the rain starts.",
     'The adjuvants below are for your next spraying window.'].forEach(s => t(s));
    // Choose recipe captions for every kind of product
    Object.values(PROD_SHORT).concat(['Fungicide', 'Herbicide', 'Weeds', 'No extra adjuvant', 'Water', 'Hard water']).forEach(s => t(s));
    ['Link copied', "Couldn't copy automatically. The link is selected; copy it from there."].forEach(s => t(s));
    for (const st of [20, 30, 40, 72]) dropSVG(st);
    // illustrations: every state of every switchable scene, and the mixing tank's label
    Object.values(SCENES).forEach(S => S.opts.forEach((o, i) => { t(o); S.draw(i); S.cap[i](); }));
    COMPARE.forEach(r => cmpHTML(r.k, r.k));
    picked = [...ORDER.keys()]; renderWater(); renderMix(); picked = []; renderMix(); chrome();
    return [...KEYS];
  });
  keys.sort();
  fs.writeFileSync(path.join(root, 'i18n', 'keys.json'), JSON.stringify({ src, keys }, null, 1) + '\n');
  console.log(keys.length, 'keys');
  await b.close();
})();
