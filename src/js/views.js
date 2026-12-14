/* ============================== VIEWS ============================== */
const VIEWS = [
 {id:"overview",label:"Overview"},
 {id:"types",label:"Types"},
 {id:"compare",label:"Compare"},
 {id:"choose",label:"Choose"},
 {id:"water",label:"Water & density"},
 {id:"mix",label:"Mixing"},
 {id:"new",label:"What's new"},
 {id:"sources",label:"Sources"},
];

const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const dots = n=>'●'.repeat(n)+'○'.repeat(5-n);
const clsName = cls => cls==="act" ? t("Activator") : t("Utility");

function viewOverview(){
  return `
  <h2>${t("What is an adjuvant?")}</h2>
  <p class="lede">${t("An adjuvant is anything added to a pesticide spray — in the formulation or in the tank — to make it work better or to make it easier to apply. Adjuvants are not pesticides themselves and are usually not registered as pesticides.")}${c("hazen2000","penner2000","astm","psu_spray","my_act149")}</p>
  <div class="kpis">
    <div class="kpi"><b>72 → 20</b><span>${t("mN/m: surface tension of water vs. with an organosilicone")}${c("knoche1994")}</span></div>
    <div class="kpi"><b>${t("2 classes")}</b><span>${t("activators and utility (special-purpose) adjuvants")}${c("hazen2000")}</span></div>
    <div class="kpi"><b>1–2%</b><span>${t("usual AMS rate with glyphosate (10–20 g per litre)")}${c("ndsu_water","unl_ams")}</span></div>
    <div class="kpi"><b>0.1%</b><span>${t("pure organosilicone above this often damages leaves")}${c("pnw_adj")}</span></div>
  </div>
  ${journeyCard()}
  <div class="card">
    <h3>${t("The family tree")}</h3>
    <p class="small muted">${t("Tap a box to open that type.")}</p>
    ${treeSVG()}${treeList()}
  </div>
  <div class="grid g2">
    <div class="card"><h3><span class="pill act">${t("Activators")}</span></h3>
      <p>${t("Increase the biological activity of the pesticide: better wetting, spreading, penetration of the cuticle, and uptake. Surfactants, oils (COC, MSO, HSOC) and nitrogen fertilizers (AMS, UAN).")}${c("penner2000")}</p></div>
    <div class="card"><h3><span class="pill util">${t("Utility / special-purpose")}</span></h3>
      <p>${t("Change the physical properties of the spray mix or fix problems in it: water conditioners, buffers, drift control, deposition aids, defoamers, compatibility agents, humectants, markers.")}${c("mcmullan2000","young")}</p></div>
  </div>
  <details class="card fold"><summary><h3>${t("Adjuvant or inert ingredient?")}</h3></summary>
    <p>${t("A pesticide product is its active ingredient plus other ingredients. The label calls these “other ingredients” or “inert ingredients”: any substance other than the active ingredient that is intentionally included in the product, such as emulsifiers, solvents, carriers, aerosol propellants, fragrances and dyes.")}${c("epa_inert")}</p>
    <div class="ai3">
      <div class="okbox"><b>${t("Built-in (in-can) adjuvant")}</b> · ${t("is an adjuvant")}<br>${t("A surfactant, oil or wetter put into the product to make the spray work better, such as the surfactant in many glyphosate products.")}${c("hazen2000","green2007")}</div>
      <div class="okbox"><b>${t("Tank-mix adjuvant")}</b> · ${t("is an adjuvant")}<br>${t("Bought separately and added to the spray tank: AMS, NIS, MSO, buffers, drift agents and so on.")}${c("hazen2000","astm")}</div>
      <div class="note"><b>${t("Other formulants")}</b> · ${t("not adjuvants")}<br>${t("Solvents, carriers, fillers, dyes, fragrances and propellants are there mainly to make the product a stable liquid or powder that is easy to mix.")}${c("epa_inert","hazen2000")}</div>
    </div>
    <p class="small">${t("Read the “other ingredients” and directions before adding a tank-mix adjuvant. If the product already contains a surfactant and the label does not call for more, an extra one wastes money and can raise the risk of crop injury.")}${c("isu_adj","penner2000","psu_spray")}</p>
  </details>
  <div class="card">
    <h3>${t("Why droplets need help — try it")}</h3>
    <p class="small muted">${t("Slide right to add a stronger surfactant. Surface tension falls from 72 mN/m (plain water) to about 20 mN/m (organosilicone), and the drop goes from beading up on the waxy leaf to spreading flat. (Teaching sketch: contact angles are illustrative.)")}</p>
    <input type="range" id="stSlider" min="0" max="52" value="0" aria-label="${t("Surface tension")}">
    <div class="st-ends small muted"><span>${t("Plain water")} · 72</span><span>${t("Organosilicone")} · 20</span></div>
    <button type="button" class="btn playbtn" id="stPlay"></button>
    <div id="dropViz"></div>
    <p class="small muted">${t("Top: the drop as you see it on a leaf. Bottom: the same drop from the side. The dashed outline is plain water, for comparison; the bar shows how wide the drop wets the leaf.")}</p>
    <p class="small muted">${t("Each pin is a surfactant molecule: the round head stays in the water, the tail sticks out into the air. The more there are at the surface, the flatter the drop.")}</p>
  </div>
  <h3 class="myths-h" id="myths">${t("Common myths")}</h3>
${mythOss()}
${mythSoap()}
${mythLec()}
${mythUlv()}
  <details class="card fold"><summary><h3>${t("Key terms")}</h3></summary>
    <dl class="small terms">
      <dt>${t("Surfactant")}</dt><dd>${t("\"Surface-active agent\": lowers surface tension between water and leaf, oil or air.")}${c("hazen2000")}</dd>
      <dt>${t("Spreader / wetter")}</dt><dd>${t("Makes droplets cover more leaf area.")}</dd>
      <dt>${t("Penetrant")}</dt><dd>${t("Helps the active move through the waxy cuticle (oils, some surfactants).")}${c("stock1993","pnw_adj","psu_spray")}</dd>
      <dt>${t("Sticker")}</dt><dd>${t("Helps residues stay on the leaf and resist rain.")}</dd>
      <dt>${t("Humectant")}</dt><dd>${t("Slows drying of droplets.")}</dd>
      <dt>${t("Antagonism")}</dt><dd>${t("When something in the tank (e.g. Ca²⁺ in hard water) lowers pesticide activity.")}${c("thelen1995")}</dd>
      <dt>${t("Carrier")}</dt><dd>${t("The liquid the pesticide is diluted in — usually water, sometimes liquid fertilizer.")}</dd>
    </dl>
  </details>
  ${abbrCard()}
  <div class="note"><b>${t("The label is the law.")}</b> ${t("Always use the adjuvant type and rate the pesticide label names. This app summarises general research and extension guidance.")}${c("curran1999","whitford_adj")}</div>`;
}

/* Types tab */
function viewTypes(){
  return `
  <h2>${t("Types of adjuvant")}</h2>
  <p class="lede">${t("{n} kinds of adjuvant, what each does, typical rates and cautions. Rates are typical ranges from extension and review literature; the pesticide label decides.",{n:TYPES.length})}${c("young","curran1999")}</p>
  <div class="tbar"><input type="text" class="search" id="typeSearch" placeholder="${t("Search (e.g. glyphosate, drift, rain, pH)…")}" aria-label="${t("Search types")}">
  <div class="chips" id="typeFilter">
    <button class="chip" aria-pressed="true" data-f="all">${t("All")}</button>
    <button class="chip" aria-pressed="false" data-f="act">${t("Activators")}</button>
    <button class="chip" aria-pressed="false" data-f="util">${t("Utility")}</button>
  </div></div>
  <div id="typeList">${["act","util"].map(k=>{ const L=TYPES.filter(x=>x.cls===k);
    return `<div class="tgroup" data-cls="${k}"><h3><span class="pill ${k}">${k==="act"?t("Activators"):t("Utility / special-purpose")}</span><span class="n">${L.length}</span></h3>${L.map(typeCard).join("")}</div>`; }).join("")}</div>`;
}
/* "Organosilicone surfactant (super-spreader)" → main name + a smaller bracket part, which phones hide while the tile is closed */
function tileName(n){ const m=n.match(/^(.*?)\s*([（(].*[)）])$/); return m?`${m[1]}${LANG.startsWith("zh")?"":" "}<span class="sub">${m[2]}</span>`:n; }
function typeCard(x){
  const col = x.cls==="act"?"accent":"amber";
  return `<details class="type" id="type-${x.id}" data-cls="${x.cls}">
   <summary><span class="ic" style="background:var(--${col}-soft);color:var(--${col==="amber"?"amber-ink":col})">${x.ic}</span>
     <span class="tn"><b>${tileName(t(x.name))}</b><span class="rt">${t(x.short)}</span></span></summary>
   <div class="body">${TYPE_ART[x.id]?`<div class="tart">${fitCaps(TYPE_ART[x.id]())}</div>`:""}<dl>
     <dt>${t("What it is")}</dt><dd>${t(x.what)}</dd>
     <dt>${t("How it works")}</dt><dd>${t(x.how)}</dd>
     <dt>${t("Typical rate")}</dt><dd>${t(x.rate)}</dd>
     <dt>${t("Used with")}</dt><dd>${t(x.use)}</dd>
     <dt>${t("Cautions")}</dt><dd>${t(x.caution)}</dd>
     <dt>${t("Sources")}</dt><dd>${c(...x.refs)}</dd>
   </dl>${deepBoxes(x.more)}</div></details>`;
}
