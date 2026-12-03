import type { CourseModule } from "../types";

export const agileFrameworksModule: CourseModule = {
  id: "paf-m2",
  slug: "agile-frameworks",
  order: 2,
  title: "Scrum, Kanban and Lean",
  shortTitle: "Frameworks",
  tagline: "The three frameworks the Foundation paper expects you to separate cleanly.",
  description:
    "Scrum's roles, events and artefacts with their timeboxes; Kanban's flow practices and metrics; Lean's seven principles and its definition of waste. Each session ends with the contrasts the exam loves to test.",
  scene: "delivery",
  sessions: [
    {
      id: "agile-frameworks/scrum-roles-and-events",
      slug: "scrum-roles-and-events",
      title: "Scrum roles and events",
      summary:
        "Three roles, five events, every timebox fixed: the skeleton of Scrum and why none of it is optional decoration.",
      durationMinutes: 13,
      objectives: [
        "Name the three Scrum roles and the accountability of each",
        "List the five Scrum events with their purpose and timeboxed nature",
        "Explain why timeboxes are fixed rather than extended",
      ],
      sections: [
        {
          id: "paf-m2-s1-1",
          paragraphs: [
            "Scrum is a lightweight frame for complex work: three roles, five events, three artefacts, and a heartbeat called the **sprint**. Everything in it exists to create regularity — fixed moments where decisions, inspection and adaptation are guaranteed to happen.",
          ],
          bullets: [
            "**Product owner** — accountable for maximising the value of the work and for the product backlog: its order, its clarity, its transparency. One person, one neck, one ordering.",
            "**Scrum master** — accountable for Scrum being understood and enacted: coaching, removing impediments, protecting the team from outside interruption. A servant leader, not a project manager.",
            "**Developers** — the people doing the work, self-organising around how to turn backlog into increment. No one tells them how; they own the 'how'.",
          ],
        },
        {
          id: "paf-m2-s1-2",
          heading: "The five events",
          paragraphs: [
            "The **sprint** is the container — a fixed length, commonly one to four weeks, during which a usable increment is produced. Inside it sit four more events, each timeboxed, each with one job.",
          ],
          bullets: [
            "**Sprint planning** — what can be done this sprint, and how; output is the sprint backlog and a sprint goal",
            "**Daily scrum** — a short daily inspection of progress toward the sprint goal; the developers' meeting, not a status report to management",
            "**Sprint review** — inspect the increment with stakeholders; adapt the product backlog on what is learned",
            "**Sprint retrospective** — inspect the team's own way of working; adapt process, tools and relationships",
          ],
          callout: {
            tone: "exam",
            title: "Timebox means ceiling, not target",
            body: "A timebox is a maximum. If planning finishes early, it ends early; if it overruns, it still ends — the unfinished discussion is the signal, not a reason to extend. Options offering 'extend the sprint by a day' are always wrong.",
          },
        },
        {
          id: "paf-m2-s1-3",
          heading: "Why the rhythm matters",
          paragraphs: [
            "Each event is an inspect-and-adapt loop at a different altitude: daily for progress, sprint-end for product, retrospective for process. Miss one and a whole class of feedback stops arriving — which is why Scrum treats the events as mandatory, not menu items.",
            "On a blended PRINCE2 Agile project these events sit **inside** the stage: the board still sees stage boundaries and exception reports, while the sprint rhythm carries delivery.",
          ],
        },
      ],
      keyPoints: [
        "Three roles: product owner (value and backlog), scrum master (Scrum itself), developers (the how).",
        "Five events: sprint, planning, daily scrum, review, retrospective — all timeboxed.",
        "A timebox is a ceiling; overrunning it hides the signal it exists to surface.",
        "On blended projects the sprint rhythm runs inside PRINCE2 stages.",
      ],
      knowledgeCheck: {
        id: "paf-m2-s1-kc",
        question: "Who is accountable for the order and transparency of the product backlog in Scrum?",
        options: [
          "The scrum master",
          "The project manager",
          "The product owner",
          "The developers collectively",
        ],
        correctOption: 2,
        explanation:
          "The product owner owns backlog ordering and clarity — one accountable person so that priority disputes resolve in one place. The scrum master coaches and removes impediments; the developers own how the work is done.",
      },
    },
    {
      id: "agile-frameworks/scrum-artefacts-and-flow",
      slug: "scrum-artefacts-and-flow",
      title: "Scrum artefacts and flow",
      summary:
        "Product backlog, sprint backlog, increment and the definition of done — plus the burn-down as an honesty instrument.",
      durationMinutes: 12,
      objectives: [
        "Describe each Scrum artefact and what makes it trustworthy",
        "Explain the definition of done and what changes without one",
        "Read a sprint burn-down chart at a glance",
      ],
      sections: [
        {
          id: "paf-m2-s2-1",
          paragraphs: [
            "Scrum's three artefacts are not documents; they are **commitments made visible**. The **product backlog** is the ordered list of everything that might be needed — the single source of work, ranked by the product owner. The **sprint backlog** is the slice selected for this sprint plus the plan for delivering it, owned by the developers. The **increment** is the sum of everything completed this sprint and all sprints before — usable, not 'nearly done'.",
            "What makes an increment real is the **definition of done**: the shared, explicit standard an item must meet to count. Without it, 'done' means whatever the speaker needs it to mean, and progress reports become fiction.",
          ],
          callout: {
            tone: "tip",
            title: "Definition of done in one line",
            body: "The definition of done is the team's promise of what 'complete' means — built, tested, integrated, accepted — applied to every item without negotiation.",
          },
        },
        {
          id: "paf-m2-s2-2",
          heading: "The burn-down",
          paragraphs: [
            "A sprint burn-down plots work remaining against time in the sprint. Its value is not the line itself but the **gap between the line and the ideal**: a flat line mid-sprint says work is not completing, a climbing line says scope grew mid-sprint.",
            "Read it as a question-generator, not a verdict. 'Why did remaining work jump on day six?' is a conversation the chart forces; without it, the same fact surfaces at the review, two weeks late.",
          ],
          bullets: [
            "Flat line: items started but not finishing — check item size and impediments",
            "Climbing line: scope entered mid-sprint — the sprint goal is under attack",
            "Steep early drop: work was smaller than estimated — useful velocity data",
          ],
        },
        {
          id: "paf-m2-s2-3",
          heading: "Transparency is the point",
          paragraphs: [
            "Artefacts, events and charts all serve one Scrum pillar alongside inspection and adaptation: **transparency**. A hidden backlog, a private burn-down or an unwritten definition of done each breaks the loop, because inspection of fiction produces adaptation to fiction.",
          ],
        },
      ],
      keyPoints: [
        "Product backlog (ordered everything), sprint backlog (this sprint's slice and plan), increment (usable sum).",
        "The definition of done makes 'complete' a shared, non-negotiable standard.",
        "Burn-down charts generate questions early; the gap to ideal is the signal.",
        "Transparency, inspection and adaptation are the pillars the artefacts serve.",
      ],
      knowledgeCheck: {
        id: "paf-m2-s2-kc",
        question: "A sprint burn-down line climbs on day six. What does that most directly indicate?",
        options: [
          "The team's velocity has improved",
          "Work remaining has grown — scope entered the sprint mid-flight",
          "The sprint should be extended to recover",
          "The definition of done is too strict",
        ],
        correctOption: 1,
        explanation:
          "A rising burn-down means remaining work increased: something was added after planning. The chart's job is to surface that immediately so the product owner and team can protect or renegotiate the sprint goal — not to justify extending the timebox.",
      },
    },
    {
      id: "agile-frameworks/kanban-and-flow",
      slug: "kanban-and-flow",
      title: "Kanban and flow",
      summary:
        "Visualise, limit WIP, manage flow: Kanban's practices, its metrics, and how it differs from Scrum.",
      durationMinutes: 13,
      objectives: [
        "List Kanban's general practices and the purpose of WIP limits",
        "Distinguish lead time, cycle time and throughput",
        "Contrast Kanban's evolutionary change with Scrum's prescribed rhythm",
      ],
      sections: [
        {
          id: "paf-m2-s3-1",
          paragraphs: [
            "Kanban starts from a different place than Scrum: not 'adopt a new rhythm' but **start with what you do now, then change evolutionarily**. Its power comes from making work visible and then constraining it.",
          ],
          bullets: [
            "**Visualise the workflow** — a board showing every state work passes through, so queues stop being invisible",
            "**Limit work in progress (WIP)** — explicit caps per state; the single highest-leverage Kanban move",
            "**Manage flow** — watch work move, smooth the bottlenecks, keep value flowing rather than pushing batches",
            "**Make policies explicit** — write down how work enters, moves and leaves, so improvement has a baseline",
            "**Implement feedback loops** — regular cadences to inspect flow and adapt",
            "**Improve collaboratively, evolve experimentally** — change the system in small, testable steps",
          ],
        },
        {
          id: "paf-m2-s3-2",
          heading: "Why WIP limits bite",
          paragraphs: [
            "Unlimited WIP feels productive and is not: five half-finished items deliver nothing, while one finished item delivers value. A WIP limit forces the painful, useful conversation — 'what stops instead?' — and exposes bottlenecks as visible queues rather than hidden stress.",
            "In Kanban, work is **pulled**: a team member takes the next item only when capacity frees. Push systems load people to stated capacity and then discover the real capacity is lower.",
          ],
          callout: {
            tone: "note",
            title: "Stop starting, start finishing",
            body: "If a Kanban board's states are chronically full, the fix is not more people — it is fewer concurrent items. WIP limits convert hidden overload into visible, manageable choice.",
          },
        },
        {
          id: "paf-m2-s3-3",
          heading: "The metrics, and Kanban versus Scrum",
          paragraphs: [
            "**Lead time** is the clock from request to delivery; **cycle time** from when work starts to when it finishes; **throughput** is how many items complete per period. Together they let a team forecast honestly: 'we finish about seven items a week, so this queue is roughly three weeks.'",
            "Against Scrum, the contrasts the paper tests: Kanban prescribes **no roles, no timeboxed iterations and no mandatory reset** — change is evolutionary and roles stay as they are. Scrum prescribes roles, events and a sprint heartbeat. Both serve complex work; Kanban suits continuous flow (support, operations, steady demand), Scrum suits rhythmic product development.",
          ],
        },
      ],
      keyPoints: [
        "Kanban: start where you are, visualise, limit WIP, manage flow, make policies explicit, feedback loops, evolve experimentally.",
        "WIP limits turn hidden overload into visible choice; pull beats push.",
        "Lead time (request to delivery), cycle time (start to finish), throughput (items per period).",
        "Kanban prescribes no roles or timeboxes; Scrum prescribes both. Flow versus rhythm.",
      ],
      knowledgeCheck: {
        id: "paf-m2-s3-kc",
        question: "Which statement about Kanban is correct?",
        options: [
          "Kanban requires a scrum master and timeboxed sprints",
          "Kanban starts from the current way of working and changes evolutionarily, using WIP limits and flow metrics",
          "Kanban forbids measuring lead time or cycle time",
          "Kanban replaces the product backlog with a fixed annual plan",
        ],
        correctOption: 1,
        explanation:
          "Kanban's first practice is to start with what you do now; change arrives evolutionarily through visualisation, WIP limits and flow management. It prescribes no roles or iterations, and its metrics — lead time, cycle time, throughput — are central.",
      },
    },
    {
      id: "agile-frameworks/lean-thinking",
      slug: "lean-thinking",
      title: "Lean thinking",
      summary:
        "The seven Lean principles, what counts as waste in delivery, and 'see the whole' as the antidote to local optimisation.",
      durationMinutes: 12,
      objectives: [
        "Recall the seven Lean principles",
        "Identify common forms of waste in knowledge work",
        "Explain why optimising one team can damage the whole system",
      ],
      sections: [
        {
          id: "paf-m2-s4-1",
          paragraphs: [
            "Lean arrived from manufacturing but its principles are about **value and waste** anywhere work flows. The Foundation paper expects the seven principles and, more importantly, the instinct behind them.",
          ],
          bullets: [
            "**Eliminate waste** — anything that delivers no value: partially done work, extra features, handoffs, waiting, relearning",
            "**Amplify learning** — short cycles, feedback, experiments; knowledge is the product of delivery",
            "**Decide as late as possible** — keep options open until the last responsible moment, when you know the most",
            "**Deliver as fast as possible** — speed compresses the learning loop and reduces the cost of being wrong",
            "**Empower the team** — the people closest to the work make the detailed decisions",
            "**Build integrity in** — quality is designed and tested in continuously, not inspected on at the end",
            "**See the whole** — optimise the system, not the component",
          ],
        },
        {
          id: "paf-m2-s4-2",
          heading: "Waste in knowledge work",
          paragraphs: [
            "The wasteful forms Lean names map uncomfortably well onto ordinary project life: **partially done work** (code written, never released), **extra features** (built because they were in a document, not because anyone needs them), **task switching**, **handoffs** that lose context, **waiting** for approvals, and **relearning** what nobody wrote down.",
            "Notice what is missing from that list: people. Lean treats waste as a property of the system, never of the worker — which is why 'eliminate waste' pairs with 'empower the team' rather than contradicting it.",
          ],
          callout: {
            tone: "exam",
            title: "Decide as late as possible",
            body: "This principle is not procrastination. It means deferring irreversible decisions until the last responsible moment, when information is richest — and making them promptly then.",
          },
        },
        {
          id: "paf-m2-s4-3",
          heading: "See the whole",
          paragraphs: [
            "The deepest Lean principle is systemic: a team optimising its own output can starve or flood its neighbours. Faster development with unchanged testing creates a queue, not value. 'See the whole' is why flow metrics measure end-to-end lead time rather than departmental busyness.",
            "On a blended project this is the argument for board-level flow visibility: the stage report should show value reaching users, not activity inside teams.",
          ],
        },
      ],
      keyPoints: [
        "Seven Lean principles: eliminate waste, amplify learning, decide late, deliver fast, empower, build integrity in, see the whole.",
        "Waste includes partially done work, extra features, handoffs, waiting and relearning — never people.",
        "'Decide as late as possible' means the last responsible moment, not procrastination.",
        "Optimise the system end to end; local speed that creates queues is not value.",
      ],
      knowledgeCheck: {
        id: "paf-m2-s4-kc",
        question: "Which of these is treated as waste in Lean thinking?",
        options: [
          "Partially done work that has not yet delivered value",
          "Timeboxed iteration planning",
          "Daily inspection of progress toward a goal",
          "Empowering the team to choose its own techniques",
        ],
        correctOption: 0,
        explanation:
          "Partially done work delivers nothing yet consumes capacity and decays — classic Lean waste. Planning, inspection and empowerment are value-enabling practices, not waste.",
      },
    },
  ],
};
