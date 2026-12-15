const GROUPS = [
  [
    "Products I design and build",
    true,
    {
      ahara:
        "An Indian-first nutrition app. Meals log in one tap or by chatting with Chiku Joshi, an AI companion, using local dishes, portions and diets.",
      yatra:
        "A travel companion for 244 countries and 34,000+ cities, with nearby places, route planning, an AI guide and one-tap SOS.",
    },
  ],
  [
    "World Bank Group",
    true,
    {
      ibrd: "Tracks capital subscriptions by resolution and by country, showing what is subscribed, paid in and outstanding.",
      ida: "Puts allocations, commitments and pipeline on a phone, by window, region and country.",
    },
  ],
  [
    "UX case studies",
    false,
    {
      clock:
        "Clock-in and clock-out for staff across countries and time zones, with AI that prevents common errors.",
      shop: "A loyalty-app assistant that suggests healthier or cheaper swaps and useful bundles.",
      rest: "Orders from Swiggy, Zomato and other channels in one table that managers can customise.",
      voda: "Find a broadband store, check its details, order a router and track delivery.",
      robin: "Simpler onboarding, clearer guidance and portfolio tracking for first-time investors.",
      vlog: "Budget trip planning and content ideas in one app for solo travel creators.",
    },
  ],
];
const $ = (id) => document.getElementById(id);
const live = (c) => (c.live ? `<a class="go" href="${c.live[0]}">${c.live[1]}</a>` : "");
const note = (c) => (c.note ? `<em>${c.note}</em>` : "");

// Home page cards
$("list").innerHTML = GROUPS.map(
  ([title, big, items]) =>
    `<h3 class="sub">${title}</h3><div class="grid">${Object.entries(items)
      .map(([id, text]) => {
        const c = CASES[id];
        return `<article class="card ${big ? "big" : ""}"><a class="shot" href="#${id}" tabindex="-1" aria-hidden="true"><img loading="lazy" src="img/${id}.jpg" alt=""></a><h3><a href="#${id}">${c.name}</a></h3><p>${text}${note(c)}</p><a class="go" href="#${id}" aria-label="Read the ${c.name} case study">Read case study</a>${live(c)}</article>`;
      })
      .join("")}</div>`,
).join("");

// Case study pages
const nums = (n) =>
  `<ul class="nums">${n.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ul>`;
const figure = ([file, caption], eager) =>
  `<figure><button class="shot" type="button" data-zoom="${file}" aria-label="Enlarge: ${caption}"><img ${eager ? "" : 'loading="lazy"'} src="img/${file}.jpg" alt="${caption}"></button><figcaption>${caption}</figcaption></figure>`;
function section(s) {
  const body = [];
  if (s.p)
    body.push(
      []
        .concat(s.p)
        .map((t) => `<p>${t}</p>`)
        .join(""),
    );
  if (s.list) body.push(`<ul class="dots">${s.list.map((t) => `<li>${t}</li>`).join("")}</ul>`);
  if (s.steps) body.push(`<ol class="steps">${s.steps.map((t) => `<li>${t}</li>`).join("")}</ol>`);
  if (s.table) {
    const [head, ...rows] = s.table;
    body.push(
      `<table class="stack"><thead><tr>${head.map((t) => `<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((t, i) => `<td data-l="${head[i]}">${t}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
    );
  }
  if (s.nums) body.push(nums(s.nums));
  if (s.cols)
    body.push(
      `<div class="cols">${s.cols.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`,
    );
  const pics = s.img
    ? `<div class="pics ${s.img.length > 1 ? "many" : ""}">${s.img.map((i) => figure(i)).join("")}</div>`
    : "";
  return `<section class="part"><div class="row"><h2>${s.h}</h2><div class="body">${body.join("")}</div></div>${pics}</section>`;
}
function casePage(id) {
  const c = CASES[id];
  const next = ORDER[(ORDER.indexOf(id) + 1) % ORDER.length];
  return `<div class="case-top"><div class="w"><a class="back" href="#work">All work</a><h1 tabindex="-1">${c.title}</h1><p class="lead">${c.lead}</p>${note(c)}${c.live ? `<div class="btns"><a href="${c.live[0]}">${c.live[1]}</a></div>` : ""}
    <dl class="meta">${c.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></div></div>
    <div class="case-hero"><div class="w">${figure(c.hero, true)}</div></div>
    <div class="w">${c.nums ? nums(c.nums) : ""}${c.sections.map(section).join("")}</div>
    <a class="next" href="#${next}"><span class="w"><span>Next case study</span><b>${CASES[next].name}</b></span></a>`;
}

// The address hash decides what is shown: #nest opens a case study, #work or #contact opens the home page
let last = null;
function route() {
  const id = location.hash.slice(1);
  const isCase = Object.hasOwn(CASES, id);
  $("home").hidden = isCase;
  $("case").hidden = !isCase;
  if (isCase) {
    $("case").innerHTML = casePage(id);
    document.title = `${CASES[id].name} | Manoj Kandan Mohan`;
    window.scrollTo({ top: 0, behavior: "instant" });
    $("case").querySelector("h1").focus({ preventScroll: true });
  } else {
    document.title = "Manoj Kandan Mohan";
    $("case").innerHTML = "";
    const target = id && $(id);
    if (target) target.scrollIntoView({ behavior: last ? "instant" : "auto" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }
  last = isCase ? id : null;
}
addEventListener("hashchange", route);
route();

// Enlarge a screenshot
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-zoom]");
  if (b) {
    const im = b.querySelector("img");
    $("zoom-img").src = im.src;
    $("zoom-img").alt = im.alt;
    $("zoom").showModal();
  } else if (e.target.closest("#zoom")) $("zoom").close();
});
