/* the boxes under a type card (and in the dish-soap myth card): myth, warning, ok or note, each with a list */
function deepBoxes(more){
  return (more||[]).map(m=>`<div class="deep ${m.kind}"><h4>${t(m.h)}</h4>${m.table?`<div class="tscroll cmp3"><table><thead><tr><th></th>${m.table.head.map(h=>`<th>${t(h)}</th>`).join("")}</tr></thead><tbody>${m.table.rows.map(([r,...v])=>`<tr><th scope="row">${t(r)}</th>${v.map(x=>`<td class="${x==="✓"?"yes":x==="✗"?"no":"some"}">${x.length>1?t(x):x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}${deepList(m.items)}</div>`).join("");
}
const deepList=items=>`<ul>${items.map(([txt,refs])=>`<li>${t(txt)}${refs?c(...refs):""}</li>`).join("")}</ul>`;

function viewCompare(){
  const CMP_TYPE={NIS:"nis",OSS:"oss",COC:"coc",MSO:"mso",AMS:"ams",DRA:"dra"};
  const cmpName=r=>r.n?t(r.n):LANG&&LANG.startsWith("zh")&&CMP_TYPE[r.k]?typeName(CMP_TYPE[r.k]):r.k;
  const rows = COMPARE.map(r=>`<tr><td><b>${cmpName(r)}</b></td><td>${r.st}</td><td>${t(r.rate)}</td>
    <td class="dots" title="${r.wet}/5">${dots(r.wet)}</td><td class="dots">${dots(r.pen)}</td><td class="dots">${dots(r.rain)}</td><td class="dots">${dots(r.safe)}</td>
    <td class="small">${t(r.best)} ${c(...r.refs)}</td></tr>`).join("");
  return `
  <h2>${t("How the main types differ")}</h2>
  <p class="lede">${t("Side by side: surface tension, rate, and how strongly each one wets, penetrates, resists rain and spares the crop.")}</p>
  <div class="tscroll"><table>
   <thead><tr><th>${t("Type")}</th><th>${t("Surface tension (mN/m)")}</th><th>${t("Typical rate")}</th><th>${t("Wetting")}</th><th>${t("Cuticle penetration")}</th><th>${t("Rainfastness")}</th><th>${t("Crop safety")}</th><th>${t("Mainly used with")}</th></tr></thead>
   <tbody>${rows}</tbody></table></div>
  <p class="small muted">${t("Surface tension values: water ≈ 72 mN/m; conventional surfactants ≈ 30–35; organosilicones ≈ 20–23. AMS does not lower surface tension.")}${c("iapws2014","sun1996","zhang2013","gopal2005","knoche1994","stock1993")} ${t("● scores are a qualitative summary of the cited reviews, not measured data, and depend on product, rate, weed and weather.")}${c("penner2000","hazen2000","zabkiewicz2000")}</p>
  <div class="card">
    <h3>${t("Compare two at a glance")}</h3>
    <div class="row"><div><label for="cmpA">${t("First")}</label><select id="cmpA">${COMPARE.map((r,i)=>`<option value="${r.k}" ${i==1?"selected":""}>${cmpName(r)}</option>`).join("")}</select></div>
    <div><label for="cmpB">${t("Second")}</label><select id="cmpB">${COMPARE.map((r,i)=>`<option value="${r.k}" ${i==2?"selected":""}>${cmpName(r)}</option>`).join("")}</select></div></div>
    <div id="cmpOut" class="noab"></div>
  </div>
  <h3 class="myths-h">${t("See it happen")}</h3>
  <div class="scenes">${sceneBox("fx")}${sceneBox("drift")}</div>
  <div class="grid g2">
   <details class="card fold"><summary><h3>${t("NIS vs organosilicone")}</h3></summary><p>${t("Both are surfactants. NIS gives good wetting with low crop risk at the label rate. Organosilicones spread far further and can enter stomata. In glyphosate studies this shortened the rain-free time on several weeds, but not on all. They work best at about pH 6–8 and break down in acidic water (below about pH 6.5), faster the more acidic; above about 0.1% they often damage leaves.")}${c("knoche1994","field1988","reddy1992","silwet_label","policello2020","pnw_adj")}</p></details>
   <details class="card fold"><summary><h3>${t("Sticker vs spreader")}</h3></summary><p>${t("A spreader (non-ionic surfactant or organosilicone) makes each droplet cover more leaf. A sticker (latex, pinolene) helps the deposit stay on in rain. Copper, mancozeb and chlorothalonil protect as a film on the leaf, so a sticker suits them better than a super-spreader.")}${c("deputter2016","psu_rain","pnw_adj")}</p></details>
   <details class="card fold"><summary><h3>${t("Activator vs utility")}</h3></summary><p>${t("An activator changes how well the pesticide works on the target; a utility adjuvant fixes the spray mix or the application (pH, foam, drift, compatibility). Many products combine both roles.")}${c("hazen2000","mcmullan2000","young")}</p></details>
   <details class="card fold"><summary><h3>${t("COC vs MSO (herbicides)")}</h3></summary><p>${t("Both are oil + emulsifier. MSO (esterified seed oil) dissolves leaf wax more readily, so it gives more uptake on drought-stressed weeds with thick cuticles — but also more crop injury in hot weather, and it costs more. COC (a petroleum oil) is milder. Neither is used with glufosinate, and oils weaken glyphosate: follow the herbicide label.")}${c("penner2000","ndsu_water")}</p></details>
  </div>`;
}
function cmpHTML(a,b){
  const A=COMPARE.find(r=>r.k===a),B=COMPARE.find(r=>r.k===b),nm=r=>r.n?t(r.n):r.k;
  const bar=(lab,x,y)=>`<div style="margin:8px 0"><div class="small"><b>${lab}</b></div>
   <div style="display:grid;grid-template-columns:auto 1fr 24px;gap:6px;align-items:center" class="small">
   <span>${nm(A)}</span><div class="bar"><i style="width:${x*20}%"></i></div><span>${x}</span>
   <span>${nm(B)}</span><div class="bar"><i style="width:${y*20}%;background:var(--amber)"></i></div><span>${y}</span></div></div>`;
  return bar(t("Wetting"),A.wet,B.wet)+bar(t("Cuticle penetration"),A.pen,B.pen)+bar(t("Rainfastness"),A.rain,B.rain)+bar(t("Crop safety"),A.safe,B.safe)
   +`<p class="small muted">${t("Rates")}: ${nm(A)} ${t(A.rate)}; ${nm(B)} ${t(B.rate)}.</p>`;
}

