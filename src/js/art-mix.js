/* Mixing: the tank fills as steps are picked; the agitator keeps turning */
function tankSVG(){
  const n=picked.length, done=n===ORDER.length, allOk=done&&picked.every((i,k)=>inPlace(i,k));
  const frac=n?Math.min(.94,.5+.03*(n-1)+(picked.includes(9)?.18:0)):0, top=136-118*frac;
  let s=`<svg class="art tank" viewBox="0 0 400 150" role="img" aria-label="${t("Spray tank: {n} of {m} steps added",{n,m:ORDER.length})}">`;
  s+=`<defs><clipPath id="tankclip"><rect x="132" y="16" width="136" height="122" rx="14"/></clipPath></defs>`;
  s+=`<text x="64" y="78" text-anchor="middle" font-size="30" font-weight="800" fill="var(--ink)">${n}/${ORDER.length}</text>`;
  if(n){
    s+=`<g clip-path="url(#tankclip)"><rect x="120" y="${top+4}" width="160" height="${140-top}" fill="var(--drop)" opacity=".35"/>`;
    s+=`<rect x="120" y="${top+4}" width="160" height="${140-top}" fill="var(--accent)" opacity="${Math.min(.35,(n-1)*.04).toFixed(2)}"/>`;
    s+=`<path class="an-wave" d="M80 ${top+4}q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0v8H80z" fill="var(--drop)" opacity=".35"/>`;
    s+=`<ellipse cx="200" cy="${(top+128)/2+8}" rx="44" ry="${Math.max(8,(128-top)/4)}" fill="none" stroke="var(--surface)" stroke-width="2.5" stroke-dasharray="14 10" class="an-dash" opacity=".8"/>`;
    for(let k=0;k<4;k++) s+=`<circle cx="${160+k*26}" cy="128" r="${2+k%2}" fill="var(--surface)" opacity=".8" class="an-bub" style="--ty:${Math.round(top-118)}px;animation-delay:${-k*.6}s"/>`;
    s+=`</g>`;
  }
  s+=`<line x1="200" y1="2" x2="200" y2="122" stroke="var(--muted)" stroke-width="3"/><g${n?` class="an-flip"`:""}><ellipse cx="190" cy="124" rx="10" ry="4" fill="var(--muted)"/><ellipse cx="210" cy="124" rx="10" ry="4" fill="var(--muted)"/></g>`;
  s+=`<rect x="132" y="16" width="136" height="122" rx="14" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
  if(n&&!done&&!calm()){ // the newest product drops in
    const last=picked[n-1], dry=last===2, water=last===0||last===9;
    s+=`<g class="an-once" style="--ty:${water?0:Math.round(top-20)}px">`+(water?`<rect x="226" y="0" width="7" height="${Math.round(top)}" rx="3" fill="var(--drop)" opacity=".7"/>`
      :dry?`<path d="M220 2h22l3 20h-28z" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>`
      :`<rect x="222" y="2" width="18" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><rect x="226" y="-4" width="10" height="7" fill="var(--accent)"/>`)+`</g>`;
  }
  if(allOk) [[110,30],[296,26],[100,118],[304,112],[320,66],[84,52]].forEach(([x,y],k)=>s+=`<path class="an-pop" style="animation-delay:${k*.08}s" d="M${x} ${y-9}l2.6 6.4l6.4 2.6l-6.4 2.6l-2.6 6.4l-2.6-6.4l-6.4-2.6l6.4-2.6z" fill="var(--amber)"/>`);
  return s+"</svg>";
}
