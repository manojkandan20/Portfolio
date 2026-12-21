// Company logos, used in the companies strip, Experience, project cards and case study headers.
// Load before js/main.js. Files live in img/logos/; sources are in img/logos/CREDITS.md.
// To add one: put the file in img/logos/ and add key: [name, file, width divided by height].
const LOGOS = {
  samsung: ["Samsung", "samsung.svg", 6.53],
  worldbank: ["World Bank Group", "worldbank.svg", 5.1],
  skillsoft: ["Skillsoft", "skillsoft.webp", 4.29],
  bt: ["BT (British Telecom)", "bt.svg", 1],
  philips: ["Philips", "philips.svg", 5.45],
  mindtree: ["Mindtree", "mindtree.svg", 4.9],
  techmahindra: ["Tech Mahindra", "techmahindra.svg", 3.53],
  infosys: ["Infosys", "infosys.svg", 2.5],
  virtusa: ["Virtusa", "virtusa.svg", 3.75],
  nissan: ["Nissan", "nissan.svg", 4.41],
  infiniti: ["Infiniti", "infiniti.svg", 2.56],
  basf: ["BASF", "basf.svg", 2.77],
  parker: ["Parker", "parker.svg", 2.6],
  telekom: ["Telekom", "telekom.svg", 0.84],
  wipro: ["Wipro", "wipro.svg", 2.5],
  takaful: ["Al Rajhi Takaful", "takaful.webp", 1.27],
  caddcentre: ["CADD Centre", "caddcentre.svg", 2.48],
};
// Which companies each case study names as its client or product. Self-initiated concepts have none.
const CASE_LOGOS = {
  nest: ["samsung"],
  nestai: ["samsung"],
  nestall: ["samsung"],
  vims: ["nissan", "infiniti"],
  pdap: ["nissan", "infiniti"],
  ncf: ["nissan"],
  iqan: ["parker"],
  basf: ["basf"],
  takaful: ["takaful"],
  telekom: ["telekom"],
  cafeteria: ["wipro"],
  wireframes: ["basf", "nissan"],
};
for (const id of ["ibrd", "ida", "idareports", "redenom", "realloc", "idafinance", "commit", "delivery", "ppa", "dataroom"])
  CASE_LOGOS[id] = ["worldbank", "mindtree"];

// Wide and square logos get the same visual weight: equal area, up to a maximum height
function logoImg(key, area, maxH) {
  const [name, file, ratio] = LOGOS[key];
  const h = Math.min(maxH, Math.sqrt(area / ratio));
  return `<span class="logo"><img src="img/logos/${file}" alt="${name}" title="${name}" style="width:${Math.round(h * ratio)}px;height:${Math.round(h)}px" decoding="async"></span>`;
}
const caseLogos = (id, area = 1500, maxH = 26) =>
  CASE_LOGOS[id] ? `<div class="logos">${CASE_LOGOS[id].map((k) => logoImg(k, area, maxH)).join("")}</div>` : "";

// The page itself lists companies by name; swap in the logo where there is one
document.querySelectorAll(".marquee li[data-logo]").forEach((li) => (li.innerHTML = logoImg(li.dataset.logo, 3600, 44)));
document.querySelectorAll(".jobs li[data-logo]").forEach((li) => {
  const row = li.dataset.logo.split(" ").map((k) => logoImg(k, 1900, 30)).join("");
  li.querySelector("p").insertAdjacentHTML("afterend", `<div class="logos">${row}</div>`);
});
