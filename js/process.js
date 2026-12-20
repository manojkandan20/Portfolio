// Design process sections for case studies that were missing one or more stages.
// Loaded after js/screens.js and before js/main.js. Only stages a case study does not
// already have are added, and main.js sorts sections into Discover, Define, Design, Deliver.
// These sections describe the approach; they contain no new metrics or research results.
// Review each one and edit it to match what actually happened on the project.
(() => {
  const D = (h, p, more = {}) => ({ stage: "Discover", h, p, ...more });
  const F = (h, p, more = {}) => ({ stage: "Define", h, p, ...more });
  const G = (h, p, more = {}) => ({ stage: "Design", h, p, ...more });
  const L = (h, p, more = {}) => ({ stage: "Deliver", h, p, ...more });

  // World Bank pieces share one delivery pattern: Adobe XD specs, developer reviews, design QA
  const wbDeliver = (what) =>
    L("Handoff and review", `The ${what} went to the Mindtree development team as annotated screens with states, spacing and data rules. I reviewed builds against the designs and fixed gaps with the developers before release.`, {
      list: ["Annotated screens for every state, including empty and error", "Data formatting rules for currencies, dates and large numbers", "Design QA on each build before it reached World Bank users"],
    });
  const wbDiscover = (who, question) =>
    D("Who reads it and why", `${who} The first job was to understand the question each person brings: ${question}`, {
      list: ["Reviewed the existing reports and spreadsheets the team relied on", "Walked through real tasks with business analysts and product owners", "Listed the filters, figures and comparisons asked for most often"],
    });

  // Self-initiated concepts and short UX studies end with how the idea would be tested
  const conceptDeliver = (name, measures) =>
    L("Testing it and what success looks like", `${name} is a concept, so the next step is a usability test with five to eight people from the target group, using the clickable prototype. These are the measures I would use to judge it:`, { list: measures });

  // Visualisation work follows the same four steps as product work, in a different medium
  const vizProcess = (subject) => [
    D("The brief", `Each render started from a brief: drawings, the client's references and the feeling the ${subject} should give. I collected site photos and material samples before modelling.`),
    F("Views and mood", "Before modelling I agreed the camera angles, time of day and mood with the client, so the effort went into the views that would actually be used.", {
      steps: ["Agree camera positions", "Choose lighting: daylight, dusk or night", "Pick a material palette", "Sign off a clay render before texturing"],
    }),
    L("Review and final output", "Draft renders went back to the client for comments on materials and light. Final images were rendered at print resolution and touched up in Photoshop."),
  ];

  const ADD = {
    // ── Nest family and Ahara: only Deliver was missing ─────────────────────
    nestall: [
      L("Handoff and design QA", "All 399 screens were organised by scenario in Figma so developers could find any flow without asking. Each agent's screens shipped with its states, the components it used from the design system and notes on edge cases.", {
        list: ["Screens grouped by agent and role, matching this page", "Component and token references for every screen", "Design QA rounds on each agent before release"],
      }),
    ],
    ahara: [
      L("Shipping and learning", "Because I designed and built Ahara myself, delivery and design happened in the same loop: build a tab, use it daily, then fix what felt like homework.", {
        steps: ["Ship each tab to a small group of testers through Expo", "Watch where people stop logging meals", "Adjust Chiku's prompts and the logging flow", "Release again"],
        list: ["Measure: meals logged per active day", "Measure: share of people still logging after two weeks", "Measure: how often people accept Chiku's suggestions"],
      }),
    ],
    clock: [
      conceptDeliver("The attendance system", [
        "Time to clock in from opening the app, on phone and web",
        "Wrong clock-ins caused by time zones or location, before and after",
        "Manager time spent fixing attendance records each week",
      ]),
    ],
    voda: [conceptDeliver("The store locator", ["Can people find a nearby store with the router they want, without help", "Time from opening the app to placing an order", "Calls to support asking where an order is"])],
    robin: [conceptDeliver("The investing app", ["Share of first-time users who finish onboarding", "Can people explain their portfolio's gain or loss after one look", "Confidence before and after the first trade, rated by participants"])],
    vlog: [conceptDeliver("The trip planner", ["Time to plan a trip with a budget and a filming schedule", "Whether creators keep using the vlog scheduler after the first trip", "Ease of use rating for the planner page"])],
    splitdine: [conceptDeliver("SplitDine", ["Time to split a bill of ten items between four people", "Errors where someone pays for an item they did not have", "Whether groups would use it again, asked after the test"])],
    laundry: [conceptDeliver("Super MoM Laundry", ["Time to book a pick-up from the home screen", "Can people tell where their order is without calling", "Repeat bookings in the first month of a pilot"])],
    fitness: [conceptDeliver("The activity app", ["Share of people who set a goal during onboarding", "Days active in the first two weeks", "Whether people can read their progress at a glance"])],
    cafeteria: [
      L("Testing and handoff", "The high-fidelity screens were walked through with employees from the persona group to check the order, pay and pick-up flow before handoff to developers.", {
        list: ["Measure: time spent in the queue at lunch", "Measure: share of orders placed ahead of arrival", "Measure: orders ready on time at the counter"],
      }),
    ],
    portfoliomgmt: [
      L("Testing and handoff", "Managers reviewed the final screens against their weekly status routine. The Adobe XD file went to developers with component specs and states.", {
        list: ["Measure: time to find a contractor's current status", "Measure: status meetings or chasing emails per week", "Measure: overdue projects spotted before their deadline"],
      }),
    ],
    vims: [
      L("Handoff for two brands", "The design file covered both Nissan and Infiniti themes on one set of components, so developers built the layout once and switched the brand styles.", {
        list: ["Shared layouts with brand-specific colour and type", "Wireframes annotated with business rules for each incentive stage", "Mobile layouts for approvals away from the desk"],
      }),
    ],

    // ── Case studies missing Define and Deliver ─────────────────────────────
    ibrd: [
      F("What the dashboard had to answer", "Two questions shaped the structure: how much has each country subscribed under a resolution, and what is still due. That gave two entry points, by resolution and by country, using the same figures.", {
        list: ["Totals first, detail on demand", "The same filters and colours in both views", "Amounts due always visible next to amounts paid"],
      }),
      wbDeliver("dashboard"),
    ],
    ida: [
      F("Deciding what fits on a phone", "The full portal has far more data than a phone screen can show. I kept the figures people check while travelling: allocation by window, region and country, plus the country profile and its documents.", {
        steps: ["List every figure in the desktop portal", "Mark what is checked on the move", "Group it into regions, windows and country pages", "Move the rest behind a link to the desktop"],
      }),
      wbDeliver("mobile screens"),
    ],
    shop: [
      F("Design principles", "The research pointed to three rules for an assistant inside a loyalty app.", {
        cols: [
          ["Help at the shelf", "Suggestions appear when someone is choosing, not as a separate feature."],
          ["Explain the swap", "Every suggestion says why it is better: price, health or a personal goal."],
          ["Never block", "People can ignore a suggestion with one tap and carry on."],
        ],
      }),
      conceptDeliver("The shopping assistant", ["Share of suggested swaps people accept", "Progress towards personal goals over a month", "Whether shoppers find the suggestions helpful or pushy"]),
    ],
    rest: [
      F("Design goals", "From the pain points I set goals for the redesign before touching screens.", {
        list: ["Every delivery app's orders in one list", "New orders impossible to miss during a rush", "Columns managers can choose for their own way of working", "Sales by channel visible without opening a report"],
      }),
      conceptDeliver("The restaurant dashboard", ["Missed or late orders during peak hours", "Time to accept an order from any channel", "How often managers open separate delivery app dashboards"]),
    ],
    iqan: [
      F("What to fix first", "The journey map showed where people lost time. I ranked the problems by how often they happened and how much they cost, and redesigned the main screens in that order.", {
        steps: ["Map the current journey", "Mark the pain points on each step", "Rank by frequency and impact", "Redesign the highest-ranked screens first"],
      }),
      L("Handoff", "Each wireframe carried the reason for its change, so the Parker team could review the decisions as well as the screens. The visual designs followed once the wireframes were agreed."),
    ],

    // ── Projects that showed final screens only ─────────────────────────────
    idareports: [
      wbDiscover("The reports are read by World Bank staff tracking International Development Association commitments.", "how much was committed, where, and through which instrument."),
      F("One filter model for every view", "Instead of separate filters for each report, I defined one set of filters that drives the table and every chart. Changing a filter in one view keeps it in the others.", {
        list: ["Year and country as chips above the data", "Refine By panel for replenishment, region, classification and instrument", "One action to clear every filter"],
      }),
      wbDeliver("reports"),
    ],
    redenom: [
      wbDiscover("Redenomination proposals are prepared by finance staff working with dense tables of amounts.", "is every figure right before this goes for approval?"),
      F("Break the task into steps", "The old process put every table on one long page. I split it into three steps with a step bar, so each part can be checked and saved before moving on.", {
        steps: ["Set up the proposal", "Enter and check amounts", "Review everything and submit"],
      }),
      wbDeliver("transaction flow"),
    ],
    realloc: [
      wbDiscover("Reallocations move IDA funds from one group of countries to another, and mistakes are costly.", "where is the money coming from, where is it going, and does it balance?"),
      F("Source and target together", "The key decision was to show source and target countries side by side, with running totals, so the balance is always visible.", {
        steps: ["Choose the reallocation type and period", "Pick source countries and amounts", "Pick target countries and amounts", "Confirm the totals balance and submit"],
      }),
      wbDeliver("reallocation flow"),
    ],
    idafinance: [
      wbDiscover("Finance transactions depend on accurate records of signatories, addresses and correspondence.", "can I find this record and update it without breaking anything?"),
      F("Short forms, easy search", "I grouped long record forms into short sections and put search and filters at the top of every list, so updating a record starts with finding it fast.", {
        list: ["Forms split into labelled groups", "Required fields marked and checked as you go", "Search by name, country or reference on every list"],
      }),
      wbDeliver("forms and lists"),
    ],
    commit: [
      wbDiscover("The commitment page is part of a public poverty and shared prosperity site.", "how are commitments split by region, sector or theme?"),
      F("One chart, many breakdowns", "Rather than a page of separate charts, I kept a single chart and let readers change what it is broken down by. The layout stays still, so the comparison is easy to follow."),
      wbDeliver("page"),
    ],
    delivery: [
      wbDiscover("The overall delivery page explains IDA results to a broad audience, not only specialists.", "what has IDA delivered, and how do the numbers connect?"),
      F("A story in order", "I planned the page as a sequence: one idea per step, with a numbered bar that leads readers through the charts in a set order.", {
        steps: ["Write the message for each step", "Pick the one chart that shows it", "Order the steps from overview to detail", "Add illustrations that support, not decorate"],
      }),
      wbDeliver("data story"),
    ],
    ppa: [
      wbDiscover("Country notes are prepared each fiscal year by teams across regions.", "which notes are done, which are late, and what is left to fill in?"),
      F("Status first, form second", "The summary list shows each country's note and the stage it has reached. The long form is split into sections that can be saved separately.", {
        steps: ["Find the note in the summary", "Open the section to edit", "Save and return", "Submit when every section is complete"],
      }),
      wbDeliver("note tool"),
    ],
    dataroom: [
      wbDiscover("The data room is used to explore total commitments over time.", "how have commitments changed, and what is behind a change?"),
      F("Keep your place", "Switching between chart and table, or changing the period, keeps the same filters and selection, so exploring never means starting again."),
      wbDeliver("report"),
    ],
    pdap: [
      D("Who uses it and why", "Product planners at Nissan and Infiniti value vehicle features and compare models with competitors when planning new trims.", {
        list: ["Reviewed the spreadsheets planners used before the tool", "Listed the comparisons asked for most often", "Noted where values were edited and by whom"],
      }),
      F("Edit and compare in one place", "Two tasks shaped the structure: editing feature values, and comparing models side by side. Both share the same feature list, so a change shows up in the comparison straight away."),
      L("Handoff", "Screens went to developers with table behaviour, edit states and validation rules documented."),
    ],
    ncf: [
      D("Who uses it and why", "Finance and insurance staff at Nissan Canada dealerships handled applications on paper at the desk. The goal was to let them start and continue applications on a phone.", {
        list: ["Looked at the paper forms and the desk process", "Listed the documents each application needs", "Noted where people stopped and returned later"],
      }),
      F("Pick up where you left off", "Applications are long and get interrupted, so the main principle was resuming: sign in and see unfinished applications first, with documents grouped by application.", {
        steps: ["Sign in", "Resume or start an application", "Add documents", "Submit and track"],
      }),
      L("Handoff", "Screens and flows were handed to the development team with states for missing documents, upload errors and offline use."),
    ],
    basf: [
      D("Who uses it and why", "EMpire gathers market, customer and competitor information for BASF teams. Two groups use it: readers who need information quickly, and administrators who keep it current."),
      F("Two sides of one portal", "I defined the portal pages and the admin screens together, so every piece of content had a clear place to be read and a clear form to be updated.", {
        list: ["Content types mapped to page templates", "An admin form for each content type", "Responsive rules from desktop to phone"],
      }),
      L("Handoff", "Every page and admin form was delivered with desktop and mobile layouts and notes on content limits."),
    ],
    takaful: [
      D("The brief", "Al Rajhi wanted a customer app for Takaful insurance and needed to choose a visual direction before building it."),
      F("Compare on the same screens", "To make the choice fair, I designed each direction on the same set of screens with the same content, so the team compared style rather than features."),
      L("Choosing a direction", "The options were presented side by side for the team to review and pick one to develop further."),
    ],
    telekom: [
      D("The problem", "Customers with connectivity problems had to call support or work through long menus. Many problems are common and could be fixed by the customer with the right guidance."),
      F("Ask, choose, confirm", "The flow lets customers speak their problem or choose from a short list, then confirms what the app understood before suggesting a fix.", {
        steps: ["Speak or choose the problem", "App confirms what it heard", "Guided fix or a booked callback"],
      }),
      L("Handoff", "The full flow was prototyped in UXPin and handed over with voice states: listening, not understood and confirmed."),
    ],
    skills: [
      D("Who uses it and why", "Managers needed to see their team's skills, progress and gaps without collecting spreadsheets from each person."),
      F("Team first, then person", "The dashboard opens on the whole team and lets a manager drill into one person, with progress shown over time rather than as a single snapshot."),
      L("Handoff", "The Adobe XD file was delivered with chart rules and component specs for the development team."),
    ],
    contractor: [
      D("Who uses it and why", "Contractors look for work between jobs, often on their phones. They need to find relevant jobs quickly and know where each application stands."),
      F("Find, apply, track", "The portal is built around three tasks, available on both web and mobile.", { steps: ["Search and filter jobs", "Apply with a saved profile", "Track application status"] }),
      L("Handoff", "Web and mobile layouts were delivered together with shared components."),
    ],
    empdash: [
      D("Who uses it and why", "Employees opened several tools each morning for people, documents, tasks and learning. The home page brings these into one place."),
      F("Structure before colour", "I settled the layout in greyscale first, comparing options for what goes at the top, then applied colour once the structure was agreed."),
      L("Handoff", "The final layout and its components were shared with the admin dashboard so both were built from one set."),
    ],
    admindash: [
      D("Who uses it and why", "Administrators manage the services behind the employee dashboard and need quick access to the ones they use most."),
      F("Reuse the employee structure", "The admin view uses the same structure and components as the employee dashboard, so both are easier to build and to learn."),
      L("Handoff", "Delivered with the employee dashboard as one component set."),
    ],
    loginscreens: [
      D("The brief", "The Analance customer management portal needed a sign-in and sign-up experience that sets the tone for the product."),
      F("Directions to compare", "I explored two families of layouts, full-screen and card-based, so stakeholders could compare first impressions on the same content."),
      L("Choosing a direction", "The directions were reviewed with the team; the selected split layout is shown in the Analance login page project."),
    ],
    loginpage: [
      D("The brief", "After the team chose a direction from the login explorations, the work moved on to the full sign-in, sign-up and first screens inside the portal."),
      F("Carry the style inside", "The split layout set rules for colour, type and spacing that continue into the portal screens."),
      L("Handoff", "Adobe XD screens with states for errors, password reset and sign-up were delivered to developers."),
    ],
    nanoprecise: [
      D("The problem", "Visitors to the old landing page met technical detail before they understood what predictive maintenance does for them."),
      F("Value first, technology second", "I reordered the page so it answers the visitor's questions in order: what problem it solves, what results it gives, how it works, and how to get started."),
      L("Handoff", "The Figma page was delivered section by section with desktop and mobile layouts."),
    ],
    wireframes: [
      D("Why wireframes first", "On these enterprise projects, behaviour mattered more than style. Wireframes let business and technical teams agree how each screen works before visual design."),
      F("Annotate every decision", "Each wireframe carries notes on behaviour, data and rules, so the reasoning survives handoff."),
      L("From wireframe to build", "Agreed wireframes became the base for visual design and the reference for developers and testers."),
    ],
    research: [
      F("Log and prioritise problems", "Problems found in discovery go into a shared log with who has them, how often and the impact. The log is ranked before any solution is discussed."),
      G("Templates", "The guide includes templates for interview notes, the problem log and a prioritisation grid, so teams can repeat the process."),
      L("Using it on a project", "The guide was shared with product teams as a reference for starting discovery on new work."),
    ],
    shopapp: [
      D("Who uses it and why", "Shoppers on Android want to browse, choose and pay with as few steps as possible."),
      F("The purchase flow", "I mapped the complete path before designing screens.", { steps: ["Welcome", "Browse and search", "Product detail", "Cart", "Checkout", "Order confirmed"] }),
      L("Handoff", "Axure prototypes and final screens were delivered for development."),
    ],
    android: [
      D("The brief", "A set of system-style screens: settings, notifications, profile and a dashboard."),
      F("Follow the platform", "I used Material Design patterns so the screens feel native and need no explanation."),
      L("Handoff", "Screens were delivered with Material components named so developers could map them directly."),
    ],
    temple: [
      D("Who uses it and why", "Devotees visit the temple website for timings, events, the location and a sense of the place, often on a phone."),
      F("One content model, every screen", "The content stays the same on every device; the layout moves from three columns to one. I set the breakpoints before designing pages."),
      L("Handoff", "Desktop, tablet and phone layouts were delivered together."),
    ],
    ecommerce: [
      D("Who uses it and why", "Online fashion shoppers want to browse by look and check out without friction."),
      F("Path to checkout", "I mapped the flow from landing page to category, product, cart and checkout before designing screens."),
      L("Handoff", "Page designs were delivered as Photoshop files with notes on states and responsive behaviour."),
    ],
    loanapp: [
      D("Who uses it and why", "People comparing loans want the best current rate and a fair comparison of lenders."),
      F("Lead with the answer", "The home screen shows the best rate first, then features, then a full table of lenders for people who want detail."),
      L("Handoff", "Adobe XD screens were delivered with the comparison table's sorting rules."),
    ],
    tabletennis: [
      D("Who uses it and why", "Fans visit for excitement and for facts: players, rankings and events."),
      F("Excitement first, data second", "A high-energy hero sets the tone, then a searchable player table answers practical questions."),
      L("Handoff", "The landing page was delivered with desktop and mobile layouts."),
    ],
    lte: [
      D("Who uses it and why", "People choosing home internet over LTE need to pick a device and a plan without confusion."),
      F("One list, one decision", "Devices are listed in rows with plans side by side, so the comparison happens on one screen."),
      L("Handoff", "The product page was delivered with responsive rules for the comparison rows."),
    ],
    architecture: vizProcess("building"),
    interiors: vizProcess("space"),
    models3d: [
      D("The brief", "Self-directed studies to practise modelling, texturing and lighting on characters, products and places."),
      F("Plan each study", "Each study started with references and a goal: a material to master, a lighting setup or a modelling technique."),
      L("Review and render", "Final images were rendered in V-Ray and finished in Photoshop."),
    ],
  };

  for (const [id, parts] of Object.entries(ADD)) {
    const c = typeof CASES !== "undefined" && CASES[id];
    if (!c) continue;
    const have = new Set(c.sections.map((s) => s.stage));
    for (const s of parts) if (!have.has(s.stage)) c.sections.push(s);
  }
})();
