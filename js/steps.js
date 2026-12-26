// The design process strip: every case study shows the same set of steps, near the top of the page.
// A step links to the section that covers it. When no section covers it, a short note says how the
// step was done on that kind of project. Edit NOTES (by group) or OWN (one project) to change a note.
(() => {
  // [step, what it matches in a section's heading and text]
  const UX = [
    ["Problem", /\b(problem|challenge|brief|what it does|why wireframes)\b/],
    ["Research", /research|interview|survey|told me|journey|discovery|understanding users|contextual|shadow|reviewed the/],
    ["Users", /who it is for|who uses|who reads|persona|understanding users|in priya|people it/],
    ["Goals", /\bgoals?\b|principle|target|what .* had to answer|design choices|lead with|first, .* second/],
    ["Flows", /flow|structure|information architecture|steps|in order|task|sequence|source and target/],
    ["Wireframes", /wirefram|sketch|greyscale|structure first|directions/],
    ["Visual design", null],
    ["Testing", /usability|test|feedback/],
    ["Handoff", /handoff|hand-off|design qa|shipping|choosing a direction|from wireframe to build/],
  ];
  const VIZ = [
    ["Brief", /brief/],
    ["References", /reference|brief/],
    ["Views and mood", /views and mood|plan each study/],
    ["Modelling", null],
    ["Materials and light", /material|light/],
    ["Review", /review/],
    ["Final render", /final|render/],
  ];

  const STAGE_OF = {
    Problem: ["Discover"],
    Research: ["Discover"],
    Users: ["Discover"],
    Goals: ["Define"],
    Flows: ["Define"],
    Wireframes: ["Design"],
    Testing: ["Deliver"],
    Handoff: ["Deliver"],
    Brief: ["Discover"],
    References: ["Discover"],
    "Views and mood": ["Define"],
    "Materials and light": ["Define", "Design"],
    Review: ["Deliver"],
    "Final render": ["Deliver"],
  };
  const GROUP = {};
  for (const id of ["nest", "nestai", "nestall", "verano", "ahara", "yatra", "remainder", "pangat", "kuyil", "ghost"]) GROUP[id] = "lead";
  for (const id of ["clock", "shop", "rest", "voda", "robin", "vlog"]) GROUP[id] = "ux";
  if (typeof MORE_GROUPS !== "undefined") {
    const key = { "World Bank Group": "wb", "UX case studies": "ux", "Enterprise and automotive": "ent", "Web and app interfaces": "web", "Architecture and 3D": "viz" };
    for (const [g, items] of Object.entries(MORE_GROUPS)) for (const id of Object.keys(items)) GROUP[id] = key[g] || "ent";
  }

  // Notes for steps no section covers. "*" applies to every group without its own note.
  const NOTES = {
    Research: {
      wb: "Reviewed the existing reports and walked through real tasks with analysts",
      ux: "Desk research and short conversations with people in the target group",
      ent: "Reviewed the current product and talked to the people who use it",
      web: "Looked at comparable products and why people use them",
      "*": "Interviews and a review of the current experience",
    },
    Users: {
      wb: "World Bank staff, analysts and finance teams",
      ux: "People in the target group named in the problem",
      web: "The people using it, on the devices they use",
      "*": "The people named in the brief and their main tasks",
    },
    Goals: { "*": "Agreed what the design must achieve before drawing screens" },
    Flows: { "*": "Mapped the main task step by step before layout" },
    Wireframes: { wb: "Low-fidelity layouts in Adobe XD, agreed before colour", "*": "Low-fidelity layouts agreed before visual design" },
    Testing: {
      wb: "Walkthroughs with business users; issues fixed in design QA",
      ux: "Usability test with the clickable prototype, five to eight people",
      "*": "Walkthroughs with stakeholders and users before handoff",
    },
    Handoff: { "*": "Annotated specs for developers, then design QA on the build" },
    References: { "*": "Drawings, site photos and the client's reference images" },
    Modelling: { "*": "Modelled in 3ds Max from drawings and references" },
    Review: { "*": "Draft renders reviewed for materials, light and angle" },
  };
  // Project-specific notes and links, where the evidence is in another case study
  const OWN = {
    nestall: { Problem: ["Scattered employee portals", "#nest"], Research: ["25 interviews, in the Nest case study", "#nest"], Users: ["Employees, managers and leaders", "#nest"], Goals: ["Targets set in the Nest case study", "#nest"], Testing: ["96% task success, SUS 91, in Nest", "#nest"] },
    nestai: { Problem: ["Scattered employee portals", "#nest"] },
    research: {
      Users: ["Product teams starting discovery"],
      Goals: ["Find the right problem before choosing a solution"],
      Flows: ["Find, log and prioritise problems"],
      Wireframes: ["Templates for interview notes and the problem log"],
      Testing: ["Used as a reference on live projects"],
      Handoff: ["Shared with product teams"],
    },
    remainder: {
      Research: ["Everyday things people forget, from trials to passports"],
      Handoff: ["None needed: designed and built by one person"],
    },
    kuyil: {
      Handoff: ["None needed: designed and built by one person"],
    },
    ghost: {
      Wireframes: ["None: designed in the build itself, one version at a time"],
      Handoff: ["None needed: designed and built by one person"],
    },
    pangat: {
      Handoff: ["None needed: designed and built by one person"],
    },
    verano: { Research: ["Questions leaders bring to the monthly review"], Users: ["Leaders in a 45-minute monthly review"] },
  };

  const textOf = (s) => [s.h].concat(s.p || [], s.list || [], s.steps || [], (s.cols || []).flat(), (s.table || []).flat()).join(" ").toLowerCase();
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  function stepsFor(id) {
    const c = CASES[id];
    const group = GROUP[id] || "ent";
    const list = group === "viz" ? VIZ : UX;
    const secs = c.sections.map((s, i) => ({ s, sid: `${id}-${i + 1}`, t: textOf(s) }));
    const firstDesign = secs.find((x) => x.s.stage === "Design");
    return list.map(([name, re]) => {
      const own = OWN[id]?.[name];
      if (own) return { name, note: own[0], href: own[1] };
      // A heading that names the step wins; otherwise body text, but only within the step's own stage
      const stage = STAGE_OF[name];
      let hit = re ? secs.find((x) => re.test(x.s.h.toLowerCase())) || secs.find((x) => (!stage || stage.includes(x.s.stage)) && re.test(x.t)) : null;
      if (!re) hit = secs.find((x) => x.s.stage === "Design" && !/wirefram|sketch/i.test(x.s.h)) || firstDesign;
      if (hit) return { name, note: hit.s.h, go: hit.sid };
      const n = NOTES[name];
      const note = (n && (n[group] || n["*"])) || (name === "Problem" ? c.lead.split(". ")[0].replace(/\.$/, "") : "");
      return { name, note };
    });
  }
  window.PROCESS_STEPS = stepsFor;

  // A summary a recruiter can read in a minute: problem, role, what I did, outcome. Built from the
  // case study's own text; nothing here is new information.
  const first = (t) => {
    const s = ([].concat(t || [])[0] || "").replace(/<[^>]+>/g, "");
    const m = s.match(/^.*?[.!?](\s|$)/);
    return (m ? m[0] : s).trim();
  };
  const FILLER = /^(more|every|project cover|the full|from the case study|what is here)/i;
  // Problem statements written by hand where the first sentence of the case study is not one
  const PROBLEM = {
    ghost: "A phone camera expects you to choose the right mode and settings for every scene.",
    kuyil: "Hearing the right song in your own language takes too many steps, and stops when the signal does.",
    pangat: "Kitchens throw away good food because they don't know who could take it in time, or whether it is still safe to give.",
    remainder: "Trials, bills, food and documents all have dates that are easy to forget until it is too late to act.",
    nestai: "Employees switched between HR, IT, finance, transport and learning portals to get simple things done.",
    nestall: "Employees switched between HR, IT, finance, transport and learning portals to get simple things done.",
    ida: "Staff needed IDA allocation figures by window, region and country away from the desktop portal.",
    iqan: "People monitoring connected machines lost time moving between screens in the existing product.",
    research: "Teams often choose a solution before they agree on the problem.",
  };
  const OUTCOME = {
    ghost: "Version 2.2 is built for Android and can be downloaded here. Checks so far are technical, and no one outside the project has used it yet.",
    kuyil: "Version 1.43 is built for Android, and opens on iPhone as a web app.",
    pangat: "The web app is live and open to join, and an Android version is built. No real donations yet.",
    remainder: "Version 1.2.0 is built for Android and can be downloaded from GitHub.",
    nest: "Usability testing showed 96% task success and a SUS score of 91, and the design meets WCAG 2.1 AA.",
  };
  function summaryFor(id) {
    const c = CASES[id];
    const fact = (k) => (c.facts || []).find(([n]) => n.toLowerCase() === k)?.[1];
    const disc = c.sections.filter((s) => s.stage === "Discover");
    const prob = disc.find((s) => /problem|challenge|brief|what it does/i.test(s.h)) || disc[0];
    const problem = PROBLEM[id] || (prob && first(prob.p)) || first(c.lead);
    const seen = new Set();
    const did = ["Define", "Design"]
      .flatMap((st) => c.sections.filter((s) => s.stage === st && !FILLER.test(s.h)))
      .map((s) => s.h.replace(/\s*\(\d+\)$/, ""))
      .filter((h) => {
        const key = h.toLowerCase().split(/\W+/).slice(0, 2).join(" ");
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, 4);
    // Role and headline numbers are already in "At a glance", so the summary adds what it lacks
    const del = c.sections.find((s) => s.stage === "Deliver");
    const outcome = OUTCOME[id] || (del && first(del.p)) || "";
    const rows = [[GROUP[id] === "viz" ? "Brief" : "Problem", problem]];
    const who = fact("users") || fact("audience");
    if (who) rows.push(["For", who]);
    if (did.length) rows.push(["What I did", did.join(" · ")]);
    if (outcome) rows.push(["Outcome", outcome]);
    return rows;
  }

  function render() {
    const id = location.hash.slice(1);
    if (typeof CASES === "undefined" || !Object.hasOwn(CASES, id)) return;
    const top = document.querySelector("#case .case-top .w");
    if (!top || top.querySelector(".psteps")) return;
    const box = document.createElement("section");
    box.className = "psteps";
    box.setAttribute("aria-label", "Summary and design process");
    const sum = summaryFor(id);
    box.innerHTML = `<p class="psteps-k">In 60 seconds</p><dl class="psum">${sum
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`)
      .join("")}</dl><p class="psteps-k">Design process, step by step</p><ol>${stepsFor(id)
      .map((s, i) => {
        const inner = `<span class="psteps-n">${i + 1}</span><b>${esc(s.name)}</b><span class="psteps-t">${esc(s.note)}</span>`;
        if (s.go) return `<li><a href="#${id}" data-go="${s.go}">${inner}<span class="psteps-a" aria-hidden="true">→</span></a></li>`;
        if (s.href) return `<li><a href="${s.href}">${inner}<span class="psteps-a" aria-hidden="true">↗</span></a></li>`;
        return `<li><div>${inner}</div></li>`;
      })
      .join("")}</ol>`;
    top.append(box);
  }
  const caseEl = document.getElementById("case");
  if (caseEl) new MutationObserver(() => setTimeout(render, 0)).observe(caseEl, { childList: true });
  addEventListener("hashchange", () => setTimeout(render, 60));
  setTimeout(render, 0);
})();
