// Every case study on the site lives in this file.
// Section fields (all optional except h and stage): stage = Discover, Define, Design or Deliver, h = heading, p = paragraph(s), list = bullet points,
// cols = [title, text] cards, steps = ordered steps, table = rows (first row is the header), img = [file name in img/, caption]
const CASES = {
  nest: {
    name: "Nest",
    title: "Nest: an AI workspace for every employee service",
    lead: "One digital workplace for HR, IT, transport, learning, finance and manager approvals, with an assistant called Suhavi that turns a sentence into a finished request.",
    facts: [
      ["Client", "Samsung R&D Institute Bangalore, through Human Factors Research & Design"],
      ["Role", "Lead designer, research to design QA"],
      ["Users", "Employees, managers and leadership"],
      ["Tools", "Figma, FigJam, Miro, Jira, Notion"],
    ],
    hero: ["nest", "Nest home with the Suhavi assistant and its agents"],
    nums: [
      ["80%", "increase in self-service adoption"],
      ["55%", "fewer manual requests"],
      ["45%", "faster approvals"],
      ["38%", "fewer support tickets"],
      ["90%", "employee satisfaction score"],
      ["72%", "AI assistant adoption"],
    ],
    sections: [
      {
        stage: "Discover",
        h: "The problem",
        p: "Large organisations run employee services on many disconnected systems. People lose time switching portals, managers spend effort reviewing requests, and leaders have no single view of the workforce.",
        cols: [
          [
            "Employees",
            "Too many portals, long repetitive forms, slow approvals and no view of request status.",
          ],
          ["Managers", "Approval delays, no team visibility, manual reporting and hard-to-track workload."],
          ["Leadership", "No workforce analytics, late insights and several reporting tools."],
        ],
        img: [["nest-fig-hero", "The platform at a glance: services, assistant, employee and manager dashboards, key workflows and impact"]],
      },
      {
        stage: "Define",
        h: "Goals and targets",
        p: "Each measure had a baseline from the old portals and a target for the new platform.",
        table: [
          ["Measure", "Before", "Target"],
          ["Time to raise a request", "8 minutes", "Under 2 minutes"],
          ["Employee satisfaction", "62%", "90%"],
          ["Portal usage", "35%", "80%"],
          ["AI adoption", "10%", "70%"],
          ["Approval delay", "3 days", "Same day"],
          ["Support tickets", "High", "40% lower"],
        ],
        img: [["nest-fig-goal", "Business goals: one experience across seven service areas, what to reduce and what to increase"]],
      },
      {
        stage: "Discover",
        h: "Research",
        p: "I combined qualitative and quantitative methods: 25 user interviews, shadow sessions, contextual inquiry and journey mapping, then a survey, portal analytics, heatmaps and support tickets. Stakeholder interviews covered HR, IT, admin, security, employees and leadership.",
        cols: [
          [
            "Employees",
            "Don't know where to raise requests, forget their status, dislike long forms, and want a personal dashboard and conversational AI.",
          ],
          ["Managers", "Spend too long approving requests and need quick summaries."],
          ["Leadership", "Need real-time insights, workforce trends and compliance reports."],
        ],
        img: [
          ["nest-fig-finding", "Key research findings for employees, managers and leadership"],
          ["nest-fig-empathy", "Empathy map: what users think, feel, say and do"],
        ],
      },
      {
        stage: "Discover",
        h: "Who it is for",
        cols: [
          [
            "Priya, software engineer, 27",
            "Wants quick leave requests, cabs and meeting checks. Held back by multiple apps, long forms and slow approvals.",
          ],
          [
            "Rahul, engineering manager, 35",
            "Monitors the team, approvals and availability. Held back by manual follow-up and no dashboard.",
          ],
          [
            "Meera, HR manager, 38",
            "Looks after engagement, compliance and reports. Held back by scattered data and manual reporting.",
          ],
        ],
        img: [["nest-fig-persona", "The three personas, with goals and pain points"]],
      },
      {
        stage: "Define",
        h: "Journey: before and after",
        p: "Today a request takes seven steps across separate portals, with repeated details and no view of status. In the future journey the employee opens the AI workspace, types the request, checks the form the AI fills in, submits and tracks it: six steps, one login.",
        img: [["nest-fig-journey", "Current and future journey, with pain points and benefits"]],
      },
      {
        stage: "Define",
        h: "Structure",
        p: "Ten areas sit one level below the dashboard, so any service is a single step away. The assistant can reach all of them.",
        img: [["nest-ia", "Information architecture"]],
      },
      {
        stage: "Define",
        h: "How a request works",
        p: "The employee asks in plain words. The AI understands the intent, fills in the form and hands it back for review. Nothing is submitted until the person confirms it.",
        img: [
          ["nest-flow", "Cab booking, from typed request to confirmation"],
          ["nest-workflows", "The ten workflows designed for the platform"],
        ],
      },
      {
        stage: "Design",
        h: "Wireframes first",
        p: "Each workflow was wireframed with every role included, from the employee to the approver and the reporting team, before any visual design.",
        img: [["nest-wireframe", "Transport request wireframes"]],
      },
      {
        stage: "Design",
        h: "Workspaces and dashboards",
        p: "Usability feedback showed that people needed quick access to actions, not one dashboard packed with information. Tasks, pending approvals and frequent actions moved to the top, and secondary analytics moved to their own sections.",
        img: [
          ["nest-home", "My Workspace: tasks, to-dos, approvals and team availability"],
          ["nest-tasks", "Task overview with deadlines, defects and leave summary"],
          ["nest-manager", "Manager Hub with an AI weekly summary (sample data)"],
        ],
      },
      {
        stage: "Design",
        h: "AI agents",
        p: "Every agent follows the same pattern: ask naturally, review the prefilled details, confirm, then track. Learning one means knowing them all.",
        img: [
          ["nest-cab", "Adhoc cab agent"],
          ["agent", "Airport cab agent, with flight details captured"],
          ["nest-night", "Late night cab agent, with policy and safety checks"],
          ["nest-shuttle", "Bus pass and shuttle agent, with live seat availability"],
          ["nest-room", "Meeting room agent"],
          ["nest-lunch", "Team lunch transport"],
          ["nest-gym", "Gym registration and deregistration"],
          ["nest-vm", "Virtual machine request and provisioning"],
          ["nest-discover", "Discover: search people, projects and documents"],
        ],
      },
      {
        stage: "Design",
        h: "Service workflows",
        p: "Longer processes that involve several teams keep a structured form, with role-based steps and a visible status.",
        table: [
          ["Workflow", "What I designed", "Reported result"],
          [
            "Transport request",
            "One form for late night, adhoc, airport and team travel",
            "40% less submission time",
          ],
          [
            "Bus pass",
            "Register, change route or leave, with seat availability",
            "35% faster completion, 50% fewer queries",
          ],
          [
            "Asset allocation",
            "Handover steps across HR, IT, asset team and repair centre",
            "40% less allocation time",
          ],
          [
            "Daycare reimbursement",
            "Claims with manager, HR and finance approval",
            "35% less processing time, 50% fewer HR queries",
          ],
          ["Skill management", "Skills and proficiency with manager review", "40% less manual tracking"],
          [
            "HR letters",
            "Request, approval and download for official letters",
            "70% fewer manual follow-ups",
          ],
          ["Leave", "Apply, cancel and approve across all leave types", "Live balances and smart validation"],
          ["Comp off", "Pre-approval for self or a team member", "Full audit trail and reports"],
        ],
        img: [
          ["nest-asset", "Asset allocation portal"],
          ["nest-daycare", "Daycare reimbursement on web and mobile"],
          ["nest-buspass", "Bus pass workflow"],
          ["nest-schedule", "Schedule a meeting"],
          ["nest-passwords", "Password manager"],
        ],
      },
      {
        stage: "Design",
        h: "Design system",
        p: "A shared set of colour, type, spacing, components, states and voice rules keeps every screen consistent. It is built to WCAG 2.1 AA, with keyboard and screen reader support.",
        img: [["system", "Design guidelines"]],
      },
      {
        stage: "Deliver",
        h: "Testing",
        p: [
          "Employees, managers, HR, finance and transport staff tested leave, cab, gym, letter and bus pass tasks.",
          'Every wireframe, agent and dashboard from the design file is in <a href="#nestai">Nest, screen by screen</a>.',
        ],
        nums: [
          ["96%", "task success rate"],
          ["91", "SUS score"],
          ["2 min", "average completion time"],
        ],
      },
    ],
  },
  nestai: {
    "name": "Nest, screen by screen",
    "title": "Nest, screen by screen: wireframes, AI agents and dashboards",
    "lead": "The design file behind Nest, in the order it was made: structure and flows, wireframes for every workflow and agent, then the final screens for each role's workspace, the Suhavi agents and the everyday tools.",
    "facts": [
      [
        "Client",
        "Samsung R&D Institute Bangalore, through Human Factors Research & Design"
      ],
      [
        "Role",
        "Lead UX designer, strategy to design QA"
      ],
      [
        "Scope",
        "Service workflows, AI agents, workspaces, dashboards and a design system"
      ],
      [
        "Tools",
        "Figma, FigJam, Miro, Jira, Notion"
      ]
    ],
    "cover": "img/ag-ai-vm.jpg",
    "hero": [
      "ag-overview",
      "Nest at a glance: services, the Suhavi assistant, employee and manager dashboards, key workflows and impact",
      1600,
      980
    ],
    "nums": [
      [
        "10",
        "service workflows, wireframed and designed"
      ],
      [
        "9",
        "Suhavi agents with their own design boards"
      ],
      [
        "6",
        "roles with their own workspace or console"
      ]
    ],
    "sections": [
      {
        "stage": "Discover",
        "h": "Research inputs",
        "p": [
          "The research is covered in the <a href=\"#nest\">Nest case study</a>. In short: 25 user interviews, shadow sessions and journey mapping, combined with a survey, portal analytics, heatmaps and support tickets.",
          "Employees could not find where to raise requests and disliked long forms. Managers spent too long on approvals. Leaders wanted real-time insight."
        ],
        "img": [
          [
            "ag-methods",
            "Qualitative and quantitative research methods",
            1600,
            515
          ],
          [
            "ag-findings",
            "Key findings for employees, managers and leadership",
            1600,
            516
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "Structure",
        "p": "Ten areas sit one level below the dashboard, from the AI assistant and tasks to HR, IT, transport, approvals and analytics.",
        "img": [
          [
            "ag-ia",
            "Information architecture",
            1600,
            719
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "One flow for every request",
        "p": "Every agent follows the same nine steps: open the dashboard, open the assistant, type the request, let the AI understand it and fill the form, review, submit, wait for approval and get a confirmation.",
        "img": [
          [
            "ag-userflow",
            "The request flow shared by every agent",
            1600,
            459
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "Ten workflows, role by role",
        "p": "Before any wireframe, each service was mapped from the person who starts it to everyone who approves it and what the employee receives at the end.",
        "img": [
          [
            "ag-workflows",
            "Employee workflows for leave, comp off, HR letters, bus pass, gym, daycare, cab booking, visa, corporate invitations and skills",
            1600,
            1028
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Wireframes: service workflows",
        "p": "Each workflow got its own wireframe board with the objective, my role, the key screens and the approval path across roles.",
        "img": [
          [
            "ag-wf-transport",
            "Transport request",
            1600,
            1064
          ],
          [
            "ag-wf-leave",
            "Leave management: apply and cancel",
            1600,
            1077
          ],
          [
            "ag-wf-compoff",
            "Comp off pre-approval",
            1600,
            1077
          ],
          [
            "ag-wf-daycare",
            "Daycare reimbursement",
            1600,
            1069
          ],
          [
            "ag-wf-gym",
            "Gym registration and deregistration",
            1600,
            1075
          ],
          [
            "ag-wf-hrletter",
            "HR letter request",
            1600,
            1076
          ],
          [
            "ag-wf-skill",
            "Skill management",
            1600,
            1076
          ],
          [
            "ag-wf-visa",
            "Invitation and visa processing",
            1600,
            1073
          ],
          [
            "ag-wf-asset",
            "Asset allocation portal",
            1600,
            1076
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Wireframes: AI agents",
        "p": "The agent wireframes fixed the conversation pattern early: ask in plain words, review what the assistant captured, confirm, then track the request.",
        "img": [
          [
            "ag-wf-adhoc",
            "Adhoc cab agent: chat, confirmation and request tracking",
            1600,
            1049
          ],
          [
            "ag-wf-airport",
            "Airport cab agent",
            1600,
            1048
          ],
          [
            "ag-wf-gymagent",
            "Gym registration and deregistration agent",
            1600,
            1056
          ],
          [
            "ag-wf-vm",
            "Virtual machine request agent",
            1600,
            1036
          ],
          [
            "ag-wf-discover",
            "Discover: search people, projects and documents",
            1600,
            1055
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Wireframes: workspaces",
        "p": "The workspaces were wireframed for each role, from the employee's home to the manager and leader views.",
        "img": [
          [
            "ag-wf-workspace",
            "My Workspace with the assistant at the centre",
            1600,
            1275
          ],
          [
            "ag-wf-workspace2",
            "My Workspace, second layout",
            1600,
            1494
          ],
          [
            "ag-wf-tasks",
            "Task overview",
            1600,
            1280
          ],
          [
            "ag-wf-manager",
            "Manager Hub",
            1600,
            1322
          ],
          [
            "ag-wf-leader",
            "Leader dashboard",
            1600,
            1261
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Final design: service workflows",
        "p": "The high-fidelity boards show each workflow's screens next to its goals, my role, key features and reported impact.",
        "img": [
          [
            "ag-hf-transport",
            "Transport request",
            1600,
            1084
          ],
          [
            "ag-hf-leave",
            "Leave management system",
            1600,
            1074
          ],
          [
            "ag-hf-compoff",
            "Comp off pre-approval",
            1600,
            1080
          ],
          [
            "ag-hf-daycare",
            "Daycare reimbursement",
            1600,
            1085
          ],
          [
            "ag-hf-gym",
            "Gym registration",
            1600,
            1068
          ],
          [
            "ag-hf-hrletter",
            "HR letter request",
            1600,
            1042
          ],
          [
            "ag-hf-skill",
            "Skill management",
            1600,
            1043
          ],
          [
            "ag-hf-buspass",
            "Bus pass request workflow",
            1600,
            1064
          ],
          [
            "ag-hf-asset",
            "Asset allocation request portal",
            1600,
            1080
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Final design: Suhavi agents",
        "p": "Each agent board walks through the conversation, the prefilled form, the confirmation and live tracking. Suhavi, the mascot, keeps the tone friendly across all of them.",
        "img": [
          [
            "ag-ai-adhoc",
            "Adhoc cab agent",
            1600,
            1084
          ],
          [
            "ag-ai-airport",
            "Airport cab agent",
            1600,
            1167
          ],
          [
            "ag-ai-latenight",
            "Late night cab agent, with safety and live trip tracking",
            1600,
            1064
          ],
          [
            "ag-ai-buspass",
            "Bus pass and shuttle registration agent",
            1600,
            1092
          ],
          [
            "ag-ai-room",
            "Meeting room request agent",
            1600,
            1083
          ],
          [
            "ag-ai-gym",
            "Gym registration and deregistration agent",
            1600,
            1162
          ],
          [
            "ag-ai-hrletter",
            "HR letter agent",
            1600,
            1060
          ],
          [
            "ag-ai-vm",
            "VM request agent, from request to provisioning and email notice",
            1600,
            1064
          ],
          [
            "ag-ai-discover",
            "Discover anything: people, projects and documents",
            1600,
            1059
          ],
          [
            "ag-ai-discover2",
            "Discover, with search results",
            1600,
            1059
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "More agent conversations",
        "p": "The same pattern covers smaller requests too, so a new agent feels familiar from the first message.",
        "img": [
          [
            "ag-x-outing",
            "Team outing transport",
            1600,
            748
          ],
          [
            "ag-x-health",
            "Health check-up booking",
            1300,
            608
          ],
          [
            "ag-x-outdoor",
            "Outdoor activity area booking",
            1300,
            605
          ],
          [
            "ag-x-leave",
            "Special casual leave",
            1300,
            605
          ],
          [
            "ag-x-datastore",
            "Data store provisioning",
            1600,
            748
          ],
          [
            "ag-x-mobi",
            "Mobile connectivity request",
            1600,
            748
          ],
          [
            "ag-x-routes",
            "Bus routes and pick-up points",
            1600,
            748
          ],
          [
            "ag-x-transfer",
            "File transfer",
            1300,
            608
          ],
          [
            "ag-x-summary",
            "Document summary",
            1600,
            755
          ],
          [
            "ag-x-people",
            "People search result",
            1600,
            747
          ],
          [
            "ag-x-meetings",
            "Meetings list with reschedule",
            1600,
            756
          ],
          [
            "ag-x-history",
            "Chat history",
            1300,
            606
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Workspaces and dashboards",
        "p": "Each role has its own home: My Workspace for employees, the Leader Dashboard, the PMO Hub and an admin console, plus tools for meetings, passwords and policies.",
        "img": [
          [
            "ag-db-workspace",
            "Nest AI-powered workspace dashboard",
            1600,
            1047
          ],
          [
            "ag-db-landing",
            "Landing page",
            1600,
            1078
          ],
          [
            "ag-db-leader",
            "Leader dashboard",
            1600,
            1042
          ],
          [
            "ag-db-leader2",
            "Leader dashboard, project and workforce view",
            1600,
            1047
          ],
          [
            "ag-db-pmo",
            "PMO Hub",
            1600,
            1076
          ],
          [
            "ag-db-admin",
            "Admin dashboard: roles, groups and cards",
            1600,
            2417
          ],
          [
            "ag-db-policy",
            "Policy management system",
            1600,
            1084
          ],
          [
            "ag-db-password",
            "Password manager",
            1600,
            1079
          ],
          [
            "ag-db-meeting",
            "Schedule a meeting",
            1600,
            1067
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Exploring the home page",
        "p": "The home page went through many states: a greeting that changes from morning to end of day, AI suggestion cards, trending news, and to-dos and approvals handled without leaving the page.",
        "img": [
          [
            "ag-l-dynamic",
            "Home page with dynamic sections",
            1600,
            1489
          ],
          [
            "ag-l-morning",
            "Morning progress view",
            1440,
            1340
          ],
          [
            "ag-l-eod",
            "End of day summary",
            1440,
            1340
          ],
          [
            "ag-l-carousel",
            "Carousel card with an AI-powered solution",
            1440,
            1340
          ],
          [
            "ag-l-trending",
            "Trending now",
            1600,
            1489
          ],
          [
            "ag-l-news",
            "News section",
            1440,
            1340
          ],
          [
            "ag-l-assist",
            "The assistant expanded over the home page",
            1600,
            1489
          ],
          [
            "ag-l-todo",
            "A to-do assigned to several people",
            1600,
            1489
          ],
          [
            "ag-l-approve",
            "Approving a request in place",
            1440,
            1340
          ],
          [
            "ag-l-done",
            "Approval confirmed",
            1440,
            1340
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Dashboards for leaders and HR",
        "p": "Leader views were checked with both few and many projects. HR widgets show who is leaving, who is returning from maternity leave and who joins today.",
        "img": [
          [
            "ag-d-limited",
            "Leader dashboard with a few projects",
            1600,
            1138
          ],
          [
            "ag-d-many",
            "Leader dashboard with many projects",
            1600,
            1138
          ],
          [
            "ag-d-maternity",
            "View all: maternity leave updates",
            1600,
            1376
          ],
          [
            "ag-d-hrcards",
            "HR cards with filters",
            1600,
            1376
          ],
          [
            "ag-d-widgets",
            "Dashboard widgets: last working day, maternity leave, new joiners, commits, development progress and compliance",
            1720,
            960
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Everyday tools",
        "p": "The tools people use daily were designed down to their empty, error and success states.",
        "img": [
          [
            "ag-t-rooms",
            "Meeting room booking by floor and time",
            1440,
            1024
          ],
          [
            "ag-t-noroom",
            "No rooms available",
            1440,
            1024
          ],
          [
            "ag-t-recurring",
            "Recurring meeting details",
            1440,
            1024
          ],
          [
            "ag-t-reserve",
            "My reservations",
            1440,
            1024
          ],
          [
            "ag-t-otp",
            "Password manager: OTP check",
            1600,
            1138
          ],
          [
            "ag-t-unlocked",
            "Password manager after a correct OTP",
            1600,
            1138
          ],
          [
            "ag-t-diary",
            "Work diary",
            1280,
            680
          ],
          [
            "ag-t-library",
            "Diary library",
            1440,
            1024
          ],
          [
            "ag-t-docs",
            "Document upload",
            1600,
            981
          ],
          [
            "ag-t-policy",
            "Policy modification",
            1600,
            1089
          ],
          [
            "ag-t-policylib",
            "Policy documents library",
            1600,
            981
          ],
          [
            "ag-t-admin",
            "Admin: group management",
            1600,
            1051
          ],
          [
            "ag-t-adminempty",
            "Admin: no cards yet",
            1600,
            1024
          ],
          [
            "ag-t-workflows",
            "My workflows",
            1440,
            1131
          ],
          [
            "ag-t-leaves",
            "Requested leaves for approval",
            1440,
            838
          ],
          [
            "ag-t-delegate",
            "Delegating workflows",
            1440,
            1251
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Side panels",
        "p": "Quick actions, shared collections, broadcast messages and expiry reminders open as narrow panels, so people keep their place on the page.",
        "img": [
          [
            "ag-p-quick",
            "Quick actions: smart collections",
            320,
            879
          ],
          [
            "ag-p-shared",
            "Quick actions: shared",
            320,
            924
          ],
          [
            "ag-p-broadcast",
            "Create a broadcast message",
            642,
            1252
          ],
          [
            "ag-p-expiry",
            "Expiry reminders",
            642,
            1252
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Design system",
        "p": "The Suhavi guidelines cover colour, type, icons, components, spacing, elevation, states, tone of voice, accessibility to WCAG 2.1 AA, and the brand.",
        "img": [
          [
            "ag-system",
            "Design guidelines",
            1600,
            1090
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "Usability testing",
        "p": "Employees, managers, HR, finance and transport staff tested leave, cab, gym, letter and bus pass tasks.",
        "nums": [
          [
            "96%",
            "task success rate"
          ],
          [
            "91",
            "SUS score"
          ],
          [
            "2 min",
            "average completion time"
          ]
        ],
        "img": [
          [
            "ag-testing",
            "Participants, tasks tested and results",
            1600,
            1002
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "Smart notifications",
        "p": "Notifications come in four kinds: priority reminders, meeting alerts, learning nudges and approval updates.",
        "img": [
          [
            "ag-notify",
            "The four kinds of notification",
            1600,
            854
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "Reported impact",
        "p": "The figures reported for the platform: more self-service, fewer manual requests and support tickets, faster approvals and wide use of the assistant.",
        "img": [
          [
            "ag-impact",
            "Business impact",
            1600,
            977
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "What I did",
        "p": "I covered the whole process: UX strategy, research, requirements and workshops, personas, journeys, structure and flows, wireframes, interaction and high-fidelity design, the design system, prototyping, testing, developer handoff and design QA.",
        "img": [
          [
            "ag-contrib",
            "My contributions",
            1600,
            1026
          ]
        ]
      }
    ]
  },
  verano: {
    name: "Verano",
    title: "Verano: from a report collection to an executive briefing",
    lead: "A redesign of a monthly business review dashboard, so leaders can see what matters within two minutes of opening it.",
    facts: [
      ["Role", "Product designer"],
      ["Audience", "Executive team"],
      ["Context", "45-minute monthly business review"],
      ["Tools", "Figma"],
    ],
    hero: ["verano", "The redesigned monthly business review"],
    sections: [
      {
        stage: "Discover",
        h: "The challenge",
        p: "The existing dashboard held the right information, but it behaved like a collection of reports. It showed six KPIs, several charts, filters, a detailed region and channel table, operational notes and navigation, all at once. The question was never how to show more data. It was how to help an executive understand what matters.",
        img: [["verano-before", "The original dashboard"]],
      },
      {
        stage: "Discover",
        h: "What was not working",
        p: "Every metric had the same visual treatment, so important signals were buried and nothing led.",
        img: [["verano-problem", "Diagnosis and design response"]],
      },
      {
        stage: "Define",
        h: "Finding the story",
        p: "The data already contained the story. Revenue, subscribers, retention and NPS were healthy. Average order value and on-time delivery needed attention.",
        img: [["verano-story", "What is on track, and the two signals worth investigating"]],
      },
      {
        stage: "Define",
        h: "A reading path",
        p: "I organised the page the way executives scan it: status, change, focus, then evidence.",
        img: [["verano-ia", "Four layers, each answering one question"]],
      },
      {
        stage: "Design",
        h: "KPI hierarchy",
        p: "Net revenue leads. Three supporting KPIs explain it, and two watch items are set apart for discussion.",
        img: [["verano-kpi", "Primary, supporting and watch KPIs"]],
      },
      {
        stage: "Design",
        h: "Explaining the change",
        p: "A percentage alone lacks context. The new card says how long delivery has been falling and why.",
        img: [["verano-change", "A metric before and after context"]],
      },
      {
        stage: "Design",
        h: "Clearer charts",
        p: "Stacked bars hid how each channel moved, so they became lines with direct labels. Regions are ranked in one neutral colour with a single highlight.",
        img: [
          ["verano-trend", "Revenue trend by channel"],
          ["verano-region", "Revenue by region"],
        ],
      },
      {
        stage: "Design",
        h: "A table a CFO can read",
        p: "Database field names became business terms. Numbers are right-aligned, formats are consistent, and totals stand apart.",
        img: [["verano-table", "Raw export and redesigned table"]],
      },
      {
        stage: "Design",
        h: "Quieter controls",
        p: "Filters now show the current selection clearly, and secondary actions sit out of the way.",
        img: [["verano-filters", "Filters before and after"]],
      },
      {
        stage: "Design",
        h: "Visual system and accessibility",
        p: "Neutral surfaces, one primary colour, and green, red and amber used only for meaning. Movement is shown with arrows and signs as well as colour, and contrast targets WCAG AA.",
        img: [["verano-system", "Visual design system"]],
      },
      { stage: "Deliver", h: "Before and after", img: [["verano-compare", "The full comparison"]] },
      {
        stage: "Design",
        h: "Dark theme explorations",
        p: "I also explored a dark interface with deeper pages for finance and subscribers.",
        img: [
          ["verano-dark", "Dashboard"],
          ["verano-finance", "Financials"],
          ["verano-subs", "Subscribers"],
        ],
      },
    ],
  },
  ahara: {
    name: "Ahara",
    title: "Ahara: healthy eating that doesn't feel like homework",
    lead: "Ahara means food in Sanskrit. It is a light, Indian-first nutrition app with a friendly AI companion, Chiku Joshi. I designed and built it end to end.",
    facts: [
      ["Role", "Founder, designer and builder"],
      ["Platform", "iOS, Android and web"],
      ["Built with", "React Native (Expo), Supabase, Claude"],
      ["Year", "2026"],
    ],
    live: ["https://manojkandan20-ahara.expo.app", "Open Ahara"],
    hero: ["ahara", "Home, Chiku chat and snack suggestions"],
    sections: [
      {
        stage: "Discover",
        h: "The challenge",
        p: [
          "Most nutrition apps are built around Western food databases and long manual logging. For someone who eats home-cooked Indian food, logging dal, roti and sabzi every day is slow, portions like a katori don't exist, and red calorie warnings feel like judgement. People give up after a few days.",
          "Ahara logs meals in one tap, measures food the way Indian homes do, and matches snacks to each person's diet.",
        ],
      },
      {
        stage: "Discover",
        h: "Themes that shaped the design",
        cols: [
          [
            "Logging feels like homework",
            "People eat the same few meals but have to search for them again every day.",
          ],
          [
            "Indian food isn't understood",
            "Home dishes and portions are missing or confusing in most databases.",
          ],
          [
            "Diet rules matter",
            "Jain, vegetarian, vegan and eggetarian users get suggestions they can't eat.",
          ],
          [
            "Stress drives snacking",
            "Boredom and work stress lead to unplanned snacks, and warnings add guilt.",
          ],
        ],
      },
      {
        stage: "Discover",
        h: "Who it is for",
        cols: [
          [
            "Priya Sharma, 27, Bengaluru",
            "A vegetarian software engineer who wants balance without counting every gram, more water and less work stress.",
          ],
          [
            "Neha Jain, 34, Indore",
            "A teacher and mother on a Jain diet who needs suggestions without root vegetables, quick yoga and family to-dos in one place.",
          ],
        ],
      },
      {
        stage: "Discover",
        h: "A day in Priya's life",
        p: "Mapping one ordinary day showed where a small, well-timed prompt could help.",
        img: [["ahara-journey", "Journey map with pain points and opportunities"]],
      },
      {
        stage: "Define",
        h: "Problem and principles",
        p: "Busy Indians who want to eat better need a way to track food and habits that understands Indian meals and feels light.",
        cols: [
          ["Light, not homework", "Fewest taps possible."],
          ["Indian-first", "Our food, our portions."],
          ["Kind, never judgy", "Encourage, don't scold."],
          ["Personal", "Fits each diet and day."],
        ],
      },
      {
        stage: "Define",
        h: "Five tabs, everything close",
        p: "Chiku sits in the centre of the tab bar, so help is always one tap away.",
        img: [["ahara-ia", "Information architecture"]],
      },
      {
        stage: "Define",
        h: "Three ways to stay on track",
        p: "Repeat a meal in one tap, log by chatting, or accept a snack nudge matched to your diet.",
        img: [["ahara-flow", "Core user flows"]],
      },
      {
        stage: "Design",
        h: "Structure first, colour later",
        p: "Low-fidelity screens tested layout and priority. The large Same as yesterday button and the katori picker were the key bets.",
        img: [["ahara-wireframe", "Home, log, portion, chat and activity"]],
      },
      {
        stage: "Design",
        h: "Warm like a home kitchen",
        p: "Colours come from turmeric, curry leaf, masala and cream. Type is Poppins. Chiku is round and cheerful, and appears in tips, chat, notifications and the app icon.",
        img: [["ahara-system", "Design system and mascot"]],
      },
    ],
  },
  yatra: {
    name: "Yatra Explorer",
    title: "Yatra Explorer: temples, treks, food and stays, wherever you are",
    lead: "One calm place to find what's worth visiting nearby, plan the road between, and stay safe on the way. It is live on web and Android, covering 244 countries and 34,000+ cities.",
    facts: [
      ["Role", "Founder, designer and builder"],
      ["Platform", "Progressive web app and Android"],
      ["Languages", "English, Hindi, Kannada, Tamil, Telugu"],
      ["Model", "Free, with a Premium plan"],
    ],
    live: ["https://yatra-explorer.vercel.app", "Open Yatra Explorer"],
    hero: ["yatra-explore", "Explore opens on what is good nearby right now"],
    sections: [
      {
        stage: "Discover",
        h: "One app for the whole trip",
        p: [
          "Planning a day out in India usually means a maps app, a weather app, a blog for the best season, a forum for temple dress codes and a search for the nearest petrol bunk. Each answers one question, and none of them know where you are standing.",
          "Yatra Explorer brings those questions into one location-aware app.",
        ],
      },
      {
        stage: "Define",
        h: "The question",
        p: "How might we help someone decide where to go next, when to go and what they'll need on the way, without switching apps or languages?",
        cols: [
          [
            "The pilgrim family",
            "Visits temples with elders. Needs timings, dress codes, wheelchair access and their own language.",
          ],
          [
            "The weekend trekker",
            "Wants treks within a few hours, the right season, tomorrow's weather and a packing list.",
          ],
          ["The road tripper", "Drives city to city. Needs fuel, food, toilets and a realistic fuel cost."],
        ],
      },
      {
        stage: "Define",
        h: "Design goals",
        cols: [
          ["Start from here and now", "Location, time of day and weather shape the first screen."],
          ["Answer in one tap", "Large shortcuts for the eight things travellers look for most."],
          ["Speak their language", "Every label switches instantly."],
          ["Safety never paywalled", "SOS stays free and visible on the home screen."],
        ],
      },
      {
        stage: "Define",
        h: "Structure",
        p: "Features are grouped by before, during and after the trip. Five tabs hold them, with the assistant, language, account and SOS always available.",
        img: [["yatra-ia", "Information architecture"]],
      },
      {
        stage: "Design",
        h: "Explore",
        p: "The same results work as a list, a map or a compass. Filters carry across all three.",
        img: [["yatra-views", "List, map and compass views"]],
      },
      {
        stage: "Design",
        h: "Place detail",
        p: "A bottom sheet keeps the list behind it, so people can compare places without losing their spot. The month strip answers when to go at a glance.",
        img: [["yatra-detail", "Decide, then act, in one sheet"]],
      },
      {
        stage: "Design",
        h: "Ask Joshi",
        p: "Joshi, the bird mascot and AI guide, opens with the place already in the question and offers starter prompts.",
        img: [["yatra-joshi", "The AI guide"]],
      },
      {
        stage: "Design",
        h: "Route planner",
        p: "Road trippers also need to know where to eat, refuel and stop, and what the drive will cost.",
        img: [
          ["yatra-route", "Distance, time and fuel estimate for Bengaluru to Mysuru"],
          ["yatra-stops", "Choosing stops and seeing them by stretch of road"],
        ],
      },
      {
        stage: "Design",
        h: "Before and after the trip",
        p: "Seasons helps pick the month. My trip turns saved places into a plan with a packing list, and Stories turns photos into a shareable post.",
        img: [
          ["yatra-seasons", "Seasons"],
          ["yatra-trip", "Stories and packing lists"],
        ],
      },
      {
        stage: "Design",
        h: "Trust and access",
        p: "The all-India emergency number comes first, largest and in red. The plans screen says exactly what is free and what is paid.",
        img: [
          ["yatra-sos", "Emergency help"],
          ["yatra-language", "Kannada interface and plans"],
        ],
      },
      {
        stage: "Design",
        h: "Design system",
        p: "Material 3 colour roles in light and dark. Deep teal carries the brand, saffron marks Premium, and red is kept for SOS alone.",
        img: [["yatra-system", "Colour, type and components"]],
      },
      {
        stage: "Deliver",
        h: "What held up, and what comes next",
        cols: [
          ["Sheets over pages", "Detail, Joshi and SOS open over the list, so nobody loses context."],
          ["Three views of one result", "Switching view never resets the work."],
          ["Next: steadier route stops", "Show saved stops when live results fail to load."],
          ["Next: search suggestions", "Show matches under the search bar while typing."],
        ],
      },
    ],
  },
  ibrd: {
    name: "IBRD Capital Dashboard",
    title: "IBRD Capital Dashboard: who has subscribed, and what is still due",
    lead: "A web dashboard for tracking World Bank capital increases by resolution and by country.",
    facts: [
      ["Client", "World Bank Group, through Mindtree"],
      ["Role", "Technical Lead, UI/UX"],
      ["Platform", "Web"],
      ["Type", "Financial data dashboard"],
    ],
    hero: ["ibrd", "Summary across two capital increase resolutions"],
    sections: [
      {
        stage: "Discover",
        h: "What it does",
        p: "Capital increases are agreed by resolution, then subscribed and paid by member countries over several years. The dashboard answers three questions: how much is subscribed, how much is still open, and where each country stands.",
        list: [
          "Switch between active resolutions and the position since inception",
          "Compare general (GCI) and selective (SCI) capital increases",
          "See the top ten subscribers on a map and as ranked bars",
        ],
      },
      {
        stage: "Design",
        h: "Resolution view",
        p: "Key values lead, followed by the milestone timeline, then subscribed and unsubscribed shares and their dollar value. Unallocated shares close the page.",
        img: [["ibrd-resolution", "Resolution 663, general capital increase"]],
      },
      {
        stage: "Design",
        h: "Country view",
        p: "Pick a country and resolution to see shares, US dollar payments and local currency payments side by side. Blue marks shares and orange marks payments.",
        img: [
          ["ibrd-sci", "Selective capital increase for one country"],
          ["ibrd-gci", "General capital increase for the same country"],
        ],
      },
      {
        stage: "Design",
        h: "Design choices",
        cols: [
          [
            "One chart language",
            "The same ring shows done against remaining on every page, so people learn it once.",
          ],
          ["Totals in the centre", "The figure people look for first sits inside the chart."],
          ["Detail on hover", "Exact values appear on demand and keep the page calm."],
        ],
      },
    ],
  },
  ida: {
    name: "IDA Portal Mobile",
    title: "IDA Portal Mobile: allocations in your pocket",
    lead: "A phone version of the portal that tracks International Development Association funding by window, region and country.",
    facts: [
      ["Client", "World Bank Group, through Mindtree"],
      ["Role", "Technical Lead, UI/UX"],
      ["Platform", "Mobile"],
      ["Tools", "Adobe XD"],
    ],
    hero: ["ida", "Country, region and window views"],
    sections: [
      {
        stage: "Discover",
        h: "What it does",
        p: "Each card shows an allocation, how much is committed and how much remains. The same card works for a window, a region or a single country, so the app stays easy to learn.",
        list: [
          "Switch between US dollars and SDR at any time",
          "View actual figures, or actual plus pipeline",
          "Filter by concessional and non-concessional windows",
          "Change the fiscal year from the header",
        ],
      },
      {
        stage: "Design",
        h: "Regions and windows",
        p: "Tabs along the bottom move between summary, windows, region, country and documents. Filters stay at the top, so the context is never lost.",
        img: [["ida-regions", "Regional, memo item and window views"]],
      },
      {
        stage: "Design",
        h: "Summary, profile and documents",
        p: "The summary gives one total for quick checks. Guidelines and allocation documents are stored in the app.",
        img: [["ida-summary", "Summary in SDR and US dollars, profile menu and documents"]],
      },
      {
        stage: "Design",
        h: "Design choices",
        cols: [
          ["Bars, not tables", "One bar per item stays readable on a small screen."],
          [
            "Pipeline as an overlay",
            "An orange line over the bar shows when planned funding goes past the allocation.",
          ],
          ["Two currencies, one layout", "Switching currency changes the numbers and nothing else."],
        ],
      },
    ],
  },
  clock: {
    name: "Global attendance",
    title: "Global attendance: clock in from anywhere, without the worry",
    lead: "A clock-in, clock-out and attendance system for a workforce spread across countries, time zones and work styles.",
    facts: [
      ["Role", "Lead UX designer: research, IA, flows, wireframes, interaction"],
      ["Platform", "Employee, admin and manager"],
      ["Industry", "Workforce management, HR tech"],
      ["Duration", "2 days, concept to final wireframes"],
    ],
    hero: ["clock", "On shift, on break, confirm and clocked out"],
    sections: [
      {
        stage: "Discover",
        h: "The problem",
        p: "Most attendance systems are built for one site. They struggle when people travel between regions, work remotely or fall under different labour and break rules. The organisation in this study works across the USA, Canada, Australia, Europe and Asia.",
        list: [
          "Employees forget to clock in or out, or can't do it correctly",
          "Breaks and lunches are tracked unevenly",
          "Overtime needs manual work and causes payroll disputes",
          "Managers can't see who is working, on break or absent",
          "Admins struggle with multi-location reporting and compliance",
        ],
      },
      {
        stage: "Define",
        h: "Goals",
        p: "These are the targets set for the design.",
        nums: [
          ["60%", "fewer missed clock-ins"],
          ["50%", "faster approvals"],
          ["90%", "user satisfaction"],
          ["99%", "payroll accuracy"],
        ],
      },
      {
        stage: "Discover",
        h: "What worries people",
        p: "Interview questions covered employees, managers and HR admins.",
        cols: [
          [
            "Losing pay over small mistakes",
            "People fear that a forgotten punch or late break means a deduction.",
          ],
          ["Too many choices at the wrong time", "Seeing every action at once causes hesitation."],
          ["Confusing rules", "Break and overtime policies change by location, with no guidance."],
        ],
      },
      {
        stage: "Discover",
        h: "Who it is for",
        cols: [
          [
            "Sarah, retail associate",
            "Wants one clear action at a time, plain language and proof that everything is fine.",
          ],
          [
            "The travelling manager",
            "Needs automatic location detection and a clear home and current location.",
          ],
          [
            "The HR and payroll admin",
            "Needs accurate payroll, rules by region and fewer manual corrections.",
          ],
        ],
      },
      {
        stage: "Define",
        h: "The employee flow",
        steps: [
          "Sign in, with location and time zone detected",
          "Clock in with a location check and selfie",
          "Take a break and return to work",
          "Review hours and confirm clock out",
        ],
      },
      {
        stage: "Design",
        h: "Where AI helps",
        p: "Each feature removes a specific reason for errors.",
        cols: [
          ["Smart reminders", "Learns usual start times and nudges people who haven't clocked in."],
          ["Suggested corrections", "Uses sign-in activity to propose likely times for a missed punch."],
          ["Policy assistant", "Answers questions such as whether time counts as overtime."],
          ["Break suggestions", "Prompts a break after three to four hours of continuous work."],
          ["Travel awareness", "Notices a new location and offers to mark a travel day."],
          ["Compliance copilot", "Warns admins when a rule or approval conflicts with local law."],
        ],
      },
      {
        stage: "Design",
        h: "Design choices",
        p: "The home screen shows one main action that changes with the person's state. Clock out asks for confirmation because it can't be edited afterwards, and shows hours and overtime first.",
      },
    ],
  },
  shop: {
    name: "Smart shopping assistant",
    title: "Smart shopping assistant: help at the moment of choice",
    lead: "An AI assistant inside a retailer's loyalty app that suggests better swaps, useful bundles and progress towards personal goals.",
    facts: [
      ["Role", "UX designer"],
      ["Platform", "Mobile loyalty app"],
      ["Type", "UX case study"],
      ["Tools", "Figma"],
    ],
    hero: ["shop", "Home, swap comparison and customer segments"],
    sections: [
      {
        stage: "Discover",
        h: "The problem",
        p: "The loyalty app attracts sign-ups, then engagement drops after the first purchases. People rebuy familiar items, ignore offers and don't use their points. The retailer has order history and product data, but offers stay static and generic.",
      },
      {
        stage: "Discover",
        h: "Research",
        p: "I used desk research, two conversations with frequent loyalty app users, a sample dataset and a scan of smart carts and loyalty apps.",
        cols: [
          ["Decision overload", "Comparing price, nutrition and alternatives is hard work."],
          ["Generic promotions", "Offers don't match health or savings goals."],
          ["Points are unclear", "People don't know how to get the most value from them."],
          ["Habit wins", "Few people explore new categories without guidance."],
          ["Tell me what makes sense", "Users want guidance, not hundreds of products to browse."],
        ],
      },
      {
        stage: "Discover",
        h: "Who it is for",
        cols: [
          [
            "Aisha, health-conscious shopper",
            "Wants healthier swaps, simple nutrition comparison and gentle reminders.",
          ],
          ["Sindhu, value seeker", "Wants cheaper alternatives, bundle savings and a clear monthly budget."],
        ],
      },
      {
        stage: "Discover",
        h: "Where people get stuck",
        cols: [
          ["While shopping", "Too many options, and no sign of which is the best value."],
          ["At checkout", "No hint of a better bundle or how many points they will earn."],
          ["After shopping", "No insight into spending, and no help to improve next time."],
        ],
      },
      {
        stage: "Design",
        h: "The solution",
        steps: [
          "Choose a main goal: health, savings, treats or sustainability",
          "See smart swaps and bundles on the home screen",
          "Compare two products side by side",
          "Add a bundle that fits the goal",
          "Track progress, points and savings",
          "Control notifications and privacy",
        ],
      },
      {
        stage: "Design",
        h: "How the AI fits in",
        p: "A router agent directs each question to catalogue, cart or chat agents, which search product text and images. A guardrail checks answers before they are shown. Customers stay in control through settings for personal recommendations and data use.",
      },
    ],
  },
  rest: {
    name: "Restaurant dashboard",
    title: "Restaurant dashboard: every order channel in one place",
    lead: "A redesign for restaurant managers who juggle orders from Swiggy, Zomato and other delivery apps.",
    facts: [
      ["Role", "UX and UI designer"],
      ["Platform", "Web"],
      ["Users", "Independent owners and chain managers"],
      ["Type", "UX case study"],
    ],
    hero: ["rest", "All channels, in one order table"],
    sections: [
      {
        stage: "Discover",
        h: "The problem",
        p: "The existing dashboard worked, but usability issues slowed people down. Labels were ambiguous, the interface was cluttered, and nothing could be customised. Finding an order was like looking for a needle in a haystack.",
      },
      {
        stage: "Discover",
        h: "Pain points and responses",
        table: [
          ["Pain point", "Design response"],
          ["Orders arrive from several platforms", "One real-time view of every channel"],
          ["Too much order, customer and financial data", "Charts, filters and summaries"],
          ["Constant notifications", "Alerts owners can tune to what is urgent"],
          ["Feedback spread across platforms", "One place to read and answer reviews"],
        ],
      },
      {
        stage: "Discover",
        h: "Who it is for",
        cols: [
          [
            "Maria, independent owner",
            "Runs one busy restaurant. Wants simple order tracking, clear finances and easy feedback.",
          ],
          [
            "Raj, chain manager",
            "Oversees several locations. Wants reports by outlet, performance comparison and POS integration.",
          ],
        ],
      },
      {
        stage: "Design",
        h: "Usability changes",
        p: "I assessed the old screens against Fitts's Law, the Gestalt laws and Nielsen's heuristics, then changed the table and its controls.",
        cols: [
          ["Search first", "A prominent search bar, with the / key as a shortcut."],
          ["Grouped orders", "New, preparing and ready orders sit together, following the law of proximity."],
          ["Clear actions", "Status became chips, so only real buttons look like buttons."],
          ["Organised filters", "Filters and options sit together in one sub-header."],
        ],
      },
      {
        stage: "Design",
        h: "Columns people choose",
        p: "Managers pick the columns they need and drag them into order.",
        img: [["rest-columns", "Customise columns"]],
      },
      {
        stage: "Design",
        h: "Sales at a glance",
        p: "The dashboard brings together sales, revenue, order trends and recent orders from each channel.",
        img: [["rest-analytics", "Revenue and order analytics"]],
      },
    ],
  },
  voda: {
    name: "Vodafone store locator",
    title: "Broadband store locator: find, check, order, track",
    lead: "A mobile concept for finding a Vodafone broadband store, checking what it stocks and ordering a router.",
    note: "Self-initiated concept, not affiliated with Vodafone.",
    facts: [
      ["Role", "UX and UI designer"],
      ["Platform", "Mobile"],
      ["Type", "Self-initiated concept"],
      ["Tools", "Figma"],
    ],
    hero: ["voda", "Onboarding, map and store details"],
    sections: [
      {
        stage: "Discover",
        h: "The problem",
        p: "Finding a location is one of the top tasks on a phone. When it is difficult, people go to a competitor or call support.",
        list: [
          "Touch targets on maps are too small, and moving the map is slow and imprecise",
          "Locators rarely show how one store differs from another",
          "Details are often out of date",
        ],
      },
      {
        stage: "Discover",
        h: "Pain points and responses",
        table: [
          ["Pain point", "Design response"],
          ["Wrong or old store information", "Regular updates, and a way for users to report errors"],
          ["Limited search and filters", "Search by name, category or amenity, with autocomplete"],
          ["Thin store details", "Stock, hours, contact details and reviews in one place"],
        ],
      },
      {
        stage: "Discover",
        h: "Who it is for",
        cols: [
          [
            "Sarah, marketing manager",
            "Needs quick, reliable directions between meetings and up-to-date store details.",
          ],
          ["Emily, graphic designer", "New to the city. Wants to explore nearby stores and trusts reviews."],
        ],
      },
      {
        stage: "Define",
        h: "The flow",
        steps: [
          "Open the map with nearby stores marked",
          "Pick a store and see distance and walking time",
          "Check details, products and opening hours",
          "Choose pickup or a delivery slot",
          "Select a plan and pay",
          "Track the order on a map",
        ],
      },
      {
        stage: "Design",
        h: "Choosing a store and plan",
        img: [["voda-store", "Store list, product details, delivery date and plans"]],
      },
      {
        stage: "Design",
        h: "Ordering and tracking",
        p: "Customers can call or message the store and the delivery partner from the tracking screen, or get directions by public transport.",
        img: [["voda-order", "Services, order tracking, directions and payment"]],
      },
    ],
  },
  robin: {
    name: "Robinhood finance app",
    title: "Investing app: a calmer start for first-time investors",
    lead: "A concept that makes onboarding shorter, guidance clearer and a portfolio easier to follow.",
    note: "Self-initiated concept, not affiliated with Robinhood.",
    facts: [
      ["Role", "UX and UI designer"],
      ["Platform", "Mobile"],
      ["Type", "Self-initiated concept"],
      ["Tools", "Figma"],
    ],
    hero: ["robin", "Welcome, home, coin detail and portfolio"],
    sections: [
      {
        stage: "Discover",
        h: "The problem",
        p: "New investors face complex options, little personal guidance and unclear risk. They want direction based on their goals, and a simple way to follow their money.",
      },
      {
        stage: "Discover",
        h: "Pain points and responses",
        table: [
          ["Pain point", "Design response"],
          ["Long, document-heavy onboarding", "Fewer steps, clear instructions and less paperwork"],
          ["Not knowing how to use features", "Tutorials, tooltips and help within reach"],
          ["Cluttered interface", "A clean layout, refined through usability feedback"],
        ],
      },
      {
        stage: "Discover",
        h: "Who it is for",
        cols: [
          [
            "Irene, marketing manager",
            "Values a clear, intuitive interface that makes investing feel manageable.",
          ],
          [
            "Sam, software developer",
            "Wants long-term growth, transparent fees and data-led recommendations on his phone.",
          ],
        ],
      },
      {
        stage: "Define",
        h: "Structure",
        p: "Five tabs cover home, portfolio, rewards, market and profile. Deposits and withdrawals sit inside the portfolio, where people look for their money.",
      },
      {
        stage: "Design",
        h: "Trading and rewards",
        p: "Amounts are entered on a large keypad with percentage shortcuts. Transactions show a plain status.",
        img: [["robin-actions", "Exchange, transactions, deposit and rewards"]],
      },
      {
        stage: "Design",
        h: "Market and security",
        p: "Two-step verification explains why a phone number is needed before asking for it. Regulation such as KYC, AML and GDPR was considered as a constraint from the start.",
        img: [["robin-secure", "Market list and account security"]],
      },
    ],
  },
  vlog: {
    name: "Vlogger trip planner",
    title: "Vlogger trip planner: plan the trip and the content together",
    lead: "An app for solo travel creators who have to manage a tight budget, a route and a publishing schedule at the same time.",
    facts: [
      ["Role", "UX and UI designer"],
      ["Platform", "Mobile"],
      ["Type", "UX case study"],
      ["Tools", "Figma"],
    ],
    hero: ["vlog", "Trip planner home"],
    sections: [
      {
        stage: "Discover",
        h: "The problem",
        p: "Arya is a solo traveller and vlogger who struggles to balance budget trip planning with the creative demands of her channel.",
      },
      {
        stage: "Discover",
        h: "What creators struggle with",
        p: "Pain points recorded in the study, by share of respondents.",
        nums: [
          ["70%", "growing an audience"],
          ["55%", "earning from content"],
          ["40%", "unclear platform algorithms"],
          ["25%", "limited editing tools"],
        ],
        cols: [
          ["Time", "Filming, editing, promotion and community compete for the same hours."],
          ["Consistency", "Travel makes a regular schedule hard, and gaps cost subscribers."],
          ["Equipment", "Good sound and lighting are expensive for a new creator."],
        ],
      },
      {
        stage: "Discover",
        h: "Who it is for",
        cols: [
          [
            "Arya, 25, Mumbai",
            "A freelance content creator who wants 100,000 subscribers in a year, brand collaborations and tools that save editing time.",
          ],
        ],
      },
      {
        stage: "Define",
        h: "Features",
        cols: [
          ["Flights and stays", "Budget-friendly options for each destination."],
          ["Budget tracker", "Trip cost and duration in one summary."],
          ["Vlog scheduler", "Content planned alongside the itinerary."],
          ["Storyboards and editing", "Templates and a mobile toolkit."],
          ["Local guides", "Connections with local creators."],
        ],
      },
      {
        stage: "Define",
        h: "The content flow",
        steps: [
          "Plan ideas and destination",
          "Create and edit",
          "Upload",
          "Promote and engage",
          "Review performance",
          "Earn and grow",
        ],
      },
      {
        stage: "Design",
        h: "Wireframes",
        p: "The planner combines destinations, budget, map, content ideas and reviews on a single scrolling page.",
        img: [["vlog-wireframe", "Trip summary, travel diaries and content ideas"]],
      },
      { stage: "Design", h: "Onboarding and sign in", img: [["vlog-onboarding", "Welcome, sign in and verification"]] },
    ],
  },
};
const ORDER = [
  "nest",
  "nestai",
  "verano",
  "ahara",
  "yatra",
  "ibrd",
  "ida",
  "clock",
  "shop",
  "rest",
  "voda",
  "robin",
  "vlog",
];
