// The flying guide: an original caped designer (Nest's bird on the Nest pages) who flies to the heading being read as the page scrolls.
// Off for people who ask for reduced motion, and visitors can switch it off in the footer.
(() => {
  const KEY = "flyer";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const SVG = '<svg viewBox="0 0 136 64"> <g class="cape"><path d="M50 24 C36 14 18 12 2 20 C10 25 9 31 3 37 C11 38 13 44 8 50 C24 46 38 42 52 37 Z" fill="#ffc933"/><path d="M50 24 C38 18 26 17 14 21 C26 24 34 30 52 33 Z" fill="#e6a700" opacity=".55"/></g> <rect x="14" y="30" width="36" height="8" rx="4" fill="#0f2f9e"/> <rect x="17" y="37" width="32" height="7.5" rx="3.75" fill="#0b2378"/> <rect x="7" y="29.5" width="12" height="9" rx="4.5" fill="#ffc933"/> <rect x="10" y="36.5" width="11" height="8.5" rx="4.25" fill="#e6a700"/> <rect x="42" y="24" width="42" height="19" rx="9.5" fill="#1540d8"/> <rect x="44" y="38" width="38" height="4" rx="2" fill="#0f2f9e"/> <circle cx="64" cy="31.5" r="5.4" fill="#ffc933"/> <path d="M64 27.6l1.3 2.6 2.8.4-2 2 .5 2.8-2.6-1.4-2.6 1.4.5-2.8-2-2 2.8-.4z" fill="#1540d8"/> <rect x="76" y="35" width="36" height="7" rx="3.5" fill="#1540d8"/> <circle cx="112" cy="38.5" r="4.6" fill="#f1c39a"/> <rect x="114" y="36.6" width="13" height="4" fill="#ffc933"/> <path d="M127 36.6l6 2-6 2z" fill="#f1c39a"/><path d="M131 38l2 .6-2 .7z" fill="#11131a"/> <rect x="112" y="36.6" width="3" height="4" fill="#ff6b8b"/> <circle cx="92" cy="27" r="10.5" fill="#f1c39a"/> <path d="M81.6 26.5c0-7 5-11 11-11 4.5 0 8.4 2.4 10 6.2-3.6-1.6-8.4-1.4-11.6.8-2.6 1.8-4.4 3.6-9.4 4z" fill="#262a36"/> <rect x="88" y="23.2" width="15" height="5.4" rx="2.7" fill="#1540d8"/> <circle cx="97.6" cy="25.9" r="1.7" fill="#fff"/><circle cx="98" cy="25.9" r=".9" fill="#11131a"/> <path d="M95.4 31.6q2.6 1.8 5.2-.2" stroke="#11131a" stroke-width="1.3" fill="none" stroke-linecap="round"/></svg>';
  // On the Nest pages the guide becomes Nest's own bird mascot, with wings that flap and a habit of roaming
  const BIRD =
    '<div class="bird"><img class="wl" src="img/bird-wing-l.webp" alt=""><img class="wr" src="img/bird-wing-r.webp" alt=""><img class="ll" src="img/bird-leg-l.webp" alt=""><img class="lr" src="img/bird-leg-r.webp" alt=""><img class="bb" src="img/bird-body.webp" alt=""><i class="lid l"></i><i class="lid r"></i><i class="cheek l"></i><i class="cheek r"></i></div>';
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
  // When it stands on a screenshot or heading, the clear stretch of that edge it can walk along
  let ledge = null;
  let gait = null;

  function setMode() {
    const b = NEST.test(location.hash.slice(1));
    if (b === bird) return;
    bird = b;
    roam = null;
    ledge = null;
    gait = null;
    clearTimeout(roamTimer);
    if (typeof leaveNest === "function") leaveNest(true);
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
        // Screenshots also work as a floor: standing just inside their top edge
        if (n.classList.contains("shot") && r.height > h * 1.6) spots.push({ p: [px, r.top + 4], n });
      }
    }
    // The page margins are always a fallback
    const floors = spots.filter(({ n }) => n !== document.body).length;
    if (!floors) for (const fy of [0.25, 0.45, 0.65]) spots.push({ p: [12, vh * fy], n: document.body }, { p: [vw - w - 12, vh * fy], n: document.body });
    let ok = spots.filter(({ p, n }) => Math.hypot(p[0] - x, p[1] - y) > 160 && clear(p, w, h, n));
    if (!ok.length)
      for (const fy of [0.25, 0.45, 0.65])
        ok.push(...[{ p: [12, vh * fy], n: document.body }, { p: [vw - w - 12, vh * fy], n: document.body }].filter(({ p }) => clear(p, w, h, document.body)));
    const pick = ok[Math.floor(Math.random() * ok.length)];
    if (!pick) return null;
    // Measure how far it can walk either way along that edge without stepping over text
    if (pick.n !== document.body) {
      let lo = pick.p[0];
      let hi = pick.p[0];
      while (lo - 24 >= 8 && clear([lo - 24, pick.p[1]], w, h, pick.n)) lo -= 24;
      while (hi + 24 <= vw - w - 8 && clear([hi + 24, pick.p[1]], w, h, pick.n)) hi += 24;
      ledge = hi - lo > 140 ? [lo, hi, pick.p[1]] : null;
    } else ledge = null;
    return pick.p;
  }
  // Next move: often a walk or a run along the edge it stands on, otherwise a flight somewhere new
  function nextMove() {
    if (ledge && Math.abs(y - ledge[2]) < 6 && Math.random() < 0.75) {
      const [lo, hi, ly] = ledge;
      let nx = lo + Math.random() * (hi - lo);
      if (Math.abs(nx - x) < 90) nx = x - lo > hi - x ? lo : hi;
      gait = Math.abs(nx - x) > 300 || Math.random() < 0.3 ? "run" : "walk";
      return [nx, ly];
    }
    gait = null;
    return perch();
  }
  function wander() {
    clearTimeout(roamTimer);
    if (!bird || !on) return;
    roamTimer = setTimeout(() => {
      if (nesting) return;
      if (document.hidden || asleep) return wander();
      if (Date.now() - lastNest > 30000 && Math.random() < 0.35 && y > 80 && y < innerHeight - el.offsetHeight * 1.2) return buildNest(false);
      roam = nextMove();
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
    if (bird && gait && roam) return step(t);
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
  // Feelings: it blinks, tilts its head toward the pointer, smiles when you come close,
  // dozes off when left alone, and sends hearts when you click it
  let lastInput = Date.now();
  let asleep = false;
  let petCount = 0;
  const mood = (c, ms) => {
    el.classList.add(c);
    if (ms) setTimeout(() => el.classList.remove(c), ms);
  };
  (function blink() {
    setTimeout(() => {
      if (bird && on && !asleep && !document.hidden) {
        mood("blink", 140);
        if (Math.random() < 0.22) setTimeout(() => mood("blink", 120), 260);
      }
      blink();
    }, 2200 + Math.random() * 3600);
  })();
  function fx(ch, cls, dx) {
    const f = document.createElement("i");
    f.className = `bird-fx ${cls || ""}`;
    f.textContent = ch;
    f.setAttribute("aria-hidden", "true");
    f.style.left = `${x + el.offsetWidth * (0.35 + Math.random() * 0.3)}px`;
    f.style.top = `${y + el.offsetHeight * 0.1}px`;
    f.style.setProperty("--dx", `${dx ?? (Math.random() - 0.5) * 60}px`);
    f.addEventListener("animationend", () => f.remove());
    document.body.append(f);
  }
  function wake() {
    lastInput = Date.now();
    if (!asleep) return;
    asleep = false;
    el.classList.remove("sleepy");
    leaveNest(false);
    if (bird && on) {
      mood("blink", 160);
      setTimeout(() => mood("blink", 140), 320);
      talk("Oh! You're back. I was resting my eyes.");
    }
  }
  setInterval(() => {
    if (!bird || !on || asleep || gait || running) return;
    if (Date.now() - lastInput > 30000) {
      asleep = true;
      el.classList.add("sleepy");
      if (y > 80 && y < innerHeight - el.offsetHeight * 1.2) buildNest(true);
    }
  }, 1000);
  setInterval(() => {
    if (asleep && bird && on && !document.hidden) fx("z", "z", 22);
  }, 1600);
  let greeted = 0;
  addEventListener(
    "pointermove",
    (e) => {
      wake();
      const b = el.querySelector(".bird");
      if (!bird || !b || e.pointerType !== "mouse") return;
      const cx = x + el.offsetWidth / 2;
      const cy = y + el.offsetHeight / 2;
      const dx = e.clientX - cx;
      const near = Math.hypot(dx, e.clientY - cy) < 150;
      b.style.setProperty("--look", `${Math.max(-9, Math.min(9, dx / 40)) * face}deg`);
      el.classList.toggle("happy", near);
      if (near && Date.now() - greeted > 30000) {
        greeted = Date.now();
        talk(["Hi there! Nice to meet you.", "Hello, friend! Enjoying the screens?", "Hey! Thanks for stopping by."][Math.floor(Math.random() * 3)]);
      }
    },
    { passive: true },
  );
  addEventListener("keydown", wake);
  addEventListener("touchstart", wake, { passive: true });
  const PETS = [
    "Tweet! Thanks for stopping by.",
    "I'm Nest's helper. Type one sentence, get a prefilled form.",
    "That tickles! The results are at the top of this page.",
    "Happy to see you here. Take your time.",
    "You're the best visitor today!",
  ];

  // The nest: now and then it weaves one under its feet, settles in for a few seconds, then hops out.
  // It also sleeps in one. The back of the nest sits behind the bird and the front rim in front of it.
  const TW = ["#c08a4a", "#a8743d", "#d9a861", "#8a5a2b", "#b98447", "#e3b877"];
  let twigs = "";
  for (let k = 0; k < 16; k++) {
    // Twigs follow the curve of the bowl, narrower towards the bottom
    const y0 = 20 + (k % 8) * 4 + Math.random() * 2;
    const hw = 55 * Math.sqrt(Math.max(0.08, 1 - ((y0 - 18) / 36) ** 2));
    const x0 = 60 - hw + Math.random() * 6;
    const x1 = 60 + hw - Math.random() * 6;
    twigs += `<path pathLength="1" style="--d:${(k * 0.05).toFixed(2)}s" d="M${x0.toFixed(1)} ${y0.toFixed(1)} Q${(50 + Math.random() * 20).toFixed(1)} ${(y0 + 12 - (k % 8)).toFixed(1)} ${x1.toFixed(1)} ${(y0 - 1 + Math.random() * 2).toFixed(1)}" stroke="${TW[k % TW.length]}" stroke-width="${(1.8 + Math.random() * 1.4).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  }
  const nestBack = document.createElement("div");
  nestBack.className = "bird-nest back";
  nestBack.innerHTML =
    '<svg viewBox="0 0 120 56"><ellipse cx="60" cy="18" rx="56" ry="12" fill="#6b4220" stroke="#a8743d" stroke-width="3"/><ellipse cx="60" cy="19" rx="45" ry="7.5" fill="#24140a"/><path d="M14 14 q20 -6 40 -3 M70 9 q22 -2 38 6" stroke="#d9a861" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
  const nestFront = document.createElement("div");
  nestFront.className = "bird-nest front";
  nestFront.innerHTML = `<svg viewBox="0 0 120 56"><path d="M4 18 Q6 52 60 54 Q114 52 116 18 Q60 36 4 18Z" fill="#4a2c12"/>${twigs}<path pathLength="1" style="--d:.8s" d="M3 18 Q60 38 117 18" stroke="#b98447" stroke-width="5" fill="none" stroke-linecap="round"/><path pathLength="1" style="--d:.85s" d="M8 20 Q60 36 112 20" stroke="#e3b877" stroke-width="1.6" fill="none" stroke-linecap="round"/><path pathLength="1" style="--d:.95s" d="M102 22 l15 -9" stroke="#c08a4a" stroke-width="2.2" stroke-linecap="round"/><path pathLength="1" style="--d:1s" d="M18 24 l-15 -5" stroke="#d9a861" stroke-width="2" stroke-linecap="round"/><path pathLength="1" style="--d:1.05s" d="M70 47 l9 8" stroke="#a8743d" stroke-width="2" stroke-linecap="round"/></svg>`;
  nestBack.setAttribute("aria-hidden", "true");
  nestFront.setAttribute("aria-hidden", "true");
  document.body.append(nestBack, nestFront);
  let nesting = false;
  let lastNest = Date.now();
  let nestTimer;
  function placeNest() {
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const nw = w * 0.95;
    for (const n of [nestBack, nestFront]) {
      n.style.width = `${nw}px`;
      n.style.left = `${x + w * 0.53 - nw / 2}px`;
      n.style.top = `${y + h * 0.66}px`;
    }
  }
  function buildNest(stay) {
    if (nesting) return;
    nesting = true;
    lastNest = Date.now();
    clearTimeout(roamTimer);
    clearTimeout(nestTimer);
    placeNest();
    nestBack.classList.add("show");
    nestFront.classList.add("show");
    // Weave the twigs in one by one
    for (const t of nestFront.querySelectorAll("path[pathLength]")) {
      t.getAnimations().forEach((a) => a.cancel());
      t.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: stay ? 1 : 480,
        delay: stay ? 0 : parseFloat(t.style.getPropertyValue("--d")) * 1000 || 0,
        easing: "ease-out",
        fill: "forwards",
      });
    }
    if (!stay) {
      mood("flurry", 900);
      talk(["Let me make a cosy nest…", "Time for a little nest break.", "Building my nest, one twig at a time."][Math.floor(Math.random() * 3)]);
    }
    nestTimer = setTimeout(() => {
      el.classList.add("nesting");
      if (!stay) {
        mood("happy", 1500);
        nestTimer = setTimeout(() => leaveNest(), 4000 + Math.random() * 3000);
      }
    }, stay ? 300 : 1100);
  }
  function leaveNest(quick) {
    if (!nesting) return;
    clearTimeout(nestTimer);
    el.classList.remove("nesting");
    if (!quick) mood("flurry", 500);
    nestTimer = setTimeout(
      () => {
        nestBack.classList.remove("show");
        nestFront.classList.remove("show");
        nesting = false;
        if (!quick) wander();
      },
      quick ? 0 : 450,
    );
  }

  // Walking and running: steady speed along the edge, feet on the ground, no tilt
  function step() {
    const pace = gait === "run" ? 4.6 : 1.5;
    const dx = roam[0] - x;
    y = roam[1];
    if (Math.abs(dx) <= pace) {
      x = roam[0];
      gait = null;
      el.classList.remove("walking", "running");
      el.style.transform = `translate(${x}px, ${y}px)`;
      running = false;
      wander();
      return;
    }
    x += Math.sign(dx) * pace;
    face = dx < 0 ? -1 : 1;
    angle = 0;
    el.classList.remove("moving");
    el.classList.toggle("walking", gait === "walk");
    el.classList.toggle("running", gait === "run");
    el.style.transform = `translate(${x}px, ${y}px)`;
    body.style.transform = `scaleX(${face})`;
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
        ? "Hi! I'm the Nest bird. I'll walk, run and fly around the screens while you read."
        : isCase
        ? "Tip: press ▶ Present for slides, or Ctrl K to search."
        : "Hi! Scroll and I'll fly you through Manoj's work.",
    );
  }

  function set(v, remember) {
    on = v;
    if (!v) leaveNest(true);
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
      wake();
      mood("flurry", 600);
      mood("happy", 1400);
      for (let k = 0; k < 4; k++) setTimeout(() => fx("❤"), k * 110);
      talk(PETS[petCount++ % PETS.length]);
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
      wake();
      leaveNest(true);
      roam = null;
      ledge = null;
      gait = null;
      el.classList.remove("walking", "running");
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
