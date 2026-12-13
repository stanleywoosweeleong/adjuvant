/* Overview tab pictures: the journey from tank to leaf, the types tree, the surface-tension drop */
/* Overview: one droplet from the tank to inside the leaf, numbered where adjuvants help.
   2 sits by the drifting droplets; 4 sits on the leaf where the rain lands. */
function journeySVG(){
  const nz=[138,48];   // nozzle tip
  let s=`<svg class="art hero" viewBox="0 0 400 200" role="img" aria-label="${t("A spray droplet’s trip from the tank to inside the leaf, with the five places adjuvants help")}">`;
  for(const [y,x1,x2] of [[70,196,300],[84,222,336],[98,252,346]]) s+=`<path d="M${x1} ${y}H${x2}" stroke="var(--muted)" stroke-width="2" stroke-linecap="round" stroke-dasharray="10 8" class="an-dash" opacity=".7"/><path d="M${x2-6} ${y-5}l7 5l-7 5" stroke="var(--muted)" stroke-width="2" fill="none" opacity=".7"/>`;
  s+=cloud(296,6,72,34)+rainLines([312,325,338,351],46,10,84,1.1);
  s+=`<path d="M172 162Q284 112 396 150Q284 196 172 162Z" fill="var(--leaf)"/><path d="M172 162Q284 152 396 150" stroke="var(--cell)" stroke-width="1.5" fill="none" opacity=".7"/>`;
  s+=`<path d="M136 46L194 152L262 140Z" fill="var(--drop)" opacity=".13"/>`;
  s+=`<rect x="30" y="90" width="20" height="9" rx="2" fill="var(--ink)"/><rect x="14" y="98" width="52" height="82" rx="10" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><rect x="18" y="124" width="44" height="52" rx="7" fill="var(--drop)" opacity=".45"/>`;
  s+=`<path d="M64 118C98 118 92 64 126 44" stroke="var(--muted)" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M122 38l11-7l7 11l-11 7z" fill="var(--ink)"/>`;
  [[205,147,0],[226,140,-.6],[248,135,-1.2]].forEach(([x,y,dl])=>s+=`<circle cx="${x}" cy="${y}" r="3.6" fill="var(--drop)" ${anim("an-fall",nz[0]-x,nz[1]-y,1.8,dl)}/>`);
  [[393,104,-.3],[384,118,-1.3]].forEach(([x,y,dl])=>s+=`<circle cx="${x}" cy="${y}" r="2" fill="var(--drop)" ${anim("an-fall",nz[0]-x,nz[1]-y,2.6,dl)}/>`);
  s+=`<path d="M218 141A10 10 0 0 1 238 141Z" fill="var(--drop)" class="an-spread"/>`;
  s+=`<path d="M334 139A7 7 0 0 1 348 139Z" fill="var(--drop)" opacity=".85"/>`;   // 4: a drop on the leaf, under the rain
  [[296,-0],[306,-1.5]].forEach(([x,dl])=>s+=`<circle cx="${x}" cy="164" r="3.2" fill="var(--amber)" stroke="var(--surface)" ${anim("an-move",0,-26,3,dl)}/>`);
  s+=`<path d="M318 140v20m-5-6l5 7l5-7" stroke="var(--surface)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s+=badge(40,150,1)+badge(372,100,2)+badge(254,112,3)+badge(362,152,4)+badge(318,188,5);
  return s+"</svg>";
}
function journeyCard(){
  const L=(n,h,txt,ids)=>`<li><span class="jn">${n}</span><span><b>${t(h)}.</b> ${t(txt)} ${ids.map(id=>`<a class="more" href="#types" data-go="${id}">${typeName(id)} ›</a>`).join(" · ")}</span></li>`;
  return `<div class="card">
    <h3>${t("From tank to leaf: where adjuvants help")}</h3>
    <p class="small muted">${t("Follow one droplet. At each number something can go wrong, and a different kind of adjuvant fixes it.")}</p>
    ${journeySVG()}
    <ol class="jlist small">
      ${L(1,"In the tank","Hard water or the wrong pH can weaken some pesticides.",["wc","ph"])}
      ${L(2,"In the air","Fine droplets drift away on the wind.",["dra"])}
      ${L(3,"Landing","Droplets bounce off or bead up on waxy leaves.",["nis","oss"])}
      ${L(4,"On the leaf","Droplets dry too fast, or rain washes them off.",["hum","dep"])}
      ${L(5,"Into the leaf","The waxy surface keeps out products that must get inside the leaf.",["coc","mso"])}
    </ol></div>`;
}


/* On a phone the wide chart becomes a tree that reads from top to bottom, so nothing needs
   sideways scrolling. Same boxes, same links. */
function treeList(){
  const n=(txt,cls,id)=>id?`<button type="button" class="tbox ${cls}" data-go="${id}">${txt} <span aria-hidden="true">›</span></button>`:`<span class="tbox ${cls}">${txt}</span>`;
  const note=x=>`<span class="tnote">${x}</span>`;
  const kids=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
  const row=a=>`<div class="trow">${a.join("")}</div>`;
  return `<div class="tlist">${n(t("Adjuvants"),"drop")}`+kids([
    n(t("Activators"),"accent")+kids([
      n(t("Surfactants"),"accent")+row([n(ab("NIS"),"accent","nis"),n(ab("OSS"),"accent","oss"),n(t("Cationic"),"accent","cat"),n(t("Anionic"),"accent","ani")]),
      n(t("Oils"),"accent")+row([n(ab("COC"),"accent","coc"),n(ab("MSO"),"accent","mso"),n(t("White oil"),"accent","woil")]),
      n(t("N-fertilizer"),"accent","ams")]),
    n(t("Utility"),"amber")+kids([
      n(t("Water cond."),"amber","wc")+note(t("AMS, chelators, buffers")),
      n(t("Drift / VRA"),"amber","dra"),
      n(t("Deposition"),"amber","dep")+note(t("stickers, humectants")),
      n(t("Others"),"amber","def")+note(t("defoamers, compatibility, UV, markers"))])])+`</div>`;
}
function treeSVG(){
  const W=760,H=300;
  const node=(x,y,w,txt,cls,id)=>`<g class="tn" ${id?`data-go="${id}" style="cursor:pointer"`:""}><rect x="${x}" y="${y}" width="${w}" height="34" rx="9" fill="var(--${cls}-soft)" stroke="var(--${cls})"/><text x="${x+w/2}" y="${y+22}" text-anchor="middle" font-size="${(()=>{let f=13; while(f>11&&textW(txt,f,700)>w-12) f-=.5; return f;})()}" font-weight="700" fill="var(--ink)">${txt}</text></g>`;
  const line=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} C ${x1} ${(y1+y2)/2}, ${x2} ${(y1+y2)/2}, ${x2} ${y2}" stroke="var(--line)" stroke-width="2" fill="none"/>`;
  let s=`<div class="treewrap"><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${t("Adjuvant classification tree")}" style="max-height:340px">`;
  s+=line(380,44,190,90)+line(380,44,570,90);
  for(let i=0;i<3;i++) s+=line(190,124,70+i*120,170);
  for(let i=0;i<4;i++) s+=line(570,124,420+i*100,170);
  [27,77,134,198].forEach(x=>{s+=line(70,204,x,250)});
  s+=node(300,10,160,t("Adjuvants"),"drop");
  s+=node(110,90,160,t("Activators"),"accent");
  s+=node(490,90,160,t("Utility"),"amber");
  s+=node(15,170,110,t("Surfactants"),"accent");
  s+=node(135,170,110,t("Oils"),"accent","coc");
  s+=node(255,170,110,t("N-fertilizer"),"accent","ams");
  s+=node(372,170,96,t("Water cond."),"amber","wc");
  s+=node(472,170,96,t("Drift / VRA"),"amber","dra");
  s+=node(572,170,96,t("Deposition"),"amber","dep");
  s+=node(672,170,84,t("Others"),"amber","def");
  s+=node(4,250,46,ab("NIS"),"accent","nis")+node(54,250,46,ab("OSS"),"accent","oss")+node(104,250,60,t("Cationic"),"accent","cat")+node(168,250,60,t("Anionic"),"accent","ani");
  // examples: each note hangs from its own box (Oils gets a branch, since the surfactant lines fill the space under it)
  s+=line(190,204,250,256)+`<text x="240" y="271" font-size="12" fill="var(--muted)">${t("COC · MSO · white oil")}</text>`;
  const note=(cx,w,txt)=>wrapLines(txt,12,400,w+6).map((l,i)=>`<text x="${cx}" y="${222+i*15}" text-anchor="middle" font-size="12" fill="var(--muted)">${l}</text>`).join("");
  s+=note(420,96,t("AMS, chelators, buffers"))+note(620,96,t("stickers, humectants"))+note(714,84,t("defoamers, compatibility, UV, markers"));
  return s+"</svg></div>";
}

function dropSVG(st){
  // map surface tension 72→angle 110°, 20→angle 10°: a drawing aid only, so the label shows no angle
  const shape=st=>{ const a=(10+(st-20)/(72-20)*100)*Math.PI/180, R=Math.sqrt(4200/(a-Math.sin(a)*Math.cos(a)));   // same drop volume (area) at every tension
    return {a,R,w:R*Math.sin(a)}; };
  const {a,R,w}=shape(st), W0=shape(72).w, k=Math.max(0,(w-W0)/(shape(20).w-W0));   // k: 0 bead … 1 flat
  const cx=200, base=120;
  const arc=(w,R,large)=>`M ${(cx-w).toFixed(1)} ${base} A ${R.toFixed(1)} ${R.toFixed(1)} 0 ${large} 1 ${(cx+w).toFixed(1)} ${base} Z`;
  const path=arc(w,R,a>Math.PI/2?1:0);
  /* surfactant molecules sit at the drop's surface: round head in the water, tail out in the air */
  const cy=base+R*Math.cos(a), nm=Math.round((72-st)/52*14);
  let pins="";
  for(let i=0;i<nm;i++){ const f=-a*.88+2*a*.88*(i+.5)/nm, sx=Math.sin(f), cyy=-Math.cos(f);
    const hx=cx+(R-3)*sx, hy=cy+(R-3)*cyy;
    pins+=`<line x1="${hx.toFixed(1)}" y1="${hy.toFixed(1)}" x2="${(hx+9*sx).toFixed(1)}" y2="${(hy+9*cyy).toFixed(1)}" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="2.8" fill="var(--accent)"/>`; }
  const label = st>=60?t("Beads up — poor coverage"):st>=35?t("Spreads a little"):st>=26?t("Spreads well (typical NIS/oil)"):t("Super-spreads (organosilicone)");
  const tone = st>=60?"var(--bad)":st>=35?"var(--warn)":"var(--good)";
  /* what to compare: the plain-water bead stays as a dashed outline, and a bar under the leaf shows how wide the drop wets
     (no number: the shapes are a teaching sketch, not measurements) */
  const ghost = st<71 ? `<path d="${arc(W0,shape(72).R,1)}" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 4" opacity=".55"/>` : "";
  const bar = `<g stroke="${tone}" stroke-width="3" stroke-linecap="round"><line x1="${(cx-w).toFixed(1)}" y1="166" x2="${(cx+w).toFixed(1)}" y2="166"/><line x1="${(cx-w).toFixed(1)}" y1="160" x2="${(cx-w).toFixed(1)}" y2="172"/><line x1="${(cx+w).toFixed(1)}" y1="160" x2="${(cx+w).toFixed(1)}" y2="172"/></g>`;
  /* top view: a banana-like leaf with parallel side veins; the wet patch grows and stretches along the veins */
  const VA=73.4, tx=200, ty=88, along=9+53*k, across=9+33*k;   /* a small bead grows to a patch about 25× its area */
  let veins=""; for(let x=40;x<=440;x+=26) veins+=`M${x} 158L${x-40} 24`;
  const top=`<clipPath id="tleaf"><rect x="14" y="24" width="372" height="134" rx="14"/></clipPath>
   <rect x="14" y="24" width="372" height="134" rx="14" fill="var(--leaf)"/>
   <g clip-path="url(#tleaf)"><path d="${veins}" stroke="var(--cell)" stroke-width="1.5" opacity=".5" fill="none"/>
    <rect x="0" y="150" width="400" height="10" fill="var(--wax)"/>
    ${st<71?`<circle cx="${tx}" cy="${ty}" r="9" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 4" opacity=".55"/>`:""}
    <ellipse cx="${tx}" cy="${ty}" rx="${along.toFixed(1)}" ry="${across.toFixed(1)}" transform="rotate(${VA} ${tx} ${ty})" fill="var(--drop)" fill-opacity=".8" stroke="#fff" stroke-width="2.5" stroke-opacity=".8"/>
    ${k<.6?`<ellipse cx="${tx-3}" cy="${ty-3}" rx="${(3.5*(1-k)**2).toFixed(1)}" ry="${(2.4*(1-k)**2).toFixed(1)}" fill="#fff" opacity=".85"/>`:""}</g>`;
  return `<svg class="art" viewBox="0 0 400 352" style="max-width:520px" role="img" aria-label="${t("A drop on a leaf, seen from above and from the side")}">
   <text x="14" y="17" font-size="15" font-weight="700" fill="var(--muted)">${t("What you see on the leaf")}</text>
   ${top}
   <text x="14" y="184" font-size="15" font-weight="700" fill="var(--muted)">${t("Side view: why")}</text>
   <g transform="translate(30,149.5) scale(.85)">
    <path d="M10 126 L390 126 L390 148 Q200 160 10 148Z" fill="var(--leaf)"/><rect x="10" y="119" width="380" height="7" fill="var(--wax)"/>
    ${ghost}<path d="${path}" fill="var(--drop)" fill-opacity=".75"/>${pins}${bar}
   </g>
   <text x="200" y="322" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${Math.round(st)} mN/m</text>
   <text x="200" y="344" text-anchor="middle" font-size="14" font-weight="700" fill="${tone}">${label}</text>
  </svg>`;
}
