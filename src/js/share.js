/* ============================== SHARE BOX (Woo Brothers standard) ============================== */
const APP_URL="https://stanleywoosweeleong.github.io/adjuvant/";
let shareBack=null;
function shareSay(m,err){ const s=$("#shareStatus"); s.classList.toggle("err",!!err); s.textContent=m; }
function shareMsg(){ return t("Adjuvant: everything about spray adjuvants (the types, how they differ, water quality, density and tank-mix order), with sources."); }
function openShare(){
  shareBack=document.activeElement; dkSheet(false);
  $("#shareUrl").textContent=APP_URL;
  $("#shareWa").href="https://wa.me/?text="+encodeURIComponent(shareMsg()+" "+APP_URL);
  let native=false; try{ native=!!navigator.share&&window.top===window; }catch(e){}
  $("#shareMore").hidden=!native; shareSay("");
  [$("header"),$("main"),$("#wbFoot"),$("#dock")].forEach(n=>n.inert=true);
  $("#shareDlg").hidden=false; setTimeout(()=>$("#shareClose").focus(),30);
}
function closeShare(){
  if($("#shareDlg").hidden) return;
  $("#shareDlg").hidden=true; [$("header"),$("main"),$("#wbFoot"),$("#dock")].forEach(n=>n.inert=false);
  if(shareBack&&shareBack.focus) shareBack.focus();
}
function wireShare(){
  $("#themeBtn").onclick=()=>applyTheme({auto:"light",light:"dark",dark:"auto"}[THEME]);
  $("#shareBtn").onclick=openShare; $("#shareClose").onclick=closeShare;
  $("#shareDlg").addEventListener("click",e=>{ if(e.target===$("#shareDlg")) closeShare(); });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeShare(); });
  $("#shareCopy").onclick=()=>{
    const u=$("#shareUrl");
    const fallback=()=>{ u.focus(); const r=document.createRange(); r.selectNodeContents(u); const sel=getSelection(); sel.removeAllRanges(); sel.addRange(r);
      let ok=false; try{ ok=document.execCommand("copy"); }catch(e){} shareSay(ok?t("Link copied"):t("Couldn't copy automatically. The link is selected; copy it from there."),!ok); };
    try{ navigator.clipboard.writeText(APP_URL).then(()=>shareSay(t("Link copied")),fallback); }catch(e){ fallback(); }
  };
  $("#shareMore").onclick=()=>{ navigator.share({title:t("Adjuvant"),text:shareMsg(),url:APP_URL}).catch(()=>{}); };
}

