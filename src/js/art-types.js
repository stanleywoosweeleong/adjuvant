/* Types tab: one small picture per type (types without one show none) */
function tankBox(x,y,w,h,inner){ return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="var(--surface)" stroke="var(--ink)" stroke-width="2.5"/>${inner}`; }
function phSVG(){     // pH scale: most pesticides work best at 4–7 (PPP-86); alkaline water splits some apart
  let s=`<svg class="art" viewBox="0 0 400 140" role="img" aria-label="${t("pH scale from 3 to 10: most pesticides work best between 4 and 7, and some break apart in alkaline water")}">`;
  const U=340/7, X=p=>30+(p-3)*U;
  for(let p=3;p<10;p++) s+=`<rect x="${X(p).toFixed(1)}" y="70" width="${U.toFixed(1)}" height="22" fill="var(${p<4?"--amber-soft":p<7?"--good-bg":"--drop-soft"})"/>`;
  s+=`<rect x="${X(4).toFixed(1)}" y="70" width="${(X(7)-X(4)).toFixed(1)}" height="22" fill="none" stroke="var(--good)" stroke-width="3"/>`;
  for(let p=3;p<=10;p++) s+=`<text x="${X(p)}" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${p}</text>`;
  s+=`<text x="${X(5.5)}" y="60" text-anchor="middle" font-size="14" font-weight="700" fill="var(--good)">${t("Most stable")}</text>`;
  s+=herb(X(5.5),36);
  const ms=textW(t("Most stable"),14,700)/2, acid=t("Too acid");
  const room=X(5.5)-ms-10-4, aw=Math.min(textW(acid,13,700),room);   // keep clear of "Most stable"
  s+=lab2(Math.max(4+aw/2,Math.min(X(3.5),X(5.5)-ms-10-aw/2)),60,acid,13,700,"--amber-ink",room,true);
  s+=lab2(X(9),60,t("Breaks down"),13,700,"--bad",2*Math.min(X(9)-X(5.5)-ms-10,396-X(9)),true);
  // alkaline: one molecule splits in two
  const x=X(9);
  s+=`<g ${anim("an-move",8,0,3,0)}><rect x="${x-17}" y="28" width="15" height="16" rx="7" fill="var(--accent)"/></g><g ${anim("an-move",-8,0,3,0)}><rect x="${x+2}" y="28" width="15" height="16" rx="7" fill="var(--accent)"/></g>`;
  s+=`<path d="M${x-8} 24l3 6l-4 4l3 6" stroke="var(--bad)" stroke-width="2" fill="none"/>`;
  s+=`<path d="M${X(9)} 126Q${X(8)} 138 ${X(6.6)} 126" stroke="var(--muted)" stroke-width="2.5" fill="none" stroke-dasharray="8 6" class="an-dash"/><path d="M${X(6.6)+2} 120l-6 6l8 3" stroke="var(--muted)" stroke-width="2.5" fill="none"/>`;
  return s+"</svg>";
}
/* Organosilicone (super-spreader): the same drop seen from above on water, NIS and OSS; and the cut-away view of
   the spray flooding into an open pore, so rain soon after does not wash it off */
function ossSVG(){
  let s=`<svg class="art" viewBox="0 0 400 172" role="img" aria-label="${t("Seen from above, the same drop stays a bead with water, spreads with a non-ionic surfactant and spreads much further with organosilicone; in cut-away, organosilicone spray flows into an open pore, so rain soon after washes less of it off")}">`+hdr(t("Seen from above"),t("Into the pores"));
  s+=`<rect x="4" y="26" width="190" height="122" rx="12" fill="var(--sunk)"/><rect x="206" y="26" width="190" height="122" rx="12" fill="var(--sunk)"/>`;
  // left: a leaf from above with three drops of the same size
  s+=`<path d="M14 86Q100 14 186 86Q100 158 14 86Z" fill="var(--leaf)"/><path d="M20 86H182" stroke="var(--cell)" stroke-width="1.5" opacity=".6"/>`;
  s+=`<circle cx="46" cy="86" r="6" fill="var(--drop)"/><circle cx="44" cy="84" r="2" fill="var(--surface)" opacity=".8"/>`;
  s+=`<circle cx="88" cy="86" r="12" fill="var(--drop)" fill-opacity=".6" class="an-pop" style="animation-delay:.3s"/>`;
  s+=`<circle cx="140" cy="86" r="25" fill="var(--drop)" fill-opacity=".45" class="an-pop" style="animation-delay:.8s;animation-duration:1.6s"/>`;
  [[46,t("Water")],[88,ab("NIS")],[140,ab("OSS")]].forEach(([x,l])=>{ s+=`<text x="${x}" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${l}</text>`; });
  // right: rain above, a thin film on the wax, spray flowing in through the open pore
  s+=cloud(246,28,110,24)+rainLines([270,294,318,342],56,10,18,.8);
  s+=`<rect x="212" y="98" width="84" height="6" fill="var(--wax)"/><rect x="316" y="98" width="74" height="6" fill="var(--wax)"/>`;
  s+=`<rect x="212" y="94" width="178" height="4" rx="2" fill="var(--drop)" opacity=".6"/>`;
  [214,334].forEach(x=>{ s+=`<rect x="${x}" y="106" width="${x<300?78:54}" height="24" rx="7" fill="var(--cell)" stroke="var(--leaf)" stroke-width="1.5"/>`; });
  s+=`<ellipse cx="294" cy="112" rx="6" ry="12" fill="var(--leaf)"/><ellipse cx="318" cy="112" rx="6" ry="12" fill="var(--leaf)"/>`;
  s+=`<path d="M306 96V136" stroke="var(--drop)" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 5" class="an-dash"/><path d="M300 132l6 7l6-7" stroke="var(--drop)" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  s+=`<text x="100" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="var(--good)">✓ ${t("Covers far more leaf")}</text>`;
  s+=`<text x="300" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="var(--good)">✓ ${t("Rain-safe sooner")}</text>`;
  return s+"</svg>";
}
/* Non-ionic surfactant: one molecule (a water-loving head with no charge, an oil-loving tail), and what a
   crowd of them does to a drop on the waxy leaf: it spreads instead of beading, gently */
function nisSVG(){
  let s=`<svg class="art" viewBox="0 0 400 172" role="img" aria-label="${t("A non-ionic surfactant molecule has a water-loving head with no charge and an oil-loving tail; on the leaf, these molecules make a beaded drop spread out")}">`+hdr(t("One molecule"),t("On the leaf"));
  s+=`<rect x="4" y="26" width="190" height="122" rx="12" fill="var(--sunk)"/><rect x="206" y="26" width="190" height="122" rx="12" fill="var(--sunk)"/>`;
  // left: the molecule, big
  s+=`<g class="an-bob"><path d="M66 70l12-10l12 10l12-10l12 10l12-10l12 10l12-10l12 10" stroke="var(--amber)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="66" r="17" fill="var(--drop-soft)" stroke="var(--drop)" stroke-width="2.5"/></g>`;
  s+=`<text x="16" y="112" font-size="12" font-weight="700" fill="var(--drop-ink)">● ${t("Head: likes water")}</text><text x="16" y="130" font-size="12" font-weight="700" fill="var(--amber-ink)">〰 ${t("Tail: likes oil and wax")}</text>`;
  // right: leaf with wax; a beaded drop (plain water) and a spread drop with surfactant at its surface
  s+=`<rect x="212" y="104" width="178" height="6" fill="var(--wax)"/>`;
  [214,274,334].forEach(x=>{ s+=`<rect x="${x}" y="112" width="54" height="24" rx="7" fill="var(--cell)" stroke="var(--leaf)" stroke-width="1.5"/>`; });
  s+=`<path d="M222 104A15 15 0 1 1 248 104Z" fill="var(--drop)" fill-opacity=".45"/><path d="M254 88h14M262 82l6 6l-6 6" stroke="var(--muted)" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  const P0=[274,104],P1=[331,74],P2=[388,104];
  let g=`<path d="M${P0} Q${P1} ${P2}Z" fill="var(--drop)" fill-opacity=".55"/>`;
  for(let k=1;k<=6;k++){ const u=k/7, a=(1-u)*(1-u), b=2*(1-u)*u, c=u*u;
    const x=a*P0[0]+b*P1[0]+c*P2[0], y=a*P0[1]+b*P1[1]+c*P2[1];
    const dx=2*(1-u)*(P1[0]-P0[0])+2*u*(P2[0]-P1[0]), dy=2*(1-u)*(P1[1]-P0[1])+2*u*(P2[1]-P1[1]), L=Math.hypot(dx,dy), nx=dy/L, ny=-dx/L;
    const hx=x, hy=y+1;   // on the drop's surface
    g+=`<line x1="${hx.toFixed(1)}" y1="${hy.toFixed(1)}" x2="${(hx+11*nx).toFixed(1)}" y2="${(hy+11*ny).toFixed(1)}" stroke="var(--amber)" stroke-width="2.5" stroke-linecap="round"/><circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="4" fill="var(--drop-soft)" stroke="var(--drop)" stroke-width="1.6"/>`; }
  s+=`<g class="an-show" style="animation-delay:.4s">${g}</g>`;
  s+=`<text x="100" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="var(--muted)">${t("No + or − charge")}</text>`;
  s+=`<text x="300" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="var(--good)">✓ ${t("Spreads, gentle on leaves")}</text>`;
  return s+"</svg>";
}
/* Cationic surfactant: usually already inside the glyphosate bottle; strong uptake into the leaf, but harsher
   on leaves and on fish than most non-ionics */
const catPin=(x,y,a)=>{ const c=Math.cos(a), d=Math.sin(a);
  return `<line x1="${x}" y1="${y}" x2="${(x+13*c).toFixed(1)}" y2="${(y+13*d).toFixed(1)}" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>`
   +`<circle cx="${x}" cy="${y}" r="5.5" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.6"/><path d="M${x-2.6} ${y}h5.2M${x} ${y-2.6}v5.2" stroke="var(--amber-ink)" stroke-width="1.8" stroke-linecap="round"/>`; };
function catSVG(){
  let s=`<svg class="art" viewBox="0 0 400 166" role="img" aria-label="${t("Cationic surfactant: already inside many glyphosate bottles; on the leaf it pushes the herbicide in strongly, but it is harsher on leaves and harmful to fish")}">`+hdr(t("In the bottle"),t("In the field"));
  s+=`<rect x="4" y="26" width="190" height="136" rx="12" fill="var(--sunk)"/><rect x="206" y="26" width="190" height="136" rx="12" fill="var(--sunk)"/>`;
  // left: a herbicide bottle with the surfactant already mixed in
  s+=bot(40,26,1.5,"--drop-soft","--drop");
  [[88,86,.6,0],[112,96,2.4,.5],[92,114,-.6,1],[114,126,3.6,1.5]].forEach(([x,y,a,dl])=>{ s+=`<g class="an-bob" style="animation-delay:${dl}s">${catPin(x,y,a)}</g>`; });
  // right: a drop spread on the leaf, pushing herbicide in; one cell burned; runoff water with a fish
  s+=`<rect x="212" y="68" width="178" height="6" fill="var(--wax)"/>`;
  [214,274,334].forEach((x,k)=>{ s+=`<rect x="${x}" y="76" width="54" height="24" rx="7" fill="var(${k===2?"--burn":"--cell"})" stroke="var(--leaf)" stroke-width="1.5"${k===2?` opacity=".85"`:""}/>`; });
  s+=`<path d="M230 68Q300 40 370 68Z" fill="var(--drop)" fill-opacity=".55"/>`;
  [[252,58,-2.2],[278,52,-1.8],[304,50,-1.5],[330,52,-1.2],[354,59,-.9]].forEach(([x,y,a])=>{ s+=catPin(x,y,a); });
  [262,300,338].forEach(x=>{ s+=`<path d="M${x} 66v22" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 4" class="an-dash"/><path d="M${x-4} 84l4 5l4-5" stroke="var(--accent)" stroke-width="2.5" fill="none" stroke-linecap="round"/>`; });
  s+=`<rect x="212" y="110" width="178" height="46" rx="8" fill="var(--drop-soft)"/><path d="M216 118q10-5 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="var(--drop)" stroke-width="1.6" fill="none" opacity=".7"/>`;
  s+=`<g class="an-bob"><ellipse cx="292" cy="136" rx="17" ry="8" fill="var(--muted)"/><path d="M308 136l12-8v16z" fill="var(--muted)"/><circle cx="282" cy="134" r="2" fill="var(--surface)"/></g>`;
  s+=`<path d="M352 145l13-24l13 24z" fill="var(--bad)"/><text x="365" y="142" text-anchor="middle" font-size="13" font-weight="800" fill="var(--surface)">!</text>`;
  return s+`</svg><div class="lg small"><span><i style="background:var(--amber-soft);border-color:var(--amber)"></i>+ ${t("Cationic surfactant head")}</span><span><i class="sq" style="background:var(--burn);border-color:var(--burn)"></i>${t("Leaf burn")}</span><span><b style="color:var(--bad)">⚠</b> ${t("Harmful to fish")}</span></div>`;
}
/* Anionic surfactant: each pesticide particle wears a coat of surfactant with negatively charged heads.
   In soft water the like charges push the particles apart; in hard water calcium (2+) bridges two heads,
   so the particles clump and sink. */
function aniParticle(x,y){
  let s="";
  for(let k=0;k<6;k++){ const a=k*Math.PI/3, c=Math.cos(a), d=Math.sin(a);
    const x1=x+12*c, y1=y+12*d, hx=x+23.5*c, hy=y+23.5*d;
    s+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x+19*c).toFixed(1)}" y2="${(y+19*d).toFixed(1)}" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>`
      +`<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="5" fill="var(--drop-soft)" stroke="var(--drop)" stroke-width="1.6"/><path d="M${(hx-2.4).toFixed(1)} ${hy.toFixed(1)}h4.8" stroke="var(--drop-ink)" stroke-width="1.8" stroke-linecap="round"/>`; }
  return s+`<circle cx="${x}" cy="${y}" r="12" fill="var(--accent)"/>`;
}
function aniSVG(){
  let s=`<svg class="art" viewBox="0 0 400 186" role="img" aria-label="${t("Anionic surfactant around pesticide particles: in soft water they stay apart; in hard water calcium binds them into clumps")}">`+hdr(t("Soft water"),t("Hard water"));
  s+=`<rect x="4" y="26" width="190" height="130" rx="12" fill="var(--sunk)"/><rect x="206" y="26" width="190" height="130" rx="12" fill="var(--sunk)"/>`;
  // soft water: particles spread through the water, pushed apart
  [[48,68,0],[152,68,.6],[100,124,1.2]].forEach(([x,y,dl])=>{ s+=`<g class="an-bob" style="animation-delay:${dl}s">${aniParticle(x,y)}</g>`; });
  s+=`<path d="M80 68h40M80 68l6-4M80 68l6 4M120 68l-6-4M120 68l-6 4" stroke="var(--muted)" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  // hard water: calcium sits between two heads and holds the particles together at the bottom
  const A=[268,126],B=[328,126],C=[298,74];
  let g=aniParticle(...A)+aniParticle(...B)+aniParticle(...C);
  [[298,126],[283,100],[313,100]].forEach(([x,y])=>{ g+=ion(x,y,8,"Ca","amber"); });
  s+=`<g ${anim("an-late",0,-10,4.5,0)}>${g}</g>`;
  s+=`<text x="100" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="var(--good)">✓ ${t("Particles stay apart")}</text>`;
  s+=`<text x="300" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="var(--bad)">✗ ${t("Calcium makes clumps")}</text>`;
  return s+`</svg><div class="lg small"><span><i style="background:var(--accent);border-color:var(--accent)"></i>${t("Pesticide particle")}</span><span><i style="background:var(--drop-soft);border-color:var(--drop)"></i>− ${t("Anionic surfactant head")}</span><span><i style="background:var(--amber-soft);border-color:var(--amber)"></i>Ca²⁺ ${t("calcium")}</span></div>`;
}
/* UAN: ammonium helps the herbicide into the leaf; and the liquid is heavy, so the same nozzle sprays less */
function uanSVG(){
  let s=`<svg class="art" viewBox="0 0 400 176" role="img" aria-label="${t("UAN: its ammonium helps the herbicide into the leaf; it is a heavy liquid, so the same nozzle sprays about 0.88 L where water gives 1.00 L")}">`+hdr(t("On the leaf"),t("In the sprayer"));
  s+=`<rect x="4" y="26" width="190" height="124" rx="12" fill="var(--sunk)"/><rect x="206" y="26" width="190" height="124" rx="12" fill="var(--sunk)"/>`;
  s+=`<rect x="10" y="92" width="178" height="6" fill="var(--wax)"/>`;
  [10,70,130].forEach(x=>{ s+=`<rect x="${x}" y="100" width="56" height="26" rx="7" fill="var(--cell)" stroke="var(--leaf)" stroke-width="1.5"/>`; });
  [[44,0],[124,.8]].forEach(([x,dl])=>{
    s+=herb(x,80)+ion(att(x,"NH₄",9,24),80,9,"NH₄","good");
    s+=`<path d="M${x} 90v24" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 4" class="an-dash"/><path d="M${x-4} 110l4 5l4-5" stroke="var(--accent)" stroke-width="2.5" fill="none" stroke-linecap="round"/>`; });
  const jug=(cx,lvl,soft,lab,name,ink)=>{ const top=128-lvl*48;
    return `<rect x="${cx-24}" y="${top.toFixed(1)}" width="48" height="${(128-top).toFixed(1)}" fill="var(${soft})" class="an-grow"/>`
     +`<path d="M${cx-26} 78v46a5 5 0 0 0 5 5h42a5 5 0 0 0 5-5v-46" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`
     +`<text x="${cx}" y="66" text-anchor="middle" font-size="14" font-weight="800" fill="var(${ink})">${lab}</text><text x="${cx}" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">${name}</text>`; };
  s+=jug(256,1,"--drop-soft","1.00 L",t("Water"),"--ink")+jug(346,.88,"--amber-soft","≈ 0.88 L",ab("UAN"),"--amber-ink");
  s+=`<text x="301" y="44" text-anchor="middle" font-size="12" fill="var(--muted)">${t("1 minute")}</text>`;
  s+=`<text x="100" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="var(--good)">✓ ${t("Helps herbicide get in")}</text>`;
  s+=`<text x="300" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="var(--amber-ink)">⚠ ${t("Heavy: sprays less")}</text>`;
  return s+"</svg>";
}
/* Lecithin-based penetrant: three jobs in one bottle (spreads and gets in; lowers pH to 4–5; fewer fine
   droplets), and its main warning */
function lecSVG(){
  let s=`<svg class="art" viewBox="0 0 400 178" role="img" aria-label="${t("Lecithin-based penetrant does three jobs: the spray spreads and gets into the leaf, the water's pH drops to about 4–5, and fewer fine droplets drift")}">`;
  [4,138,272].forEach(x=>{ s+=`<rect x="${x}" y="8" width="124" height="140" rx="12" fill="var(--sunk)"/>`; });   /* room for a label on two lines (phones, wide fonts), below the leaf cells */
  // 1: spreads and gets in
  s+=`<rect x="10" y="86" width="112" height="5" fill="var(--wax)"/>`+[12,50,88].map(x=>`<rect x="${x}" y="93" width="34" height="22" rx="6" fill="var(--cell)" stroke="var(--leaf)" stroke-width="1.5"/>`).join("");
  s+=`<path d="M22 86Q66 62 110 86Z" fill="var(--drop)" fill-opacity=".55"/><path d="M66 80v24" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 4" class="an-dash"/><path d="M62 100l4 5l4-5" stroke="var(--accent)" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  // 2: pH falls from about 8 to about 4.5
  const X=p=>148+(p-4)*20.8;
  for(let p=4;p<9;p++) s+=`<rect x="${X(p)}" y="70" width="20.8" height="16" fill="var(${p<5?"--amber-soft":p<7?"--good-bg":"--drop-soft"})"/>`;
  [4,6,8].forEach(p=>{ s+=`<text x="${X(p)}" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${p}</text>`; });
  s+=`<text x="200" y="40" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">pH</text>`;
  s+=`<g ${anim("an-move",X(8)-X(4.5),0,3,0)}><path d="M${X(4.5)} 66l-6-10h12z" fill="var(--ink)"/></g>`;
  // 3: a nozzle with medium drops, few fine ones
  s+=`<rect x="325" y="22" width="18" height="14" rx="3" fill="var(--ink)"/><path d="M329 36h10l-5 7z" fill="var(--ink)"/>`;
  [[310,70],[334,64],[358,70],[318,98],[350,96],[334,112]].forEach(([x,y],k)=>{ s+=`<circle cx="${x}" cy="${y}" r="6" fill="var(--drop)" fill-opacity=".75" class="an-fall" style="--fx:0px;--fy:-20px;--d:2s;animation-delay:${k*.2}s"/>`; });
  [[372,58],[378,74]].forEach(([x,y])=>{ s+=`<circle cx="${x}" cy="${y}" r="2" fill="var(--drop)" opacity=".5"/>`; });
  [[66,t("Spreads, gets in")],[200,t("pH down to 4–5")],[334,t("Fewer fine drops")]].forEach(([x,l])=>{ s+=`<text x="${x}" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="var(--good)">✓ ${l}</text>`; });
  s+=`<text x="200" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="var(--bad)">⚠ ${t("Not with copper products")}</text>`;
  return s+"</svg>";
}
const wcLegend=()=>`<div class="lg small"><span><i style="background:var(--accent);border-color:var(--accent)"></i>${t("Herbicide")}</span><span><i style="background:var(--amber-soft);border-color:var(--amber)"></i>Ca²⁺ ${t("calcium")}</span><span><i style="background:transparent;border-color:var(--drop);border-width:3px"></i>${t("Water conditioner")}</span></div>`;
/* The four tank oils, each from what its card says: what is in the bottle (petroleum or seed oil, how much
   surfactant) and what it does to the wax (how much it softens, how much gets in, crop risk) */
const OIL={coc:{src:"petro",surf:.18,cap:"Petroleum oil + 15–20% surfactant",wax:.45,dots:2,spread:1,res:"Softens the wax: gets in",warn:false},
  mso:{src:"seed",surf:.12,cap:"Seed oil, methylated",wax:.75,dots:4,spread:1,res:"Fastest in; most crop risk",warn:true},
  hsoc:{src:"both",surf:.38,cap:"Oil + 25–50% surfactant",wax:.45,dots:2,spread:1.35,res:"Spreads more; lower rate",warn:false,note:"In trials, many worked no better than ordinary crop oil (COC)."},
  vo:{src:"seed",surf:.12,cap:"Plain seed oil",wax:.25,dots:1,spread:1,res:"Gets in more slowly",warn:false}};
function oilSVG(id){
  const O=OIL[id], H=!O.note?176:textW(t(O.note),12,700)>392?214:198;   // a note under the panels takes one or two lines
  let s=`<svg class="art" viewBox="0 0 400 ${H}" role="img" aria-label="${t(O.cap)}: ${t(O.res)}${O.note?". "+t(O.note):""}">`+hdr(t("In the bottle"),t("On the leaf"));
  s+=`<rect x="4" y="26" width="190" height="124" rx="12" fill="var(--sunk)"/><rect x="206" y="26" width="190" height="124" rx="12" fill="var(--sunk)"/>`;
  // bottle: oil below, surfactant on top, in proportion
  const bx=48,by=26,sc=1.3, top=by+32*sc, bot=by+76*sc, h=bot-top, sh=h*O.surf;
  s+=`<clipPath id="oc_${id}"><path d="${BOTTLE}" transform="translate(${bx} ${by}) scale(${sc})"/></clipPath><g clip-path="url(#oc_${id})">`
    +`<rect x="0" y="${(top+sh).toFixed(1)}" width="400" height="${(h-sh+4).toFixed(1)}" fill="var(--amber)" opacity=".75"/>`
    +`<rect x="0" y="${top.toFixed(1)}" width="400" height="${sh.toFixed(1)}" fill="var(--accent)" opacity=".75"/></g>`
    +`<path d="${BOTTLE}" transform="translate(${bx} ${by}) scale(${sc})" fill="none" stroke="var(--ink)" stroke-width="1.7"/><rect x="${bx+28*sc}" y="${by+8*sc}" width="${24*sc}" height="${7*sc}" rx="2" fill="var(--ink)"/>`;
  // where the oil comes from: a drop of petroleum, a seed pod, or either
  const petro=x=>`<path d="M${x} 56q-11 14-11 21a11 11 0 0 0 22 0q0-7-11-21z" fill="var(--ink)"/>`;
  const seed=(x,y=80)=>`<path d="M${x-14} ${y}q14-26 28-6q-14 22-28 6z" fill="var(--leaf)"/><circle cx="${x-5}" cy="${y-6}" r="3.5" fill="var(--cell)"/><circle cx="${x+4}" cy="${y-4}" r="3.5" fill="var(--cell)"/>`;
  s+=O.src==="petro"?petro(160):O.src==="seed"?seed(160):petro(160)+`<text x="160" y="104" text-anchor="middle" font-size="11" fill="var(--muted)">${t("or")}</text>`+seed(160,128);
  s+=`<text x="100" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">${t(O.cap)}</text>`;
  // leaf: the wax gets thinner the stronger the oil; dots are the active ingredient getting in
  const wx0=214,wx1=388, gap0=300-56*O.spread, gap1=300+56*O.spread, wt=8, thin=wt*(1-O.wax);
  s+=`<rect x="${wx0}" y="84" width="${gap0-wx0}" height="${wt}" fill="var(--wax)"/><rect x="${gap1}" y="84" width="${wx1-gap1}" height="${wt}" fill="var(--wax)"/><rect x="${gap0}" y="${84+wt-thin}" width="${gap1-gap0}" height="${thin.toFixed(1)}" fill="var(--wax)"/>`;
  s+=`<path d="M${gap0} 84Q300 ${84-26/O.spread} ${gap1} 84Z" fill="var(--amber)" fill-opacity=".45"/>`;
  [214,272,330].forEach((x,k)=>{ s+=`<rect x="${x}" y="96" width="54" height="26" rx="7" fill="var(${O.warn&&k===1?"--burn":"--cell"})" stroke="var(--leaf)" stroke-width="1.5"${O.warn&&k===1?` opacity=".6"`:""}/>`; });
  for(let k=0;k<O.dots;k++){ const x=270+k*20; s+=`<circle cx="${x}" cy="${110}" r="4" fill="var(--accent)" ${anim("an-late",0,-30,3,k*.3)}/>`; }
  s+=`<text x="300" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="var(${O.warn?"--amber-ink":"--ink"})">${O.warn?"⚠ ":""}${t(O.res)}</text>`;
  s+=`<text x="100" y="170" text-anchor="middle" font-size="12" fill="var(--muted)"><tspan fill="var(--amber)">■</tspan> ${t("Oil")}  <tspan fill="var(--accent)">■</tspan> ${t("Surfactant")}</text>`;
  s+=`<text x="300" y="170" text-anchor="middle" font-size="12" fill="var(--muted)"><tspan fill="var(--accent)">●</tspan> ${t("Active ingredient getting in")}</text>`;
  if(O.note) s+=lab2(200,192,t(O.note),12,700,"--amber-ink",392,false);   // HSOC: the upside is not always real (NDSU)
  return s+"</svg>";
}
/* Type-card pictures of their own for the sticker, humectant, drift agent and AMS cards (the Compare and Water
   tabs keep their scenes) */
const panels2=(h=124)=>`<rect x="4" y="26" width="190" height="${h}" rx="12" fill="var(--sunk)"/><rect x="206" y="26" width="190" height="${h}" rx="12" fill="var(--sunk)"/>`;
const capL=(x,txt,col)=>`<text x="${x}" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="var(${col})">${txt}</text>`;
function depSVG(){
  let s=`<svg class="art" viewBox="0 0 400 196" role="img" aria-label="${t("A sticker keeps a landing drop from bouncing off, and holds the deposit on the leaf when rain comes; it is not for herbicides that must get in fast")}">`+hdr(t("Landing"),t("When rain comes"))+panels2();
  // left: a plain drop bounces off; a drop with sticker stays
  s+=`<rect x="10" y="112" width="178" height="5" fill="var(--wax)"/><rect x="10" y="117" width="178" height="18" fill="var(--leaf)"/>`;
  s+=`<path d="M56 50V104Q62 74 84 60" stroke="var(--muted)" stroke-width="2" fill="none" stroke-dasharray="4 4"/><circle cx="88" cy="56" r="7" fill="var(--drop)" fill-opacity=".45" class="an-blink"/>`;
  s+=`<path d="M134 50V100" stroke="var(--muted)" stroke-width="2" fill="none" stroke-dasharray="4 4"/><path d="M118 112Q134 98 150 112Z" fill="var(--drop)" fill-opacity=".6" stroke="var(--amber)" stroke-width="2"/>`;
  s+=`<text x="60" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">${t("Without")}</text><text x="134" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">${t("With")}</text>`;
  // right: a film of protectant on the leaf stays put under rain
  s+=cloud(240,26,120,24)+rainLines([262,286,310,334,358],54,10,30,.8);
  s+=`<rect x="212" y="112" width="178" height="5" fill="var(--wax)"/><rect x="212" y="117" width="178" height="22" fill="var(--leaf)"/>`;
  s+=`<rect x="220" y="106" width="162" height="6" rx="3" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.5"/>`+[232,256,280,304,328,352,372].map(x=>`<circle cx="${x}" cy="109" r="2" fill="var(--accent)"/>`).join("");
  [[268,100],[316,98],[352,101]].forEach(([x,y])=>{ s+=`<path d="M${x-6} ${y}l-4-5M${x+6} ${y}l4-5" stroke="var(--drop)" stroke-width="2" stroke-linecap="round"/>`; });
  s+=capL(100,"✓ "+t("Stays on, less bounce"),"--good")+capL(300,"✓ "+t("Deposit holds on"),"--good");
  s+=`<text x="200" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bad)">✗ ${t("Not for herbicides that must get in fast")}</text>`;
  return s+"</svg>";
}
function humSVG(){
  let s=`<svg class="art" viewBox="0 0 400 188" role="img" aria-label="${t("Over time, a drop without humectant dries to crystals; with humectant it stays wet for longer. Most help in hot, dry weather and with drones")}">`;
  const X=[150,240,330];
  [t("Just sprayed"),t("A little later"),t("Later")].forEach((h,i)=>{ const m=i===2?2*(396-X[i]):84; s+=lab2(X[i],textW(h,12,700)<=m?20:13,h,12,700,"--muted",m); });
  s+=`<g class="an-spin" style="transform-origin:34px 22px;transform-box:view-box">${[0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180;return `<line x1="${(34+13*Math.cos(r)).toFixed(1)}" y1="${(22+13*Math.sin(r)).toFixed(1)}" x2="${(34+18*Math.cos(r)).toFixed(1)}" y2="${(22+18*Math.sin(r)).toFixed(1)}" stroke="var(--amber)" stroke-width="2.5" stroke-linecap="round"/>`}).join("")}</g><circle cx="34" cy="22" r="9" fill="var(--amber)"/>`;
  const dome=(x,y,r)=>`<path d="M${x-r*1.3} ${y}A${r*1.3} ${r} 0 0 1 ${x+r*1.3} ${y}Z" fill="var(--drop)" fill-opacity=".6"/><circle cx="${x}" cy="${y-r*.4}" r="2.2" fill="var(--accent)"/>`;
  const row=(y,lab,sizes)=>{ let g=`<rect x="96" y="${y}" width="290" height="5" fill="var(--wax)"/><rect x="96" y="${y+5}" width="290" height="12" fill="var(--leaf)"/><text x="88" y="${y+4}" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">${lab}</text>`;
    sizes.forEach((r,i)=>{ g+=r?dome(X[i],y,r):[-8,0,8].map(d=>`<path d="M${X[i]+d} ${y-8}l4 4l-4 4l-4-4z" fill="var(--accent)"/>`).join(""); });
    return g; };
  s+=row(72,t("Without"),[18,10,0])+row(132,t("With"),[18,15,12]);
  s+=`<text x="${X[2]-30}" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--bad)">${t("Dried to crystals")}</text><text x="${X[2]-30}" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--good)">${t("Still wet")}</text>`;
  s+=`<text x="200" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">${t("Most help in hot, dry weather and with drones")}</text>`;
  return s+"</svg>";
}
function draSVG(){
  let s=`<svg class="art" viewBox="0 0 400 196" role="img" aria-label="${t("Without a drift agent the nozzle makes many fine drops that the wind carries away; with one, most drops are bigger and land. Too coarse can cut coverage for contact products")}">`+hdr(t("Without"),t("With"))+panels2();
  const noz=x=>`<rect x="${x-9}" y="32" width="18" height="12" rx="3" fill="var(--ink)"/><path d="M${x-5} 44h10l-5 6z" fill="var(--ink)"/>`;
  s+=`<rect x="10" y="138" width="178" height="8" fill="var(--leaf)"/><rect x="212" y="138" width="178" height="8" fill="var(--leaf)"/>`;
  s+=noz(80)+noz(282);
  // left: many fine drops, blown to the right; a few medium ones land
  const fine=[[70,66],[86,72],[62,84],[94,88],[76,98],[104,100],[118,92],[132,84],[146,96],[160,80],[172,92],[124,108],[154,112]];
  fine.forEach(([x,y],k)=>{ s+=`<circle cx="${x}" cy="${y}" r="2" fill="var(--drop)" ${k>5?`class="an-move" style="--fx:-40px;--fy:-10px;--d:3s"`:""}/>`; });
  [[72,118],[90,128]].forEach(([x,y])=>{ s+=`<circle cx="${x}" cy="${y}" r="4.5" fill="var(--drop)"/>`; });
  s+=`<path d="M112 56h60M164 50l8 6l-8 6" stroke="var(--muted)" stroke-width="2" fill="none" stroke-dasharray="6 4" stroke-linecap="round"/>`;
  // right: mostly bigger drops falling straight
  [[272,70,5],[292,76,5.5],[264,96,6],[288,104,5],[302,92,4.5],[276,122,5.5],[296,126,6],[310,116,4]].forEach(([x,y,r],k)=>{ s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--drop)" class="an-fall" style="--fx:0px;--fy:-24px;--d:2.2s;animation-delay:${(k*.25).toFixed(2)}s"/>`; });
  [[320,84],[256,112]].forEach(([x,y])=>{ s+=`<circle cx="${x}" cy="${y}" r="2" fill="var(--drop)"/>`; });
  s+=`<path d="M314 56h60M366 50l8 6l-8 6" stroke="var(--muted)" stroke-width="2" fill="none" stroke-dasharray="6 4" stroke-linecap="round"/>`;
  s+=capL(100,"✗ "+t("Fine drops drift away"),"--bad")+capL(300,"✓ "+t("Bigger drops land"),"--good");
  s+=`<text x="200" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber-ink)">⚠ ${t("Too coarse: less cover for contact products")}</text>`;
  return s+"</svg>";
}
function amsSVG(){
  let s=`<svg class="art" viewBox="0 0 400 176" role="img" aria-label="${t("First dissolve spray-grade AMS completely in the tank; then add the herbicide: sulfate has already caught the calcium, and ammonium sits with the herbicide")}">`+hdr(t("1 · Dissolve AMS first"),t("2 · Then the herbicide"))+panels2();
  const tank=x=>`<path d="M${x-62} 60v66a10 10 0 0 0 10 10h104a10 10 0 0 0 10-10v-66" fill="none" stroke="var(--ink)" stroke-width="2.5"/><rect x="${x-60}" y="70" width="120" height="64" rx="6" fill="var(--drop-soft)"/>`;
  s+=tank(100)+tank(300);
  // left: white granules falling in and fading as they dissolve; a stirring arrow
  [[70,48],[92,42],[114,50],[84,60],[106,64]].forEach(([x,y],k)=>{ s+=`<rect x="${x}" y="${y}" width="6" height="6" rx="1" fill="var(--surface)" stroke="var(--muted)" stroke-width="1" class="an-fall" style="--fx:0px;--fy:-18px;--d:2.4s;animation-delay:${(k*.3).toFixed(1)}s"/>`; });
  s+=`<path d="M78 110a22 12 0 1 0 44 0" stroke="var(--muted)" stroke-width="2.5" fill="none" class="an-dash" stroke-dasharray="6 4"/><path d="M118 104l5 6l-7 3" stroke="var(--muted)" stroke-width="2.5" fill="none"/>`;
  s+=ion(60,96,9,"NH₄","good")+ion(138,92,9,"SO₄","drop");
  // right: herbicide poured in; each calcium already held by a sulfate
  s+=`<g transform="rotate(-35 356 40)"><path d="M346 22h20v8l6 6v26h-32v-26l6-6z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/></g><path d="M338 56Q326 62 322 74" stroke="var(--accent)" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="6 4" class="an-dash"/>`;
  [[252,88],[252,120]].forEach(([x,y])=>{ s+=ion(x,y,9,"Ca","amber")+ion(pair(x,"Ca",9,"SO₄",9,19),y,9,"SO₄","drop"); });
  [[316,92],[316,120]].forEach(([x,y])=>{ s+=herb(x,y)+ion(att(x,"NH₄",8,24),y,8,"NH₄","good"); });
  s+=capL(100,"✓ "+t("Spray grade, fully dissolved"),"--good")+capL(300,"✓ "+t("Sulfate has caught the calcium"),"--good");
  return s+"</svg>"+hardLegend();
}
/* Labelled two-panel pictures for the white oil, water conditioner, VRA, defoamer, compatibility, UV,
   drone and marker cards, each drawn from its card's text */
const sunAt=(x,y,r=9)=>`<g class="an-spin" style="transform-origin:${x}px ${y}px;transform-box:view-box">${[0,60,120,180,240,300].map(a=>{const q=a*Math.PI/180;return `<line x1="${(x+(r+4)*Math.cos(q)).toFixed(1)}" y1="${(y+(r+4)*Math.sin(q)).toFixed(1)}" x2="${(x+(r+9)*Math.cos(q)).toFixed(1)}" y2="${(y+(r+9)*Math.sin(q)).toFixed(1)}" stroke="var(--amber)" stroke-width="2.5" stroke-linecap="round"/>`}).join("")}</g><circle cx="${x}" cy="${y}" r="${r}" fill="var(--amber)"/>`;
const leafStrip=(x0,x1,y=112)=>`<rect x="${x0}" y="${y}" width="${x1-x0}" height="5" fill="var(--wax)"/><rect x="${x0}" y="${y+5}" width="${x1-x0}" height="20" fill="var(--leaf)"/>`;
const footer=(txt,col="--muted",y=190)=>`<text x="200" y="${y}" text-anchor="middle" font-size="12" font-weight="700" fill="var(${col})">${txt}</text>`;
const svgOpen=(label,h=196)=>`<svg class="art" viewBox="0 0 400 ${h}" role="img" aria-label="${label}">`;

function woilSVG(){
  let s=svgOpen(t("White oil covers and smothers scale insects and mites; in the heat, or with another oil on top, it burns the leaf"),176)+hdr(t("On the pest"),t("Heat or another oil"))+panels2();
  s+=leafStrip(10,188);
  s+=`<path d="M30 112a14 11 0 0 1 28 0z" fill="var(--burn)"/><path d="M110 112a14 11 0 0 1 28 0z" fill="var(--burn)"/>`;
  [[82,108],[160,108]].forEach(([x,y])=>{ s+=`<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="var(--bad)"/><path d="M${x-5} ${y+3}l-3 4M${x} ${y+4}v4M${x+5} ${y+3}l3 4" stroke="var(--bad)" stroke-width="1.5"/>`; });
  s+=`<path d="M14 112Q20 88 44 92T96 94T148 92T186 112Z" fill="var(--amber-soft)" fill-opacity=".35" stroke="var(--amber)" stroke-width="1.5"/>`;
  s+=sunAt(370,48)+bot(214,30,.5,"--amber-soft","--amber")+`<text x="248" y="62" font-size="18" font-weight="800" fill="var(--muted)">+</text>`+bot(258,30,.5,"--accent-soft","--accent");
  s+=`<rect x="212" y="112" width="178" height="5" fill="var(--wax)" opacity=".5"/>`+[214,274,334].map(x=>`<rect x="${x}" y="119" width="54" height="20" rx="6" fill="var(--burn)" opacity=".85"/>`).join("");
  s+=`<path d="M214 112Q300 92 388 112Z" fill="var(--amber-soft)" fill-opacity=".75" stroke="var(--amber)" stroke-width="1.5"/>`;
  s+=capL(100,"✓ "+t("Smothers soft-bodied pests"),"--good")+capL(300,"✗ "+t("Burns the leaf"),"--bad");
  return s+"</svg>";
}
function wcSVG(){
  let s=svgOpen(t("In hard water, calcium locks up the herbicide; a water conditioner wraps the calcium, so the herbicide stays free"))+hdr(t("Hard water"),t("With a conditioner"))+panels2();
  [[50,64],[120,96],[64,124]].forEach(([x,y])=>{ s+=herb(x,y)+ion(att(x,"Ca",9,24),y,9,"Ca","amber"); });
  [[252,62,0],[348,92,1],[262,124,0]].forEach(([x,y,k])=>{ s+=ion(x,y,9,"Ca","amber")+`<circle cx="${x}" cy="${y}" r="${Math.max(15,Math.ceil(ionHW("Ca",9))+5)}" fill="none" stroke="var(--drop)" stroke-width="3.5" stroke-dasharray="66 28" class="an-spin" style="transform-origin:${x}px ${y}px;transform-box:view-box;animation-duration:${4+k}s"/>`; });
  [[316,60],[300,104],[346,130]].forEach(([x,y])=>{ s+=herb(x,y); });
  s+=capL(100,"✗ "+t("Calcium locks up the herbicide"),"--bad")+capL(300,"✓ "+t("Herbicide stays free"),"--good");
  s+=footer("⚠ "+t("Check the rate against your water test"),"--amber-ink");
  return s+"</svg>"+wcLegend();
}
function vraSVG(){
  let s=svgOpen(t("USA only. If the dicamba spray turns acidic, it turns to vapour and moves off; a VRA holds the pH up, so it stays on the target"))+hdr(t("Spray turns acidic"),t("With a VRA"))+panels2();
  const crop=(x0)=>[0,1,2,3,4].map(k=>`<path d="M${x0+k*34} 132q-7-22 0-30q7 8 0 30z" fill="var(--leaf)"/><circle cx="${x0+k*34}" cy="108" r="3.5" fill="var(--accent)"/>`).join("")+`<rect x="${x0-14}" y="132" width="170" height="8" fill="var(--line)"/>`;
  s+=crop(30)+crop(232);
  [40,74,108,142].forEach((x,k)=>{ s+=`<path d="M${x} 96q6-8 0-16t0-16q6-8 12-12" stroke="var(--muted)" stroke-width="2" fill="none" class="an-fade" style="animation-delay:${k*.4}s"/>`; });
  s+=`<path d="M120 48h52M164 42l8 6l-8 6" stroke="var(--muted)" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const badge=(x,txt,col)=>`<rect x="${x-34}" y="32" width="68" height="20" rx="10" fill="var(--surface)" stroke="var(${col})" stroke-width="2"/><text x="${x}" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="var(${col})">${txt}</text>`;
  s+=badge(60,"pH ↓","--bad")+badge(300,"pH ✓","--good");
  s+=capL(100,"✗ "+t("Turns to vapour, moves off"),"--bad")+capL(300,"✓ "+t("Stays on the target"),"--good");
  s+=footer(t("USA only: listed products used with dicamba"));
  return s+"</svg>";
}
function defSVG(){
  let s=svgOpen(t("Without a defoamer, foam spills over and the tank cannot be filled to the mark; with one, the tank fills right to the mark"))+hdr(t("Without"),t("With"))+panels2();
  const tank=x=>`<path d="M${x-50} 50v78a8 8 0 0 0 8 8h84a8 8 0 0 0 8-8v-78" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M${x+50} 76h10" stroke="var(--ink)" stroke-width="2"/><text x="${x+62}" y="72" font-size="11" font-weight="700" fill="var(--muted)">100 L</text>`;
  s+=`<rect x="52" y="96" width="96" height="38" fill="var(--drop-soft)"/>`+tank(100);
  [[60,92],[74,88],[88,92],[102,86],[116,90],[130,88],[144,92],[66,78],[82,74],[98,72],[114,76],[130,74],[74,62],[92,58],[110,60],[126,62],[100,46],[118,48],[84,46],[148,60],[156,72],[158,86],[160,100],[44,58],[42,74],[40,90]].forEach(([x,y],k)=>{ s+=`<circle cx="${x}" cy="${y}" r="${5+k%3}" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.2"/>`; });
  s+=`<rect x="252" y="76" width="96" height="58" fill="var(--drop-soft)"/>`+[268,300,330].map(x=>`<circle cx="${x}" cy="80" r="3" fill="var(--surface)" stroke="var(--muted)" stroke-width="1"/>`).join("")+tank(300);
  s+=capL(100,"✗ "+t("Foam spills; hard to fill right"),"--bad")+capL(300,"✓ "+t("Fills right to the mark"),"--good");
  s+=footer(t("Add it at the start of filling: prevention beats cure"));
  return s+"</svg>";
}
function compSVG(){
  let s=svgOpen(t("A pesticide mixed with liquid fertilizer separates and clumps without a compatibility agent; with one it stays mixed. Always jar-test first"))+hdr(t("Without"),t("With"))+panels2();
  const pour=x=>bot(x-46,28,.42,"--accent-soft","--accent")+`<text x="${x-4}" y="52" font-size="16" font-weight="800" fill="var(--muted)">+</text>`+`<path d="M${x+10} 32h22l4 6v20h-30v-20z" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>`;
  const jar=x=>`<path d="M${x-30} 66v62a6 6 0 0 0 6 6h48a6 6 0 0 0 6-6v-62" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
  s+=pour(100)+pour(300);
  s+=`<rect x="72" y="76" width="56" height="56" fill="var(--accent)" opacity=".2"/><rect x="72" y="76" width="56" height="14" fill="var(--amber)" opacity=".7"/><rect x="72" y="118" width="56" height="14" fill="var(--burn)" opacity=".85"/>`+[[86,112],[104,114],[116,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="var(--burn)"/>`).join("")+jar(100);
  s+=`<rect x="272" y="76" width="56" height="56" fill="var(--accent)" opacity=".3"/>`+[[284,88],[300,96],[316,86],[290,110],[310,118],[320,104],[282,124],[302,126]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="var(--accent)"/>`).join("")+jar(300);
  s+=capL(100,"✗ "+t("Separates and clumps"),"--bad")+capL(300,"✓ "+t("Stays mixed"),"--good");
  s+=footer("⚠ "+t("Always jar-test first (Mixing tab)"),"--amber-ink");
  return s+"</svg>";
}
function uvSVG(){
  let s=svgOpen(t("Sunlight can weaken a biological such as Bt on the leaf; a UV protectant shields it so it lasts longer"))+hdr(t("Without"),t("With"))+panels2();
  s+=sunAt(200,58,12);
  [[60,108],[100,108],[140,108]].forEach(([x,y])=>{ s+=`<path d="M186 66L${x} ${y-6}" stroke="var(--amber)" stroke-width="2" stroke-dasharray="5 4" class="an-dash"/>`; });
  [[260,96],[300,92],[340,96]].forEach(([x,y])=>{ s+=`<path d="M214 66L${x} ${y-8}" stroke="var(--amber)" stroke-width="2" stroke-dasharray="5 4" class="an-dash"/>`; });
  s+=leafStrip(10,188)+leafStrip(212,390);
  const spore=(x,y,dead)=>`<rect x="${x-8}" y="${y-4}" width="16" height="8" rx="4" fill="var(--accent)" ${dead?`opacity=".3"`:""}/>`+(dead?`<path d="M${x-4} ${y-6}l8 12" stroke="var(--bad)" stroke-width="1.8"/>`:"");
  [[40,108],[76,108],[118,108],[156,108]].forEach(([x,y])=>{ s+=spore(x,y,true); });
  [[246,108],[282,108],[322,108],[358,108]].forEach(([x,y])=>{ s+=spore(x,y,false); });
  s+=`<path d="M232 104Q300 80 372 104" stroke="var(--amber)" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s+=capL(100,"✗ "+t("Sunlight weakens it"),"--bad")+capL(300,"✓ "+t("Lasts longer on the leaf"),"--good");
  s+=footer(t("For biologicals such as Bt: check it does not harm them"));
  return s+"</svg>";
}
function ulvSVG(){
  let s=svgOpen(t("From a drone, tiny drops dry up and drift before they land; with a drone adjuvant, more of the spray reaches the canopy"))+hdr(t("Without"),t("With"))+panels2();
  const drone=x=>`<rect x="${x-14}" y="32" width="28" height="9" rx="4" fill="var(--ink)"/><path d="M${x-30} 34h60" stroke="var(--ink)" stroke-width="2.5"/><ellipse cx="${x-30}" cy="31" rx="10" ry="2.5" fill="var(--muted)"/><ellipse cx="${x+30}" cy="31" rx="10" ry="2.5" fill="var(--muted)"/>`;
  const crown=x=>`<ellipse cx="${x}" cy="124" rx="56" ry="18" fill="var(--leaf)"/><rect x="${x-4}" y="138" width="8" height="10" fill="var(--burn)"/>`;
  s+=drone(100)+drone(300)+crown(100)+crown(300);
  // left: drops shrink as they fall, and the small ones drift
  [[92,56,4],[104,70,3],[98,84,2.2],[112,96,1.5],[128,86,1.5],[146,74,1.5],[160,66,1.5]].forEach(([x,y,r])=>{ s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--drop)" opacity="${r<2?.5:.85}"/>`; });
  s+=`<path d="M134 54h36M162 48l8 6l-8 6" stroke="var(--muted)" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  // right: drops keep their size and land in the canopy
  [[292,56],[306,70],[296,84],[310,96]].forEach(([x,y],k)=>{ s+=`<circle cx="${x}" cy="${y}" r="4" fill="var(--drop)" class="an-fall" style="--fx:0px;--fy:-20px;--d:2s;animation-delay:${k*.3}s"/>`; });
  [[276,120],[300,116],[324,122],[290,130],[314,130]].forEach(([x,y])=>{ s+=`<ellipse cx="${x}" cy="${y}" rx="6" ry="3" fill="var(--drop)" opacity=".8"/>`; });
  s+=capL(100,"✗ "+t("Drops dry and drift"),"--bad")+capL(300,"✓ "+t("More reaches the canopy"),"--good");
  s+=footer("⚠ "+t("Not every adjuvant helps: jar-test; drone rules apply"),"--amber-ink");
  return s+"</svg>";
}
function markSVG(){
  let s=svgOpen(t("A spray marker dye shows where you have sprayed, so skips and overlaps show; a tank cleaner washes residues out before you spray a sensitive crop"))+hdr(t("Spray marker"),t("Tank cleaner"))+panels2();
  // left: two dyed passes with a skipped strip and an overlap
  s+=`<rect x="14" y="34" width="62" height="108" fill="var(--drop)" opacity=".35"/><rect x="92" y="34" width="62" height="108" fill="var(--drop)" opacity=".35"/><rect x="140" y="34" width="14" height="108" fill="var(--drop)" opacity=".35"/>`;
  for(let r=0;r<5;r++) for(let c=0;c<7;c++) s+=`<circle cx="${26+c*24}" cy="${46+r*22}" r="5" fill="var(--leaf)"/>`;
  s+=`<path d="M76 34v108M92 34v108" stroke="var(--bad)" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  const pill=(x,y,txt,col)=>{ const w=Math.max(44,Math.ceil(textW(txt,11,800))+14); x=Math.min(x,192-w/2); return `<rect x="${x-w/2}" y="${y-12}" width="${w}" height="17" rx="8" fill="var(--surface)" stroke="var(${col})" stroke-width="1.5"/><text x="${x}" y="${y+1}" text-anchor="middle" font-size="11" font-weight="800" fill="var(${col})">${txt}</text>`; };
  s+=pill(84,135,t("Skip"),"--bad")+pill(147,44,t("Overlap"),"--amber-ink");
  // right: a tank being rinsed with cleaner, then a sensitive seedling is safe
  s+=`<path d="M230 56v68a8 8 0 0 0 8 8h68a8 8 0 0 0 8-8v-68" fill="none" stroke="var(--ink)" stroke-width="2.5"/><rect x="232" y="90" width="80" height="40" fill="var(--drop-soft)"/>`;
  [[246,84],[262,80],[280,86],[296,80],[256,96],[288,98]].forEach(([x,y],k)=>{ s+=`<circle cx="${x}" cy="${y}" r="4" fill="var(--surface)" stroke="var(--muted)" stroke-width="1" class="an-bub" style="animation-delay:${k*.3}s"/>`; });
  s+=`<path d="M246 40Q258 46 262 62" stroke="var(--drop)" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="6 4" class="an-dash"/>`;
  s+=`<path d="M322 100h20M336 94l6 6l-6 6" stroke="var(--muted)" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M368 132v-20M368 116q-12-2-14-14q12 0 14 14M368 112q12-2 14-14q-12 0-14 14" stroke="var(--leaf)" stroke-width="2.5" fill="var(--leaf)"/><rect x="352" y="132" width="32" height="6" fill="var(--burn)"/>`;
  s+=capL(100,"✓ "+t("See skips and overlaps"),"--good")+capL(300,"✓ "+t("Clean before sensitive crops"),"--good");
  s+=footer(t("Follow the cleaning steps on the herbicide label"));
  return s+"</svg>";
}
const TYPE_ART={nis:nisSVG,cat:catSVG,ani:aniSVG,oss:ossSVG,
  lec:lecSVG,coc:()=>oilSVG("coc"),mso:()=>oilSVG("mso"),hsoc:()=>oilSVG("hsoc"),vo:()=>oilSVG("vo"),uan:uanSVG,
  woil:woilSVG,ams:amsSVG,wc:wcSVG,vra:vraSVG,ph:phSVG,dra:draSVG,dep:depSVG,hum:humSVG,
  def:defSVG,comp:compSVG,uv:uvSVG,ulv:ulvSVG,mark:markSVG};

