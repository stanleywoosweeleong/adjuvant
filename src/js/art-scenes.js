/* "See it happen" scenes with a switch each (Compare and Water tabs). SCENES reads the drawing
   functions when the script loads, so this file comes after the ones that define them. */

const SCENES={
  fx:{h:"On the leaf: what each one does",many:true,opts:["Plain spray","Spreader","Super-spreader","Penetrant or oil","Sticker","Humectant","Too strong"],draw:leafSVG,
    cap:[()=>t("Without help, the spray beads up on the waxy leaf, covers little of it, and only a little of the active gets in.")+c("stock1993","knoche1994"),
         ()=>t("A spreader (surfactant) lowers the surface tension, so the drop flattens and covers more of the leaf.")+c("knoche1994","hazen2000"),
         ()=>t("An organosilicone spreads very thin and can run into the leaf’s pores (stomata). Above about 0.1% it often damages leaves.")+c("field1988","pnw_adj"),
         ()=>t("An oil or penetrant at the label rate softens the wax, so more of the active gets into the leaf.")+c("stock1993","penner2000","pnw_adj","psu_spray"),
         ()=>t("A sticker helps the deposit hold on, so more of it is left after rain. It does not make every product rainproof: keep to the rain-free time on the label.")+c("psu_rain"),
         ()=>t("A humectant keeps the drop wet for longer, so the active stays dissolved and can keep getting in. Without it, the drop dries to crystals that the leaf takes up poorly.")+c("hazen2000","zabkiewicz2000"),
         ()=>t("Too much oil or surfactant, or spraying in the heat, damages the waxy layer and kills leaf cells: brown burn spots.")+c("pnw_adj","uconn_oil")]},
  drift:{h:"Wind while spraying",opts:["No drift agent","With a drift agent"],draw:driftSVG,
    cap:[()=>t("The finest droplets float on the wind and land outside the field: on neighbours, houses, water, or you.")+c("hilz2013","epa_drt"),
         ()=>t("A drift reduction agent, with the right nozzle and pressure, makes fewer very fine droplets, so more spray lands where you aim. It does not make spraying in strong wind safe.")+c("hilz2013","epa_drt")]},
  hard:{h:"What hard water does, and how AMS helps",opts:["Hard water","AMS added first"],draw:hardSVG,
    cap:[()=>t("In hard water, calcium and magnesium latch onto weak-acid herbicides such as glyphosate. The leaf takes up the bound herbicide poorly, so it works less well.")+c("thelen1995","nalewaja1993"),
         ()=>t("With AMS put in before the herbicide, sulfate ties up the calcium, and ammonium pairs with the herbicide instead. The leaf takes up this form readily.")+c("thelen1995","nalewaja1993")]},
};
function sceneBox(k,{card=true,tag="h3",extra=""}={}){
  const S=SCENES[k];
  return `<div class="${card?"card ":""}scene" data-scene="${k}"><${tag}>${t(S.h)}</${tag}>
    <div class="seg${S.many?" many":""}" role="group" aria-label="${t(S.h)}">${S.opts.map((o,i)=>`<button type="button" data-i="${i}" aria-pressed="${i?"false":"true"}">${t(o)}</button>`).join("")}</div>
    <div class="sv">${S.draw(0)}</div>${extra}<p class="small scap">${S.cap[0]()}</p></div>`;
}
function wireScenes(){
  $$(".scene").forEach(sc=>{ const S=SCENES[sc.dataset.scene];
    sc.querySelector(".seg").onclick=e=>{ const b=e.target.closest("button"); if(!b) return; const i=+b.dataset.i;
      sc.querySelectorAll(".seg button").forEach(x=>x.setAttribute("aria-pressed",x===b));
      sc.querySelector(".sv").innerHTML=S.draw(i); sc.querySelector(".scap").innerHTML=S.cap[i](); annotate(sc.querySelector(".scap")); };
  });
}

