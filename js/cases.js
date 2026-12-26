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
    live: ["https://nest-suhavi.vercel.app", "Try Nest live"],
    app: ["https://nest-suhavi.vercel.app/download/nest.apk", "Get the Android app"],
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
          'I later rebuilt the design as <a href="https://nest-suhavi.vercel.app">a working demo you can try</a>, on the web and Android. It is my own version with made-up people and data, separate from the system used at Samsung.',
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
    "cover": "img/ag-ai-vm.webp",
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
        "stage": "Discover",
        "h": "The portal before Nest",
        "p": "Screens from the old portal that Nest replaced: dense forms, many tabs and long instructions.",
        "sets": [
          [
            "Screens from the old portal",
            [
              [
                "wf-118",
                "Old portal",
                1440,
                810
              ],
              [
                "wf-119",
                "Old portal",
                1440,
                810
              ],
              [
                "wf-120",
                "Old portal",
                1440,
                810
              ],
              [
                "wf-121",
                "Old portal",
                1440,
                810
              ],
              [
                "wf-122",
                "Old portal",
                1440,
                810
              ]
            ]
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
        "stage": "Design",
        "h": "Cards and admin screens (6 groups)",
        "p": "The cards and admin pages around the workflows: the admin dashboard in each state, asset details for an employee and a team, skill management, the PLM project cards, document and PMO uploads, and smaller dashboard pieces.",
        "sets": [
          [
            "Admin dashboard",
            [
              [
                "oc-003",
                "Admin dashboard, state 2",
                1440,
                752
              ],
              [
                "oc-004",
                "Admin dashboard, state 2, alternative",
                1440,
                698
              ],
              [
                "oc-005",
                "Admin dashboard, state 3",
                1440,
                752
              ],
              [
                "oc-006",
                "Admin dashboard, state 5",
                1440,
                709
              ],
              [
                "oc-007",
                "Admin dashboard, state 6",
                1440,
                709
              ],
              [
                "oc-008",
                "Admin dashboard, state 11",
                1440,
                761
              ],
              [
                "oc-009",
                "Admin dashboard, state 12",
                1440,
                709
              ],
              [
                "oc-010",
                "Admin dashboard, state 15",
                1440,
                1148
              ],
              [
                "oc-011",
                "Admin dashboard, state 16",
                1440,
                852
              ],
              [
                "oc-012",
                "Admin dashboard, state 17",
                1440,
                852
              ],
              [
                "oc-013",
                "Admin dashboard, state 18",
                1440,
                1100
              ],
              [
                "oc-014",
                "Admin dashboard, state 20",
                1440,
                1741
              ],
              [
                "oc-015",
                "Admin dashboard, state 22",
                1440,
                1115
              ]
            ]
          ],
          [
            "My assets and team assets",
            [
              [
                "oc-027",
                "My asset details, state 2",
                320,
                606
              ],
              [
                "oc-028",
                "My asset details, state 3",
                320,
                650
              ],
              [
                "oc-029",
                "My asset details, state 4",
                320,
                650
              ],
              [
                "oc-030",
                "My asset details, state 5",
                320,
                592
              ],
              [
                "oc-031",
                "My asset details, state 6",
                960,
                627
              ],
              [
                "oc-032",
                "My asset details, state 7",
                960,
                690
              ],
              [
                "oc-033",
                "My asset details, state 8",
                960,
                564
              ],
              [
                "oc-034",
                "My asset details, state 9",
                960,
                690
              ],
              [
                "oc-035",
                "My asset details, state 10",
                960,
                2244
              ],
              [
                "oc-036",
                "My asset details, state 11",
                960,
                2427
              ],
              [
                "oc-037",
                "My asset details",
                320,
                606
              ],
              [
                "oc-054",
                "Team asset details, state 2",
                706,
                509
              ],
              [
                "oc-055",
                "Team asset details, state 3",
                706,
                470
              ],
              [
                "oc-056",
                "Team asset details, state 4",
                706,
                730
              ],
              [
                "oc-057",
                "Team asset details, state 5",
                706,
                289
              ],
              [
                "oc-058",
                "Team asset details",
                706,
                609
              ]
            ]
          ],
          [
            "Skill management",
            [
              [
                "oc-023",
                "Manager skill management, state 2",
                322,
                883
              ],
              [
                "oc-024",
                "Manager skill management, state 4",
                322,
                796
              ],
              [
                "oc-025",
                "Manager skill management, state 6",
                322,
                467
              ],
              [
                "oc-026",
                "Manager skill management",
                322,
                809
              ],
              [
                "oc-053",
                "Skill management",
                1440,
                1491
              ],
              [
                "oc-016",
                "Skill metrics chart",
                1264,
                1300
              ],
              [
                "oc-021",
                "My skills and proficiency card",
                427,
                477
              ]
            ]
          ],
          [
            "PLM cards",
            [
              [
                "oc-038",
                "PLM card, flagship PLD data engineering, state 2",
                322,
                573
              ],
              [
                "oc-039",
                "PLM card, flagship PLD data engineering, state 3",
                322,
                679
              ],
              [
                "oc-040",
                "PLM card, flagship PLD data engineering",
                322,
                287
              ],
              [
                "oc-041",
                "PLM card, flagship PLD data",
                322,
                544
              ],
              [
                "oc-042",
                "PLM card, manager overview, state 2",
                322,
                937
              ],
              [
                "oc-043",
                "PLM card, manager overview, state 3",
                322,
                995
              ],
              [
                "oc-044",
                "PLM card, manager overview, state 4",
                322,
                356
              ],
              [
                "oc-045",
                "PLM card, manager overview, state 5",
                322,
                404
              ],
              [
                "oc-046",
                "PLM card, manager overview",
                322,
                658
              ],
              [
                "oc-047",
                "PLM card, SRIB status overview",
                322,
                833
              ],
              [
                "oc-048",
                "PLM card, timeline overview",
                322,
                392
              ],
              [
                "oc-049",
                "PLM card",
                322,
                331
              ]
            ]
          ],
          [
            "Uploading information and PMO documents",
            [
              [
                "oc-050",
                "PMO upload information, state 2",
                1440,
                644
              ],
              [
                "oc-051",
                "PMO upload information, state 3",
                1440,
                576
              ],
              [
                "oc-052",
                "PMO upload information",
                1440,
                786
              ],
              [
                "oc-059",
                "Upload information documents, state 2",
                1440,
                938
              ],
              [
                "oc-060",
                "Upload information documents, state 3",
                1440,
                996
              ],
              [
                "oc-061",
                "Upload information documents, state 3, alternative",
                1440,
                883
              ],
              [
                "oc-062",
                "Upload information documents, state 4",
                1440,
                484
              ],
              [
                "oc-063",
                "Upload information documents, state 5",
                1440,
                787
              ],
              [
                "oc-064",
                "Upload information documents, state 8",
                1440,
                887
              ],
              [
                "oc-065",
                "Upload information documents",
                1440,
                938
              ],
              [
                "oc-066",
                "Upload information documents, alternative",
                1440,
                790
              ],
              [
                "oc-067",
                "Upload PMO information documents, state 2",
                1440,
                883
              ],
              [
                "oc-068",
                "Upload PMO information documents",
                1440,
                887
              ]
            ]
          ],
          [
            "Dashboard, filter and team hub",
            [
              [
                "oc-017",
                "Dashboard, welcome view",
                1440,
                972
              ],
              [
                "oc-019",
                "Manage view filter",
                424,
                320
              ],
              [
                "oc-022",
                "Team hub card",
                321,
                174
              ]
            ]
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Workflow screens: leave and comp off (2 workflows)",
        "p": "Applying for leave and comp off, and each approver's view until the request closes.",
        "sets": [
          [
            "Comp off pre-approval",
            [
              [
                "wf-038",
                "Comp off pre-approval, screen 1",
                1392,
                862
              ],
              [
                "wf-039",
                "Comp off pre-approval, screen 2",
                1392,
                944
              ],
              [
                "wf-040",
                "Comp off pre-approval, screen 3",
                1392,
                746
              ],
              [
                "wf-041",
                "Comp off pre-approval, screen 4",
                1392,
                514
              ],
              [
                "wf-042",
                "Comp off pre-approval, screen 5",
                1392,
                514
              ]
            ]
          ],
          [
            "Complete leave approval",
            [
              [
                "wf-043",
                "Complete leave approval, screen 1",
                1440,
                461
              ],
              [
                "wf-044",
                "Complete leave approval, screen 2",
                1440,
                592
              ],
              [
                "wf-045",
                "Complete leave approval, screen 3",
                1440,
                419
              ],
              [
                "wf-046",
                "Complete leave approval, screen 4",
                1440,
                1361
              ],
              [
                "wf-047",
                "Complete leave approval, screen 5",
                1440,
                679
              ],
              [
                "wf-048",
                "Complete leave approval, screen 6",
                1440,
                1377
              ],
              [
                "wf-049",
                "Complete leave approval, screen 7",
                1440,
                237
              ],
              [
                "wf-050",
                "Complete leave approval, screen 8",
                1392,
                1226
              ],
              [
                "wf-051",
                "Complete leave approval, screen 9",
                1392,
                1272
              ],
              [
                "wf-052",
                "Complete leave approval, screen 10",
                1440,
                497
              ],
              [
                "wf-053",
                "Complete leave approval, screen 11",
                1440,
                1615
              ],
              [
                "wf-054",
                "Complete leave approval, screen 12",
                1440,
                439
              ],
              [
                "wf-055",
                "Complete leave approval, screen 13",
                1440,
                897
              ],
              [
                "wf-056",
                "Complete leave approval, screen 14",
                1440,
                781
              ],
              [
                "wf-057",
                "Complete leave approval, screen 15",
                1440,
                110
              ]
            ]
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Workflow screens: joining, letters and leaving (12 workflows)",
        "p": "From the appointment letter and pledge on day one to confirmation, HR letters, improvement plans, resignation and clearance.",
        "sets": [
          [
            "Appointment letter",
            [
              [
                "wf-019",
                "Appointment letter, screen 1",
                1392,
                649
              ],
              [
                "wf-020",
                "Appointment letter, screen 2",
                1392,
                656
              ],
              [
                "wf-021",
                "Appointment letter, screen 3",
                1392,
                761
              ],
              [
                "wf-022",
                "Appointment letter, screen 4",
                1392,
                715
              ],
              [
                "wf-023",
                "Appointment letter, screen 5",
                1392,
                630
              ]
            ]
          ],
          [
            "Employee confirmation",
            [
              [
                "wf-082",
                "Employee confirmation, screen 1",
                1392,
                1846
              ],
              [
                "wf-083",
                "Employee confirmation, screen 2",
                1395,
                1846
              ],
              [
                "wf-084",
                "Employee confirmation, screen 3",
                1392,
                1850
              ],
              [
                "wf-085",
                "Employee confirmation, screen 4",
                1392,
                2020
              ],
              [
                "wf-086",
                "Employee confirmation, screen 5",
                1392,
                1420
              ]
            ]
          ],
          [
            "Employee pledge",
            [
              [
                "wf-087",
                "Employee pledge, screen 1",
                1392,
                952
              ],
              [
                "wf-088",
                "Employee pledge, screen 2",
                1392,
                952
              ]
            ]
          ],
          [
            "Performance improvement plan",
            [
              [
                "wf-169",
                "Performance improvement plan stage1, screen 1",
                1392,
                1704
              ],
              [
                "wf-170",
                "Performance improvement plan stage1, screen 2",
                1392,
                1879
              ],
              [
                "wf-171",
                "Performance improvement plan stage1, screen 3",
                1392,
                1500
              ],
              [
                "wf-172",
                "Performance improvement plan stage1, screen 4",
                1392,
                1440
              ],
              [
                "wf-173",
                "Performance improvement plan stage2, screen 1",
                1392,
                1132
              ],
              [
                "wf-174",
                "Performance improvement plan stage2, screen 2",
                1392,
                1301
              ],
              [
                "wf-175",
                "Performance improvement plan stage2, screen 3",
                1392,
                1056
              ],
              [
                "wf-176",
                "Performance improvement plan stage3, screen 1",
                1392,
                1194
              ],
              [
                "wf-177",
                "Performance improvement plan stage3, screen 2",
                1392,
                1362
              ],
              [
                "wf-178",
                "Performance improvement plan stage3, screen 3",
                1392,
                1503
              ],
              [
                "wf-179",
                "Performance improvement plan stage3, screen 4",
                1392,
                1209
              ]
            ]
          ],
          [
            "Post resignation clearance",
            [
              [
                "wf-189",
                "Post resignation clearance, screen 1",
                1392,
                899
              ],
              [
                "wf-190",
                "Post resignation clearance, screen 2",
                1392,
                828
              ],
              [
                "wf-191",
                "Post resignation clearance, screen 3",
                1392,
                725
              ],
              [
                "wf-192",
                "Post resignation clearance, screen 4",
                1392,
                725
              ],
              [
                "wf-193",
                "Post resignation clearance, screen 5",
                1392,
                566
              ],
              [
                "wf-194",
                "Post resignation clearance, screen 6",
                1392,
                1486
              ]
            ]
          ],
          [
            "Request for HR letter",
            [
              [
                "wf-207",
                "Request for HR letter, screen 1",
                1392,
                823
              ],
              [
                "wf-208",
                "Request for HR letter, screen 2",
                1392,
                642
              ],
              [
                "wf-209",
                "Request for HR letter, screen 3",
                1392,
                806
              ],
              [
                "wf-210",
                "Request for HR letter, screen 4",
                1392,
                909
              ],
              [
                "wf-211",
                "Request for HR letter, screen 5",
                1392,
                641
              ],
              [
                "wf-212",
                "Request for HR letter, screen 6",
                1392,
                903
              ],
              [
                "wf-213",
                "Request for HR letter, screen 7",
                1392,
                897
              ],
              [
                "wf-214",
                "Request for HR letter, screen 8",
                1392,
                694
              ],
              [
                "wf-215",
                "Request for HR letter, screen 9",
                1392,
                711
              ],
              [
                "wf-216",
                "Request for HR letter, screen 10",
                1392,
                555
              ],
              [
                "wf-217",
                "Request for HR letter, screen 11",
                1392,
                864
              ],
              [
                "wf-218",
                "Request for HR letter, screen 12",
                1392,
                682
              ]
            ]
          ],
          [
            "Resignation and retention of employee",
            [
              [
                "wf-229",
                "Resignation and retention of employee, screen 1",
                1414,
                1704
              ],
              [
                "wf-230",
                "Resignation and retention of employee, screen 2",
                1392,
                1842
              ],
              [
                "wf-231",
                "Resignation and retention of employee, screen 3",
                1392,
                6032
              ],
              [
                "wf-232",
                "Resignation and retention of employee, screen 4",
                1392,
                1439
              ],
              [
                "wf-233",
                "Resignation and retention of employee, screen 5",
                1392,
                2053
              ],
              [
                "wf-234",
                "Resignation and retention of employee, screen 6",
                1392,
                3928
              ],
              [
                "wf-235",
                "Resignation and retention of employee, screen 7",
                1392,
                1562
              ],
              [
                "wf-236",
                "Resignation and retention of employee, screen 8",
                1392,
                2269
              ],
              [
                "wf-237",
                "Resignation and retention of employee, screen 9",
                1392,
                2053
              ],
              [
                "wf-238",
                "Resignation and retention of employee, screen 10",
                1392,
                2884
              ],
              [
                "wf-239",
                "Resignation and retention of employee, screen 11",
                1392,
                2323
              ],
              [
                "wf-240",
                "Resignation and retention of employee, screen 12",
                1392,
                1477
              ],
              [
                "wf-241",
                "Resignation and retention of employee, screen 13",
                1392,
                1786
              ],
              [
                "wf-242",
                "Resignation and retention of employee, screen 14",
                1392,
                1417
              ],
              [
                "wf-243",
                "Resignation and retention of employee, screen 15",
                1392,
                2070
              ],
              [
                "wf-244",
                "Resignation and retention of employee, screen 16",
                1392,
                1756
              ]
            ]
          ],
          [
            "Skill management",
            [
              [
                "wf-264",
                "Skill management, screen 1",
                1392,
                1321
              ],
              [
                "wf-265",
                "Skill management, screen 2",
                1440,
                1613
              ],
              [
                "wf-266",
                "Skill management, screen 3",
                1392,
                1422
              ],
              [
                "wf-267",
                "Skill management, screen 4",
                1392,
                1070
              ]
            ]
          ],
          [
            "Visiting card request",
            [
              [
                "wf-321",
                "Visiting card request, screen 1",
                1392,
                1125
              ],
              [
                "wf-322",
                "Visiting card request, screen 2",
                1392,
                1182
              ],
              [
                "wf-323",
                "Visiting card request, screen 3",
                1392,
                898
              ]
            ]
          ],
          [
            "Work from home security pledge",
            [
              [
                "wf-325",
                "Work from home - security pledge, screen 1",
                1392,
                1069
              ],
              [
                "wf-326",
                "Work from home - security pledge, screen 2",
                1392,
                1309
              ],
              [
                "wf-327",
                "Work from home - security pledge, screen 3",
                1392,
                1117
              ],
              [
                "wf-328",
                "Work from home - security pledge, screen 1",
                1440,
                874
              ],
              [
                "wf-329",
                "Work from home - security pledge, screen 2",
                1392,
                1149
              ],
              [
                "wf-330",
                "Work from home - security pledge, screen 3",
                1395,
                812
              ]
            ]
          ],
          [
            "Worklet creation",
            [
              [
                "wf-331",
                "Worklet creation, screen 1",
                1440,
                3077
              ],
              [
                "wf-332",
                "Worklet creation, screen 2",
                1439,
                3249
              ],
              [
                "wf-333",
                "Worklet creation, screen 3",
                1439,
                3182
              ],
              [
                "wf-334",
                "Worklet creation, screen 4",
                1439,
                2976
              ],
              [
                "wf-335",
                "Worklet creation, screen 1",
                1392,
                1992
              ],
              [
                "wf-336",
                "Worklet creation, screen 2",
                1392,
                1962
              ]
            ]
          ],
          [
            "Zero day check-in",
            [
              [
                "wf-337",
                "Zero day check-in, screen 1",
                1392,
                1264
              ],
              [
                "wf-338",
                "Zero day check-in, screen 2",
                1392,
                1240
              ],
              [
                "wf-339",
                "Zero day check-in, screen 3",
                1392,
                1240
              ],
              [
                "wf-340",
                "Zero day check-in, screen 4",
                1392,
                1400
              ]
            ]
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Workflow screens: awards (3 workflows)",
        "p": "Nominating people and teams for spot, annual and excellence awards, and how each nomination is reviewed.",
        "sets": [
          [
            "Annual award recommendation",
            [
              [
                "wf-003",
                "Annual award recommendation, screen 1",
                1392,
                1750
              ],
              [
                "wf-004",
                "Annual award recommendation, screen 2",
                1392,
                1673
              ],
              [
                "wf-005",
                "Annual award recommendation, screen 3",
                1392,
                1258
              ],
              [
                "wf-006",
                "Annual award recommendation, screen 4",
                1392,
                1108
              ],
              [
                "wf-007",
                "Annual award recommendation, screen 5",
                1395,
                1388
              ],
              [
                "wf-008",
                "Annual award recommendation, screen 6",
                1392,
                1618
              ],
              [
                "wf-009",
                "Annual award recommendation, screen 7",
                1392,
                1178
              ],
              [
                "wf-010",
                "Annual award recommendation, screen 8",
                1392,
                1418
              ],
              [
                "wf-011",
                "Annual award recommendation, screen 9",
                1395,
                1750
              ],
              [
                "wf-012",
                "Annual award recommendation, screen 10",
                1392,
                1522
              ]
            ]
          ],
          [
            "Spot award request",
            [
              [
                "wf-268",
                "Spot award request, screen 1",
                1392,
                699
              ],
              [
                "wf-269",
                "Spot award request, screen 2",
                1392,
                861
              ],
              [
                "wf-270",
                "Spot award request, screen 3",
                1392,
                884
              ],
              [
                "wf-271",
                "Spot award request, screen 4",
                1392,
                815
              ],
              [
                "wf-272",
                "Spot award request, screen 5",
                1392,
                861
              ],
              [
                "wf-273",
                "Spot award request, screen 6",
                1392,
                861
              ],
              [
                "wf-274",
                "Spot award request, screen 7",
                1392,
                981
              ],
              [
                "wf-275",
                "Spot award request, screen 1",
                1392,
                862
              ],
              [
                "wf-276",
                "Spot award request, screen 2",
                1392,
                1004
              ],
              [
                "wf-277",
                "Spot award request, screen 3",
                1392,
                1007
              ],
              [
                "wf-278",
                "Spot award request, screen 4",
                1392,
                1093
              ],
              [
                "wf-279",
                "Spot award request, screen 5",
                1392,
                815
              ],
              [
                "wf-280",
                "Spot award request, screen 6",
                1392,
                935
              ],
              [
                "wf-281",
                "Spot award request, screen 7",
                1392,
                866
              ]
            ]
          ],
          [
            "SRIB excellent award",
            [
              [
                "wf-282",
                "SRIB excellent award, screen 1",
                1392,
                1355
              ],
              [
                "wf-283",
                "SRIB excellent award, screen 2",
                1392,
                1410
              ],
              [
                "wf-284",
                "SRIB excellent award, screen 3",
                1392,
                1405
              ],
              [
                "wf-285",
                "SRIB excellent award, screen 4",
                1392,
                1839
              ],
              [
                "wf-286",
                "SRIB excellent award, screen 5",
                1392,
                1660
              ],
              [
                "wf-287",
                "SRIB excellent award, screen 6",
                1392,
                1687
              ],
              [
                "wf-288",
                "SRIB excellent award, screen 7",
                1392,
                1816
              ],
              [
                "wf-289",
                "SRIB excellent award, screen 8",
                1392,
                1826
              ],
              [
                "wf-290",
                "SRIB excellent award, screen 9",
                1392,
                1736
              ],
              [
                "wf-291",
                "SRIB excellent award, screen 10",
                1392,
                1543
              ],
              [
                "wf-292",
                "SRIB excellent award, screen 11",
                1392,
                1496
              ],
              [
                "wf-293",
                "SRIB excellent award, screen 12",
                1392,
                1146
              ],
              [
                "wf-294",
                "SRIB excellent award, screen 13",
                1392,
                798
              ]
            ]
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Workflow screens: health, fitness and day care (7 workflows)",
        "p": "Health check-ups, physiotherapy, gym and group exercise registration, and day care reimbursement.",
        "sets": [
          [
            "Annual health checkup",
            [
              [
                "wf-013",
                "Annual health checkup, screen 1",
                1440,
                605
              ],
              [
                "wf-014",
                "Annual health checkup, screen 2",
                1392,
                1418
              ],
              [
                "wf-015",
                "Annual health checkup, screen 3",
                1392,
                1461
              ],
              [
                "wf-016",
                "Annual health checkup, screen 4",
                1392,
                1510
              ],
              [
                "wf-017",
                "Annual health checkup, screen 5",
                1392,
                1185
              ],
              [
                "wf-018",
                "Annual health checkup, screen 6",
                1392,
                1038
              ]
            ]
          ],
          [
            "Day care support reimbursement for OS",
            [
              [
                "wf-060",
                "Day care support reimbursement for OS, screen 1",
                1393,
                1180
              ],
              [
                "wf-061",
                "Day care support reimbursement for OS, screen 2",
                1393,
                904
              ],
              [
                "wf-062",
                "Day care support reimbursement for OS, screen 3",
                1393,
                671
              ]
            ]
          ],
          [
            "Day care support reimbursement",
            [
              [
                "wf-063",
                "Day care support reimbursement(no note), state 1, employee initiation",
                1440,
                1603
              ],
              [
                "wf-064",
                "Day care support reimbursement, screen 1",
                1392,
                1316
              ],
              [
                "wf-065",
                "Day care support reimbursement, screen 2",
                1392,
                1084
              ],
              [
                "wf-066",
                "Day care support reimbursement, state 2, HR approval",
                1440,
                1381
              ]
            ]
          ],
          [
            "Fitness emails",
            [
              [
                "wf-094",
                "Fitness email 1",
                1440,
                1132
              ],
              [
                "wf-095",
                "Fitness email notification 1",
                1000,
                1550
              ],
              [
                "wf-096",
                "Fitness email notification 2",
                1000,
                1376
              ]
            ]
          ],
          [
            "Gym registration",
            [
              [
                "wf-112",
                "Gym registration group exercise, state 1, employee",
                1440,
                1508
              ],
              [
                "wf-113",
                "Gym registration gym, state 1, employee",
                1440,
                1324
              ],
              [
                "wf-114",
                "Gym registration gym, state 1, employee",
                1440,
                1201
              ]
            ]
          ],
          [
            "Physiotherapy service request",
            [
              [
                "wf-183",
                "Physiotherapy service request, screen 1",
                1440,
                1126
              ],
              [
                "wf-184",
                "Physiotherapy service request, screen 2",
                1440,
                1236
              ],
              [
                "wf-185",
                "Physiotherapy service request, screen 3",
                1440,
                1113
              ],
              [
                "wf-186",
                "Physiotherapy service request, screen 4",
                1440,
                1146
              ],
              [
                "wf-187",
                "Physiotherapy service request, screen 5",
                1440,
                2895
              ],
              [
                "wf-188",
                "Physiotherapy service request, screen 6",
                1440,
                2784
              ]
            ]
          ],
          [
            "Gym deregistration",
            [
              [
                "wf-100",
                "Gym deregistration, screen 1",
                1440,
                1163
              ],
              [
                "wf-101",
                "Gym deregistration, screen 2",
                1440,
                1461
              ],
              [
                "wf-102",
                "Gym deregistration, screen 3",
                1440,
                908
              ],
              [
                "wf-103",
                "Gym deregistration, screen 4",
                1423,
                1208
              ],
              [
                "wf-104",
                "Gym deregistration, screen 5",
                1440,
                1202
              ],
              [
                "wf-105",
                "Gym deregistration, screen 6",
                1440,
                1018
              ],
              [
                "wf-106",
                "Gym deregistration, screen 7",
                1440,
                1073
              ],
              [
                "wf-107",
                "Gym deregistration, screen 8",
                1439,
                840
              ],
              [
                "wf-108",
                "Gym deregistration, screen 9",
                1440,
                1162
              ],
              [
                "wf-109",
                "Gym deregistration, screen 10",
                1440,
                1310
              ],
              [
                "wf-110",
                "Gym deregistration, screen 11",
                1440,
                1260
              ],
              [
                "wf-111",
                "Gym deregistration, screen 12",
                1439,
                1045
              ]
            ]
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Workflow screens: transport and travel (5 workflows)",
        "p": "Bus passes, temporary passes, cabs, transport requests and invitation and visa processing.",
        "sets": [
          [
            "Bus pass request",
            [
              [
                "wf-024",
                "Bus pass request, screen 1",
                1392,
                984
              ],
              [
                "wf-025",
                "Bus pass request, screen 2",
                1392,
                980
              ],
              [
                "wf-026",
                "Bus pass request, screen 3",
                1392,
                1163
              ],
              [
                "wf-027",
                "Bus pass request, screen 4",
                1392,
                990
              ],
              [
                "wf-028",
                "Bus pass request, screen 5",
                1392,
                1332
              ],
              [
                "wf-029",
                "Bus pass request, state 1, shuttle bus registration",
                1440,
                1454
              ],
              [
                "wf-030",
                "Bus pass request, state 1, shuttle bus registration",
                1440,
                2117
              ],
              [
                "wf-031",
                "Bus pass request, state 2, shuttle bus registration transport desk approve",
                1440,
                1444
              ]
            ]
          ],
          [
            "Cab service request",
            [
              [
                "wf-032",
                "Cab service request, screen 1",
                1416,
                1258
              ],
              [
                "wf-033",
                "Cab service request, screen 2",
                1394,
                1622
              ],
              [
                "wf-034",
                "Cab service request, screen 3",
                1440,
                1392
              ],
              [
                "wf-035",
                "Cab service request, screen 4",
                1413,
                1335
              ],
              [
                "wf-036",
                "Cab service request, screen 5",
                1439,
                1716
              ],
              [
                "wf-037",
                "Cab service request, screen 6",
                1439,
                1372
              ]
            ]
          ],
          [
            "Invitation and visa processing",
            [
              [
                "wf-127",
                "Invitation and visa processing(for me), state 1, employee",
                1440,
                2348
              ],
              [
                "wf-128",
                "Invitation and visa processing, screen 1",
                1392,
                1915
              ],
              [
                "wf-129",
                "Invitation and visa processing, screen 2",
                1392,
                1588
              ],
              [
                "wf-130",
                "Invitation and visa processing, screen 3",
                1392,
                804
              ],
              [
                "wf-131",
                "Invitation and visa processing, screen 4",
                1392,
                1786
              ],
              [
                "wf-132",
                "Invitation and visa processing, screen 5",
                1392,
                1936
              ],
              [
                "wf-133",
                "Invitation and visa processing, screen 6",
                1392,
                2163
              ],
              [
                "wf-134",
                "Invitation and visa processing, screen 7",
                1392,
                2036
              ],
              [
                "wf-135",
                "Invitation and visa processing, screen 8",
                1392,
                1940
              ],
              [
                "wf-136",
                "Invitation and visa processing, screen 1",
                1392,
                2063
              ],
              [
                "wf-137",
                "Invitation and visa processing, screen 2",
                1392,
                1751
              ],
              [
                "wf-138",
                "Invitation and visa processing, screen 3",
                1392,
                791
              ],
              [
                "wf-139",
                "Invitation and visa processing, screen 4",
                1392,
                1882
              ],
              [
                "wf-140",
                "Invitation and visa processing, screen 5",
                1392,
                2088
              ],
              [
                "wf-141",
                "Invitation and visa processing, screen 6",
                1392,
                2223
              ],
              [
                "wf-142",
                "Invitation and visa processing, screen 7",
                1392,
                2110
              ],
              [
                "wf-143",
                "Invitation and visa processing, screen 8",
                1392,
                1849
              ]
            ]
          ],
          [
            "Temporary bus pass",
            [
              [
                "wf-295",
                "Temporary bus pass-drop",
                1440,
                955
              ],
              [
                "wf-296",
                "Temporary bus pass-note",
                1440,
                997
              ]
            ]
          ],
          [
            "Transport request",
            [
              [
                "wf-297",
                "Transport request, screen 1",
                975,
                815
              ],
              [
                "wf-298",
                "Transport request, screen 2",
                976,
                1223
              ],
              [
                "wf-299",
                "Transport request, screen 3",
                975,
                987
              ],
              [
                "wf-300",
                "Transport request, screen 4",
                975,
                968
              ],
              [
                "wf-301",
                "Transport request, screen 5",
                975,
                852
              ],
              [
                "wf-302",
                "Transport request, screen 6",
                975,
                852
              ],
              [
                "wf-303",
                "Transport request, screen 7",
                975,
                743
              ],
              [
                "wf-304",
                "Transport request, screen 8",
                975,
                871
              ],
              [
                "wf-305",
                "Transport request, screen 9",
                975,
                967
              ],
              [
                "wf-306",
                "Transport request, screen 10",
                975,
                821
              ],
              [
                "wf-307",
                "Transport request, screen 11",
                975,
                995
              ],
              [
                "wf-308",
                "Transport request, screen 12",
                975,
                1364
              ],
              [
                "wf-309",
                "Transport request, screen 13",
                975,
                724
              ],
              [
                "wf-310",
                "Transport request, screen 14",
                975,
                725
              ],
              [
                "wf-311",
                "Transport request, screen 15",
                975,
                903
              ],
              [
                "wf-312",
                "Transport request, screen 16",
                975,
                1095
              ],
              [
                "wf-313",
                "Transport request, screen 17",
                975,
                1372
              ],
              [
                "wf-314",
                "Transport request, screen 18",
                975,
                887
              ],
              [
                "wf-315",
                "Transport request, screen 19",
                975,
                578
              ],
              [
                "wf-316",
                "Transport request, screen 20",
                975,
                890
              ],
              [
                "wf-317",
                "Transport request, screen 21",
                974,
                837
              ]
            ]
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Workflow screens: outsourced staff (3 workflows)",
        "p": "Weekly activities, resource evaluation and deregistration for outsourced staff.",
        "sets": [
          [
            "OS deregistration",
            [
              [
                "wf-155",
                "OS deregistration, screen 1",
                1392,
                1262
              ],
              [
                "wf-156",
                "OS deregistration, screen 2",
                1392,
                1384
              ],
              [
                "wf-157",
                "OS deregistration, screen 3",
                1392,
                1111
              ],
              [
                "wf-158",
                "OS deregistration, screen 4",
                1392,
                1309
              ],
              [
                "wf-159",
                "OS deregistration, screen 5",
                1392,
                1225
              ],
              [
                "wf-160",
                "OS deregistration, screen 6",
                1392,
                1184
              ],
              [
                "wf-161",
                "OS deregistration, screen 7",
                1392,
                1087
              ],
              [
                "wf-162",
                "OS deregistration, screen 8",
                1392,
                2241
              ],
              [
                "wf-163",
                "OS deregistration, screen 9",
                1392,
                1901
              ]
            ]
          ],
          [
            "OS resource evaluation",
            [
              [
                "wf-164",
                "OS resource evaluation, screen 1",
                1392,
                1262
              ],
              [
                "wf-165",
                "OS resource evaluation, screen 2",
                1392,
                1448
              ],
              [
                "wf-166",
                "OS resource evaluation, screen 3",
                1392,
                638
              ]
            ]
          ],
          [
            "OS weekly activities",
            [
              [
                "wf-167",
                "OS-Weekly activities, screen 1",
                1392,
                1617
              ],
              [
                "wf-168",
                "OS-Weekly activities, screen 2",
                1392,
                1617
              ]
            ]
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Workflow screens: IT assets and access (16 workflows)",
        "p": "Creating, allocating, repairing and disposing of assets, laptops on day zero, SIM cards, data stores, Wi-Fi and VM access, and dataset requests.",
        "sets": [
          [
            "Accessory request",
            [
              [
                "wf-001",
                "Accessory request, screen 1",
                1392,
                866
              ],
              [
                "wf-002",
                "Accessory request, screen 2",
                1392,
                706
              ]
            ]
          ],
          [
            "Data store access",
            [
              [
                "wf-058",
                "Data store access",
                819,
                690
              ],
              [
                "wf-059",
                "Data store access",
                819,
                690
              ]
            ]
          ],
          [
            "DMT asset management review",
            [
              [
                "wf-067",
                "DMT asset management review, screen 1",
                1440,
                1551
              ],
              [
                "wf-068",
                "DMT asset management review, screen 2",
                1440,
                1637
              ],
              [
                "wf-069",
                "DMT asset management review, screen 3",
                1440,
                1301
              ]
            ]
          ],
          [
            "DMT datapoint allocation",
            [
              [
                "wf-070",
                "DMT datapoint allocation, screen 1",
                1440,
                972
              ],
              [
                "wf-071",
                "DMT datapoint allocation, screen 2",
                1440,
                860
              ]
            ]
          ],
          [
            "DMT new dataset request",
            [
              [
                "wf-072",
                "DMT new dataset request, screen 1",
                1440,
                1556
              ],
              [
                "wf-073",
                "DMT new dataset request, screen 2",
                1440,
                1556
              ],
              [
                "wf-074",
                "DMT new dataset request, screen 3",
                1440,
                2319
              ],
              [
                "wf-075",
                "DMT new dataset request, screen 4",
                1440,
                2140
              ],
              [
                "wf-076",
                "DMT new dataset request, screen 5",
                1440,
                1270
              ],
              [
                "wf-077",
                "DMT new dataset request, screen 6",
                1440,
                2247
              ],
              [
                "wf-078",
                "DMT new dataset request, screen 7",
                1440,
                2649
              ],
              [
                "wf-079",
                "DMT new dataset request, screen 8",
                1440,
                3183
              ]
            ]
          ],
          [
            "Hardware sample verification",
            [
              [
                "wf-115",
                "Hardware sample verification, screen 1",
                1392,
                839
              ],
              [
                "wf-116",
                "Hardware sample verification, screen 2",
                1392,
                839
              ],
              [
                "wf-117",
                "Hardware sample verification, screen 3",
                1392,
                611
              ]
            ]
          ],
          [
            "IT store disposal request",
            [
              [
                "wf-144",
                "IT store disposal request, screen 1",
                1392,
                939
              ],
              [
                "wf-145",
                "IT store disposal request, screen 2",
                1392,
                939
              ],
              [
                "wf-146",
                "IT store disposal request, screen 3",
                1392,
                939
              ]
            ]
          ],
          [
            "Mobi Connect and Jupiter Wi-Fi request",
            [
              [
                "wf-147",
                "Jupiter request",
                819,
                781
              ],
              [
                "wf-148",
                "Mobi connect or jupiter request",
                819,
                781
              ],
              [
                "wf-149",
                "Mobi connect request",
                819,
                702
              ]
            ]
          ],
          [
            "Request for accessory creation",
            [
              [
                "wf-195",
                "Request for accessory creation, screen 1",
                1392,
                994
              ],
              [
                "wf-196",
                "Request for accessory creation, screen 2",
                1392,
                664
              ],
              [
                "wf-197",
                "Request for accessory creation, screen 3",
                1392,
                505
              ]
            ]
          ],
          [
            "Request for asset allocation",
            [
              [
                "wf-198",
                "Request for asset allocation, screen 1",
                1392,
                939
              ],
              [
                "wf-199",
                "Request for asset allocation, screen 2",
                1392,
                1000
              ],
              [
                "wf-200",
                "Request for asset allocation, screen 3",
                1392,
                1224
              ],
              [
                "wf-201",
                "Request for asset allocation, screen 4",
                1392,
                782
              ],
              [
                "wf-202",
                "Request for asset allocation, screen 5",
                1392,
                782
              ],
              [
                "wf-203",
                "Request for asset allocation, screen 6",
                1392,
                782
              ]
            ]
          ],
          [
            "Request for asset creation",
            [
              [
                "wf-204",
                "Request for asset creation, screen 1",
                1440,
                1136
              ],
              [
                "wf-205",
                "Request for asset creation, screen 2",
                1406,
                608
              ],
              [
                "wf-206",
                "Request for asset creation, screen 3",
                1406,
                432
              ]
            ]
          ],
          [
            "Request for repair replacement",
            [
              [
                "wf-219",
                "Request for repair replacement, screen 1",
                1392,
                751
              ],
              [
                "wf-220",
                "Request for repair replacement, screen 2",
                1392,
                1032
              ],
              [
                "wf-221",
                "Request for repair replacement, screen 3",
                1392,
                1256
              ],
              [
                "wf-222",
                "Request for repair replacement, screen 4",
                1392,
                1256
              ],
              [
                "wf-223",
                "Request for repair replacement, screen 5",
                1392,
                1438
              ],
              [
                "wf-224",
                "Request for repair replacement, screen 6",
                1392,
                1665
              ],
              [
                "wf-225",
                "Request for repair replacement, screen 7",
                1392,
                1231
              ],
              [
                "wf-226",
                "Request for repair replacement, screen 8",
                1392,
                1869
              ],
              [
                "wf-227",
                "Request for repair replacement, screen 9",
                1392,
                1552
              ],
              [
                "wf-228",
                "Request for repair replacement, screen 10",
                1392,
                1658
              ]
            ]
          ],
          [
            "Sim card purchase",
            [
              [
                "wf-255",
                "Sim card purchase, screen 1",
                1392,
                1150
              ],
              [
                "wf-256",
                "Sim card purchase, screen 2",
                1392,
                1150
              ],
              [
                "wf-257",
                "Sim card purchase, screen 3",
                1392,
                1358
              ],
              [
                "wf-258",
                "Sim card purchase, screen 4",
                1392,
                970
              ]
            ]
          ],
          [
            "Sim card transfer",
            [
              [
                "wf-259",
                "Sim card transfer, screen 1",
                1392,
                854
              ],
              [
                "wf-260",
                "Sim card transfer, screen 2",
                1392,
                816
              ],
              [
                "wf-261",
                "Sim card transfer, screen 3",
                1392,
                716
              ],
              [
                "wf-262",
                "Sim card transfer, screen 4",
                1392,
                901
              ],
              [
                "wf-263",
                "Sim card transfer, screen 5",
                1392,
                901
              ]
            ]
          ],
          [
            "VM connect",
            [
              [
                "wf-324",
                "VM connect - glass",
                1440,
                689
              ]
            ]
          ],
          [
            "Zero day laptop",
            [
              [
                "wf-341",
                "Zero day laptop, screen 1",
                1396,
                1676
              ],
              [
                "wf-342",
                "Zero day laptop, screen 2",
                1392,
                1404
              ],
              [
                "wf-343",
                "Zero day laptop, screen 3",
                1392,
                848
              ],
              [
                "wf-344",
                "Zero day laptop, screen 4",
                1392,
                989
              ],
              [
                "wf-345",
                "Zero day laptop, screen 1",
                1392,
                852
              ],
              [
                "wf-346",
                "Zero day laptop, screen 2",
                1392,
                1408
              ]
            ]
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Workflow screens: security and compliance (8 workflows)",
        "p": "Security exceptions, shared access, unauthorised software, phishing training, NDAs, incident reports and compliance tracking.",
        "sets": [
          [
            "Finance compliance tracker",
            [
              [
                "wf-089",
                "Finance compliance tracker, screen 1",
                1392,
                665
              ],
              [
                "wf-090",
                "Finance compliance tracker, screen 2",
                1392,
                957
              ],
              [
                "wf-091",
                "Finance compliance tracker, screen 3",
                1392,
                1126
              ],
              [
                "wf-092",
                "Finance compliance tracker, screen 4",
                1392,
                1126
              ],
              [
                "wf-093",
                "Finance compliance tracker, screen 5",
                1392,
                1126
              ]
            ]
          ],
          [
            "Incident report",
            [
              [
                "wf-123",
                "Incident report, screen 1",
                1440,
                904
              ],
              [
                "wf-124",
                "Incident report, screen 2",
                1392,
                1407
              ],
              [
                "wf-125",
                "Incident report, screen 3",
                1392,
                1758
              ],
              [
                "wf-126",
                "Incident report, screen 4",
                1392,
                1516
              ]
            ]
          ],
          [
            "NDA",
            [
              [
                "wf-150",
                "NDA, screen 1",
                1392,
                888
              ],
              [
                "wf-151",
                "NDA, screen 2",
                1392,
                623
              ],
              [
                "wf-152",
                "NDA, state 1, employee agreement",
                1440,
                1232
              ],
              [
                "wf-153",
                "NDA, state 2, report",
                1440,
                1043
              ]
            ]
          ],
          [
            "Phishing awareness training",
            [
              [
                "wf-180",
                "Phishing awareness training, screen 1",
                1392,
                1055
              ],
              [
                "wf-181",
                "Phishing awareness training, screen 2",
                1392,
                1122
              ],
              [
                "wf-182",
                "Phishing awareness training, screen 3",
                1392,
                1162
              ]
            ]
          ],
          [
            "SBPA",
            [
              [
                "wf-245",
                "SBPA, screen 1",
                1392,
                1257
              ],
              [
                "wf-246",
                "SBPA, screen 2",
                1392,
                1843
              ],
              [
                "wf-247",
                "SBPA, screen 3",
                1392,
                1486
              ],
              [
                "wf-248",
                "SBPA, screen 4",
                1392,
                1500
              ]
            ]
          ],
          [
            "Security exception request",
            [
              [
                "wf-249",
                "Security exception request, screen 1",
                1392,
                1880
              ],
              [
                "wf-250",
                "Security exception request, screen 2",
                1392,
                1906
              ],
              [
                "wf-251",
                "Security exception request, screen 3",
                1392,
                1372
              ],
              [
                "wf-252",
                "Security exception request, state 1, employee submit",
                1440,
                2163
              ],
              [
                "wf-253",
                "Security exception request, state 1, employee submit",
                1440,
                1894
              ]
            ]
          ],
          [
            "Shared access",
            [
              [
                "wf-254",
                "Shared access, screen 1",
                1407,
                1370
              ]
            ]
          ],
          [
            "Unauthorized software installation",
            [
              [
                "wf-318",
                "Unauthorized software installation, screen 1",
                1392,
                679
              ],
              [
                "wf-319",
                "Unauthorized software installation, screen 2",
                1392,
                769
              ],
              [
                "wf-320",
                "Unauthorized software installation, screen 3",
                1393,
                1076
              ]
            ]
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Workflow screens: notifications and details (4 workflows)",
        "p": "Workflow emails and notifications, the work declaration editor, room booking and logo explorations.",
        "sets": [
          [
            "Email notification",
            [
              [
                "wf-080",
                "Email notification",
                809,
                530
              ],
              [
                "wf-081",
                "Email notification",
                809,
                530
              ]
            ]
          ],
          [
            "Work declaration editor",
            [
              [
                "wf-097",
                "Work declaration editor",
                1344,
                515
              ],
              [
                "wf-098",
                "Work declaration editor, expanded",
                1344,
                651
              ]
            ]
          ],
          [
            "Book a room",
            [
              [
                "wf-099",
                "Book a room",
                632,
                632
              ]
            ]
          ],
          [
            "Nest logo explorations",
            [
              [
                "wf-154",
                "Nest logo explorations",
                1338,
                659
              ]
            ]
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
        "p": [
          "I covered the whole process: UX strategy, research, requirements and workshops, personas, journeys, structure and flows, wireframes, interaction and high-fidelity design, the design system, prototyping, testing, developer handoff and design QA.",
          "All 399 screens, grouped by agent and scenario, are in <a href=\"#nestall\">Nest AI scenarios</a>."
        ],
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
  nestall: {
    "name": "Nest AI scenarios",
    "title": "Nest AI scenarios: every screen, by agent",
    "lead": "All 399 screens from the Nest design file, grouped by scenario: the home page, the Suhavi assistant and each of its agents, the dashboards for every role, and the tools around them.",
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
    "cover": "img/as-lead-01.webp",
    "hero": [
      "as-idea-02",
      "Nest case study cover",
      1440,
      1348
    ],
    "nums": [
      [
        "399",
        "screens in this case study"
      ],
      [
        "19",
        "scenarios"
      ],
      [
        "10",
        "agents with their own set"
      ]
    ],
    "sections": [
      {
        "stage": "Discover",
        "h": "What is here",
        "p": [
          "Every screen exported from the Nest design file, grouped by the scenario it belongs to. <a href=\"#nestai\">Nest, screen by screen</a> tells the story of the project; this page is the full set of screens behind it.",
          "Many screens appear several times, once for each state of a conversation or page. Swipe through each set to see how the agent moves from request to confirmation."
        ]
      },
      {
        "stage": "Define",
        "h": "Home page explorations (59)",
        "p": "Many versions of the landing page: a dynamic section that changes through the day, carousels with AI suggestions, news, trending items, milestones and sharing.",
        "img": [
          [
            "as-home-01",
            "Carousel, 2nd card, AI powered solution",
            1440,
            1340
          ],
          [
            "as-diary-02",
            "Carousel, 3rd card set, AI suggestions, task completed, focus time, priority task",
            1440,
            1340
          ],
          [
            "as-home-02",
            "Dynamic 1st half",
            1440,
            1340
          ],
          [
            "as-home-03",
            "Dynamic EOD",
            1440,
            1340
          ],
          [
            "as-home-04",
            "Landing page after fade in fade out section, state 1",
            1440,
            1340
          ],
          [
            "as-home-05",
            "Landing page after fade in fade out section, state 2",
            1440,
            1340
          ],
          [
            "as-home-06",
            "Landing page after fade in fade out section, state 3",
            1440,
            1340
          ],
          [
            "as-home-07",
            "Landing page after fade in fade out section, state 4",
            1440,
            1340
          ],
          [
            "as-home-08",
            "Landing page after fade in fade out section, state 5",
            1440,
            1340
          ],
          [
            "as-home-09",
            "Landing page after fade in fade out section, state 6",
            1440,
            1340
          ],
          [
            "as-home-10",
            "Landing page after fade in fade out section, state 7",
            1440,
            1340
          ],
          [
            "as-home-11",
            "Landing page after fade in fade out section, state 8",
            1440,
            1110
          ],
          [
            "as-home-12",
            "Landing page after fade in fade out section",
            1440,
            1340
          ],
          [
            "as-home-13",
            "Landing page alternate cards left hand section, state 1",
            1440,
            1340
          ],
          [
            "as-home-14",
            "Landing page alternate cards left hand section, state 2",
            1440,
            1340
          ],
          [
            "as-home-15",
            "Landing page alternate cards left hand section, state 3",
            1440,
            1340
          ],
          [
            "as-home-16",
            "Landing page alternate cards left hand section",
            1440,
            1340
          ],
          [
            "as-home-17",
            "Landing page alternate cards left hand section",
            1440,
            1340
          ],
          [
            "as-home-18",
            "Landing page dynamic section, state 1",
            1440,
            1340
          ],
          [
            "as-home-19",
            "Landing page dynamic section, state 1",
            1440,
            1340
          ],
          [
            "as-home-30",
            "Landing page dynamic section, state 10",
            1440,
            1340
          ],
          [
            "as-home-31",
            "Landing page dynamic section, state 11",
            1440,
            1340
          ],
          [
            "as-home-32",
            "Landing page dynamic section, state 12",
            1440,
            1340
          ],
          [
            "as-home-33",
            "Landing page dynamic section, state 13",
            1440,
            1340
          ],
          [
            "as-home-34",
            "Landing page dynamic section, state 14",
            1440,
            1340
          ],
          [
            "as-home-35",
            "Landing page dynamic section, state 15",
            1440,
            1340
          ],
          [
            "as-home-36",
            "Landing page dynamic section, state 16",
            1440,
            1340
          ],
          [
            "as-home-37",
            "Landing page dynamic section, state 17",
            1440,
            1340
          ],
          [
            "as-home-38",
            "Landing page dynamic section, state 18",
            1440,
            1340
          ],
          [
            "as-home-39",
            "Landing page dynamic section, state 19",
            1440,
            1340
          ],
          [
            "as-home-20",
            "Landing page dynamic section, state 2",
            1440,
            1340
          ],
          [
            "as-home-21",
            "Landing page dynamic section, state 2",
            1440,
            1340
          ],
          [
            "as-home-40",
            "Landing page dynamic section, state 20",
            1440,
            1340
          ],
          [
            "as-home-41",
            "Landing page dynamic section, state 21",
            1440,
            1340
          ],
          [
            "as-home-42",
            "Landing page dynamic section, state 22",
            1440,
            1340
          ],
          [
            "as-home-43",
            "Landing page dynamic section, state 23",
            1440,
            1340
          ],
          [
            "as-home-44",
            "Landing page dynamic section, state 24",
            1440,
            1340
          ],
          [
            "as-home-22",
            "Landing page dynamic section, state 3",
            1440,
            1340
          ],
          [
            "as-home-23",
            "Landing page dynamic section, state 3",
            1440,
            1340
          ],
          [
            "as-home-24",
            "Landing page dynamic section, state 4",
            1440,
            1340
          ],
          [
            "as-home-25",
            "Landing page dynamic section, state 5",
            1440,
            1325
          ],
          [
            "as-home-26",
            "Landing page dynamic section, state 6",
            1440,
            1340
          ],
          [
            "as-home-27",
            "Landing page dynamic section, state 7",
            1440,
            1340
          ],
          [
            "as-home-28",
            "Landing page dynamic section, state 8",
            1440,
            1340
          ],
          [
            "as-home-29",
            "Landing page dynamic section, state 9",
            1440,
            1340
          ],
          [
            "as-home-45",
            "Landing page dynamic section",
            1440,
            1340
          ],
          [
            "as-home-46",
            "Landing page dynamic section",
            1440,
            1340
          ],
          [
            "as-home-47",
            "Landing page milestone details",
            1440,
            1340
          ],
          [
            "as-home-48",
            "Landing page news section, state 1",
            1440,
            1340
          ],
          [
            "as-home-49",
            "Landing page news section, state 2",
            1440,
            1340
          ],
          [
            "as-home-50",
            "Landing page news section",
            1440,
            1340
          ],
          [
            "as-home-51",
            "Landing page trending now, state 1",
            1440,
            1340
          ],
          [
            "as-home-52",
            "Landing page trending now, state 2",
            1440,
            1340
          ],
          [
            "as-home-53",
            "Landing page trending now",
            1440,
            1340
          ],
          [
            "as-home-54",
            "Share field, state 1",
            1440,
            1340
          ],
          [
            "as-home-55",
            "Share field, state 2",
            1440,
            1340
          ],
          [
            "as-home-56",
            "Share field, state 3",
            1440,
            1340
          ],
          [
            "as-home-57",
            "Share field",
            1440,
            1340
          ],
          [
            "as-home-58",
            "Trending view all",
            1440,
            1024
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "The assistant (6)",
        "p": "The Suhavi assistant docked, expanded and full screen, with chat history and the report builder.",
        "img": [
          [
            "as-chat-01",
            "Chat history",
            1300,
            608
          ],
          [
            "as-chat-02",
            "Chat history",
            1300,
            606
          ],
          [
            "as-chat-03",
            "Expanding AI assistance",
            1440,
            1340
          ],
          [
            "as-chat-04",
            "Expanding full screen",
            1440,
            1340
          ],
          [
            "as-chat-10",
            "Report builder, state 1",
            1440,
            673
          ],
          [
            "as-chat-11",
            "Report builder",
            1440,
            673
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Cab and transport agents (27)",
        "p": "Ad hoc, airport, late night and weekend cabs, plus team lunch and team outing requests, each step of the conversation shown.",
        "img": [
          [
            "as-cab-01",
            "Adhoc cab request, step 1",
            1440,
            673
          ],
          [
            "as-cab-02",
            "Adhoc cab request, step 2",
            1440,
            673
          ],
          [
            "as-cab-03",
            "Adhoc cab request, step 3",
            1440,
            673
          ],
          [
            "as-cab-04",
            "Airport cab request, step 1",
            1440,
            673
          ],
          [
            "as-cab-05",
            "Airport cab request 2 to BLR airport, state 1",
            1440,
            673
          ],
          [
            "as-cab-06",
            "Airport cab request 2 to BLR airport, state 2",
            1440,
            673
          ],
          [
            "as-cab-07",
            "Airport cab request 2 to BLR airport, state 3",
            1440,
            673
          ],
          [
            "as-cab-08",
            "Airport cab request 2 to BLR airport, state 4",
            1440,
            673
          ],
          [
            "as-cab-09",
            "Airport cab request 2 to BLR airport, state 5",
            1440,
            673
          ],
          [
            "as-cab-10",
            "Airport cab request 2 to BLR airport, state 6",
            1440,
            673
          ],
          [
            "as-cab-11",
            "Airport cab request 2 to BLR airport",
            1440,
            673
          ],
          [
            "as-cab-12",
            "Late night cab, step 1",
            1440,
            673
          ],
          [
            "as-cab-13",
            "Late night cab, step 2",
            1440,
            672
          ],
          [
            "as-cab-14",
            "Late night cab, step 3",
            1440,
            673
          ],
          [
            "as-cab-15",
            "Late night cab, step 4",
            1440,
            673
          ],
          [
            "as-cab-16",
            "Late night cab, step 5",
            1440,
            672
          ],
          [
            "as-cab-17",
            "Team lunch, step 1",
            1440,
            673
          ],
          [
            "as-cab-18",
            "Team lunch, step 2",
            1440,
            673
          ],
          [
            "as-cab-19",
            "Team lunch, step 3",
            1440,
            673
          ],
          [
            "as-cab-20",
            "Team lunch, state 1",
            1300,
            608
          ],
          [
            "as-cab-21",
            "Team lunch, state 2",
            1300,
            608
          ],
          [
            "as-cab-22",
            "Team lunch, state 3",
            1300,
            608
          ],
          [
            "as-cab-23",
            "Team lunch",
            1300,
            608
          ],
          [
            "as-cab-24",
            "Team outing, step 1",
            1440,
            673
          ],
          [
            "as-cab-25",
            "Team outing, step 2",
            1440,
            673
          ],
          [
            "as-cab-26",
            "Team outing, step 3",
            1440,
            673
          ],
          [
            "as-cab-27",
            "Weekend and holiday cab, step 2",
            1440,
            672
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Bus pass and shuttle agent (23)",
        "p": "Registering for a shuttle, checking bus routes, and the earlier drafts of the bus pass screens.",
        "img": [
          [
            "as-bus-01",
            "Bus pass and shuttle registration, step 1",
            1440,
            673
          ],
          [
            "as-bus-02",
            "Bus pass and shuttle registration, step 2",
            1440,
            673
          ],
          [
            "as-bus-03",
            "Bus pass and shuttle registration, step 3",
            1440,
            673
          ],
          [
            "as-bus-04",
            "Bus pass and shuttle registration, step 4",
            1440,
            673
          ],
          [
            "as-bus-05",
            "Bus pass and shuttle registration, step 5",
            1440,
            673
          ],
          [
            "as-bus-06",
            "Bus pass and shuttle registration, step 6",
            1440,
            673
          ],
          [
            "as-bus-07",
            "Bus pass and shuttle registration, step 7",
            1300,
            608
          ],
          [
            "as-bus-08",
            "Bus pass and shuttle registration, step 8",
            1300,
            608
          ],
          [
            "as-bus-09",
            "Bus pass and shuttle registration, step 9",
            1300,
            608
          ],
          [
            "as-bus-10",
            "Bus pass and shuttle registration, step 10",
            1300,
            608
          ],
          [
            "as-bus-11",
            "Bus pass and shuttle registration, step 11",
            1300,
            608
          ],
          [
            "as-bus-12",
            "Bus pass and shuttle registration, step 12",
            1300,
            608
          ],
          [
            "as-bus-13",
            "Bus pass and shuttle registration, step 13",
            1300,
            608
          ],
          [
            "as-bus-14",
            "Bus pass and shuttle registration, step 14",
            1300,
            608
          ],
          [
            "as-bus-15",
            "Bus pass and shuttle registration",
            1440,
            673
          ],
          [
            "as-bus-16",
            "Bus routes, state 1",
            1300,
            608
          ],
          [
            "as-bus-17",
            "Bus routes, state 2",
            1300,
            608
          ],
          [
            "as-bus-18",
            "Bus routes",
            1440,
            673
          ],
          [
            "as-bus-19",
            "Bus pass draft 1",
            1440,
            673
          ],
          [
            "as-bus-20",
            "Bus pass draft 2",
            1440,
            673
          ],
          [
            "as-bus-21",
            "Bus pass draft 3",
            1440,
            673
          ],
          [
            "as-bus-22",
            "Bus pass draft, state 1",
            1300,
            608
          ],
          [
            "as-bus-23",
            "Bus pass draft",
            1300,
            608
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Gym and wellbeing agents (14)",
        "p": "Gym registration for one person or a group, with and without attachments, deregistration, health check-ups and booking outdoor activity areas.",
        "img": [
          [
            "as-gym-01",
            "Gym deregistration",
            1440,
            673
          ],
          [
            "as-gym-02",
            "Gym group deregistration",
            1440,
            673
          ],
          [
            "as-gym-03",
            "Gym registration file attached",
            1440,
            673
          ],
          [
            "as-gym-04",
            "Gym registration",
            1440,
            673
          ],
          [
            "as-gym-05",
            "Gym registration group, step 2",
            1440,
            673
          ],
          [
            "as-gym-06",
            "Gym registration group, step 3",
            1440,
            673
          ],
          [
            "as-gym-07",
            "Gym registration group, step 4",
            1440,
            673
          ],
          [
            "as-gym-08",
            "Gym registration group, step 5",
            1440,
            673
          ],
          [
            "as-gym-09",
            "Gym registration group",
            1440,
            673
          ],
          [
            "as-gym-10",
            "Health check-up",
            1300,
            608
          ],
          [
            "as-gym-11",
            "Outdoor activity area booking, state 1",
            1300,
            605
          ],
          [
            "as-gym-12",
            "Outdoor activity area booking, state 2",
            1300,
            605
          ],
          [
            "as-gym-13",
            "Outdoor activity area booking, state 3",
            1300,
            605
          ],
          [
            "as-gym-14",
            "Outdoor activity area booking",
            1300,
            605
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "HR letter and leave agents (6)",
        "p": "Employment, address proof, no objection and correspondence letters, generic leave and special casual leave for women.",
        "img": [
          [
            "as-hr-01",
            "Generic leave",
            1300,
            605
          ],
          [
            "as-hr-02",
            "HR letter employment certificate",
            1440,
            673
          ],
          [
            "as-hr-03",
            "HR letter no objection certificate",
            1440,
            673
          ],
          [
            "as-hr-04",
            "HR letter office correspondence letter",
            1440,
            673
          ],
          [
            "as-hr-05",
            "HR letter (address proof)",
            1440,
            673
          ],
          [
            "as-hr-06",
            "Special CL for women",
            1300,
            605
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "IT agents (18)",
        "p": "Virtual machine requests, changes and decommissioning, data store provisioning, accessories, Mobi Connect and file transfer.",
        "img": [
          [
            "as-it-01",
            "Accessory request, state 1",
            1440,
            673
          ],
          [
            "as-it-02",
            "Accessory request",
            1440,
            673
          ],
          [
            "as-it-03",
            "Data store provisioning",
            1440,
            673
          ],
          [
            "as-it-04",
            "Data store provisioning",
            1440,
            673
          ],
          [
            "as-it-05",
            "File transfer, state 1",
            1300,
            608
          ],
          [
            "as-it-06",
            "File transfer, state 2",
            1300,
            608
          ],
          [
            "as-it-07",
            "File transfer, state 3",
            1300,
            608
          ],
          [
            "as-it-08",
            "File transfer",
            1300,
            608
          ],
          [
            "as-it-09",
            "Mobi connect",
            1440,
            673
          ],
          [
            "as-it-10",
            "Mobi connect",
            1440,
            673
          ],
          [
            "as-it-11",
            "VM request decommission, state 1",
            1440,
            673
          ],
          [
            "as-it-12",
            "VM request decommission",
            1440,
            673
          ],
          [
            "as-it-13",
            "VM request modification, state 1",
            1440,
            673
          ],
          [
            "as-it-14",
            "VM request modification",
            1440,
            673
          ],
          [
            "as-it-15",
            "VM request, state 1",
            1440,
            673
          ],
          [
            "as-it-16",
            "VM request, state 2",
            1440,
            673
          ],
          [
            "as-it-17",
            "VM request",
            1440,
            673
          ],
          [
            "as-it-18",
            "VM request",
            1440,
            673
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Discover agent (24)",
        "p": "Finding a teammate, a project or the members of a project, from the first search to the result.",
        "img": [
          [
            "as-disc-01",
            "Discover project member",
            1440,
            673
          ],
          [
            "as-disc-02",
            "Discover project member",
            1440,
            673
          ],
          [
            "as-disc-03",
            "Discover project",
            1440,
            673
          ],
          [
            "as-disc-04",
            "Discover project",
            1440,
            673
          ],
          [
            "as-disc-05",
            "Discover teammate, state 1",
            1300,
            607
          ],
          [
            "as-disc-06",
            "Discover teammate, state 2",
            1300,
            607
          ],
          [
            "as-disc-07",
            "Discover teammate, state 3",
            1300,
            608
          ],
          [
            "as-disc-08",
            "Discover teammate, state 4",
            1300,
            608
          ],
          [
            "as-disc-09",
            "Discover teammate, state 5",
            1300,
            608
          ],
          [
            "as-disc-10",
            "Discover teammate, state 6",
            1300,
            607
          ],
          [
            "as-disc-11",
            "Discover teammate, state 7",
            1440,
            681
          ],
          [
            "as-disc-12",
            "Discover teammate, state 8",
            1440,
            672
          ],
          [
            "as-disc-13",
            "Discover teammate, state 9",
            1440,
            672
          ],
          [
            "as-disc-14",
            "Discover teammate, state 10",
            1440,
            673
          ],
          [
            "as-disc-15",
            "Discover teammate, state 11",
            1440,
            673
          ],
          [
            "as-disc-16",
            "Discover teammate, state 12",
            1440,
            673
          ],
          [
            "as-disc-17",
            "Discover teammate, state 13",
            1440,
            673
          ],
          [
            "as-disc-18",
            "Discover teammate, state 14",
            1440,
            672
          ],
          [
            "as-disc-19",
            "Discover teammate",
            1300,
            615
          ],
          [
            "as-disc-20",
            "Discover teammate",
            1440,
            673
          ],
          [
            "as-disc-21",
            "Discover teammate search result",
            1440,
            673
          ],
          [
            "as-disc-22",
            "Discover teammate search result",
            1440,
            673
          ],
          [
            "as-disc-23",
            "Discover teammate search",
            1440,
            672
          ],
          [
            "as-disc-24",
            "Discover teammate search",
            1440,
            672
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Documents and summaries (12)",
        "p": "Uploading policy and information documents and getting a summary back.",
        "img": [
          [
            "as-docs-01",
            "Desktop",
            1440,
            985
          ],
          [
            "as-docs-02",
            "Document summary, state 1",
            1440,
            679
          ],
          [
            "as-docs-03",
            "Document summary, state 2",
            1440,
            679
          ],
          [
            "as-docs-04",
            "Document summary, state 3",
            1440,
            679
          ],
          [
            "as-docs-05",
            "Document summary",
            1440,
            679
          ],
          [
            "as-docs-06",
            "Document summarization-after upload",
            1440,
            1163
          ],
          [
            "as-docs-07",
            "Document summarization",
            1440,
            1031
          ],
          [
            "as-docs-08",
            "Document upload, state 1",
            1440,
            883
          ],
          [
            "as-docs-09",
            "Document upload",
            1440,
            883
          ],
          [
            "as-docs-10",
            "Summarize",
            1300,
            606
          ],
          [
            "as-docs-11",
            "Upload information documents",
            1440,
            883
          ],
          [
            "as-docs-12",
            "Upload policy information documents",
            1440,
            883
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Meetings and meeting rooms (34)",
        "p": "Booking rooms across floors, scheduling single and recurring meetings, rescheduling, reservation status and minutes of meeting.",
        "img": [
          [
            "as-meet-01",
            "Edit details, schedule meeting",
            1440,
            1340
          ],
          [
            "as-meet-02",
            "Landing meeting room, state 1",
            1440,
            1024
          ],
          [
            "as-meet-03",
            "Landing meeting room, state 2",
            1440,
            1024
          ],
          [
            "as-meet-04",
            "Landing meeting room, state 3",
            1440,
            1024
          ],
          [
            "as-meet-05",
            "Landing meeting room, state 4",
            1440,
            1024
          ],
          [
            "as-meet-06",
            "Landing meeting room, state 5",
            1440,
            1024
          ],
          [
            "as-meet-07",
            "Landing meeting room, state 6",
            1440,
            1024
          ],
          [
            "as-meet-08",
            "Landing meeting room, state 7",
            1440,
            1024
          ],
          [
            "as-meet-09",
            "Landing meeting room, state 8",
            1440,
            1024
          ],
          [
            "as-meet-10",
            "Landing meeting room",
            1440,
            1024
          ],
          [
            "as-meet-11",
            "Landing meeting room",
            1440,
            1024
          ],
          [
            "as-meet-12",
            "List of meeting, state 1",
            1440,
            681
          ],
          [
            "as-meet-13",
            "List of meeting, state 2",
            1440,
            681
          ],
          [
            "as-meet-14",
            "List of meeting, state 3",
            1440,
            681
          ],
          [
            "as-meet-15",
            "List of meeting",
            1440,
            681
          ],
          [
            "as-meet-16",
            "Meeting details pop up, state 1",
            1440,
            1024
          ],
          [
            "as-meet-17",
            "Meeting details pop up",
            1440,
            1024
          ],
          [
            "as-meet-18",
            "Meeting details pop up recurring, state 1",
            1440,
            1024
          ],
          [
            "as-meet-19",
            "Meeting details pop up recurring",
            1440,
            1024
          ],
          [
            "as-meet-20",
            "Meeting scheduled card, state 1",
            1440,
            671
          ],
          [
            "as-meet-21",
            "Meeting scheduled card",
            1440,
            671
          ],
          [
            "as-meet-22",
            "Meeting scheduled confirmation groups",
            1440,
            671
          ],
          [
            "as-meet-23",
            "My reservation status, state 1",
            1440,
            1024
          ],
          [
            "as-meet-24",
            "My reservation status",
            1440,
            1024
          ],
          [
            "as-meet-25",
            "Note, after all meeting is schedule, state 1",
            1440,
            1340
          ],
          [
            "as-meet-26",
            "Recurring, state 1",
            1440,
            1024
          ],
          [
            "as-meet-27",
            "Recurring",
            1440,
            1024
          ],
          [
            "as-meet-28",
            "Reschedule",
            1300,
            615
          ],
          [
            "as-meet-29",
            "Schedule meeting all floors selected, state 1",
            1440,
            1024
          ],
          [
            "as-meet-30",
            "Schedule meeting all floors selected",
            1440,
            1024
          ],
          [
            "as-meet-31",
            "Schedule meeting form new design",
            1440,
            681
          ],
          [
            "as-meet-32",
            "Schedule meeting",
            1440,
            1340
          ],
          [
            "as-meet-33",
            "Starting screen mo m",
            1440,
            1340
          ],
          [
            "as-meet-34",
            "Tooltips, mo m sent, notes taken",
            1440,
            1340
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Password manager (15)",
        "p": "Unlocking with a one-time password, including the error and resend states, then viewing, editing, copying, searching and deleting saved passwords.",
        "img": [
          [
            "as-pass-01",
            "Copied feedback",
            1440,
            1024
          ],
          [
            "as-pass-02",
            "Edit password",
            1440,
            1024
          ],
          [
            "as-pass-03",
            "Multi delete",
            1440,
            1024
          ],
          [
            "as-pass-04",
            "Password manager after entering right OTP",
            1440,
            1024
          ],
          [
            "as-pass-05",
            "Password manager landing, state 1",
            1440,
            1024
          ],
          [
            "as-pass-06",
            "Password manager landing",
            1440,
            1024
          ],
          [
            "as-pass-07",
            "Password manager multi delete",
            1440,
            1024
          ],
          [
            "as-pass-08",
            "Password manager OTP, error",
            1440,
            1024
          ],
          [
            "as-pass-09",
            "Password manager OTP, filled",
            1440,
            1024
          ],
          [
            "as-pass-10",
            "Password manager OTP, resent",
            1440,
            1024
          ],
          [
            "as-pass-11",
            "Password manager OTP",
            1440,
            1024
          ],
          [
            "as-pass-12",
            "Password manager pop up",
            1440,
            1340
          ],
          [
            "as-pass-13",
            "Password manager, state 1",
            1440,
            1340
          ],
          [
            "as-pass-14",
            "Password manager",
            1440,
            1024
          ],
          [
            "as-pass-15",
            "Search results",
            1440,
            1024
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Diary, to-dos and tasks (26)",
        "p": "The diary with its library, schedule and tasks, and to-dos from empty to assigned to many people.",
        "img": [
          [
            "as-diary-01",
            "Add to-do",
            1440,
            1340
          ],
          [
            "as-diary-03",
            "Diary library, state 1",
            1440,
            1024
          ],
          [
            "as-diary-04",
            "Diary library",
            1440,
            1024
          ],
          [
            "as-diary-05",
            "Diary landing screen, state 1",
            1440,
            765
          ],
          [
            "as-diary-06",
            "Diary landing screen",
            1280,
            680
          ],
          [
            "as-diary-07",
            "Diary schedule",
            1280,
            680
          ],
          [
            "as-diary-08",
            "Diary task",
            1280,
            680
          ],
          [
            "as-diary-09",
            "Diary to-do",
            1280,
            680
          ],
          [
            "as-diary-10",
            "Edit todos, state 1",
            1440,
            1340
          ],
          [
            "as-diary-11",
            "Edit todos, state 2",
            1440,
            1340
          ],
          [
            "as-diary-12",
            "Edit todos, state 3",
            1440,
            1340
          ],
          [
            "as-diary-13",
            "Edit todos, state 4",
            1440,
            1340
          ],
          [
            "as-diary-14",
            "Edit todos, state 5",
            1440,
            1340
          ],
          [
            "as-diary-15",
            "Edit todos, state 6",
            1440,
            1340
          ],
          [
            "as-diary-16",
            "Edit todos",
            1440,
            1340
          ],
          [
            "as-diary-17",
            "To-do overview",
            1440,
            1340
          ],
          [
            "as-diary-18",
            "Note, after all to-dos are assigned",
            1440,
            1340
          ],
          [
            "as-diary-19",
            "Task card",
            352,
            257
          ],
          [
            "as-diary-20",
            "Task overview",
            1440,
            1340
          ],
          [
            "as-diary-21",
            "To-do, edit",
            1440,
            1340
          ],
          [
            "as-diary-22",
            "To-do assigned to many",
            1440,
            1340
          ],
          [
            "as-diary-23",
            "To-dos view all add todo, state 1",
            1440,
            1340
          ],
          [
            "as-diary-24",
            "To-dos view all add todo",
            1440,
            1340
          ],
          [
            "as-diary-25",
            "To-do",
            1440,
            1340
          ],
          [
            "as-diary-26",
            "To-dos",
            1440,
            1340
          ],
          [
            "as-diary-27",
            "To-dos (empty)",
            1440,
            1340
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Side panels (12)",
        "p": "Quick actions, smart collections, broadcast messages and expiry reminders in the side panel.",
        "img": [
          [
            "as-side-01",
            "All screens",
            320,
            513
          ],
          [
            "as-side-02",
            "Broadcast message, state 1",
            642,
            1056
          ],
          [
            "as-side-03",
            "Broadcast message, choose department",
            642,
            1056
          ],
          [
            "as-side-04",
            "Broadcast message",
            642,
            1252
          ],
          [
            "as-side-05",
            "Expiry reminder, state 1",
            642,
            1252
          ],
          [
            "as-side-06",
            "Expiry reminder",
            642,
            1252
          ],
          [
            "as-side-07",
            "Landing page quick action",
            1440,
            1340
          ],
          [
            "as-side-08",
            "Quick action shared",
            320,
            924
          ],
          [
            "as-side-09",
            "Quick action smart collection, state 1",
            320,
            879
          ],
          [
            "as-side-10",
            "Quick action smart collection",
            320,
            879
          ],
          [
            "as-side-11",
            "Tooltip",
            231,
            152
          ],
          [
            "as-side-12",
            "Side panel",
            642,
            1252
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Approvals in place (8)",
        "p": "Approving or rejecting a request without leaving the page, with the success, rejection and retry messages.",
        "img": [
          [
            "as-appr-01",
            "Approval card",
            344,
            211
          ],
          [
            "as-appr-02",
            "Approval card, compact",
            358,
            181
          ],
          [
            "as-appr-03",
            "Approval confirmation over the workspace",
            1440,
            651
          ],
          [
            "as-appr-04",
            "Pending approval confirmation",
            1440,
            1340
          ],
          [
            "as-appr-05",
            "Pending approval rejection",
            1440,
            1340
          ],
          [
            "as-appr-06",
            "Pending approval rejected snackbar",
            1440,
            1340
          ],
          [
            "as-appr-07",
            "Pending approval success snackbar",
            1440,
            1340
          ],
          [
            "as-appr-08",
            "Pending approval try again snackbar",
            1440,
            1340
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Workflow workspace (11)",
        "p": "The workspace for pending and submitted requests, search, and the settings for delegating and acting on behalf of someone.",
        "img": [
          [
            "as-flow-01",
            "Workflow workspace, light theme",
            1440,
            960
          ],
          [
            "as-flow-02",
            "Workflow side panel",
            1440,
            783
          ],
          [
            "as-flow-03",
            "Workspace, state 1",
            1440,
            1131
          ],
          [
            "as-flow-04",
            "Workspace, state 2",
            1440,
            838
          ],
          [
            "as-flow-05",
            "Workspace-pending",
            1440,
            1101
          ],
          [
            "as-flow-06",
            "Workspace-search",
            1440,
            1034
          ],
          [
            "as-flow-07",
            "Workspace-settings-delegate, state 1",
            1440,
            1251
          ],
          [
            "as-flow-08",
            "Workspace-settings-delegate",
            1440,
            1251
          ],
          [
            "as-flow-09",
            "Workspace-settings-on behalf",
            1440,
            1251
          ],
          [
            "as-flow-10",
            "Workspace-submitted",
            1440,
            942
          ],
          [
            "as-flow-11",
            "Workspace",
            1440,
            941
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Leader dashboard (36)",
        "p": "Every state of the leader dashboard, including views for a few projects and for many.",
        "img": [
          [
            "as-lead-01",
            "Leader dashboard, state 1",
            1440,
            1238
          ],
          [
            "as-lead-02",
            "Leader dashboard, state 1",
            1440,
            1238
          ],
          [
            "as-lead-03",
            "Leader dashboard, state 2",
            1440,
            1238
          ],
          [
            "as-lead-04",
            "Leader dashboard, state 2",
            1440,
            1238
          ],
          [
            "as-lead-05",
            "Leader dashboard, state 3",
            1440,
            1238
          ],
          [
            "as-lead-06",
            "Leader dashboard, state 3",
            1440,
            1238
          ],
          [
            "as-lead-07",
            "Leader dashboard, state 4",
            1440,
            1238
          ],
          [
            "as-lead-08",
            "Leader dashboard, state 5",
            1440,
            1238
          ],
          [
            "as-lead-09",
            "Leader dashboard, state 6",
            1440,
            1238
          ],
          [
            "as-lead-10",
            "Leader dashboard, state 7",
            1440,
            1238
          ],
          [
            "as-lead-11",
            "Leader dashboard, state 8",
            1440,
            1238
          ],
          [
            "as-lead-12",
            "Leader dashboard, state 9",
            1440,
            1238
          ],
          [
            "as-lead-13",
            "Leader dashboard, state 10",
            1440,
            1238
          ],
          [
            "as-lead-14",
            "Leader dashboard, state 11",
            1440,
            1238
          ],
          [
            "as-lead-15",
            "Leader dashboard, state 12",
            1440,
            1238
          ],
          [
            "as-lead-16",
            "Leader dashboard, state 13",
            1440,
            1238
          ],
          [
            "as-lead-17",
            "Leader dashboard, state 14",
            1440,
            1238
          ],
          [
            "as-lead-18",
            "Leader dashboard, state 15",
            1440,
            1238
          ],
          [
            "as-lead-19",
            "Leader dashboard, state 16",
            1440,
            1238
          ],
          [
            "as-lead-20",
            "Leader dashboard, state 17",
            1440,
            1238
          ],
          [
            "as-lead-21",
            "Leader dashboard, state 18",
            1440,
            1238
          ],
          [
            "as-lead-22",
            "Leader dashboard, state 19",
            1440,
            1238
          ],
          [
            "as-lead-23",
            "Leader dashboard, state 20",
            1440,
            1238
          ],
          [
            "as-lead-24",
            "Leader dashboard, state 21",
            1440,
            1238
          ],
          [
            "as-lead-25",
            "Leader dashboard, state 22",
            1440,
            1238
          ],
          [
            "as-lead-26",
            "Leader dashboard, state 23",
            1440,
            1238
          ],
          [
            "as-lead-27",
            "Leader dashboard, state 24",
            1440,
            1238
          ],
          [
            "as-lead-28",
            "Leader dashboard, state 25",
            1440,
            1238
          ],
          [
            "as-lead-29",
            "Leader dashboard, state 26",
            1440,
            1238
          ],
          [
            "as-lead-30",
            "Leader dashboard, state 27",
            1440,
            1238
          ],
          [
            "as-lead-31",
            "Leader dashboard, state 28",
            1440,
            1238
          ],
          [
            "as-lead-32",
            "Leader dashboard, state 29",
            1440,
            1238
          ],
          [
            "as-lead-33",
            "Leader dashboard, state 30",
            1440,
            1238
          ],
          [
            "as-lead-34",
            "Leader dashboard, state 31",
            1440,
            1238
          ],
          [
            "as-lead-35",
            "Leader dashboard, limited projects",
            1440,
            1024
          ],
          [
            "as-lead-36",
            "Leader dashboard, many projects",
            1440,
            1024
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Manager, HR and PMO dashboards (14)",
        "p": "The PMO home page, HR cards and filters, manager skill management and the view all pages.",
        "img": [
          [
            "as-mgr-01",
            "Dashboard",
            1440,
            883
          ],
          [
            "as-mgr-02",
            "HR cards filter selection",
            1440,
            1238
          ],
          [
            "as-mgr-03",
            "Manager skill management",
            322,
            274
          ],
          [
            "as-mgr-04",
            "PMO home page, state 1",
            1440,
            1024
          ],
          [
            "as-mgr-05",
            "PMO home page, state 2",
            1440,
            1024
          ],
          [
            "as-mgr-06",
            "PMO home page, state 3",
            1440,
            1024
          ],
          [
            "as-mgr-07",
            "PMO home page, state 4",
            1440,
            1024
          ],
          [
            "as-mgr-08",
            "PMO home page",
            1440,
            1024
          ],
          [
            "as-mgr-09",
            "View all maternity, state 1",
            1440,
            1238
          ],
          [
            "as-mgr-10",
            "View all maternity, state 2",
            1440,
            1238
          ],
          [
            "as-mgr-11",
            "View all maternity",
            1440,
            1238
          ],
          [
            "as-mgr-12",
            "View all, state 1",
            1440,
            1168
          ],
          [
            "as-mgr-13",
            "View all, state 2",
            1440,
            1168
          ],
          [
            "as-mgr-14",
            "View all",
            1440,
            1168
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Widgets, cards and specs (39)",
        "p": "The widgets and cards the dashboards are built from, the PLM cards in each state, and a spec for the reminders card.",
        "img": [
          [
            "as-chat-05",
            "PLM card flagship PLM data engineering, no chat, state 1",
            322,
            597
          ],
          [
            "as-chat-06",
            "PLM card flagship PLM data engineering, no chat, state 2",
            322,
            751
          ],
          [
            "as-chat-07",
            "PLM card flagship PLM data engineering, no chat, state 3",
            322,
            801
          ],
          [
            "as-chat-08",
            "PLM card flagship PLM data engineering, no chat, state 4",
            322,
            364
          ],
          [
            "as-chat-09",
            "PLM card flagship PLM data engineering, no chat",
            322,
            684
          ],
          [
            "as-wid-27",
            "PLM card-manager overview(filter)",
            322,
            839
          ],
          [
            "as-wid-28",
            "PLM card-manager overview, state 1",
            322,
            597
          ],
          [
            "as-wid-29",
            "PLM card-manager overview, state 2",
            322,
            780
          ],
          [
            "as-wid-30",
            "PLM card-manager overview, state 3",
            322,
            364
          ],
          [
            "as-wid-31",
            "PLM card-manager overview, state 4",
            322,
            364
          ],
          [
            "as-wid-32",
            "PLM card-manager overview, state 5",
            322,
            364
          ],
          [
            "as-wid-33",
            "PLM card-manager overview",
            322,
            684
          ],
          [
            "as-idea-05",
            "Reminders card spec: spacing and anatomy",
            1440,
            1592
          ],
          [
            "as-wid-01",
            "Dashboard widget 14",
            722,
            75
          ],
          [
            "as-wid-02",
            "Dashboard widget 15",
            1328,
            75
          ],
          [
            "as-wid-03",
            "Dashboard widget 16",
            1440,
            950
          ],
          [
            "as-wid-04",
            "Dashboard widget 17",
            334,
            200
          ],
          [
            "as-wid-05",
            "Dashboard widget 18",
            517,
            512
          ],
          [
            "as-wid-06",
            "Dashboard widget 19",
            523,
            512
          ],
          [
            "as-wid-07",
            "Dashboard widget 20",
            325,
            164
          ],
          [
            "as-wid-08",
            "Dashboard widget 21",
            334,
            226
          ],
          [
            "as-wid-09",
            "Dashboard widget 22",
            1387,
            2180
          ],
          [
            "as-wid-10",
            "Dashboard widget 23",
            1336,
            1556
          ],
          [
            "as-wid-11",
            "Dashboard widget 24",
            1336,
            1216
          ],
          [
            "as-wid-12",
            "Dashboard widget 25",
            1050,
            840
          ],
          [
            "as-wid-13",
            "Dashboard widget 26",
            525,
            429
          ],
          [
            "as-wid-14",
            "Dashboard widget 27",
            334,
            339
          ],
          [
            "as-wid-15",
            "Dashboard widget 28",
            1440,
            1407
          ],
          [
            "as-wid-16",
            "Dashboard widget 29",
            855,
            303
          ],
          [
            "as-wid-17",
            "Dashboard widget 30",
            336,
            236
          ],
          [
            "as-wid-18",
            "Dashboard widget 31",
            1344,
            944
          ],
          [
            "as-wid-19",
            "Dashboard widget 32",
            1050,
            840
          ],
          [
            "as-wid-20",
            "Dashboard widget 33",
            1050,
            840
          ],
          [
            "as-wid-21",
            "Dashboard widget 34",
            1050,
            884
          ],
          [
            "as-wid-22",
            "Dashboard widget 35",
            1336,
            1216
          ],
          [
            "as-wid-23",
            "Dashboard widget 36",
            1440,
            1407
          ],
          [
            "as-wid-24",
            "Dashboard widget 37",
            1440,
            844
          ],
          [
            "as-wid-25",
            "Dashboard widget 38",
            1050,
            909
          ],
          [
            "as-wid-26",
            "Dashboard widget 39",
            1050,
            884
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Admin and policy tools (14)",
        "p": "The admin dashboard, creating an admin, the policy modification system, the menu page and supporting tables and dialogs.",
        "img": [
          [
            "as-admin-01",
            "Analysis list table",
            1440,
            842
          ],
          [
            "as-admin-02",
            "Admin dashboard, state 1",
            1440,
            946
          ],
          [
            "as-admin-03",
            "Admin dashboard, state 2",
            1440,
            922
          ],
          [
            "as-admin-04",
            "Admin dashboard, state 3",
            1440,
            922
          ],
          [
            "as-admin-05",
            "Admin dashboard, state 4",
            1440,
            966
          ],
          [
            "as-admin-06",
            "Admin dashboard, state 5",
            1440,
            1128
          ],
          [
            "as-admin-07",
            "Admin dashboard",
            1440,
            726
          ],
          [
            "as-admin-08",
            "Create new admin",
            805,
            494
          ],
          [
            "as-admin-10",
            "Share card to a portal",
            1281,
            661
          ],
          [
            "as-admin-11",
            "Menu page search and card action buttons",
            1440,
            1024
          ],
          [
            "as-admin-12",
            "Policy modification system, state 1",
            1440,
            1199
          ],
          [
            "as-admin-13",
            "Policy modification system, state 2",
            1440,
            980
          ],
          [
            "as-admin-14",
            "Policy modification system, state 3",
            1440,
            980
          ],
          [
            "as-admin-15",
            "Policy modification system",
            1440,
            980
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
    app: ["https://manojkandan20-ahara--android.expo.app", "Get the Android app"],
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
    app: ["https://yatra-explorer.vercel.app/android.html", "Get the Android app"],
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
  remainder: {
    name: "Remainder",
    title: "Remainder: catch things before they expire, renew or fall due",
    lead: "A phone app that keeps bills, free trials, food, documents and appointments in one list. You add something by typing one line, and it reminds you in time to act.",
    facts: [
      ["Role", "Designer and builder"],
      ["Platform", "Android, built with React Native and Expo"],
      ["Languages", "English, Spanish, Portuguese, French, German, Hindi, Indonesian"],
      ["Model", "Free for up to 12 items, with a Plus plan"],
    ],
    live: ["https://github.com/manojkandan20/Remainder/releases/latest", "Download for Android"],
    hero: ["remainder", "Money, the main list and ready-made reminders"],
    sections: [
      {
        stage: "Discover",
        h: "The problem: most things we forget have a date on them",
        p: "The trial that turns into a charge. The bill. The curd at the back of the fridge. The passport you only check at the airport. Each one lives in a different place, and none of them warns you early enough.",
      },
      {
        stage: "Discover",
        h: "Who it is for",
        p: "The app is for anyone whose week is full of small dates. The features cover three common situations.",
        cols: [
          ["Paying for subscriptions","Wants to know before a trial turns into a charge, and what everything costs over a year."],
          ["Running a home","Has bills, food in the fridge, a water filter to change and birthdays to remember."],
          ["Keeping papers and health in order","Needs early notice for a passport, and exact times for medicine and appointments."],
        ],
      },
      {
        stage: "Define",
        h: "Design goals",
        cols: [
          ["Adding takes one line", "Type it the way you would say it. The app works out the date, price and type."],
          ["One reminder a day", "A single daily message, sent only on days when something needs you. Items with a time get their own alert."],
          ["Early enough to act", "Documents warn 60 days ahead. Bills and trials warn 3 days ahead."],
          ["Private by default", "The list stays on the phone. No account, no ads and no tracking."],
        ],
      },
      {
        stage: "Define",
        h: "User flow: add, remind, act",
        p: "Every item follows the same three steps. The flow has one rule: never ask a question the typed line already answered.",
        steps: ["Add: type a line and check the preview. If the date is missing, pick one with a tap.","Remind: one daily message covers everything due. Items with a time also get their own alert.","Act: finish or snooze from the notification or the list. Repeating items move to their next date by themselves."],
        img: [["remainder-flow","User flow from typing a line to finishing the item",1400,641]],
      },
      {
        stage: "Define",
        h: "App structure",
        p: "Three tabs keep the app small. The list answers what needs doing, Money answers what it costs, and Settings holds everything set once.",
        img: [["remainder-ia","What sits under each tab",1400,847]],
      },
      {
        stage: "Design",
        h: "Wireframes",
        p: "The wireframes show the layout without colour, so the order of information is easy to judge. The numbers mark the main decisions.",
        cols: [
          ["My list","1. A plain sentence says how much needs doing. 2. The week strip shows busy days. 3. Items are grouped by how soon they are due. 4. The add line stays at the bottom, within reach of the thumb."],
          ["Adding","1. The preview sits right above the text field, so mistakes are seen before saving. 2. One field replaces a form."],
          ["Acting","1. The row opens in place, so the list is never lost. 2. The buttons fit the type of item, such as cancel or keep. 3. Undo appears after each action."],
          ["Money","1. This month comes first, against your limit. 2. Price rises are called out. 3. The months ahead show what is coming."],
        ],
        img: [["remainder-wire-list","My list",600,1298],["remainder-wire-add","Adding by typing one line",600,1298],["remainder-wire-act","Opening an item to act on it",600,1298],["remainder-wire-money","Money",600,1298]],
      },
      {
        stage: "Design",
        h: "Type one line",
        p: "“Gym 799 monthly on 5” becomes a subscription with a price, a date and a repeat. A preview above the keyboard shows what the app understood before anything is saved, and one tap opens the full form.",
        img: [
          ["remainder-empty", "The first screen offers examples to tap", 600, 1298],
          ["remainder-type", "The typed line, understood before saving", 600, 1298],
          ["remainder-item", "The full form, for anything the line left out", 600, 1298],
        ],
      },
      {
        stage: "Design",
        h: "Day dots",
        p: "Commercial kitchens put a coloured sticker on food for each day of the week. Remainder borrows the idea: every weekday has its own colour, used in the week strip and on every row. The day and date are always written too, so colour is never the only cue.",
        img: [
          ["remainder-home", "The week at a glance, then the list", 600, 1298],
          ["remainder-dark", "The same list in the dark theme", 600, 1298],
        ],
      },
      {
        stage: "Design",
        h: "Reminders that stay quiet",
        p: "Too many alerts get ignored, so the app follows clear rules about when not to interrupt.",
        cols: [
          ["One message, most urgent first","Everything due is grouped into a single daily message. Days with nothing due stay silent."],
          ["Notice that fits the item","Documents start 60 days ahead, medicines 14, birthdays 7, bills and trials 3, and food 2."],
          ["No double alerts","A daily pill has its own alert, so it stays out of the morning message."],
          ["Safe buttons","Notifications offer simple answers such as paid or done. Cancelling something needs the app."],
        ],
      },
      {
        stage: "Design",
        h: "Money and everyday reminders",
        p: "Money shows this month against a limit you set, the next six months, price rises, and what cancelling has saved. For people who don't know where to start, 36 ready-made reminders cover health, bills, home, family, vehicle and documents.",
        img: [
          ["remainder-money", "This month, price rises and the months ahead", 600, 1298],
          ["remainder-ideas", "Ready-made reminders to add in a tap", 600, 1298],
        ],
      },
      {
        stage: "Design",
        h: "Language, access and privacy",
        p: "Typing, reminders and every screen work in seven languages. The app can lock with a fingerprint, face or PIN, and can hide names in notifications.",
        img: [
          ["remainder-hindi", "The list in Hindi", 600, 1298],
          ["remainder-settings", "Reminder time, app lock and language", 600, 1298],
        ],
      },
      {
        stage: "Design",
        h: "Accessibility",
        p: "Accessibility rules are built into the shared components, so every screen gets them.",
        cols: [
          ["Contrast","Text meets 4.5:1 and control outlines meet 3:1, in light and dark themes."],
          ["Touch and keyboard","Every control is at least 48 points high and shows a clear focus ring."],
          ["Larger text","Most text follows the phone’s font size, up to twice the normal size."],
          ["Screen readers","An item can be finished straight from its row, and Undo waits until it is dismissed."],
        ],
      },
      {
        stage: "Deliver",
        h: "Testing",
        p: "The app has 120 automated tests, and they run on GitHub before every release. They check the rules behind the design, not only the code.",
        list: ["Typed lines are read correctly in all seven languages","Reminders are grouped, on time and never sent twice","Colour contrast passes in both themes","A bill can’t be paid twice from an old notification","A damaged backup is refused instead of loaded"],
      },
      {
        stage: "Deliver",
        h: "What shipped, and what comes next",
        p: "Version 1.2.0 is built for Android. It can be downloaded from GitHub.",
        cols: [
          ["Next: Google Play", "Publish the app on the Play Store."],
          ["Next: usability test", "Watch five to eight people add and finish items, and time how long a first reminder takes."],
          ["Next: native speakers", "Have each translation checked by someone who speaks the language."],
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
  pangat: {
    "name": "Pangat",
    "title": "Pangat: surplus food from kitchens, collected for ashrams and shelters",
    "lead": "Restaurants, canteens and wedding halls list the food they have left. Ashrams, children's homes and shelters nearby accept it, collect it and say how many people ate. The app won't list food that is past its safe time.",
    "facts": [
      [
        "Role",
        "Designer and builder"
      ],
      [
        "Platform",
        "Web app and Android"
      ],
      [
        "Languages",
        "English"
      ],
      [
        "Model",
        "Free to give and receive, with a plan for businesses"
      ]
    ],
    "live": [
      "https://pangat-food.vercel.app",
      "Open Pangat"
    ],
    "hero": [
      "pangat",
      "Food nearby, the handover code and the kitchen waste diary"
    ],
    "sections": [
      {
        "stage": "Discover",
        "h": "The problem: good food is left over, and time runs out",
        "p": [
          "A wedding hall finishes service with 80 meals untouched. An ashram two kilometres away is about to cook. The hall doesn't know who could take the food, whether it is still safe, or who would be blamed if someone fell ill. Throwing it away is quicker.",
          "A pangat is a row of people sitting down to eat together. The app is named after that row, and its logo is three plates side by side."
        ]
      },
      {
        "stage": "Discover",
        "h": "Desk research",
        "p": "This project started with published reports and a review of existing services. No interviews have been done yet, so what donors and ashrams feel is still an assumption to test. The figures are from the <a href=\"https://www.unep.org/resources/publication/food-waste-index-report-2024\">UNEP Food Waste Index 2024</a>.",
        "cols": [
          [
            "1.05 billion tonnes",
            "Food wasted in 2022 by homes, shops and food service."
          ],
          [
            "290 million tonnes",
            "The part that came from food service."
          ],
          [
            "783 million people",
            "Affected by hunger, according to the same report."
          ]
        ],
        "table": [
          [
            "Type of service",
            "What it does well",
            "What it leaves open"
          ],
          [
            "Discount apps, such as Too Good To Go",
            "Sell surplus quickly to nearby shoppers",
            "The food goes to people who can pay"
          ],
          [
            "Business donation services, such as Goodr and Copia",
            "Arrange pickups and give reports to companies",
            "Built around businesses in the United States"
          ],
          [
            "Kitchen measuring tools, such as Winnow and Leanpath",
            "Show kitchens what they waste, and why",
            "Measuring is the main job, not handing food over"
          ],
          [
            "Volunteer groups, such as Robin Hood Army",
            "Bring trust and people who can carry food",
            "Depend on volunteers being free at the right time"
          ]
        ]
      },
      {
        "stage": "Discover",
        "h": "Who it is for",
        "cols": [
          [
            "The kitchen",
            "A restaurant, canteen, hotel or caterer at the end of a shift. Hands are busy, and the food has to go tonight."
          ],
          [
            "The ashram",
            "An ashram, children's home, old age home or shelter that plans meals for a known number of people, with its own diet rules."
          ],
          [
            "The company office",
            "Needs figures for a sustainability report and proof of where the food went. This is the part that can pay."
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "Design goals",
        "cols": [
          [
            "Safe before fast",
            "The app works out the eat-by time and refuses food that is past it."
          ],
          [
            "Quick at the end of a shift",
            "One short form, with taps in place of typing where possible, and food given often already filled in."
          ],
          [
            "Trust on both sides",
            "Ashrams are checked before they can accept. Phone numbers are shared only after a match."
          ],
          [
            "Close the loop",
            "Every handover ends with the number of people who ate."
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "Service map: what each side does, and what a donor may worry about",
        "p": "Each step answers one worry. The worries are assumptions from desk research, shown with dashed lines until interviews confirm them.",
        "img": [
          [
            "pangat-blueprint",
            "Six steps, from food being left to a report",
            1400,
            707
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "User flow: list, collect, close the loop",
        "p": "The flow crosses between two people who have never met. The 4-digit code is the point where they meet.",
        "steps": [
          "List: the donor says what the food is, how it was kept and when it was cooked. The app checks that it is still safe.",
          "Collect: the first ashram to accept sees the address and phone number, says who is coming, and enters the code at the door.",
          "Close the loop: the ashram says how many people ate. The donor sees it, and the record is filed."
        ],
        "img": [
          [
            "pangat-flow",
            "User flow for the donor and the ashram",
            1400,
            674
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "App structure",
        "p": "Donors and ashrams see different tabs, so neither has to look past screens meant for the other.",
        "img": [
          [
            "pangat-ia",
            "What sits under each tab, for each kind of person",
            1400,
            751
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Wireframes",
        "p": "The wireframes show the layout without colour, so the order of information is easy to judge. The numbers mark the main decisions.",
        "cols": [
          [
            "Donor home",
            "1. Giving food comes first. 2. Time left is written in words. 3. Four steps show where the food is. 4. The code sits on the card, ready to read out. 5. One tap calls the person collecting."
          ],
          [
            "Give food",
            "1. How it was kept sets the safe time. 2. Quick answers save typing a time. 3. The result appears before the form is sent. 4. The donor confirms the food was never served on a plate."
          ],
          [
            "Food nearby",
            "1. The amount comes first, because it decides whether a trip is worth it. 2. Then the time left. 3. Then the distance. 4. Accept is on the card, with no extra screen."
          ],
          [
            "Kitchen waste",
            "1. Weight and cost sit together. 2. Reasons are ranked. 3. One suggestion, for the biggest reason only."
          ]
        ],
        "img": [
          [
            "pangat-wire-home",
            "Donor home",
            600,
            1298
          ],
          [
            "pangat-wire-give",
            "Give food",
            600,
            1298
          ],
          [
            "pangat-wire-near",
            "Food nearby",
            600,
            1298
          ],
          [
            "pangat-wire-waste",
            "Kitchen waste",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "The safety check",
        "p": [
          "Kept hot, food has four hours from cooking. In the fridge it has 24, and at room temperature two. Sealed packets run to their expiry date. Inside the limit the form shows an eat-by time. Past it, the food can't be listed.",
          "The limits are cautious working values. A food safety professional still has to approve them."
        ],
        "img": [
          [
            "pangat-give",
            "What the food is and how much",
            600,
            1298
          ],
          [
            "pangat-safe",
            "Inside the limit, with the eat-by time",
            600,
            1298
          ],
          [
            "pangat-unsafe",
            "Past the limit, so it can't be listed",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "From match to handover",
        "p": "The ashram sees only food that suits its diet rules. After accepting, both sides see each other's name and number, and the code proves that the right person has come.",
        "img": [
          [
            "pangat-near",
            "Food nearby, for an ashram",
            600,
            1298
          ],
          [
            "pangat-code",
            "The code, on the donor's screen",
            600,
            1298
          ],
          [
            "pangat-pickup",
            "Address, directions and who is coming",
            600,
            1298
          ],
          [
            "pangat-collect",
            "Entering the code at the door",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "For the food business",
        "p": "Giving food away helps after the fact. The waste diary helps a kitchen cook less of what it throws away. The handover note keeps the time, temperature and names for each donation.",
        "img": [
          [
            "pangat-waste",
            "What was wasted, why, and what to change first",
            600,
            1298
          ],
          [
            "pangat-note",
            "The record of one handover",
            600,
            1298
          ],
          [
            "pangat-invite",
            "Restaurants nearby to invite. Sample places shown",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Design system: colour",
        "p": "The palette comes from an Indian kitchen: steel plates, brinjal, turmeric, banana leaf and chilli. Green and red are kept for safe and unsafe. The main text pairs in both themes pass the 4.5:1 contrast needed for WCAG AA.",
        "img": [
          [
            "pangat-ds-colour",
            "Colours, their jobs and their contrast",
            1400,
            788
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Design system: type",
        "p": "Anek Latin can change its width as well as its weight. Headings are narrow, so long food names fit on a phone. Reading text keeps its full width.",
        "img": [
          [
            "pangat-ds-type",
            "Type styles and the three text sizes",
            1400,
            786
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Design system: components",
        "p": "The row of plates is the part people should remember. It shows the size of a donation at a glance, one plate for every ten meals, next to the number.",
        "img": [
          [
            "pangat-ds-parts",
            "Buttons, fields, plates, progress, code and safety result",
            1400,
            870
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Accessibility",
        "p": "The app was designed for a noisy kitchen, wet hands, bright light and older eyes. The same choices help people who use a screen reader or a keyboard.",
        "list": [
          "Text comes in three sizes. The largest was checked on a screen 320 pixels wide.",
          "Light and dark themes follow the phone, or can be set in the app.",
          "Colour never carries meaning alone. Diet marks, steps and safety results also use words and shapes.",
          "A form with mistakes lists them at the top, and each one links to its field.",
          "Every step can be done with a keyboard, and the focus ring is easy to see."
        ],
        "img": [
          [
            "pangat-dark",
            "Dark theme",
            600,
            1298
          ],
          [
            "pangat-large",
            "The largest text size",
            600,
            1298
          ],
          [
            "pangat-errors",
            "Mistakes listed at the top of the form",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "Testing so far",
        "p": "The checks so far are technical. Nobody outside the project has tested it yet.",
        "cols": [
          [
            "Full walkthrough",
            "A script joins as a donor and an ashram, lists food, collects it with the code and reads the record. It passes from start to finish."
          ],
          [
            "Accessibility checks",
            "Automatic checks in light, dark and largest text, plus keyboard use on four screens, found no open issues."
          ],
          [
            "What the checks changed",
            "A message covered the main button. Large text overflowed on small phones. The time field had no focus ring. All three are fixed."
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "What shipped, and what comes next",
        "p": "The web app is live and open to join, and an Android version is built. No kitchens or ashrams have used it yet, so there are no real donations to report.",
        "cols": [
          [
            "Next: interviews",
            "Talk to kitchens and ashrams in one city, and test the worries in the service map."
          ],
          [
            "Next: usability test",
            "Watch five to eight people list and collect food, and time how long a listing takes."
          ],
          [
            "Next: a small pilot",
            "Open to a few kitchens and ashrams, with safety limits approved by a professional."
          ],
          [
            "What to measure",
            "Share of listed meals that are eaten, time from listing to accepting, and problems reported."
          ]
        ]
      }
    ]
  },
  kuyil: {
    "name": "Kuyil",
    "title": "Kuyil: a small music player with a click wheel and Chikku, a dancing bird",
    "lead": "A music player for Android and iPhone that works with one thumb. Turn the wheel to find a song and press the middle to play it. It has live radio, free live TV channels from A to Z, kids' songs in nine languages, free songs in many languages, sound that stays even and fits the place, saved songs play without internet, Chikku the bird dances to the mood of the music and announces one new song a day, friends can play Antakshari, friends can listen together, singers can practise swaras with a tanpura, Right now picks happy songs for the weather in your city, and it learns your day without anything leaving the phone.",
    "facts": [
      [
        "Role",
        "Designer and builder"
      ],
      [
        "Platform",
        "Android app, and a web app for iPhone"
      ],
      [
        "Languages",
        "English, Hindi, Kannada, Tamil, Telugu"
      ],
      [
        "Model",
        "Free, with no ads and no account"
      ]
    ],
    "live": [
      "https://kuyil-music.vercel.app",
      "Get Kuyil for Android"
    ],
    "app": [
      "https://kuyil-music.vercel.app/app/",
      "Open on iPhone"
    ],
    "hero": [
      "kuyil",
      "The AI DJ, the home screen with the day's song, and the Tamil interface at night"
    ],
    "sections": [
      {
        "stage": "Discover",
        "h": "The problem: too much on screen for one simple wish",
        "p": [
          "Someone on a night bus wants soft Tamil songs. The signal comes and goes. A typical music app opens on rows of covers, offers a plan, and expects a search. The older the listener or the weaker the signal, the longer it takes to hear anything.",
          "Kuyil is the Tamil name for the koel, the bird whose call people in India know from early summer mornings. It gave the app its name, its colours and its voice."
        ]
      },
      {
        "stage": "Discover",
        "h": "Desk research",
        "p": "This project started with a review of familiar ways to listen. No interviews have been done yet, so what listeners want is still an assumption to test.",
        "table": [
          [
            "Way to listen",
            "What it does well",
            "What it leaves open"
          ],
          [
            "Streaming apps",
            "Almost every song, and good suggestions",
            "Busy screens, and saving songs usually needs a paid plan"
          ],
          [
            "Radio apps",
            "Something is playing in seconds",
            "Nothing works without internet"
          ],
          [
            "The click-wheel players of the 2000s",
            "One control for everything, used without looking closely",
            "Songs had to be copied from a computer"
          ]
        ]
      },
      {
        "stage": "Discover",
        "h": "Who it is for",
        "cols": [
          [
            "The traveller",
            "Has patchy signal and one free hand. Wants songs saved before the trip."
          ],
          [
            "The parent at home",
            "Reads Tamil or Kannada more easily than English. Wants devotional or old songs without searching."
          ],
          [
            "The curious listener",
            "Wants to know what is new this week, in one line and not a feed."
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "Design goals",
        "cols": [
          [
            "One control",
            "The wheel moves, chooses and sets the volume. Touch works everywhere too."
          ],
          [
            "Your language first",
            "The interface and the music each have their own language setting."
          ],
          [
            "Offline is normal",
            "Saved songs are a main menu item. When the signal goes, the app offers what still plays."
          ],
          [
            "News, not noise",
            "One song a day from the bird. Notifications stay off until someone turns them on."
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "User flow: find, keep, hear what is new",
        "p": "Three short paths cover the main reasons to open the app. Each has one decision, and both answers lead to music.",
        "steps": [
          "Find: turn the wheel to a list, or tell the DJ what you feel like.",
          "Keep: save one song, or the next ten in a language, while there is internet.",
          "Hear what is new: the bird names a song, and a tap opens the chart."
        ],
        "img": [
          [
            "kuyil-flow",
            "User flow for finding, saving and discovering music",
            1400,
            637
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "App structure",
        "p": "Ten items sit on the first screen, in the order they are likely to be needed. Most music is two or three steps away.",
        "img": [
          [
            "kuyil-ia",
            "Everything in the menu, and what is always within reach",
            1400,
            684
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Wireframes",
        "p": "The screen and the wheel share the phone. The wireframes settle how much room each gets before any colour is chosen. The numbers mark the main decisions.",
        "cols": [
          [
            "Home",
            "1. The bird sits inside the menu, so it never covers a button. 2. The AI DJ is near the top. 3. The chosen row is solid. 4. The wheel stays in the thumb's reach. 5. The middle button opens the row."
          ],
          [
            "AI DJ",
            "1. A sentence is enough. 2. One switch: radio or full songs. 3. A choice for right now, for people who don't want to choose. 4. Moods for a quick start."
          ],
          [
            "Now playing",
            "1. The name is larger than the cover. 2. Time played and time left. 3. Four actions only. 4. Here the wheel sets the volume. 5. The middle button likes the song."
          ],
          [
            "Full songs",
            "1. Ten songs can be saved in one press. 2. A tick means it plays offline. 3. Progress shows as a number. 4. The arrow saves one song."
          ]
        ],
        "img": [
          [
            "kuyil-wire-home",
            "Home",
            600,
            1298
          ],
          [
            "kuyil-wire-dj",
            "AI DJ",
            600,
            1298
          ],
          [
            "kuyil-wire-now",
            "Now playing",
            600,
            1298
          ],
          [
            "kuyil-wire-offline",
            "Full songs",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "The click wheel",
        "p": "The wheel had to feel physical on flat glass. Each step gives a short vibration, and a turn never counts as a press by mistake.",
        "img": [
          [
            "kuyil-wheel",
            "What each part of the wheel does",
            1400,
            528
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "The singing bird",
        "p": [
          "On the first day the bird explains the wheel. After that it sings one new or trending song a day, in the listener's language. A tap opens the whole list.",
          "The names come from a public chart. The songs in that chart are under copyright, so the app opens them in YouTube Music and doesn't play copies."
        ],
        "img": [
          [
            "kuyil-bird",
            "The bird listening, singing and at night",
            1400,
            400
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "What is new, once a day",
        "p": "The first screen teaches one gesture. The next shows the day's song above the menu. A tap opens the chart, with a label on songs that came out in the last 60 days.",
        "img": [
          [
            "kuyil-first",
            "The first visit",
            600,
            1298
          ],
          [
            "kuyil-home",
            "The day's song",
            600,
            1298
          ],
          [
            "kuyil-trend",
            "Trending songs",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Listening, with help from AI",
        "p": "“Soft Tamil songs for a night drive” becomes a language and a mood. The phone matches them to stations and songs, and learns from likes and skips without sending them anywhere. A larger AI model can read harder requests, and that part is built but not switched on yet.",
        "img": [
          [
            "kuyil-dj",
            "Ask in words, or pick a mood",
            600,
            1298
          ],
          [
            "kuyil-now",
            "Now playing",
            600,
            1298
          ],
          [
            "kuyil-languages",
            "Songs by language, each in its own script",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Offline songs",
        "p": "561 full songs with open licences can be played and saved, and each one links to its licence. Songs already on the phone play too. With no signal, the DJ mixes from what is saved.",
        "img": [
          [
            "kuyil-offline",
            "Saved songs",
            600,
            1298
          ],
          [
            "kuyil-finish",
            "Six colours for the player",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.4: a classic player, a dancing peacock",
        "p": "People asked for the look of the old click-wheel players. The screen grew and the wheel shrank. Home splits in two, with the menu on the left and the cover of what is playing on the right. Now playing puts a big cover in the middle, and one button turns it into bars that move with the music. The bird became a peacock: it perches only where it covers nothing, beside the wheel or in its nest on the home screen, and opens its fan and dances while music plays.",
        "img": [
          [
            "kuyil-v14-home",
            "Home: the menu, and the cover of what is playing",
            600,
            1298
          ],
          [
            "kuyil-v14-now",
            "Now playing, with a big cover",
            600,
            1298
          ],
          [
            "kuyil-v14-viz",
            "The cover turned into a visualizer",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Live radio or a full song?",
        "p": "Listeners could not tell a radio station from a song they could save. Now every row says Radio or Song, and a list that has both shows them under two headings that explain the difference: radio plays what is on air now, a song plays from the start and can be saved. Tamil hits run from the 1960s to today, each list checked against a public song catalogue.",
        "img": [
          [
            "kuyil-v14-kinds",
            "Radio and songs, under their own headings",
            600,
            1298
          ],
          [
            "kuyil-v14-eras",
            "Tamil hits from the 60s to now",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Devotional songs with no internet, and listening together",
        "p": "Seven devotional recordings, all public domain or openly licensed, now come inside the app, so they play with no signal. Listen together lets one phone start a room; friends join with a six-letter code or a link and hear the same song at the same moment, each on their own phone. Songs that are only on a phone are never sent.",
        "img": [
          [
            "kuyil-v14-devo",
            "Devotional songs inside the app",
            600,
            1298
          ],
          [
            "kuyil-v14-room",
            "A room: the code, who is listening",
            600,
            1298
          ],
          [
            "kuyil-v14-guest",
            "A friend in the room, in Tamil",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Everything it does, in one place",
        "p": "Kuyil grew one request at a time, so the home menu was sorted again by what people do most: find, listen, keep, share and make. Search stays near the top, and new things go lower down so nothing anyone has learned moves.",
        "cols": [
          [
            "Find",
            "Pick a language and it plays at once. Search with filters, ask by voice or by mood, Tamil hits from the 60s to now, Yanni, and trending songs."
          ],
          [
            "Listen",
            "Live radio, live TV and full songs, told apart on every row. A 10-band equaliser, Smart sound, even volume, a visualizer that follows the song, a sleep timer and lock-screen controls."
          ],
          [
            "Keep",
            "Save songs for no internet, play the songs already on the phone, and seven devotional recordings that come inside the app."
          ],
          [
            "Share",
            "Send a song over Bluetooth or Nearby Share, open music files from other apps, and listen together with friends in a room."
          ],
          [
            "Make",
            "Sing with music: record a voice, and the phone adds music that fits the tune."
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.5: Now playing, like the classic player",
        "p": "People said the middle of Now playing felt crowded. It now follows the classic player they asked for: the cover on the left; the title, singer, language, liked and '6 of 14' on the right; then a wide time bar with the time gone and the time left. Things used less often moved behind one More options button. The words got bigger and the time bar thicker, so it is easy to read and to drag with a thumb. A small bars badge on the cover shows that tapping it turns the cover into a visualizer.",
        "img": [
          [
            "kuyil-v15-now",
            "Now playing: cover, song details and the time bar",
            600,
            1298
          ],
          [
            "kuyil-v15-more",
            "More options, one tap away",
            600,
            1298
          ],
          [
            "kuyil-v15-viz",
            "The cover turned into a visualizer",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Sing with music",
        "p": "A request from the user: sing into the phone and have music join in. Karaoke apps need a backing track for a song that already exists; here people often sing their own tunes, devotional songs or lullabies that have no track. So Kuyil listens instead. It finds the key and the speed of the voice, picks a chord for each bar from the notes that were sung, and plays one of four styles with it: tanpura and tabla, piano, film strings or a lo-fi beat.",
        "list": [
          "Research: singing apps upload the voice to a server. This one does it all on the phone, so it works with no internet and nothing is uploaded. The screen says so before you start.",
          "Honest naming: it is called Sing with music, not AI. It is music analysis on the phone, and the screen explains what it does.",
          "Three steps, one screen: Start singing; Stop and add music; then hear it right away. Changing the style or the music volume plays the new mix at once, so people compare by ear.",
          "Feedback while recording: a red dot, the time out of 1:30 and a level bar show the phone can hear you.",
          "The microphone is used only after Start singing is tapped, and the phone asks first.",
          "Keep it or not: Save to my songs puts it with the Offline songs, and Share sends the file to any app.",
          "Accessibility: the step you are on is read out once, not every second; the level bar is hidden from screen readers."
        ],
        "img": [
          [
            "kuyil-v15-sing",
            "Before singing: what will happen",
            600,
            1298
          ],
          [
            "kuyil-v15-rec",
            "Recording: the time and a level bar",
            600,
            1298
          ],
          [
            "kuyil-v15-ready",
            "Your key and chords, four styles to try",
            600,
            1298
          ],
          [
            "kuyil-v15-sing-ta",
            "The same, in Tamil at night",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.5.1: listening to feedback",
        "p": "The split home from version 1.4 did not land: the cover took space and the menu felt cramped. Home is one full-width menu again, with a short news band and the peacock perched at its end. Three more changes came from the same review.",
        "list": [
          "Search moved to the top. It is the quickest way to any song, it is reached without scrolling, and a screen reader says it first.",
          "Live radio got its own menu. Radio and full songs no longer share a list: the radio menu says up front that stations play what is on air, need internet and can't be saved.",
          "The peacock is a third bigger, and its flights bend around the screen instead of across it, so it never covers the menu while it moves."
        ],
        "img": [
          [
            "kuyil-v151-home",
            "One menu again, with Search first",
            600,
            1298
          ],
          [
            "kuyil-v151-radio",
            "Live radio, its own menu",
            600,
            1298
          ],
          [
            "kuyil-v151-stations",
            "Tamil stations, each marked Radio",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Discover",
        "h": "Version 1.6: what listeners asked for next",
        "p": [
          "Two requests came after 1.5.1. One was to watch free live channels from A to Z, including what comes \"through satellite\". The other was sound that holds up anywhere: on a phone speaker in a quiet room, on a noisy bus, or with headphones late at night, at a volume that does not jump from song to song.",
          "Both requests needed a plain answer first. A phone has no satellite receiver, so satellite TV cannot play on it. What does work is the free stream many channels put on their own official YouTube channel. Paid channels such as Sun or Star are not free, so they are left out and the screen says so."
        ]
      },
      {
        "stage": "Discover",
        "h": "Desk research: how others handle it",
        "p": "A look at how familiar apps handle live TV and loudness, to choose what to borrow and what to avoid.",
        "table": [
          [
            "Area",
            "What others do",
            "What Kuyil takes from it"
          ],
          [
            "Even volume",
            "Streaming apps measure loudness in LUFS and turn every song to the same level. Spotify's settings are Quiet −19, Normal −14 and Loud −11 LUFS.",
            "The same three levels and the same standard, ITU BS.1770, so one song never shouts over the next"
          ],
          [
            "Equalisers",
            "Phone makers each ship their own, with 5 bands on some phones and none on others",
            "A 10-band equaliser inside the app that sounds the same on every phone"
          ],
          [
            "Live TV apps",
            "Most need an account or a plan, and many open on a grid of tiles",
            "One A to Z list, two filters, no account, and an honest line about what is missing"
          ],
          [
            "Visualizers",
            "One look for every song, picked by hand",
            "A look that follows the song, and a choice to fix one"
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "Goals for 1.6",
        "cols": [
          [
            "Say what it can't do",
            "No satellite and no paid channels, explained before anyone has to wonder."
          ],
          [
            "Same level, every song",
            "Quiet and loud recordings land at the same loudness, with no clipping."
          ],
          [
            "Fits the place",
            "The sound changes for a speaker, headphones, a noisy place or night, by itself or by choice."
          ],
          [
            "Nothing new to learn",
            "TV and sound use the same rows, wheel and back button as the rest of the app."
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Live TV: A to Z, two filters, one player",
        "p": "Live TV is its own menu, next to Live radio, so live things sit together and never mix with songs you can keep.",
        "steps": [
          "Pick: channels are listed A to Z under letter headings, and two filters narrow them by language and by kind: news, public, devotional, world or science.",
          "Watch: the player opens full screen and the music pauses. A red Live label appears only once the picture is really live.",
          "Move on: Previous and Next change channel without going back, and Back returns to the same place in the list."
        ],
        "list": [
          "When a channel is not live right now, the screen says so in words and offers the next channel or YouTube, instead of a black box.",
          "The phone finds each channel's live video itself. Tests showed that cloud servers are always told \"not live\", so the server is only a backup.",
          "Turning the phone sideways fills the screen with the picture."
        ],
        "img": [
          [
            "kuyil-v16-tv-list",
            "Live TV: A to Z with language and kind filters",
            600,
            1231
          ],
          [
            "kuyil-v16-tv-play",
            "DD Tamil playing, channel 21 of 73",
            600,
            1231
          ],
          [
            "kuyil-v16-tv-off",
            "A channel that is not live, said in words",
            600,
            1231
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Sound: one engine, measured like the big apps",
        "p": "Version 1.6 swaps the phone's own sound effects, which differ from phone to phone, for one sound engine inside the app. It works on the music before it reaches the speaker and before the visualizer sees it, so what you see matches what you hear.",
        "cols": [
          [
            "Equaliser",
            "Ten bands from 31 Hz to 16 kHz, ±12 dB. Each slider reads out its value, such as +3 dB, and you hear the change at once."
          ],
          [
            "Even volume",
            "Loudness is measured as broadcasters do (LUFS, ITU BS.1770) and every song is brought to Quiet −19, Normal −14 or Loud −11."
          ],
          [
            "Peak guard",
            "A limiter keeps every peak under −1 dB, so raising a song never makes it crackle."
          ],
          [
            "Where you're listening",
            "Automatic follows the output: phone speaker, wired or USB headphones, or Bluetooth. Noisy place and Night can also be chosen."
          ]
        ],
        "img": [
          [
            "kuyil-v16-snd",
            "The live meter: −14.2 LUFS on the phone speaker",
            600,
            1231
          ],
          [
            "kuyil-v16-snd-eq",
            "Ten bands, each with its value in words",
            600,
            1231
          ],
          [
            "kuyil-v16-snd-level",
            "Even volume, in the same three levels as streaming apps",
            600,
            1231
          ],
          [
            "kuyil-v16-snd-place",
            "Where you're listening",
            600,
            1231
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Smart sound and a visualizer that follows the song",
        "p": "Smart sound listens to each song for about eight seconds, compares its balance with a natural curve, and corrects half the difference. A boomy song loses some bass, and a dull recording gets some sparkle. It is music analysis that runs on the phone, not an AI model, and the name says what it does.",
        "list": [
          "Smart sound is the second style in the list, under Normal, with a one-line description so nobody has to guess what it does.",
          "Changes are small and slow: at most a few decibels, in steps too fine to notice as a jump.",
          "Visualizer look on Automatic picks a beat pulse for strong bass and beat, a calm wave for soft songs, and bars for the rest. It holds a choice for eight seconds, so the screen never flickers between looks.",
          "Anyone who prefers one look can fix it: Bars, Beat pulse or Calm wave."
        ],
        "img": [
          [
            "kuyil-v16-snd-smart",
            "Smart sound chosen, with Noisy place and Loud",
            600,
            1231
          ],
          [
            "kuyil-v16-snd-look",
            "Visualizer look, with Automatic explained",
            600,
            1231
          ],
          [
            "kuyil-v16-snd-pulse",
            "The beat pulse while a song plays",
            600,
            1231
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "Testing 1.6",
        "p": "These checks ran on a computer and a simulated phone. The sound and Live TV still need a real phone.",
        "cols": [
          [
            "Loudness, against the standard",
            "A 997 Hz test tone at −23 dBFS measured −23.00 LUFS, as the standard requires. Songs at −24 and −8 LUFS both ended at −14.0."
          ],
          [
            "Equaliser accuracy",
            "+6 dB at 1 kHz measured +6.00 dB, and every band landed within limits. Peaks never went over −1 dB, and silence stayed silent."
          ],
          [
            "Live TV",
            "DD Tamil played live in both apps, the phone found the live video by itself, and a channel that was off air was explained in words."
          ],
          [
            "Screens",
            "Every new screen passed the walkthroughs and the automatic accessibility checks, in English and Tamil."
          ]
        ],
        "img": [
          [
            "kuyil-v16-tv-ta",
            "Live TV in Tamil",
            600,
            1231
          ],
          [
            "kuyil-v16-snd-ta",
            "The equaliser in Tamil",
            600,
            1231
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.7: Kids, in nine languages",
        "p": "Parents asked for songs and shows for children in their own language. Openly licensed kids' songs in Indian languages barely exist, and kids' radio is mostly European, so Kuyil gathers 43 official kids' channels instead: ChuChu TV, Pebbles, KidsOne, Videogyan, PBS KIDS, Sesame Street and more.",
        "list": [
          "Kids is its own home row, after Live TV, with three ways in: Kids TV, kids radio, and songs for kids by language.",
          "Songs for kids plays each channel's most-watched videos, so the best-known rhymes come first.",
          "Most kids' channels post videos rather than stream all day. When a channel isn't live, its latest videos play instead of a black screen. This now works for every channel, news included.",
          "One plain line tells parents that YouTube can suggest other videos at the end, so they should stay close to young children."
        ],
        "img": [
          [
            "kuyil-v17-kids",
            "Kids: TV, radio, and songs by language",
            600,
            1231
          ],
          [
            "kuyil-v17-kids-ta",
            "Six Tamil kids' channels",
            600,
            1231
          ],
          [
            "kuyil-v17-kids-play",
            "ChuChu TV Tamil playing its most-watched rhymes",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.7.1: smoother and lighter",
        "p": "The next request was for an app that never lags and moves smoothly. Measuring came first, so changes went where the time was actually spent.",
        "cols": [
          [
            "Motion with meaning",
            "Screens slide in from the right going deeper and from the left coming back, in 0.2 seconds. With reduced motion on, they simply appear."
          ],
          [
            "Measured, not guessed",
            "On a test phone every screen opened in 5 to 70 milliseconds, and nothing blocked the app after it started."
          ],
          [
            "A visualizer that rests",
            "It read the screen's colours 33 times a second and kept drawing while paused. Now it reads them once a second and draws nothing while paused, which saves battery."
          ],
          [
            "Less to carry",
            "About 30 style rules left over from the old bird and the old Now playing were removed."
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.8: listening together, and hearing from people",
        "p": "Listen together worked, but it sat in a menu of its own, where few would find it. The way in now starts from what people are already doing: listening to a song.",
        "list": [
          "Listen with friends is the second item under More options. One tap starts a room with the current song and opens the share sheet for WhatsApp.",
          "While in a room, Now playing shows one line, \"Listening together · VJN ZNE · 2 here\", and tapping it opens the room. A short note says when a friend joins.",
          "Devotional songs come inside every copy of Kuyil, so rooms now share them too.",
          "Tell us what you think, in Settings: three faces with words under them, and a box for a few words. No name or number is asked for, and the screen says so.",
          "The feedback is read on a private page that needs a reading key, which is not in the app. Share Kuyil with a friend sits next to it."
        ],
        "img": [
          [
            "kuyil-v18-more",
            "Listen with friends, from the song",
            600,
            1231
          ],
          [
            "kuyil-v18-now",
            "The room line on Now playing",
            600,
            1231
          ],
          [
            "kuyil-v18-fb",
            "Tell us what you think",
            600,
            1231
          ],
          [
            "kuyil-v18-fb-ta",
            "The same, in Tamil",
            600,
            1231
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.9: Kuyil on iPhone",
        "p": "Kuyil was Android only, and many people use iPhones. A native iPhone app has to be built on a Mac and needs a paid Apple developer account, so the first iPhone version is a web app: it opens in Safari, and Add to Home Screen gives it its own icon and a full screen, like any app.",
        "list": [
          "The same app, not a copy: the screens, menus and languages are the Android app's own files. Only the player underneath is new. On Android it is Java; on iPhone the browser plays the sound.",
          "The sound follows the same rules as on Android: the 10-band equaliser, Smart sound, even volume measured in LUFS and the -1 dB peak guard, built with the browser's Web Audio. Tests check that both give the same bands and loudness aims.",
          "iPhones can't play the Ogg files most free songs come in, so Kuyil plays the MP3 copy Wikimedia makes of each one, and the devotional songs come as M4A.",
          "Apple's guidance for iPhone: the iPhone's own font, room for the notch and the home bar, 44-point touch targets, no double-tap zoom, and light or dark to match the phone.",
          "Safari gives web pages no install button, so a card shows once and says how: tap Share, then Add to Home Screen. It speaks all five languages.",
          "What is honest to say: phone notifications need the Android app, radio stations that don't allow it play without the equaliser, and the iPhone may pause music when the screen locks while Kuyil is open in Safari."
        ],
        "img": [
          ["kuyil-v19-home", "On iPhone: how to add Kuyil to the Home Screen", 600, 1298],
          ["kuyil-v19-now", "Now playing, from the iPhone copy of a devotional song", 600, 1298],
          ["kuyil-v19-sound", "Sound, with the loudness meter in LUFS", 600, 1298],
          ["kuyil-v19-ta", "The same card, in Tamil", 600, 1298]
        ]
      },
      {
        "stage": "Discover",
        "h": "Versions 1.10 to 1.16: any song, without copying it",
        "p": "The most asked-for thing was film songs. They belong to music labels, so a free app can't store them or hand them out. The design question became: how close can Kuyil get without copying anything?",
        "list": [
          "Search finds the song's official video and plays it inside Kuyil. Uploads from the labels come first, and covers and lofi versions last.",
          "Lists of hits by decade and Trending, from Apple's chart for India, play inside the app too. Live TV gained the labels' own Tamil and Bollywood song channels.",
          "Pop: today's pop charts for India and the world, K-pop, and 17 artists' own channels.",
          "A free music library from the Internet Archive's netlabels and ccMixter, with no key or account. It plays in Kuyil's own player, and songs can be kept offline where the artist allows.",
          "A request to download every Hindi and Tamil hit was turned down, because of copyright. Instead, Tamil and Hindi hits from the 80s to now became decade lists of about 30 songs each, and every song was checked against Apple's catalogue for India."
        ]
      },
      {
        "stage": "Define",
        "h": "Versions 1.17 and 1.18: information architecture",
        "p": "Features grew faster than the menu. The feedback was plain: the menu felt scattered. Radio, tools, playlists and settings sat side by side in one long list.",
        "cols": [
          [
            "What was wrong",
            "Song channels sat under Live TV. Settings mixed sound with help. Fourteen items of different kinds shared one screen."
          ],
          [
            "First try (1.17)",
            "The same list under headings: Listen, Live, My music and More. Easier to scan, but still long."
          ],
          [
            "The model (1.18)",
            "The classic iPod: a short first menu where each item opens one kind of thing. Nothing moved more than one tap deeper."
          ],
          [
            "The rules",
            "Each thing lives in one place. Settings holds only settings. Live means on air now."
          ]
        ],
        "img": [
          [
            "kuyil-v118-ia",
            "The menu at version 1.22, with what is new since 1.9",
            1400,
            684
          ],
          [
            "kuyil-v118-music",
            "Music, one tap from home",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "A clear glass look",
        "p": "The first glass finish, in deep purple and gold, was turned down as too heavy. The brief became Apple's newest look: clear frosted glass, with soft colour showing through.",
        "list": [
          "The screen and the wheel are frosted panels with bright edges, over soft blue, pink and green light.",
          "The chosen row is a blue rounded pill, so it stands out without a heavy colour.",
          "It follows the phone's light or dark mode.",
          "Phones that can't blur get a solid screen instead, which still reads well.",
          "Anyone who had picked the purple finish moved to Glass automatically."
        ],
        "img": [
          [
            "kuyil-v118-home",
            "Home in Glass, light",
            600,
            1298
          ],
          [
            "kuyil-v118-dark",
            "The same, in dark mode",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Discover",
        "h": "Version 1.19: what music apps around the world do",
        "p": "A review of music apps from India and other countries, to find what listeners expect and Kuyil did not yet have. A script also walked every screen of Kuyil three levels deep, to find the rough edges.",
        "table": [
          [
            "Apps",
            "What they do well",
            "What Kuyil took from them"
          ],
          [
            "JioSaavn, Gaana, Wynk, Hungama (India)",
            "Indian languages, devotional music, podcasts",
            "Podcasts in six Indian languages, and devotional songs by deity"
          ],
          [
            "Spotify, Apple Music, YouTube Music, Amazon Music",
            "Your own playlists, artist pages, recent searches",
            "Playlists, Singers with all their songs, recent searches"
          ],
          [
            "Anghami, Boomplay, Deezer, Melon",
            "Strong local charts, saving for offline",
            "Local charts, and offline as a main menu item, which Kuyil already had"
          ]
        ],
        "list": [
          "Left out on purpose: song lyrics, because showing them needs a licence.",
          "The walk through every screen found two empty screens that said only that nothing was there. They now tell people what to do next.",
          "Seven devotional recordings inside the app became Tamil devotional songs by deity, from official uploads. The app went from 21 MB to 2.3 MB."
        ],
        "img": [
          [
            "kuyil-v119-pods",
            "Top podcasts in India",
            600,
            1298
          ],
          [
            "kuyil-v119-singers",
            "Singers",
            600,
            1298
          ],
          [
            "kuyil-v119-devo",
            "Devotional songs, by deity",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.20: something other music apps don't do",
        "p": "The brief was to show a technology that other music apps in the market don't have. Two ideas came from Indian listening habits: practising a raga, and music that suits the day.",
        "cols": [
          [
            "Swara practice",
            "Sing, and Kuyil shows the swara against your Sa, in Carnatic or Hindustani names. A needle shows how many cents sharp or flat you are, and a line traces the last few seconds of your voice. A tanpura plays along. When you stop, you get a score for tuning and steadiness."
          ],
          [
            "Right now",
            "Songs for this moment: the time of day, a festival that is near, and the weather if the listener allows it."
          ],
          [
            "Offline first",
            "During this version came a new rule: everything should work offline where it can. Swara practice works fully offline. Right now plays saved songs when there is no signal."
          ],
          [
            "Private by design",
            "The voice is analysed on the phone and never recorded or sent."
          ]
        ],
        "img": [
          [
            "kuyil-v120-swara",
            "Swara practice: a sung C reads as Sa, in tune",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Versions 1.21 and 1.22: intelligence that stays on the phone",
        "p": "The next brief was to make the app more intelligent, and to make people feel happy. Here, intelligence means learning from the listener, and nothing it learns leaves the phone.",
        "list": [
          "Learns your day: each song or video heard for over a minute is remembered with the time of day, and whether it was a weekday or the weekend. After five songs at a given time, Right now and the AI DJ play what you really play then.",
          "Your usual at this time: one tap plays the songs you keep coming back to at this hour.",
          "Smart downloads: songs played three times are saved for offline, only on Wi-Fi, and only where the artist allows it.",
          "What Kuyil knows shows everything it has learned, with a switch for smart downloads and a Forget button. Learning you can see is easier to trust.",
          "Happy songs for your place: the nearest city is found on the phone from a list of 50, with no internet needed. Kuyil greets you to match the weather, for example \"Rain in Chennai. Here are happy songs to go with it\", and offers happy songs in your language and the city's.",
          "The last weather is kept for six hours, so the greeting still works offline.",
          "After a minute of happy songs, and after ten minutes of listening in a day, Kuyil says thank you."
        ],
        "img": [
          [
            "kuyil-v122-happy",
            "Right now: rain in Chennai, a happy list, and a thank-you",
            600,
            1298
          ],
          [
            "kuyil-v122-happy-ta",
            "The same, in Tamil",
            600,
            1298
          ],
          [
            "kuyil-v121-knows",
            "What Kuyil knows",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Discover",
        "h": "Version 1.23: what the big apps added lately",
        "p": "A second look at the newest features of the big music apps, to find what Kuyil was still missing.",
        "table": [
          [
            "App",
            "Recent feature",
            "Kuyil's answer"
          ],
          [
            "Deezer",
            "Flow moods: endless music in one mood",
            "Mood flow, in eight moods that suit Indian listening, from Love to Morning bhakti"
          ],
          [
            "Spotify",
            "Smart Shuffle and Snooze: what you skip shapes what plays next",
            "Two quick skips and Mood flow moves to the next mood by itself, with a short note"
          ],
          [
            "JioSaavn",
            "Music Profile, and a Replay recap inspired by ragas",
            "Your raga this week, from the mood you play most"
          ],
          [
            "YouTube Music",
            "Ask Music: radio from a typed prompt",
            "Already there: the AI DJ"
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.23: a screen that lives with your day",
        "p": "The brief asked for some magic on screen that also makes the app easier to use. The answer was a background that tells the time and the weather at a glance, while the menu stays calm and readable.",
        "list": [
          "A living sky behind the glass: warm at dawn, blue by day, pink and violet at dusk, deep at night.",
          "The last known weather adds slanting rain, slow clouds or twinkling stars. It needs only the clock and the last weather, so it works offline.",
          "Light on every phone: the sky is one layer of CSS animation. It pauses when Kuyil is in the background, and stays still on modest phones, so the glass never has to be blurred again every frame.",
          "Home rows glide in one after another, and rows answer a press. Anyone who asks the phone for reduced motion gets none of it.",
          "Text size: Normal, Large and Largest. At bigger sizes the words wrap instead of being cut off.",
          "Mood flow sits in Music and in Right now. It only changes Kuyil's own mixes, never a playlist the listener picked."
        ],
        "img": [
          [
            "kuyil-v123-rain",
            "A rainy day: rain behind the glass",
            600,
            1298
          ],
          [
            "kuyil-v123-night",
            "Night, in dark mode, with stars",
            600,
            1298
          ],
          [
            "kuyil-v123-flow",
            "Mood flow",
            600,
            1298
          ],
          [
            "kuyil-v123-raga",
            "Your raga this week",
            600,
            1298
          ],
          [
            "kuyil-v123-big-ta",
            "Largest text, in Tamil",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.24: one app that fits every country",
        "p": "The brief was to change the app for every country. Asking people where they live adds a step and a privacy question, so Kuyil works it out on the phone instead: first from the time zone, then from the region in the phone's language setting. Many phones in India are set to US English, so the time zone comes first. No internet and no location permission are needed, and Settings → Country lets anyone choose another.",
        "list": [
          "Trending follows the country's own chart. India keeps its charts by language.",
          "Radio and TV starts with \"Stations in {country}\": the country's most-liked stations.",
          "Top podcasts follow the country too.",
          "Right now knows each country's festivals: Lunar New Year in Singapore, Halloween and Thanksgiving in the US, Carnival in Brazil, Eid in Gulf countries, alongside India's festivals.",
          "Outside India, mornings offer good morning songs instead of morning prayers, so the app doesn't assume a listener's faith.",
          "About 55 world cities were added to the offline city list, so the weather greeting names the right city abroad."
        ],
        "img": [
          [
            "kuyil-v124-country",
            "Settings → Country, worked out from the phone",
            600,
            1298
          ],
          [
            "kuyil-v124-live-us",
            "A phone in the US: its stations come first",
            600,
            1298
          ],
          [
            "kuyil-v124-now-us",
            "Right now in the US: good morning songs",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.24: devotional songs people asked for by name",
        "p": "The listener asked for Murugan, Shiva and Hanuman Chalisa songs. People look for well-known prayers by name, not only by deity, so the list now holds those prayers as rows of their own. Like the rest of Kuyil, they play from uploads on YouTube, and nothing is copied onto the phone.",
        "list": [
          "New rows: Kanda Sashti Kavasam, Shiva mantras and stotrams, Hanuman Chalisa, Ram bhajans and Sai Baba songs.",
          "Murugan, Shiva, Krishna and Morning bhakti draw on more searches, including Suprabhatam and Vishnu Sahasranamam by M. S. Subbulakshmi.",
          "All 16 devotional lists were opened in a browser test, and each found songs."
        ],
        "img": [
          [
            "kuyil-v124-devo",
            "Devotional songs, by deity and by prayer",
            600,
            1298
          ],
          [
            "kuyil-v124-hanuman",
            "Hanuman Chalisa",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "Version 1.24: checking every feature end to end",
        "p": "Before the release, a script walked the whole app in a browser like a listener would: every home row and every row one level down, about 70 screens. It also played a devotional video, a trending song and a radio station, and repeated the main paths on a phone set to the United States.",
        "list": [
          "No script errors on any screen.",
          "Three screens were empty, as they should be on a new phone: Playlists, Favourites and Offline songs, each with a hint on how to fill it.",
          "Two problems found and fixed: Podcasts still said \"Top podcasts in India\" on a US phone, and Right now offered morning prayers outside India.",
          "The iPhone web version was checked in Tamil.",
          "35 automated tests pass, including new ones for the country logic and world festivals."
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.25: Chikku, a mascot that feels the music",
        "p": "The peacock was handsome but stiff, and the brief asked for a bird that entertains people to match their mood. The new bird, Chikku, is a blue cartoon bird drawn in code, so it stays sharp on any screen. It is drawn in profile with one big eye, a yellow beak that opens when it sings, and a purple microphone (version 1.29).",
        "list": [
          "It reads the mood of the song, or of Mood flow, and moves to it: it hops to party songs, runs on the spot to road-trip songs, sways with floating hearts to love songs, and sings with its eyes closed to calm and devotional songs.",
          "It says a line for each mood, in all five languages, such as \"Aww, a love song 💛\".",
          "When nothing plays it blinks and looks around. It still flies around the wheel and calls when tapped.",
          "Anyone who asks the phone for reduced motion sees it still."
        ],
        "img": [
          [
            "kuyil-v125-bird",
            "Chikku singing a love song into its microphone",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.25: Antakshari, a reason to open Kuyil with friends",
        "p": "The listener asked for a way to play with friends using Kuyil's song suggestions. Antakshari is the song game Indian families and friends already play, so Kuyil hosts it instead of inventing a new one. It works on one phone passed around, with no accounts and no internet.",
        "list": [
          "2 to 4 teams, a turn timer of 20 to 60 seconds, and song ideas in Tamil, Hindi or both.",
          "A big letter, the team whose turn it is, a ticking clock and the scores stay at the top.",
          "Stuck? \"Song ideas\" lists hits from Kuyil's own lists that start with that letter. Tapping the one the team sang gives the point, and the next letter is the sound that song ends on, as the game is traditionally played (Kesariya → Y).",
          "When the clock runs out, the phone buzzes and the turn passes to the next team with the same letter."
        ],
        "img": [
          [
            "kuyil-v125-antakshari",
            "Antakshari: the letter, the clock and song ideas",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.25: smaller jobs done the way people expect",
        "p": "Three requests were about control: deleting offline songs, the song options people know from Spotify, and suggestions that arrive at the right hour.",
        "list": [
          "Offline songs: each song now has a small delete button, named for screen readers (\"Remove download: song name\").",
          "Now playing → More: Up next (the queue, tap to jump), Song radio (songs like this one), More by the artist, and a sleep timer that shows the minutes left.",
          "Mood buddy (Settings): up to four phone notifications a day, between 7 am and 10 pm, each suggesting the mood the listener usually wants at that hour, learned on the phone. Tapping one starts Mood flow in that mood. It is off until switched on."
        ],
        "img": [
          [
            "kuyil-v125-offline",
            "Offline songs with a small delete button",
            600,
            1298
          ],
          [
            "kuyil-v125-more",
            "Now playing → More, with Spotify-style options",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.26: FM radio when there is no internet",
        "p": "The listener asked to play FM radio with no internet. Many Android phones in India still have an FM chip, but Android lets only the phone maker's own app use it, so Kuyil can't tune it itself. The honest answer was to be the way in: Kuyil finds the phone's FM app and opens it.",
        "list": [
          "Radio and TV shows \"FM radio, no internet\" first when the phone is offline, with a line saying FM still works.",
          "Kuyil knows the FM apps of the common phone makers, including Samsung, Xiaomi, Realme and Oppo, Vivo, Tecno and Infinix, Motorola and Nokia.",
          "It pauses Kuyil's own music first, so the two don't play over each other, and reminds people that wired earphones are the aerial.",
          "Phones without an FM app are told plainly that many new phones have no FM chip. iPhones have no FM, so the row doesn't show there."
        ],
        "img": [
          [
            "kuyil-v126-fm",
            "No internet: FM radio comes first",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Discover",
        "h": "Version 1.31: 15 new ideas, checked against what Kuyil already does",
        "p": "The listener brought a list of 15 ideas for music apps, from mood sliders to humming a tune to find a song. Before building anything, each idea was checked against Kuyil's code. Seven were already there in some form (Listen together, Mood flow, Right now, What Kuyil knows, Antakshari, the visualizer, Sing with music). Five needed things Kuyil can't use honestly: song recognition is a paid service, and separate tracks, lyrics and verified song facts need licences. That left two worth building now.",
        "list": [
          "Built: a personal and family time capsule of songs, and control over recommendations.",
          "Left for later, with the reason written down: Hum to discover (paid recognition), Song X-Ray and Music DNA (no rights to separate tracks), Language Bridge and Storyteller (lyrics and facts need licences)."
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.31: Memories, a song for each moment of life",
        "p": "A song can bring back a year of someone's life. Memories ties a song to a year, a few words and, if the listener wants, their own voice telling the story. A parent can record why a song mattered to them, and years later the children hear that story first, then the song.",
        "list": [
          "Where it lives: My music → Memories, and Now playing → More options → Add a memory, right after Add to playlist, where people already go to keep a song.",
          "The form asks one question in plain words (\"What does this song remind you of?\"): a year, a few words, and a story of up to two minutes recorded with one button that turns red while recording.",
          "The timeline runs from the oldest year, under year headings. A memory offers \"Hear the story, then the song\" first.",
          "On the anniversary of a memory, Home shows \"A memory from 2016\" once that day.",
          "Private by design: nothing is uploaded. Sharing sends the song, the year and the words, and the voice stays on the phone. Sharing voices across a family would need accounts, so it waits for a reason to add them."
        ],
        "img": [
          [
            "kuyil-v131-memory-add",
            "Add a memory: year, a few words and a recorded story",
            600,
            1298
          ],
          [
            "kuyil-v131-memories",
            "Memories: a timeline under year headings",
            600,
            1298
          ],
          [
            "kuyil-v131-memory",
            "One memory: the story first, then the song",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.31: Your recommendations, the listener sets the rules",
        "p": "Kuyil already learned from likes and skips. Now the listener can see and change the rules the DJ, Mood flow and Right now follow, instead of the app guessing. It sits in What Kuyil knows, beside what Kuyil has learned, so the place to look at the learning is also the place to steer it.",
        "list": [
          "Your mix: Mostly familiar, Balanced or Discover new, each showing its promise as numbers (70% known · 20% similar · 10% new).",
          "Rules: fewer repeats, new artists, one more language in each mix, and a fresh start for a day that ignores what was learned without deleting it.",
          "Leave out these moods: a mood left out stays out of mixes unless nothing else is there; choosing a mood directly still plays it.",
          "The rules are plain points added to Kuyil's song ranking on the phone, with unit tests for each one."
        ],
        "img": [
          [
            "kuyil-v131-recs",
            "Your recommendations: the mix and the rules",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "Version 1.31: checking it end to end",
        "p": "Every screen was opened in a phone-sized browser with a pretend phone player and microphone: 63 screens open with no script errors, and the four that start empty say what to do. Scripted runs covered adding a memory with a recorded story, the timeline, story-then-song, deleting, the anniversary row, and each recommendation rule. The new screens pass axe accessibility checks in light and dark mode, and all 43 unit tests pass. Two problems were found and fixed: an empty Memories screen said nothing, and a mix description was cut off on small screens."
      },
      {
        "stage": "Design",
        "h": "Version 1.32: a song quiz that works with no internet",
        "p": "Of the remaining ideas, a music game was the quickest to make well. Kuyil already has lists of 357 Tamil and Hindi hits with their film and decade, so the quiz needs no internet and no song clips, which would raise rights questions.",
        "list": [
          "Two kinds of question: \"Which film is this song from?\" and \"When did this song come out?\" Wrong answers come from the same language and nearby decades, so the right one is never obvious from the script or the era.",
          "Today's challenge is the same 10 questions on every phone that day, so friends can compare scores without accounts or a leaderboard server. It counts once a day; playing again is just for fun.",
          "After a pick, the app says \"It was …\" and the highlight moves to the right answer, so a wrong pick never looks right.",
          "A score to share, a day streak, and five badges (first quiz, perfect ten, three days, a whole week, film buff).",
          "It sits in Extras beside Antakshari, and in the No internet screen."
        ],
        "img": [
          [
            "kuyil-v132-quiz",
            "A question after a wrong pick: the right answer is highlighted",
            600,
            1298
          ],
          [
            "kuyil-v132-quiz-end",
            "The end of a round: score, a new badge and Share",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.32: nature sounds under any song",
        "p": "Rain, ocean waves, forest and birds, distant thunder, a fireplace and a river can play under the music. Recorded sounds would need licences and make the app bigger, so they are made on the phone instead, from shaped noise and short synthesized bird calls.",
        "list": [
          "Choose one or more, with their own volume.",
          "\"Follow the song\": they step back when the song is loud and come forward when it is quiet, using the levels the visualizer already reads.",
          "They stop with the sleep timer, so they work for falling asleep.",
          "Found in Extras beside the sleep timer, and in Now playing → More options, which shows what is playing."
        ],
        "img": [
          [
            "kuyil-v132-nature",
            "Nature sounds: rain and forest on, with a volume slider",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "Version 1.32: checking it end to end",
        "p": "65 screens open in a phone-sized browser with no script errors. Scripted runs played a full daily round, checked that a second try the same day isn't counted, shared a score, earned a badge, turned nature sounds on and off from both places, and opened both with the phone offline. The new screens pass axe checks, and 48 unit tests pass, including that every daily round has one right answer among four. The browser test also caught that a wrong pick stayed highlighted, which was fixed. The sounds themselves still need a listen on a real phone."
      },
      {
        "stage": "Design",
        "h": "Version 1.33: Home Radio, your voice between songs",
        "p": "A playlist becomes a gift when it carries a voice. You make a station for someone, and each song gets a short intro you record: \"Amma, this one is from our Ooty trip.\" Kuyil plays a soft chime, your voice, then the song, like a radio host. It came first among the new ideas because it is easy to explain in one line and every station is made to be sent to someone.",
        "list": [
          "Found in My music beside Memories, and in Now playing → More options → Add to Home Radio. Adding a song opens its intro straight away, so the recording is never a separate errand.",
          "Intros are up to 30 seconds and work before any song, film songs included: the voice plays, then the song or video starts.",
          "Send to family packs the station into one .kuyil file for WhatsApp or any app, so there are still no accounts and no server holding anyone's voice.",
          "Only songs that can travel go in the file. Songs saved only on this phone stay out, and the app says so, and the station screen marks them as playing only on this phone.",
          "Opening a file someone sent checks it first: a file that isn't a Kuyil station is turned down kindly, and voices that aren't audio are dropped."
        ],
        "img": [
          [
            "kuyil-v133-intro",
            "Adding a song opens its intro: record up to 30 seconds",
            600,
            1298
          ],
          [
            "kuyil-v133-station",
            "A station: play it, its songs with their intros, and Send to family",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.33: Smart return after a call",
        "p": "When a call interrupts a song, the last few seconds before it are lost. Now Kuyil goes back 5 seconds when the call ends, and 10 seconds after a pause of ten minutes or more, so you pick up the thread. It skips live radio, where there is nothing to go back to, and can be turned off in Settings → Sound. On Android this is in the native player, so it works with the screen off. Going back to the start of a lyric line would need lyric timings, which Kuyil doesn't have."
      },
      {
        "stage": "Deliver",
        "h": "Version 1.33: checking it end to end",
        "p": "67 screens open in a phone-sized browser with no script errors. A scripted run made a station from Now playing, recorded an intro with a pretend microphone, played the intro then the song, moved to the next song when one ended, sent a station, opened the sent file as a second phone would, turned down a wrong file, and switched Smart return off. 52 unit tests pass, including that a tampered station file can't slip in anything but audio. The run also caught \"1 songs\", now \"1 song\" in all five languages. Smart return on a real call, and the microphone on a real phone, still need a check on a device."
      },
      {
        "stage": "Design",
        "h": "Version 1.34: a studio finish on every song",
        "p": "The sound already had an equaliser, even volume measured in LUFS and Smart sound. A mastering engineer would still have found four gaps: the peak guard cut the gain on the loud sample itself, sound went back to 16 bits by rounding, Night promised \"no sudden loud parts\" without a compressor, and old film songs mixed with the drums in one ear tire you on earphones. Bose and Sony were the reference for what people expect; their own methods aren't public, so the finish uses open engineering instead.",
        "list": [
          "A look-ahead limiter: it eases down 1.5 ms before a hit and also checks the peaks between samples, so a quiet old song turned up 9 dB came out at -0.95 dBTP against a -1 ceiling.",
          "Dither on the way back to 16 bits, and true silence left silent.",
          "A compressor for Night and noisy places: in a test with a quiet verse and a loud chorus, the gap fell from 18.4 dB to 13.8 dB at night.",
          "Wide old stereo eased on earphones: only the low part of the side signal moves to the middle, so mono songs stay exactly mono. It stays off on the phone speaker.",
          "Full sound at low volume, the idea behind Bose's volume-optimised EQ: bass and top come back as the phone's volume goes down, following the equal-loudness contours (ISO 226).",
          "Equaliser changes glide instead of clicking. Sony's DSEE was left out: it is a private AI model, and a simple imitation tends to sound harsh."
        ],
        "img": [
          [
            "kuyil-v134-studio",
            "Sound: the Studio finish switches, under Even volume",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.34: Chikku dances to the song it hears",
        "p": "The bird's moves used to run at fixed speeds, whatever played. Now it reads the player's 16 live levels about 30 times a second. A jump in the bass is a beat, and the gaps between beats give the tempo, so the hop and the nod land on the beat and the sway takes two beats. The beak opens with the voice band and moves with each syllable, and it shuts in instrumental gaps. In tests it found 80, 100, 128 and 150 BPM to within 2 BPM with every hop on the beat. The mood still sets the style, and a song it can't hear, such as a YouTube video, keeps its own dance.",
        "img": [
          [
            "kuyil-v134-dance",
            "Home: the bird mid-hop, singing along",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.35: Tamil film BGM and remixes",
        "p": "Two new lists in Music, after the decades: 67 background-score tracks from 35 Tamil films (Master, Vikram, Vikram Vedha, Kaithi, 96, Theri, Padaiyappa and more) and 20 official remixes. The names come from the iTunes catalogue rather than memory, and each plays from its official video. Fan remixes were left out, because the labels never licensed most of them. Spot checks found an official channel for every one, and they showed the search had been choosing the original song over the remix, so a search that asks for a remix or a theme now ranks that version first.",
        "img": [
          [
            "kuyil-v135-bgm",
            "Tamil film BGM: radio, YouTube Music, then the tracks with their films",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.36: Joshi, practising a song one line at a time",
        "p": "Joshi lives where people already look: under a song's More options, and in Extras, which is now grouped Practise, Play and Listen. Inside, the steps follow the order of practice: 1. Speed, 2. Loop a line, 3. Sing. Slowing to 0.5× keeps the pitch (Media3's time-stretch on Android, the browser's on iPhone). The end of a loop only appears once a start is set, and a status line says what to press next. Lowering the voice is labelled rough, because it removes the middle of the mix. Taking it out and adding back only the bass and the top lowered a centre voice 13 to 20 dB from 300 Hz to 3 kHz in the test, with bass and cymbals unchanged. A first version that filtered the voice band missed 300 Hz entirely. Singing along shows the swara live, asks for earphones when the phone speaker is in use, and keeps a streak of practice days.",
        "img": [
          [
            "kuyil-v136-joshi",
            "Joshi: the steps in order, with what to press first",
            600,
            1298
          ],
          [
            "kuyil-v136-loop",
            "Joshi: a line looping at 0.75×",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.36: radio that holds on through a weak signal",
        "p": "A station that dropped used to jump straight to a different station. Now it reconnects to the same one after 1, 3 and 8 seconds, then tries the station's backup link, and only then moves on. When the internet comes back, a station that gave up plays again by itself. On Android the player also follows links that move between http and https, waits longer on slow networks, retries inside the player and keeps up to two minutes of sound ahead. On a data-saving or 3G connection a station starts on its lightest stream. A test server with dead and flaky links passed every case on iPhone, and found an older bug where a failed station still reported itself as playing. Only a few stations in the directory list a second link, so most of the gain comes from the reconnecting."
      },
      {
        "stage": "Design",
        "h": "Version 1.37: a girl and a boy who dance, dressed for the song",
        "p": "Two cartoon kids now stand under the song on Now playing. They take their moves from what Chikku hears: they hop and nod on the beat, sway in mirror image, open their mouths with the voice and blink. Each song's mood picks their clothes: party frock and cap with sunglasses for party songs, pattu pavadai with jasmine and a kurta with a tilak for devotional and classical songs, with hands together, a sweater and a hoodie for calm songs, dungarees for road trips, where they march. They are drawn in SVG, so they need no download and work offline. They sit between the song and the time bar, where there was room, rather than on the already full home row. Anyone who would rather not see them can switch them off under More options.",
        "img": [
          [
            "kuyil-v137-kids",
            "Now playing: the kids in party clothes, mid-dance",
            600,
            1298
          ],
          [
            "kuyil-v137-outfits",
            "The six outfits: usual, party, love, festive, calm and trip",
            1260,
            480
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.38: the bird stays home, and the kids follow the song",
        "p": "On the home screen, Chikku used to fly off when the menu scrolled, leaving its spot empty. Now the bird's row stays fixed at the top while the menu scrolls under it, and the bird keeps to its nest while home is showing and flies back when you return. In the Glass look the row is solid, so menu text doesn't show through it. The two kids now dance to the shape of the song as well as its beat: slow songs sway, fast ones jump, loud parts such as a chorus raise their arms, and a big rise after a quiet stretch gets a twirl. They also dance under song videos: they move while the video plays, stop when it pauses, and dress for the kind of song from its title, so a remix gets party clothes and a devotional song festive ones. An app can't hear YouTube's sound, so under a video they keep their own dance rather than following the beat.",
        "img": [
          [
            "kuyil-v138-home",
            "Home scrolled down: the bird's row stays at the top, menu sliding under it",
            600,
            1298
          ],
          [
            "kuyil-v138-video",
            "The kids in party clothes dancing under a Tamil remix video",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.39: a concert finish for the sound, and one home for each menu item",
        "p": "Three effects join the studio finish, each built from a published method rather than a brand's secret recipe. The music enhancer works on the idea behind Sony's DSEE and Yamaha's Music Enhancer. Streams and MP3s cut everything above 11 to 16 kHz like a cliff, so the player looks for that cliff and rebuilds the missing top from the band just under it. Songs that already reach the top are left alone. Deep bass on the phone speaker adds the harmonics of notes the speaker can't play, so the ear still hears the low note. Natural earphone sound is crossfeed, as in the open-source bs2b: each ear hears a little of the other side, as with speakers in a room. I checked each one by measuring the actual player code. An 11 kHz cut came back from -114 to -73 dB, a 60 Hz note gained harmonics around -34 dB, and a mono song changed level by 0.07 dB. A first version missed the common 16 kHz cut, and the measurement caught it. An iPhone browser can't tell earphones from the speaker, so iPhone gets only the enhancer. A walk through every menu also moved items that were in the wrong group: Smart return, song news and Mood buddy now sit under Helpers in Settings. My music is split into Your songs, Made by you and Your data, and Mood flow has one home instead of two.",
        "img": [
          [
            "kuyil-v139-sound",
            "Sound: Music enhancer, Deep bass on the speaker and Natural earphone sound under Studio finish",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.40: the menus laid out the way Spotify and Apple Music do",
        "p": "After forty versions of new features, things had piled up wherever there was room. I compared every menu with the layouts people already know from Spotify, Apple Music and the iPod. The song's More options menu had grown to 20 rows in one list. It now has four groups in Spotify's order: what to do with this song, how it plays, more to do with it, and the screen. Music is split into Browse, Genres, and Channels and libraries. Two home rows took their familiar names: For you and Your library. Duplicates went: the sleep timer appears only where something is playing, and speaking a song is the microphone in Search and the DJ rather than a third row in Extras. One feature had been called both Listen together and Listen with friends, and now has one name everywhere. Running the tests showed that some counts read \u201c1 songs\u201d, so singular forms went into all five languages. Every screen still opens without errors, but the new layout hasn't been tried with real users yet.",
        "img": [
          [
            "kuyil-v140-options",
            "More options, grouped: This song, then Playback",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.41: Song letters, a voice inside a song",
        "p": "Memories already kept a voice story with a song, but the song stopped while the story played. A song letter plays at one exact moment instead: when the song reaches that line, the music eases down to a quarter, your voice plays over it (\u201cAmma, this line is you\u201d) and the music swells back. You can move the moment five seconds either way, say who it is for, and keep it locked until a birthday. It works in Kuyil's own player and in film-song videos, where YouTube's player reports its time and is eased down and back in steps. On Android the voice plays in a small player that doesn't take the sound away from the song. On iPhone it is mixed into the sound engine, which I measured: the music drops exactly 12 dB under the voice and comes back to where it was. Sending a letter shares one small file holding the voice and the moment. The song goes only as a link, never as a copy, which keeps licensing simple. Testing caught two of my own measurement mistakes before it caught any bugs in the app, and one real styling bug in the video window.",
        "img": [
          [
            "kuyil-v141-letter",
            "Add a letter here: the moment, your voice, who it is for and the day it opens",
            600,
            1298
          ],
          [
            "kuyil-v141-video",
            "The same letter form over a film-song video",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.42: pick up where you left off, and your music story",
        "p": "I went back through every feature as a daily listener rather than adding another extra, and three everyday gaps stood out. First, closing the app lost your place. Now Kuyil keeps the last song and its second every five seconds, and Home opens with \u201cContinue listening\u201d for up to two weeks. Podcasts and talks of ten minutes or more each keep their own place, so an episode starts where it stopped, as Spotify and Apple Podcasts do. Second, the sleep timer cut songs mid-line. It now offers \u201cEnd of this song\u201d, using the Android player's own pause at the end of an item, so the next song waits instead of starting for a second. Third, what Kuyil learns stayed hidden in a settings list. \u201cYour music story\u201d tells back the last four weeks: minutes, days, the longest run of days, top songs, languages, the part of the day you listen most, and a listener type taken from the mood you play most, such as \u201cThe romantic\u201d. It draws all this as a picture to share; only what you see goes out, and Forget clears it with the rest. I also tested the DJ's on-phone understanding with real requests. It missed everyday words like \u201cpurane gaane\u201d and \u201cpazhaya paadal\u201d (old songs) and composers' names, so \u201cilaiyaraaja melodies\u201d now means Tamil and \u201ckishore kumar\u201d means Hindi. All of it works offline in five languages. 88 unit tests and 17 browser runs pass, and a crawl opens all 67 screens.",
        "img": [
          [
            "kuyil-v142-resume",
            "Home after reopening: Continue listening, with the song and the second it stopped at",
            600,
            1298
          ],
          [
            "kuyil-v142-story",
            "Your music story: listener type, minutes, days in a row, languages and top songs",
            600,
            1298
          ],
          [
            "kuyil-v142-card",
            "The shared picture of the story",
            600,
            750
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Version 1.43: the phone's own music, like an offline player",
        "p": "The most-installed music apps on Google Play are offline MP3 players such as Musicolet, Poweramp and Samsung Music. They play songs already on the phone, with no internet or data. Kuyil could already do this, but \u201cOn this phone\u201d was one long A to Z list. I compared it with those players and took the parts people rely on. You can browse by Songs, Albums, Artists, Folders and Genres. An album plays in track order. Artists such as \u201cArijit Singh & Pritam\u201d are filed under each name. Recently added and Most played sit under For you, and Shuffle all shows the total songs and hours. A group appears only when it's useful: a phone where no song has a genre gets no Genres row. While a phone song plays, its cover appears in Now playing, read from the picture inside the file, so it also works offline. The pictures are kept for the session only, so they don't fill the phone's storage. Android's media store already holds the album, track number, folder, genre and date added, so Kuyil reads them in one query.",
        "img": [
          [
            "kuyil-v143-library",
            "On this phone: Shuffle all, then Songs, Albums, Artists, Folders, Genres and Recently added",
            600,
            1298
          ],
          [
            "kuyil-v143-album",
            "An album, with Play all and Shuffle, in track order",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "See it working: a 70-second demo",
        "p": "Recorded from the app itself: turning the wheel, picking Tamil, the visualizer, Live TV with DD News, Kids with ChuChu TV Tamil, the equaliser, a room for friends and the feedback form. Captions tell the story, so it works with the sound off.",
        "video": [
          "kuyil-demo",
          "Kuyil demo: the wheel, Live TV, Kids, sound, Listen together and feedback",
          "kuyil-demo",
          780,
          1688
        ]
      },
      {
        "stage": "Design",
        "h": "Design system: colour",
        "p": "The body of the player can be any of six colours, like the metal players it borrows from. The text sits on its own screen, so the choice of colour never lowers the contrast. Every text pair passes the 4.5:1 needed for WCAG AA.",
        "img": [
          [
            "kuyil-ds-colour",
            "Player colours, screen colours and their contrast",
            1400,
            693
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Design system: type",
        "p": "Four sizes do all the work. Words in Tamil and Kannada run longer than in English, so menu words wrap and rows grow to fit.",
        "img": [
          [
            "kuyil-ds-type",
            "Type styles, and one row in five languages",
            1400,
            631
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Design system: components",
        "p": "Almost every screen is a list, so the row is the main component. Its states are resting, chosen, playing, saving and saved.",
        "img": [
          [
            "kuyil-ds-parts",
            "Rows, downloads, chart, DJ form, news and messages",
            1400,
            631
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Accessibility",
        "p": "A wheel can shut people out if it is the only way in. Here it is one of three: turn, tap, or use a screen reader or keyboard.",
        "list": [
          "Rows are at least 50 pixels high, and every button has a spoken name.",
          "When a screen opens, focus moves to its title, so TalkBack users know where they are.",
          "Saved, playing and chosen are shown with a symbol or a label as well as colour.",
          "Light and dark follow the phone.",
          "Every row says Radio or Song in words, not only with a red dot.",
          "Now playing text is 14 to 19 pixels, and the time bar is 44 pixels tall to touch, with the time read out as 1:20 of 3:19.",
          "Sing with music reads each step out once, and the microphone is used only after you tap Start singing.",
          "Each equaliser slider reads its value aloud, such as 31 Hz, +6 dB, and the wheel or arrow keys move it.",
          "Live TV says Live, or that a channel is not live, in words, and Previous and Next are full-width buttons.",
          "Screens slide in and back, and with reduced motion on they simply appear.",
          "The feedback faces have words under them, and the chosen one is announced as pressed.",
          "With reduced motion switched on, the peacock stays still. It is hidden from screen readers, because the same news is on the home screen.",
          "Swara practice says In tune, or how many cents high or low, in words. The needle and the trace add to the words and are hidden from screen readers.",
          "Right now's greeting and the moment line are read out as a status when the screen opens.",
          "Everything Kuyil learns can be seen in What Kuyil knows, and wiped with one button.",
          "Text size goes up to Largest, and words wrap rather than being cut. The living sky is hidden from screen readers and still with reduced motion."
        ],
        "img": [
          [
            "kuyil-tamil",
            "Tamil, at night",
            600,
            1298
          ],
          [
            "kuyil-hindi",
            "Trending songs in Hindi",
            600,
            1298
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "Testing so far",
        "p": "The checks so far are technical, on a simulated phone. Nobody outside the project has used it yet.",
        "cols": [
          [
            "Full walkthrough",
            "A script turns the wheel, plays, likes, saves ten songs, cuts the internet and keeps listening. It passes from start to finish."
          ],
          [
            "Accessibility checks",
            "Automatic checks on nine screens, in light, dark, English, Tamil and Kannada, found no open issues."
          ],
          [
            "What the checks changed",
            "The DJ box ran off small screens when the keyboard opened. Messages covered the play button. Both are fixed."
          ],
          [
            "Every screen, three levels deep",
            "Since 1.19, a script opens every screen and goes back. All 24 feature checks pass, from podcasts to playlists."
          ],
          [
            "A fake microphone",
            "A recorded tone played into a simulated microphone reads as Sa, in tune, so Swara practice is tested without a singer."
          ],
          [
            "Offline and in Tamil",
            "With the network cut, Right now keeps the last weather and plays saved songs. The new screens were checked in English and Tamil, with no errors."
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "What shipped, and what comes next",
        "p": "Version 1.43 is built for Android at 2.4 MB, and the same app opens on iPhone at kuyil-music.vercel.app/app. The checks are still technical: nobody outside the project has used it yet.",
        "cols": [
          [
            "Next: real phones",
            "Try playback, lock-screen controls and downloads on several phones, old and new."
          ],
          [
            "Next: usability test",
            "Watch five to eight people find and save a song, half of them new to a click wheel."
          ],
          [
            "Next: test the learning",
            "Ask real listeners whether Your usual feels right, and whether What Kuyil knows feels clear rather than intrusive."
          ],
          [
            "What to measure",
            "Time to first song, songs saved before a trip, how many people keep the daily song on, and what people say in Tell us what you think."
          ]
        ]
      }
    ]
  },
  ghost: {
    "name": "Ghost Camera",
    "title": "Ghost Camera: a phone camera that checks the scene, picks the settings and guides the shot",
    "lead": "An Android camera for people who want a good photo without learning a camera. Press once and Ghost checks light, focus, movement and steadiness, sets ISO and shutter, merges up to seven frames and finishes the photo. Ghost, a chameleon guide, gives one tip at a time in the scene's colours. Pro controls, Shorts and 13 photo modes sit in a menu, so the camera screen stays clear. Everything runs on the phone, with no internet and no location permission.",
    "facts": [
      [
        "Role",
        "Designer and builder"
      ],
      [
        "Platform",
        "Android 10 and later"
      ],
      [
        "Versions",
        "1.0 to 2.2, December 2026"
      ],
      [
        "Privacy",
        "On the phone only: no internet, no location"
      ]
    ],
    "live": [
      "/download/ghost-camera-2.2.apk",
      "Download for Android"
    ],
    "hero": [
      "ghost",
      "The menu, the first welcome screen with Ghost the chameleon, and the photo modes"
    ],
    "sections": [
      {
        "stage": "Discover",
        "h": "The problem: the camera expects you to be the photographer",
        "p": [
          "A phone camera opens on a strip of modes and a row of icons. To get a good photo at night, of a moving child or of a page, the person has to know which mode fits, and often has to know what ISO or exposure means.",
          "Ghost starts from the opposite idea. As the product brief puts it: from a camera that captures images to a camera that understands intention, guides creativity and preserves meaningful experiences."
        ]
      },
      {
        "stage": "Discover",
        "h": "Desk research: what a phone camera already offers",
        "p": "The project began with a review of the camera that came with my phone and of what big cameras do well. No interviews or surveys have been done yet, so what people want from Ghost is still an assumption to test.",
        "table": [
          [
            "Reviewed",
            "What it does well",
            "What it leaves open"
          ],
          [
            "Main camera screen",
            "Flash, exposure, zoom presets, filters and a mode strip are one tap away",
            "Over a dozen controls and labels compete for attention around the picture"
          ],
          [
            "The More modes grid",
            "Ten extra modes in one grid, from Night and Pano to Doc scanner",
            "Modes are named by technique, not by what you want, and two labels are cut off on screen"
          ],
          [
            "Big-camera controls",
            "ISO, shutter, white balance, manual focus and RAW give full control",
            "Each setting must be understood and set by hand, scene by scene"
          ]
        ]
      },
      {
        "stage": "Discover",
        "h": "Who it is for (still assumptions)",
        "p": "These groups come from the product brief, not from research with real people yet.",
        "cols": [
          [
            "Someone who wants one good photo",
            "Points, presses once and expects the camera to decide. Wants no settings on screen."
          ],
          [
            "The creator",
            "Makes Shorts and reels. Wants shot lists, a teleprompter and every crop size from one capture."
          ],
          [
            "The hobbyist",
            "Wants big-camera control: ISO, shutter, focus peaking, RAW, histogram and bracketing."
          ],
          [
            "Someone who needs access",
            "Uses a screen reader or large text, or shoots hands-free. Needs spoken guidance and large targets."
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "Design goals and principles",
        "cols": [
          [
            "Press once",
            "An automatic scene check before every photo, so the first press has the best chance of being the only one."
          ],
          [
            "A clear camera screen",
            "Only the picture, the shutter and the guide. Everything else lives in the menu."
          ],
          [
            "On the phone",
            "No internet permission and no location. Metrics and ratings never leave the phone."
          ],
          [
            "Honest AI",
            "Rescue lifts real light and removes grain and never invents detail. Scores are advice, not a verdict on creativity."
          ],
          [
            "Accessible by default",
            "Screen reader names, 48 dp targets, large-text layouts and a volume-button shutter."
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "Ideation and priorities",
        "p": "I wrote 47 feature ideas, from an AI film director to a family memory vault, and ranked the top ten by innovation potential and complexity. The ranking is my own preliminary assessment, not a validated one.",
        "img": [
          [
            "ghost-priority",
            "The top ten ideas by innovation potential and complexity",
            1400,
            760
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "Success metrics, built into the app",
        "p": "The brief names seven UX success measures. Ghost counts each one on the phone and shows it in My style and privacy, under Your progress. There is no data from real users yet.",
        "table": [
          [
            "Measure",
            "How Ghost counts it"
          ],
          [
            "First-shot success",
            "A new scene whose first photo is not retaken within 20 seconds and does not come out soft"
          ],
          [
            "Fewer repeated captures",
            "Share of photos that are retakes"
          ],
          [
            "Time to a good photo",
            "Seconds from opening Ghost to the first photo"
          ],
          [
            "AI feature adoption",
            "Share of photos taken with the smart check"
          ],
          [
            "Story completion",
            "Share of Shorts started that are finished"
          ],
          [
            "User satisfaction",
            "A 1 to 5 rating that stays on the phone"
          ],
          [
            "Performance and battery",
            "Seconds to finish a photo, and battery used per hour off the charger"
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "User flow: press once, or start from a goal",
        "p": "Two short paths cover the main reasons to open the camera. The second replaces a list of technical modes with one question: what do you want to do?",
        "img": [
          [
            "ghost-flow",
            "Two ways in: press once, or pick a goal",
            1400,
            520
          ]
        ]
      },
      {
        "stage": "Define",
        "h": "Information architecture",
        "p": "The brief proposed an intent wheel. On a phone held in one hand it became a grid of eight goals near the top of the menu. Below it, every other feature sits in one of six panels, grouped by what you are doing rather than by technology.",
        "img": [
          [
            "ghost-ia",
            "The menu home, top to bottom",
            1400,
            832
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Iterating in versions",
        "p": "There were no separate wireframes. The app was designed in the build itself, one version at a time, and each version fixed what the last one showed. Version 1.7 cleared the camera screen and gave the menu a new structure, 2.1 rebuilt that menu around goals, and 2.2 turned the opening page into three welcome screens.",
        "img": [
          [
            "ghost-versions",
            "Thirteen versions, from the Git history",
            1400,
            706
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Ghost the guide",
        "p": "The brief compared eight mascots, from an owl to a prism. I chose a chameleon, because it stands for adapting to the scene: it strolls around the viewfinder in the scene's colours, keeps away from faces, shows the best ISO and shutter and offers one helpful tool at a time."
      },
      {
        "stage": "Design",
        "h": "Welcome screens (version 2.2)",
        "p": "Up to 2.1, Ghost opened on a single page. In 2.2 that page became three welcome screens, then the camera: meet Ghost, how Ghost checks every shot, and what else it can make. The chameleon changes colour to match each screen, and Start sends it running into the camera.",
        "list": [
          "They show once, on the first launch after an install or an update. After that Ghost opens straight to the camera.",
          "Skip sits at the top of every screen. Next, Back, swiping and page dots move between them.",
          "Each screen is announced as Page 1, 2 or 3 of 3, and every button has a spoken name and is at least 48 dp.",
          "With large text the lens moves up, so it never covers the words."
        ],
        "img": [
          [
            "ghost-welcome-1",
            "Meet Ghost",
            600,
            1301
          ],
          [
            "ghost-welcome-2",
            "Ghost checks every shot",
            600,
            1301
          ],
          [
            "ghost-welcome-3",
            "Make more than photos",
            600,
            1301
          ],
          [
            "ghost-welcome-1-large",
            "Meet Ghost at large text",
            600,
            1301
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Menu home: goals first",
        "p": "Autopilot, Looks and Edit sit at the top, one tap from the camera. Next comes the goals grid, then the timer, then two labelled groups: Shoot and create, and Settings. In version 2.0 Scan appeared twice, so in 2.1 it appears once, in the goals grid. Measure is shown but dimmed, because it needs a depth sensor.",
        "img": [
          [
            "ghost-menu",
            "Menu home",
            600,
            1301
          ],
          [
            "ghost-menu-2",
            "Menu home, lower down",
            600,
            1301
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Photo modes: one grid, grouped by intent",
        "p": "All 13 modes are one grid with an icon each, in three groups: Make something new, Get the shot, and Wide and slow. Tap a mode to start it on the camera, and Ghost says what to do next. Tap it again to stop it.",
        "img": [
          [
            "ghost-modes",
            "Photo modes",
            600,
            1301
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Shooting help and Video and stories",
        "p": "Shooting help asks where you are and what you are capturing, or takes it in your own words. Video and stories holds Cinema video, slow motion, a shot list for a Short and Plan from your idea, which turns a line such as a 30 second cafe advert into a shot list with angles and lengths, then guides each clip.",
        "img": [
          [
            "ghost-help",
            "Shooting help",
            600,
            1301
          ],
          [
            "ghost-video",
            "Video and stories",
            600,
            1301
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Design system: glass, spacing and controls",
        "list": [
          "Frosted glass panels with a fine light edge, over a blur of the live picture. Solid panels turns the glass off for people who need plainer, higher-contrast panels.",
          "One spacing system: 24 dp above each section label, 8 dp below it and 8 dp between tiles.",
          "Rows are at least 64 dp tall and buttons at least 48 dp.",
          "A row with one action always has its button on the right, such as See results, Accept or Edit script.",
          "Marigold marks buttons and selections. 17 line icons in one style cover the goals and the photo modes."
        ]
      },
      {
        "stage": "Design",
        "h": "Privacy and trust",
        "p": "The brief asked that AI reconstruction be clearly told apart from recovered detail, and that scores stay advisory. Ghost goes further where it can.",
        "list": [
          "No internet permission and no location permission. The only permissions are the camera, the microphone and vibration.",
          "Check before sharing is off by default. When it is on, Ghost warns when faces are visible and offers a copy with faces hidden.",
          "Earlier moments, the second before you press, is off by default and kept for 30 minutes only.",
          "Rescue photo lifts real light and removes grain. It never invents detail, and the photo record says so.",
          "Progress figures and ratings are counted only on the phone."
        ],
        "img": [
          [
            "ghost-privacy",
            "My style and privacy",
            600,
            1301
          ]
        ]
      },
      {
        "stage": "Design",
        "h": "Accessibility",
        "list": [
          "Every control a finger or a screen reader can reach has a spoken name and is at least 48 by 48 dp.",
          "At 130% text size, grids drop to fewer tiles per row, so no label is cut off.",
          "White text, soft grey labels and marigold all stay above 4.5 to 1 contrast over the darkest and lightest glass.",
          "Voice guide, hands-free photos and a volume-button shutter let people shoot without looking closely at the screen."
        ],
        "img": [
          [
            "ghost-large",
            "Menu home at 130% text",
            600,
            1301
          ],
          [
            "ghost-modes-large",
            "Photo modes at 130% text",
            600,
            1301
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "Testing so far",
        "p": "The checks so far are technical, run on a computer with no phone. Nobody outside the project has used Ghost yet, and no photo has been taken with a real camera in these tests.",
        "cols": [
          [
            "Real screens",
            "Each panel rendered with Android 14's real layout and drawing code, at normal and 130% text size."
          ],
          [
            "Every control",
            "All 107 controls in the seven menu panels tapped one at a time, each from a fresh panel. No crashes."
          ],
          [
            "Accessibility checks",
            "Names, target sizes and cut-off text checked on every panel and the opening page. No issues found."
          ],
          [
            "Full flows",
            "Edit words, All formats and Plan from your idea run end to end in the real screens and do what they say."
          ],
          [
            "Logic tests",
            "Unit tests for the photo and decision logic pass, including 66 checks added in version 2.0."
          ],
          [
            "What the checks changed",
            "A grid whose last row was short drew that row 1 pixel tall. It hid Scan, Measure and two photographer styles. Fixed everywhere in 2.1."
          ],
          [
            "Welcome screens",
            "In 2.2, going through all three screens, Back, swiping and Skip all pass, with no accessibility issues at normal or large text."
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "Top ten: what is in version 2.2",
        "table": [
          [
            "Idea",
            "In Ghost 2.2"
          ],
          [
            "Adaptive interface",
            "Partly: the guide spots a page, a wide view, food or night, and sets up in one tap"
          ],
          [
            "Intent wheel",
            "Yes, as a goals grid. Measure waits for a depth sensor"
          ],
          [
            "Personal photographer",
            "Yes: seven photographer styles"
          ],
          [
            "Storyboard builder",
            "Yes: Plan from your idea"
          ],
          [
            "Scene rehearsal",
            "Not yet"
          ],
          [
            "Smart group photography",
            "Partly: a voice countdown once everyone is in"
          ],
          [
            "Second chance",
            "Yes: Earlier moments, from the live preview"
          ],
          [
            "Collaborative capture",
            "Not yet: it needs shared albums and internet"
          ],
          [
            "Multi-format creator",
            "Yes for photos: square, 4:5, story, wide and thumbnail"
          ],
          [
            "Privacy shield",
            "Partly: faces only, and no location at all"
          ]
        ]
      },
      {
        "stage": "Deliver",
        "h": "What shipped, and what comes next",
        "p": "Version 2.2 is built for Android as a signed APK, and you can download it from this page. The checks are still technical: nobody outside the project has used it yet.",
        "cols": [
          [
            "Next: real phones",
            "Take photos on several phones, old and new, to check the scene check, Panorama, Silky water and Earlier moments with a real camera."
          ],
          [
            "Next: usability test",
            "Watch five to eight people take a low-light photo, find a photo mode and plan a Short from an idea, half of them new to Ghost."
          ],
          [
            "Next: TalkBack",
            "Listen through every panel with a screen reader on a real phone, not only check names and sizes."
          ],
          [
            "What to measure",
            "Start from the built-in measures: first-shot success, retakes, time to the first photo and Shorts finished."
          ]
        ]
      }
    ]
  },
};
const ORDER = [
  "nest",
  "nestai",
  "nestall",
  "verano",
  "ahara",
  "yatra",
  "remainder",
  "pangat",
  "kuyil",
  "ghost",
  "ibrd",
  "ida",
  "clock",
  "shop",
  "rest",
  "voda",
  "robin",
  "vlog",
];
