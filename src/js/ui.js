/* ============================== ROUTER ============================== */
const RENDER={overview:viewOverview,types:viewTypes,compare:viewCompare,choose:viewChoose,water:viewWater,mix:viewMix,new:viewNew,sources:viewSources};
let cur=0;
/* Theme: automatic (follows the phone), light or dark; the choice is remembered. */
let THEME=["light","dark"].includes(store.get("theme"))?store.get("theme"):"auto";
const THEME_ICON={auto:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" stroke="none"/></svg>',
 light:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',
 dark:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'};
const THEME_LABEL={auto:"Theme: automatic",light:"Theme: light",dark:"Theme: dark"};
function paintTheme(){ const b=$("#themeBtn"); b.innerHTML=THEME_ICON[THEME]; b.setAttribute("aria-label",t(THEME_LABEL[THEME])); b.title=t(THEME_LABEL[THEME]); }
function applyTheme(m){ THEME=m; const r=document.documentElement;
  if(m==="auto") r.removeAttribute("data-theme"); else r.setAttribute("data-theme",m);
  try{ if(m==="auto") localStorage.removeItem("adjuvant.theme"); else store.set("theme",m); }catch(e){}
  paintTheme(); }
function chrome(){
  document.documentElement.lang = LANG;
  document.title = t("Adjuvant");
  $("#appname").textContent = t("Adjuvant");
  $("#tagline").textContent = t("Everything about spray adjuvants · types, water, density, mixing, what's new · with citations");
  $("#langcur").innerHTML = `<span class="long">${LANGS[LANG]}</span><span class="short">${LANGS_SHORT[LANG]}</span>`;
  $("#langbtn").setAttribute("aria-label", t("Language"));
  paintTheme();
  $("#langmenu").innerHTML = Object.keys(LANGS).map(l=>`<button type="button" data-lang="${l}" lang="${l}" aria-current="${l===LANG}">${LANGS[l]}</button>`).join("");
  $("#dkPrev").setAttribute("aria-label",t("Previous section")); $("#dkPrev").title=t("Previous section");
  $("#dkNext").setAttribute("aria-label",t("Next section")); $("#dkNext").title=t("Next section");
  $("#dkSheetT").textContent=t("All sections"); $("#dkClose").setAttribute("aria-label",t("Close")); $("#dkClose").title=t("Close");
  dkPaintList();
  $("#shareBtn").setAttribute("aria-label",t("Share this app")); $("#shareBtn").title=t("Share this app");
  $("#shareTitle").textContent=t("Share this app"); $("#shareHint").textContent=t("Scan this code with a phone camera to open the app.");
  $("#shareWaT").textContent=t("Share on WhatsApp"); $("#shareCopy").textContent=t("Copy link"); $("#shareMore").textContent=t("More…");
  $("#shareClose").setAttribute("aria-label",t("Close")); $("#shareClose").title=t("Close");
  /* "More apps:" is translated; the link text "Woo Brothers · woobrothers.my" never is.
     A full-width Chinese colon carries its own space, so no space after it in Chinese. */
  $("#verLbl").textContent=t("Version");
  $$(".wb-more").forEach(e=>{ e.textContent=t("More apps:"); if(e.nextSibling&&e.nextSibling.nodeType===3) e.nextSibling.textContent=LANG.startsWith("zh")?"":" "; });
  $("#toastmsg").textContent = t("A new version is ready");
  $("#toastgo").textContent = t("Refresh");
  $("#tabs").innerHTML=VIEWS.map(v=>`<button role="tab" id="tab-${v.id}" aria-controls="view-${v.id}" aria-selected="false" data-v="${v.id}">${t(v.label)}</button>`).join("");
}
function build(){
  chrome();
  $("#main").innerHTML=VIEWS.map(v=>`<section class="view" role="tabpanel" id="view-${v.id}" aria-labelledby="tab-${v.id}">${RENDER[v.id]()}</section>`).join("");
  AB_BUILDING=true; wireViews(); AB_BUILDING=false; rangeFill();
  annotate($("#main"));
  show(VIEWS[cur].id,{keepScroll:true,noHash:true});
}
/* ---------- bottom bar, as in the Plant Physiology and Soil Recovery apps ----------
   "where" shows the current section (tap it for the list of all sections); previous and next step one
   section. Sources is a reference page: it comes after a divider and is not numbered. */
const DK_REF=["sources"];
const DK_NUM=VIEWS.map(v=>v.id).filter(id=>!DK_REF.includes(id));
const dkLabel=id=>{ const n=DK_NUM.indexOf(id), v=VIEWS.find(x=>x.id===id); return (n>=0?(n+1)+". ":"")+t(v.label); };
function dkPaintList(){
  $("#dkList").innerHTML=VIEWS.map(v=>(v.id===DK_REF[0]?"<hr>":"")+`<a href="#${v.id}" data-v="${v.id}"><span class="num">${DK_NUM.includes(v.id)?DK_NUM.indexOf(v.id)+1:""}</span><span>${t(v.label)}</span></a>`).join("");
}
function dkPaint(){
  const id=VIEWS[cur].id, n=VIEWS.length, zh=LANG.startsWith("zh");
  $$("#dkList a").forEach(a=>{ if(a.dataset.v===id) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  $("#dkProg").style.width=(cur/(n-1)*100)+"%";
  $("#dkPrev").disabled=cur===0; $("#dkNext").disabled=cur===n-1;
  $("#dkWhereLbl").textContent=dkLabel(id);
  const k=DK_NUM.indexOf(id);
  $("#dkWhere").setAttribute("aria-label",t("All sections")+(zh?"：":": ")+(k>=0?t("section {n} of {t}",{n:k+1,t:DK_NUM.length})+(zh?"，":", "):"")+t(VIEWS[cur].label));
}
function dkAnnounce(){ const s=$("#dkSay"); s.textContent=""; setTimeout(()=>{ s.textContent=dkLabel(VIEWS[cur].id); },50); }
function dkSheet(open){
  const sh=$("#dkSheet"), was=!sh.hidden; if(open===was) return;
  sh.hidden=$("#dkBack").hidden=!open; $("#dkWhere").setAttribute("aria-expanded",String(open));
  [$("header"),$("main")].forEach(x=>x.inert=open);   // the page behind is out of reach; the bar stays usable
  if(open){ const a=$('#dkList [aria-current="page"]'); if(a){ a.scrollIntoView({block:"nearest"}); a.focus(); } }
  else if(sh.contains(document.activeElement)) $("#dkWhere").focus();
}
/* paint each slider's filled part up to the handle */
function rangeFill(){ $$('input[type=range]').forEach(el=>{ const mn=+el.min||0, mx=+el.max||100; el.style.setProperty("--p",((el.value-mn)/(mx-mn)*100)+"%"); }); }
document.addEventListener("input",e=>{ if(e.target.type==="range") rangeFill(); });
function show(id,opts={}){
  const i=VIEWS.findIndex(v=>v.id===id); if(i<0) return; cur=i;
  $$("#tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.v===id));
  $$("section.view").forEach(s=>s.classList.toggle("on",s.id==="view-"+id));
  dkPaint();
  if(!opts.keepScroll) window.scrollTo({top:0});
  try{ if(!opts.noHash) history.replaceState(null,"","#"+id);}catch(e){}
}
/* a source in the list: Sources tab, scrolled to it, briefly highlighted. Used by citation taps, and by a link
   such as …#ref-knoche1994 opened in a new tab or pasted */
function goRef(k){
  const li=$("#ref-"+k); if(!li) return false;
  show("sources",{noHash:true}); li.scrollIntoView({block:"center"});
  li.classList.add("flash"); setTimeout(()=>li.classList.remove("flash"),1800); return true;
}
function openType(id){
  show("types",{});
  /* a category chip (e.g. Utility) hides the other groups: go back to All, or the card would open out of sight */
  const all=$('#typeFilter [data-f="all"]'); if(all&&all.getAttribute("aria-pressed")!=="true") all.click();
  const q=$("#typeSearch"); if(q&&q.value){ q.value=""; q.dispatchEvent(new Event("input")); $$("#typeList details[open]").forEach(o=>o.open=false); }
  const d=$("#type-"+id); if(!d) return; $$("#typeList details[open]").forEach(o=>{ if(o!==d) o.open=false; }); d.open=true;
  setTimeout(()=>d.scrollIntoView({behavior:"smooth",block:"start"}),50);
}
function setLang(l){
  if(!LANGS[l]) return false;
  const changed = l!==LANG;
  LANG=l; store.set("lang",LANG);      // save even when unchanged, so the picker never returns
  if(changed) build();
  return true;
}
function showLangPick(on){
  $("#langpick").hidden=!on;
  document.body.classList.toggle("picking",on);
  [$("header"),$("main"),$("#wbFoot"),$("#dock")].forEach(n=>n.inert=on);
}
/* wiring that survives re-renders: attach once */
function wireOnce(){
  wireShare();
  $("#tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b) show(b.dataset.v)});
  /* one step per tap: a quick second tap within half a second is ignored, so no section is skipped */
  let dkAt=0; const dkGo=d=>{ const j=cur+d, now=Date.now(); if(j<0||j>=VIEWS.length||now-dkAt<500) return; dkAt=now; show(VIEWS[j].id); dkAnnounce(); };
  $("#dkPrev").onclick=()=>dkGo(-1);
  $("#dkNext").onclick=()=>dkGo(1);
  $("#dkWhere").onclick=()=>dkSheet($("#dkSheet").hidden);
  $("#dkClose").onclick=()=>dkSheet(false);
  $("#dkBack").onclick=()=>dkSheet(false);
  $("#dkList").addEventListener("click",e=>{ const a=e.target.closest("a"); if(!a) return; e.preventDefault(); dkSheet(false); show(a.dataset.v); dkAnnounce(); });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape") dkSheet(false); });
  document.addEventListener("click",e=>{
    const a=e.target.closest("a[data-ref]");
    if(a){ e.preventDefault(); goRef(a.dataset.ref); return; }
    const to=e.target.closest("[data-to]"); if(to){ e.preventDefault(); const el=$("#"+to.dataset.to), sec=el&&el.closest("section.view"); if(!el||!sec) return;
      show(sec.id.slice(5),{}); if(el.tagName==="DETAILS") el.open=true; setTimeout(()=>el.scrollIntoView({behavior:"smooth",block:"start"}),50); return; }
    const g=e.target.closest("[data-go]"); if(g){ e.preventDefault(); openType(g.dataset.go); return; }
    if(!e.target.closest("#langmenu,#langbtn")){ $("#langmenu").hidden=true; $("#langbtn").setAttribute("aria-expanded","false"); }
  });
  document.addEventListener("keydown",e=>{ if(e.key==="Enter"){ const g=e.target.closest&&e.target.closest("div[data-go]"); if(g){ e.preventDefault(); openType(g.dataset.go); } } });
  $("#langbtn").onclick=()=>{ const m=$("#langmenu"); m.hidden=!m.hidden; $("#langbtn").setAttribute("aria-expanded",String(!m.hidden)); };
  $("#langmenu").onclick=e=>{ const b=e.target.closest("[data-lang]"); if(!b) return; $("#langmenu").hidden=true; setLang(b.dataset.lang); };
  $("#langpick").onclick=e=>{ if(setLang(e.target.getAttribute("data-lang"))){ showLangPick(false); window.scrollTo(0,0); } };
  $("#toastgo").onclick=()=>location.reload();
  $("#toastx").onclick=()=>{ $("#toast").hidden=true; };
  window.addEventListener("hashchange",()=>{const h=location.hash.slice(1); if(h.startsWith("ref-")) goRef(h.slice(4)); else if(VIEWS.some(v=>v.id===h)) show(h,{noHash:true});});
}
/* wiring inside the rendered views: redone after every build() */
function wireViews(){
  /* droplet: drag the slider, or Play: the surfactant gets stronger and the drop spreads, seen from above and from the side.
     Tap again to pause; at the end the button replays. */
  cancelAnimationFrame(stRaf); stRaf=0;
  const st=$("#stSlider"), pb=$("#stPlay");
  const dv=(v=+st.value)=>{ const m=72-v; st.setAttribute("aria-valuetext",Math.round(m)+" mN/m"); $("#dropViz").innerHTML=dropSVG(m); };
  const lab=()=>{ const k=stRaf?"pause":+st.value>=52?"replay":"play";
    pb.innerHTML=`<span aria-hidden="true">${{play:"▶",pause:"❚❚",replay:"↺"}[k]}</span> ${t({play:"Play",pause:"Pause",replay:"Replay"}[k])}`; };
  const stop=()=>{ cancelAnimationFrame(stRaf); stRaf=0; lab(); };
  st.oninput=()=>{ stop(); dv(); };
  pb.onclick=()=>{
    if(stRaf){ stop(); dv(); return; }
    if(+st.value>=52) st.value=0;
    const v0=+st.value, DUR=6000*(52-v0)/52, t0=performance.now();
    const step=now=>{ const v=v0+(52-v0)*Math.min(1,(now-t0)/DUR); st.value=Math.round(v); dv(v);
      if(v<52) stRaf=requestAnimationFrame(step); else stop(); };
    stRaf=requestAnimationFrame(step); lab(); };
  lab(); dv();
  let f="all", lastQ="";
  const filt=()=>{const q=$("#typeSearch").value.toLowerCase().trim();
    if(lastQ&&!q) $$("#typeList details[open]").forEach(o=>o.open=false);   // search cleared: close the matches it opened
    lastQ=q;
    $$("#typeList details").forEach(d=>{const okC=f==="all"||d.dataset.cls===f; const okQ=!q||d.textContent.toLowerCase().includes(q); d.style.display=okC&&okQ?"":"none"; if(q&&okC&&okQ) d.open=true;});
    $$("#typeList .tgroup").forEach(g=>g.style.display=[...g.querySelectorAll("details")].some(d=>d.style.display!=="none")?"":"none");};
  /* an opened tile moves to a full row of its own: keep its title in view */
  /* myth cards (Overview) and safe-mixing cards (Mixing): one open at a time */
  document.querySelectorAll("details.card.myth,details.card.safe").forEach(d=>d.addEventListener("toggle",()=>{ if(d.open) d.closest("section.view").querySelectorAll("details.card.myth[open],details.card.safe[open]").forEach(o=>{ if(o!==d) o.open=false; }); }));
  /* one open at a time (except while searching, when every match opens): opening a type, by tap or from a
     myth card's link, closes the one opened before, so the page never grows into a long stack of open cards */
  /* Closing a card above the one tapped would pull the page up under the finger: close it just before the
     tap opens the new one, then scroll by the same amount, so the tapped title stays exactly where it was. */
  $$("#typeList details").forEach(d=>d.querySelector("summary").addEventListener("click",()=>{
    if(d.open||$("#typeSearch").value) return;
    const sm=d.querySelector("summary"), y0=sm.getBoundingClientRect().top;
    $$("#typeList details[open]").forEach(o=>o.open=false);
    const dy=sm.getBoundingClientRect().top-y0; if(dy) window.scrollBy(0,dy);
  }));
  $("#typeFilter").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;f=b.dataset.f;$$("#typeFilter .chip").forEach(x=>x.setAttribute("aria-pressed",x===b));filt();};
  $("#typeSearch").oninput=filt;
  const cmp=()=>{ $("#cmpOut").innerHTML=cmpHTML($("#cmpA").value,$("#cmpB").value); annotate($("#cmpOut")); };
  $("#cmpA").onchange=cmp;$("#cmpB").onchange=cmp;cmp();
  $$("#view-choose select").forEach(s=>s.onchange=renderChoose);
  /* the formulation and ester/salt answers describe one product's label: a new product starts again from
     "Not sure" (crop, weather, water, drift and sprayer answers stay) */
  $("#qProd").onchange=()=>{ ["qForm","qEster"].forEach(id=>{ const s=$("#"+id); if(s) s.selectedIndex=0; }); renderChoose(); };
  renderChoose();
  $$("#view-water input,#view-water select").forEach(s=>s.addEventListener("input",renderWater)); renderWater();
  $("#phReplay").onclick=()=>{ $("#phChart").innerHTML=phChartSVG(); };
  clearInterval(jarTimer); jarTimer=0;
  const jp=$("#jarPlay"), jarLab=()=>{ const k=jarTimer?"pause":jarStep>=4?"replay":"play";
    jp.innerHTML=`<span aria-hidden="true">${{play:"▶",pause:"❚❚",replay:"↺"}[k]}</span> ${t({play:"Play",pause:"Pause",replay:"Replay"}[k])}`; };
  const jarGo=k=>{ jarStep=k; $("#jarPic").innerHTML=jarStepSVG(k);
    $$("#jarCard .jarsteps .chip").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.j===k));
    $$("#jarCard .jarlist li").forEach((li,i)=>li.classList.toggle("on",i===k)); jarLab(); };
  const jarStop=()=>{ clearInterval(jarTimer); jarTimer=0; jarLab(); };
  jp.onclick=()=>{ if(jarTimer){ jarStop(); return; }
    if(jarStep>=4) jarGo(0);
    jarTimer=setInterval(()=>{ if(jarStep>=4){ jarStop(); return; } jarGo(jarStep+1); if(jarStep>=4) jarStop(); },3200); jarLab(); };
  $("#jarCard .jarsteps").onclick=e=>{ const b=e.target.closest("[data-j]"); if(!b) return; jarStop(); jarGo(+b.dataset.j); };
  $("#jarCard").addEventListener("toggle",()=>{ if(!$("#jarCard").open) jarStop(); });
  jarGo(jarStep);
  // banana leaf test: one pass of the drops spreading, like the jar test's Play / Pause / Replay
  const lp=$("#leafPlay"), lpic=$("#leafPic"); let leafRun=false, leafDone=false;
  const leafLab=()=>{ const k=leafRun&&!lpic.classList.contains("paused")?"pause":leafDone?"replay":"play";
    lp.innerHTML=`<span aria-hidden="true">${{play:"▶",pause:"❚❚",replay:"↺"}[k]}</span> ${t({play:"Play",pause:"Pause",replay:"Replay"}[k])}`; };
  const leafStop=()=>{ leafRun=false; lpic.classList.remove("playing","paused"); leafLab(); };
  lp.hidden=calm();                       // reduced motion: the still picture, no button
  lp.onclick=()=>{
    if(leafRun){ lpic.classList.toggle("paused"); leafLab(); return; }
    lpic.classList.remove("playing","paused"); void lpic.getBoundingClientRect(); lpic.classList.add("playing");
    leafRun=true; leafDone=false; leafLab(); };
  lpic.addEventListener("animationend",e=>{ const all=$$("#leafPic .an-bead"); if(e.target!==all[all.length-1]) return;
    leafRun=false; leafDone=true; lpic.classList.remove("paused"); leafLab(); });
  $("#leafTest").addEventListener("toggle",()=>{ if(!$("#leafTest").open) leafStop(); });
  leafLab();
  $("#pool").onclick=e=>{const b=e.target.closest("[data-i]");if(!b)return;picked.push(+b.dataset.i);renderMix();};
  $("#mixReset").onclick=()=>{picked=[];shuffled=null;renderMix();};
  $("#mixShow").onclick=()=>{picked=[...ORDER.keys()];renderMix();};
  renderMix();
  wireScenes();
}
const start=(location.hash||"").slice(1);
if(VIEWS.some(v=>v.id===start)) cur=VIEWS.findIndex(v=>v.id===start);
wireOnce();
build();
if(start.startsWith("ref-")) goRef(start.slice(4));
if(FIRST_LAUNCH){ showLangPick(true); $("#langpick").focus(); }

/* ============================== PWA ==============================
   The worker serves the saved app instantly; the page asks it to "check" for a
   newer index.html on launch and on return to the foreground. */
if("serviceWorker" in navigator && location.protocol!=="file:"){
  /* An installed app on iPhone is seldom reloaded: iOS keeps the page in memory and resumes it for days, and can
     pause it (or stop the worker) before a one-off "updated" message arrives. So the page does not wait to be told:
     each time it opens or comes back, it asks the worker which version is saved and compares it with its own
     release stamp. If they differ, the bar shows, and shows again on every return until the page is reloaded. */
  const MINE=(($("#verId")||{}).textContent||"").trim();
  const ask=type=>navigator.serviceWorker.ready.then(reg=>{ if(!reg.active) return;
    const ch=new MessageChannel();
    ch.port1.onmessage=e=>{ const v=e.data&&e.data.version; if(differs(v)) $("#toast").hidden=false; };
    reg.active.postMessage({type},[ch.port2]); }).catch(()=>{});
  /* only a release page compares (a dev or draft page has no dated stamp) */
  const RE=/^\d{4}-\d{2}-\d{2} · [0-9a-f]{7}$/, differs=v=>RE.test(MINE)&&RE.test(v||"")&&v!==MINE;
  /* offline: no download, but an update saved earlier can still be offered */
  const askForUpdate=()=>ask(navigator.onLine===false?"version":"check");
  navigator.serviceWorker.addEventListener("message",e=>{ if(e.data==="updated") ask("version"); });
  window.addEventListener("load",()=>{ navigator.serviceWorker.register("./sw.js").then(askForUpdate).catch(()=>{}); });
  document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible") askForUpdate(); });
  /* iOS can restore a paused page from memory without a visibility change */
  window.addEventListener("pageshow",e=>{ if(e.persisted) askForUpdate(); });
}
