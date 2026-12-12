function viewNew(){
  return `
  <h2>${t("What's new (to December 2026)")}</h2>
  <p class="lede">${t("Regulation, standards, formulation and application trends that change how adjuvants are chosen and used. Malaysia first; items marked USA apply there only. Tap a title to read it.")}</p>
  <div class="timeline" id="newList">${NEWS.map((n,i)=>`<details class="ev fold" data-tag="${n.tag}"${i?"":" open"}><summary><div><div class="when">${t(n.when)} · <span class="pill new">${t(n.tag)}</span></div><h3>${t(n.title)}</h3></div></summary><p>${t(n.body)} ${c(...n.refs)}</p></details>`).join("")}</div>`;
}
function viewSources(){
  return `<h2>${t("Sources")}</h2>
  <p class="lede">${t("Every numbered citation in the app. Tap a number anywhere to jump here.")}</p>
  <ol class="refs">${REFS.map(r=>`<li id="ref-${r[0]}" lang="en">${r[1]}${r[2]?` <a href="${r[2]}" target="_blank" rel="noopener">${t("link")} ↗</a>`:""}</li>`).join("")}</ol>
  <div class="card small"><b>${t("About this app.")}</b> ${t("Educational summary of published research, extension guides and regulatory notices as of December 2026. It does not replace a pesticide label, a local agronomist or your national regulator (in Malaysia, the Pesticides Board / Department of Agriculture). Brand names are avoided on purpose.")}</div>
  <div class="card small"><b>${t("Translations.")}</b> ${t("The Chinese and Malay text was machine-assisted; references are kept in their original language. If a translation and the English differ, the English and the cited source take precedence.")}</div>`;
}

