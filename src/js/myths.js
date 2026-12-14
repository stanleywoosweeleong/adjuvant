/* the 有机硅 (organosilicone) myth card (Overview only: one copy of each myth) */
function mythOss(){ return `<details class="card myth">
    <summary><h3>${t("Myth: “organosilicone is a fertilizer”")}</h3></summary>
    <p>${t("No. Organosilicone is a super-spreader, a surfactant that helps a spray spread and get into the leaf. Crops green up only because the fertilizer it is mixed with spreads and enters better.")}${c("knoche1994")}</p>
    <a class="more" href="#types" data-go="oss">${t("More: why it is not a fertilizer, and when not to use it")} ›</a>
  </details>`; }
/* the lecithin myth card (Overview only: one copy of each myth) */
function mythLec(){ return `<details class="card myth">
    <summary><h3>${t("Myth: “a lecithin adjuvant is natural plant food”")}</h3></summary>
    <p>${t("No. It helps the pesticide work, but it carries only a few grams of phosphorus per acre (worked out from the label). And “natural” does not mean harmless: the concentrate can seriously damage eyes.")}${c("li700_au","li700_sds")}</p>
    <a class="more" href="#types" data-go="lec">${t("More: lecithin-based penetrants")} ›</a>
  </details>`; }
/* the dish soap myth card (Overview only: one copy of each myth) */
/* dish soap is not an adjuvant (nor an NIS: it is mostly anionic), so its full explanation lives here, not in a type card */
const SOAP_MORE=[
   {kind:"myth",h:"Why dish soap (洗洁精) is not an adjuvant",items:[
    ["Dish soap does contain surfactants, so it does lower surface tension. That is why people try it. But it is made for greasy plates, not for leaves or pesticides, and extension guides say not to use products made for household use.",["jordan_ws7"]],
    ["<b>Too weak, and the strength is unknown.</b> Most liquid detergents contain only about 10–20% surfactant, and the bottle does not say how much. Herbicide labels that ask for a surfactant usually want one with 75% or more active ingredient.",["jordan_ws7"]],
    ["<b>Scum in hard water.</b> Household soaps and detergents combine with the calcium and magnesium in hard water to form a precipitate or scum. That wastes the surfactant and can block filters and nozzles; agricultural surfactants do not do this.",["jordan_ws7"]],
    ["<b>Foam.</b> Soap foams a lot, which makes mixing and spraying hard and can upset the sprayer.",["jordan_ws7"]],
    ["<b>Extra ingredients.</b> Detergents also contain things such as salt, fragrance and dye, which can react with the herbicide and reduce weed control.",["jordan_ws7"]],
    ["<b>It can injure the crop.</b> Using the wrong surfactant can raise the risk of crop injury.",["psu_spray"]],
    ["<b>Charge clash.</b> Negatively charged surfactants can react with positively charged herbicides such as diquat. Diquat labels ask for a non-ionic surfactant.",["hazen2000","smithfoy1967","diquat_label"]],
    ["<b>Off-label.</b> When a label names the adjuvant type and quality, dish soap does not meet it. Using it goes against the label, and a failed spray or crop injury is your loss.",["jordan_ws7","psu_spray"]]]},
   {kind:"warn",h:"Dishwasher (machine) detergent is worse",items:[
    ["Machine dishwasher detergent is strongly alkaline. Alkaline water breaks down some insecticides and fungicides (alkaline hydrolysis). Never use it.",["whitford_water"]]]},
   {kind:"ok",h:"What to use instead",items:[
    ["A labelled non-ionic surfactant at the label rate, often 0.25% v/v (250 mL per 100 L of spray). It costs far less than spraying again.",["ndsu_water","jordan_ws7"]]]}];
function mythSoap(){ const [why,...rest]=SOAP_MORE; return `<details class="card myth">
    <summary><h3>${t("Myth: “dish soap works as an adjuvant”")}</h3></summary>
    ${deepList(why.items)}
    ${deepBoxes(rest)}
    <a class="more" href="#types" data-go="nis">${t("Non-ionic surfactant (NIS)")} ›</a>
  </details>`; }
/* the ULV myth card (Overview only: one copy of each myth) */
function mythUlv(){ return `<details class="card myth">
    <summary><h3>${t("Myth: “drone spraying is ULV, so any pesticide works with less water”")}</h3></summary>
    <p>${t("No. In a wheat trial, drones sprayed about 4–11 L per acre. That is low volume, but for field crops ULV means below about 2 L per acre. True ULV products are special products sprayed undiluted; cutting the water for an ordinary product makes it evaporate and drift.")}${c("wang2019","matthews2014","fao_ulv")}</p>
    <a class="more" href="#types" data-go="ulv">${t("More: ULV and drone adjuvants")} ›</a>
  </details>`; }
