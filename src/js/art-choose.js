/* Choose tab: a picture of the answers (crop and stage, pest, weather, sprayer, water) and of what goes in the tank */
/* Choose tab: the answer as a recipe, read left to right with a caption under each picture:
   water + your product + the adjuvants that usually fit = sprayer → crop */
function prodIcon(p){   // a product bottle with a symbol for what it is
  const k=prodKind(p), fungi=FUNGI.includes(p);
  let sym=k==="herb"?`<path d="M34 62l-4-14M40 62v-18M46 62l4-14" stroke="var(--leaf)" stroke-width="3" stroke-linecap="round"/>`
    :fungi?`<circle cx="34" cy="50" r="5" fill="var(--burn)"/><circle cx="46" cy="56" r="4" fill="var(--burn)"/><circle cx="44" cy="44" r="3" fill="var(--burn)"/>`
    :k==="pest"?`<ellipse cx="40" cy="52" rx="8" ry="6" fill="var(--ink)"/><path d="M33 47l-5-4M47 47l5-4M32 53h-6M48 53h6M33 58l-5 4M47 58l5 4" stroke="var(--ink)" stroke-width="2"/>`
    :`<path d="M40 64Q26 52 40 40Q54 52 40 64Z" fill="var(--leaf)"/>`;
  return `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="${BOTTLE}" fill="var(--surface)" stroke="var(--ink)" stroke-width="2.5"/><rect x="28" y="8" width="24" height="7" rx="2" fill="var(--ink)"/>${sym}</svg>`;
}
function adjIcon(T){
  const act=T.cls==="act", c=act?"--accent":"--amber";
  return `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="${BOTTLE}" fill="var(${c}-soft)" stroke="var(${c})" stroke-width="2.5"/><rect x="28" y="8" width="24" height="7" rx="2" fill="var(${c})"/><text x="40" y="57" text-anchor="middle" font-size="${T.ic.length>3?12:15}" font-weight="800" fill="var(${act?"--accent":"--amber-ink"})">${T.ic}</text></svg>`;
}
function waterIcon(q){
  let s=`<svg viewBox="0 0 80 80" aria-hidden="true"><clipPath id="wclip"><path d="M16 12h48v54a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6z"/></clipPath>`;
  s+=`<g clip-path="url(#wclip)"><path class="an-wave" d="M-4 30q6-4 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0v44H-4z" fill="var(--drop)" opacity=".45"/></g>`;
  s+=`<path d="M14 10h52v56a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
  if(q.qHard==="hard") [[28,56],[50,62],[42,44]].forEach(([x,y])=>s+=ion(x,y,8,"Ca","amber",true));
  return s+"</svg>";
}
function sprayerIcon(q){
  if(q.qApp==="uav") return `<svg viewBox="0 0 80 80" aria-hidden="true"><line x1="8" y1="28" x2="72" y2="28" stroke="var(--ink)" stroke-width="3"/><rect x="26" y="22" width="28" height="12" rx="5" fill="var(--ink)"/>${[8,72].map(x=>`<g class="an-flip"><ellipse cx="${x}" cy="22" rx="12" ry="2.5" fill="var(--muted)"/></g>`).join("")}<path d="M34 36L22 70H58L46 36Z" fill="var(--drop)" opacity=".35"/></svg>`;
  return `<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="28" cy="14" r="7" fill="var(--ink)"/><path d="M28 22v28M28 50l-7 24M28 50l7 24M28 30l22 6" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><rect x="10" y="22" width="13" height="24" rx="4" fill="var(--accent)"/><path d="M50 36L70 28" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/><path d="M70 28L78 22L79 44Z" fill="var(--drop)" opacity=".4"/></svg>`;
}
function cropIcon(q,D){
  const p=q.qProd, kind=prodKind(p), herb=kind==="herb", st=q.qStage, burn=D.length>0;
  let s=`<svg viewBox="62 0 180 170" aria-hidden="true"><rect x="62" y="164" width="180" height="6" rx="3" fill="var(--sunk)"/>`;
  if(q.qWx==="dry") s+=`<circle cx="222" cy="24" r="12" fill="var(--amber)"/>`+[0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180;return `<line x1="${(222+16*Math.cos(r)).toFixed(1)}" y1="${(24+16*Math.sin(r)).toFixed(1)}" x2="${(222+22*Math.cos(r)).toFixed(1)}" y2="${(24+22*Math.sin(r)).toFixed(1)}" stroke="var(--amber)" stroke-width="3" stroke-linecap="round"/>`}).join("");
  if(q.qRain==="soon"||q.qRain==="now") s+=cloud(78,0,96,26)+rainLines([96,114,132,150],28,8,20,1);
  // crop (or weeds for a herbicide), centred at x=140 on the ground
  const cx=140, g=164, young=st==="flush", flower=st==="flower", fruit=st==="fruit";
  const spots=[];   // where pests or disease spots go: [x,y]
  if(herb){
    for(const x of [100,124,150,176]) s+=`<path d="M${x} ${g}l-8-30M${x} ${g}l0-36M${x} ${g}l8-30" stroke="var(--leaf)" stroke-width="3.5" stroke-linecap="round"/>`;
    s+=`<path d="M136 ${g}q-18-10-20-28q18 4 20 28zM136 ${g}q18-10 20-28q-18 4-20 28z" fill="var(--leaf)"/>`;
    if(q.qWeed==="wax") s+=`<path d="M122 132l4 6M150 132l-4 6" stroke="var(--surface)" stroke-width="2" stroke-linecap="round"/>`;
  } else if(q.qCrop==="durian"){
    s+=`<rect x="${cx-6}" y="96" width="12" height="${g-96}" fill="var(--burn)"/><ellipse cx="${cx}" cy="80" rx="62" ry="38" fill="var(--leaf)"/><ellipse cx="${cx-30}" cy="72" rx="26" ry="18" fill="var(--leaf)"/><ellipse cx="${cx+28}" cy="70" rx="26" ry="18" fill="var(--leaf)"/>`;
    if(young) for(const [x,y] of [[-40,50],[-10,44],[20,46],[46,56]]) s+=`<ellipse cx="${cx+x}" cy="${y}" rx="9" ry="5" fill="var(--wax)"/>`;
    if(flower) for(const x of [-40,-20,10,34,50]) s+=`<circle cx="${cx+x}" cy="114" r="4" fill="var(--surface)" stroke="var(--amber)" stroke-width="1.5"/>`;
    if(fruit) for(const x of [-34,20,44]) s+=`<circle cx="${cx+x}" cy="116" r="9" fill="var(--wax)" stroke="var(--leaf)" stroke-width="3" stroke-dasharray="2 2"/>`;
    spots.push([cx-40,q.qWhere==="under"?116:60],[cx+10,q.qWhere==="under"?118:52],[cx+44,q.qWhere==="canopy"?84:66]);
  } else if(q.qCrop==="palm"){
    s+=`<path d="M${cx-8} ${g}L${cx-4} 80H${cx+4}L${cx+8} ${g}Z" fill="var(--burn)"/>`;
    for(const [dx,dy] of [[-70,20],[-56,-10],[-24,-32],[24,-32],[56,-10],[70,20]]) s+=`<path d="M${cx} 78Q${cx+dx*.5} ${78+dy-26} ${cx+dx} ${78+dy}" stroke="var(--leaf)" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    if(young) s+=`<path d="M${cx} 78V36" stroke="var(--wax)" stroke-width="5" stroke-linecap="round"/>`;
    if(fruit||flower) s+=`<ellipse cx="${cx}" cy="90" rx="12" ry="9" fill="${fruit?"var(--amber)":"var(--wax)"}"/>`;
    spots.push([cx-40,q.qWhere==="under"?74:56],[cx+30,q.qWhere==="under"?72:52],[cx+56,74]);
  } else if(q.qCrop==="paddy"){
    for(const x of [92,122,152,182]){ s+=`<path d="M${x} ${g}l-10-44M${x} ${g}l0-52M${x} ${g}l10-44" stroke="var(--leaf)" stroke-width="3" stroke-linecap="round"/>`;
      if(flower||fruit) s+=`<path d="M${x} ${g-52}q10 2 14 14" stroke="var(--amber)" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="3 2"/>`; }
    spots.push([112,q.qWhere==="under"?150:124],[142,q.qWhere==="under"?152:118],[172,132]);
  } else {   // chilli, vegetables and other crops: a low bush
    s+=`<path d="M${cx} ${g}V96" stroke="var(--leaf)" stroke-width="4"/>`;
    for(const [x,y] of [[-30,118],[30,116],[-24,96],[24,94],[0,84],[-40,138],[40,136]]) s+=`<ellipse cx="${cx+x}" cy="${y}" rx="18" ry="9" fill="${young&&y<100?"var(--wax)":"var(--leaf)"}" transform="rotate(${x<0?-20:20} ${cx+x} ${y})"/>`;
    if(flower) for(const x of [-14,12,34]) s+=`<circle cx="${cx+x}" cy="128" r="4" fill="var(--surface)" stroke="var(--amber)" stroke-width="1.5"/>`;
    if(fruit) for(const x of [-16,10,30]) s+=`<path d="M${cx+x} 124q3 14 -2 22" stroke="${q.qCrop==="chilli"?"var(--bad)":"var(--amber)"}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    spots.push([cx-30,q.qWhere==="under"?126:110],[cx+24,q.qWhere==="under"?124:88],[cx+38,130]);
  }
  if(burn) s+=`<g class="an-blink" style="animation-duration:1.6s"><path d="M${cx+80} 112l15 26h-30z" fill="var(--bad)"/><text x="${cx+80}" y="134" text-anchor="middle" font-size="15" font-weight="800" fill="var(--surface)">!</text></g>`;
  if(!herb){
    if(kind==="pest") spots.forEach(([x,y])=>s+=`<g class="an-bob"><ellipse cx="${x}" cy="${y}" rx="4.5" ry="3" fill="var(--ink)"/><path d="M${x-3} ${y+2}l-3 3M${x+3} ${y+2}l3 3M${x} ${y-3}l0-3" stroke="var(--ink)" stroke-width="1.2"/></g>`);
    if(FUNGI.includes(p)) spots.forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="5" fill="var(--burn)" stroke="var(--wax)" stroke-width="1.5"/>`);
  }
  return s+"</svg>";
}
const PROD_SHORT={ins_c:"Insecticide",ins_s:"Insecticide",mite:"Miticide",oil:"White oil",bio:"Biological",ff:"Foliar fertilizer",bs:"Biostimulant"};
function chooseRecipe(q,R,D){
  const p=q.qProd, kind=prodKind(p), herb=kind==="herb";
  const fig=(svg,cap,cls="")=>`<figure class="rc ${cls}">${svg}<figcaption>${cap}</figcaption></figure>`;
  const op=x=>`<span class="op" aria-hidden="true">${x}</span>`;
  const main=s=>s.replace(/\s*[（(].*[)）]$/,"");
  const water=t(q.qHard==="hard"?"Hard water":"Water")+(q.qPh==="alk"?` · pH > ${PH_ALK}`:q.qPh==="acid"?` · pH < ${PH_ACID}`:"");
  const prod=t(PROD_SHORT[p]||(herb?"Herbicide":"Fungicide"));
  const stage=QUESTIONS.find(x=>x[0]==="qStage")[2].find(o=>o[0]===q.qStage);
  const cropName=herb?t("Weeds"):t(qOpts(QUESTIONS.find(x=>x[0]==="qCrop")[2]).find(o=>o[0]===q.qCrop)[1])+(stage?" · "+t(stage[1]).toLowerCase():"");
  /* the adjuvants are options that may fit, each one only if the label allows it: they sit together in a
     dashed box, not joined with "+", so the picture does not read as "add all of these" */
  let h=`<h3>${t("Your spray, and adjuvants that may fit")}</h3><div class="recipe"><div class="rrow">`;
  h+=fig(waterIcon(q),water)+op("+")+fig(prodIcon(p),prod);
  /* the same two groups as the list below: "Usually fits", and apart from it, in an amber box, "Only if your
     label names it" (a farmer reading only the picture must not take those as ordinary choices) */
  const box=(list,lab,cls)=>list.length?`<div class="maybe ${cls}"><span class="mlab"><span aria-hidden="true">+ </span>${t(lab)}</span><div class="mrow">`+list.map(r=>{ const T=TYPES.find(x=>x.id===r.id); return fig(adjIcon(T),`<b>${main(t(T.name))}</b>`,"adj"); }).join("")+`</div></div>`:"";
  h+=R.length?`<div class="maybes">`+box(R.filter(r=>!r.lab),"Usually fits","")+box(R.filter(r=>r.lab),"Only if your label names it","labonly")+`</div>`
    :op("+")+fig(`<svg viewBox="0 0 80 80" aria-hidden="true"><path d="${BOTTLE}" fill="none" stroke="var(--muted)" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M20 20L60 70" stroke="var(--muted)" stroke-width="3"/></svg>`,t("No extra adjuvant"));
  h+=`</div><span class="op down" aria-hidden="true">↓</span><div class="rrow">`+fig(sprayerIcon(q),t(q.qApp==="uav"?"Drone (UAV), low volume":"Ground boom / knapsack"));
  h+=op("→")+fig(cropIcon(q,D),cropName+(D.length?`<br><b class="burnt">⚠ ${t("Risk of leaf burn")}</b>`:""),"crop");
  return h+"</div></div>";
}
