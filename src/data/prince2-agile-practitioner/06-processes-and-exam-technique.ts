import type { CourseModule } from "../types";

export const processesAgileModule: CourseModule = {
  id: "pap-m6",
  slug: "processes-in-an-agile-context",
  order: 6,
  title: "Processes in an agile context, and exam technique",
  shortTitle: "Processes and the paper",
  tagline: "The seven processes with an agile engine inside — then the open-book technique to prove it in 150 minutes.",
  description:
    "Walk the seven PRINCE2 processes with agile delivery inside them, from start-up's Agilometer to closing's benefits handover. Then turn the whole course into exam strategy: tabbing the manual, a three-pass plan for 150 minutes, and how to attack matching and hotspot items.",
  scene: "starting",
  sessions: [
    {
      id: "processes-in-an-agile-context/the-seven-processes-with-agile-inside",
      slug: "the-seven-processes-with-agile-inside",
      title: "The seven processes with agile inside",
      summary:
        "Each process keeps its purpose while its delivery mechanics go agile — mapped end to end on the Digital Shopfront.",
      durationMinutes: 14,
      objectives: [
        "Map each of the seven processes to its agile delivery mechanics",
        "Identify which process products change form and which disappear",
        "Place sprint events inside the controlling-a-stage process",
      ],
      sections: [
        {
          id: "pap-m6-s1-1",
          paragraphs: [
            "The processes keep their questions and change their engines. **Starting up**: vision, approach and the Agilometer reading — technology 2 named as a risk before anyone commits. **Initiating**: the release plan, stage tolerances, definition of done agreed, Priya's gate scheduled; the project brief becomes a page, not a binder.",
            "**Directing a stage**: the board decides at boundaries with release evidence; exceptions travel the usual route. **Controlling a stage**: the sprint rhythm lives here — stand-ups as daily control, sprint reviews as checkpoint reports in agile dress, radiators replacing highlight reports where the board actually reads them. **Managing product delivery**: work packages become sprint goals and backlog slices; the team's check-in is the review, not a timesheet.",
            "**Managing a stage boundary**: release evidence, updated velocity forecast, next stage's release plan. **Closing**: benefits handover to Ruth's measurement rhythm, retrospective of the blend itself — what the wrapper helped, what it taxed.",
          ],
          callout: {
            tone: "tip",
            title: "Purpose survives, form adapts",
            body: "For each process ask: what decision must still happen, and who owns it? Then let the agile mechanic carry it. Highlight report to radiator, checkpoint to review, work package to sprint slice — same purpose, lighter form.",
          },
        },
        {
          id: "pap-m6-s1-2",
          heading: "What changes form, what disappears",
          paragraphs: [
            "Some products transform: highlight reports become radiators plus a one-line commentary; issue logs merge with impediment boards at delivery altitude while keeping a governance register above. Some shrink: the detailed stage plan becomes the release plan plus tolerances. Almost nothing disappears — the information each product carried still reaches a decision-maker, or the control it served has genuinely been retired with the board's knowledge.",
            "The failure shape to spot in options: a product deleted with its purpose unassigned. 'We stopped highlight reports because we have stand-ups' fails if the board never sees the radiator; succeeds if it does.",
          ],
          bullets: [
            "Reports to radiators — only if the decision-maker actually reads them",
            "Issue log and impediment board: two altitudes, one truth",
            "Deleted products need their purpose retired explicitly, by authority",
          ],
        },
        {
          id: "pap-m6-s1-3",
          heading: "Sprint events as control mechanics",
          paragraphs: [
            "Inside controlling a stage, each sprint event is a control with a PRINCE2 shadow: the stand-up is daily progress control; the sprint review is the checkpoint report and acceptance conversation; the retrospective feeds lessons and, at boundaries, the stage-boundary learning; the burn-down is the progress evidence highlight reports once summarised. Sam's job is not to attend all of them — it is to ensure their evidence reaches the wrapper without distortion.",
          ],
        },
      ],
      keyPoints: [
        "Processes keep their decisions and owners; delivery mechanics go agile.",
        "Sprint events are control mechanics: stand-up, review, retrospective, burn-down.",
        "Products transform (report to radiator) but purposes must survive or be retired by authority.",
        "Boundaries and closing use release evidence and benefits handover, unchanged in intent.",
      ],
      knowledgeCheck: {
        id: "pap-m6-s1-kc",
        question: "A blended project replaces highlight reports with information radiators. When is that acceptable tailoring?",
        options: [
          "Always — radiators are strictly better than reports",
          "When the board and project manager actually consume the radiator's information at the needed rhythm",
          "Only if the team also keeps writing reports privately",
          "Never — highlight reports are mandatory in PRINCE2",
        ],
        correctOption: 1,
        explanation:
          "Tailoring keeps purpose: progress information must still reach its decision-maker. If the board reads the radiator, the control lives in lighter form; if nobody consumes it, the control is gone regardless of what the board looks like.",
      },
    },
    {
      id: "processes-in-an-agile-context/open-book-technique",
      slug: "open-book-technique",
      title: "Open-book technique",
      summary:
        "Tabbing the manual before exam day, lookup discipline during it, and the four question styles attacked in order.",
      durationMinutes: 12,
      objectives: [
        "Prepare the manual with tabs and margin anchors before the exam",
        "Apply lookup discipline so the book confirms rather than consumes",
        "Attack multiple choice, multiple response, matching and hotspot items in a set order",
      ],
      sections: [
        {
          id: "pap-m6-s2-1",
          paragraphs: [
            "Open-book preparation happens weeks before the paper: tab the chapters you will actually consult — agile behaviours and concepts, the focus areas, the Agilometer, tailoring guidance for each theme and process — and write two-word margin anchors at the passages you would otherwise search for. In the exam, a lookup should be a five-second confirmation of a decision you have already made, never the place the decision gets made.",
            "Rule of thumb: **answer first, confirm rarely**. If a question sends you to the index, you did not know it — spend the lookup once, mark the question, and move on rather than nesting searches.",
          ],
          callout: {
            tone: "exam",
            title: "The lookup budget",
            body: "Allow yourself perhaps five lookups across fifty questions. More means the paper is testing your index skills, and your time budget is already gone.",
          },
        },
        {
          id: "pap-m6-s2-2",
          heading: "Attacking the four styles",
          paragraphs: [
            "**Single-answer multiple choice**: eliminate by authority and loop first — two options usually die on 'who decides' or 'which loop closes'. **Multiple response**: read the stem's count ('which two') and treat each option as true/false against the method, not against plausibility. **Matching**: match the certain stems first, then let the leftovers constrain the uncertain ones; never leave a stem blank — unmatched stems score nothing but cost nothing to guess. **Hotspot**: locate before you reason; the diagram's labels are scenario facts like any other.",
          ],
          bullets: [
            "Multiple choice: eliminate by authority and loop before choosing",
            "Multiple response: true/false each option against the method",
            "Matching: certain stems first, leftovers constrain the rest, guess rather than blank",
            "Hotspot: read every label as a dated scenario fact",
          ],
        },
        {
          id: "pap-m6-s2-3",
          heading: "Marking and returning",
          paragraphs: [
            "Mark two kinds of question as you pass: **coin-flips** (two options alive) and **lookup-debt** (you need the book). The reserve pass handles coin-flips first — elimination improves with distance — and spends lookup-debt only where a confirmation can actually flip an answer.",
          ],
        },
      ],
      keyPoints: [
        "Tab and margin-anchor the manual weeks before; lookups confirm, they do not decide.",
        "Budget about five lookups across the paper.",
        "Style order: eliminate by authority/loop; true/false multi-response; certain stems first in matching; labels as facts in hotspots.",
        "Mark coin-flips and lookup-debt separately; reserve pass spends them differently.",
      ],
      knowledgeCheck: {
        id: "pap-m6-s2-kc",
        question: "On a matching item, two stems are certain and one is not. What is the strongest technique?",
        options: [
          "Guess the uncertain stem first, then fit the certain ones around it",
          "Match the certain stems first and let the remaining options constrain the uncertain one",
          "Leave the uncertain stem blank to protect partial marking",
          "Look up every stem in the manual before answering",
        ],
        correctOption: 1,
        explanation:
          "Certain stems remove options from the pool, shrinking the uncertain stem's choice set — often to one. Blank stems score nothing, and full lookups spend the budget the paper cannot spare.",
      },
    },
    {
      id: "processes-in-an-agile-context/the-150-minute-plan",
      slug: "the-150-minute-plan",
      title: "The 150-minute plan",
      summary:
        "A three-pass schedule for the paper, drilled against our free Agile Practitioner mock until the pacing holds.",
      durationMinutes: 12,
      objectives: [
        "Run a three-pass schedule across 150 minutes with a held reserve",
        "Diagnose weak syllabus areas from mock topic breakdowns",
        "Convert mock sittings into exam-day readiness",
      ],
      sections: [
        {
          id: "pap-m6-s3-1",
          paragraphs: [
            "Fifty questions, 150 minutes, pass at 30. The schedule: **pass one, seventy minutes** — answer everything you can see, mark coin-flips and lookup-debt, never polish. **Pass two, sixty minutes** — scenarios and matching sets with full attention, eliminating by authority and loop. **Reserve, twenty minutes** — coin-flips first, then lookup-debt, then a sweep for misread stems ('which two', 'NOT', 'most likely').",
            "The sweep matters more than it sounds: a surprising share of lost marks on this paper are stems read in a hurry, not method not known.",
          ],
          callout: {
            tone: "exam",
            title: "Numbers to hold in your head",
            body: "50 questions · 150 minutes · pass at 30 of 50 · three minutes average · passes at 70/60/20. Write the plan on the rough sheet before you open the paper.",
          },
        },
        {
          id: "pap-m6-s3-2",
          heading: "Drilling with the free mock",
          paragraphs: [
            "Sit our Agile Practitioner mock under exam conditions at least three times, with different aims: **first sitting** to diagnose — the topic breakdown maps straight onto this course's modules, so a weak 'Metrics and forecasting' score sends you back to module five. **Second sitting** to prove pacing — finish inside the 70/60/20 shape with reserve intact. **Third sitting** to prove stability — a different draw of the bank, same pass mark, no panic.",
            "Review every miss at explanation depth: not 'what was right' but 'which authority or loop question would have eliminated the wrong option'. That habit converts mock errors into paper marks.",
          ],
          bullets: [
            "Sitting one: diagnose by topic, return to the module that teaches it",
            "Sitting two: prove the 70/60/20 pacing holds with reserve intact",
            "Sitting three: prove stability across a fresh draw",
          ],
        },
        {
          id: "pap-m6-s3-3",
          heading: "The week before",
          paragraphs: [
            "Stop learning new material about a week out; spend the week on rhythm instead: one timed section a day, manual tabs checked, sleep protected. The paper rewards calm elimination under time, and calm is a trained state like any other skill in this course.",
          ],
        },
      ],
      keyPoints: [
        "Three passes: 70 minutes recognition, 60 minutes scenarios, 20 minutes reserve and stem sweep.",
        "Most lost marks are misread stems, not unknown method — sweep for 'which two', 'NOT', 'most likely'.",
        "Three mock sittings: diagnose, prove pacing, prove stability.",
        "Review misses by the eliminating question, not just the correct answer.",
      ],
      knowledgeCheck: {
        id: "pap-m6-s3-kc",
        question: "In the reserve pass with eighteen minutes left, what is the best order of work?",
        options: [
          "Re-read every answered question for wording slips",
          "Coin-flips first, then lookup-debt, then a sweep for misread stems",
          "Lookup-debt first, spending the book freely",
          "Rewrite the matching items from scratch",
        ],
        correctOption: 1,
        explanation:
          "Coin-flips improve most with distance and cost nothing but attention; lookup-debt is spent only where confirmation can flip an answer; the stem sweep catches the hurried 'which two' and 'NOT' readings that silently cost marks.",
      },
    },
  ],
};
