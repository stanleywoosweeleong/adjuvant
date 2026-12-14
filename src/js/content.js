/* ============================== COMPARISON ============================== */
// Qualitative scores 1–5 are an editorial synthesis of the cited reviews, not measured data.
const COMPARE = [
 {k:"NIS",st:"30–35",rate:"0.25–0.5% v/v",wet:3,pen:2,rain:2,safe:5,best:"Insecticides and fungicides where the label asks for it; glyphosate products without surfactant",refs:["pnw_adj","ndsu_water"]},
 {k:"OSS",st:"20–23",rate:"0.025–0.1% v/v",wet:5,pen:3,rain:4,safe:3,best:"Pests under the leaves or in a dense canopy; rain soon. Lowest label rate",refs:["knoche1994","field1988","reddy1992","cowles2000"]},
 {k:"DEP",n:"Sticker",st:"—",rate:"Per label",wet:2,pen:1,rain:4,safe:5,best:"Copper, mancozeb and other protectant fungicides that stay on the leaf",refs:["deputter2016","psu_rain","pnw_adj"]},
 {k:"COC",st:"~30–35",rate:"1% v/v",wet:3,pen:4,rain:3,safe:3,best:"Mainly herbicides: grass herbicides (ACCase), PPO, HPPD",refs:["penner2000","ndsu_water"]},
 {k:"MSO",st:"~30–35",rate:"0.5–1% v/v",wet:3,pen:5,rain:3,safe:2,best:"Mainly herbicides: same as COC, on stressed or large weeds",refs:["penner2000","ndsu_water","young"]},
 {k:"AMS",st:"~72",rate:"1–2% w/v",wet:1,pen:3,rain:1,safe:4,best:"Glufosinate-ammonium (GA), glyphosate, hard water",refs:["ndsu_water","thelen1995","nalewaja1993"]},
 {k:"DRA",st:"—",rate:"Per label",wet:1,pen:1,rain:1,safe:5,best:"Near sensitive crops, homes or water; required on some labels.",refs:["hilz2013"]},
];

/* ============================== WHAT'S NEW ============================== */
const NEWS = [
 {when:"Since 2020",title:"Malaysia: paraquat banned",
  body:"Malaysia stopped paraquat imports from January 2019, and selling it became illegal from January 2020; farmers were then given a year to use up the stock they had. Growers who moved to glufosinate or glyphosate depend more on water quality and adjuvants such as AMS, which help these weak-acid herbicides.",
  refs:["star_paraquat","sun_paraquat","malaymail2019","thelen1995"],tag:"Regional"},
 {when:"Growing",title:"Adjuvants for drone (UAV) spraying",
  body:"Drones spray very low carrier volumes with fine droplets from a moving rotor downwash, so evaporation and drift matter more; deposition and pest control change with spray volume. Field trials of tank-mix adjuvants for drone spraying are growing, but results vary by product and crop.",
  refs:["wang2019","chen2022","wangl2024","hu2024"],tag:"Application"},
 {when:"Ongoing",title:"Built-in ('in-can') adjuvants",
  body:"Many products already carry an adjuvant inside the formulation, so less may be needed in the tank. Read the label: some still call for an added NIS, oil or AMS; others forbid adding any.",
  refs:["green2007","ppp107"],tag:"Formulation"},
 {when:"Ongoing",title:"Certified adjuvant quality",
  body:"Because 'NIS' or 'COC' on a label says little about content, the voluntary CPDA certification program checks adjuvants against 17 standards for their claims, ingredients and labeling; Purdue's adjuvant compendium marks certified products. Some labels require specific approved adjuvants, such as the US dicamba labels.",
  refs:["cpda","croplife_cpda","young","hazen2000","sdsu_dicamba"],tag:"Quality"},
 {when:"Growing",title:"Bio-based & green surfactants",
  body:"Seed-oil esters and microbial biosurfactants (for example rhamnolipids) are being studied as biodegradable alternatives to petroleum-based surfactants in pesticide sprays.",
  refs:["karam2022","sachdev2013","ppp107"],tag:"Chemistry"},
 {when:"Research",title:"Nano-formulations and nano-adjuvants",
  body:"Nano-emulsions and nanocarriers promise better coverage and slower release. A critical review of 78 published papers found median efficacy gains of about 20–30% over conventional products, but with large variation and many studies lacking proper comparisons — treat claims with care.",
  refs:["kah2018"],tag:"Research"},
 {when:"2026",title:"ASTM E1519-26: updated adjuvant terminology",
  body:"The standard that defines adjuvant terms (activator, utility, surfactant, drift control agent, etc.) has been revised often: in 2024, 2025 and again in 2026. E1519-26 is now the active edition.",
  refs:["astm"],tag:"Standard"},
 {when:"Ongoing",title:"USA: Drift Reduction Technology (DRT) ratings",
  body:"EPA's DRT program was set up to rate drift-reducing nozzles, spray shields and adjuvants with one to four stars. EPA encourages labels to name DRT-rated technologies and may place fewer restrictions on products used with them. Droplet classes follow ASABE S572.3.",
  refs:["epa_drt","asabe572","hilz2013"],tag:"Drift"},
 {when:"Feb 2026",title:"USA: dicamba over-the-top returns for 2026–27, with double the VRA",
  body:"EPA re-registered three dicamba products for over-the-top use on tolerant soybean and cotton for the 2026 and 2027 seasons. Every application needs about 1.2 L per acre of an approved volatility reduction agent (twice the earlier amount) plus an approved drift reduction agent; the maximum dicamba dose is about 0.45 kg per acre per year. Groups that sued over earlier registrations have challenged it again. (Amounts converted from the US labels.)",
  refs:["sdsu_dicamba","agripulse_dicamba","nalc_dicamba"],tag:"Regulation"},
];

/* ============================== ABBREVIATIONS ==============================
   Every abbreviation the app uses, with its full name in each language. In the
   rendered pages the first use in each card is spelled out ("硫酸铵（AMS）") and
   every use can be tapped for its meaning. Order: [en, zh-Hans, zh-Hant, ms]. */
const ABBR = {
 "AMS":["ammonium sulfate","硫酸铵","硫酸銨","ammonium sulfat"],
 "NIS":["non-ionic surfactant","非离子表面活性剂","非離子型界面活性劑","surfaktan bukan ionik"],
 "COC":["crop oil concentrate","作物油浓缩剂","作物油濃縮劑","pekat minyak tanaman"],
 "MSO":["methylated seed oil","甲酯化植物油","甲酯化植物油","minyak biji bermetil"],
 "HSOC":["high-surfactant oil concentrate","高表面活性剂油浓缩剂","高界面活性劑油濃縮劑","pekat minyak tinggi surfaktan"],
 "ULV":["ultra-low volume","超低容量","超低容量","isi padu ultra rendah"],
 "CAAM":["Civil Aviation Authority of Malaysia","马来西亚民航局","馬來西亞民航局","Pihak Berkuasa Penerbangan Awam Malaysia"],
 "OSS":["organosilicone surfactant","有机硅表面活性剂","有機矽界面活性劑","surfaktan organosilikon"],
 "UAN":["urea ammonium nitrate (liquid nitrogen fertilizer)","尿素硝酸铵溶液（液态氮肥）","尿素硝酸銨溶液（液態氮肥）","urea ammonium nitrat (baja nitrogen cecair)"],
 "VRA":["volatility reduction agent","挥发抑制剂","揮發抑制劑","agen pengurangan kemeruapan"],
 "DRA":["drift reduction agent","防飘移剂","減少飄散劑","agen pengurangan hanyutan"],
 "DRT":["Drift Reduction Technology","减飘移技术","減少飄散技術","Teknologi Pengurangan Hanyutan"],
 "SG":["specific gravity (density compared with water)","比重（与水相比的密度）","比重（與水相比的密度）","graviti tentu (ketumpatan berbanding air)"],
 "SU":["sulfonylurea herbicides","磺酰脲类除草剂","磺醯尿類除草劑","racun rumpai sulfonilurea"],
 "ALS":["acetolactate synthase inhibitor","乙酰乳酸合成酶抑制剂","乙醯乳酸合成酶抑制劑","perencat asetolaktat sintase"],
 "ACCase":["acetyl-CoA carboxylase inhibitor (grass killer)","乙酰辅酶A羧化酶抑制剂（杀禾本科杂草）","乙醯輔酶A羧化酶抑制劑（殺禾本科雜草）","perencat asetil-KoA karboksilase (pembunuh rumput)"],
 "HPPD":["4-hydroxyphenylpyruvate dioxygenase inhibitor (bleaching herbicide)","对羟基苯丙酮酸双加氧酶抑制剂（白化型除草剂）","對羥基苯丙酮酸雙加氧酶抑制劑（白化型除草劑）","perencat HPPD (racun rumpai pemutih)"],
 "PPO":["protoporphyrinogen oxidase inhibitor (contact herbicide)","原卟啉原氧化酶抑制剂（触杀型除草剂）","原紫質原氧化酶抑制劑（接觸型除草劑）","perencat protoporfirinogen oksidase (racun rumpai sentuh)"],
 "UAV":["unmanned aerial vehicle (drone)","无人机","無人機","pesawat tanpa pemandu (dron)"],
 "PPE":["personal protective equipment","个人防护装备","個人防護裝備","kelengkapan pelindung diri"],
 "SDS":["safety data sheet","安全技术说明书","安全資料表","helaian data keselamatan"],
 "EPA":["US Environmental Protection Agency","美国环境保护署","美國環境保護署","Agensi Perlindungan Alam Sekitar AS"],
 "EU":["European Union","欧盟","歐盟","Kesatuan Eropah"],
 "ASTM":["ASTM International (standards body)","美国材料与试验协会（标准组织）","美國材料試驗協會（標準組織）","ASTM International (badan piawaian)"],
 "ASABE":["American Society of Agricultural and Biological Engineers","美国农业与生物工程师学会","美國農業與生物工程師學會","Persatuan Jurutera Pertanian dan Biologi Amerika"],
 "CPDA":["Council of Producers & Distributors of Agrotechnology (US)","美国农业技术生产商与经销商协会","美國農業技術生產商與經銷商協會","Majlis Pengeluar & Pengedar Agroteknologi (AS)"],
 "NDSU":["North Dakota State University","北达科他州立大学","北達科他州立大學","Universiti Negeri North Dakota"],
 "USGS":["US Geological Survey","美国地质调查局","美國地質調查所","Kajian Geologi AS"],
 "OD":["oil dispersion (active ingredient carried in oil)","可分散油悬浮剂（有效成分分散在油里）","可分散油懸浮劑（有效成分分散在油裡）","serakan minyak (bahan aktif dibawa dalam minyak)"],
 "EW":["emulsion in water","水乳剂","水基乳劑","emulsi dalam air"],
 "SE":["suspo-emulsion","悬乳剂","懸乳劑","suspo-emulsi"],
 "CS":["capsule suspension","微囊悬浮剂","微膠囊懸浮劑","ampaian kapsul"],
 "SC":["suspension concentrate","悬浮剂","水懸劑","pekat ampaian"],
 "EC":["emulsifiable concentrate","乳油","乳劑","pekat boleh emulsi"],
 "SL":["soluble liquid","水剂","溶液","cecair larut"],
 "WP":["wettable powder","可湿性粉剂","可濕性粉劑","serbuk boleh basah"],
 "WG":["water-dispersible granules","水分散粒剂","水分散性粒劑","granul boleh serak air"],
 "DF":["dry flowable","干悬浮剂","乾懸劑","bahan alir kering"],
 "APG":["alkyl polyglucoside (sugar-based surfactant)","烷基糖苷（糖基表面活性剂）","烷基多醣苷（醣基界面活性劑）","alkil poliglukosida (surfaktan berasaskan gula)"],
 "POEA":["polyethoxylated tallow amine","聚氧乙烯牛脂胺","聚氧乙烯牛脂胺","amina lemak haiwan polietoksilat"],
 "EDTA":["ethylenediaminetetraacetic acid (chelating agent)","乙二胺四乙酸（螯合剂）","乙二胺四乙酸（螯合劑）","asid etilenadiamina tetraasetik (agen pengkelat)"],
 "Bt":["Bacillus thuringiensis (biological insecticide)","苏云金芽孢杆菌（生物杀虫剂）","蘇力菌（生物殺蟲劑）","Bacillus thuringiensis (racun serangga biologi)"],
 "UV":["ultraviolet (sunlight)","紫外线","紫外線","ultraungu (cahaya matahari)"],
 "v/v":["volume per volume: 1% v/v = 10 mL per litre","体积比：1% v/v = 每升 10 mL","體積比：1% v/v = 每公升 10 mL","isi padu per isi padu: 1% v/v = 10 mL seliter"],
 "w/v":["weight per volume: 1% w/v = 10 g per litre","质量体积比：1% w/v = 每升 10 g","重量體積比：1% w/v = 每公升 10 g","berat per isi padu: 1% w/v = 10 g seliter"],
 "ppm":["parts per million (= mg per litre)","百万分之一（= 每升毫克数）","百萬分之一（= 每公升毫克數）","bahagian per sejuta (= mg seliter)"],
 "mN/m":["millinewtons per metre (unit of surface tension)","毫牛/米（表面张力单位）","毫牛頓/公尺（表面張力單位）","milinewton per meter (unit tegangan permukaan)"],
 "CaCO₃":["calcium carbonate (how hardness is reported)","碳酸钙（硬度的表示方式）","碳酸鈣（硬度的表示方式）","kalsium karbonat (cara kekerasan dilaporkan)"],
};
const LANGIDX = {"en":0,"zh-Hans":1,"zh-Hant":2,"ms":3};
const abName = k => ABBR[k][LANGIDX[LANG]];
const AB_RE = new RegExp("(?<![A-Za-z0-9/])(" + Object.keys(ABBR).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\\/]/g,"\\$&")).join("|") + ")(?![A-Za-z0-9])","g");
const AB_TAP_ONLY = new Set(["v/v","w/v"]);  // long formulas: explained on tap, not inline
const AB_SKIP = "svg,select,option,.selshow,button,input,textarea,sup,a,abbr,script,style,.ic,ol.refs,.noab,h1,#langpick,#langmenu,summary";
const AB_BLOCK = ".kpi,.rec,.ev,details.type,.it,.warnbox,.note,.okbox,.card,section.view";
/* Spell out the first use of each abbreviation in every block, in words, e.g. 硫酸铵（AMS）. No underlines or tips:
   the full list is in the Abbreviations card on the Overview. Headings, labels and big numbers are never spelled out. */
const AB_PLAIN = "h2,h3,h4,label,.big,th,.kpi>b,.dots,.rt";
let AB_BUILDING=false;   // during build() the whole page is annotated once, top to bottom, after the views render
function annotate(root){
  if(!root||AB_BUILDING) return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
    const p=n.parentElement; if(!p||p.closest(AB_SKIP)) return NodeFilter.FILTER_REJECT;
    AB_RE.lastIndex=0; return AB_RE.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT; }});
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  const zh=LANG.startsWith("zh");
  for(const n of nodes){
    const block=n.parentElement.closest(AB_BLOCK)||root;
    const seen=new Set((block.dataset.ab||"").split(",").filter(Boolean));
    const plain=!!n.parentElement.closest(AB_PLAIN);
    const txt=n.nodeValue, frag=document.createDocumentFragment(); let last=0;
    AB_RE.lastIndex=0; let m;
    while((m=AB_RE.exec(txt))){
      const k=m[1], i=m.index;
      frag.append(txt.slice(last,i));
      const full=abName(k);
      const before=txt.slice(Math.max(0,i-1),i), inParens=/[(（]/.test(before);
      const named=block.textContent.toLowerCase().includes(full.split(" (")[0].split("（")[0].toLowerCase());
      const ab=document.createTextNode(k);   // plain text: no underline, no tip (the owner found them link-like and distracting)
      const compact=plain||AB_TAP_ONLY.has(k)||n.parentElement.closest(".big,th,.kpi>b,.dots");  // numbers and headers: tap only, never spelled out
      if(!compact && !seen.has(k) && !inParens && !named){
        const x=document.createElement("span"); x.className="abx"; x.textContent=full.split(" (")[0].split("（")[0];
        if(!zh && /[.!?]\s+$/.test(txt.slice(0,i))) x.textContent=x.textContent[0].toUpperCase()+x.textContent.slice(1);   // sentence start
        if(zh){ // the full-width brackets already separate it from Chinese text: drop the spaces around it
          const lastNode=frag.lastChild;
          if(lastNode&&lastNode.nodeType===3&&/[\u3000-\u9fff\uff00-\uffef] $/.test(lastNode.nodeValue)) lastNode.nodeValue=lastNode.nodeValue.slice(0,-1);
        }
        frag.append(x, zh?"（":" (", ab, zh?"）":")");
        if(zh && /^ [\u3000-\u9fff\uff00-\uffef]/.test(txt.slice(i+k.length))){ seen.add(k); last=i+k.length+1; continue; }
      } else frag.append(ab);
      if(!compact) seen.add(k); last=i+k.length;
    }
    frag.append(txt.slice(last));
    n.replaceWith(frag);
    block.dataset.ab=[...seen].join(",");
  }
}
function abbrCard(){
  const keys=Object.keys(ABBR);
  return `<details class="card noab fold" id="abbr-list"><summary><h3>${t("Abbreviations")} (${keys.length})</h3></summary>
   <p class="small muted">${t("Every abbreviation used in this app. Elsewhere, the first use in each card is spelled out in full.")}</p>
   <div class="tscroll"><table><thead><tr><th>${t("Abbreviation")}</th><th>${t("Meaning")}</th>${LANG!=="en"?`<th>English</th>`:""}</tr></thead>
   <tbody>${keys.map(k=>`<tr><td><b>${k}</b></td><td>${abName(k)}</td>${LANG!=="en"?`<td lang="en">${ABBR[k][0]}</td>`:""}</tr>`).join("")}</tbody></table></div>
  </details>`;
}

