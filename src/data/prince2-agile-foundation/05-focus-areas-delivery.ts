import type { CourseModule } from "../types";

export const focusAreasDeliveryModule: CourseModule = {
  id: "paf-m5",
  slug: "focus-areas-requirements-and-releases",
  order: 5,
  title: "Focus areas: requirements, communication and releases",
  shortTitle: "Requirements and releases",
  tagline: "The three delivery-side focus areas: flexible requirements, rich communication, frequent releases.",
  description:
    "PRINCE2 Agile's focus areas are where the blend gets concrete. This module covers the delivery trio: requirements that welcome change through a ranked backlog, communication rich enough to catch misunderstanding early, and release cadences that put value in users' hands before the project ends.",
  scene: "delivery",
  sessions: [
    {
      id: "focus-areas-requirements-and-releases/requirements-that-flex",
      slug: "requirements-that-flex",
      title: "Requirements that flex",
      summary:
        "The backlog as change control: detailed near the top, vague far below, reordered continuously without crisis.",
      durationMinutes: 11,
      objectives: [
        "Describe how an agile backlog replaces a fixed requirements specification",
        "Explain progressive detail: rich at the top, vague at the bottom",
        "Show how prioritised change entry keeps control without change panic",
      ],
      sections: [
        {
          id: "paf-m5-s1-1",
          paragraphs: [
            "In plan-driven delivery, requirements are a **contract with the future**: specified early, changed painfully. In agile delivery they are a **ranked queue of intentions**: the top items rich with acceptance criteria because they will be built next, the bottom items one-line hunches because they may never be built at all.",
            "That gradient is deliberate. Detailing work six months out wastes effort on items learning will rewrite or delete. Refinement happens **just in time**: each iteration, the next slice of backlog gets its stories sharpened with the product owner and team together.",
          ],
          callout: {
            tone: "tip",
            title: "The gradient in one line",
            body: "Backlog detail should expire at roughly the same rate as the certainty behind it: precise for next sprint, provisional for next release, directional beyond.",
          },
        },
        {
          id: "paf-m5-s1-2",
          heading: "Change control without the change panic",
          paragraphs: [
            "A new requirement in agile does not raise a change request; it enters the backlog and competes on value. If it outranks current work, it displaces it — visibly, by priority, with the product owner accountable for the order. Control survives because **the ranking is the control**, and because MoSCoW bands stop the queue becoming a wish-list.",
            "PRINCE2's change theme still applies at the wrapper level: changes to **tolerances, scope baselines agreed with the board, or contractual commitments** go through proper change authority. Day-to-day backlog movement inside delegated tolerances does not — that is the delegation working as designed.",
          ],
          bullets: [
            "New idea enters the backlog, ranked by value — not a crisis, a queue position",
            "Displacement is visible: something lower drops, and everyone sees what",
            "Board-level baselines and contracts still use formal change control",
          ],
        },
        {
          id: "paf-m5-s1-3",
          heading: "Requirements as risk management",
          paragraphs: [
            "Ordering the backlog by value and risk together is quietly one of agile's strongest risk tools: the uncertain, valuable items get probed early while there is still budget to react. A fixed specification does the opposite — it defers every risky discovery to integration, when reaction costs most.",
          ],
        },
      ],
      keyPoints: [
        "The backlog is a ranked queue of intentions, detailed just in time, not a frozen specification.",
        "Change enters by priority; the ranking is the control mechanism.",
        "Board baselines, tolerances and contracts still use formal change authority.",
        "Value-and-risk ordering probes the dangerous items while reaction is cheap.",
      ],
      knowledgeCheck: {
        id: "paf-m5-s1-kc",
        question: "A stakeholder proposes a new feature mid-project on an agile delivery. What is the first agile-consistent step?",
        options: [
          "Raise a formal change request and pause the current sprint",
          "Add it to the product backlog and rank it against existing items by value",
          "Refuse it because the sprint scope is fixed forever",
          "Insert it into the current sprint if there is room",
        ],
        correctOption: 1,
        explanation:
          "New requirements compete in the ranked backlog; if valuable enough they displace lower items at the next planning, visibly. Mid-sprint insertion breaks the timebox, and blanket refusal ignores that priorities legitimately move.",
      },
    },
    {
      id: "focus-areas-requirements-and-releases/rich-communication",
      slug: "rich-communication",
      title: "Rich communication",
      summary:
        "Why face-to-face beats documents for ambiguity, and the techniques — stand-ups, workshops, radiators, models — that keep richness cheap.",
      durationMinutes: 11,
      objectives: [
        "Explain why communication richness matters most under high ambiguity",
        "Match situations to appropriate rich-communication techniques",
        "Describe the role of modelling and prototypes as communication",
      ],
      sections: [
        {
          id: "paf-m5-s2-1",
          paragraphs: [
            "Communication carries a **bandwidth**: a specification transmits words; a conversation transmits words plus tone, immediate questions and shared pointing-at-whiteboards. When ambiguity is low, cheap channels suffice. When ambiguity is high — new requirements, conflicting stakeholders, unfamiliar technology — low-bandwidth channels guarantee expensive misunderstanding.",
            "The agile preference for individuals and interactions is exactly this: put the high-ambiguity conversations in high-bandwidth channels, and let the low-ambiguity record follow as lightweight documentation.",
          ],
          callout: {
            tone: "note",
            title: "Rich does not mean meeting-heavy",
            body: "Richness is about channel fit, not calendar volume. A fifteen-minute stand-up and a glanceable board can out-carry a fortnight of status emails.",
          },
        },
        {
          id: "paf-m5-s2-2",
          heading: "The technique kit",
          paragraphs: [
            "The focus area names the usual suspects, each with a natural home:",
          ],
          bullets: [
            "**Daily stand-up** — progress and impediments among the people doing the work; short, standing, same time daily",
            "**Facilitated workshops** — decisions with all decision-makers present; kickoff, refinement, release planning",
            "**Information radiators** — passive, continuous status for anyone glancing",
            "**Modelling and prototypes** — a sketch, a clickable mock, a spike: ambiguity about 'what it should feel like' dies on contact with a tangible thing",
            "**Retrospectives** — the team talking about how it talks and works",
          ],
        },
        {
          id: "paf-m5-s2-3",
          heading: "Prototypes as questions",
          paragraphs: [
            "A prototype is a question made tangible: 'is this the ordering flow you meant?' costs an afternoon to ask in clickable form and a sprint to discover in built form. Spikes — short, timeboxed investigations — do the same for technical ambiguity.",
            "Both are disposable by design. Treating a prototype as production code, or a spike as a solution, converts a communication tool into a liability.",
          ],
        },
      ],
      keyPoints: [
        "Match channel bandwidth to ambiguity: high ambiguity wants conversation and tangibles.",
        "Stand-ups, workshops, radiators, retrospectives and prototypes are the standing kit.",
        "Prototypes and spikes are disposable questions, not production assets.",
        "Lightweight documentation follows the conversation; it does not replace it.",
      ],
      knowledgeCheck: {
        id: "paf-m5-s2-kc",
        question: "Stakeholders disagree fundamentally about how a new reporting screen should behave. Which technique resolves this cheapest?",
        options: [
          "A detailed written specification circulated for comment",
          "A short facilitated workshop with a clickable prototype to react to",
          "An email thread with screenshots attached",
          "Deferring the decision to the next stage boundary",
        ],
        correctOption: 1,
        explanation:
          "High ambiguity plus conflicting views calls for maximum bandwidth: everyone in one room reacting to something tangible. Documents and email threads let each reader keep their own private version of the screen.",
      },
    },
    {
      id: "focus-areas-requirements-and-releases/frequent-releases",
      slug: "frequent-releases",
      title: "Frequent releases and early value",
      summary:
        "Release cadence, minimum viable increments, and why earlier value changes the business case maths.",
      durationMinutes: 12,
      objectives: [
        "Explain how frequent releases deliver benefits earlier and reduce risk",
        "Distinguish a minimum viable release from a half-finished one",
        "Connect release cadence to feedback and the business case",
      ],
      sections: [
        {
          id: "paf-m5-s3-1",
          paragraphs: [
            "A single end-of-project release concentrates all value — and all risk — at the finish line. Frequent releases invert that: value lands in slices, benefits start accruing mid-project, and each release is a paid-for lesson about whether the next slice is still worth building.",
            "The business case effect is real arithmetic, not sentiment: benefits arriving a year earlier are worth more, and a project that can stop after release three with value banked is a fundamentally safer investment than one that pays out only at month eighteen.",
          ],
          callout: {
            tone: "tip",
            title: "The stop-option",
            body: "Frequent releases give the board a genuine option: conclude early with value delivered. That option is invisible in single-release projects, where stopping means nothing works.",
          },
        },
        {
          id: "paf-m5-s3-2",
          heading: "Minimum viable, not half-done",
          paragraphs: [
            "A **minimum viable release** is the smallest slice that delivers real value to real users and meets the definition of done — narrow, but complete. A half-finished release is something else: broad, broken, and valueless until finished.",
            "For Fern & Flour's Digital Shopfront the minimum viable release might be reorder-from-last-basket for twenty pilot wholesalers: tiny scope, complete loop, genuine value, and a feedback source for everything after.",
          ],
          bullets: [
            "Narrow and complete beats broad and broken",
            "Every release meets the definition of done — quality does not flex with scope",
            "Each release answers: is the next slice still the right next slice?",
          ],
        },
        {
          id: "paf-m5-s3-3",
          heading: "Cadence and trust",
          paragraphs: [
            "A predictable release cadence — every two sprints, say — does organisational work too: users learn when to expect change, support learns when to prepare, and the board's progress conversations shift from 'percent complete' to 'what shipped and what did it teach'. Predictability of rhythm substitutes for predictability of scope.",
          ],
        },
      ],
      keyPoints: [
        "Frequent releases bank benefits early and convert the project into a sequence of paid-for lessons.",
        "They create a stop-option: conclude early with value delivered.",
        "Minimum viable means narrow but complete and done — never half-finished.",
        "A steady cadence builds organisational trust even when scope flexes.",
      ],
      knowledgeCheck: {
        id: "paf-m5-s3-kc",
        question: "Which release is genuinely 'minimum viable' in the agile sense?",
        options: [
          "Half the screens built, none tested, shown to users for sympathy",
          "A narrow but complete, tested slice that delivers real value to pilot users",
          "The full product released to a single friendly customer",
          "A prototype that cannot retain data",
        ],
        correctOption: 1,
        explanation:
          "Minimum viable releases are narrow in scope but complete in quality: real value, definition of done met, usable by real users. Half-tested builds and non-retaining prototypes are learning artefacts, not releases.",
      },
    },
  ],
};
