/* ---------- Mixing ---------- */
// [step, note, rank]. Steps with the same rank may go in either order.
const ORDER = [
 ["Fill the tank half full of clean water; start agitation","Agitation runs the whole time.",1],
 ["Adjuvant whose label says \"add first\"","Some adjuvants are made to go in early; their own label wins over the general order.",2],
 ["Water-soluble bags, then dry products one at a time (WG, WP, soluble granules)","Wait 3–5 minutes after each, until it has dispersed.",3],
 ["Ammonium sulfate (AMS), then compatibility agent and defoamer if needed","AMS must dissolve before the liquid pesticides go in. Some labels say to add it first, straight after the water.",4],
 ["Suspensions and emulsions in water: SC, SE, EW, CS","",5],
 ["Liquid drift reduction agent","Long pumping can break down some polymer drift agents, so add it late and spray soon after. If its label says to add it last, do that.",6],
 ["EC, OD and SL","",7],
 ["Other adjuvants: surfactants, oils, stickers","Unless their own label says to add them first. Oil added early can coat dry particles.",8],
 ["Foliar fertilizer and micronutrients","",9],
 ["Top up with water, then check the pH and adjust it if needed","Adjust the pH at the end, to the range on the label.",10],
];
const RANKS = ORDER.map(o=>o[2]).sort((a,b)=>a-b);
const inPlace = (i,k) => ORDER[i][2]===RANKS[k];
const FIRST_LAST = {
 first:[["label","Some drift-control, deposition-aid and multi-purpose adjuvant blends are made to go in early. Example: lecithin-based penetrants (lecithin + alcohol ethoxylate + propionic acid), whose labels say to add them to the water before the pesticide when they are used to lower the pH. The adjuvant's own label wins over the general order.",["whitford_adj","mcmullan2000","li700_au","li700_ca"]]],
 mid:["Dry products: water-soluble bags, then WG, WP and soluble granules one at a time. Wait 3–5 minutes after each.",
      ["wc","After the dry products and before the liquid pesticides. Some guides and labels put AMS in first, straight into the water. Either way, dissolve it completely before the liquid pesticides go in, so the sulfate meets the calcium and magnesium in hard water before the pesticide does.",["cornell_psep","psu_mix","thelen1995","unl_ams"]],
      ["comp","Before the liquid pesticides, especially when mixing with liquid fertilizer.",["cornell_psep","mcmullan2000"]],
      ["def","Add it early, before the pesticides: it prevents foam better than it removes it. If foam still forms, add a little more.",["foambuster_label","okstate_mix","cornell_psep"]],
      "Suspensions and emulsions in water: SC, SE, EW, CS.",
      ["dra","After the suspensions and emulsions, and before EC, OD and SL. Long pumping and stirring can break down some polymer drift agents, so keep the pumping short. Many drift-agent labels say to add it last: then do that.",["cornell_psep","ppp122","vt_bse351","hilz2013","farmprogress2018"]],
      "EC, OD and SL."],
 last:[["nis","Adjuvants go in after the pesticides: most labels say to add them last. Surfactants or oils already in the tank can stop dry granules from breaking up.",["cornell_psep","psu_mix","vt_bse351","whitford_adj","ppp122"]],
       ["oss","A surfactant too: add near the end, then spray promptly, since it breaks down in acidic water.",["silwet_label","policello2020","knoche1994"]],
       ["coc","Add it near the end, after the pesticides. Oil added early can coat dry particles so they do not disperse.",["ppp122","whitford_adj","mcmullan2000"]],
       ["dep","Goes in with the other adjuvants, after the pesticides, unless its own label says otherwise.",["cornell_psep","mcmullan2000"]],
       ["ff","The last product into the tank, after the adjuvants, when water is the carrier. If a liquid fertilizer such as UAN is the carrier, it goes in first instead.",["cornell_psep","ppp122"],"Foliar fertilizer and micronutrients"],
       ["ph","Measure the pH of the full tank, then adjust it to the label's range: acidifiers can push it too low. If a label says to buffer the water before adding that product, do so. Some labels do not allow pH adjusters at all.",["ppp122","whitford_water"]]],
};
function firstLastCard(){
  const item=([id,why,refs,label])=>{
    if(id==="label") return `<details class="it label fold"><summary><span class="ic">!</span><b>${t("Any adjuvant whose label says \"add first\"")}</b></summary><p class="r">${t(why)}${c(...refs)}</p></details>`;
    const x=TYPES.find(y=>y.id===id);
    if(!x) return `<details class="it fold"><summary><span class="ic">+</span><b>${t(label)}</b></summary><p class="r">${t(why)}${c(...refs)}</p></details>`;
    return `<details class="it fold"><summary><span class="ic">${x.ic}</span><b>${t(x.name)}</b></summary><p class="r">${t(why)}${c(...refs)} <a class="more" href="#types" data-go="${id}">${t("More about it")} ›</a></p></details>`; };
  return `<div class="card">
   <h3>${t("Which adjuvants go in first, and which last")}</h3>
   <p class="small muted">${t("Start with the tank half full of clean water and the agitator running. Tap a name to see why.")}</p>
   <div class="fl">
    <div class="col first"><h4><span class="n">1</span>${t("Goes in first")}</h4>${FIRST_LAST.first.map(item).join("")}</div>
    <div class="arrow" aria-hidden="true">→</div>
    <div class="col mid"><h4><span class="n">2</span>${t("Then the pesticides, in this order")}</h4><ol>${FIRST_LAST.mid.map(m=>`<li>${typeof m==="string"?t(m):item(m)}</li>`).join("")}</ol>
      <p class="small muted" style="margin:10px 0 0">${t("Let each product disperse before adding the next.")}</p></div>
    <div class="arrow" aria-hidden="true">→</div>
    <div class="col last"><h4><span class="n">3</span>${t("Goes in last")}</h4><p class="small muted" style="margin:-4px 0 8px">${t("…unless the adjuvant's own label says to add it first.")}</p>${FIRST_LAST.last.map(item).join("")}</div>
   </div>
   <div class="note small">${t("<b>The label decides.</b> Some products state their own order on the label. An adjuvant already built into a product goes in with that product.")}${c("ppp122","green2007")}</div>
  </div>`;
}
