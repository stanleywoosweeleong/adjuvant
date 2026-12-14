/* "Mixing safely" cards on the Mixing tab: the one home for leaf burn, built-in adjuvants, white oil and
   many-product mixes. The Choose tab's warnings link here (data-to) instead of repeating them. */
const SAFE_MIX=[
 {id:"burn",h:"Leaf burn from strong adjuvants",
  lede:["A strong adjuvant does not only push the pesticide into the pest or the disease: it pushes it into the crop too. A product that is safe on its own can burn leaves, flowers or young fruit once a strong adjuvant is added.",["whitford_adj","pnw_adj"]],
  more:[
   {kind:"warn",h:"Most likely to burn",items:[
    ["Pure organosilicone (super-spreader) above 0.1%: it carries chemicals in through the leaf pores (stomata) and often damages the leaf.",["pnw_adj"]],
    ["Methylated seed oil (MSO) and other seed-oil esters, crop oil concentrate (COC) and tallowamine surfactants damage the waxy cuticle, and so do most spreaders at high rates.",["pnw_adj"]]]},
   {kind:"ok",h:"Gentler at or below the label rate",items:[
    ["At or below the label rate, polyglucoside, lecithin (a phospholipid), sorbitan, linear alcohol, latex, pinolene, drying oil and wax adjuvants should not burn the crop in most situations.",["pnw_adj"]]]},
   {kind:"myth",h:"Known trouble",items:[
    ["<b>Copper + surfactant or acidifier:</b> copper burn, worst on young leaves and in slow-drying weather.",["johnson2013","mcgrath2022"]],
    ["<b>Systemic fungicide + organosilicone or oil:</b> some labels (for example azoxystrobin) warn of crop injury, especially in heat.",["quadris_top"]],
    ["<b>White oil in the heat, on stressed plants or near a sulfur spray:</b> see “White oil with other adjuvants” below.",["uconn_oil"]],
    ["<b>Foliar fertilizer + organosilicone:</b> leaf burn was common in studies; strong salt solutions also burn in hot, dry air.",["ifa2013"]],
    ["<b>Young flush and new leaves</b> take up more and burn more easily.",["johnson2013","ifa2013"]]]},
   {kind:"note",h:"Safe habits",items:[
    ["Stay at or below the label rate, and do not spray in the heat of the day or on stressed or wilting plants.",["pnw_adj","uconn_oil","quadris_top"]],
    ["Try a new mix on a few plants before spraying the whole crop. A jar test shows sludge and separation, not leaf burn.",["uconn_oil","dipel2010"]]]}]},
 {id:"builtin",h:"When the product already contains an adjuvant",
  lede:["Many products already carry their own adjuvants. Adding another activator on top stacks them: little extra benefit, and more risk of burn.",["whitford_adj"]],
  more:[
   {kind:"note",h:"Products that already work like an adjuvant",items:[
    ["<b>EC (emulsifiable concentrate, turns milky in water):</b> its solvents and emulsifiers already carry it into the leaf. Tank adjuvants are meant to complement these, not repeat them, and a sticker gives no benefit to an EC.",["pnw_adj"]],
    ["<b>OD (oil dispersion):</b> the active ingredient is already carried in oil. Add more oil only if the label says so.",["cipac_codes","whitford_adj"]],
    ["<b>Crop oil concentrate (COC)</b> is already oil plus about 15–20% surfactant, and <b>white oil</b> is itself a spreader and penetrant.",["pnw_adj","agnello2002"]],
    ["<b>Ready-made blends</b>, such as organosilicone + methylated seed oil, are already two activators in one bottle.",["pnw_adj"]],
    ["<b>Some foliar fertilizers and biostimulant blends</b> already contain surfactants, lecithin or humectants.",["ifa2013"]],
    ["<b>Glyphosate with a built-in surfactant</b> ('fully loaded') already has surfactant. Add more only if the label says so.",["isu_adj","ndsu_water"]]]},
   {kind:"ok",h:"What to do",items:[
    ["Read the label. If it says no adjuvant is needed, or names one, follow it.",["pnw_adj"]],
    ["If the label is silent, it is safest to start with no extra activator, or the mildest one at the lowest rate, and to test the mix on a small area first.",["whitford_adj"]]]}]},
 {id:"whiteoil",h:"White oil with other adjuvants",
  lede:["White oil is itself a spray oil, so any adjuvant added on top stacks with it.",["pnw_adj"]],go:"woil",
  more:[
   {kind:"warn",h:"Adding another adjuvant to white oil",items:[
    ["Organosilicone, a non-ionic surfactant, MSO or a penetrant blend on top of white oil stacks two penetrants. Oils and strong surfactants both soften or damage the leaf wax, so the risk of burn rises. We found no trial on this exact mix: if you must, use the lowest rates and try it on a few plants first.",["pnw_adj","whitford_adj"]],
    ["Adding white oil to an EC insecticide does the same: the EC already carries its own solvents.",["agnello2002"]]]},
   {kind:"myth",h:"Never",items:[
    ["Never with sulfur, and not within 2 weeks of a sulfur spray (longer for some plants).",["uconn_oil"]],
    ["Not above about 32 °C, and not on drought-stressed plants: they burn more easily.",["uconn_oil","agnello2002"]]]},
   {kind:"ok",h:"Using it",items:[
    ["Use the label rate, and check the pesticide's own label: some fungicide labels warn against high rates of oil or silicone adjuvants.",["quadris_top"]]]}]},
 {id:"cocktail",h:"Mixing many products in one tank",
  lede:["Many farmers put several products in one tank. In a survey of 20 rice farmers in Kelantan, each used 4–11 liquid products in a season, often several on the same day. In Southeast Asia, farmers advised by pesticide shops used far more pesticide than others.",["wong2025","schreinemachers2017"]],
  more:[
   {kind:"warn",h:"What goes wrong",items:[
    ["<b>Physical:</b> sludge, gel, layers and blocked nozzles. The more products, the more chance of trouble.",["vt_bse351","purdue_mix"]],
    ["<b>Chemical:</b> fertilizers and acidifiers change the pH; alkaline water breaks down some insecticides; copper burns more in acid water; calcium forms sludge with sulfate or phosphate; keep Bt mixes at pH 4.5–8.",["missouri_ph","mcgrath2022","ucanr_ppt","ucanr_precip","dipel2010"]],
    ["<b>On the crop:</b> products can work against each other, and leaf burn becomes more likely. Many products, foliar fertilizers included, already contain adjuvants, so adding more can cause extra burn. Several EC products plus an adjuvant pile up surfactants.",["whitford_adj","purdue_mix","ifa2013","pnw_adj"]]]},
   {kind:"ok",h:"Safe habits",items:[
    ["Mix products only when every label allows it; otherwise spray them separately.",["whitford_adj"]],
    ["Use as few products as possible. Jar-test first, then add one product at a time with the tank at least half full of water and the agitator running.",["purdue_mix","dipel2010","whitford_adj"]],
    ["Mix only what you will spray the same day.",["dipel2010"]]]},
   {kind:"myth",h:"Pairs that do not go together",items:[
    ["<b>Each oil-based product adds oil and solvent:</b> an EC, an OD, white oil or crop oil. Combine them only if the labels allow it, and test on a few plants first.",["agnello2002","whitford_adj"]],
    ["<b>An acidifier and organosilicone</b> work against each other: organosilicone breaks down in acidic water.",["silwet_label","policello2020","knoche1994"]]]}]},
];
/* Mixing safety cards: one picture each */
const bot=(x,y,sc,f,st,lab="")=>`<g transform="translate(${x} ${y}) scale(${sc})"><path d="${BOTTLE}" fill="var(${f})" stroke="var(${st})" stroke-width="${(2.5/sc).toFixed(1)}"/><rect x="28" y="8" width="24" height="7" rx="2" fill="var(${st})"/>${lab?`<text x="40" y="56" text-anchor="middle" font-size="${lab.length>3?12:15}" font-weight="800" fill="var(${st==="--amber"?"--amber-ink":st})">${lab}</text>`:""}</g>`;
/* two column headings, each within its half (186 units): a wide font or a long translation makes it a little
   smaller (never below the phone minimum), and if it is still too wide it is squeezed onto the one line */
const hdr=(a,b)=>[[100,a],[300,b]].map(([x,s])=>{ const max=186; let f=14; while(f>Math.max(11.5,MINF())&&textW(s,f,700)>max) f-=.5;
  return `<text x="${x}" y="18" text-anchor="middle" font-size="${f}" font-weight="700" fill="var(--muted)"${textW(s,f,700)>max?` textLength="${max}" lengthAdjust="spacingAndGlyphs"`:""}>${s}</text>`; }).join("");
/* a pest the spray has killed: on its back, legs up */
const bug=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="12" ry="8" fill="var(--ink)"/><circle cx="${x-12}" cy="${y}" r="5" fill="var(--ink)"/><path d="M${x-6} ${y-6}l-3-9M${x} ${y-7}v-10M${x+6} ${y-6}l3-9" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>`;
function burnSafeSVG(){
  let s=`<svg class="art" viewBox="0 0 400 160" role="img" aria-label="${t("Two leaves with a dead pest on each: the leaf sprayed with the product alone is green, the one with a strong adjuvant added has brown burn spots")}">`+hdr(t("Product alone"),t("+ strong adjuvant"));
  for(const cx of [100,300]){
    s+=`<path d="M${cx-78} 95Q${cx} 32 ${cx+78} 95Q${cx} 158 ${cx-78} 95Z" fill="var(--leaf)"/><path d="M${cx-78} 95Q${cx} 92 ${cx+78} 95" stroke="var(--cell)" stroke-width="2" fill="none" opacity=".7"/>`;
    s+=bug(cx-20,84);
  }
  s+=`<g class="an-glow" style="--d:4s">`+[[326,74,9],[350,100,7],[296,112,10],[270,92,6],[338,120,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--burn)"/>`).join("")+`</g>`;
  return s+"</svg>";
}
function builtinSVG(){
  let s=`<svg class="art" viewBox="0 0 400 150" role="img" aria-label="${t("A product that already contains an adjuvant, plus another adjuvant: the benefit hardly grows, the risk of leaf burn grows a lot")}">`;
  s+=bot(6,30,1.15,"--surface","--ink")+`<text x="52" y="78" text-anchor="middle" font-size="17" font-weight="800" fill="var(--ink)">EC</text>`;
  for(const [x,y] of [[40,104],[52,98],[64,104],[46,114],[60,114]]) s+=`<circle cx="${x}" cy="${y}" r="2.6" fill="var(--accent)"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y-7}" stroke="var(--ink)" stroke-width="1.4"/>`;
  s+=`<text x="112" y="86" text-anchor="middle" font-size="26" font-weight="800" fill="var(--muted)">+</text>`+bot(112,30,1.15,"--accent-soft","--accent","NIS");
  s+=`<text x="222" y="86" text-anchor="middle" font-size="26" font-weight="800" fill="var(--muted)">=</text>`;
  s+=`<text x="244" y="44" font-size="14" font-weight="700" fill="var(--ink)">${t("Benefit")}</text><rect x="244" y="52" width="110" height="16" rx="4" fill="var(--accent)"/><rect x="354" y="52" width="10" height="16" rx="3" fill="var(--accent)" opacity=".5" class="an-wipe"/>`;
  s+=`<text x="244" y="100" font-size="14" font-weight="700" fill="var(--bad)">${t("Burn risk")}</text><rect x="244" y="108" width="36" height="16" rx="4" fill="var(--bad)"/><rect x="280" y="108" width="110" height="16" rx="4" fill="var(--bad)" opacity=".75" class="an-wipe"/>`;
  return s+"</svg>";
}
function woilSafeSVG(){
  let s=`<svg class="art" viewBox="0 0 400 150" role="img" aria-label="${t("White oil alone leaves a thin film on the leaf; another oil or penetrant on top stacks the films and burns the leaf cells")}">`+hdr(t("White oil alone"),t("+ another oil or penetrant"));
  for(const x0 of [10,210]){
    s+=`<rect x="${x0}" y="88" width="180" height="7" fill="var(--wax)"/>`;
    for(let k=0;k<4;k++) s+=`<rect x="${x0+2+k*45}" y="97" width="41" height="22" rx="7" fill="var(--cell)" stroke="var(--leaf)" stroke-width="1.5"/>`;
    for(let k=0;k<7;k++) s+=`<circle cx="${x0+12+k*26}" cy="${k%2?140:132}" r="10" fill="var(--cell)" stroke="var(--leaf)" stroke-width="1.5"/>`;
  }
  s+=`<path d="M24 88Q100 66 176 88Z" fill="var(--amber)" opacity=".35"/>`;
  s+=`<path d="M220 88Q300 56 380 88Z" fill="var(--amber)" opacity=".35"/><path d="M232 80Q300 40 368 80Q300 70 232 80Z" fill="var(--drop)" opacity=".45" class="an-move" style="--fx:0px;--fy:-30px;--d:4s"/>`;
  s+=`<g class="an-glow" style="--d:4s">`;
  for(let k=0;k<4;k++) s+=`<rect x="${212+k*45}" y="97" width="41" height="22" rx="7" fill="var(--burn)"/>`;
  for(let k=1;k<6;k++) s+=`<circle cx="${222+k*26}" cy="${k%2?140:132}" r="10" fill="var(--burn)" opacity=".75"/>`;
  return s+"</g></svg>";
}
function cocktailSVG(){
  let s=`<svg class="art" viewBox="0 0 400 160" role="img" aria-label="${t("Many product bottles poured into one tank, with clumps forming at the bottom")}">`;
  const C=[["--accent-soft","--accent"],["--amber-soft","--amber"],["--surface","--ink"],["--drop-soft","--drop"]];
  [16,62,108,154,200,246,292,338].forEach((x,k)=>{ const [f,st]=C[k%4]; s+=`<g ${anim("an-move",0,-14,3,(-k*.25).toFixed(2))}>${bot(x,4,.55,f,st)}</g>`; });
  for(const x of [38,84,130,176,222,268,314,360]) s+=`<path d="M${x} 52Q${(x+200)/2} 70 200 84" stroke="var(--muted)" stroke-width="1.8" fill="none" stroke-dasharray="5 5" class="an-dash" opacity=".7"/>`;
  s+=`<rect x="140" y="84" width="120" height="72" rx="12" fill="var(--surface)" stroke="var(--ink)" stroke-width="2.5"/><rect x="143" y="100" width="114" height="53" rx="9" fill="var(--drop)" opacity=".35"/>`;
  s+=[[160,144,7],[182,148,5],[206,143,8],[232,147,6],[196,132,4],[222,128,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--burn)"/>`).join("");
  s+=`<g class="an-blink" style="animation-duration:1.6s"><path d="M290 100l16 28h-32z" fill="var(--bad)"/><text x="290" y="124" text-anchor="middle" font-size="16" font-weight="800" fill="var(--surface)">!</text></g>`;
  return s+"</svg>";
}
const SAFE_ART={burn:burnSafeSVG,builtin:builtinSVG,whiteoil:woilSafeSVG,cocktail:cocktailSVG};
/* Jar test: the five steps as pictures (a Play button walks through them, in step with the list), and
   a row of jars to compare with what you see */
function jarBody(cx,y0,w,h,inner="",lid=false){
  const x=cx-w/2;
  return `<clipPath id="jc${cx}_${y0}"><rect x="${x+3}" y="${y0+3}" width="${w-6}" height="${h-6}" rx="9"/></clipPath><g clip-path="url(#jc${cx}_${y0})">${inner}</g>`
    +`<rect x="${x}" y="${y0}" width="${w}" height="${h}" rx="12" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`
    +(lid?`<rect x="${x-3}" y="${y0-12}" width="${w+6}" height="12" rx="3" fill="var(--muted)"/>`:"")
    +`<path d="M${x+8} ${y0+12}v${h-30}" stroke="var(--surface)" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
}
const liquid=(cx,y0,w,h,top,fill="var(--drop)",op=.4)=>`<rect x="${cx-w/2}" y="${top}" width="${w}" height="${y0+h-top}" fill="${fill}" opacity="${op}"/>`;
const tick=(x,y,ok)=>ok==="ok"?`<circle cx="${x}" cy="${y}" r="11" fill="var(--good)"/><path d="M${x-5} ${y}l3.5 4l6-8" stroke="var(--surface)" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  :ok==="warn"?`<circle cx="${x}" cy="${y}" r="11" fill="var(--warn)"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="15" font-weight="800" fill="var(--surface)">!</text>`
  :`<circle cx="${x}" cy="${y}" r="11" fill="var(--bad)"/><path d="M${x-4.5} ${y-4.5}l9 9M${x+4.5} ${y-4.5}l-9 9" stroke="var(--surface)" stroke-width="2.8" stroke-linecap="round"/>`;
/* banana leaf drop test: plain water beads on the upper side (about 117°, Alayan 2026); a drop with a
   spreader flattens and runs further along the side veins. Three pairs: repeat before trusting it. */
function bananaSVG(){
  let s=`<svg class="art" viewBox="0 0 400 210" role="img" aria-label="${t("Banana leaf drop test: plain water stays a round bead; with a spreader the drop flattens and spreads along the side veins. Three pairs, to check the result repeats.")}">`;
  const LEAF="M14 100Q200 -60 386 100Q200 260 14 100z";
  s+=`<defs><clipPath id="bleaf"><path d="${LEAF}"/></clipPath></defs><path d="${LEAF}" fill="var(--leaf)"/>`;
  s+=`<g clip-path="url(#bleaf)" stroke="var(--cell)" stroke-width="1" opacity=".55">`;
  for(let x=20;x<380;x+=22) s+=`<path d="M${x} 100l52 -90M${x} 100l52 90"/>`;
  s+=`</g><path d="M14 100H386" stroke="var(--cell)" stroke-width="3"/>`;
  // each pair: a round bead of water, and the mix spread along the side veins (they run at 60° to the midrib)
  [[0,95,72],[1,205,58],[2,240,130]].forEach(([i,x,y])=>{
    s+=badge(x-24,y-20,i+1);
    s+=`<circle cx="${x}" cy="${y}" r="10" fill="var(--drop)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="${x-3}" cy="${y-4}" r="3" fill="var(--surface)" opacity=".8"/>`;
    // the mix drop starts as a round bead, then flattens along the vein (an-bead; still, it shows the spread drop); pairs one after another
    s+=`<g transform="rotate(${y<100?-60:60} ${x+44} ${y})"><ellipse class="an-bead" style="animation-delay:${i*.6}s" cx="${x+44}" cy="${y}" rx="28" ry="11" fill="var(--drop)" fill-opacity=".8" stroke="#fff" stroke-width="2" stroke-opacity=".8"/></g>`;
    /* while it is still a bead it shines like the water drop; the shine fades as it spreads (hidden when not playing) */
    s+=`<circle class="an-shine" style="animation-delay:${i*.6}s" cx="${x+41}" cy="${y-4}" r="3" fill="var(--surface)"/>`;
  });
  // key: the same marks as on the leaf
  const lw=textW(t("With the product"),13,700);
  s+=`<circle cx="28" cy="199" r="7" fill="var(--drop)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="26" cy="196" r="2" fill="var(--surface)" opacity=".8"/>
    <text x="42" y="204" font-size="13" font-weight="700" fill="var(--ink)">${t("Plain water")}</text>
    <ellipse cx="${380-lw-22}" cy="199" rx="15" ry="6" fill="var(--drop)" fill-opacity=".8" stroke="#fff" stroke-width="1.5" stroke-opacity=".8"/>
    <text x="380" y="204" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">${t("With the product")}</text>`;
  return s+`</svg>`;
}
function jarStepSVG(k){
  let s=`<svg class="art" viewBox="0 0 400 170" role="img" aria-label="${t("Jar test, step {n} of 5",{n:k+1})}">`;
  const cx=200,y0=40,w=90,h=120;
  s+=`<circle cx="26" cy="26" r="17" fill="var(--accent)"/><text x="26" y="33" text-anchor="middle" font-size="19" font-weight="800" fill="var(--on-accent)">${k+1}</text>`;
  if(k===0){   // a clear jar, and a bucket of the water you will spray
    s+=jarBody(cx,y0,w,h);
    s+=`<path d="M276 96h62l-7 62h-48z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2.5"/><path d="M280 106h54l-5 48h-44z" fill="var(--drop)" opacity=".45"/><path d="M276 96q31-34 62 0" stroke="var(--ink)" stroke-width="2.5" fill="none"/>`;
  }
  if(k===1){   // fill the 1 L jar about half full (PPP-107: 17 oz in a quart jar; VT: half full)
    s+=jarBody(cx,y0,w,h,`<g class="an-late" style="--fx:0px;--fy:60px;--d:3s;animation-iteration-count:1;animation-fill-mode:both">${liquid(cx,y0,w,h,y0+60)}</g>`);
    s+=`<path d="M${cx-w/2} ${y0+60}h-12" stroke="var(--ink)" stroke-width="2"/><text x="${cx-w/2-16}" y="${y0+65}" text-anchor="end" font-size="15" font-weight="800" fill="var(--ink)">500 mL</text>`;
    s+=`<g transform="translate(0 12) rotate(-50 310 36)"><path d="M280 10h60l-6 52h-48z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2.5"/><path d="M283 24h54l-5 36h-44z" fill="var(--drop)" opacity=".45"/></g>`;
    s+=`<path d="M268 58Q${cx+22} 52 ${cx+18} ${y0+44}" stroke="var(--drop)" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7" stroke-dasharray="10 6" class="an-dash"/>`;
  }
  if(k===2){   // one product at a time, in tank order; cap and turn over 10 times after each
    s+=`<g class="an-tip">${jarBody(cx,y0,w,h,liquid(cx,y0,w,h,y0+44,"var(--accent)",.3),true)}</g>`;
    /* turn the jar over: a drawn clockwise arrow, not the ↻ character, which some devices lack or draw much larger */
    { const yc=y0-29; s+=`<g stroke="var(--ink)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M${cx+7} ${yc}A7 7 0 1 1 ${cx} ${yc-7}"/><path d="M${cx-2} ${yc-11}l4 4l-4 4"/></g>`; }
    [[40,"--amber-soft","--amber"],[78,"--accent-soft","--accent"],[116,"--drop-soft","--drop"]].forEach(([x,f,st],i)=>{
      s+=bot(x-20,70,.5,f,st)+`<text x="${x}" y="${70+54}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">${i+1}</text>`;
      s+=`<circle cx="${x}" cy="62" r="5" fill="var(--accent)" class="an-pop" style="animation-delay:${i*.5}s"/>`; });
    s+=`<path d="M40 136H116" stroke="var(--muted)" stroke-width="2.5"/><path d="M110 130l8 6l-8 6" stroke="var(--muted)" stroke-width="2.5" fill="none"/>`;
  }
  if(k===3){   // let it stand
    s+=jarBody(cx,y0,w,h,liquid(cx,y0,w,h,y0+44,"var(--accent)",.3),true);
    s+=`<circle cx="306" cy="92" r="40" fill="var(--surface)" stroke="var(--ink)" stroke-width="3"/>`+[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>{const r=a*Math.PI/180;return `<line x1="${(306+33*Math.sin(r)).toFixed(1)}" y1="${(92-33*Math.cos(r)).toFixed(1)}" x2="${(306+37*Math.sin(r)).toFixed(1)}" y2="${(92-37*Math.cos(r)).toFixed(1)}" stroke="var(--muted)" stroke-width="2"/>`}).join("");
    s+=`<path d="M306 92V64" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round" class="an-hand"/><path d="M306 92h16" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/><circle cx="306" cy="92" r="4" fill="var(--ink)"/>`;
    s+=`<text x="306" y="152" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ink)">${t("10–15 min")}</text>`;
  }
  if(k===4){   // compare: left mixes evenly (OK); right has clumps (start again). VT BSE-351 fig. 5
    const a=120,b=290,ww=74,hh=96,yy=46;
    s+=jarBody(a,yy,ww,hh,`<rect x="${a-37}" y="${yy+30}" width="74" height="70" fill="var(--accent)" opacity=".28"/>`,true);
    s+=jarBody(b,yy,ww,hh,`<rect x="${b-37}" y="${yy+30}" width="74" height="70" fill="var(--accent)" opacity=".22"/>`+[[-18,86,9],[4,90,11],[22,84,8],[-6,72,7],[14,70,6]].map(([dx,dy,r])=>`<circle cx="${b+dx}" cy="${yy+dy}" r="${r}" fill="var(--burn)" opacity=".85"/>`).join(""),true);
    s+=tick(a,yy+hh+10,"ok")+tick(b,yy+hh+10,"bad");
  }
  return s+"</svg>";
}
const JAR_LOOKS=[["ok","Mixes evenly"],["warn","Separates, but mixes again when shaken"],["bad","Flakes"],["bad","Gel or clumps"],["bad","Oily layer that stays"],["bad","Sludge at the bottom"],["bad","Gets warm"]];
function jarLookSVG(i){
  const cx=40,y0=22,w=52,h=70;
  let inner=`<rect x="0" y="${y0+16}" width="80" height="80" fill="var(--accent)" opacity=".25"/>`;
  if(i===1) inner+=`<rect x="0" y="${y0+16}" width="80" height="16" fill="var(--amber)" opacity=".5"/>`;
  if(i===2) inner+=[[30,44],[46,52],[36,62],[50,72],[28,78],[42,82]].map(([x,y])=>`<rect x="${x-3}" y="${y}" width="7" height="3" rx="1" fill="var(--burn)" transform="rotate(${x*7} ${x} ${y})"/>`).join("");
  if(i===3) inner+=`<path d="M18 ${y0+40}q10-10 22 0t22 0v36h-44z" fill="var(--accent)" opacity=".55"/>`+[[26,78,6],[44,80,7],[54,72,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--burn)"/>`).join("");
  if(i===4) inner+=`<rect x="0" y="${y0+16}" width="80" height="13" fill="var(--amber)" opacity=".85"/>`;
  if(i===5) inner+=`<rect x="0" y="${y0+54}" width="80" height="20" fill="var(--burn)" opacity=".9"/>`;
  let s=`<svg viewBox="0 -14 80 114" aria-hidden="true">`+jarBody(cx,y0,w,h,inner,true);
  if(i===6) s+=[22,40,58].map(x=>`<path d="M${x} 6q-5-5 0-9t0-9" stroke="var(--bad)" stroke-width="2.5" fill="none" stroke-linecap="round" class="an-blink" style="animation-duration:1.6s"/>`).join("");
  return s+tick(64,y0+h-2,JAR_LOOKS[i][0])+"</svg>";
}
const jarLooks=()=>`<h4>${t("What you might see")}</h4><div class="jarlooks">${JAR_LOOKS.map(([,cap],i)=>`<figure class="rc">${jarLookSVG(i)}<figcaption>${t(cap)}</figcaption></figure>`).join("")}</div>`;
function safeCards(){
  return `<h3 class="myths-h" id="safe">${t("Mixing safely")}</h3>`+SAFE_MIX.map(x=>`<details class="card safe" id="${x.id}">
    <summary><h3>${t(x.h)}</h3></summary>
    ${SAFE_ART[x.id]?`<div class="tart">${SAFE_ART[x.id]()}</div>`:""}
    <p>${t(x.lede[0])}${c(...x.lede[1])}</p>
    ${deepBoxes(x.more)}
    ${x.go?`<a class="more" href="#types" data-go="${x.go}">${t("More: what white oil is and how to choose it")} ›</a>`:""}
  </details>`).join("");
}
function viewMix(){
  return `
  <h2>${t("Tank-mixing order & jar test")}</h2>
  <p class="lede">${t("The order products go into the tank affects whether they mix. A common sequence follows formulation type (often remembered as \"W-A-L-E-S\": wettable powders, agitate, liquid flowables, emulsifiables, surfactants and other adjuvants). Labels can specify a different order — follow them.")}${c("whitford_adj","mcmullan2000","vt_bse351")}</p>
  <div class="warnbox">${t("Mix two or more products in one tank only when every product’s label allows that mix. If a label does not allow it, spray the products separately. The order below is for mixes the labels allow.")}${c("whitford_adj")}</div>
  ${firstLastCard()}
  <details class="card fold"><summary><h3>${t("Put them in order — try it")}</h3></summary>
   <p class="small muted">${t("Tap the steps in the order you would add them.")}</p>
   <div class="note small">${t("This is the general order. An adjuvant whose own label says to add it first goes in at the start, before the pesticides: the label wins.")}</div>
   <div id="mixTank"></div>
   <div class="pool" id="pool"></div>
   <ol class="order" id="picked" style="list-style:none;padding:0"></ol>
   <div class="row" style="flex:0"><button class="btn ghost" id="mixReset" style="flex:0 0 auto">${t("Reset")}</button><button class="btn" id="mixShow" style="flex:0 0 auto">${t("Show answer")}</button></div>
   <div id="mixMsg"></div>
  </details>
  <details class="card fold" id="jarCard"><summary><h3>${t("Jar test (before any new mix)")}</h3></summary>
   <div class="tart" id="jarPic">${jarStepSVG(0)}</div>
   <div class="jarctl"><button type="button" class="btn playbtn" id="jarPlay"></button><span class="jarsteps" role="group" aria-label="${t("Jar test steps")}">${[1,2,3,4,5].map(n=>`<button type="button" class="chip" data-j="${n-1}" aria-pressed="${n===1}">${n}</button>`).join("")}</span></div>
   <ol class="small jarlist">
    <li>${t("Use a clear 1 L glass jar with a lid and the same water (or fertilizer carrier) you will spray.")}</li>
    <li>${t("Fill the jar about half full (about 500 mL) with the carrier. Scale every product to this amount, in the same ratio as in the tank.")}</li>
    <li>${t("Add each product in proportion, in the tank order above; cap and turn the jar over several times after each.")}</li>
    <li>${t("Let stand 10–15 minutes. Look for flakes, gel, oily layers, sludge or heat.")}</li>
    <li>${t("If it separates but mixes again easily when shaken, you can spray it with the agitator running the whole time. If it separates again within about 30 seconds of shaking, or it clumps or gels, start again with a compatibility agent, or do not mix these products.")}${c("uaex_fsa2166","grdc_jar")}</li>
   </ol>
   ${jarLooks()}
   <p class="small muted">${c("whitford_adj","dipel2010","vt_bse351","mcmullan2000")}</p>
  </details>
  <details class="card fold" id="leafTest"><summary><h3>${t("Banana leaf drop test: does a spreader spread?")}</h3></summary>
   <p class="small">${t("A product sold as a spreader should make spray spread over a waxy leaf instead of beading. You can check this on a banana leaf: plain water stays a round bead on its upper side.")}${c("alayan2026","uga_b1319")}</p>
   <div class="tart leafpic" id="leafPic">${bananaSVG()}</div>
   <div class="jarctl"><button type="button" class="btn playbtn" id="leafPlay"></button></div>
   <ol class="small jarlist">
    <li>${t("Pick a clean, healthy, fully opened young banana leaf. Test its upper side, and do not wipe or wash it first.")}</li>
    <li>${t("In a clean bottle, mix the product with the water you spray with, at the label rate. No pesticide. For a rate per 20 L, divide by 20 for each litre: 5–10 mL per 20 L is 0.25–0.5 mL per litre.")}</li>
    <li>${t("With the same dropper or straw, put one drop of plain water and one drop of the mix side by side, about a hand apart.")}</li>
    <li>${t("Watch for one minute. Plain water stays a round bead. A spreader flattens the drop; a strong one, such as an organosilicone, spreads it into a thin film.")}</li>
    <li>${t("Repeat with at least three pairs, on different parts of the leaf and on a second leaf. Spray spreads faster along the side veins of a banana leaf, so compare every pair in the same direction. Trust the result only if all the pairs agree.")}</li>
    <li>${t("To see coverage, spray one half of a leaf with plain water and the other half with the mix, with your own sprayer. Water leaves separate beads; a working spreader leaves an even, thin wet film.")}</li>
   </ol>
   <div class="okbox">${t("If the mix beads like plain water, the product is not working as a spreader at this rate, whatever the label claims. If it spreads, the product contains something that lowers surface tension.")}${c("uga_b1319")}</div>
   <div class="cautionbox">${t("This test shows spreading only. It cannot show whether the product helps the pesticide get into the leaf, makes it rainfast, is safe for the crop, or is organic. More spreading is not better: use the label rate. Too much surfactant can injure plants, and organosilicones can damage plants in hot weather.")}${c("uga_b1319")}</div>
   <p class="small muted">${t("Wash your hands afterwards, and keep the dropper for farm use only.")}</p>
  </details>
  ${safeCards()}
  <a class="card mythlink" href="#overview" data-to="myths"><b>${t("Common myths")}</b><span class="small muted">${t("Organosilicone as fertilizer, dish soap, lecithin as plant food, drone spraying as ULV: see the Overview")}</span><span class="go" aria-hidden="true">›</span></a>
  <div class="warnbox">${t("Wear the PPE on the label while mixing. Never mix concentrates together without water.")}</div>`;
}
let picked=[], shuffled=null, stRaf=0, jarTimer=0, jarStep=0;
function renderMix(){
  const pool=$("#pool"); if(!pool) return;
  if(!shuffled){ shuffled=[...ORDER.keys()]; for(let i=shuffled.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]]; } }
  pool.innerHTML=shuffled.filter(i=>!picked.includes(i)).map(i=>`<button class="chip" data-i="${i}">${t(ORDER[i][0])}</button>`).join("");
  $("#picked").innerHTML=picked.map((i,k)=>`<li><span class="n">${k+1}</span><span>${t(ORDER[i][0])}${ORDER[i][1]?`<br><span class="small muted">${t(ORDER[i][1])}</span>`:""}</span><span style="margin-left:auto">${inPlace(i,k)?"✅":"↺"}</span></li>`).join("");
  $("#mixTank").innerHTML=tankSVG();
  const msg=$("#mixMsg");
  if(picked.length===ORDER.length){ const ok=picked.filter((i,k)=>inPlace(i,k)).length;
    msg.innerHTML=`<div class="${ok===ORDER.length?"okbox":"note"}">${t("{ok} of {n} in the usual position.",{ok,n:ORDER.length})} ${ok<ORDER.length?t("Rows with ↺ are out of the usual order."):t("Well done!")}</div>`; }
  else msg.innerHTML="";
  annotate($("#picked")); annotate($("#mixMsg"));
}

