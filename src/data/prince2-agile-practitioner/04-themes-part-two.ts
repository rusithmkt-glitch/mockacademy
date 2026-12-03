import type { CourseModule } from "../types";

export const themesAgilePartTwoModule: CourseModule = {
  id: "pap-m4",
  slug: "themes-in-an-agile-context-part-two",
  order: 4,
  title: "Themes in an agile context II: plans, risk, change, progress",
  shortTitle: "Themes II",
  tagline: "The planning levels, risk burn-downs, backlog-as-change-control and honest progress maths.",
  description:
    "The remaining four themes tailored to agile delivery: a plan hierarchy from release plan to daily board, risk managed by probing and burn-down rather than by list, change welcomed through the ranked backlog inside delegation, and progress reported as flow evidence the board can act on.",
  scene: "planning",
  sessions: [
    {
      id: "themes-in-an-agile-context-part-two/plans-in-agile",
      slug: "plans-in-agile",
      title: "Plans in an agile context",
      summary:
        "Release plan, iteration plan, daily plan: what each level fixes, what each leaves flexible, and how stages map onto releases.",
      durationMinutes: 13,
      objectives: [
        "Describe the agile planning levels and the horizon of each",
        "Map PRINCE2 stage plans onto release and sprint cadence",
        "Explain why detail increases as the horizon shortens",
      ],
      sections: [
        {
          id: "pap-m4-s1-1",
          paragraphs: [
            "Agile planning is a hierarchy of horizons. The **release plan** spans the project or stage: which MoSCoW bands land in which release, against fixed release dates — for the Digital Shopfront, reorder flow and compliance in release two, bulk migration later. The **iteration plan** is the sprint: selected backlog, a sprint goal, task-level thinking by the team. The **daily plan** is the board and the stand-up: today's moves against the sprint goal.",
            "Each level fixes what its horizon can honestly fix and leaves the rest flexible: the release plan fixes dates and bands, not stories; the sprint plan fixes goal and scope slice, not task order beyond the team's daily judgement.",
          ],
          callout: {
            tone: "tip",
            title: "Detail follows certainty",
            body: "Planning detail should match the horizon's certainty: bands and dates at release level, stories and goal at sprint level, tasks at day level. Over-detailing a distant horizon is waste wearing a planning costume.",
          },
        },
        {
          id: "pap-m4-s1-2",
          heading: "Stages over releases",
          paragraphs: [
            "On the Digital Shopfront the three stages each contain two sprints and end at a release, so the stage boundary and the release review coincide: the board sees working product and stage evidence in one meeting. That alignment is deliberate tailoring — where releases and stages diverge, the board still meets at boundaries, but the evidence rhythm follows releases.",
            "The stage plan therefore reads as a release plan plus governance: tolerances, decision points, external gates like Priya's, and the exception route. Everything below it is agile.",
          ],
          bullets: [
            "Stage plan = release plan plus tolerances, gates and decision points",
            "Align boundaries with releases where the cadence allows",
            "Sprint plans live below the stage plan and flex inside it",
          ],
        },
        {
          id: "pap-m4-s1-3",
          heading: "Plans on a page",
          paragraphs: [
            "A blended project's wrapper plan can be genuinely small: one page carrying vision, stage tolerances, release dates, MoSCoW shape, gates and the exception route. Its brevity is not laziness — the detail lives where it changes least often and is consulted most: the backlog, the board, the definition of done.",
          ],
        },
      ],
      keyPoints: [
        "Three horizons: release plan (bands and dates), iteration plan (goal and slice), daily plan (moves).",
        "Each level fixes only what its horizon can honestly fix.",
        "Stage plans align with releases where cadence allows; evidence rhythm follows releases.",
        "A page-sized wrapper plan is tailoring, not neglect — detail lives in the artefacts.",
      ],
      knowledgeCheck: {
        id: "pap-m4-s1-kc",
        question: "What should a release plan for the Digital Shopfront fix?",
        options: [
          "Task order for every sprint through to closure",
          "MoSCoW bands per release against fixed release dates, with gates and tolerances",
          "Individual story acceptance criteria for all six sprints",
          "Daily stand-up agendas for the team",
        ],
        correctOption: 1,
        explanation:
          "The release horizon honestly fixes bands, dates, gates and tolerances. Task order, criteria detail and daily moves belong to shorter horizons where certainty actually exists.",
      },
    },
    {
      id: "themes-in-an-agile-context-part-two/risk-in-agile",
      slug: "risk-in-agile",
      title: "Risk in an agile context",
      summary:
        "Probing as risk response, the risk burn-down chart, and keeping named risks alive between sprints.",
      durationMinutes: 13,
      objectives: [
        "Explain how iterative delivery itself acts as a risk response",
        "Read and maintain a risk burn-down chart",
        "Keep named risks owned and visible across sprints",
      ],
      sections: [
        {
          id: "pap-m4-s2-1",
          paragraphs: [
            "Agile delivery is a risk strategy before it is a delivery strategy: ordering the backlog by value **and** uncertainty probes the dangerous items while reaction is cheap, and each increment retires a slice of 'we don't know'. The Digital Shopfront's sprint-one migration spike is the textbook move — nine points spent to discover, in week two, what a plan-driven approach would have discovered at integration.",
            "Classic responses still apply inside the blend: mitigate (re-sequence the migration), share (Mistry Build carries the legacy interface risk contractually), accept (pilot-scale load risk, monitored), avoid (drop a payment feature from release one). What changes is tempo: responses are tested in sprints, not scheduled in quarters.",
          ],
          callout: {
            tone: "tip",
            title: "Probe = mitigate, priced in points",
            body: "A spike or thin slice aimed at an uncertainty is a mitigation with a known cost in points and a known date. That is cheaper certainty than any document.",
          },
        },
        {
          id: "pap-m4-s2-2",
          heading: "The risk burn-down",
          paragraphs: [
            "A **risk burn-down chart** plots estimated risk exposure remaining against time: each risk carries an exposure estimate (impact times probability), and the line falls as responses land. It gives the board what a risk register alone cannot — a trend. A flat risk line mid-project says responses are not landing; a climbing line says new exposure is arriving faster than it is being retired.",
            "Maintain it like the sprint burn-down: same radiators, same honesty, same allergy to comfort. A risk burn-down drawn from stale estimates is a fiction with axes.",
          ],
          bullets: [
            "Exposure per risk = impact × probability; chart the remaining total",
            "Flat line: responses not landing — chase owners, not numbers",
            "Climbing line: new exposure outpacing retirement — revisit scope and probes",
          ],
        },
        {
          id: "pap-m4-s2-3",
          heading: "Risks that outlive sprints",
          paragraphs: [
            "Some risks are slower than the cadence: Priya's compliance gate, the legacy migration, pilot churn. These live in the project risk register with owners and review dates, surfacing at stand-ups only when they move. The failure shape is sprint myopia — risks that no sprint owns quietly nobody's, until the gate arrives.",
            "The blend's answer is dual visibility: sprint-level risks on the team board, project-level risks on the wrapper's register and radiator, both reviewed at their own rhythm.",
          ],
        },
      ],
      keyPoints: [
        "Backlog ordering by value and uncertainty is risk response built into delivery.",
        "Spikes are mitigations with a known point cost and date.",
        "Risk burn-down charts show exposure trend; flat or climbing lines are calls to action.",
        "Slow risks need register ownership and their own review rhythm, not sprint myopia.",
      ],
      knowledgeCheck: {
        id: "pap-m4-s2-kc",
        question: "A project risk burn-down line has been flat for three sprints despite responses being 'in progress'. What is the most likely reading?",
        options: [
          "The responses are working and exposure is stable by design",
          "Responses are not landing; owners and actions need chasing",
          "The chart should be replaced by a sprint burn-down",
          "Risk exposure cannot be estimated, so the chart is meaningless",
        ],
        correctOption: 1,
        explanation:
          "A flat exposure trend with responses claimed in progress usually means responses are not completing or not reducing exposure. The chart's job is to provoke that chase early, while responses are still cheap.",
      },
    },
    {
      id: "themes-in-an-agile-context-part-two/change-in-agile",
      slug: "change-in-agile",
      title: "Change in an agile context",
      summary:
        "Backlog-as-change-control inside delegation, formal change at the baselines, and a worked mid-project regulation change.",
      durationMinutes: 13,
      objectives: [
        "Distinguish backlog-level change from baseline-level change",
        "Route a worked change request to the correct authority",
        "Explain why welcomed change still needs recorded decisions",
      ],
      sections: [
        {
          id: "pap-m4-s3-1",
          paragraphs: [
            "Change on the Digital Shopfront arrives weekly: pilot requests, supplier constraints, Priya's findings. Most of it is **backlog-level change** — new or reordered items inside the product owner's delegation — and it needs no ceremony beyond a ranked entry and a visible displacement. The ranking is the control; the Won't-this-time list is the memory.",
            "Some change is **baseline-level**: it touches a board-fixed release date, a stage tolerance, a contracted commitment or the business case's benefits profile. That change travels the formal route — issue logged, options assessed, board decision — because those baselines are the board's property.",
          ],
          callout: {
            tone: "exam",
            title: "The routing test",
            body: "Ask one question: does this change touch a board-fixed baseline or tolerance? No — backlog, ranked, recorded. Yes — formal change authority, options, decision. The paper's wrong options route one as the other.",
          },
        },
        {
          id: "pap-m4-s3-2",
          heading: "Worked: the regulation change",
          paragraphs: [
            "Mid-sprint three, Priya flags incoming payment-surcharge rules affecting release two's checkout. Assess it at both altitudes: at delivery, the checkout stories gain acceptance criteria and the backlog reorders — Fern's call, inside delegation. At governance, if complying moves release two's date or breaches the stage tolerance, Sam logs an issue and takes options to the board: hold date with reduced scope, move the gate with pilot consent, or fund an extra sprint.",
            "Both halves happen; neither waits for the other. The failure shapes are the one-altitude answers: team absorbs a date-level change silently, or board micromanages story-level criteria.",
          ],
          bullets: [
            "Delivery altitude: criteria updated, backlog reordered, displacement visible",
            "Governance altitude: issue logged, options costed, board decides on baselines",
            "Record both decisions so the 'why' survives the sprint",
          ],
        },
        {
          id: "pap-m4-s3-3",
          heading: "Welcomed, not unrecorded",
          paragraphs: [
            "'Embrace change' does not mean change leaves no trace. Every accepted change displaces something, and the displacement is the information stakeholders need: what left the release, why, and on whose authority. Releases where scope silently shinks breed the same distrust as releases where scope silently grows.",
          ],
        },
      ],
      keyPoints: [
        "Backlog-level change: ranked entry, visible displacement, product owner's call.",
        "Baseline-level change: issue, options, board decision — baselines are board property.",
        "One routing question: does it touch a board-fixed baseline or tolerance?",
        "Welcomed change still records its displacements; silent scope moves breed distrust.",
      ],
      knowledgeCheck: {
        id: "pap-m4-s3-kc",
        question: "A pilot requests a new basket-sharing feature mid-project; it touches no baseline or tolerance. What is the correct handling?",
        options: [
          "Formal change request to the board before any discussion",
          "Backlog entry ranked by Fern against existing items, with displacement visible if it enters a release",
          "Immediate insertion into the current sprint to delight the pilot",
          "Refusal until release three planning",
        ],
        correctOption: 1,
        explanation:
          "Baseline-neutral change belongs in the ranked backlog: welcomed, ordered by value, and visible in what it displaces. Board escalation wastes authority; mid-sprint insertion breaks the timebox; blanket refusal ignores legitimate value.",
      },
    },
    {
      id: "themes-in-an-agile-context-part-two/progress-in-agile",
      slug: "progress-in-agile",
      title: "Progress in an agile context",
      summary:
        "Burn charts, flow diagrams and velocity ranges as progress evidence — and the exception trigger when forecasts leave tolerance.",
      durationMinutes: 13,
      objectives: [
        "Read burn-up, burn-down and cumulative flow evidence for progress",
        "Build a completion forecast as a range from empirical velocity",
        "Identify the moment a forecast becomes an exception",
      ],
      sections: [
        {
          id: "pap-m4-s4-1",
          paragraphs: [
            "Progress in the blend is **flow evidence**, not opinion: the sprint burn-down for the current box, a burn-up for release scope completed against total, a cumulative flow diagram for queue health, and velocity history for forecasting. Each answers a different question — are we finishing? are we completing value? where is work piling up? what can we expect? — and together they replace 'percent complete' entirely.",
            "For the board, the translation matters more than the charts: 'release two's Must band is 78% complete with one sprint left, and the cumulative flow shows testing as the current constraint' is a decision-ready sentence.",
          ],
          callout: {
            tone: "tip",
            title: "Charts to sentences",
            body: "Every radiator owes the board one plain sentence: what it shows, what it means, what is proposed. Charts without sentences invite each reader to invent their own meaning.",
          },
        },
        {
          id: "pap-m4-s4-2",
          heading: "Forecasting as a range",
          paragraphs: [
            "With velocity at 30, 34 and 36, sprint four under way and about 130 points remaining across the bands, the honest forecast is **six to seven sprints**, not 'six'. The range carries the variance the history shows; a single number pretends the variance away. Boards can plan against ranges — they cannot plan against false precision, they can only be surprised by it.",
            "Update the range at every boundary and state what moved it: scope added, velocity shifted, impediments consumed. A range that never moves across sprints of turbulence is not stable; it is stale.",
          ],
          bullets: [
            "Range from empirical velocity: remaining points divided by low and typical velocity",
            "State the movers: scope change, velocity shift, impediment spend",
            "Restate at every boundary; staleness masquerades as stability",
          ],
        },
        {
          id: "pap-m4-s4-3",
          heading: "When the forecast leaves tolerance",
          paragraphs: [
            "The exception trigger is arithmetic, not mood: when the forecast range crosses a board-fixed date or a stage tolerance, the project manager reports an exception **now**, with options — descope, extend with funding, split the release, or stop with value banked. Waiting for certainty before reporting a forecast breach is the classic failure: certainty arrives as the breach itself.",
            "On the Digital Shopfront, the sprint-four migration re-sequencing moved the completion range to six-or-seven sprints against a six-sprint plan: a watch item while the range still touches tolerance, an exception the moment its low end crosses it.",
          ],
        },
      ],
      keyPoints: [
        "Progress evidence: burn-down (finishing), burn-up (value), cumulative flow (queues), velocity (forecast).",
        "Forecasts are ranges with stated movers, restated every boundary.",
        "Exception triggers when the forecast range crosses a fixed date or tolerance — report then, not at certainty.",
        "Translate every radiator into one decision-ready sentence for the board.",
      ],
      knowledgeCheck: {
        id: "pap-m4-s4-kc",
        question: "The completion forecast range moves from 'six sprints' to 'six to seven' against a six-sprint plan and stage tolerance. What is the correct status?",
        options: [
          "Green — the plan still says six",
          "A watch item now, becoming an exception when the range's low end crosses the tolerance",
          "An immediate exception regardless of the range",
          "No report needed until a sprint actually overruns",
        ],
        correctOption: 1,
        explanation:
          "A range touching tolerance is a forecast watch item; it becomes an exception when the forecast — not the outcome — crosses the boundary. Reporting only at certainty converts forecasts into surprises.",
      },
    },
  ],
};
