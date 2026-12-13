// Smoke test for the built app. Run after building:
//   python3 tools/build.py --draft && node tools/extract.js && python3 tools/build.py && node tools/test.js
//   (the draft goes to .draft.html; the production build checks keys.json was extracted from the current source)
// Runs in Chromium and, when installed, WebKit (Safari / iPhone), over a local http server.
// Checks, in every language at phone (390 px) and desktop (1280 px) width:
//   no page errors or console errors (missing citations warn in the console),
//   no sideways scrolling in any section, every link target exists,
//   folded cards open and close, illustration switches redraw, and a few Choose answers that must never change.
// Also: text contrast of at least 4.5:1 in light and dark mode (picture labels measured against the pixels behind them), the water calculators'
// numbers, and the offline worker (run in a simulated worker with no network).
const { chromium, webkit } = require('playwright');
const fs0 = require('fs');
const path = require('path');
// served over http, as on the real site (a file:// page has origin "null", and WebKit refuses its manifest).
// Each page is a fresh browser profile, so the worker starts clean every time; it is also tested on its own at the end.
const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const OVERRIDE = {};   // path → body: lets a test publish a "new release" without touching the files
const server = require('http').createServer((req, res) => {
  const pn = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (OVERRIDE[pn]) { res.writeHead(200, { 'Content-Type': TYPES[path.extname(pn)] || 'text/html' }); return res.end(OVERRIDE[pn]); }
  const f = path.join(ROOT, pn);
  if (!f.startsWith(ROOT) || !require('fs').existsSync(f) || require('fs').statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); require('fs').createReadStream(f).pipe(res);
});
let FILE;
const LANGS = ['en', 'zh-Hans', 'zh-Hant', 'ms'];
let fails = 0, ENGINE = '';
const check = (ok, what) => { if (!ok) { fails++; console.log('FAIL', ENGINE ? `[${ENGINE}] ${what}` : what); } };
// every browser check runs in Chromium (Chrome, Android) and WebKit (Safari, and every browser on iPhone and iPad).
// WebKit is not always installed: then say so plainly instead of passing quietly.
//   install once per machine:  npx playwright install --with-deps webkit
const ENGINES = [['chromium', chromium]];
if (fs0.existsSync(webkit.executablePath())) ENGINES.push(['webkit', webkit]);
else console.log('SKIP webkit: not installed. Run: npx playwright install --with-deps webkit');

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  FILE = `http://127.0.0.1:${server.address().port}/index.html`;
  for (const [engName, engine] of ENGINES) {
  ENGINE = engName;
  // CHROMIUM=/path/to/chrome runs the Chromium checks on that browser (its own fonts and version) instead of Playwright's
  const b = await engine.launch(engName === 'chromium' && process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  for (const lang of LANGS) for (const width of [390, 1280]) {
    const tag = `${lang} ${width}:`;
    const p = await b.newPage({ viewport: { width, height: 844 } });
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
    await p.addInitScript(l => localStorage.setItem('adjuvant.lang', l), lang);
    await p.goto(FILE);

    // pictures on a phone: labels at least 12 units, none runs into another label or off the picture (animations at their final frame)
    {
      const ov = await p.evaluate(async phone => {
        const items = [];
        Object.entries(TYPE_ART).forEach(([id, f]) => items.push(['type ' + id, fitCaps(f())]));
        Object.entries(SCENES).forEach(([k, S]) => S.opts.forEach((o, i) => items.push(['scene ' + k + ':' + i, S.draw(i)])));
        for (let k = 0; k < 5; k++) items.push(['jar step ' + (k + 1), jarStepSVG(k)]);
        Object.entries(SAFE_ART).forEach(([k, f]) => items.push(['safety ' + k, f()]));
        const host = document.createElement('div');
        (document.querySelector('section.view.on .card') || document.querySelector('section.view.on')).appendChild(host);
        host.innerHTML = items.map(x => '<div class="tart">' + x[1] + '</div>').join('');
        await new Promise(r => setTimeout(r, 0));   // let the phone text-size hook run
        document.getAnimations().forEach(a => a.cancel());
        const out = [];
        items.forEach(([name], i) => {
          const svg = host.children[i].querySelector('svg'), sr = svg.getBoundingClientRect();
          const R = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim()).map(t => ({ r: t.getBoundingClientRect(), s: t.textContent.trim() }));
          svg.querySelectorAll('text').forEach(t => { const f = parseFloat(getComputedStyle(t).fontSize); if (phone && f < 12) out.push(name + ': "' + t.textContent.trim() + '" is smaller than 12 on a phone (' + f + ')'); });
          R.forEach(a => { if (a.r.left < sr.left - 1 || a.r.right > sr.right + 1 || a.r.top < sr.top - 1 || a.r.bottom > sr.bottom + 1) out.push(name + ': "' + a.s + '" is cut off'); });
          for (let x = 0; x < R.length; x++) for (let y = x + 1; y < R.length; y++) {
            const a = R[x].r, c = R[y].r;
            if (Math.min(a.right, c.right) - Math.max(a.left, c.left) > 1.5 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 2.5) out.push(name + ': "' + R[x].s + '" runs into "' + R[y].s + '"');
          }
        });
        host.remove();
        return out;
      }, width < 521);
      check(!ov.length, `${tag} picture labels overlap: ${ov.join('; ')}`);
    }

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

    // illustrations: every switch button redraws its picture and caption; the mixing tank follows the game
    const art = await p.evaluate(() => {
      const out = [];
      document.querySelectorAll('.scene').forEach(sc => {
        show(sc.closest('section.view').id.slice(5));
        const seen = new Set();
        sc.querySelectorAll('.seg button').forEach(bt => { bt.click();
          if (bt.getAttribute('aria-pressed') !== 'true') out.push(sc.dataset.scene + ': button not pressed');
          if (!sc.querySelector('.sv svg[role=img][aria-label]')) out.push(sc.dataset.scene + ': no picture');
          seen.add(sc.querySelector('.scap').textContent); });
        if (seen.size !== sc.querySelectorAll('.seg button').length) out.push(sc.dataset.scene + ': captions repeat');
        sc.querySelector('.seg button').click();
      });
      show('overview'); const pb = document.getElementById('stPlay');
      if (!pb.textContent.includes(t('Play'))) out.push('droplet: button does not say Play');
      pb.click(); if (!pb.textContent.includes(t('Pause'))) out.push('droplet: playing, but the button does not say Pause');
      pb.click(); if (!pb.textContent.includes(t('Play'))) out.push('droplet: paused, but the button does not say Play');
      const sl = document.getElementById('stSlider'); sl.value = 52; sl.dispatchEvent(new Event('input'));
      if (!pb.textContent.includes(t('Replay'))) out.push('droplet: at the end, the button does not say Replay');
      sl.value = 0; sl.dispatchEvent(new Event('input'));
      document.querySelectorAll('#typeList details').forEach(d => { const id = d.id.slice(5);
        if (TYPE_ART[id] && !d.querySelector('.tart svg[role=img][aria-label]')) out.push('type ' + id + ': no picture'); });
      { const seen = {}; Object.entries(SCENES).forEach(([k, S]) => S.opts.forEach((o, i) => { seen[S.draw(i)] = 'scene ' + k + ':' + i; })); Object.entries(TYPE_ART).forEach(([id, f]) => { const h = f(); if (seen[h]) out.push('types ' + seen[h] + ' and ' + id + ' share the same picture'); else seen[h] = id; }); }
      show('water'); const ph0 = document.querySelector('#phChart svg'); document.getElementById('phReplay').click();
      if (!document.querySelector('#phChart svg[role=img][aria-label]') || document.querySelector('#phChart svg') === ph0) out.push('pH chart: missing or Replay does not redraw it');
      show('mix'); const jl = () => document.querySelector('#jarPic svg').getAttribute('aria-label');
      const j0 = jl(); document.querySelector('#jarCard [data-j="4"]').click();
      if (jl() === j0 || !document.querySelector('#jarCard .jarlist li:nth-child(5).on')) out.push('jar test: step buttons do not change the picture and the list');
      if (document.querySelectorAll('#jarCard .jarlooks figure').length !== 7) out.push('jar test: "What you might see" jars missing');
      const jp = document.getElementById('jarPlay'); if (!/↺/.test(jp.textContent)) out.push('jar test: last step should offer Replay');
      jp.click(); if (!/❚❚/.test(jp.textContent) || !document.querySelector('#jarCard .jarlist li:nth-child(1).on')) out.push('jar test: Replay should restart from step 1 and play'); jp.click();
      Object.keys(SAFE_ART).forEach(id => { if (!document.querySelector(`#${id} .tart svg[role=img][aria-label]`)) out.push('safety card ' + id + ': no picture'); });
      if (document.querySelectorAll('#choosePic .recipe figure figcaption').length < 4) out.push('choose: the tank recipe is missing pictures or captions');
      picked = []; renderMix(); const n0 = document.querySelector('#mixTank svg').getAttribute('aria-label');
      picked = [...ORDER.keys()]; renderMix(); const n1 = document.querySelector('#mixTank svg').getAttribute('aria-label');
      if (n0 === n1) out.push('tank label does not change');
      if (!document.querySelector('#mixTank .an-pop')) out.push('tank: no stars when all are in order');
      picked = []; renderMix();
      return out;
    });
    check(!art.length, `${tag} illustrations ${art.join(' | ')}`);

    // Types: cards open inline, one per row. Opening a card closes the one above it without moving the tapped title.
    const tp = await p.evaluate(() => {
      show('types'); const out = []; const ds = [...document.querySelectorAll('#typeList details')];
      const xs = () => ds.map(d => Math.round(d.getBoundingClientRect().x)).join();
      const x0 = xs();
      ds[1].querySelector('summary').click();
      if (!ds[1].open) out.push('tapped card did not open');
      if (xs() !== x0) out.push('cards moved sideways');
      const sm = ds[6].querySelector('summary'); sm.scrollIntoView({ block: 'center' });
      const y0 = Math.round(sm.getBoundingClientRect().top); sm.click();
      if (ds[1].open) out.push('the earlier card stayed open');
      if (!ds[6].open) out.push('second card did not open');
      const y1 = Math.round(sm.getBoundingClientRect().top);
      if (Math.abs(y1 - y0) > 1) out.push(`tapped title moved ${y1 - y0}px`);
      ds[6].open = false; window.scrollTo(0, 0); return out;
    });
    check(!tp.length, `${tag} type cards ${tp.join(' | ')}`);

    // Choose answers that must not change
    const choose = await p.evaluate(() => {
      const q = o => { const base = {}; QUESTIONS.forEach(([id, , g]) => base[id] = qOpts(g)[0][0]); return recommend({ ...base, ...o }); };
      return {
        copperYoung: q({ qProd: 'cu', qStage: 'flush' }).D.length > 0,           // copper on young flush warns of leaf burn
        oilHotNoAdd: q({ qProd: 'oil', qWx: 'dry' }).R.length === 0,             // white oil in heat: add nothing
        ecNoStrong: !q({ qProd: 'ins_c', qForm: 'ec' }).R.some(r => ['oss', 'mso', 'coc', 'hsoc', 'lec', 'nis', 'dep'].includes(r.id)),
        odNoOil: (r => r.D.length > 0 && !r.R.some(x => ['oss', 'mso', 'coc', 'hsoc', 'lec', 'nis'].includes(x.id)))(q({ qProd: 'ins_c', qForm: 'od' })),
        gaAms: q({ qProd: 'glu' }).R.some(r => r.id === 'ams'),                  // glufosinate gets AMS
        phosNoAdd: (r => r.R.length === 0 && r.D.length > 0)(q({ qProd: 'phos', qCrop: 'durian' })), // phosphonate: no added adjuvant, burn warning
        // later rules (weather, drone, drift) must not add an adjuvant back to "add nothing" products
        phosDroneNoAdd: q({ qProd: 'phos', qApp: 'uav', qWx: 'dry' }).R.length === 0,
        phosDriftNoAdd: q({ qProd: 'phos', qDrift: 'high' }).R.length === 0,
        oilDriftNoAdd: (r => r.R.length === 0 && r.W.length > 0)(q({ qProd: 'oil', qDrift: 'high' })),
        // the organosilicone rain study is on glyphosate: no organosilicone for other herbicides before rain
        gluRainNoOss: !q({ qProd: 'glu', qRain: 'soon' }).R.some(r => r.id === 'oss'),
        ppoRainNoOss: !q({ qProd: 'ppo', qRain: 'soon' }).R.some(r => r.id === 'oss'),
        glyRainOss: q({ qProd: 'gly', qRain: 'soon' }).R.some(r => r.id === 'oss'),
        // "label says no adjuvant": the acidic-water warning stays, but never tells the farmer to add a buffer
        copperAcidNoAdj: (r => r.D.some(d => d.includes('data-ref="cu_label"')) && !r.D.some(d => d.includes(t("Your water is acidic. A copper label warns that spray water below pH 6.5 can burn the crop: raise it to about pH 6.5–7 with a buffer, as the label says, before spraying copper."))))(q({ qProd: 'cu', qPh: 'acid', qForm: 'none' })),
        // organosilicone listed with acidic water carries its pH warning
        acidOssWarn: (r => r.R.some(x => x.id === 'oss') && r.W.some(w => w.includes('data-ref="knoche1994"')))(q({ qProd: 'gly', qWeed: 'wax', qPh: 'acid' })),
        // high drift risk: the wind and inversion advice shows even when a drift agent is listed
        driftWarnWithAgent: ['ins_c', 'gly', 'ff'].every(pr => (r => r.R.some(x => x.id === 'dra') && r.W.some(w => w.includes('data-ref="ndsu_water"')))(q({ qProd: pr, qDrift: 'high' }))),
        // the Choose picture keeps "Only if your label names it" apart from "Usually fits"
        picLabBox: (() => { const base = {}; QUESTIONS.forEach(([id, , g]) => base[id] = qOpts(g)[0][0]); const qq = visibleQ({ ...base, qProd: 'hppd', qForm: 'od' });
          const r = recommend(qq), h = chooseRecipe(qq, r.R, r.D), lab = r.R.filter(x => x.lab);
          return lab.length > 0 && /class="maybe labonly"/.test(h) && !/class="maybe labonly"/.test(chooseRecipe(visibleQ({ ...base, qProd: 'gly' }), q({ qProd: 'gly' }).R, [])); })(),
        copperAcidWarn: q({ qProd: 'cu', qPh: 'acid' }).D.length >= 2,          // copper + acidic water: the general and the pH-specific burn warning
        // pH: untested water with copper asks for a test; an acidifier is a caution, never a list item
        copperUnknownPh: q({ qProd: 'cu', qPh: 'unk' }).W.some(w => w.includes('6.5')),
        alkNoAcidifierItem: (r => !r.R.some(x => x.id === 'ph') && r.W.length > 0)(q({ qProd: 'ins_c', qPh: 'alk' })),
        // herbicides: a built-in surfactant or oil replaces the activator; "label says no adjuvant" means none at all
        glyBuiltNoNis: (r => !r.R.some(x => ['nis', 'oss', 'mso', 'coc'].includes(x.id)) && r.R.some(x => x.id === 'ams'))(q({ qProd: 'gly', qForm: 'built', qWeed: 'wax' })),
        labelNoneEmpty: ['gly', 'ins_c', 'cu', 'aux'].every(p => q({ qProd: p, qForm: 'none', qApp: 'uav', qDrift: 'high', qWx: 'dry' }).R.length === 0),
        // rain within the hour: wait; no rain-fastness adjuvant is offered instead
        rainNowWait: (r => !r.R.some(x => x.id === 'oss') && r.postpone)(q({ qProd: 'gly', qRain: 'now' })),
        rainSoonNoPostpone: !q({ qProd: 'gly', qRain: 'soon' }).postpone,
        // sixth review: wilting is not dry air (no humectant), but still keeps oils and strong adjuvants out
        wiltNoHumectant: (r => !r.R.some(x => x.id === 'hum') && r.D.length > 0)(q({ qProd: 'ins_c', qWx: 'wilt' })),
        dryAirHumectant: q({ qProd: 'ins_c', qWx: 'dry' }).R.some(x => x.id === 'hum'),
        wiltStressedGrassMso: q({ qProd: 'acc', qWx: 'wilt' }).R.some(x => x.id === 'mso'),
        hppdCocLabelOnly: (r => r.R.some(x => x.id === 'coc' && x.lab))(q({ qProd: 'hppd' })),
        // the picture shows the same pH cut-offs as the question
        phPicture: (b => chooseRecipe(b, [], []).includes('pH &gt; ' + PH_ALK) || chooseRecipe(b, [], []).includes('pH > ' + PH_ALK))({ ...Object.fromEntries(QUESTIONS.map(([id, , g]) => [id, qOpts(g)[0][0]])), qPh: 'alk' }),
        phOptions: qOpts(QUESTIONS.find(x => x[0] === 'qPh')[2]).some(o => o[1].includes(PH_ACID)) && qOpts(QUESTIONS.find(x => x[0] === 'qPh')[2]).some(o => o[1].includes(PH_ALK)),
        // how suggested adjuvants go together: only sourced pairs are "with"; two activators are "pick one"; others say no source
        // rain: a sticker is not offered as rain protection for herbicides; built-in glyphosate still gets the organosilicone study, as a caution
        herbRainSticker: ['gly', 'glu', 'ppo', 'aux'].every(p => (r => !r.R.some(x => x.id === 'dep') && r.W.some(w => w.includes('data-ref="psu_spray"')))(q({ qProd: p, qRain: 'soon' }))),
        gluRainLabel: q({ qProd: 'glu', qRain: 'soon' }).W.some(w => w.includes('data-ref="liberty_label"')) && !q({ qProd: 'gly', qRain: 'soon' }).W.some(w => w.includes('data-ref="liberty_label"')),
        glyBuiltRainOssInfo: (r => !r.R.some(x => x.id === 'oss') && r.W.some(w => w.includes('data-ref="reddy1992"')))(q({ qProd: 'gly', qForm: 'built', qRain: 'soon' })),
        glyRainOssBothStudies: q({ qProd: 'gly', qRain: 'soon' }).R.some(r => r.id === 'oss' && r.refs.includes('reddy1992')),
        // third review: hidden answers, heat, drift with "no adjuvant", hardness, ester/salt, OD, whole-tank note
        hiddenFormIgnored: q({ qProd: 'ff', qForm: 'none' }).R.length > 0 && q({ qProd: 'ff', qForm: 'none' }).R.some(r => r.id === 'hum'),
        hiddenEsterIgnored: q({ qProd: 'gly', qEster: 'ester' }).R.some(r => r.id === 'nis'),
        labelNoneDriftNoAdditive: (r => r.R.length === 0 && r.W.some(w => w.includes('data-ref="ndsu_water"')) && !r.W.some(w => w.includes('data-ref="epa_drt"')))(q({ qProd: 'gly', qForm: 'none', qDrift: 'high' })),
        oilDriftLabelAllows: q({ qProd: 'oil', qDrift: 'high' }).W.some(w => w.includes('data-ref="epa_drt"')),
        miteHumidNoOss: (r => !r.R.some(x => x.id === 'oss') && r.D.length > 0)(q({ qProd: 'mite', qWhere: 'under', qWx: 'humid' })),
        miteGoodOss: q({ qProd: 'mite', qWhere: 'under', qWx: 'ok' }).R.some(x => x.id === 'oss'),
        humidNoHumectant: !q({ qProd: 'ins_c', qWx: 'humid' }).R.some(x => x.id === 'hum'),
        hardUnknownNotSoft: (r => !r.R.some(x => x.id === 'wc') && r.W.some(w => w.includes('data-ref="thelen1995"')))(q({ qProd: 'ppo', qHard: 'unk' })),
        hardOptionsCover120: qOpts(QUESTIONS.find(x => x[0] === 'qHard')[2]).map(o => o[0]).join() === 'unk,soft,hard',
        auxEsterNoNis: !q({ qProd: 'aux', qEster: 'ester' }).R.some(x => x.id === 'nis'),
        auxSaltNis: q({ qProd: 'aux', qEster: 'salt', qForm: 'ec' }).R.some(x => x.id === 'nis'),
        herbOdCaution: q({ qProd: 'hppd', qForm: 'od' }).W.some(w => w.includes('data-ref="cipac_codes"')),
        wholeTankNote: (h => h.includes('data-ref="vt_bse351"'))(pairsHTML('als', q({ qProd: 'als', qWeed: 'wax' }).R)),
        // any order of answering: a hidden question's answer never changes the result, for every product
        hiddenNeverCounts: qOpts(QUESTIONS[0][2]).every(([prod]) => QUESTIONS.filter(([, , , who]) => !qShown(who, prod)).every(([id, , g]) =>
          qOpts(g).every(([v]) => JSON.stringify(q({ qProd: prod, [id]: v })) === JSON.stringify(q({ qProd: prod }))))),
        pairHppdWith: (r => pairsOf('hppd', r.R).some(x => x.kind === 'with' && [x.a, x.b].sort().join() === 'coc,uan'))(q({ qProd: 'hppd' })),
        pairAlsOne: (r => pairsOf('als', r.R).some(x => x.kind === 'one' && [x.a, x.b].sort().join() === 'mso,oss'))(q({ qProd: 'als', qWeed: 'wax' })),
        pairDiffNoSource: (r => pairsOf('glu', r.R).some(x => x.kind === 'diff' && [x.a, x.b].sort().join() === 'ams,oss'))(q({ qProd: 'glu', qWeed: 'wax' })),
        pairWithOnlyOwnProduct: !pairsOf('ppo', [{ id: 'coc' }, { id: 'uan' }]).some(x => x.kind === 'with'),
        durianFlushEcNoStrong: !q({ qProd: 'ins_s', qCrop: 'durian', qStage: 'flush', qForm: 'ec' }).R.some(r => ['oss', 'mso', 'coc', 'hsoc', 'lec'].includes(r.id)),
      };
    });
    for (const [k, v] of Object.entries(choose)) check(v, `${tag} Choose rule ${k}`);
    // no text shown in this language fell back to English: a string that only appears on screen (not in a reason
    // recommend() returns) must be listed in tools/extract.js, or it has no translation. The Choose status box is drawn
    // first, as it appears only for rain within the hour.
    if (lang !== 'en') { const miss = await p.evaluate(() => { const e = document.getElementById('qRain');
        e.value = 'now'; e.dispatchEvent(new Event('change')); e.value = 'no'; e.dispatchEvent(new Event('change')); return [...MISSING]; });
      check(!miss.length, `${tag} shown untranslated: ${miss.slice(0, 5).map(s => JSON.stringify(s.slice(0, 60))).join(' | ')}`); }

    // safety rules that must hold for every combination of the answers that change them (English, once per engine)
    if (lang === 'en' && width === 390) {
      const bad = await p.evaluate(() => {
        const ids = ['qProd', 'qForm', 'qStage', 'qWx', 'qRain', 'qDrift', 'qApp', 'qPh', 'qHard', 'qEster', 'qWhere'];
        const opts = id => qOpts(QUESTIONS.find(x => x[0] === id)[2]).map(o => o[0]);
        const base = {}; QUESTIONS.forEach(([id, , g]) => base[id] = qOpts(g)[0][0]);
        let n = 0; const walk = (i, q, f) => { if (i === ids.length) { n++; f(q, recommend(q)); return; }
          const who = QUESTIONS.find(x => x[0] === ids[i])[3];
          for (const v of (qShown(who, q.qProd) ? opts(ids[i]) : opts(ids[i]).slice(0, 1))) { q[ids[i]] = v; walk(i + 1, q, f); } };
        const all = new Set(); walk(0, { ...base }, (q, r) => r.tips.forEach(s => all.add(s)));   // first pass: every advice to add something
        const tips = [...all].map(s => t(s)); n = 0;
        const out = {}; const fail = (k, q) => { if (!out[k]) out[k] = JSON.stringify(q); };
        const STRONGX = [...STRONG];
        walk(0, { ...base }, (q, r) => {
          const kind = prodKind(q.qProd), fits = r.R.filter(x => !x.lab);
          if ((kind === 'pest' || kind === 'herb') && q.qForm === 'none') {
            if (r.R.length) fail('label says no adjuvant: something listed', q);
            if (r.W.some(w => tips.some(s => w.startsWith(s)))) fail('label says no adjuvant: advice to add one shown', q); }
          if (['oil', 'phos'].includes(q.qProd) && r.R.length) fail('white oil or phosphonate: something listed', q);
          if (kind !== 'herb' && ['flush', 'flower', 'fruit'].includes(q.qStage) && (r.R.some(x => STRONGX.includes(x.id)) || !r.D.length)) fail('young growth: strong adjuvant listed or no burn warning', q);
          if (kind !== 'herb' && ['dry', 'wilt', 'humid'].includes(q.qWx) && r.R.some(x => STRONGX.includes(x.id))) fail('heat or stress: strong adjuvant listed', q);
          if (q.qWx === 'wilt' && r.R.some(x => x.id === 'hum') && q.qApp !== 'uav' && q.qProd !== 'ff') fail('wilting: humectant listed for dry air', q);
          if (kind === 'herb' && q.qForm === 'od' && fits.some(x => [...STRONGX, 'nis'].includes(x.id))) fail('OD herbicide: oil or surfactant under "usually fits"', q);
          if (q.qWx === 'humid' && r.R.some(x => x.id === 'hum') && q.qApp !== 'uav' && q.qProd !== 'ff') fail('humid: humectant listed for drying', q);   // foliar fertilizer always takes one
        });
        return [n, out];
      });
      check(bad[0] > 10000, `${tag} safety combinations: only ${bad[0]} walked`);
      // banana leaf test: Play starts the drops, a second tap pauses them
      const leaf = await p.evaluate(() => { const b = document.getElementById('leafPlay'), pic = document.getElementById('leafPic');
        if (!b || b.hidden) return 'no button'; const l0 = b.textContent; b.click(); const run = pic.classList.contains('playing') && b.textContent !== l0;
        b.click(); const paused = pic.classList.contains('paused'); b.click(); return run && paused ? 'ok' : `run ${run} paused ${paused}`; });
      check(leaf === 'ok', `${tag} banana leaf Play/Pause: ${leaf}`);
      // rain within an hour: "Postpone spraying" sits above the picture and the list
      const stop = await p.evaluate(() => { const set = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('change')); };
        set('qRain', 'now'); const box = document.querySelector('#chooseStatus .stopbox'), pic = document.getElementById('choosePic');
        const ok = !!box && !!(box.compareDocumentPosition(pic) & Node.DOCUMENT_POSITION_FOLLOWING); set('qRain', 'no');
        return ok && !document.querySelector('#chooseStatus .stopbox'); });
      check(stop, `${tag} rain within an hour: no "Postpone spraying" above the picture, or it stays after the answer changes`);
      // a new product starts its label answers (formulation, ester/salt) again from "Not sure"
      const reset = await p.evaluate(() => { const set = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('change')); };
        set('qProd', 'gly'); set('qForm', 'none'); set('qProd', 'cu'); const v = document.getElementById('qForm').value; set('qProd', 'gly'); return v; });
      check(reset === 'unk', `${tag} changing the product kept the formulation answer (${reset})`);
      // a detail link opens its type card even when a category chip had hidden that card's group
      const seen = await p.evaluate(() => { document.querySelector('#typeFilter [data-f="util"]').click(); openType('nis');
        const d = document.getElementById('type-nis'); const ok = d.open && d.getClientRects().length > 0;
        document.querySelector('#typeFilter [data-f="all"]').click(); return ok; });
      check(seen, `${tag} openType after the Utility filter: card not visible`);
      for (const [k, q] of Object.entries(bad[1])) check(false, `${tag} safety rule broken: ${k}, e.g. ${q}`);
    }

    // release stamp in the footer: date and 7-digit id from the build, label in this language
    { const v = await p.evaluate(() => [document.getElementById('verId').textContent, document.getElementById('verLbl').textContent]);
      check(/^\d{4}-\d{2}-\d{2} · [0-9a-f]{7}$/.test(v[0]), `${tag} release stamp is "${v[0]}"`);
      check(lang === 'en' || v[1] !== 'Version', `${tag} "Version" not translated`); }
    check(!errs.length, `${tag} errors ${errs.join(' | ')}`);
    await p.close();
  }
  // text contrast, light and dark (English is enough: colours do not depend on language)
  for (const scheme of ['light', 'dark']) for (const cw of [390, 1280]) {
    const p = await b.newPage({ viewport: { width: cw, height: 844 }, colorScheme: scheme });
    await p.addInitScript(() => localStorage.setItem('adjuvant.lang', 'en'));
    await p.goto(FILE);
    const low = await p.evaluate(() => {
      const lum = c => { const m = c.match(/[\d.]+/g).map(Number); const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(m[0]) + .7152 * f(m[1]) + .0722 * f(m[2]); };
      const bg = e => { while (e) { const c = getComputedStyle(e).backgroundColor; if (c && !/,\s*0\)$/.test(c) && c !== 'transparent') return c; e = e.parentElement; } return 'rgb(255,255,255)'; };
      const out = new Set();
      for (const v of VIEWS) { show(v.id); document.querySelectorAll('section.view.on details').forEach(d => d.open = true);
        document.querySelectorAll('section.view.on *').forEach(e => {
          if (![...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim()) || !e.getBoundingClientRect().width) return;
          const a = lum(getComputedStyle(e).color), c = lum(bg(e)), cr = (Math.max(a, c) + .05) / (Math.min(a, c) + .05);
          if (cr < 4.5) out.add(`${v.id} ${e.tagName}.${e.className} ${cr.toFixed(2)} "${e.textContent.trim().slice(0, 20)}"`); }); }
      return [...out].slice(0, 8);
    });
    check(!low.length, `${scheme}: low contrast ${low.join(' | ')}`);

    // picture labels: contrast against the pixels behind the letters (drawn once with labels, once without)
    for (const lang of LANGS) {
      // switch with setLang: this page's init script puts English back on every reload
      await p.evaluate(l => setLang(l), lang);
      check(await p.evaluate(() => LANG) === lang, `picture contrast: page is not in ${lang}`);
      await p.evaluate(async () => {
        const items = [];
        Object.values(TYPE_ART).forEach(f => items.push(fitCaps(f())));
        Object.values(SCENES).forEach(S => S.opts.forEach((o, i) => items.push(S.draw(i))));
        for (let k = 0; k < 5; k++) items.push(jarStepSVG(k));
        Object.values(SAFE_ART).forEach(f => items.push(f()));
        show('types');
        const host = document.createElement('div'); host.id = 'cxHost';
        document.querySelector('section.view.on').prepend(host);
        host.innerHTML = items.map(h => '<div class="tart">' + h + '</div>').join('');
        document.querySelectorAll('body *').forEach(e => { if (getComputedStyle(e).position === 'fixed') e.style.visibility = 'hidden'; });
        await new Promise(r => setTimeout(r, 50)); document.getAnimations().forEach(a => a.cancel());
      });
      const host = await p.$('#cxHost');
      const withText = (await host.screenshot()).toString('base64');
      await p.addStyleTag({ content: '#cxHost svg text{visibility:hidden!important}' });
      const noText = (await host.screenshot()).toString('base64');
      const bad = await p.evaluate(async ([a64, b64]) => {
        const load = async s => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode();
          const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); return x.getImageData(0, 0, im.width, im.height); };
        const A = await load(a64), B = await load(b64), hr = document.getElementById('cxHost').getBoundingClientRect(), S = A.width / hr.width;
        const lin = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }, L = c => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]);
        const CR = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
        const out = [];
        document.querySelectorAll('#cxHost svg text').forEach(t => {
          if (!t.textContent.trim()) return;
          const cs = getComputedStyle(t), fc = (cs.fill.match(/[\d.]+/g) || []).slice(0, 3).map(Number); if (fc.length < 3) return;
          const r = t.getBoundingClientRect(), vals = [];
          if (cs.stroke !== 'none' && cs.paintOrder.includes('stroke')) vals.push(CR(fc, cs.stroke.match(/[\d.]+/g).slice(0, 3).map(Number)));
          else for (let y = Math.max(0, (r.top - hr.top) * S | 0); y < Math.min(A.height, (r.bottom - hr.top) * S); y++)
            for (let x = Math.max(0, (r.left - hr.left) * S | 0); x < Math.min(A.width, (r.right - hr.left) * S); x++) {
              const i = (y * A.width + x) * 4; const a = [A.data[i], A.data[i + 1], A.data[i + 2]], b = [B.data[i], B.data[i + 1], B.data[i + 2]];
              if (CR(a, fc) < 1.35 && CR(a, b) > 1.35) vals.push(CR(fc, b));   // a letter pixel: looks like the label colour, and differs from the background
            }
          if (vals.length < 3) return;
          vals.sort((p, q) => p - q); const lo = vals[Math.floor(vals.length * .1)];
          if (lo < 4.5) out.push(`"${t.textContent.trim().slice(0, 24)}" ${lo.toFixed(2)}`);
        });
        document.getElementById('cxHost').remove();
        return out;
      }, [withText, noText]);
      check(!bad.length, `${scheme} ${lang} ${cw}: picture labels below 4.5:1 against what is behind them: ${[...new Set(bad)].slice(0, 8).join(' | ')}`);
    }
    await p.close();
  }

  // Traditional Chinese: 幹 is only right in 樹幹/主幹 (trunk); for "dry" it must be 乾 (a common simplified-to-traditional slip)
  { const zh = JSON.parse(require('fs').readFileSync(path.resolve(__dirname, '..', 'i18n', 'zh-Hant.json'), 'utf8'));
    const bad = Object.values(zh).filter(v => /(?<![樹主])幹/.test(v));
    check(!bad.length, `zh-Hant uses 幹 where 乾 (dry) is meant: ${bad.slice(0, 3).join(' | ')}`); }

  // water calculators: known inputs give known answers
  // a citation link opened in a new tab (or pasted): Sources, scrolled to that reference; also on a later hash change
  { const p = await b.newPage(); await p.addInitScript(() => localStorage.setItem('adjuvant.lang', 'en'));
    const at = k => p.evaluate(k => { const li = document.getElementById('ref-' + k), r = li && li.getBoundingClientRect();
      return !!li && document.getElementById('view-sources').classList.contains('on') && r.top >= 0 && r.bottom <= innerHeight; }, k);
    await p.goto(FILE + '#ref-knoche1994'); await p.waitForTimeout(100);
    check(await at('knoche1994'), 'a #ref- link opened in a new tab does not show that reference');
    await p.evaluate(() => { show('overview'); location.hash = 'ref-cu_label'; }); await p.waitForTimeout(100);
    check(await at('cu_label'), 'a #ref- hash change does not show that reference');
    await p.close(); }
  { const p = await b.newPage(); await p.addInitScript(() => localStorage.setItem('adjuvant.lang', 'en')); await p.goto(FILE);
    const w = await p.evaluate(() => { show('water');
      const set = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); };
      set('wCa', 100); set('wMg', 20); set('wNa', 0); set('wK', 0); set('wFe', 0);
      const hard = document.querySelector('#hardOut .big').textContent;
      set('dCarrier', '1.28'); set('dPct', 0); set('dFlow', 1);
      const flow = document.querySelectorAll('#densOut .big')[2].textContent;
      set('dCarrier', 'custom'); set('dCustom', -1);
      const nan = document.querySelector('#densOut').textContent.includes('NaN');
      const err = id => document.getElementById(id).getAttribute('aria-invalid') === 'true';
      const negSG = !document.querySelector('#densOut .big') && err('dCustom');      // bad SG: no result, box marked
      set('dCarrier', '1.00'); set('dSG', '');
      const emptySG = !document.querySelector('#densOut .big') && err('dSG');
      set('dSG', 1.2);
      const backSG = !!document.querySelector('#densOut .big') && !err('dSG');
      set('wCa', -5);
      const negCa = !document.querySelector('#hardOut .big') && err('wCa');
      set('wCa', ''); const emptyCa = !document.querySelector('#hardOut .big');
      set('wCa', 100); set('wFe', ''); const optFe = !!document.querySelector('#hardOut .big');
      return { hard, flow, nan, negSG, emptySG, backSG, negCa, emptyCa, optFe }; });
    check(w.hard === '332 ppm', `water: hardness for Ca 100 + Mg 20 should be 332 ppm, got ${w.hard}`);
    check(w.flow === '0.884 L/min', `water: UAN 28% flow should be 0.884 L/min, got ${w.flow}`);
    check(!w.nan, 'water: a negative SG shows NaN');
    for (const k of ['negSG', 'emptySG', 'backSG', 'negCa', 'emptyCa', 'optFe']) check(w[k], `water: input check ${k}`);
    await p.close(); }
  // updates: the page compares its own release stamp with the saved one each time it comes back, so the bar
  // shows (and shows again after ✕) until a reload, even when the one-off "updated" message was missed (iPhone)
  { const ctx = await b.newContext(), p = await ctx.newPage(); await p.addInitScript(() => localStorage.setItem('adjuvant.lang', 'en'));
    const idx = require('fs').readFileSync(path.join(ROOT, 'index.html'), 'utf8'), mine = idx.match(/<!--BUILD-->(.*?)<!--\/BUILD-->/)[1];
    const back = () => p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
      document.dispatchEvent(new Event('visibilitychange')); });
    const bar = async () => { await p.waitForTimeout(600); return p.evaluate(() => !document.getElementById('toast').hidden); };
    try {
      await p.goto(FILE); await p.evaluate(() => navigator.serviceWorker.ready); await p.reload();
      await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 5000 });
      check(!(await bar()), 'update: the bar shows with nothing new');
      OVERRIDE['/index.html'] = idx.replace(/<!--BUILD-->.*?<!--\/BUILD-->/, '<!--BUILD-->2099-01-01 · abcdef0<!--/BUILD-->');
      await back(); check(await bar(), 'update: a new release did not show the bar');
      await p.click('#toastx'); await back();
      check(await bar(), 'update: after ✕, coming back did not show the bar again (nothing new to download)');
      await p.reload(); await p.waitForTimeout(300); await back();
      check(!(await bar()) && (await p.textContent('#verId')).trim() === '2099-01-01 · abcdef0' && mine !== '2099-01-01 · abcdef0',
        'update: after a reload the new release is not running, or the bar still shows');
    } catch (e) { check(false, 'update test: ' + e.message); }
    delete OVERRIDE['/index.html']; await ctx.close(); }
  await b.close();
  }
  ENGINE = '';

  // offline worker: with no network, the app and its start address come from the saved copy
  { const vm = require('vm'), fs = require('fs');
    const store = new Map([['https://x.io/adjuvant/index.html', 'APP']]), L = {};
    const self = { location: { href: 'https://x.io/adjuvant/sw.js', origin: 'https://x.io' }, addEventListener: (t, f) => L[t] = f, clients: { claim() {} } };
    const key = r => typeof r === 'string' ? new URL(r, self.location.href).href : r.url;
    const match = async r => store.has(key(r)) ? { body: store.get(key(r)) } : undefined;
    const caches = { match: async () => { throw new Error('the worker must look only in its own cache'); }, open: async () => ({ match, put: async () => {} }) };
    vm.runInNewContext(fs.readFileSync(path.resolve(__dirname, '..', 'sw.js'), 'utf8'),
      { self, caches, URL, Uint8Array, Promise, Response: class { constructor(b, o) { this.body = b; this.status = o.status; } }, fetch: async () => { throw new TypeError('Failed to fetch'); } });
    for (const [url, mode, want] of [['https://x.io/adjuvant/', 'navigate', 'APP'], ['https://x.io/adjuvant/', 'cors', 'APP'], ['https://x.io/adjuvant/icons/x.png', 'no-cors', 'Offline']]) {
      let pr; L.fetch({ request: { method: 'GET', url, mode }, respondWith: x => pr = x });
      const r = await pr.catch(e => ({ body: 'REJECTED ' + e.message }));
      check(r.body === want, `worker offline: ${mode} ${url} gave ${r.body}, want ${want}`);
    }
    // update check: two windows asking at once share one refresh, and a cut-off page never replaces the saved app
    { const S2 = new Map([['https://x.io/adjuvant/index.html', 'OLD']]), L2 = {}, puts = []; let fetches = 0, body = '<!doctype html><p>cut off';
      const self2 = { location: self.location, addEventListener: (t, f) => L2[t] = f, clients: { claim() {}, matchAll: async () => [] } };
      const bytes = x => new TextEncoder().encode(x).buffer;
      const res = () => ({ ok: true, clone() { return this; }, arrayBuffer: async () => bytes(body) });
      const c2 = { match: async u => S2.has(key(u)) ? { arrayBuffer: async () => bytes(S2.get(key(u))) } : undefined,
                   put: async (u, r) => { puts.push(key(u)); S2.set(key(u), new TextDecoder().decode(await r.arrayBuffer())); } };
      vm.runInNewContext(fs.readFileSync(path.resolve(__dirname, '..', 'sw.js'), 'utf8'),
        { self: self2, caches: { open: async () => c2 }, URL, Uint8Array, TextDecoder, Promise, Response: class {}, fetch: async () => { fetches++; await new Promise(r => setTimeout(r, 20)); return res(); } });
      const ask = () => { let pr; L2.message({ data: 'check', waitUntil: x => pr = x }); return pr; };
      await Promise.all([ask(), ask()]);
      check(fetches === 7, `worker: two checks at once fetched ${fetches} files, want 7 (one refresh)`);
      check(S2.get('https://x.io/adjuvant/index.html') === 'OLD', 'worker: a cut-off index.html replaced the saved app');
      // another app's page (same release stamp, answering with 200) must not replace this app either
      body = '<!doctype html><meta name="app-id" content="woo-other"><p><!--BUILD-->x<!--/BUILD--></p></html>\n'; await ask();
      check(S2.get('https://x.io/adjuvant/index.html') === 'OLD', 'worker: another app\'s page replaced the saved app');
      // a draft (no dated release stamp) is never saved, even with this app's id
      body = '<!doctype html><meta name="app-id" content="woo-adjuvant"><p><!--BUILD-->draft (last release 2026-01-01 · abcdef0)<!--/BUILD--></p></html>\n'; await ask();
      check(S2.get('https://x.io/adjuvant/index.html') === 'OLD', 'worker: a draft build replaced the saved app');
      body = '<!doctype html><meta name="app-id" content="woo-adjuvant"><p>new<!--BUILD-->2026-01-02 · 0123abc<!--/BUILD--></p></html>\n'; await ask();
      check(S2.get('https://x.io/adjuvant/index.html') === body, 'worker: a complete new index.html was not saved');
      // a page asking with a reply port gets the saved version, after a check and also with "version" (no download)
      const reply = async type => { let got, pr; const f0 = fetches;
        L2.message({ data: { type }, ports: [{ postMessage: m => got = m }], waitUntil: x => pr = x }); await pr; return [got && got.version, fetches - f0]; };
      let [v, n] = await reply('check'); check(v === '2026-01-02 · 0123abc' && n === 7, `worker: check replied ${v} after ${n} fetches`);
      [v, n] = await reply('version'); check(v === '2026-01-02 · 0123abc' && n === 0, `worker: version replied ${v} after ${n} fetches, want no download`);
      // pages from before this change send "check" and listen for "updated": still told when index.html changed
      const told = []; self2.clients.matchAll = async () => [{ postMessage: m => told.push(m) }];
      body = body.replace('0123abc', '0123abd'); await ask();
      check(told.join() === 'updated', 'worker: an old page was not told "updated"'); }
    // first visit, nothing saved: the page from the network is shown, but saved only if it is a whole copy of this app
    for (const [page, keep] of [['<!doctype html><p>login</p></html>', false], ['<!doctype html><meta name="app-id" content="woo-adjuvant"><!--BUILD-->2026-01-02 · 0123abc<!--/BUILD--></html>', true]]) {
      const L3 = {}, S3 = new Map(), waits = [];
      const self3 = { location: self.location, addEventListener: (t, f) => L3[t] = f, clients: { claim() {} } };
      const res = { ok: true, body: page, clone() { return { arrayBuffer: async () => new TextEncoder().encode(page).buffer }; } };
      vm.runInNewContext(fs.readFileSync(path.resolve(__dirname, '..', 'sw.js'), 'utf8'),
        { self: self3, caches: { open: async () => ({ match: async () => undefined, put: async (u, r) => S3.set(key(u), r) }) }, URL, Uint8Array, TextDecoder, Promise,
          Response: class { constructor(b) { this.body = b; } }, fetch: async () => res });
      let pr; L3.fetch({ request: { method: 'GET', url: 'https://x.io/adjuvant/', mode: 'navigate' }, respondWith: x => pr = x, waitUntil: x => waits.push(x) });
      const shown = await pr; await Promise.all(waits);
      check(shown.body === page, 'worker first visit: the network page was not shown');
      check(S3.has('https://x.io/adjuvant/index.html') === keep, `worker first visit: ${keep ? 'the app was not saved' : 'a page that is not this app was saved'}`); }
    // another app on the same origin is not ours: the worker must not answer it
    { let answered = false; L.fetch({ request: { method: 'GET', url: 'https://x.io/otherapp/index.html', mode: 'navigate' }, respondWith: () => answered = true });
      check(!answered, 'worker answers a request for another app on the same origin'); } }

  // a failed production build leaves every file as it was: run it on a copy with one translation removed
  { const os = require('os'), fs = require('fs'), cp = require('child_process'), crypto = require('crypto');
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'adjbuild-')), root = path.resolve(__dirname, '..');
    for (const f of ['src', 'tools', 'i18n', 'index.html']) fs.cpSync(path.join(root, f), path.join(tmp, f), { recursive: true });
    const ms = path.join(tmp, 'i18n', 'ms.json'), d = JSON.parse(fs.readFileSync(ms, 'utf8'));
    delete d[Object.keys(d)[0]]; d['an unused key'] = 'x';     // one missing, one the build would prune
    fs.writeFileSync(ms, JSON.stringify(d, null, 1) + '\n');
    const files = ['index.html', 'i18n/ms.json', 'i18n/zh-Hans.json', 'i18n/zh-Hant.json', 'i18n/keys.json'];
    const hash = () => files.map(f => crypto.createHash('sha256').update(fs.readFileSync(path.join(tmp, f))).digest('hex')).join();
    const run = () => { try { cp.execFileSync('python3', [path.join(tmp, 'tools', 'build.py')], { stdio: 'pipe' }); return [0, '']; }
      catch (e) { return [e.status, String(e.stdout) + String(e.stderr)]; } };
    const before = hash(); let [code, msg] = run();
    check(code !== 0 && /missing/.test(msg), 'build: a missing translation did not stop the production build');
    check(hash() === before, 'build: a failed production build changed a file');
    // new text added after extract.js ran (keys.json is stale): the production build must stop, not ship it untranslated
    fs.writeFileSync(ms, JSON.stringify(JSON.parse(fs.readFileSync(path.join(root, 'i18n', 'ms.json'), 'utf8')), null, 1) + '\n');
    const vf = path.join(tmp, 'src', 'js', 'views.js');
    fs.appendFileSync(vf, '\nconst NEW_TEXT_TEST = () => t("A sentence nobody has translated yet");\n');
    const before2 = hash(); [code, msg] = run();
    check(code !== 0 && /source changed/.test(msg), 'build: text added after extract.js ran did not stop the production build');
    check(hash() === before2, 'build: a build stopped for stale keys changed a file');
    fs.rmSync(tmp, { recursive: true, force: true }); }

  server.close();
  console.log(fails ? `${fails} failed` : 'all passed');
  process.exit(fails ? 1 : 0);
})();
