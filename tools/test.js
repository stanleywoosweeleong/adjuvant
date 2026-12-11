// Smoke test for the built app. Run after building:
//   python3 tools/build.py && node tools/extract.js && python3 tools/build.py --strict && node tools/test.js
// Checks, in every language at phone (390 px) and desktop (1280 px) width:
//   no page errors or console errors (missing citations warn in the console),
//   no sideways scrolling in any section, every link target exists,
//   folded cards open and close, and a few Choose answers that must never change.
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'index.html');
const LANGS = ['en', 'zh-Hans', 'zh-Hant', 'ms'];
let fails = 0;
const check = (ok, what) => { if (!ok) { fails++; console.log('FAIL', what); } };

(async () => {
  const b = await chromium.launch();
  for (const lang of LANGS) for (const width of [390, 1280]) {
    const tag = `${lang} ${width}:`;
    const p = await b.newPage({ viewport: { width, height: 844 } });
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
    await p.addInitScript(l => localStorage.setItem('adjuvant.lang', l), lang);
    await p.goto(FILE);

    // every section: no sideways scrolling
    const wide = await p.evaluate(() => VIEWS.map(v => { show(v.id); return [v.id, document.documentElement.scrollWidth - innerWidth]; }).filter(([, d]) => d > 1));
    check(!wide.length, `${tag} sideways scrolling in ${JSON.stringify(wide)}`);

    // every link target exists
    const bad = await p.evaluate(() => {
      const out = [];
      document.querySelectorAll('[data-go]').forEach(e => { if (!document.getElementById('type-' + e.dataset.go)) out.push('data-go=' + e.dataset.go); });
      document.querySelectorAll('[data-to]').forEach(e => { if (!document.getElementById(e.dataset.to)) out.push('data-to=' + e.dataset.to); });
      document.querySelectorAll('a[data-ref]').forEach(e => { if (!document.getElementById('ref-' + e.dataset.ref)) out.push('ref=' + e.dataset.ref); });
      return [...new Set(out)];
    });
    check(!bad.length, `${tag} missing link targets ${bad.join(', ')}`);

    // folded cards start closed and open on tap
    for (const sel of ['#abbr-list', '#burn', '.fl details.it:not(.label)', '#newList details:nth-child(2)']) {
      const r = await p.evaluate(s => { const d = document.querySelector(s); if (!d) return 'missing';
        show(d.closest('section.view').id.slice(5)); if (d.open) return 'starts open';
        d.querySelector('summary').click(); return d.open ? 'ok' : 'did not open'; }, sel);
      check(r === 'ok', `${tag} fold ${sel}: ${r}`);
    }

    // Choose answers that must not change
    const choose = await p.evaluate(() => {
      const q = o => { const base = {}; QUESTIONS.forEach(([id, , g]) => base[id] = qOpts(g)[0][0]); return recommend({ ...base, ...o }); };
      return {
        copperYoung: q({ qProd: 'cu', qStage: 'flush' }).D.length > 0,           // copper on young flush warns of leaf burn
        oilHotNoAdd: q({ qProd: 'oil', qWx: 'dry' }).R.length === 0,             // white oil in heat: add nothing
        ecNoStrong: !q({ qProd: 'ins_c', qForm: 'ec' }).R.some(r => ['oss', 'mso', 'coc', 'hsoc', 'lec', 'nis', 'dep'].includes(r.id)),
        odNoOil: (r => r.D.length > 0 && !r.R.some(x => ['oss', 'mso', 'coc', 'hsoc', 'lec', 'nis'].includes(x.id)))(q({ qProd: 'ins_c', qForm: 'od' })),
        gaAms: q({ qProd: 'glu' }).R.some(r => r.id === 'ams'),                  // glufosinate gets AMS
      };
    });
    for (const [k, v] of Object.entries(choose)) check(v, `${tag} Choose rule ${k}`);

    check(!errs.length, `${tag} errors ${errs.join(' | ')}`);
    await p.close();
  }
  await b.close();
  console.log(fails ? `${fails} failed` : 'all passed');
  process.exit(fails ? 1 : 0);
})();
