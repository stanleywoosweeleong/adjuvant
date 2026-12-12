/* Compare tab pictures (shown as switchable scenes, see art-scenes.js) */
/* Compare: three "see it happen" scenes with a switch each */
function driftSVG(i){
  let s=`<svg class="art" viewBox="0 0 400 170" role="img" aria-label="${t("Spray boom over a crop with wind blowing toward a house")}">`;
  for(const [y,x1,x2] of [[46,226,318],[62,250,340]]) s+=`<path d="M${x1} ${y}H${x2}" stroke="var(--muted)" stroke-width="2" stroke-linecap="round" stroke-dasharray="10 8" class="an-dash" opacity=".7"/><path d="M${x2-6} ${y-5}l7 5l-7 5" stroke="var(--muted)" stroke-width="2" fill="none" opacity=".7"/>`;
  s+=`<text x="226" y="34" font-size="13" font-weight="700" fill="var(--muted)">${t("Wind")}</text>`;
  s+=`<rect x="0" y="150" width="400" height="20" fill="var(--sunk)"/>`;
  for(let x=18;x<=210;x+=24) s+=`<path d="M${x-9} 151Q${x} 124 ${x+9} 151Z" fill="var(--leaf)"/>`;
  s+=`<path d="M318 128l22-18l22 18Z" fill="var(--muted)"/><rect x="322" y="127" width="36" height="24" fill="var(--surface)" stroke="var(--muted)" stroke-width="2"/><rect x="334" y="137" width="11" height="14" fill="var(--muted)"/>`;
  s+=`<line x1="20" y1="22" x2="206" y2="22" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>`;
  const nzs=[40,92,144,196];
  nzs.forEach(x=>s+=`<path d="M${x-5} 22h10l-3 8h-4z" fill="var(--ink)"/>`);
  let k=0;
  if(i===0){
    const ends=[[44,146],[98,146],[150,146],[202,146],[60,146],[120,146],[170,146],[226,140],[250,118],[272,132],[296,104],[318,120],[340,98],[364,114],[386,92],[300,140],[350,140],[392,128]];
    ends.forEach(([x,y])=>{ const n=nzs[k%4]; s+=`<circle cx="${x}" cy="${y}" r="1.9" fill="var(--drop)" ${anim("an-fall",n-x,32-y,2.6+(k%3)*.4,(-k*.37).toFixed(2))}/>`; k++; });
  } else {
    nzs.forEach(n=>[-6,4,12].forEach(o=>{ const x=n+o+4,y=146; s+=`<circle cx="${x}" cy="${y}" r="3.4" fill="var(--drop)" ${anim("an-fall",n-x,32-y,1.3,(-k*.29).toFixed(2))}/>`; k++; }));
  }
  return s+"</svg>";
}

/* On the leaf: one cut-away leaf, drawn the same way for every effect so they compare at a glance.
   mode: plain | spread | oss | pen | stick | hum | burn */
const FX=["plain","spread","oss","pen","stick","hum","burn"];
function leafFx(mode){
  let s=`<svg class="art" viewBox="0 0 400 170" role="img" aria-label="${t("Cut-away of a leaf: a droplet on the wax layer, with leaf cells below")}">`;
  s+=`<text x="6" y="68" font-size="15" font-weight="700" fill="var(--muted)">${t("Wax layer")}</text>`;
  const sun=(x,y)=>`<g class="an-spin"><circle cx="${x}" cy="${y}" r="10" fill="var(--amber)"/>${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${(x+15*Math.cos(r)).toFixed(1)}" y1="${(y+15*Math.sin(r)).toFixed(1)}" x2="${(x+21*Math.cos(r)).toFixed(1)}" y2="${(y+21*Math.sin(r)).toFixed(1)}" stroke="var(--amber)" stroke-width="2.5" stroke-linecap="round"/>`}).join("")}</g>`;
  if(mode==="burn"||mode==="hum") s+=sun(372,28);
  if(mode==="stick") s+=cloud(150,0,190,34)+rainLines([180,206,232,258,284,310],40,10,26,.8);
  // wax: broken under the film when too strong; a pore (stoma) for the super-spreader
  const pore=mode==="oss";
  if(mode==="burn") s+=`<rect x="0" y="76" width="96" height="10" fill="var(--wax)"/><rect x="304" y="76" width="96" height="10" fill="var(--wax)"/>${[110,150,196,240,280].map(x=>`<rect x="${x}" y="79" width="16" height="5" rx="2" fill="var(--wax)"/>`).join("")}`;
  else if(pore) s+=`<rect x="0" y="76" width="284" height="10" fill="var(--wax)"/><rect x="316" y="76" width="84" height="10" fill="var(--wax)"/>`;
  else s+=`<rect x="0" y="76" width="400" height="10" fill="var(--wax)"${mode==="pen"?` opacity=".75"`:""}/>`;
  for(let k=0;k<8;k++){ if(pore&&k===6) continue; s+=`<rect x="${3+k*50}" y="88" width="45" height="26" rx="8" fill="var(--cell)" stroke="var(--leaf)" stroke-width="1.5"/>`; }
  if(pore) s+=`<ellipse cx="289" cy="100" rx="9" ry="14" fill="var(--leaf)"/><ellipse cx="311" cy="100" rx="9" ry="14" fill="var(--leaf)"/><ellipse cx="300" cy="134" rx="30" ry="12" fill="var(--sunk)"/>`;
  for(let k=0;k<16;k++){ const x=12+k*25.3; if(pore&&x>270&&x<330) continue; s+=`<circle cx="${x}" cy="${k%2?152:131}" r="11" fill="var(--cell)" stroke="var(--leaf)" stroke-width="1.5"/>`; }
  if(mode==="burn"){
    s+=`<g class="an-glow" style="--d:5s">`;
    for(let k=2;k<6;k++) s+=`<rect x="${3+k*50}" y="88" width="45" height="26" rx="8" fill="var(--burn)"/>`;
    for(let k=4;k<12;k++) s+=`<circle cx="${12+k*25.3}" cy="${k%2?152:131}" r="11" fill="var(--burn)" opacity="${k%2?.6:.9}"/>`;
    s+=`</g>`;
  }
  const dot=(x,y,extra="")=>`<circle cx="${x}" cy="${y}" r="3.6" fill="var(--accent)" ${extra}/>`;
  const goIn=(list,fromX,fromY,d=3.2)=>list.map(([x,y],k)=>dot(x,y,`stroke="var(--surface)" ${anim("an-move",fromX-x,fromY-y,d,(-k*.45).toFixed(2))}`)).join("");
  if(mode==="plain"){
    s+=`<path d="M172 76A32 32 0 1 1 228 76Z" fill="var(--drop)" opacity=".55"/>`+[[186,60],[200,46],[214,60],[194,70],[208,70]].map(([x,y])=>dot(x,y)).join("")+goIn([[200,100]],200,66);
  }
  if(mode==="spread"){   // the drop flattens; surfactant pins line its surface
    s+=`<g class="an-flat"><path d="M110 76Q200 40 290 76Z" fill="var(--drop)" opacity=".55"/>`;
    for(let k=0;k<9;k++){ const u=.1+k*.1, x=110+180*u, y=76-72*u*(1-u), nx=(1-2*u)*-.45, l=Math.hypot(nx,1);
      s+=`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x+8*nx/l).toFixed(1)}" y2="${(y-8/l).toFixed(1)}" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><circle cx="${x.toFixed(1)}" cy="${(y+1).toFixed(1)}" r="2.8" fill="var(--accent)"/>`; }
    s+=[[160,68],[200,62],[240,68]].map(([x,y])=>dot(x,y)).join("")+`</g>`;
  }
  if(mode==="oss"){      // a very thin film that runs into the pore
    s+=`<path d="M40 76Q200 64 360 76Z" fill="var(--drop)" opacity=".55"/><path d="M294 76h12v40h-12z" fill="var(--drop)" opacity=".45" class="an-glow" style="--d:3.2s"/>`;
    s+=[[90,72],[170,70],[240,70]].map(([x,y])=>dot(x,y)).join("")+goIn([[300,96],[296,124],[306,138]],300,72);
    s+=`<text x="396" y="68" text-anchor="end" font-size="14" font-weight="700" fill="var(--muted)">${t("Leaf pore")} ↓</text>`;
  }
  if(mode==="pen"){
    s+=`<path d="M124 76Q200 46 276 76Z" fill="var(--drop)" opacity=".55"/>`+[[170,68],[200,62],[230,68]].map(([x,y])=>dot(x,y)).join("")+goIn([[160,100],[210,98],[250,104],[185,130],[230,150]],200,66);
  }
  if(mode==="stick"){    // dried deposits, each held by a sticker rim; rain splashes off
    [[116,72],[184,72],[252,72],[320,72]].forEach(([x,y],k)=>{
      s+=`<ellipse cx="${x}" cy="${y}" rx="17" ry="4.5" fill="var(--accent)" stroke="var(--amber)" stroke-width="2.5"/>`;
      s+=`<path d="M${x-9} ${y-8}l-5-6M${x+9} ${y-8}l5-6" stroke="var(--drop)" stroke-width="2" stroke-linecap="round" class="an-blink" style="animation-delay:${(-k*.3).toFixed(1)}s"/>`; });
  }
  if(mode==="hum"){      // left: no humectant, the drop dries to crystals; right: it stays wet and keeps feeding in
    s+=`<text x="100" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="var(--muted)">${t("Without")}</text><text x="270" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="var(--muted)">${t("With")}</text>`;
    s+=`<path d="M76 76Q100 50 124 76Z" fill="var(--drop)" opacity=".55" class="an-dry"/>`+[[90,72],[102,70],[113,72]].map(([x,y])=>`<rect x="${x-3}" y="${y-3}" width="6" height="6" fill="var(--accent)" transform="rotate(45 ${x} ${y})"/>`).join("");
    s+=`<path d="M232 76Q270 42 308 76Z" fill="var(--drop)" opacity=".55"/>`+[[258,66],[282,66]].map(([x,y])=>dot(x,y)).join("")+goIn([[250,100],[290,104],[270,130]],270,64,3.8);
  }
  return s+"</svg>";
}
const leafSVG=i=>leafFx(FX[i]);

