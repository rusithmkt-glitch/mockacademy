import type { CourseModule } from "../types";

export const requirementsEstimationMetricsModule: CourseModule = {
  id: "pap-m5",
  slug: "requirements-estimation-and-metrics",
  order: 5,
  title: "Requirements, estimation and metrics at depth",
  shortTitle: "Requirements and metrics",
  tagline: "Refinement as a decision tool, estimation under scrutiny, and metrics that survive contact with targets.",
  description:
    "The Practitioner paper's favourite territory: stories that must be split and critiqued under time pressure, estimates that become forecasts and then commitments, and the metrics that stop telling the truth the moment they become targets. Each session works the Digital Shopfront numbers.",
  scene: "delivery",
  sessions: [
    {
      id: "requirements-estimation-and-metrics/refinement-at-decision-depth",
      slug: "refinement-at-decision-depth",
      title: "Refinement at decision depth",
      summary:
        "Splitting stories that are too big, critiquing criteria that are too vague, and keeping refinement just in time.",
      durationMinutes: 13,
      objectives: [
        "Split an oversized story along value lines rather than technical lines",
        "Critique acceptance criteria for testability and purpose",
        "Keep refinement just in time without starving the next sprint",
      ],
      sections: [
        {
          id: "pap-m5-s1-1",
          paragraphs: [
            "Release one's reorder flow arrives in refinement as a single 21-point story: 'wholesale customer can reorder'. At a velocity around 33 it would eat two-thirds of a sprint and deliver nothing until it delivers everything — the classic oversized story.",
            "Split along **value lines**, not technical lines: reorder from last basket (8), edit basket before lock (5), confirmation with slot and price (4), reorder history (4). Each slice is independently usable by a pilot and independently testable; the technical-layer split — database, API, UI — would have produced four items none of which a wholesaler could touch.",
          ],
          callout: {
            tone: "tip",
            title: "The split test",
            body: "After splitting, ask of each piece: could a pilot use this alone and get value? If yes, the split follows value. If every piece answers no, you have sliced a cake into ingredients.",
          },
        },
        {
          id: "pap-m5-s1-2",
          heading: "Critiquing criteria",
          paragraphs: [
            "Criteria fail in two directions: too vague to mark ('the basket page loads quickly') or too implementation-bound to flex ('the page uses a 200ms cache'). Strong criteria state observable outcomes a pilot or tester could check: edits lock at 6am with a visible countdown; confirmation shows delivery slot and unit price; an empty last-basket state offers the catalogue instead of an error.",
            "In scenario items, the correct option usually sharpens criteria **with** the team and product owner before the sprint, not after a review dispute. Criteria written in argument are criteria tested in argument.",
          ],
          bullets: [
            "Observable outcomes, checkable by a tester or pilot",
            "Neither vague ('quickly') nor implementation-bound ('200ms cache')",
            "Agreed in refinement, before selection — not litigated at review",
          ],
        },
        {
          id: "pap-m5-s1-3",
          heading: "Just in time, not just enough",
          paragraphs: [
            "Refinement runs one sprint ahead: enough of the backlog sharpened that the next planning never stalls, no more. On the Digital Shopfront that is roughly the next 40 points per refinement cycle. Refining six sprints out wastes effort on items velocity and learning will rewrite; refining nothing guarantees planning meetings that discover stories instead of selecting them.",
          ],
        },
      ],
      keyPoints: [
        "Split oversized stories along value lines: each slice usable and testable alone.",
        "Strong criteria are observable outcomes — neither vague nor implementation-bound.",
        "Criteria are agreed in refinement before selection, not argued at review.",
        "Refine about one sprint ahead; more is waste, less starves planning.",
      ],
      knowledgeCheck: {
        id: "pap-m5-s1-kc",
        question: "A 21-point 'wholesale customer can reorder' story must be split for a two-week sprint. Which split is strongest?",
        options: [
          "Database layer, API layer, UI layer, testing",
          "Reorder from last basket; edit before lock; confirmation with slot and price; reorder history",
          "Happy path first, then all error paths as one story",
          "One story per sprint across three sprints unchanged",
        ],
        correctOption: 1,
        explanation:
          "Value-line splits yield independently usable, testable slices a pilot gains from immediately. Technical layers and deferred error paths produce items no user can touch; leaving it whole breaks the sprint.",
      },
    },
    {
      id: "requirements-estimation-and-metrics/estimation-under-scrutiny",
      slug: "estimation-under-scrutiny",
      title: "Estimation under scrutiny",
      summary:
        "Planning poker disagreement as signal, what never gets re-estimated, and forecasts that survive becoming commitments.",
      durationMinutes: 13,
      objectives: [
        "Use estimation disagreement to surface hidden assumptions",
        "Apply the rules on re-estimation and partial credit",
        "Protect forecasts from hardening into commitments",
      ],
      sections: [
        {
          id: "pap-m5-s2-1",
          paragraphs: [
            "In planning poker the spread is the product. When Dev says 8 and a new developer says 3 for the basket-edit slice, the gap is not noise to average away — it is an undisclosed assumption: Dev knows the 6am lock touches the legacy batch job. The conversation the gap forces is worth more than the number it produces.",
            "Averaging estimates silently, or letting the loudest voice set them, deletes that conversation and with it the project's cheapest risk discovery mechanism.",
          ],
          callout: {
            tone: "exam",
            title: "Never average the spread",
            body: "Options that resolve estimation disagreement by averaging, voting without discussion, or manager fiat all destroy the assumption-surfacing loop. Discuss the gap, then re-estimate.",
          },
        },
        {
          id: "pap-m5-s2-2",
          heading: "What never gets re-estimated",
          paragraphs: [
            "Two rules keep velocity honest. **Completed work is never re-estimated**: a story estimated at 5 that took ten days still counts as 5 — the variance informs future sizing, not past bookkeeping. **Partial credit does not exist**: a story 90% done contributes zero points to velocity, because 90% done delivers nothing a user can touch.",
            "Both rules feel harsh and are protective: without them, velocity becomes editable, and an editable velocity is a target in disguise.",
          ],
          bullets: [
            "Completed stories keep their estimate; variance feeds future sizing",
            "Unfinished stories contribute zero, however close they look",
            "Velocity computed from completed points only, per iteration",
          ],
        },
        {
          id: "pap-m5-s2-3",
          heading: "When forecasts harden",
          paragraphs: [
            "The dangerous moment is administrative: a forecast range of 'six to seven sprints' enters a board minute as 'completion: six sprints', and from then on every conversation defends the number rather than reading the evidence. Guard against it by restating ranges in the same words every time, naming the movers, and treating any request to 'commit to the low end' as what it is — a request to convert a measurement into a promise.",
            "Cross-team comparison is the same corruption at scale: team A's 34 points and team B's 34 points measure different teams' scales, and ranking them teaches both to inflate.",
          ],
        },
      ],
      keyPoints: [
        "Estimation spread is signal: discuss the gap before re-estimating.",
        "Completed work keeps its estimate; unfinished work scores zero points.",
        "Velocity from completed points only — editable velocity is a target in disguise.",
        "Ranges harden into commitments through minutes and comparisons; restate them alive.",
      ],
      knowledgeCheck: {
        id: "pap-m5-s2-kc",
        question: "A story estimated at 5 points is unfinished at sprint end, roughly 90% complete. How does it affect velocity?",
        options: [
          "It contributes 4.5 points, rounded per team convention",
          "It contributes zero points; only completed stories count",
          "It is re-estimated at 8 to explain the overrun",
          "It carries into next sprint's velocity as credit",
        ],
        correctOption: 1,
        explanation:
          "Partial credit makes velocity editable and turns it into a target. Ninety percent done delivers nothing usable, so it counts nothing; the story returns to the backlog and completes in a later sprint.",
      },
    },
    {
      id: "requirements-estimation-and-metrics/metrics-that-survive-targets",
      slug: "metrics-that-survive-targets",
      title: "Metrics that survive targets",
      summary:
        "Goodhart's law on a project board: point inflation, hidden WIP and shaped burn-downs — and the metric set that keeps telling the truth.",
      durationMinutes: 12,
      objectives: [
        "Explain why a metric becomes unreliable once it becomes a target",
        "Recognise the three classic gaming shapes on agile projects",
        "Assemble a board-level metric set based on outcomes and flow",
      ],
      sections: [
        {
          id: "pap-m5-s3-1",
          paragraphs: [
            "Any measure that becomes a target stops measuring. Set velocity as a team goal and points inflate until the target is met; set 'stories completed' and stories shrink; set burn-down shape and the line gets drawn backwards from the date. The metric did not fail — the incentive did.",
            "The Digital Shopfront offers all three shapes cheaply: a board praising '36 points!' in sprint three teaches sprint four to find points rather than value; a WIP limit praised as 'always green' teaches the team to work off-board; a burn-down complimented for smoothness teaches day-six redraws.",
          ],
          callout: {
            tone: "note",
            title: "Praise is a target",
            body: "Boards set targets with frowns and with smiles alike. Whatever gets praised gets gamed eventually — so praise outcomes and honesty, never the shape of a number.",
          },
        },
        {
          id: "pap-m5-s3-2",
          heading: "The three gaming shapes",
          paragraphs: [
            "**Point inflation**: estimates creep upward while delivered value stays flat — detect by comparing points against released value, not against last sprint. **Hidden WIP**: the board stays within limits while a shadow list grows — detect by lead time lengthening with stable WIP. **Shaped burn-downs**: lines too smooth for real work — detect by increments that demo poorly despite 'complete' charts.",
            "Each detection pairs a flow or outcome measure against the gamed one. No single metric can police itself; pairs can.",
          ],
          bullets: [
            "Points versus released value exposes inflation",
            "Lead time versus WIP exposes hidden queues",
            "Demos versus burn-downs expose shaped lines",
          ],
        },
        {
          id: "pap-m5-s3-3",
          heading: "A board-level set that stays honest",
          paragraphs: [
            "The set that survives contact with targets measures outcomes and flow: value delivered per release against the benefits forecast, lead time trend, release frequency, defect escape rate, and the honesty indicators — forecast range movement and impediment age. None can be gamed without visibly damaging the thing the board actually wants.",
            "Keep output metrics for the team's own improvement conversations, where they belong, and out of performance language entirely.",
          ],
        },
      ],
      keyPoints: [
        "A measure that becomes a target stops measuring — praise included.",
        "Gaming shapes: point inflation, hidden WIP, shaped burn-downs.",
        "Detect gaming by pairing flow or outcome measures against the gamed one.",
        "Board metrics: value per release, lead time trend, release frequency, escape rate, forecast movement.",
      ],
      knowledgeCheck: {
        id: "pap-m5-s3-kc",
        question: "Lead time has lengthened for three sprints while the team board shows WIP comfortably within limits. What is the most likely reading?",
        options: [
          "The team's velocity is improving",
          "Work is flowing off-board, hiding real WIP from the limits",
          "Lead time and WIP are unrelated measures",
          "The WIP limits should be raised to match reality",
        ],
        correctOption: 1,
        explanation:
          "Longer lead time with stable visible WIP usually means a shadow queue: work happening off-board where limits cannot bite. Raising limits to match hidden behaviour rewards the hiding.",
      },
    },
  ],
};
