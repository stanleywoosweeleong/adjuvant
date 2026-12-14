/* ---------- Water & density ---------- */
function rhoWater(tc){ // Tanaka et al. 2001, kg/m3, 0–40 °C
  const a1=-3.983035,a2=301.797,a3=522528.9,a4=69.34881,a5=999.974950;
  return a5*(1-((tc+a1)**2*(tc+a2))/(a3*(tc+a4)));
}
const waterState = {wCa:80,wMg:25,wNa:20,wK:5,wFe:0,tSlider:25,dCarrier:"1.00",dCustom:1.10,dPct:2,dSG:1.20,dFlow:0.80};
function viewWater(){
  const S=waterState;
  const num=(id,lab,step,min,max)=>`<div><label for="${id}">${t(lab)}</label><input type="number" id="${id}" value="${S[id]}" step="${step}" min="${min}"${max!=null?` max="${max}"`:""}></div>`;
  const tbl=[0,4,10,15,20,25,30,35,40].map(tc=>`<tr><td>${tc} °C</td><td>${(rhoWater(tc)/1000).toFixed(5)}</td><td>${rhoWater(tc).toFixed(2)}</td></tr>`).join("");
  const opt=(v,lab)=>`<option value="${v}" ${S.dCarrier===v?"selected":""}>${lab}</option>`;
  return `
  <h2>${t("Water: quality and density")}</h2>
  <p class="lede">${t("Water is 95% or more of most spray tanks. Its hardness, pH and cleanliness can make or break a pesticide.")}${c("whitford_water")} ${t("Its density — and the density of what you mix into it — changes how much liquid your nozzles deliver.")}${c("teejet")}</p>

  <div class="card">
   <h3>${t("1 · Hard water and the AMS you need")}</h3>
   ${sceneBox("hard",{card:false,tag:"h4",extra:hardLegend()})}
   <p class="small">${t("Enter your water test. Hardness as CaCO₃ = 2.497 × Ca + 4.118 × Mg (mg/L).")}${c("sm2340b","usgs")} ${t("The AMS rate uses the NDSU equation (it includes iron).")}${c("ndsu_water","purdue_ams")}</p>
   <div class="row">
    ${num("wCa","Calcium (ppm)",1,0)}${num("wMg","Magnesium (ppm)",1,0)}${num("wNa","Sodium (ppm)",1,0)}
    ${num("wK","Potassium (ppm)",1,0)}${num("wFe","Iron (ppm, optional)",0.1,0)}
   </div>
   <div id="hardOut"></div>
  </div>

  <details class="card fold"><summary><h3>${t("2 · Hot or cold water: does it matter?")}</h3></summary>
   <div class="okbox">${t("<b>Hardly.</b> Between cool water and water left in the sun (20–35 °C), water gets less than 0.5% lighter. Your nozzles spray almost exactly the same amount, so you can skip this.")}${c("tanaka2001")}</div>
   <details><summary class="small"><b>${t("Show the numbers")}</b></summary>
   <p class="small">${t("Pure, air-free water is densest at about 4 °C. Values from the international reference equation.")}${c("tanaka2001")}</p>
   <label for="tSlider">${t("Water temperature")}: <span id="tVal">${S.tSlider}</span> °C</label>
   <input type="range" id="tSlider" min="0" max="40" value="${S.tSlider}" step="1">
   <div id="rhoOut"></div>
   <div id="rhoChart"></div>
   <details><summary class="small"><b>${t("Table")}</b></summary>
    <div class="tscroll" style="margin-top:8px"><table><thead><tr><th>${t("Temp")}</th><th>${t("Density (g/mL)")}</th><th>kg/m³</th></tr></thead><tbody>${tbl}</tbody></table></div></details>
   </details>
  </details>

  <div class="card">
   <h3>${t("3 · Heavy mixes spray less")}</h3>
   <p>${t("Nozzle charts are measured with plain water. A heavier liquid, such as a tank of liquid fertilizer, comes out of the same nozzle more slowly, so you spray less than the chart says.")}${c("teejet")}</p>
   <div class="tart">${densSVG()}</div>
   <h4>${t("Do you need to worry?")}</h4>
   <div class="ai3">
    <div class="okbox"><b>✓ ${t("No")}</b> · ${t("Pesticides and adjuvants mixed in water, a few percent of the tank. The difference is under 1%.")}</div>
    <div class="note"><b>⚠ ${t("Yes")}</b> · ${t("Liquid fertilizer used instead of water, or a lot of it in the tank. You can spray about 12% less than the chart.")}${c("teejet")}</div>
   </div>
   <h4>${t("Easiest check: the jug test")}</h4>
   <ol class="small">
    <li>${t("Fill the sprayer with clean water.")}</li>
    <li>${t("Pump to the pressure you normally spray at, then spray into a measuring jug for exactly 1 minute.")}</li>
    <li>${t("Compare with the nozzle chart. If it is a little off, adjust the pressure. If it is more than 10% off, change the nozzle.")}</li>
   </ol>
   <p class="small muted">${c("ncsu_backpack")}</p>
   <details><summary class="small"><b>${t("Or work it out from the label numbers (specific gravity)")}</b></summary>
   <p class="small">${t("Nozzle tables are for water. For a heavier liquid, flow is divided by the square root of its specific gravity (SG). Example: 28% UAN has SG ≈ 1.28 → factor 1.13.")}${c("teejet")}</p>
   <div class="row">
    <div class="wide"><label for="dCarrier">${t("Carrier")}</label><select id="dCarrier">
      ${opt("1.00",t("Water (SG 1.00)"))}${opt("1.28",t("UAN 28% (SG 1.28)"))}${opt("1.32",t("UAN 32% (SG about 1.32)"))}${opt("custom",t("Other…"))}</select></div>
    ${num("dCustom","Custom carrier SG",0.01,0.7,2)}${num("dPct","Product in mix (% v/v)",0.1,0,100)}
    ${num("dSG","Product SG (from SDS)",0.01,0.5,2.5)}${num("dFlow","Nozzle table flow (L/min, water)",0.01,0)}
   </div>
   <div id="densOut"></div>
   </details>
  </div>

  <div class="grid g2">
   <div class="card"><h3>pH</h3>
    <ul class="small">
     <li>${t("Most pesticides work best between pH 4 and 7. Check the label: some need a narrower range.")}${c("whitford_water")}</li>
     <li>${t("<b>Alkaline (&gt; 7):</b> some insecticides, especially organophosphates and carbamates, and some fungicides break down faster; use a buffer if the label allows.")}${c("whitford_water","mcmullan2000")}</li>
     <li>${t("<b>Acidic (&lt; 6):</b> sulfonylurea herbicides break down faster; organosilicones break down in acidic or strongly alkaline water.")}${c("whitford_water","knoche1994")}</li>
     <li>${t("<b>Copper fungicides:</b> acid water dissolves more copper and burns leaves. One copper label says not to spray water below pH 6.5.")}${c("mcgrath2022","cu_label")}</li>
     <li>${t("<b>DiPel (a Bt product):</b> keep the tank between pH 4.5 and 8, and spray within 24 hours of mixing.")}${c("dipel2010")}</li></ul>
    <h4>${t("Acidifier or buffer?")}</h4>
    <div id="phChart">${phChartSVG()}</div>
    <div class="phsteps small muted" aria-hidden="true"><span>${t("Your water")}</span><span>${t("Acidifier or buffer added")}</span><span>${t("Other products added")}</span></div>
    <div class="lg small"><span><i class="ln" style="border-color:var(--amber)"></i>${t("Acidifier")}</span><span><i class="ln" style="border-color:var(--accent)"></i>${t("Buffer")}</span><span><i class="ln dash" style="border-color:var(--bad)"></i>${t("Too much acidifier")}</span><span><i class="sq" style="background:var(--good-bg);border-color:var(--good)"></i>${t("Most stable")} · pH 4–7</span></div>
    <p class="small">${t("An acidifier only pushes the pH down, so it can drift back up as other products go in, and too much makes the water too acidic. A buffer holds the pH better, but it can still drift over time. Teaching sketch: real values depend on your water and products.")}${c("whitford_water","mcmullan2000")}</p>
    <button type="button" class="btn ghost playbtn" id="phReplay"><span aria-hidden="true">↺</span> ${t("Replay")}</button>
    <a class="more" href="#types" data-go="ph">${t("More: acidifier, buffer or water conditioner")} ›</a></div>
   <div class="card"><h3>${t("Dirty water (turbidity)")}</h3>
    <p class="small">${t("Suspended clay and organic matter bind glyphosate, paraquat and diquat and inactivate them. Use clean water; muddy pond or ditch water can cut control.")}${c("whitford_water","ndsu_water")}</p>
    <h3>${t("Water hardness classes")}</h3>
    <table class="small"><tr><th>${t("mg/L as CaCO₃")}</th><th>${t("Class")}</th></tr><tr><td>0–60</td><td>${t("Soft")}</td></tr><tr><td>61–120</td><td>${t("Moderately hard")}</td></tr><tr><td>121–180</td><td>${t("Hard")}</td></tr><tr><td>&gt; 180</td><td>${t("Very hard")}</td></tr></table>
    <p class="small muted">${t("USGS classification.")}${c("usgs")}</p></div>
  </div>
  </div>`;
}
function renderWater(){
  $$("#view-water input,#view-water select").forEach(el=>{ if(el.id in waterState) waterState[el.id]=el.value; });
  /* read a box: a number within its own min/max, or null (marked red). Never replace a bad entry with
     another number: a result from a value the grower did not mean is worse than no result. Empty counts
     as 0 only where the box is optional. */
  const rd=(id,opt)=>{ const el=$("#"+id), s=el.value.trim(), x=s===""?(opt?0:NaN):Number(s);
    const ok=Number.isFinite(x)&&x>=+el.min&&(el.max===""||x<=+el.max); el.setAttribute("aria-invalid",String(!ok)); return ok?x:null; };
  const bad=`<div class="warnbox">${t("Enter a valid number in each box marked in red.")}</div>`;
  const Ca=rd("wCa"),Mg=rd("wMg"),Na=rd("wNa"),K=rd("wK"),Fe=rd("wFe",true);
  if([Ca,Mg,Na,K,Fe].includes(null)) $("#hardOut").innerHTML=bad; else {
  const hard=2.497*Ca+4.118*Mg;
  const cls=hard<=60?["Soft","good"]:hard<=120?["Moderately hard","good"]:hard<=180?["Hard","warn"]:["Very hard","bad"];
  const lb=0.005*Na+0.002*K+0.009*Ca+0.014*Mg+0.042*Fe;
  const gL=lb*1.19826; // 1 lb/100 gal = 1.198 g/L
  const minLb=Math.max(lb,8.5); // NDSU minimum, 8.5 lb/100 gal ≈ 10.2 g/L
  $("#hardOut").innerHTML=`<div class="out"><div class="row">
    <div><span class="small">${t("Hardness")}</span><b class="big">${hard.toFixed(0)} ppm</b><span class="pill" style="background:var(--${cls[1]}-bg);color:var(--${cls[1]})">${t(cls[0])}</span></div>
    <div><span class="small">${t("AMS to neutralise cations")}</span><b class="big">${gL.toFixed(1)} g/L</b><span class="small">${t("of spray")}</span></div>
    <div><span class="small">${t("Usual label rate (at least 10 g/L)")}</span><b class="big">${(minLb*1.19826).toFixed(1)} g/L</b><span class="small">${t("of spray")}</span></div>
   </div></div>
   <p class="small muted">${t("Many glyphosate labels say about 10–20 g per litre. NDSU says about 5 g per litre overcomes most hard-water problems. (The NDSU equation is in US units; the app converts it to g/L.)")}${c("ndsu_water","unl_ams")} ${t("Dissolve AMS completely before adding the herbicide.")}</p>`; }
  const tc=+$("#tSlider").value; $("#tVal").textContent=tc;
  const r=rhoWater(tc);
  $("#rhoOut").innerHTML=`<div class="out"><b class="big">${(r/1000).toFixed(5)} g/mL</b><span class="small">${r.toFixed(2)} kg/m³ · ${t("{p}% lighter than at 4 °C",{p:Math.max(0,(1-r/rhoWater(4))*100).toFixed(2)})}</span></div>`;
  $("#rhoChart").innerHTML=rhoChart(tc);
  ["#hardOut","#rhoOut","#densOut"].forEach(id=>{ const el=$(id); delete el.dataset.ab; annotate(el); });
  const car=$("#dCarrier").value; $("#dCustom").disabled=car!=="custom";
  const sgC=car==="custom"?rd("dCustom"):parseFloat(car); if(car!=="custom") $("#dCustom").removeAttribute("aria-invalid");
  const pP=rd("dPct"), sgP=rd("dSG"), flow=rd("dFlow");
  if([sgC,pP,sgP,flow].includes(null)){ $("#densOut").innerHTML=bad; return; }
  const pct=pP/100;
  const sg=sgC*(1-pct)+sgP*pct; const f=Math.sqrt(sg);
  $("#densOut").innerHTML=`<div class="out"><div class="row">
   <div><span class="small">${t("Mix specific gravity")}</span><b class="big">${sg.toFixed(3)}</b><span class="small">${t("{d} kg/L at 25 °C",{d:(sg*rhoWater(25)/1000).toFixed(3)})}</span></div>
   <div><span class="small">${t("Conversion factor (√SG)")}</span><b class="big">${f.toFixed(3)}</b></div>
   <div><span class="small">${t("Actual nozzle flow")}</span><b class="big">${(flow/f).toFixed(3)} L/min</b><span class="small">${f>=1?t("{p}% less than the water table",{p:((1-1/f)*100).toFixed(1)}):t("{p}% more than the water table",{p:((1/f-1)*100).toFixed(1)})}</span></div>
   </div></div>
   <p class="small muted">${t("To get the target rate, pick the nozzle by its <i>water</i> rate = target × {f}. Mix SG is a volume-weighted estimate; real mixtures can differ slightly.",{f:f.toFixed(3)})}</p>`;
}
/* Water tab: one nozzle, one minute: plain water fills the jug to the chart value, a heavy mix (28% liquid
   fertilizer, SG 1.28) to about 0.88 of it */
function densSVG(){
  let s=`<svg class="art" viewBox="0 0 400 176" role="img" aria-label="${t("The same nozzle sprays for 1 minute: plain water fills the jug to 1.00 L, a heavy mix only to about 0.88 L")}">`+hdr(t("Plain water"),t("Heavy mix"));
  const side=(cx,lvl,col,soft,n,lab)=>{
    let g=`<rect x="${cx-9}" y="28" width="18" height="14" rx="3" fill="var(--ink)"/><path d="M${cx-5} 42h10l-5 7z" fill="var(--ink)"/>`;
    for(let k=0;k<n;k++){ const dx=(k-(n-1)/2)*10; g+=`<path d="M${cx} 50L${cx+dx*2} 84" stroke="var(${col})" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 5" class="an-dash" opacity=".8"/>`; }
    const top=150-lvl*62;
    g+=`<rect x="${cx-34}" y="${top.toFixed(1)}" width="68" height="${(150-top).toFixed(1)}" fill="var(${soft})" class="an-grow"/>`;
    g+=`<path d="M${cx-36} 84v62a6 6 0 0 0 6 6h60a6 6 0 0 0 6-6v-62" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M${cx+36} 96h10v30h-10" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
    g+=`<path d="M${cx-36} 88h8" stroke="var(--muted)" stroke-width="1.5"/><text x="${cx-41}" y="92" text-anchor="end" font-size="11" font-weight="700" fill="var(--muted)">1 L</text>`;
    return g+`<text x="${cx}" y="170" text-anchor="middle" font-size="15" font-weight="800" fill="var(${col==="--amber"?"--amber-ink":"--ink"})">${lab}</text>`; };
  s+=side(100,1,"--drop","--drop-soft",3,"1.00 L")+side(300,.88,"--amber","--amber-soft",2,"≈ 0.88 L");
  s+=`<circle cx="200" cy="96" r="16" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M200 96v-10M200 96l7 4" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/><path d="M196 77h8" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><text x="200" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${t("1 minute")}</text>`;
  return s+"</svg>";
}
/* Water tab, pH card: how the pH moves with an acidifier and with a buffer (teaching sketch, not measured data) */
function phChartSVG(){
  const Y=p=>20+(9-p)*21.7, X=[67,200,333];
  let s=`<svg class="art" viewBox="0 0 400 165" role="img" aria-label="${t("Chart: water at pH 8.5. An acidifier drops it to about 5, then it drifts back to about 7 as other products go in. A buffer brings it to about 6 and holds it there. Too much acidifier leaves it near 3.5.")}">`;
  s+=`<rect x="0" y="${Y(7)}" width="400" height="${Y(4)-Y(7)}" fill="var(--good-bg)"/>`;
  for(let p=3;p<=9;p++) s+=`<line x1="22" y1="${Y(p)}" x2="400" y2="${Y(p)}" stroke="var(--line)" stroke-width="1"/><text x="4" y="${Y(p)+4}" font-size="12" fill="var(--muted)">${p}</text>`;
  for(const x of X) s+=`<line x1="${x}" y1="${Y(9)}" x2="${x}" y2="${Y(3)}" stroke="var(--line)" stroke-dasharray="3 4"/>`;
  const line=(v,col,dl,dash)=>{ const d="M"+v.map((p,i)=>`${X[i]} ${Y(p).toFixed(1)}`).join("L");
    return `<path d="${d}" pathLength="1" fill="none" stroke="var(${col})" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" ${dash?`stroke-dasharray="0.03 0.03" class="an-show"`:`stroke-dasharray="1" class="an-draw"`} style="animation-delay:${dl}s"/>`
      +v.map((p,i)=>i?`<circle cx="${X[i]}" cy="${Y(p).toFixed(1)}" r="5" fill="var(${col})" class="an-pop" style="animation-delay:${(dl+.6*i).toFixed(1)}s"/>`:"").join(""); };
  s+=line([8.5,3.4,3.7],"--bad",1.6,true)+line([8.5,5.2,7.0],"--amber",0)+line([8.5,6.0,6.2],"--accent",.8);
  s+=`<circle cx="${X[0]}" cy="${Y(8.5)}" r="6" fill="var(--ink)"/>`;
  return s+"</svg>";
}
function rhoChart(tSel){
  const W=360,H=190,pl=46,pb=28,pt=24,pr=24;
  const x=tc=>pl+tc/40*(W-pl-pr), y=r=>pt+(1000-r)/(1000-992)*(H-pt-pb);
  let d=""; for(let tc=0;tc<=40;tc+=0.5) d+=(tc?"L":"M")+x(tc).toFixed(1)+" "+y(rhoWater(tc)).toFixed(1);
  let g=""; [992,994,996,998,1000].forEach(r=>g+=`<line x1="${pl}" x2="${W-pr}" y1="${y(r)}" y2="${y(r)}" stroke="var(--line)"/><text x="${pl-6}" y="${y(r)+4}" font-size="12" text-anchor="end" fill="var(--muted)">${r}</text>`);
  [0,10,20,30,40].forEach(tc=>g+=`<text x="${x(tc)}" y="${H-8}" font-size="12" text-anchor="middle" fill="var(--muted)">${tc} °C</text>`);
  const rs=rhoWater(tSel);
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:520px" role="img" aria-label="${t("Water density versus temperature")}">${g}
   <text x="12" y="${H/2}" font-size="12" fill="var(--muted)" transform="rotate(-90 12 ${H/2})" text-anchor="middle">kg/m³</text>
   <path d="${d}" fill="none" stroke="var(--drop)" stroke-width="2.5"/>
   <circle cx="${x(tSel)}" cy="${y(rs)}" r="6" fill="var(--amber)" stroke="var(--surface)" stroke-width="2"/>
   <circle cx="${x(4)}" cy="${y(rhoWater(4))}" r="3" fill="var(--drop)"/><text x="${x(4)+6}" y="${y(rhoWater(4))-8}" font-size="12" fill="var(--muted)">${t("max at ~4 °C")}</text></svg>`;
}

