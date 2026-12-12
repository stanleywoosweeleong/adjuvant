/* Water tab pictures */
/* Water: what calcium does to a weak-acid herbicide, and how AMS stops it */
function hardSVG(i){
  let s=`<svg class="art" viewBox="0 0 400 170" role="img" aria-label="${t("Herbicide molecules in hard water, and what reaches the leaf")}">`;
  s+=`<rect x="0" y="0" width="400" height="122" rx="12" fill="var(--drop-soft)"/>`;
  s+=`<rect x="0" y="128" width="400" height="8" fill="var(--wax)"/><rect x="0" y="136" width="400" height="34" fill="var(--leaf)"/>`;
  const xs=[60,150,240,330];
  if(i===0){
    xs.forEach((x,k)=>{
      if(k===2){ s+=`<g ${anim("an-late",0,-94,4.5,0)}>${herb(x,152)}</g>`; return; }
      s+=herb(x,62)+`<g ${anim("an-move",k%2?40:-30,k%2?-40:k?44:-34,4.5,(-k*.3).toFixed(1))}>${ion(att(x,"Ca",10,24),62,10,"Ca","amber")}</g>`;
    });
    s+=ion(250,24,10,"Ca","amber");
  } else if(i===2){   // a conditioner wraps each calcium ion, so the herbicide stays free
    xs.forEach((x,k)=>{
      s+=`<g ${anim("an-late",0,-92,4.5,0)}>${herb(x,150)}</g>`;
      s+=ion(x+8,30,10,"Ca","amber")+`<circle cx="${x+8}" cy="30" r="16" fill="none" stroke="var(--drop)" stroke-width="3.5" stroke-dasharray="70 31" ${anim("an-move",k%2?-30:30,30,4.5,0)}/>`;
    });
  } else {
    xs.forEach((x,k)=>{
      s+=`<g ${anim("an-late",0,-92,4.5,0)}>${herb(x,150)}<g ${anim("an-move",20,14,4.5,0)}>${ion(att(x,"NH₄",10,25),150,10,"NH₄","good")}</g></g>`;
      s+=ion(x+8,26,10,"Ca","amber")+`<g ${anim("an-move",k%2?-30:34,40,4.5,0)}>${ion(pair(x+8,"Ca",10,"SO₄",11,24),26,11,"SO₄","drop")}</g>`;
    });
  }
  // labels last, outlined, so molecules passing behind them never hide the words
  s+=`<text x="8" y="114" font-size="14" font-weight="700" fill="var(--drop-ink)" stroke="var(--drop-soft)" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${t("Spray tank")}</text><text x="6" y="163" font-size="14" font-weight="700" fill="#fff">${t("Leaf")}</text>`;
  return s+"</svg>";
}
const hardLegend=()=>`<div class="lg small"><span><i style="background:var(--accent);border-color:var(--accent)"></i>${t("Herbicide")}</span><span><i style="background:var(--amber-soft);border-color:var(--amber)"></i>Ca²⁺ ${t("calcium")}</span><span><i style="background:var(--drop-soft);border-color:var(--drop)"></i>SO₄²⁻ ${t("sulfate")}</span><span><i style="background:var(--good-bg);border-color:var(--good)"></i>NH₄⁺ ${t("ammonium")}</span></div>`;
