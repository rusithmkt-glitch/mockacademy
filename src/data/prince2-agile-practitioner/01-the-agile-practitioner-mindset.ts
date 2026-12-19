import type { CourseModule } from "../types";

export const agilePractitionerMindsetModule: CourseModule = {
  id: "pap-m1",
  slug: "the-agile-practitioner-mindset",
  order: 1,
  title: "The Agile Practitioner mindset",
  shortTitle: "Practitioner mindset",
  tagline: "Read the agile scenario, learn the paper's shape, and think in decisions, not definitions.",
  description:
    "The Agile Practitioner paper hands you a live agile project and asks what you would do with it. This module introduces the Digital Shopfront scenario documents, the 50-question open-book paper, and the decision-depth register every answer must meet.",
  scene: "foundations",
  sessions: [
    {
      id: "the-agile-practitioner-mindset/reading-the-agile-scenario",
      slug: "reading-the-agile-scenario",
      title: "Reading the agile scenario",
      summary:
        "How the Digital Shopfront documents work: cadence, velocity, backlog snapshot and tolerances — and where each decisive fact lives.",
      durationMinutes: 14,
      objectives: [
        "Describe the documents an agile scenario gives you and what each carries",
        "Anchor cadence, velocity, backlog shape and tolerances on a first read",
        "Locate the decisive fact for a question in seconds during an exam",
      ],
      sections: [
        {
          id: "pap-m1-s1-1",
          paragraphs: [
            "Meet the project you will live in for this course: **Fern & Flour's Digital Shopfront** — the Leeds bakery replacing phone and fax wholesale ordering with an online portal. £180,000 of funding, a sixteen-month payback forecast, six two-week sprints grouped into three stages, and a release at the end of every second sprint because twenty pilot wholesalers have been promised early access.",
            "The people: **Tom** owns the business case as executive; **Fern** is senior user *and* product owner; **Ruth** holds finance and benefits; **Sam** is project manager; **Ada** is scrum master; **Dev** leads the Mistry Build suppliers inside the delivery team; **Priya** reviews payment compliance from outside, and that check gates release two.",
          ],
          scenario: {
            question: "The clock starts. Which numbers do you anchor first?",
            steps: [
              {
                title: "Cadence and releases",
                body: "Six sprints of two weeks, releases after sprints two, four and six. Every date question lives against this rhythm.",
              },
              {
                title: "Velocity history",
                body: "30, 34, 36, 33 points across the first four sprints — an empirical average around 33, and your only honest forecasting tool.",
              },
              {
                title: "Backlog shape",
                body: "Must 90 points, Should 70, Could 40, Won't-this-time 10. The MoSCoW split is where every descoping question gets decided.",
              },
              {
                title: "Tolerances and gates",
                body: "Stage cost tolerance ±£12,000; release dates fixed by the pilot commitment; Priya's compliance check gates release two. Authority and constraints, in two lines.",
              },
            ],
          },
        },
        {
          id: "pap-m1-s1-2",
          heading: "What the extra sheets carry",
          paragraphs: [
            "Alongside the narrative you get the agile artefacts as documents: a **backlog snapshot** with MoSCoW bands and point sizes, a **burn-down** for the current sprint, the **definition of done**, and an **Agilometer reading** taken at start-up — flexibility 4, collaboration 4, communication 3, exploration 4, culture 3, technology 2.",
            "That technology 2 is not decoration. The legacy ordering database resists incremental migration, and half the risk and planning questions in this course trace back to that single digit. Anchor it like a tolerance.",
          ],
          callout: {
            tone: "tip",
            title: "Anchor, don't memorise",
            body: "Open book means you need to know *where* velocity, tolerances and the MoSCoW split live, not carry them in your head. Mark the sheet so any decisive number takes three seconds to find.",
          },
        },
        {
          id: "pap-m1-s1-3",
          heading: "Status is dated",
          paragraphs: [
            "Scenario facts are a snapshot in time: sprint three has closed, release one has shipped to the pilots, the burn-down shows day six of sprint four. Answers must respect what has **already happened** — you cannot re-decide a closed sprint, and you cannot un-ship a release. Half of 'what should happen next' is knowing what is already settled.",
          ],
        },
      ],
      keyPoints: [
        "Anchor cadence, velocity, backlog shape, tolerances and gates on the first read.",
        "The artefact sheets — backlog snapshot, burn-down, definition of done, Agilometer — carry the decisive facts.",
        "A low Agilometer slider is a named risk; technology 2 drives much of this project's story.",
        "Scenario status is dated: respect what has already been decided and shipped.",
      ],
      knowledgeCheck: {
        id: "pap-m1-s1-kc",
        question: "On the Digital Shopfront, which single anchored fact most directly shapes its planning and risk questions?",
        options: [
          "The pilots' early-access promise",
          "The Agilometer technology slider scoring 2 against the legacy ordering database",
          "The team's seating arrangement",
          "The colour scheme of the portal",
        ],
        correctOption: 1,
        explanation:
          "The legacy database's resistance to incremental migration is the project's structural constraint: it drives the migration risk, the spike in sprint one and the shape of the release plan. Most planning and risk reasoning traces back to it.",
      },
    },
    {
      id: "the-agile-practitioner-mindset/the-shape-of-the-paper",
      slug: "the-shape-of-the-paper",
      title: "The shape of the paper",
      summary:
        "50 questions, 150 minutes, open book, 60% to pass — and why open book raises the bar rather than lowering it.",
      durationMinutes: 12,
      objectives: [
        "Recall the Agile Practitioner paper's format, timing and pass mark",
        "Explain why open-book status increases the demand for judgement",
        "Budget time across the paper before sitting it",
      ],
      sections: [
        {
          id: "pap-m1-s2-1",
          paragraphs: [
            "The PRINCE2 Agile Practitioner paper is **50 objective-test questions in 150 minutes, open book, passing at 60%** — 30 of 50. Question styles mix single-answer multiple choice, multiple-response, matching and hotspot items against the scenario.",
            "Three minutes per question sounds generous until you notice what the questions do: they hand you a situation with two defensible readings and ask which behaviour, control or tailoring choice the method supports. Reading time is thinking time.",
          ],
          callout: {
            tone: "exam",
            title: "The numbers to internalise",
            body: "50 questions · 150 minutes · open book (the manual) · pass at 30 of 50. Budget three minutes a question and hold a fifteen-minute reserve.",
          },
        },
        {
          id: "pap-m1-s2-2",
          heading: "Open book raises the bar",
          paragraphs: [
            "Open book does not mean 'look everything up'. It means recall is assumed and **application is tested**: the manual sits beside you precisely so no question can be answered by quotation. Anything you plan to look up during the paper costs you a minute you have already spent in your budget.",
            "The skill is navigation with purpose: knowing that Agilometer guidance lives in one chapter, focus areas in another, and tailoring rationale in a third — so a lookup is a five-second confirmation, not an expedition.",
          ],
          bullets: [
            "Recall assumed, application tested — quotation never scores",
            "Lookups are confirmations, not research: budget them or avoid them",
            "Tab the manual before the exam, not during it",
          ],
        },
        {
          id: "pap-m1-s2-3",
          heading: "A budget before you sit",
          paragraphs: [
            "Decide the shape of your 150 minutes now: roughly seventy for a first pass answering what you can see, sixty for a second pass on scenarios and matching sets, twenty held in reserve for marked uncertainties. A plan you decide under time pressure is not a plan; it is a guess with adrenaline.",
          ],
        },
      ],
      keyPoints: [
        "50 questions, 150 minutes, open book, pass at 30 of 50.",
        "Open book assumes recall and tests application — quotation scores nothing.",
        "Manual navigation must be pre-tabbed; lookups are confirmations only.",
        "Fix your three-part time budget before exam day, not during it.",
      ],
      knowledgeCheck: {
        id: "pap-m1-s2-kc",
        question: "Why does open-book status make the Practitioner paper harder rather than easier?",
        options: [
          "Because the manual is poorly indexed",
          "Because recall is assumed, so every question tests application and judgement",
          "Because candidates spend all 150 minutes reading",
          "Because open book removes the pass mark",
        ],
        correctOption: 1,
        explanation:
          "With the manual present, no question can be settled by quotation, so the paper tests whether you can apply the method to a live situation. Candidates who treat it as a lookup exercise spend their time budget on indexes.",
      },
    },
    {
      id: "the-agile-practitioner-mindset/decision-depth",
      slug: "decision-depth",
      title: "Answering at decision depth",
      summary:
        "The register this paper demands: who decides, which loop closes, what the tolerance says — never what a term means.",
      durationMinutes: 13,
      objectives: [
        "Convert definition-style knowledge into decision-style answers",
        "Apply the three questions that settle most scenario items",
        "Distinguish governance-altitude from delivery-altitude decisions",
      ],
      sections: [
        {
          id: "pap-m1-s3-1",
          paragraphs: [
            "Foundation asked what things mean. Practitioner asks **what you would do** — and the options are rarely one absurd and three sensible; they are four actions a reasonable person might defend. The method's edge shows in three questions you ask of every scenario:",
          ],
          bullets: [
            "**Who decides?** — backlog order is Fern's as product owner; tolerances are the board's; method inside the sprint is the team's. Half the options die on authority alone.",
            "**Which loop closes?** — every practice exists to close a feedback loop: review adapts backlog, retrospective adapts process, stage boundary adapts the plan. Choose the option that keeps the right loop closed.",
            "**What does the tolerance say?** — inside tolerance, manage it and record it; outside, escalate as exception. The arithmetic decides, not the adjectives.",
          ],
        },
        {
          id: "pap-m1-s3-2",
          heading: "A worked decision",
          paragraphs: [
            "Sprint four, day six: the burn-down climbs because Fern wants a new allergen-filtering search added mid-sprint after a pilot complaint. Four defensible-sounding moves: insert it now (customer matters), refuse until release three (scope discipline), extend the sprint (finish everything), or **take it to the backlog, rank it, and let the next planning decide** — with the pilot complaint recorded as the value argument.",
            "The last option is the method's answer: the timebox survives, the requirement is welcomed through the ranked queue, and Fern's product-owner authority is exercised where it belongs. Notice that none of the four options was 'ignorant' — the discrimination is entirely about loops and authority.",
          ],
          callout: {
            tone: "tip",
            title: "The discrimination test",
            body: "When two options both sound sensible, ask which one keeps authority where it belongs and closes the feedback loop the practice exists for. That pair of questions settles most of this paper.",
          },
        },
        {
          id: "pap-m1-s3-3",
          heading: "Two altitudes",
          paragraphs: [
            "Keep the blend's altitudes in view while answering: **governance altitude** (board, business case, tolerances, stage decisions) and **delivery altitude** (backlog, sprints, increments, retrospectives). Options that answer a governance question with a delivery mechanism — 'the retrospective will decide the tolerance breach' — or vice versa — 'the board should reorder the sprint backlog' — are wrong by altitude, however sensible they sound.",
          ],
        },
      ],
      keyPoints: [
        "Three settling questions: who decides, which loop closes, what the tolerance says.",
        "Scenario options are defensible actions; discrimination is about authority and loops.",
        "Mid-sprint requests go to the ranked backlog, not into the sprint or onto the floor.",
        "Respect altitude: governance answers governance questions, delivery answers delivery's.",
      ],
      knowledgeCheck: {
        id: "pap-m1-s3-kc",
        question: "Two options both sound sensible on a scenario item. Which pair of questions best discriminates between them?",
        options: [
          "Which is cheaper, and which is faster?",
          "Which keeps authority where it belongs, and which closes the loop the practice exists for?",
          "Which mentions more agile ceremonies?",
          "Which the product owner personally prefers?",
        ],
        correctOption: 1,
        explanation:
          "Authority and feedback loops are the method's discriminating edges: correct options place decisions with their accountable owner and keep the relevant inspect-and-adapt loop closed. Cost, speed and ceremony count are not the test.",
      },
    },
  ],
};
