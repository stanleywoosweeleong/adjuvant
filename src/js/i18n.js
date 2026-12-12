/* ============================== LANGUAGE ==============================
   English text is the key. Translations live in i18n/<lang>.json and are inlined
   below by tools/build.py. Reference entries (REFS) stay in their original language. */
const I18N = /*I18N*/{}/*/I18N*/;
const LANGS = {"en":"English","zh-Hans":"简体中文","zh-Hant":"繁體中文","ms":"Bahasa Melayu"};
const LANGS_SHORT = {"en":"EN","zh-Hans":"简","zh-Hant":"繁","ms":"BM"};
const store = (()=>{ const mem={}; return {
  get:k=>{ try{ return localStorage.getItem("adjuvant."+k); }catch(e){ return mem[k]||null; } },
  set:(k,v)=>{ try{ localStorage.setItem("adjuvant."+k,v); }catch(e){ mem[k]=v; } } }; })();
let LANG = store.get("lang");
const FIRST_LAUNCH = !LANGS[LANG];
if (FIRST_LAUNCH) LANG = "en";
const KEYS = new Set(), MISSING = new Set();
function t(s, vars){
  KEYS.add(s);
  let r = s;
  if (LANG !== "en"){ const d = I18N[LANG] || {}; if (d[s]) r = d[s]; else MISSING.add(s); }
  if (vars) r = r.replace(/\{(\w+)\}/g, (m,k)=> (k in vars ? vars[k] : m));
  return r;
}

