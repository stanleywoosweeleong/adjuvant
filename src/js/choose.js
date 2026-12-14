/* ---------- Choose (rule-based helper) ---------- */
/* What are you spraying? Insecticides and fungicides first: that is where Malaysian farmers spend on adjuvants.
   Questions marked "crop" or "pest" show only for those products, "herb" only for herbicides. */
const HERB=["glu","gly","acc","als","ppo","hppd","aux"], INSECT=["ins_c","ins_s","mite","oil","bio"], FUNGI=["cu","fp","fs","phos"];
const prodKind=p=>HERB.includes(p)?"herb":INSECT.includes(p)||FUNGI.includes(p)?"pest":"nutr";
/* Water pH classes. A copper label warns below 6.5, and most pesticides are stable to about 7 (PPP-86):
   the question and the Choose picture both read these numbers. "Not tested" is its own answer, never
   lumped in with a measured value. */
const PH_ACID=6.5, PH_ALK=7;
const QUESTIONS = [
 ["qProd","What are you spraying?",[
   {g:"Insecticides and miticides",o:[["ins_c","Contact insecticide (pyrethroid, organophosphate, carbamate)"],["ins_s","Systemic or translaminar insecticide (abamectin, emamectin, imidacloprid…)"],["mite","Miticide (for mites)"],["oil","White oil / spray oil"],["bio","Biological (Bt, Beauveria, virus)"]]},
   {g:"Fungicides",o:[["cu","Copper fungicide"],["fp","Other protectant fungicide (mancozeb, chlorothalonil)"],["fs","Systemic fungicide (azoxystrobin, hexaconazole…)"],["phos","Phosphonate or fosetyl-aluminium (for Phytophthora)"]]},
   {g:"Nutrition",o:[["ff","Foliar fertilizer (NPK, boron, calcium, zinc…)"],["bs","Biostimulant (seaweed, amino acids, humic or fulvic acid)"]]},
   {g:"Herbicides",o:[["glu","Glufosinate-ammonium (GA)"],["gly","Glyphosate"],["acc","Grass herbicide (ACCase: clethodim, quizalofop…)"],["als","ALS herbicide (sulfonylurea, imidazolinone)"],["ppo","Contact PPO herbicide (fomesafen, lactofen…)"],["hppd","HPPD herbicide (mesotrione, tembotrione…)"],["aux","Hormone-type herbicide (2,4-D, triclopyr)"]]}]],
 ["qCrop","Crop",[["durian","Durian"],["palm","Oil palm"],["chilli","Chilli and vegetables"],["paddy","Paddy (rice)"],["other","Other crop"]],"crop"],
 ["qStage","Crop stage",[["mature","Mature, hardened leaves"],["flush","Young flush or new leaves"],["flower","Flowering"],["fruit","Young fruit"]],"crop"],
 ["qWhere","Where is the pest or disease?",[["top","On the upper leaf surface"],["under","Under the leaves (thrips, mites, whitefly)"],["canopy","Inside a tall or dense canopy"]],"pest"],
 ["qForm","What type of product is it? (code after the name on the label)",[["unk","Not sure"],["ec","EC, EW or ME (turns milky in water)"],["od","OD (oil dispersion)"],["part","WP, WG, SC or CS (powder, granules or particles)"],["sl","SL, SP or SG (dissolves clear)"],["built","Any type, but the label says it already contains an adjuvant"],["none","Any type, but the label says to add no adjuvant"]],"pestherb"],
 ["qEster","Ester or salt? (the word after the active ingredient on the label, e.g. 2,4-D amine)",[["unk","Not sure"],["ester","Ester"],["salt","Amine or other salt"]],"aux"],
 ["qWeed","Weed leaf surface",[["norm","Normal leaves"],["wax","Waxy or hairy (e.g. grasses, lambsquarters, tough broadleaves)"]],"herb"],
 ["qWx","Weather / plant stress",[["ok","Good growing conditions"],["dry","Hot (above about 32 °C) with dry air"],["wilt","Plants wilting or drought-stressed"],["humid","Hot & humid (crop injury risk)"]]],
 ["qMix","How many products in the tank?",[["one","Just this one"],["two","Two"],["many","Three or more"]]],
 ["qRain","Rain expected",[["no","Not within 6 hours"],["soon","Within 1–6 hours"],["now","Within 1 hour"],["unk","Not sure"]]],
 ["qHard","Water hardness",[["unk","Not tested"],["soft","Soft or moderately hard (up to 120 ppm CaCO₃)"],["hard","Hard (above 120 ppm CaCO₃)"]]],
 ["qPh","Water pH",[["unk","Not tested"],["n",`${PH_ACID}–${PH_ALK}`],["alk",`Above ${PH_ALK} (alkaline)`],["acid",`Below ${PH_ACID} (acidic)`]]],
 ["qDrift","Drift risk",[["low","Low"],["high","Sensitive crops, homes or water nearby"]]],
 ["qApp","Application",[["boom","Ground boom / knapsack"],["uav","Drone (UAV), low volume"]]],
];
const Q_MORE=["qRain","qHard","qPh","qDrift","qApp"];   // folded under "More conditions" to keep the phone screen short
const qOpts=opts=>opts.flatMap(o=>o.g?o.o:[o]);   // options without their groups
const qShown=(who,p)=>!who||(who==="crop"?prodKind(p)!=="herb":who==="pestherb"?prodKind(p)!=="nutr":who==="aux"?p==="aux":prodKind(p)===who);
/* the answers that count: a question hidden for this product goes back to its first option, so an answer
   given for another product (e.g. "label says no adjuvant" for glyphosate) cannot change this one */
const visibleQ=q=>{ const v={...q}; QUESTIONS.forEach(([id,,g,who])=>{ if(!qShown(who,v.qProd)) v[id]=qOpts(g)[0][0]; }); return v; };
const chooseState = {};
function viewChoose(){
  const opt=(id,o)=>`<option value="${o[0]}" ${chooseState[id]===o[0]?"selected":""}>${t(o[1])}</option>`;
  const sel=(id,lab,opts,who)=>`<div data-who="${who||""}"><label for="${id}">${t(lab)}</label><div class="selwrap"><span class="selshow" aria-hidden="true"></span><select id="${id}">${opts.map(o=>o.g?`<optgroup label="${t(o.g)}">${o.o.map(x=>opt(id,x)).join("")}</optgroup>`:opt(id,o)).join("")}</select></div></div>`;
  return `
  <h2>${t("Which adjuvant? A starting point")}</h2>
  <p class="lede">${t("Answer a few questions to see which adjuvant types usually fit, and why. This follows general extension guidance — the pesticide label always overrides it.")}${c("ndsu_water","penner2000","whitford_adj")}</p>
  <div class="card"><div class="row">${QUESTIONS.filter(q=>!Q_MORE.includes(q[0])).map(q=>sel(...q)).join("")}</div>
   <details class="qmore"><summary>${t("More conditions: rain, water, drift, sprayer")}<span class="small muted" id="qMoreNow"></span></summary>
    <div class="row">${QUESTIONS.filter(q=>Q_MORE.includes(q[0])).map(q=>sel(...q)).join("")}</div></details></div>
  <div id="chooseStatus"></div>
  <div class="card" id="choosePic"></div>
  <div id="chooseOut"></div>`;
}
const STRONG=["oss","mso","coc","hsoc","lec"];
/* advice that suggests adding or adjusting with an additive goes through tip() below: it is returned in
   tips (shown or not), and the tests check none of it shows when the label says to add no adjuvant */
function recommend(q0){
  const q=visibleQ(q0);
  const R=[], W=[], D=[];
  // lab: listed under "Only if your label names it", not "Usually fits"
  const add=(id,why,refs,lab)=>R.push({id,why,refs,lab:!!lab});
  const warn=(s,...refs)=>W.push(t(s)+(refs.length?c(...refs):""));
  const burn=(s,...refs)=>D.push(t(s)+c(...refs));
  const p=q.qProd, kind=prodKind(p), herb=kind==="herb", pest=kind==="pest", fungi=FUNGI.includes(p);
  // the label says to add no adjuvant: nothing is listed, and advice to add one is not shown either
  const noAdj=(pest||herb)&&q.qForm==="none";
  const tips=[], tip=(s,...refs)=>{ tips.push(s); if(!noAdj) warn(s,...refs); };
  const young=!herb&&["flush","flower","fruit"].includes(q.qStage), hot=q.qWx==="dry", stress=hot||q.qWx==="wilt", heat=stress||q.qWx==="humid";
  /* hot: hot, dry air (sprays dry fast: humectant). stress: also wilting or drought-stressed plants (thick
     cuticles on weeds: MSO). heat: any of these or hot & humid (leaf burn: no oils or strong adjuvants) */
  /* ---------- insecticides and miticides ---------- */
  if(p==="ins_c") add("nis","Contact insecticides work only where they touch the pest: a spreader helps the spray cover the leaf, where the label allows.",["hazen2000","whitford_adj"]);
  if(p==="ins_s") add("nis","Systemic and translaminar insecticides must get into the leaf: a spreader helps cover it, where the label allows. If the label names a penetrant or oil, use that one.",["hazen2000","whitford_adj"]);
  if(p==="mite"){ add("nis","Mites live under the leaves, so the spray must reach there: a spreader helps cover the leaf, where the label allows.",["hazen2000"]);
     if(q.qWhere==="under"&&!young&&!heat&&!["ec","od","built"].includes(q.qForm)) add("oss","Organosilicones carry spray into hidden places and can kill some mites by themselves, but they raise the risk of leaf burn: lowest label rate only.",["cowles2000","pnw_adj"]); }
  if(p==="oil"){ burn("White oil already helps the spray spread and get into the leaf. Do not add another oil, organosilicone or a penetrant blend unless both labels allow it: oil adjuvants push sprays into the leaf and can scorch the crop. Test a small area first.","umd_oil","ppp122","pnw_adj");
 }
  if(p==="bio"){ add("uv","Sunlight can weaken some biological products on the leaf. Some adjuvants contain a UV protectant: use one only if the biological's label allows it.",["hazen2000"],true);
     warn("Keep a Bt tank between pH 4.5 and 8, and spray it within 24 hours of mixing.","dipel2010");
     warn("A living product (such as Bt) can lose strength in the wrong mix: keep the tank pH in the range on its label, and add only adjuvants its label allows.","dipel2010"); }
  /* ---------- fungicides ---------- */
  if(p==="cu"){ add("dep","Copper is a protectant that sits on the leaf: a sticker helps it stay on in rain.",["deputter2016","psu_rain"]);
     burn("Do not add an acidifier, a lecithin blend with acid, or a strong surfactant to copper. Acid water dissolves more copper, and surfactants push it into the leaf: both cause copper burn, worst on young leaves and in slow-drying weather.","johnson2013","mcgrath2022");
     if(q.qPh==="unk") warn("Test your water pH before spraying copper: a copper label warns that spray water below pH 6.5 can burn the crop.","cu_label");
     /* the label's fix is a buffer, but a buffer is an adjuvant: when the label says to add none, keep the warning and give a fix without one */
     if(q.qPh==="acid") burn(noAdj
       ? "Your water is acidic. A copper label warns that spray water below pH 6.5 can burn the crop. Your label says to add no adjuvant, so do not add a buffer: spray copper only with water you have tested at pH 6.5–7."
       : "Your water is acidic. A copper label warns that spray water below pH 6.5 can burn the crop: raise it to about pH 6.5–7 with a buffer, as the label says, before spraying copper.","cu_label","mcgrath2022"); }
  if(p==="fp"){ add("dep","Mancozeb and chlorothalonil protect as a film on the leaf: a sticker helps the film survive rain.",["deputter2016","psu_rain"]);
     warn("Do not add a super-spreader (organosilicone): it spreads the spray too thin, and more of it runs off the leaf.","ifa2013"); }
  if(p==="fs"){ add("nis","Many systemic fungicides need no extra adjuvant: add a non-ionic surfactant only if the label asks for one.",["quadris_top","pnw_adj"],true);
     burn("Some systemic fungicide labels (for example Quadris Top, with azoxystrobin) warn that high rates of silicone or oil adjuvants can injure the crop, especially in high temperatures, and limit the adjuvant rate. Do not add organosilicone or oil unless the label allows it.","quadris_top"); }
  if(p==="phos"){ burn("Phosphonate is acidic: do not add an acidifier, and test any other adjuvant first. Sprayed on leaves, phosphonate burned leaf tips from about 0.2–0.4% in some plants: keep to the label rate, and do not spray above about 35 °C or on stressed trees.","agrifos_label","pilbeam2000");
     warn("Phosphonate with copper or foliar fertilizer is not always compatible and can burn: jar-test, spray a few plants and check them 3 days later before mixing in the tank.","agrifos_label");
     if(q.qCrop==="durian") warn("Durian Phytophthora (canker, fruit rot): trunk injection of potassium phosphonate, neutralised to pH 6.5–7 and given at leaf flush, controlled canker better than foliar sprays. Inject in the morning. Inject it with water only: no adjuvant.","guest2004","diczbalis2004","agrifos_label");
     else warn("Inject phosphonate with water only: no adjuvant. For a soil drench, follow the label.","agrifos_label"); }
  /* ---------- nutrition ---------- */
  if(p==="ff"){ add("hum","Nutrients enter the leaf only while the spray is wet: a humectant keeps it wet for longer.",["ifa2013"]);
     add("nis","A mild surfactant helps the spray wet the leaf; nutrient sprays with an adjuvant work better than without.",["ifa2013"]);
     burn("Organosilicones with foliar fertilizer often caused leaf burn in studies. If you use one at all, use less of it and lower the nutrient dose.","ifa2013");
     warn("Spray when it is cool and humid, not in the midday heat: heat dries the spray, stops uptake and leaves strong salts that burn leaves.","ifa2013");
     if(q.qMix!=="one") warn("Calcium fertilizers form a sludge with sulfate or phosphate fertilizers (calcium nitrate + potassium sulfate makes gypsum): do not mix them in one tank.","ucanr_ppt","ucanr_precip"); }
  if(p==="bs"){ warn("Biostimulants (seaweed, amino acids, humic and fulvic acids) help the plant cope with stress; they are not fertilizers or adjuvants, and results vary from farm to farm.","dujardin2015","eu2019_1009","li2022");
     warn("Seaweed and amino-acid products are not made to help a pesticide spread or get into the leaf. In one tropical trial, seaweed sprays alternated with fewer fungicide sprays gave less disease than fungicide alone, but they were sprayed separately, not mixed. Follow both labels.","ali2019"); }
  /* ---------- herbicides ---------- */
  if(p==="gly"){ add("ams","Sulfate binds Ca²⁺/Mg²⁺ that otherwise tie up glyphosate; ammonium increases uptake.",["thelen1995","nalewaja1993","ndsu_water"]);
     add("nis","Only if your glyphosate product has no built-in surfactant (check the label: 'fully loaded' products need none).",["ndsu_water"]);
     warn("Muddy water makes glyphosate weaker (it sticks to clay and other particles): use clean water.","whitford_water"); }
  if(p==="glu"){ add("ams","AMS is widely recommended with glufosinate and helps in hard water.",["ndsu_water","unl_ams","whitford_water"]); warn("Glufosinate kills only where it touches: use medium droplets and cover the weeds well.","ndsu_water"); }
  if(p==="acc"){ add(stress?"mso":"coc","Grass herbicide labels usually name an oil (COC or MSO). Some also allow NIS, and some do not list MSO. Use the one your label names.",["umn_adj2026","ndsu_water"],true);
     if(q.qHard==="hard") add("ams","In hard water, some grass herbicide labels also allow AMS or UAN: add it only if your label says so.",["whitford_water"],true); }
  if(p==="als"){ if(q.qWeed==="wax"||stress) add("mso","Oil adjuvants (MSO/COC) increase uptake on tough or stressed weeds where the label allows.",["ndsu_water","penner2000"]);
     else add("nis","Many sulfonylureas are labelled with NIS, often with UAN or AMS. Imidazolinone labels (for example imazethapyr) may ask for an oil instead. Use what your label names.",["ndsu_water"]);
     add("uan","Ammonium nitrogen (UAN or AMS) commonly improves ALS herbicide activity where allowed.",["ndsu_water","penner2000"]);
     if(q.qPh==="acid") warn("Sulfonylureas (for example metsulfuron) work best in water at about pH 7–8. In acidic water they dissolve less and break down faster: do not acidify.","whitford_water","whitford_adj"); }
  /* HPPD actives differ (mesotrione: COC or NIS, several labels say no MSO; tembotrione: MSO): the oil is label-dependent */
  if(p==="hppd"){ add("coc","Mesotrione labels name COC (or NIS) plus UAN or AMS, and several say not to use MSO; tembotrione names MSO. Follow your product's label.",["ndsu_water"],true); add("uan","UAN or AMS with the adjuvant boosts activity.",["ndsu_water","penner2000"]); }
  if(p==="ppo"){ add("coc","PPO herbicide labels differ: some allow COC, MSO or NIS; saflufenacil needs MSO with AMS or UAN, and its label says not to use NIS instead. Use only what your label names.",["sharpen_label","ndsu_water"],true); warn("Contact products need coverage: avoid very coarse droplets.","ndsu_water"); }
  if(p==="aux"){ add("nis","Amine (salt) formulations are often used with NIS; ester formulations usually need none.",["ndsu_water"]);
     add("dra","Hormone-type herbicides injure sensitive neighbouring crops; use drift reduction (and DRAs where the label requires them).",["hilz2013"]);
     warn("Clean the tank thoroughly afterwards — hormone-type herbicide residues injure sensitive crops.","ndsu_water"); }
  if(herb){
    // hormone-type herbicides (synthetic auxins such as 2,4-D): labels name NIS or no adjuvant, and no cited source shows organosilicone helps them
    if(q.qWeed==="wax" && p!=="aux" && !R.some(r=>r.id==="oss")) add("oss","Organosilicone wets hairy or waxy leaves that other surfactants cannot (check the label allows it).",["knoche1994"]);
    // the rain-fastness study (field1988) is on glyphosate: do not extend it to other herbicides
    if(q.qRain==="soon" && p==="gly" && !R.some(r=>r.id==="oss")) add("oss","Organosilicone carries the spray into the leaf pores. In studies it shortened glyphosate's rain-free time on several weeds (in one, to 2 hours or less, from up to 10 hours), but it did not help on barnyardgrass. Check the label allows it.",["field1988","reddy1992"]);
    if(q.qRain==="soon") warn("Follow the rain-free time on the label. If rain is likely sooner, wait and spray later: an adjuvant does not make a spray rainproof.");
    if(q.qHard==="hard" && !R.some(r=>r.id==="ams") && p!=="aux") add("wc","Hard water antagonises weak-acid pesticides; condition it first.",["whitford_water","thelen1995"]);
    if(q.qWx==="humid" && R.some(r=>r.id==="mso")) warn("MSO in hot weather raises the risk of crop injury.","ndsu_water");
    // what the product already carries: a built-in surfactant or oil replaces the activator; AMS, UAN, water conditioner and drift agent stay
    if(q.qForm==="built"){ for(let i=R.length-1;i>=0;i--) if([...STRONG,"nis"].includes(R[i].id)) R.splice(i,1); warn("Your herbicide already contains a surfactant or oil (the label says so; for example 'fully loaded' glyphosate). Do not add more unless the label asks for it.","ndsu_water"); }
    // a sticker holds spray on the leaf surface (protectants); a herbicide must get into the leaf
    if(["soon","unk"].includes(q.qRain)) tip("No adjuvant makes a herbicide rainproof. Stickers are made mainly for fungicides and insecticides that stay on the leaf surface; a herbicide works only after it gets into the leaf, and some stickers can slow that. Herbicide labels seldom mention stickers: if you try one, choose a sticker whose own label says it can be used with herbicides, and try it on a small area first.","psu_spray","mcmullan2000");
    if(["soon","unk"].includes(q.qRain) && p==="glu") warn("Glufosinate: one glufosinate label (Liberty 280 SL, USA) says it is rainfast 4 hours after spraying on most weeds; rain sooner may mean spraying again. It also says weed control may be weaker on leaves wet with heavy dew, fog or mist. That label names AMS as an additive and says no extra surfactant is needed; it does not mention a sticker, and we found no university study of a sticker with glufosinate in rain. That is one US product: your product's label may differ. If rain washes a spray off, respray only as your own label allows (its interval and its most sprays per season).","liberty_label");
    // the organosilicone rain studies, for a glyphosate that already carries its own surfactant
    if(q.qRain==="soon" && p==="gly" && q.qForm==="built") tip("Organosilicone and rain: in studies, organosilicone added to glyphosate shortened its rain-free time on several weeds (in one, to 2 hours or less, from up to 10 hours), but it did not help on barnyardgrass. Your glyphosate already contains a surfactant: add organosilicone only if its label allows it, at the label rate.","field1988","reddy1992");
    if(p==="aux" && q.qEster==="ester"){ for(let i=R.length-1;i>=0;i--) if(R[i].id==="nis") R.splice(i,1); warn("Ester formulations of hormone-type herbicides usually need no added surfactant: follow the label.","ndsu_water"); }
    if(p==="aux" && q.qEster==="unk") tip("Look on the label for the word after the active ingredient (for example 2,4-D amine or 2,4-D ester). Amine and other salt forms are often used with a non-ionic surfactant; esters usually need none.","ndsu_water");
    // an OD herbicide is already oil-based, but some OD herbicide labels still name an oil or NIS (Katagon OD: COC or MSO; Everest OD: NIS)
    if(q.qForm==="od") tip("Your herbicide is an OD, so it is already oil-based. Some OD herbicide labels still ask for an oil adjuvant or a surfactant, and others do not: add one only if your label names it.","ndsu_water","cipac_codes");
    // hardness not tested: hard water weakens weak-acid herbicides such as glyphosate
    if(q.qHard==="unk" && p!=="aux") tip("Water hardness not tested: hard water makes some herbicides weaker (for example glyphosate). Test your water (see the Water & density tab) to know whether you need AMS or a water conditioner.","whitford_water","thelen1995");
  }
  /* ---------- insecticides, fungicides and nutrition: water, coverage, crop ---------- */
  if(!herb){
    // a pH adjuster depends on the active ingredient and the label, so it is a caution here, never a list item
    if(q.qPh==="alk" && ["ins_c","ins_s","mite"].includes(p)) tip("Alkaline water breaks down some insecticides, especially organophosphates and carbamates: at pH 8, malathion loses half its strength in about 19 hours and carbaryl in 2–3 days. Many others are stable. Adjust the pH only if your product is one of these or its label gives a pH range, and then only into that range.","missouri_ph","whitford_water");
    if(q.qPh==="alk" && ["fp","fs"].includes(p)) tip("If the label gives a pH range, buffer alkaline water into it, to slow alkaline hydrolysis. If it gives none, leave the pH alone.","whitford_water","mcmullan2000");
    if(pest && q.qWhere==="under") warn("Pests and disease under the leaves are reached only where spray lands there. An adjuvant does not replace coverage.");
    if(pest && (q.qWhere==="canopy"||["durian","palm"].includes(q.qCrop))) warn("Tall trees and dense canopies: coverage depends on the sprayer, the nozzle and the water volume. An adjuvant cannot fix poor coverage.","whitford_adj");
    if(q.qRain==="soon" && (fungi||INSECT.includes(p))){ if(fungi && p!=="fs" && p!=="phos") add("dep","A sticker helps a protectant stay on the leaf in rain.",["deputter2016","psu_rain"]);
       warn("Spray before rain, not after. Follow the rain-free time on the label; if it gives none, allow at least about 4 hours to dry. About 25 mm of rain washes off roughly half of a protectant fungicide. In frequent rain you can shorten the spray interval, but never below the label's shortest interval or beyond its most sprays per season.","psu_rain"); }
    if(pest && q.qCrop==="palm") warn("Oil palm: a motorised knapsack reaches palms up to about 7 years old, and a tractor sprayer up to about 15–17 years on flat land. Poor coverage has made bagworm outbreaks worse; taller palms are treated by trunk injection, drone or aircraft.","wood2019","mazmira2022");
    if(p==="bio" && q.qCrop==="palm") warn("Bt against bagworm: spray while most larvae are young, not when most are late instars or pupae. In an MPOB drone trial, Bt at about 0.6 L per acre in about 12 L of spray per acre, flown 2–3 m above the canopy, cut larvae by over 90%.","noorhazwani2017","mazmira2022");
    if(q.qCrop==="durian" && q.qStage==="flush" && ["ins_s","ins_c"].includes(p)) warn("Durian psyllid feeds on the young flush. In Thai trials, systemic insecticides sprayed at leaf flush controlled it well even in continuous rain, without burning the leaves.","th_psyllid");
    if(q.qCrop==="chilli") warn("Chilli and vegetables are picked often: keep to the pre-harvest interval on the label. A survey of Malaysian lowland vegetable growers found many harvesting only a few days after the last spray.","abubakar2016");
    if(q.qStage==="flower") warn("Flowering: organosilicone adjuvants impaired honey bee learning in laboratory tests. Keep them out of sprays at bloom, and spray when bees are not foraging.","ciarlo2012","mullin2016");
  }
  /* ---------- leaf burn: these remove strong adjuvants from the list ---------- */
  const dropStrong=()=>{ for(let i=R.length-1;i>=0;i--) if(STRONG.includes(R[i].id)) R.splice(i,1); };
  if(pest && p!=="oil" && (q.qForm==="ec"||q.qForm==="built")){ burn("Your product already carries its own solvents or surfactants (an EC, or the label says so). Adding organosilicone or oil on top stacks penetrants and raises the risk of leaf burn: add no extra activator unless the label asks for it.","whitford_adj","pnw_adj","quadris_top");
     const hadDep=R.some(r=>r.id==="dep");
     for(let i=R.length-1;i>=0;i--) if([...STRONG,"nis",...(q.qForm==="ec"?["dep"]:[])].includes(R[i].id)) R.splice(i,1);
     if(q.qForm==="ec" && hadDep) warn("A sticker gives no benefit to an EC.","pnw_adj"); }
  if(pest && p!=="oil" && q.qForm==="od"){ burn("An OD product is already oil-based: the active ingredient is carried in oil. Do not add crop oil, MSO, white oil or organosilicone on top unless the label asks for it: stacked oils and penetrants raise the risk of leaf burn.","cipac_codes","pnw_adj");
     for(let i=R.length-1;i>=0;i--) if([...STRONG,"nis"].includes(R[i].id)) R.splice(i,1); }
  if(young){ burn("Young growth, including young fruit, burns most easily. Leave out strong adjuvants (organosilicone, oils, penetrant blends), or use the lowest label rate, and try the mix on a few plants first.","johnson2013","mcgrath2022","cu_label","pnw_adj","uconn_oil"); dropStrong(); }
  if(!herb && heat){ burn("Hot weather or wilting plants: oils and strong adjuvants burn leaves more. Do not spray oils above about 32 °C or on drought-stressed plants; spray in the cool part of the day.","uconn_oil","umd_oil","quadris_top","mcgrath2022"); dropStrong(); }
  /* ---------- everything ---------- */
  /* the pesticide label's pH comes first: when it and organosilicone disagree, drop the organosilicone, not the label's pH */
  if(q.qPh==="acid" && R.some(r=>r.id==="oss")) tip("Your water is acidic. Organosilicone breaks down in acidic water and lasts best at about pH 6–8: do not add an acidifier, and spray the mix soon after mixing. If the water, or the pH your pesticide label asks for, is below about pH 6, choose another adjuvant the label allows instead.","silwet_label","policello2020","knoche1994");
  if(q.qPh==="alk" && R.some(r=>r.id==="oss")) tip("Organosilicone breaks down in acidic water and lasts best at about pH 6–8, so do not add an acidifier for its sake. If your pesticide label asks for a lower pH, follow the label; if that is below about pH 6, choose another adjuvant the label allows instead of organosilicone. Spray the mix promptly.","silwet_label","policello2020","knoche1994");
  if((hot || q.qApp==="uav") && p!=="oil") add("hum","Humectants slow droplet drying in hot, dry air or with the fine droplets of low-volume drone spraying.",["hazen2000","wang2019"]);
  if(q.qDrift==="high" && !R.some(r=>r.id==="dra")) add("dra","Increases droplet size and cuts driftable fines; choose a nozzle that works with it.",["hilz2013","epa_drt"]);
  if(q.qApp==="uav") warn("Drone sprays use very low volumes; deposition depends strongly on volume and droplet size. Use products the label allows for aerial/UAV application.","wang2019");
  if(q.qCrop==="paddy" && !herb) warn("Paddy: in a survey of 20 farmers in Kelantan, each used 4–11 liquid products, often several on the same day. Mix only what the labels allow.","wong2025");
  if(q.qRain==="unk") warn("Check the weather forecast before you spray: rain soon after spraying can wash the product off.","psu_rain");
  if(q.qMix==="many") warn("The more products in one tank, the higher the risk that they will not mix (sludge) or will harm the crop. Jar-test first and add one product at a time.","vt_bse351","dipel2010");
  /* final safety filter, after every rule above has added what it adds: white oil and phosphonate take no
     extra adjuvant (white oil is itself a spreader-penetrant; phosphonate: test any adjuvant first), so the
     weather and drift rules must not put one back */
  if((pest||herb) && q.qForm==="none"){ R.length=0; if(q.qDrift==="high") warn("To cut drift without an additive, use larger droplets (nozzle and pressure) and keep the nozzles as close to the target as good coverage allows. Spray only within the wind limits on the label: not in strong or gusty wind, and not in still air (often early morning or evening), when a temperature inversion can carry fine droplets far.","ndsu_water","liberty_label","hilz2013"); }
  else if(p==="oil"||p==="phos"){ R.length=0; if(q.qDrift==="high") warn("To cut drift, use larger droplets (nozzle and pressure). Spray only within the wind limits on the label: not in strong or gusty wind, and not in still air (often early morning or evening), when a temperature inversion can carry fine droplets far. Add a drift agent only if the product label allows it.","epa_drt","ndsu_water","liberty_label","hilz2013"); }
  /* every other high-drift spray: a drift agent helps, but does not make spraying in the wrong weather safe */
  else if(q.qDrift==="high") warn("A drift agent does not make spraying safe in the wrong weather. Use larger droplets (nozzle and pressure). Spray only within the wind limits on the label: not in strong or gusty wind, and not in still air (often early morning or evening), when a temperature inversion can carry fine droplets far.","ndsu_water","liberty_label","hilz2013","epa_drt");
  /* label-dependent: an OD herbicide is already oil-based (some OD labels still name an oil or NIS); an amine
     2,4-D often takes NIS, an ester usually none: with the form unknown, NIS depends on the label */
  if(herb && q.qForm==="od") R.forEach(r=>{ if([...STRONG,"nis"].includes(r.id)) r.lab=true; });
  if(p==="aux" && q.qEster==="unk") R.forEach(r=>{ if(r.id==="nis") r.lab=true; });
  const seen=new Set(); const uniq=R.filter(r=>!seen.has(r.id)&&seen.add(r.id));
  /* rain within an hour: "Postpone spraying" above everything else; the adjuvants are for the next spraying window */
  return {R:uniq,W,D,tips,postpone:q.qRain==="now"};
}
/* how two suggested adjuvants go together. "with": a cited source names the two together for this product.
   "one": both are activators (surfactant or oil: Hazen 2000), so they do the same job. Any other pair does
   different jobs, and no source we hold names it, so the app says so instead of implying it is a known mix. */
const PAIR_WITH={gly:{"ams+nis":["ndsu_water"]}, acc:{"ams+coc":["whitford_water"],"ams+mso":["whitford_water"]},
  als:{"nis+uan":["ndsu_water"],"mso+uan":["ndsu_water","penner2000"]}, hppd:{"coc+uan":["ndsu_water"]}, ff:{"hum+nis":["ifa2013"]}};
const ACTIVATORS=["nis","oss","coc","mso","hsoc","lec"];
const PAIR_TEXT={
  with:["Named together","A source names these two together for this kind of spray. Use both only if your product label allows it."],
  one:["Same job: pick one","Both help the spray spread over or get into the leaf, so they do the same job. Use the one your label names; use both only if the label names both."],
  diff:["Different jobs","These do different jobs, but no source we have names them together. Add both only if each label allows it, and jar-test the mix first."]};
function pairsOf(p,R){
  const out=[];
  for(let i=0;i<R.length;i++) for(let j=i+1;j<R.length;j++){
    const a=R[i].id, b=R[j].id, w=(PAIR_WITH[p]||{})[[a,b].sort().join("+")];
    out.push({a,b,kind:w?"with":ACTIVATORS.includes(a)&&ACTIVATORS.includes(b)?"one":"diff",refs:w||(ACTIVATORS.includes(a)&&ACTIVATORS.includes(b)?["hazen2000"]:["vt_bse351"])});
  }
  return out;
}
function pairsHTML(p,R){
  const P=pairsOf(p,R); if(!P.length) return "";
  const nm=id=>t(TYPES.find(x=>x.id===id).name);
  return `<h3 style="margin-top:14px">${t("How these go together")}</h3>`+["with","one","diff"].map(k=>{
    const g=P.filter(x=>x.kind===k); if(!g.length) return "";
    const refs=[...new Set(g.flatMap(x=>x.refs))];
    return `<div class="rec pair-${k}"><h4>${t(PAIR_TEXT[k][0])}</h4><div class="small"><b>${g.map(x=>nm(x.a)+" + "+nm(x.b)).join(" · ")}</b></div><div class="small">${t(PAIR_TEXT[k][1])} ${c(...refs)}</div></div>`;
  }).join("")+`<div class="note">${t("Each line above compares only two adjuvants: it does not show that the whole tank mix is safe. A jar test shows whether the products mix without sludge, gel or separation; it cannot show whether the mix is safe for the crop or still works. Try a new mix on a few plants first.")} ${c("vt_bse351")}</div>`;
}
function renderChoose(){
  const q={}; $$("#view-choose select").forEach(s=>{ q[s.id]=s.value; chooseState[s.id]=s.value; });
  $$("#view-choose [data-who]").forEach(d=>d.hidden=!qShown(d.dataset.who,q.qProd));
  $$("#view-choose .selwrap").forEach(w=>{ const s=w.querySelector("select"); w.firstChild.textContent=s.options[s.selectedIndex].text; });
  $("#qMoreNow").textContent=Q_MORE.map(id=>{ const s=$("#"+id); return s.options[s.selectedIndex].text; }).join(" · ");
  const {R,W,D,postpone}=recommend(q);
  $("#chooseStatus").innerHTML=postpone?`<div class="warnbox stopbox"><h3>${t("Postpone spraying")}</h3><p>${t("Rain is likely within an hour: wait, and spray after it has passed and the leaves are dry. Spray now only if the label's rain-free time is shorter than the time left before the rain starts.")}</p><p class="small">${t("The adjuvants below are for your next spraying window.")}</p></div>`:"";
  $("#choosePic").innerHTML=chooseRecipe(visibleQ(q),R,D);
  const T=id=>TYPES.find(x=>x.id===id);
  const go=(id,lab)=>`<a class="more" href="#mix" data-to="${id}">${t(lab)} ›</a>`;
  const card=(r,i)=>`<div class="rec"><h4>${i+1}. ${t(T(r.id).name)}</h4><div class="small">${t(r.why)} ${c(...r.refs)}</div>
    <div class="small muted">${t("Typical rate")}: ${t(T(r.id).rate)} · <a href="#" data-go="${r.id}">${t("details")}</a></div></div>`;
  const F=R.filter(r=>!r.lab), Lb=R.filter(r=>r.lab);
  $("#chooseOut").innerHTML =
      (D.length?`<h3>${t("Risk of leaf burn")}</h3>`+D.map(w=>`<div class="warnbox">${w}</div>`).join("")+go("burn","Why strong adjuvants burn leaves"):"")
    + `<h3${D.length?' style="margin-top:14px"':""}>${t("Usually fits")}</h3>`
    + (F.length>1?`<p class="small muted">${t("Use each of these only if your product label allows it. You do not have to add them all.")}</p>`:"")
    + (F.length?F.map(card).join(""):Lb.length?`<p class="small muted">${t("None fits without your label naming it: see below.")}</p>`
      :`<div class="okbox">${t("No extra adjuvant: use the product as its label says.")}</div>`)
    + (Lb.length?`<h3 style="margin-top:14px">${t("Only if your label names it")}</h3>`+Lb.map((r,i)=>card(r,F.length+i)).join(""):"")
    + pairsHTML(q.qProd,R)
    + (W.length?`<h3 style="margin-top:14px">${t("Watch out")}</h3>`+W.map(w=>`<div class="cautionbox">${w}</div>`).join(""):"")
    + (q.qProd==="oil"?go("whiteoil","White oil with other adjuvants"):"")
    + ((prodKind(q.qProd)==="pest"&&["ec","od","built"].includes(q.qForm))||(prodKind(q.qProd)==="herb"&&q.qForm==="built")?go("builtin","When the product already contains an adjuvant"):"")
    + (q.qMix==="many"?go("cocktail","Mixing many products in one tank"):"")
    + `<div class="note">${t("Read the label first. If the label names an adjuvant type or rate, that is what to use.")}</div>`;
  annotate($("#chooseOut"));
}

