// Small additions: skip link, no blurry upscaling of small screenshots, and an "at a glance" box on case studies
(() => {
  // Skip link: move keyboard focus to the main content without changing the address
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-skip]")) return;
    e.preventDefault();
    const main = document.querySelector("#case:not([hidden]) h1") || document.querySelector("main");
    if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
    main.focus();
  });

  // Jump to the outcome, then aim again while screenshots above it finish loading and change the layout
  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-outcome]");
    if (!go) return;
    e.preventDefault();
    const aim = () => document.getElementById(go.dataset.outcome)?.scrollIntoView({ behavior: "instant", block: "start" });
    aim();
    [250, 700, 1400, 2500].forEach((ms) => setTimeout(aim, ms));
    const h = document.getElementById(go.dataset.outcome)?.querySelector("h2");
    if (h) { h.setAttribute("tabindex", "-1"); setTimeout(() => h.focus({ preventScroll: true }), 2600); }
  });

  // Small screenshots are shown at their real size (or a little larger) instead of being stretched and blurred
  const fit = (img) => {
    const shot = img.closest(".shot");
    if (!shot || !img.naturalWidth) return;
    if (shot.clientWidth > img.naturalWidth * 1.5) {
      shot.style.maxWidth = `${Math.round(img.naturalWidth * 1.25)}px`;
      shot.style.marginInline = "auto";
    }
  };
  document.addEventListener("load", (e) => e.target.tagName === "IMG" && fit(e.target), true);

  // At a glance: role, results and a jump to the outcome, taken from the case study's own facts
  const glance = () => {
    const id = location.hash.slice(1);
    const c = typeof CASES !== "undefined" && Object.hasOwn(CASES, id) && CASES[id];
    const top = document.querySelector("#case .case-top .w");
    if (!c || !top || top.querySelector(".glance")) return;
    const fact = (k) => (c.facts || []).find(([n]) => n.toLowerCase() === k)?.[1];
    const role = fact("role");
    const who = fact("client") || fact("audience") || fact("context");
    const nums = (c.nums || []).slice(0, 3);
    const deliver = c.sections.findIndex((s) => s.stage === "Deliver");
    const rows = [];
    if (role) rows.push(`<div><dt>My role</dt><dd>${role}</dd></div>`);
    if (who) rows.push(`<div><dt>For</dt><dd>${who}</dd></div>`);
    if (!rows.length && !nums.length) return;
    const box = document.createElement("section");
    box.className = "glance";
    box.setAttribute("aria-label", "At a glance");
    box.innerHTML = `<p class="glance-k">At a glance</p><dl>${rows.join("")}</dl>${
      nums.length ? `<ul class="glance-n">${nums.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ul>` : ""
    }${deliver >= 0 ? `<a class="glance-go" href="#${id}" data-outcome="${id}-${deliver + 1}">Jump to the outcome →</a>` : ""}`;
    const after = top.querySelector(".btns") || top.querySelector(".lead");
    after.after(box);
  };
  const caseEl = document.getElementById("case");
  if (caseEl) new MutationObserver(glance).observe(caseEl, { childList: true });
  addEventListener("hashchange", () => setTimeout(glance, 50));
  glance();
})();
