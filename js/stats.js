// Views, likes and shares for each project, read from /api/stats.
// Nothing is shown until the counts load, so the site looks the same when the API is not set up.
(() => {
  const API = window.STATS_API || "/api/stats";
  const data = { views: {}, likes: {}, shares: {}, countries: {} };
  let on = false;
  const liked = new Set(JSON.parse(localStorage.getItem("liked") || "[]"));
  const fmt = new Intl.NumberFormat("en", { notation: "compact" });
  const n = (field, id) => data[field][id] || 0;
  const word = (v, one, many) => `${fmt.format(v)} ${v === 1 ? one : many}`;
  const sum = (field) => Object.values(data[field]).reduce((a, b) => a + b, 0);
  // Where readers are: country counts per project, as two-letter codes
  let names;
  try {
    names = new Intl.DisplayNames(["en"], { type: "region" });
  } catch {}
  const cname = (cc) => {
    try {
      return names?.of(cc) || cc;
    } catch {
      return cc;
    }
  };
  const byCountry = (id) =>
    Object.entries(id ? data.countries?.[id] || {} : Object.values(data.countries || {}).reduce((a, m) => {
      for (const [k, v] of Object.entries(m)) a[k] = (a[k] || 0) + v;
      return a;
    }, {})).sort((a, b) => b[1] - a[1]);
  const idOf = (cardEl) => (cardEl.querySelector("h3 a")?.getAttribute("href") || "").slice(1);
  const ICON = {
    view: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    like: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-8.6C1.4 8.7 3 5 6.6 5c2.1 0 3.5 1.2 5.4 3.2C13.9 6.2 15.3 5 17.4 5 21 5 22.6 8.7 21.2 11.4 19 15.6 12 20 12 20Z"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  };

  async function post(id, kind) {
    try {
      const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, kind }) });
      if (!r.ok) return;
      const j = await r.json();
      data[j.field][id] = j.count;
      paint();
    } catch {}
  }

  // The summary at the top of Work: totals and the most viewed projects
  // A one-line summary in the hero, so visitors see it as soon as the page opens
  function heroLine() {
    let p = document.getElementById("an-hero");
    if (!p) {
      const btns = document.querySelector(".hero .btns");
      if (!btns) return;
      p = document.createElement("p");
      p.id = "an-hero";
      p.className = "an-hero";
      btns.after(p);
    }
    p.innerHTML = `<span title="Views">${ICON.view}<b>${fmt.format(sum("views"))}</b> ${sum("views") === 1 ? "view" : "views"}</span><span title="Likes">${ICON.like}<b>${fmt.format(sum("likes"))}</b> ${sum("likes") === 1 ? "like" : "likes"}</span><span title="Shares">${ICON.share}<b>${fmt.format(sum("shares"))}</b> ${sum("shares") === 1 ? "share" : "shares"}</span><a href="#work" data-go="an">See what people read most</a>`;
  }

  function summary() {
    heroLine();
    let box = document.getElementById("an");
    if (!box) {
      box = document.createElement("section");
      box.id = "an";
      box.className = "an";
      box.setAttribute("aria-label", "Portfolio analytics");
      document.getElementById("filters")?.before(box);
    }
    const top = ORDER.filter((id) => n("views", id) > 0)
      .sort((a, b) => n("views", b) - n("views", a))
      .slice(0, 5);
    const max = top.length ? n("views", top[0]) : 1;
    box.innerHTML = `<div class="an-tot">
        <p><b>${fmt.format(sum("views"))}</b><span>${ICON.view} views</span></p>
        <p><b>${fmt.format(sum("likes"))}</b><span>${ICON.like} likes</span></p>
        <p><b>${fmt.format(sum("shares"))}</b><span>${ICON.share} shares</span></p>
      </div>
      <div class="an-top"><h3>Most viewed</h3>${
        top.length
          ? `<ol>${top
              .map(
                (id) =>
                  `<li><a href="#${id}">${CASES[id].name}</a><span class="an-bar" style="--w:${Math.max(6, (n("views", id) / max) * 100)}%"></span><span class="an-n">${fmt.format(n("views", id))}</span></li>`,
              )
              .join("")}</ol>`
          : "<p>No views counted yet.</p>"
      }</div>${
        byCountry().length
          ? `<div class="an-top an-where"><h3>Where readers are</h3><ol>${byCountry()
              .slice(0, 6)
              .map(([cc, v]) => `<li><span>${cname(cc)}</span><span class="an-n">${fmt.format(v)}</span></li>`)
              .join("")}</ol></div>`
          : ""
      }`;
  }

  function cardLine(cardEl) {
    const id = idOf(cardEl);
    if (!Object.hasOwn(CASES, id)) return;
    let p = cardEl.querySelector(".st");
    if (!p) {
      p = document.createElement("p");
      p.className = "st";
      cardEl.querySelector(".tags")?.after(p);
    }
    p.innerHTML = `<span title="Views">${ICON.view}${fmt.format(n("views", id))}</span><span title="Likes">${ICON.like}${fmt.format(n("likes", id))}</span><span title="Shares">${ICON.share}${fmt.format(n("shares", id))}</span>${
      byCountry(id).length ? `<span class="st-flags" title="Read in ${byCountry(id).map(([cc]) => cname(cc)).join(", ")}">${cname(byCountry(id)[0][0])}${byCountry(id).length > 1 ? ` +${byCountry(id).length - 1}` : ""}</span>` : ""
    }`;
    p.setAttribute("aria-label", `${word(n("views", id), "view", "views")}, ${word(n("likes", id), "like", "likes")}, ${word(n("shares", id), "share", "shares")}`);
  }

  function caseBar() {
    const id = location.hash.slice(1);
    const meta = document.querySelector("#case .readmeta");
    if (!meta || !Object.hasOwn(CASES, id)) return;
    let bar = document.querySelector("#case .st-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "st-bar";
      meta.after(bar);
    }
    const isLiked = liked.has(id);
    bar.innerHTML = `<span class="st-v">${ICON.view}${word(n("views", id), "view", "views")}</span>
      <button type="button" data-like aria-pressed="${isLiked}">${ICON.like}<span>${isLiked ? "Liked" : "Like"}</span> · ${fmt.format(n("likes", id))}</button>
      <button type="button" data-share>${ICON.share}<span>Share</span> · ${fmt.format(n("shares", id))}</button>${
        byCountry(id).length
          ? `<span class="st-where">Read in ${byCountry(id)
              .slice(0, 5)
              .map(([cc, v]) => `${cname(cc)} ${fmt.format(v)}`)
              .join(" · ")}${byCountry(id).length > 5 ? ` and ${byCountry(id).length - 5} more` : ""}</span>`
          : ""
      }`;
  }

  function paint() {
    if (!on) return;
    summary();
    document.querySelectorAll(".card").forEach(cardLine);
    caseBar();
  }

  // Count a view once per visit for each case study opened
  function seeCase() {
    const id = location.hash.slice(1);
    if (!on || !Object.hasOwn(CASES, id)) return;
    const seen = JSON.parse(sessionStorage.getItem("seen") || "[]");
    if (!seen.includes(id)) {
      sessionStorage.setItem("seen", JSON.stringify([...seen, id]));
      post(id, "view");
    }
  }

  document.addEventListener("click", async (e) => {
    const id = location.hash.slice(1);
    if (!Object.hasOwn(CASES, id)) return;
    if (e.target.closest("[data-like]")) {
      const was = liked.has(id);
      was ? liked.delete(id) : liked.add(id);
      localStorage.setItem("liked", JSON.stringify([...liked]));
      data.likes[id] = Math.max(0, n("likes", id) + (was ? -1 : 1));
      paint();
      post(id, was ? "unlike" : "like");
    } else if (e.target.closest("[data-share]")) {
      const url = `${location.origin}${location.pathname}#${id}`;
      try {
        if (navigator.share) await navigator.share({ title: CASES[id].name, url });
        else {
          await navigator.clipboard.writeText(url);
          if (typeof toast === "function") toast("Link copied");
        }
        post(id, "share");
      } catch {}
    }
  });

  // Main.js redraws the cards and case pages; add the counts each time it does
  let queued = false;
  const watcher = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      paint();
      seeCase();
    });
  });
  ["list", "case"].forEach((k) => document.getElementById(k) && watcher.observe(document.getElementById(k), { childList: true }));

  fetch(API)
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      if (!j || !j.views) return;
      Object.assign(data, j);
      on = true;
      paint();
      seeCase();
    })
    .catch(() => {});
})();
