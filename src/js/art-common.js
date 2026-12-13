/* ============================== ILLUSTRATIONS ==============================
   Small animated drawings. Every moving part is drawn where it ends up and the CSS animation only
   brings it there, so with "reduce motion" switched on the still picture tells the same story.
   Colours come from the theme variables, so light and dark mode both work. */
const calm=()=>!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
/* Short local name for an abbreviation. English (and Malay) labels use the letters, so those stay;
   Chinese readers get a Chinese name. The key's English text is the abbreviation itself. */
const ab=k=>t(`${k} (abbreviation)`).replace(" (abbreviation)","");
const typeName=id=>t((TYPES.find(x=>x.id===id)||{}).name||id);
/* an-move/an-fall/an-late start at (x+fx, y+fy) and end at the drawn place */
const anim=(cls,fx,fy,d,dl)=>`class="${cls}" style="--fx:${Math.round(fx)}px;--fy:${Math.round(fy)}px;--d:${d}s;animation-delay:${dl}s"`;
const badge=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="10" fill="var(--ink)"/><text x="${x}" y="${y+4.5}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--surface)">${n}</text>`;
/* a cloud w wide and h tall, its top at y */
const cloud=(x,y,w,h=30)=>`<g fill="var(--line)"><ellipse cx="${x+w*.3}" cy="${y+h*.55}" rx="${w*.2}" ry="${h*.42}"/><ellipse cx="${x+w*.55}" cy="${y+h*.45}" rx="${w*.22}" ry="${h*.45}"/><ellipse cx="${x+w*.76}" cy="${y+h*.6}" rx="${w*.16}" ry="${h*.36}"/><rect x="${x+w*.06}" y="${y+h*.5}" width="${w*.88}" height="${h*.5}" rx="${h*.25}"/></g>`;
const rainLines=(xs,y,len,dy,d)=>xs.map((x,i)=>`<line x1="${x}" y1="${y}" x2="${x-3}" y2="${y+len}" stroke="var(--drop)" stroke-width="2.5" stroke-linecap="round" class="an-rain" style="--ty:${dy}px;--d:${d}s;animation-delay:${(-i*d/xs.length*1.7%d).toFixed(2)}s"/>`).join("");

/* Phone size, ion pills and the herbicide pill: used by the Water and Types pictures */
const PHONE=()=>matchMedia("(max-width:520px)").matches, MINF=()=>PHONE()?12:0;
const ION={amber:["--amber-soft","--amber","--amber-ink"],drop:["--drop-soft","--drop","--drop-ink"],good:["--good-bg","--good","--good"]};
// On phones an ion is a pill as wide as its 12-unit label; ionHW is its half-width, att() puts one against a herbicide molecule
// An ion is a pill as wide as its label (on phones the label is 12 units); ionHW is its half-width, att() puts one against a herbicide molecule
const ionF=r=>PHONE()?12:r>10?9.5:10;
const ionHW=(lab,r)=>Math.max(PHONE()?r+3:r,(textW(lab,ionF(r),800)+(PHONE()?10:8))/2);
const att=(x,lab,r,desk)=>Math.max(x+desk,x+15+ionHW(lab,r)-2);
const pair=(x,a,ra,b,rb,desk)=>Math.max(x+desk,x+ionHW(a,ra)+ionHW(b,rb)-2);
const ion=(x,y,r,lab,v,fixed)=>{ const [f,st,ink]=ION[v];
  if(fixed) return `<circle cx="${x}" cy="${y}" r="${r}" fill="var(${f})" stroke="var(${st})" stroke-width="2"/><text x="${x}" y="${y+3.5}" text-anchor="middle" font-size="${r>10?9.5:10}" font-weight="800" fill="var(${ink})">${lab}</text>`;
  const hw=ionHW(lab,r), h=PHONE()?r+3:r;
  return `<rect x="${(x-hw).toFixed(1)}" y="${y-h}" width="${(2*hw).toFixed(1)}" height="${2*h}" rx="${h}" fill="var(${f})" stroke="var(${st})" stroke-width="2"/><text x="${x}" y="${y+(PHONE()?4.2:3.5)}" text-anchor="middle" font-size="${ionF(r)}" font-weight="800" fill="var(${ink})">${lab}</text>`; };
const herb=(x,y)=>`<rect x="${x-15}" y="${y-8}" width="30" height="16" rx="8" fill="var(--accent)"/><circle cx="${x-6}" cy="${y}" r="2.4" fill="var(--on-accent)"/><circle cx="${x+5}" cy="${y}" r="2.4" fill="var(--on-accent)"/>`;
/* Captions under the pictures are centred in their panel. A translation can be longer than the English, so
   each centred caption is measured: if it is too wide for its panel it wraps onto two lines, and if it is
   still too wide it gets a little smaller (not below 10 px). */
let _cv=null;
function textW(str,size,weight){
  _cv=_cv||document.createElement("canvas").getContext("2d");
  _cv.font=`${weight} ${size}px ${getComputedStyle(document.documentElement).getPropertyValue("--f-body")||"sans-serif"}`;
  return _cv.measureText(str.replace(/<[^>]+>/g,"")).width;
}
// Greedy line wrap at spaces, or after Chinese commas and dots, to fit max units
function wrapLines(str,size,weight,max){
  const parts=str.match(/[^ 、，·]+[、，·]?\s*|[ ·]+/g)||[str], out=[]; let cur="";
  parts.forEach(p=>{ const next=cur+p; if(cur&&textW(next.trim(),size,weight)>max){ out.push(cur.trim()); cur=p.trimStart(); } else cur=next; });
  if(cur.trim()) out.push(cur.trim()); return out;
}
function split2(str){
  const sp=[...str.matchAll(/ /g)].map(m=>m.index);
  if(!sp.length){ const m=Math.ceil(str.length/2); return [str.slice(0,m),str.slice(m)]; }   // Chinese: no spaces
  const mid=str.length/2, i=sp.reduce((a,b)=>Math.abs(b-mid)<Math.abs(a-mid)?b:a);
  return [str.slice(0,i),str.slice(i+1)];
}
// On phones, picture labels never go below 12 units (the picture is shown at about ¾ size there)
function bumpText(svg){ const m=MINF(); if(!m) return;
  svg.querySelectorAll("text[font-size],tspan[font-size]").forEach(t=>{ if(+t.getAttribute("font-size")<m) t.setAttribute("font-size",m); });
}
new MutationObserver(ms=>ms.forEach(r=>r.addedNodes.forEach(n=>{ if(n.nodeType!==1) return;
  if(n.matches("svg.art")) bumpText(n); else if(n.closest("svg.art")) bumpText(n.closest("svg.art")); else n.querySelectorAll("svg.art").forEach(bumpText);
}))).observe(document.documentElement,{childList:true,subtree:true});
function fitCaps(svg){
  const vb=svg.match(/viewBox="0 0 400 ([\d.]+)"/); let bottom=0; const mf=MINF();
  const out=svg.replace(/<text x="([\d.]+)" y="([\d.]+)" text-anchor="middle" font-size="([\d.]+)"((?: font-weight="\d+")?)([^>]*)>([^<]*)<\/text>/g,(m,x,y,fs,fw,rest,txt)=>{
    x=+x; y=+y; const f0=fs; fs=Math.max(+fs,mf); m=m.replace(`font-size="${f0}"`,`font-size="${fs}"`);
    const w=fw?+fw.match(/\d+/)[0]:400, max=2*Math.min(x-4,396-x)-6;
    if(max<=0||textW(txt,fs,w)<=max) return m;
    if(x===200){   // a full-width footer: make it smaller rather than add a line (on phones: a second line below)
      let size=fs; while(size>Math.max(9.5,mf)&&textW(txt,size,w)>max) size-=.5;
      if(mf&&textW(txt,size,w)>max){ const two=split2(txt); bottom=Math.max(bottom,y+size*1.2+size*.32);
        return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}"${fw}${rest}><tspan x="${x}">${two[0]}</tspan><tspan x="${x}" dy="${(size*1.2).toFixed(1)}">${two[1]}</tspan></text>`; }
      return m.replace(`font-size="${fs}"`,`font-size="${size}"`+(textW(txt,size,w)>max?` textLength="${max}" lengthAdjust="spacingAndGlyphs"`:""));
    }
    /* a little too wide (wider fonts, e.g. DejaVu Sans on Linux): first make it up to 15% smaller on one line */
    let one=fs; while(one>Math.max(fs*.85,10,mf)&&textW(txt,one,w)>max) one-=.5;
    if(textW(txt,one,w)<=max) return m.replace(`font-size="${fs}"`,`font-size="${one}"`);
    const two=split2(txt); let size=fs;
    while(size>Math.max(10,mf)&&Math.max(textW(two[0],size,w),textW(two[1],size,w))>max) size-=.5;
    const d=size*.62;
    /* two lines would push the first one above the picture's top edge (a heading): squeeze it onto one line instead */
    if(y-d-size<1) return m.replace(`font-size="${fs}"`,`font-size="${one}" textLength="${max}" lengthAdjust="spacingAndGlyphs"`);
    bottom=Math.max(bottom,y-d+size*1.2+size*.32);
    return `<text x="${x}" y="${(y-d).toFixed(1)}" text-anchor="middle" font-size="${size}"${fw}${rest}><tspan x="${x}">${two[0]}</tspan><tspan x="${x}" dy="${(size*1.2).toFixed(1)}">${two[1]}</tspan></text>`;
  });
  return vb&&bottom>+vb[1]-1?out.replace(vb[0],`viewBox="0 0 400 ${Math.ceil(bottom+2)}"`):out;
}
// A label that wraps onto two lines when it is wider than max (up: the last line sits on y)
function lab2(x,y,txt,size,weight,fill,max,up){
  const a=`text-anchor="middle" font-weight="${weight}" fill="var(${fill})"`;
  if(textW(txt,size,weight)<=max) return `<text x="${x}" y="${y}" font-size="${size}" ${a}>${txt}</text>`;
  const two=split2(txt); let f=size;
  while(f>10&&Math.max(textW(two[0],f,weight),textW(two[1],f,weight))>max) f-=.5;
  return `<text x="${x}" y="${up?y-f*1.15:y}" font-size="${f}" ${a}><tspan x="${x}">${two[0]}</tspan><tspan x="${x}" dy="${(f*1.15).toFixed(1)}">${two[1]}</tspan></text>`;
}
/* a bottle outline (Choose recipe, Mixing safety cards) */
const BOTTLE="M30 14h20v10l8 8v38a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6V32l8-8z";
