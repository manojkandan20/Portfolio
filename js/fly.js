// The flying guide: an original caped designer (Nest's bird on the Nest pages) who flies to the heading being read as the page scrolls.
// Off for people who ask for reduced motion, and visitors can switch it off in the footer.
(() => {
  const KEY = "flyer";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const SVG = '<svg viewBox="0 0 136 64"> <g class="cape"><path d="M50 24 C36 14 18 12 2 20 C10 25 9 31 3 37 C11 38 13 44 8 50 C24 46 38 42 52 37 Z" fill="#ffc933"/><path d="M50 24 C38 18 26 17 14 21 C26 24 34 30 52 33 Z" fill="#e6a700" opacity=".55"/></g> <rect x="14" y="30" width="36" height="8" rx="4" fill="#0f2f9e"/> <rect x="17" y="37" width="32" height="7.5" rx="3.75" fill="#0b2378"/> <rect x="7" y="29.5" width="12" height="9" rx="4.5" fill="#ffc933"/> <rect x="10" y="36.5" width="11" height="8.5" rx="4.25" fill="#e6a700"/> <rect x="42" y="24" width="42" height="19" rx="9.5" fill="#1540d8"/> <rect x="44" y="38" width="38" height="4" rx="2" fill="#0f2f9e"/> <circle cx="64" cy="31.5" r="5.4" fill="#ffc933"/> <path d="M64 27.6l1.3 2.6 2.8.4-2 2 .5 2.8-2.6-1.4-2.6 1.4.5-2.8-2-2 2.8-.4z" fill="#1540d8"/> <rect x="76" y="35" width="36" height="7" rx="3.5" fill="#1540d8"/> <circle cx="112" cy="38.5" r="4.6" fill="#f1c39a"/> <rect x="114" y="36.6" width="13" height="4" fill="#ffc933"/> <path d="M127 36.6l6 2-6 2z" fill="#f1c39a"/><path d="M131 38l2 .6-2 .7z" fill="#11131a"/> <rect x="112" y="36.6" width="3" height="4" fill="#ff6b8b"/> <circle cx="92" cy="27" r="10.5" fill="#f1c39a"/> <path d="M81.6 26.5c0-7 5-11 11-11 4.5 0 8.4 2.4 10 6.2-3.6-1.6-8.4-1.4-11.6.8-2.6 1.8-4.4 3.6-9.4 4z" fill="#262a36"/> <rect x="88" y="23.2" width="15" height="5.4" rx="2.7" fill="#1540d8"/> <circle cx="97.6" cy="25.9" r="1.7" fill="#fff"/><circle cx="98" cy="25.9" r=".9" fill="#11131a"/> <path d="M95.4 31.6q2.6 1.8 5.2-.2" stroke="#11131a" stroke-width="1.3" fill="none" stroke-linecap="round"/></svg>';
  // On the Nest pages the guide becomes Nest's own bird mascot, with wings that flap and a habit of roaming
  const BIRD =
    '<div class="bird"><img class="wl" src="img/bird-wing-l.webp" alt=""><img class="wr" src="img/bird-wing-r.webp" alt=""><img class="bb" src="img/bird-body.webp" alt=""></div>';
  const NEST = /^(nest|nestai|nestall)$/;
  const el = document.createElement("div");
  el.id = "flyer";
  el.innerHTML = `<div class="fly-body">${SVG}</div>`;
  // The bubble sits in a corner of the screen, not beside the guide, so it never covers the heading being read
  const say = document.createElement("p");
  say.className = "fly-say";
  say.setAttribute("role", "status");
  document.body.append(el, say);
  const body = el.querySelector(".fly-body");
  const btn = document.getElementById("fly-toggle");

  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (e) {}
  let on = saved ? saved === "on" : !reduce.matches;
  let x = innerWidth - 150;
  let y = innerHeight * 0.7;
  let angle = 0;
  let face = 1;
  let running = false;
  let still = 0;
  let lastSpark = 0;
  let bird = false;
  let roam = null;
  let roamTimer;

  function setMode() {
    const b = NEST.test(location.hash.slice(1));
    if (b === bird) return;
    bird = b;
    roam = null;
    clearTimeout(roamTimer);
    body.innerHTML = b ? BIRD : SVG;
    el.classList.toggle("bird-mode", b);
  }

  // Somewhere to perch: standing on the top edge of a screenshot or heading in view, away from where it is now
  function perch() {
    const vw = innerWidth;
    const vh = innerHeight;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const spots = [];
    for (const n of document.querySelectorAll("#case .shot, #case h2, #case .set-top, #case .glance, #case .st-bar")) {
      const r = n.getBoundingClientRect();
      if (!r.width || r.top < 90 + h || r.top > vh - 40) continue;
      for (let k = 0; k < 3; k++) {
        const px = Math.max(8, Math.min(vw - w - 8, r.left + Math.random() * Math.max(0, r.width - w)));
        spots.push({ p: [px, r.top - h * 0.9], n });
      }
    }
    // The page margins are always a fallback
    for (const fy of [0.25, 0.45, 0.65]) spots.push({ p: [12, vh * fy], n: document.body }, { p: [vw - w - 12, vh * fy], n: document.body });
    const ok = spots.filter(({ p, n }) => Math.hypot(p[0] - x, p[1] - y) > 160 && clear(p, w, h, n));
    const pick = ok[Math.floor(Math.random() * ok.length)];
    return pick ? pick.p : null;
  }
  function wander() {
    clearTimeout(roamTimer);
    if (!bird || !on) return;
    roamTimer = setTimeout(() => {
      if (document.hidden) return wander();
      roam = perch();
      kick();
    }, 2200 + Math.random() * 2800);
  }

  // Where to land: just after the last line of the heading nearest the reading line
  function target() {
    if (bird && roam) return roam;
    const vw = innerWidth;
    const vh = innerHeight;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    let best = null;
    let bestD = Infinity;
    for (const hd of document.querySelectorAll("main h1, main h2")) {
      if (!hd.offsetParent && hd.tagName !== "H1") continue;
      const r = hd.getBoundingClientRect();
      if (!r.width || r.bottom < 90 || r.top > vh * 0.85) continue;
      const d = Math.abs(r.top - vh * 0.3);
      if (d < bestD) {
        bestD = d;
        best = hd;
      }
    }
    if (!best) {
      // No heading in view: patrol the right edge, at the clear height closest to 40% down
      const ys = [];
      for (let f = 0.15; f <= 0.86; f += 0.05) ys.push(vh * f);
      ys.sort((a, b) => Math.abs(a - vh * 0.4) - Math.abs(b - vh * 0.4));
      const py = ys.find((yy) => clear([vw - w - 12, yy], w, h, document.body.firstChild));
      // Nowhere clear (common on phones): wait in the corner above the back-to-top button
      return [vw - w - 12, py === undefined ? vh - h - 84 : py];
    }
    const range = document.createRange();
    range.selectNodeContents(best);
    const lines = range.getClientRects();
    const r = lines[lines.length - 1] || best.getBoundingClientRect();
    const fit = ([tx, ty]) => [Math.max(8, Math.min(vw - w - 8, tx)), Math.max(74, Math.min(vh - h - 8, ty))];
    // Spots to try, in order: after the line, above the end of the line, above its start, then the right edge
    const spots = [
      [r.right + 12, r.top + r.height / 2 - h / 2],
      [Math.min(r.right, vw - 8) - w, r.top - h + 10],
      [r.left, r.top - h + 4],
      [vw - w - 12, r.top + r.height / 2 - h / 2],
    ].map(fit);
    return spots.find((p) => clear(p, w, h, best)) || spots[0];
  }

  // True when no text sits under the guide at this spot (the heading it lands on does not count)
  const TEXT = "p, li, td, th, a, button, h1, h2, h3, figcaption, dt, dd, label, input, .shot";
  function clear([tx, ty], w, h, own) {
    for (const [fx, fy] of [[0.1, 0.35], [0.5, 0.5], [0.9, 0.35], [0.3, 0.7], [0.75, 0.7]]) {
      const px = tx + w * fx;
      const py = ty + h * fy;
      if (px < 0 || py < 0 || px >= innerWidth || py >= innerHeight) continue;
      const hit = document.elementsFromPoint(px, py).find((n) => !el.contains(n) && !n.classList.contains("spark"));
      const t = hit && hit.closest(TEXT);
      if (t && t !== own && !own.contains(t)) return false;
    }
    return true;
  }

  function spark(t, speed) {
    if (speed < 3 || t - lastSpark < 45) return;
    lastSpark = t;
    const s = document.createElement("i");
    s.className = "spark";
    const w = el.offsetWidth;
    s.style.left = `${x + w / 2 - face * w * 0.42}px`;
    s.style.top = `${y + el.offsetHeight * 0.5 + (Math.random() - 0.5) * 14}px`;
    s.addEventListener("animationend", () => s.remove());
    document.body.append(s);
  }

  function tick(t) {
    if (!on) {
      running = false;
      return;
    }
    const [tx, ty] = target();
    const dx = tx - x;
    // Rise while travelling so the path is an arc rather than a straight line
    const lift = Math.min(90, Math.abs(dx) * 0.3);
    const px = x;
    const py = y;
    x += dx * 0.075;
    y += (ty - lift - y) * 0.075;
    const vx = x - px;
    const vy = y - py;
    const speed = Math.hypot(vx, vy);
    if (Math.abs(vx) > 1.2) face = vx < 0 ? -1 : 1;
    const tilt = bird ? 14 : 32;
    const want = speed > 0.8 ? Math.max(-tilt, Math.min(tilt, (Math.atan2(vy, Math.abs(vx)) * 180) / Math.PI)) : 0;
    angle += (want - angle) * 0.15;
    el.style.transform = `translate(${x}px, ${y}px)`;
    body.style.transform = `scaleX(${face}) rotate(${angle}deg)`;
    el.classList.toggle("moving", speed > 1.2);
    spark(t, speed);
    still = speed < 0.12 ? still + 1 : 0;
    if (still > 30) {
      running = false;
      el.classList.remove("moving");
      wander();
      return;
    }
    requestAnimationFrame(tick);
  }
  function kick() {
    still = 0;
    if (on && !running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }

  let talkTimer;
  function talk(msg) {
    say.textContent = msg;
    say.classList.add("talk");
    clearTimeout(talkTimer);
    talkTimer = setTimeout(() => say.classList.remove("talk"), 5200);
  }
  // One greeting per page type per visit
  function greet() {
    if (!on) return;
    const isCase = !document.getElementById("case").hidden;
    const k = bird ? "fly-nest" : isCase ? "fly-case" : "fly-home";
    try {
      if (sessionStorage.getItem(k)) return;
      sessionStorage.setItem(k, "1");
    } catch (e) {}
    talk(
      bird
        ? "Hi! I'm the Nest bird. I'll hop around the screens while you read."
        : isCase
        ? "Tip: press ▶ Present for slides, or Ctrl K to search."
        : "Hi! Scroll and I'll fly you through Manoj's work.",
    );
  }

  function set(v, remember) {
    on = v;
    el.hidden = !v;
    say.hidden = !v;
    if (remember)
      try {
        localStorage.setItem(KEY, v ? "on" : "off");
      } catch (e) {}
    if (btn) {
      btn.textContent = v ? "Flying guide: on" : "Flying guide: off";
      btn.setAttribute("aria-pressed", String(v));
    }
    if (v) {
      kick();
      greet();
    }
  }
  btn?.addEventListener("click", () => set(!on, true));
  // A loop the loop when clicked
  body.addEventListener("click", () => {
    if (bird) {
      body.animate(
        [{ transform: `scaleX(${face}) translateY(0)` }, { transform: `scaleX(${face}) translateY(-34px)` }, { transform: `scaleX(${face}) translateY(0)` }],
        { duration: 600, easing: "cubic-bezier(.3,.7,.4,1)" },
      );
      el.classList.add("flurry");
      setTimeout(() => el.classList.remove("flurry"), 600);
      talk("Tweet! In Nest, one sentence becomes a prefilled form.");
      return;
    }
    body.animate(
      [{ transform: `scaleX(${face}) rotate(0deg)` }, { transform: `scaleX(${face}) rotate(${-360 * face}deg)` }],
      { duration: 700, easing: "cubic-bezier(.5,0,.3,1)" },
    );
    talk("Wheee! Keep scrolling.");
  });
  addEventListener(
    "scroll",
    () => {
      roam = null;
      clearTimeout(roamTimer);
      kick();
    },
    { passive: true },
  );
  addEventListener("resize", kick);
  addEventListener("hashchange", () =>
    setTimeout(() => {
      setMode();
      kick();
      greet();
    }, 500),
  );
  setMode();
  set(on, false);
})();
