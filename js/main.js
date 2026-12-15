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
  const many = s.img && s.img.length > 1;
  const pics = s.img
    ? `<div class="pics ${many ? "many" : ""}">${s.img.map((i) => figure(i)).join("")}</div>${
        many
          ? `<div class="swipe"><span>${s.img.length} screens, swipe to see all</span><button type="button" data-slide="-1" aria-label="Previous screen">←</button><button type="button" data-slide="1" aria-label="Next screen">→</button></div>`
          : ""
      }`
    : "";
  return `<section class="part" id="${s.id}" data-stage="${s.stage}"><div class="row"><div><p class="stage">${s.stage}</p><h2>${s.h}</h2></div><div class="body">${body.join("")}</div></div>${pics}</section>`;
}

// The four stages of the design process; each case study section belongs to one
const STAGES = [
  ["Discover", "The problem, research and the people it is for"],
  ["Define", "Goals, principles, structure and flows"],
  ["Design", "Wireframes, screens, features and the design system"],
  ["Deliver", "Testing, results and what comes next"],
];
function casePage(id) {
  const c = CASES[id];
  const next = ORDER[(ORDER.indexOf(id) + 1) % ORDER.length];
  // Show sections in process order: Discover, Define, Design, Deliver
  const rank = (s) => STAGES.findIndex(([n]) => n === s.stage);
  const sections = c.sections.map((s, i) => ({ ...s, id: `${id}-${i + 1}` }));
  sections.sort((a, b) => rank(a) - rank(b));
  const groups = STAGES.map(([name, text]) => ({
    name,
    text,
    items: sections.filter((s) => s.stage === name),
  })).filter((g) => g.items.length);
  const go = (s) => `<a href="#${id}" data-go="${s.id}">${s.h}</a>`;
  const toc = `<nav class="toc" aria-label="Design process">${groups
    .map(
      (g) =>
        `<div><a class="toc-stage" href="#${id}" data-go="${g.items[0].id}" data-stage="${g.name}">${g.name}</a><ul>${g.items.map((s) => `<li>${go(s)}</li>`).join("")}</ul></div>`,
    )
    .join("")}</nav>`;
  const process = `<section class="process"><h2>Design process</h2><ol>${groups
    .map(
      (g) =>
        `<li><h3>${g.name}</h3><p>${g.text}</p><ul>${g.items.map((s) => `<li>${go(s)}</li>`).join("")}</ul></li>`,
    )
    .join("")}</ol></section>`;
  return `<div class="case-top"><div class="w"><a class="back" href="#work">All work</a><h1 tabindex="-1">${c.title}</h1><p class="lead">${c.lead}</p>${note(c)}${c.live ? `<div class="btns"><a href="${c.live[0]}">${c.live[1]}</a></div>` : ""}
    <dl class="meta">${c.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></div></div>
    <div class="case-hero"><div class="w">${figure(c.hero, true)}</div></div>
    <div class="w case-body">${toc}<div class="case-main">${c.nums ? nums(c.nums) : ""}${process}${sections.map(section).join("")}</div></div>
    <a class="next" href="#${next}"><span class="w"><span>Next case study</span><b>${CASES[next].name}</b></span></a>`;
}

// Highlight the current stage and section in the process navigation while reading
let spy = null;
function watch() {
  if (spy) spy.disconnect();
  const links = [...document.querySelectorAll(".toc [data-go]")];
  spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const sec = e.target;
        for (const a of links) {
          const on = a.dataset.go === sec.id || a.dataset.stage === sec.dataset.stage;
          if (on) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        }
        const chip = document.querySelector(`.toc-stage[data-stage="${sec.dataset.stage}"]`);
        const bar = chip && chip.closest(".toc");
        if (bar && bar.scrollWidth > bar.clientWidth)
          bar.scrollTo({ left: chip.parentElement.offsetLeft - 16, behavior: "smooth" });
      }
    },
    { rootMargin: "-35% 0px -60% 0px" },
  );
  document.querySelectorAll("#case .part").forEach((s) => spy.observe(s));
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
    watch();
  } else {
    if (spy) spy.disconnect();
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
  // Process links jump to a section without changing the address
  const go = e.target.closest("[data-go]");
  if (go) {
    e.preventDefault();
    $(go.dataset.go).scrollIntoView({ behavior: "smooth" });
    return;
  }
  // Phone galleries: previous and next screen
  const slide = e.target.closest("[data-slide]");
  if (slide) {
    const row = slide.parentElement.previousElementSibling;
    row.scrollBy({ left: Number(slide.dataset.slide) * row.clientWidth * 0.86, behavior: "smooth" });
    return;
  }
  const b = e.target.closest("[data-zoom]");
  if (b) {
    const im = b.querySelector("img");
    $("zoom-img").src = im.src;
    $("zoom-img").alt = im.alt;
    $("zoom").showModal();
  } else if (e.target.closest("#zoom")) $("zoom").close();
});
