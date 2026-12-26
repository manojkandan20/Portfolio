const GROUPS = [
  [
    "AI and enterprise software",
    true,
    {
      nestai:
        "Nest from the design file: every workflow and Suhavi agent from wireframe to final screen, plus the workspaces and dashboards for each role.",
      nestall:
        "All 399 Nest screens grouped by scenario: every agent conversation, dashboard state, widget and admin tool.",
    },
  ],
  [
    "Products I design and build",
    true,
    {
      ahara:
        "An Indian-first nutrition app. Meals log in one tap or by chatting with Chiku Joshi, an AI companion, using local dishes, portions and diets.",
      yatra:
        "A travel companion for 244 countries and 34,000+ cities, with nearby places, route planning, an AI guide and one-tap SOS.",
      remainder:
        "A reminder app for things that expire, renew or fall due. Type one line, such as “Netflix 649 monthly on 12”, and it warns you in time.",
      pangat:
        "A food donation app. Restaurants, canteens and wedding halls list surplus food, and ashrams and shelters nearby collect it while it is still safe to eat.",
      kuyil:
        "A small Android music player with a click wheel. Live radio and free songs in many languages, offline songs, an AI DJ, and a bird that sings what is new.",
      ghost:
        "An Android camera that checks the scene and picks the settings before you press. A chameleon guide gives one tip at a time, and nothing leaves the phone.",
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
// Add the projects from js/more.js
for (const [title, items] of Object.entries(MORE_GROUPS)) {
  const group = GROUPS.find(([name]) => name === title);
  if (group) Object.assign(group[2], items);
  else GROUPS.push([title, false, items]);
}
// Images are a file name in img/ or a full web address
const src = (file) => (file.startsWith("https://") ? file : `img/${file}.webp`);
const cover = (id) => CASES[id].cover || `img/${id}.webp`;
// Short descriptions for the two featured projects, shown when the list is filtered
const BLURB = {
  nest: "One AI workspace for HR, IT, transport, learning and finance, with an assistant that turns a sentence into a finished request.",
  verano: "A monthly business review dashboard rebuilt so leaders can see where the business stands in two minutes.",
  ...Object.assign({}, ...GROUPS.map((g) => g[2])),
};
// Filter tags for every project
const TAGS = {
  nest: ["AI", "Enterprise"],
  nestai: ["AI", "Enterprise", "Data"],
  nestall: ["AI", "Enterprise", "Data"],
  verano: ["Data", "Enterprise"],
  ahara: ["AI", "Mobile", "Live"],
  yatra: ["AI", "Mobile", "Live"],
  remainder: ["Mobile", "Live"],
  pangat: ["Mobile", "Live"],
  kuyil: ["AI", "Mobile", "Live"],
  ghost: ["AI", "Mobile"],
  ibrd: ["Data", "Enterprise"],
  ida: ["Data", "Mobile"],
  clock: ["AI", "Enterprise"],
  shop: ["AI", "Mobile"],
  rest: ["Data", "Enterprise"],
  voda: ["Mobile"],
  robin: ["Mobile", "Data"],
  vlog: ["Mobile"],
  ...MORE_TAGS,
};
const LABEL = { AI: "AI", Enterprise: "Enterprise", Data: "Data and dashboards", Mobile: "Mobile", Website: "Websites", Automotive: "Automotive", Research: "Research", "3D": "Architecture and 3D", Live: "Live product" };
const FILTERS = [["all", "All work"], ...Object.entries(LABEL)];

const $ = (id) => document.getElementById(id);
const live = (c) => [c.live, c.app].filter(Boolean).map(([u, t]) => `<a class="go" href="${u}">${t}</a>`).join(""); // the site, and the Android app when there is one
const note = (c) => (c.note ? `<em>${c.note}</em>` : "");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
// Animate a DOM change with the View Transitions API where the browser has it
function vt(update, circle = false) {
  if (!document.startViewTransition || reduce.matches) {
    update();
    return null;
  }
  const html = document.documentElement;
  html.classList.toggle("vt-circle", circle);
  const t = document.startViewTransition(update);
  // A skipped transition (for example, the tab was hidden) still applies the change
  t.ready.catch(() => {});
  t.finished.catch(() => {}).finally(() => html.classList.remove("vt-circle"));
  return t;
}
// The circular reveal starts where the visitor last clicked, or from the centre after a key press
const origin = (x, y) => {
  document.documentElement.style.setProperty("--vx", `${x}px`);
  document.documentElement.style.setProperty("--vy", `${y}px`);
};
addEventListener("pointerdown", (e) => origin(e.clientX, e.clientY), { passive: true });
addEventListener("keydown", (e) => e.key === "Enter" && origin(innerWidth / 2, innerHeight / 2));

// Home page cards, grouped, or flat when a filter is on
let filter = "all";
const card = (id, big, text = BLURB[id]) => {
  const c = CASES[id];
  return `<article class="card ${big ? "big" : ""}"><a class="shot" href="#${id}" tabindex="-1" aria-hidden="true"><img loading="lazy" src="${cover(id)}" alt=""></a>${caseLogos(id)}<h3><a href="#${id}">${c.name}</a></h3><p>${text}${note(c)}</p><p class="tags">${TAGS[id].map((t) => `<span>${LABEL[t]}</span>`).join("")}</p><a class="go" href="#${id}" aria-label="Read the ${c.name} case study">Read case study</a>${live(c)}</article>`;
};
function renderFilters() {
  $("filters").innerHTML = FILTERS.map(
    ([k, l]) => `<button type="button" data-filter="${k}" aria-pressed="${k === filter}">${l}</button>`,
  ).join("");
}
function renderList() {
  $("list").innerHTML =
    filter === "all"
      ? GROUPS.map(
          ([title, big, items]) =>
            `<h3 class="sub">${title}</h3><div class="grid">${Object.keys(items)
              .map((id) => card(id, big))
              .join("")}</div>`,
        ).join("")
      : `<div class="grid flat">${ORDER.filter((id) => TAGS[id].includes(filter))
          .map((id) => card(id, false))
          .join("")}</div>`;
  const shown = $("list").querySelectorAll(".card").length;
  $("count").textContent =
    filter === "all"
      ? `${shown} more projects below, with Nest and Verano featured above. ${ORDER.length} in total.`
      : `${shown} of ${ORDER.length} projects`;
  reveal($("list"));
}

// Case study pages
const nums = (n) =>
  `<ul class="nums">${n.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ul>`;
const isPhone = ([, , w, h]) => w && w / h < 0.7 && w / h > 0.3 && (w <= 720 || Math.abs(w / h - 0.5) < 0.08);
// Images with a known size keep their shape; very tall pages are cropped here and shown in full when enlarged
const figure = (img, eager) => {
  const [file, caption, w, h] = img;
  const least = eager ? 1.5 : isPhone(img) ? 0.45 : 0.8;
  const shape = w ? ` style="aspect-ratio:${Math.max(w / h, least).toFixed(3)}"` : "";
  return `<figure><button class="shot${w ? " fit" : ""}" type="button" data-zoom="${file}" aria-label="Enlarge: ${caption}"${shape}><img ${eager ? "" : 'loading="lazy"'} src="${src(file)}" alt="${caption}"></button><figcaption>${caption}</figcaption></figure>`;
};
const allImg = (s) => s.img || (s.sets || []).flatMap(([, imgs]) => imgs);
function gallery(img) {
  const many = img.length > 1;
  const phones = many && img.every(isPhone);
  return `<div class="pics ${many ? "many" : ""} ${phones ? "phones" : ""}">${img.map((i) => figure(i)).join("")}</div>${
    many
      ? `<div class="swipe"><span>${img.length} screens, swipe to see all</span><button type="button" data-slide="-1" aria-label="Previous screen">←</button><button type="button" data-slide="1" aria-label="Next screen">→</button></div>`
      : ""
  }`;
}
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
  // A short screen recording: plays only when asked, with a still picture first
  if (s.video) {
    const [file, caption, poster, w, h] = s.video;
    body.push(`<figure class="demo"><video controls playsinline preload="none" poster="${src(poster)}" width="${w}" height="${h}" aria-label="${caption}"><source src="img/${file}.mp4" type="video/mp4"></video><figcaption>${caption}</figcaption></figure>`);
  }
  if (s.cols)
    body.push(
      `<div class="cols">${s.cols.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`,
    );
  // A section with sets shows one heading and gallery per set, with links to jump to each
  const sets = s.sets || [];
  const setId = (j) => `${s.id}-w${j + 1}`;
  const kind = /^Workflow/.test(s.h) ? "Workflow" : "Group";
  if (sets.length > 1)
    body.push(
      `<nav class="set-nav" aria-label="Jump to a workflow">${sets.map(([t], j) => `<a href="#${s.id.replace(/-\d+$/, "")}" data-go="${setId(j)}">${t}</a>`).join("")}</nav>`,
    );
  const pics =
    (s.img ? gallery(s.img) : "") +
    sets
      .map(
        ([t, imgs], j) =>
          `<div class="set" id="${setId(j)}"><div class="set-top"><p class="set-k">${kind} ${j + 1} of ${sets.length}</p><h3 class="set-h">${t}</h3><span class="set-n">${imgs.length} ${imgs.length === 1 ? "screen" : "screens"}</span></div>${gallery(imgs)}</div>`,
      )
      .join("");
  return `<section class="part" id="${s.id}" data-stage="${s.stage}"><div class="row"><div><p class="stage">${s.stage}</p><h2>${s.h}</h2></div><div class="body">${body.join("")}</div></div>${pics}</section>`;
}

// The four stages of the design process; each case study section belongs to one
const STAGES = [
  ["Discover", "The problem, research and the people it is for"],
  ["Define", "Goals, principles, structure and flows"],
  ["Design", "Wireframes, screens, features and the design system"],
  ["Deliver", "Testing, results and what comes next"],
];
// Sections in process order, each with an id, plus the stages that have sections
function plan(id) {
  const rank = (s) => STAGES.findIndex(([n]) => n === s.stage);
  const sections = CASES[id].sections.map((s, i) => ({ ...s, id: `${id}-${i + 1}` }));
  sections.sort((a, b) => rank(a) - rank(b));
  const groups = STAGES.map(([name, text]) => ({
    name,
    text,
    items: sections.filter((s) => s.stage === name),
  })).filter((g) => g.items.length);
  return { sections, groups };
}
const textOf = (s) =>
  []
    .concat(s.p || [], s.list || [], s.steps || [], (s.cols || []).flat(), (s.table || []).flat())
    .join(" ");
function stats(id) {
  const c = CASES[id];
  let words = 0;
  let pics = 1;
  for (const s of c.sections) {
    words += textOf(s).split(/\s+/).length;
    pics += allImg(s).length;
  }
  return `${Math.max(1, Math.round(words / 220))} min read · ${pics} ${pics === 1 ? "screen" : "screens"}`;
}
const around = (id, step) => ORDER[(ORDER.indexOf(id) + step + ORDER.length) % ORDER.length];
function casePage(id) {
  const c = CASES[id];
  const { sections, groups } = plan(id);
  const prev = around(id, -1);
  const next = around(id, 1);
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
  const present = `<button type="button" data-present="${id}"><span aria-hidden="true">▶</span> Present this case study</button>`;
  return `<div class="case-top"><div class="w"><a class="back" href="#work">All work</a>${caseLogos(id, 2600, 34)}<h1 tabindex="-1">${c.title}</h1><p class="lead">${c.lead}</p>${note(c)}<p class="readmeta">${stats(id)} · ${groups.length} process ${groups.length === 1 ? "stage" : "stages"}</p><div class="btns">${[c.live, c.app].filter(Boolean).map(([u, t]) => `<a href="${u}">${t}</a>`).join("")}${present}</div>
    <dl class="meta">${c.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></div></div>
    <div class="case-hero"><div class="w">${figure(c.hero, true)}</div></div>
    <div class="w case-body">${toc}<div class="case-main">${c.nums ? nums(c.nums) : ""}${groups.length > 1 ? process : ""}${sections.map(section).join("")}</div></div>
    <nav class="pn" aria-label="More case studies"><a class="next" href="#${prev}"><span class="w"><span>← Previous case study</span><b>${CASES[prev].name}</b></span></a><a class="next" href="#${next}"><span class="w"><span>Next case study →</span><b>${CASES[next].name}</b></span></a></nav>`;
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

// Scroll reveal: blocks fade up as they enter the screen; key numbers count up
const REVEAL =
  ".row, .pics, .card, .nums li, .process li, .ask li, .jobs li, .sk > div, .path > div, .pair figure, .two, .con > *, .sub, .meta > div, .case-hero figure, .ver > .w > .shot, #work h2, #experience h2, .filters, .stats li, .steps4, .steps4 > li, .way h2";
const seen = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("in");
      seen.unobserve(e.target);
      const b = e.target.matches(".nums li, .stats li") && e.target.querySelector("b");
      if (b) count(b);
    }
  },
  { rootMargin: "0px 0px -6% 0px" },
);
function reveal(root) {
  if (reduce.matches) return;
  for (const el of root.querySelectorAll(REVEAL)) {
    if (el.classList.contains("rv")) continue;
    const sibs = [...el.parentElement.children].filter((c) => c.matches(REVEAL));
    el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 5) * 80}ms`);
    el.querySelectorAll(":scope > ol > li").forEach((li, i) => li.style.setProperty("--i", i));
    el.classList.add("rv");
    seen.observe(el);
  }
}
function count(b) {
  const m = b.textContent.match(/^(\D*?)(\d[\d,]*\.?\d*)(.*)$/);
  if (!m) return;
  const [whole, pre, num, post] = m;
  const target = parseFloat(num.replace(/,/g, ""));
  const dec = (num.split(".")[1] || "").length;
  const fmt = (v) =>
    pre +
    (num.includes(",")
      ? v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })
      : v.toFixed(dec)) +
    post;
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / 1200);
    b.textContent = k < 1 ? fmt(target * (1 - Math.pow(1 - k, 3))) : whole;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// The address hash decides what is shown: #nest opens a case study, #work or #contact opens the home page
let last = null;
let first = true;
let morph = null; // card image that grows into the case study hero
function render(id, isCase) {
  $("home").hidden = isCase;
  $("case").hidden = !isCase;
  if (isCase) {
    $("case").innerHTML = casePage(id);
    document.title = `${CASES[id].name} | Manoj Kandan Mohan`;
    window.scrollTo({ top: 0, behavior: "instant" });
    $("case").querySelector("h1").focus({ preventScroll: true });
    watch();
    reveal($("case"));
  } else {
    if (spy) spy.disconnect();
    document.title = "Manoj Kandan Mohan";
    $("case").innerHTML = "";
    const target = id && $(id);
    if (target) target.scrollIntoView({ behavior: last || first ? "instant" : "auto" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }
  last = isCase ? id : null;
}
function route() {
  const id = location.hash.slice(1);
  const isCase = Object.hasOwn(CASES, id);
  // Moving within the home page needs no transition
  if (!isCase && !last && !first) {
    render(id, false);
    return;
  }
  const from = isCase ? morph : null;
  morph = null;
  if (first) {
    first = false;
    render(id, isCase);
    return;
  }
  if (from && document.startViewTransition) from.style.viewTransitionName = "hero";
  const t = vt(() => {
    if (from) from.style.viewTransitionName = "";
    render(id, isCase);
    const hero = from && $("case").querySelector(".case-hero img");
    if (hero) hero.style.viewTransitionName = "hero";
  }, true);
  if (t)
    t.finished.catch(() => {}).finally(() => {
      const hero = $("case").querySelector(".case-hero img");
      if (hero) hero.style.viewTransitionName = "";
    });
}

// Gallery: every screenshot on the page, with previous and next
const zoom = { list: [], i: 0 };
function zoomShow(step = 0) {
  const { list } = zoom;
  zoom.i = (zoom.i + step + list.length) % list.length;
  const im = list[zoom.i].querySelector("img");
  const big = $("zoom-img");
  big.src = im.currentSrc || im.src;
  big.alt = im.alt;
  big.classList.toggle("small", im.naturalWidth > 0 && im.naturalWidth < 900);
  $("zoom-cap").textContent = im.alt;
  $("zoom-n").textContent = `${zoom.i + 1} / ${list.length}`;
  big.parentElement.classList.remove("full");
  big.parentElement.scrollTo(0, 0);
  document.querySelectorAll("[data-z='-1'], [data-z='1']").forEach((b) => (b.hidden = list.length < 2));
  if (step && !reduce.matches)
    big.animate(
      [
        { opacity: 0, transform: `translateX(${step * 30}px)` },
        { opacity: 1, transform: "none" },
      ],
      { duration: 260, easing: "cubic-bezier(.2,.7,.2,1)" },
    );
}
function zoomOpen(btn) {
  zoom.list = [...document.querySelectorAll("main [data-zoom]")].filter((b) => b.offsetParent);
  zoom.i = Math.max(0, zoom.list.indexOf(btn));
  zoomShow();
  $("zoom").showModal();
}
$("zoom").addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") zoomShow(1);
  if (e.key === "ArrowLeft") zoomShow(-1);
});

// Presentation mode: a case study as full-screen slides
const deck = { slides: [], i: 0, id: null };
const eye = (t) => `<p class="eye">${t}</p>`;
function slideText(s) {
  const ps = [].concat(s.p || []);
  let html = ps[0] ? `<p>${ps[0]}</p>` : "";
  const li = s.list || s.steps;
  if (li) html += `<ul class="dots">${li.slice(0, 5).map((t) => `<li>${t}</li>`).join("")}</ul>`;
  else if (s.cols)
    html += `<div class="d-cols">${s.cols
      .slice(0, 4)
      .map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`)
      .join("")}</div>`;
  else if (s.nums) html += nums(s.nums.slice(0, 4));
  else if (s.table) {
    const [head, ...rows] = s.table;
    html += `<ul class="dots">${rows
      .slice(0, 5)
      .map((r) => `<li><b>${r[0]}</b>: ${r.slice(1).join(", ")}</li>`)
      .join("")}</ul>`;
    if (!ps[0]) html = `<p>${head.join(", ")}</p>` + html;
  }
  return html;
}
function buildDeck(id) {
  const c = CASES[id];
  const { sections, groups } = plan(id);
  const img = ([f, cap]) => `<img src="${src(f)}" alt="${cap}">`;
  const out = [
    `<div><div class="txt">${eye("Case study")}<h2>${c.title}</h2><p>${c.lead}</p><dl>${c.facts
      .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`)
      .join("")}</dl></div>${img(c.hero)}</div>`,
  ];
  if (c.nums) out.push(`<div class="solo">${eye("Results")}<h2>Outcomes at a glance</h2>${nums(c.nums)}</div>`);
  out.push(
    `<div class="solo">${eye("Approach")}<h2>Design process</h2><ol class="proc">${groups
      .map((g) => `<li><h3>${g.name}</h3><p>${g.items.map((s) => s.h).join(" · ")}</p></li>`)
      .join("")}</ol></div>`,
  );
  for (const s of sections) {
    const pics = allImg(s);
    const txt = `<div class="txt">${eye(s.stage)}<h2>${s.h}</h2>${slideText(s)}</div>`;
    out.push(pics[0] ? `<div>${txt}${img(pics[0])}</div>` : `<div class="solo">${txt}</div>`);
    pics.slice(1).forEach((p, k) =>
      out.push(
        `<div class="pic">${eye(`${s.stage} · ${s.h} · ${k + 2} of ${pics.length}`)}${img(p)}<p class="eye" style="margin:14px 0 0;text-transform:none;letter-spacing:0;color:#a7aec0">${p[1]}</p></div>`,
      ),
    );
  }
  const next = around(id, 1);
  out.push(
    `<div class="solo end">${eye("Thank you")}<h2>Questions?</h2><p>Manoj Kandan Mohan, lead UX and product designer</p><p><a href="mailto:manojkandan20@gmail.com">manojkandan20@gmail.com</a></p><p>Next case study: <a href="#${next}" data-deck-next>${CASES[next].name}</a></p></div>`,
  );
  return out;
}
function deckShow(i, dir = 1) {
  deck.i = Math.max(0, Math.min(deck.slides.length - 1, i));
  const box = $("deck-slide");
  box.classList.toggle("back", dir < 0);
  box.innerHTML = deck.slides[deck.i];
  $("deck-n").textContent = `${deck.i + 1} / ${deck.slides.length}`;
  $("deck-prog").style.width = `${((deck.i + 1) / deck.slides.length) * 100}%`;
}
function deckOpen(id) {
  deck.id = id;
  deck.slides = buildDeck(id);
  $("deck-name").textContent = CASES[id].name;
  $("deck").showModal();
  deckShow(0);
  // Load slide images ahead so moving between slides is instant
  deck.slides.join("").replace(/src="([^"]+)"/g, (_, src) => ((new Image().src = src), ""));
}
function deckClose() {
  if (document.fullscreenElement) document.exitFullscreen();
  $("deck").close();
}
$("deck").addEventListener("keydown", (e) => {
  const k = e.key;
  if (["ArrowRight", "PageDown", " "].includes(k)) deckShow(deck.i + 1, 1);
  else if (["ArrowLeft", "PageUp"].includes(k)) deckShow(deck.i - 1, -1);
  else if (k === "Home") deckShow(0, -1);
  else if (k === "End") deckShow(deck.slides.length - 1, 1);
  else if (k === "f" || k === "F") $("deck").requestFullscreen?.();
  else return;
  e.preventDefault();
});
// Swipe between slides and screenshots on touch screens
let swiped = 0;
function swipe(el, fn) {
  let x0 = null;
  el.addEventListener("pointerdown", (e) => (x0 = e.clientX));
  el.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) {
      swiped = Date.now();
      fn(dx < 0 ? 1 : -1);
    }
  });
}
swipe($("deck-slide"), (d) => deckShow(deck.i + d, d));
swipe($("zoom").querySelector(".zimg"), (d) => zoomShow(d));

// Search palette: Ctrl K, Cmd K or /
const PAGES = [
  ...ORDER.map((id) => ({
    href: `#${id}`,
    img: cover(id),
    name: CASES[id].name,
    sub: CASES[id].title,
    text: [CASES[id].name, CASES[id].title, ...TAGS[id].map((t) => LABEL[t]), ...CASES[id].facts.flat()].join(" "),
  })),
  { href: "#experience", name: "Experience", sub: "Roles from 2008 to 2026", text: "experience career jobs resume skills" },
  { href: "#contact", name: "Contact", sub: "Email and LinkedIn", text: "contact email hire linkedin" },
];
let hits = [];
let sel = 0;
function findRender() {
  const q = $("find-q").value.trim().toLowerCase();
  hits = PAGES.filter((p) => q.split(/\s+/).every((w) => p.text.toLowerCase().includes(w)));
  sel = Math.min(sel, Math.max(0, hits.length - 1));
  $("find-list").innerHTML = hits.length
    ? hits
        .map(
          (p, i) =>
            `<li><a href="${p.href}" class="${i === sel ? "sel" : ""}">${p.img ? `<img src="${p.img}" alt="" loading="lazy">` : "<i></i>"}<b>${p.name}</b><span>${p.sub}</span></a></li>`,
        )
        .join("")
    : `<li class="none">No projects match “${$("find-q").value}”</li>`;
}
function findOpen() {
  $("find-q").value = "";
  sel = 0;
  findRender();
  $("find").showModal();
  $("find-q").focus();
}
$("find-q").addEventListener("input", () => {
  sel = 0;
  findRender();
});
$("find-q").addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % Math.max(1, hits.length);
    findRender();
    $("find-list").querySelector(".sel")?.scrollIntoView({ block: "nearest" });
  } else if (e.key === "Enter" && hits[sel]) {
    e.preventDefault(); // otherwise Enter also presses the search button and reopens this box
    $("find").close();
    location.hash = hits[sel].href;
  }
});
$("find-btn").addEventListener("click", findOpen);
document.addEventListener("keydown", (e) => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typing)) {
    if (document.querySelector("dialog[open]")) return;
    e.preventDefault();
    findOpen();
  }
});

// Light and dark theme, remembered between visits
const root = document.documentElement;
const SUN =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const dark = () => (root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
function themeIcon() {
  $("theme-btn").innerHTML = dark() ? SUN : MOON;
  $("theme-btn").setAttribute("aria-label", dark() ? "Switch to light theme" : "Switch to dark theme");
}
$("theme-btn").addEventListener("click", () => {
  const next = dark() ? "light" : "dark";
  const r = $("theme-btn").getBoundingClientRect();
  origin(r.left + r.width / 2, r.top + r.height / 2);
  vt(() => {
    root.dataset.theme = next;
    themeIcon();
  }, true);
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}
});

// Header shadow, reading progress and back to top
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  document.querySelector("header").classList.toggle("up", scrollY > 8);
  $("totop").classList.toggle("show", scrollY > 900);
  if (!$("home").hidden) {
    document.querySelector(".hero").style.setProperty("--hp", Math.min(1, scrollY / 700).toFixed(3));
    const jobs = document.querySelector(".jobs");
    const r = jobs.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight * 0.65 - r.top) / r.height));
    jobs.style.setProperty("--p", p.toFixed(3));
  }
}
addEventListener("scroll", onScroll, { passive: true });
$("totop").addEventListener("click", () => {
  scrollTo({ top: 0, behavior: reduce.matches ? "instant" : "smooth" });
  ($("case").hidden ? document.querySelector("header a") : $("case").querySelector("h1")).focus({ preventScroll: true });
});

let toastTimer;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

// Stop the loading shimmer once a screenshot has loaded
const loaded = (img) => img.closest(".shot")?.classList.add("ok");
document.addEventListener("load", (e) => e.target.tagName === "IMG" && loaded(e.target), true);
new MutationObserver(() =>
  document.querySelectorAll(".shot:not(.ok) img").forEach((i) => i.complete && i.naturalWidth && loaded(i)),
).observe(document.querySelector("main"), { childList: true, subtree: true });

// Clients strip: a second copy of the names makes the loop seamless
const strip = document.querySelector(".marquee ul");
strip.insertAdjacentHTML(
  "beforeend",
  strip.innerHTML.replace(/<li\b/g, '<li aria-hidden="true"'),
);

// Clicks
document.addEventListener("click", (e) => {
  const t = e.target;
  // Process links jump to a section without changing the address
  const go = t.closest("[data-go]");
  if (go) {
    e.preventDefault();
    $(go.dataset.go).scrollIntoView({ behavior: reduce.matches ? "instant" : "smooth" });
    return;
  }
  // Phone galleries: previous and next screen
  const slide = t.closest("[data-slide]");
  if (slide) {
    const row = slide.parentElement.previousElementSibling;
    row.scrollBy({ left: Number(slide.dataset.slide) * row.clientWidth * 0.86, behavior: "smooth" });
    return;
  }
  const f = t.closest("[data-filter]");
  if (f) {
    filter = f.dataset.filter;
    vt(() => {
      renderFilters();
      renderList();
      // Without a transition the new cards would wait for the scroll reveal
      $("list").querySelectorAll(".rv").forEach((el) => el.classList.add("in"));
    });
    return;
  }
  const copy = t.closest("[data-copy]");
  if (copy) {
    navigator.clipboard?.writeText(copy.dataset.copy).then(
      () => toast("Email address copied"),
      () => toast(copy.dataset.copy),
    );
    return;
  }
  const pres = t.closest("[data-present]");
  if (pres) {
    deckOpen(pres.dataset.present);
    return;
  }
  // Card image grows into the case study hero
  const cardLink = t.closest(".card a[href^='#']");
  if (cardLink) morph = cardLink.closest(".card").querySelector(".shot img");
  // Search results
  if (t.closest("#find a")) $("find").close();
  else if (t === $("find")) $("find").close();
  // Presentation controls
  const d = t.closest("[data-d]");
  if (d) {
    const v = d.dataset.d;
    if (v === "x") deckClose();
    else if (v === "full") document.fullscreenElement ? document.exitFullscreen() : $("deck").requestFullscreen?.();
    else deckShow(deck.i + Number(v), Number(v));
    return;
  }
  if (t.closest("[data-deck-next]")) {
    deckClose();
    return;
  }
  // Gallery
  const z = t.closest("[data-z]");
  if (z) {
    const v = Number(z.dataset.z);
    if (v) zoomShow(v);
    else $("zoom").close();
    return;
  }
  if (t === $("zoom-img")) {
    if (Date.now() - swiped > 300) t.parentElement.classList.toggle("full");
    return;
  }
  if (t === $("zoom")) {
    $("zoom").close();
    return;
  }
  const b = t.closest("[data-zoom]");
  if (b) zoomOpen(b);
});

// At-a-glance numbers come from the project data, so they stay true as projects change
$("st-projects").textContent = ORDER.length;
$("st-full").textContent = ORDER.filter((id) => new Set(CASES[id].sections.map((s) => s.stage)).size >= 3).length;

// The focus line under the hero headline cycles through specialities
const FOCUS = ["AI assistants", "enterprise workflows", "data dashboards", "design systems", "mobile apps"];
if (!reduce.matches) {
  let f = 0;
  setInterval(() => {
    if (document.hidden || $("home").hidden) return;
    f = (f + 1) % FOCUS.length;
    const span = $("rot");
    span.classList.remove("swap");
    void span.offsetWidth;
    span.textContent = FOCUS[f];
    span.classList.add("swap");
  }, 2600);
}

// Project cards tilt toward the pointer and catch the light (mouse and trackpad only)
if (matchMedia("(pointer: fine)").matches && !reduce.matches) {
  let tilted = null;
  const untilt = () => {
    if (!tilted) return;
    tilted.style.removeProperty("--rx");
    tilted.style.removeProperty("--ry");
    tilted = null;
  };
  addEventListener(
    "pointermove",
    (e) => {
      const shot = e.target.closest?.(".card .shot");
      if (shot !== tilted) untilt();
      if (!shot) return;
      tilted = shot;
      const r = shot.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      shot.style.setProperty("--rx", `${((0.5 - py) * 9).toFixed(2)}deg`);
      shot.style.setProperty("--ry", `${((px - 0.5) * 11).toFixed(2)}deg`);
      shot.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      shot.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    },
    { passive: true },
  );
}

renderFilters();
renderList();
themeIcon();
reveal($("home"));
addEventListener("hashchange", route);
route();
onScroll();
