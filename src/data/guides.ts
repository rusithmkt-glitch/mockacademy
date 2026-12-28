export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  /** Certification chip shown above the title, e.g. "PRINCE2 7th edition". */
  badge: string;
  intro: string[];
  sections: GuideSection[];
  faq: GuideFaq[];
  updated: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  /** Trademark + independence notice rendered at the foot of the guide. */
  disclaimer: string;
}

const PRINCE2_BADGE = "PRINCE2 7th edition";
const ITIL_BADGE = "ITIL 5 Foundation";

const PRINCE2_DISCLAIMER =
  "PRINCE2® is a registered trademark of the PeopleCert group. MockAcademy is independent and not affiliated with, endorsed by or licensed by PeopleCert. Always confirm current exam rules with PeopleCert before booking.";
const ITIL_DISCLAIMER =
  "ITIL® is a registered trademark of the PeopleCert group. MockAcademy is independent and not affiliated with, endorsed by or licensed by PeopleCert. Always confirm current exam rules with PeopleCert before booking.";

export const guides: Guide[] = [
  {
    slug: "free-prince2-foundation-mock-exam",
    badge: PRINCE2_BADGE,
    disclaimer: PRINCE2_DISCLAIMER,
    title: "Free PRINCE2 7th edition Foundation mock exams",
    metaTitle: "Free PRINCE2 Foundation Mock Exam (7th Edition)",
    description:
      "Sit a free PRINCE2 7th edition Foundation mock exam: 60 questions, 60 minutes, 60% pass mark. A fixed paper to track progress plus a random exam simulator.",
    intro: [
      "The fastest way to find out whether you are ready for the PRINCE2 Foundation exam is to sit a full paper under exam conditions. Reading feels productive; a timed mock tells you the truth.",
      "MockAcademy offers two free papers built around the PRINCE2 7th edition Foundation syllabus, plus an open-book Practitioner paper built around a project scenario. No payment, no trial, no card — just create a free account and start.",
    ],
    sections: [
      {
        heading: "The two papers, and when to use each",
        paragraphs: [
          "The Foundation Mock Exam is a fixed 60-question paper. The questions stay the same on every attempt, so your score works like a benchmark: sit it early for a baseline, then retake it after studying to measure real progress.",
          "The Foundation Exam Simulator draws 60 questions at random from a bank of 1085 on every attempt. You cannot pass it from memory, which makes it the closer check of exam readiness in your final weeks.",
        ],
        bullets: [
          "Foundation papers: 60 multiple-choice questions, 60 minutes, 60% to pass, closed book. The Practitioner paper is 56 items worth 68 marks in 2 hours 30, open book, pass at 38 marks.",
          "Questions are original practice items written around the 7th edition syllabus — not copies of live exam questions.",
          "Answers save as you go, the timer runs on the server, and scoring happens securely after you submit.",
        ],
      },
      {
        heading: "How to get the most out of a mock",
        paragraphs: [
          "Treat the first attempt like the real thing: one sitting, no notes, no pausing. A comfortable open-book score tells you very little about exam day.",
          "Afterwards, the review is where the learning happens. Every question comes with an explanation, and your result breaks down by syllabus topic so you know exactly where to study next.",
        ],
        bullets: [
          "Note the topic behind each wrong answer, not just the correct letter.",
          "Study the weak topics in the free course, then retake the fixed paper to check they moved.",
          "Finish with simulator attempts — fresh questions every time prove the knowledge stuck.",
        ],
      },
    ],
    faq: [
      {
        question: "Is the mock exam really free?",
        answer:
          "Yes. Every paper — Foundation and Practitioner — is free with a MockAcademy account, which is also free. There is no card requirement and no trial period.",
      },
      {
        question: "Are these real PeopleCert exam questions?",
        answer:
          "No. Every question is an original practice item written around the PRINCE2 7th edition Foundation syllabus. Real exam items are confidential and are never published.",
      },
      {
        question: "How many attempts do I get?",
        answer:
          "The fixed mock exam allows three attempts so your benchmark stays meaningful. The simulator allows ten, each with a full answer review.",
      },
    ],
    updated: "2026-11-17",
    primaryCta: { label: "Sit a free mock exam", href: "/mock-exams" },
    secondaryCta: { label: "Browse the free course", href: "/learning/prince2-foundation" },
  },
  {
    slug: "prince2-foundation-exam-format-pass-mark",
    badge: PRINCE2_BADGE,
    disclaimer: PRINCE2_DISCLAIMER,
    title: "PRINCE2 Foundation exam format and pass mark (7th edition)",
    metaTitle: "PRINCE2 Foundation Exam Format & Pass Mark (7th Ed)",
    description:
      "PRINCE2 7th edition Foundation exam: 60 multiple-choice questions, 60 minutes, 36 marks to pass (60%), closed book. Format, rules and how to prepare.",
    intro: [
      "Before you book the PRINCE2 Foundation exam, know exactly what you are walking into. The 7th edition Foundation paper is short, sharp and entirely multiple choice — there are no essays and no trick formats.",
      "Here is the shape of the paper, and what each rule means for your preparation.",
    ],
    sections: [
      {
        heading: "The paper at a glance",
        paragraphs: [
          "The Foundation exam is a one-hour, closed-book paper of 60 multiple-choice questions. Each question is worth one mark, and you need 36 of 60 — 60% — to pass. There is no negative marking, so never leave a question blank.",
        ],
        bullets: [
          "60 questions, each with four options and one correct answer.",
          "60 minutes — one minute per question on average.",
          "Pass mark: 36 correct (60%).",
          "Closed book: no manual, no notes.",
          "Question styles include classic single-answer, negative phrasing (\"which is NOT…\"), and list questions (\"which two statements are correct?\").",
        ],
      },
      {
        heading: "What the 60% pass mark really demands",
        paragraphs: [
          "Sixty percent sounds gentle, but the syllabus is broad: principles, people, practices, processes and project context all appear. Candidates who fail usually do so because whole topics were skipped, not because the questions were obscure.",
          "Aim to score comfortably above the threshold in practice — around 70–75% on fresh questions — so exam-day nerves have room to cost you a few marks without costing you the pass.",
        ],
      },
      {
        heading: "Time management on the day",
        paragraphs: [
          "One minute per question is enough if you work in passes. Answer everything you know immediately, flag anything that needs thought, and return to the flagged questions with your remaining time.",
          "Do not spend four minutes wrestling one question while three easy ones sit unanswered at the end of the paper. Every mark is worth the same.",
        ],
        bullets: [
          "First pass: answer the questions you know cold.",
          "Second pass: work through your flagged questions.",
          "Final minutes: guess anything still blank — there is no penalty.",
        ],
      },
    ],
    faq: [
      {
        question: "Is the PRINCE2 Foundation exam open book?",
        answer:
          "No. Foundation is closed book. The Practitioner exam is the one that allows the manual.",
      },
      {
        question: "How much does the exam cost?",
        answer:
          "PeopleCert sets the exam fee and it varies by region and booking route, often bundled with training. Check the current price with PeopleCert or an accredited training provider before booking. MockAcademy's practice papers are free.",
      },
      {
        question: "Do I need experience or prerequisites?",
        answer:
          "No. Foundation has no prerequisites — you do not need project management experience or prior qualifications to sit it.",
      },
    ],
    updated: "2026-11-17",
    primaryCta: { label: "Practise under exam conditions", href: "/mock-exams" },
    secondaryCta: { label: "Learn the syllabus free", href: "/learning/prince2-foundation" },
  },
  {
    slug: "prince2-7-principles-explained",
    badge: PRINCE2_BADGE,
    disclaimer: PRINCE2_DISCLAIMER,
    title: "The seven PRINCE2 principles, explained simply",
    metaTitle: "The 7 PRINCE2 Principles Explained (7th Edition)",
    description:
      "The seven principles of PRINCE2 7th edition explained in plain English with a bakery example: justification, experience, roles, stages, exception, products, tailoring.",
    intro: [
      "The seven principles are the backbone of PRINCE2. Practices can be adjusted and processes can be scaled, but a project is only \"PRINCE2\" if all seven principles are applied. Learn these properly and much of the syllabus falls into place.",
      "To keep them concrete, imagine Fern & Flour, a Leeds bakery opening a second shop in York. Every principle below is applied to that one project.",
    ],
    sections: [
      {
        heading: "1. Continued business justification",
        paragraphs: [
          "There must be a justifiable reason to start the project — and that reason must stay valid throughout. Fern & Flour's business case is the projected profit from the York shop. If a competitor opens next door and the numbers stop working, the project should change or stop, not coast on momentum.",
        ],
      },
      {
        heading: "2. Learn from experience",
        paragraphs: [
          "Lessons are sought at the start, captured throughout and passed on at the end. The team reads the lessons log from the Leeds fit-out before planning York, so the same supplier mistakes are not repeated.",
        ],
      },
      {
        heading: "3. Defined roles and responsibilities",
        paragraphs: [
          "Everyone knows who decides, who does the work and who is consulted. The project board represents business, user and supplier interests; the project manager runs day-to-day work. One person can hold several roles, but every responsibility must be covered.",
        ],
      },
      {
        heading: "4. Manage by stages",
        paragraphs: [
          "The project is broken into management stages, each ending with a board decision to continue. York might run as an initiation stage, a fit-out stage and a launch stage. The board commits serious money one stage at a time, not all at once.",
        ],
      },
      {
        heading: "5. Manage by exception",
        paragraphs: [
          "Each level sets tolerances for the level below and only intervenes when a tolerance is forecast to be breached. If the fit-out is within its time and cost tolerances, the board leaves the project manager alone. If the chiller delivery slips past tolerance, it escalates.",
        ],
      },
      {
        heading: "6. Focus on products",
        paragraphs: [
          "PRINCE2 plans around what will be delivered, not just activities. \"A tested till system that meets the agreed quality criteria\" is a product; \"installing stuff\" is not. Agreeing products first defines scope and prevents surprises.",
        ],
      },
      {
        heading: "7. Tailor to suit the project",
        paragraphs: [
          "The method scales to the project's size, risk and context. A two-person bakery project uses the same seven principles as a rail programme — with lighter documents, combined roles and shorter stages. Tailoring is applying PRINCE2 sensibly, not skipping it.",
        ],
      },
    ],
    faq: [
      {
        question: "Did the principles change in the 7th edition?",
        answer:
          "The seven principles carry over from earlier editions with updated wording — for example, tailoring is expressed as \"tailor to suit the project\". The 7th edition also adds people as a central element and sustainability as a performance target.",
      },
      {
        question: "Can a project drop a principle if it is small?",
        answer:
          "No. All seven principles are universal. A small project tailors how they are applied — lighter documents, combined roles — but never removes them.",
      },
    ],
    updated: "2026-11-17",
    primaryCta: { label: "Study the principles free", href: "/learning/prince2-foundation/principles/continued-business-justification" },
    secondaryCta: { label: "Test yourself with a mock exam", href: "/mock-exams" },
  },
  {
    slug: "how-to-pass-prince2-foundation",
    badge: PRINCE2_BADGE,
    disclaimer: PRINCE2_DISCLAIMER,
    title: "How to pass PRINCE2 Foundation: a four-week study plan",
    metaTitle: "How to Pass PRINCE2 Foundation — 4-Week Study Plan",
    description:
      "A practical four-week plan to pass PRINCE2 7th edition Foundation: baseline mock, targeted study, answer review and exam-condition simulations. Free resources.",
    intro: [
      "Most people can pass PRINCE2 Foundation with three to four weeks of focused part-time study. The trap is spending all of it reading and none of it testing yourself — the exam rewards recall and precision, not familiarity.",
      "This plan assumes about an hour on weekdays and a longer session at the weekend. All of the resources in it are free on MockAcademy.",
    ],
    sections: [
      {
        heading: "Week 1 — baseline and foundations",
        paragraphs: [
          "Start by sitting the fixed Foundation mock exam before you feel ready. The score will sting, and that is the point: it shows you the shape of the exam and your weakest topics from day one.",
          "Then study the foundations and principles modules. Everything else in PRINCE2 hangs off the seven principles, so time spent here pays back everywhere.",
        ],
      },
      {
        heading: "Week 2 — the practices",
        paragraphs: [
          "Work through the seven practices: business case, organising, plans, quality, risk, issues and progress. These carry the largest share of exam questions.",
          "After each session, do its knowledge check immediately — retrieval right after learning is what makes it stick. Note every miss in a running list of weak spots.",
        ],
      },
      {
        heading: "Week 3 — processes, people and your weak spots",
        paragraphs: [
          "Cover the seven processes from starting up to closing, plus the people element. Then revisit your weak-spot list with the matching lessons.",
          "Retake the fixed mock exam at the end of the week. Your score should have moved substantially; any topic still below 60% gets priority in week 4.",
        ],
      },
      {
        heading: "Week 4 — exam-condition simulations",
        paragraphs: [
          "Switch to the exam simulator, which draws a fresh paper every attempt. Sit at least two full attempts under real conditions: one sitting, closed book, timer running.",
          "Review every wrong answer's explanation, refresh the matching lesson, and stop studying new material two days before the exam. Arrive rested, not crammed.",
        ],
        bullets: [
          "Target 70–75% on fresh simulator papers before booking confidence.",
          "Practise the flag-and-return technique so time management is automatic.",
          "Re-read the seven principles the night before — they anchor dozens of questions.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I pass in one week?",
        answer:
          "Some do, usually with prior project experience and full-time study. If you are new to PRINCE2, three to four focused weeks is a far safer bet than one panicked one.",
      },
      {
        question: "Do I need to buy a training course?",
        answer:
          "No. Foundation has no mandatory training requirement — you can self-study and book the exam directly. A structured free course plus timed mock exams covers what the paper tests.",
      },
    ],
    updated: "2026-11-17",
    primaryCta: { label: "Start the free course", href: "/learning/prince2-foundation" },
    secondaryCta: { label: "Take your baseline mock", href: "/mock-exams" },
  },
  {
    slug: "prince2-foundation-vs-practitioner",
    badge: PRINCE2_BADGE,
    disclaimer: PRINCE2_DISCLAIMER,
    title: "PRINCE2 Foundation vs Practitioner: which should you take?",
    metaTitle: "PRINCE2 Foundation vs Practitioner (7th Edition)",
    description:
      "PRINCE2 Foundation vs Practitioner compared: exam format, difficulty, prerequisites, cost and career value. Which certification to take first, and why.",
    intro: [
      "PRINCE2 has two certification levels. Foundation proves you know the method; Practitioner proves you can apply it to a realistic project scenario. They test different things, and the order is fixed: Foundation comes first.",
      "Here is how they differ, and how to decide what you actually need.",
    ],
    sections: [
      {
        heading: "Foundation: knowledge of the method",
        paragraphs: [
          "Foundation is a one-hour, closed-book paper of 60 multiple-choice questions with a 60% pass mark. It tests whether you understand the terminology, principles, practices and processes of PRINCE2 7th edition.",
          "There are no prerequisites. It suits people entering project work, preparing for a first project role, or adding a recognised certification to a CV.",
        ],
      },
      {
        heading: "Practitioner: applying the method",
        paragraphs: [
          "Practitioner is a longer, scenario-based exam that is open book (the manual is allowed). It gives you a fictional project and asks how PRINCE2 should be applied and tailored to it — judgement, not just recall.",
          "You must hold Foundation (or an accepted equivalent qualification) before sitting Practitioner. It suits people who will actually run or work within PRINCE2 projects.",
        ],
      },
      {
        heading: "Which one do you need?",
        paragraphs: [
          "If you are starting out or job-hunting, Foundation is the sensible first step: it is quicker to prepare for, cheaper, and it is the certificate most entry-level job ads name.",
          "If your employer runs PRINCE2 projects and you will manage work inside them, plan for Practitioner after Foundation. Many training providers sell them as a bundle; self-studiers can take them one at a time.",
        ],
        bullets: [
          "Foundation first — it is the prerequisite for Practitioner.",
          "Foundation: closed book, recall. Practitioner: open book, application.",
          "Check current exam fees and rules with PeopleCert before booking.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I skip Foundation and go straight to Practitioner?",
        answer:
          "Not without an accepted prior qualification. Foundation (or an equivalent recognised by PeopleCert) is required before Practitioner.",
      },
      {
        question: "Does Foundation expire?",
        answer:
          "Under PeopleCert's current certification rules, Foundation no longer has a renewal requirement, while Practitioner carries ongoing renewal requirements. Rules change — confirm the current position with PeopleCert.",
      },
    ],
    updated: "2026-11-17",
    primaryCta: { label: "Prepare for Foundation free", href: "/learning/prince2-foundation" },
    secondaryCta: { label: "Try a Foundation mock exam", href: "/mock-exams" },
  },
  {
    slug: "prince2-practitioner-exam-format-pass-mark",
    badge: PRINCE2_BADGE,
    disclaimer: PRINCE2_DISCLAIMER,
    title: "PRINCE2 Practitioner exam format and pass mark (7th edition)",
    metaTitle: "PRINCE2 Practitioner Exam Format & Pass Mark (7th Ed)",
    description:
      "PRINCE2 7th edition Practitioner exam: 68 marks in 2 hours 30, pass at 38 marks (56%), open book. Scenario format, matching questions and how to prepare.",
    intro: [
      "The PRINCE2 Practitioner exam is a different animal from Foundation. Instead of asking what PRINCE2 says, it hands you a project and asks what you would do — and every question hangs off one long scenario you must actually read.",
      "Here is the exact shape of the 7th edition paper, what open book really means, and where candidates lose marks.",
    ],
    sections: [
      {
        heading: "The paper at a glance",
        paragraphs: [
          "The Practitioner exam is a two-and-a-half-hour, open-book paper worth 68 marks. You need 38 marks — 56% — to pass. There is no negative marking, so every question deserves an answer, even a guessed one.",
          "The paper is built around a single project scenario: a few pages describing an organisation, its project, the people involved and the trouble brewing. Every question refers back to it. The scenario is released with the paper, not before, so preparation means practising the skill of applying PRINCE2 to unfamiliar projects — not memorising one case study.",
        ],
        bullets: [
          "68 marks total; 38 marks (56%) to pass.",
          "2 hours 30 minutes on the clock.",
          "Open book: the PRINCE2 7th edition manual is allowed — annotated, tabbed and ready.",
          "Most items are worth one mark; matching sets are worth three (one mark per correct pairing).",
          "Question styles include classic multiple choice, \"which two statements are correct?\" lists, and matching exercises that pair situations to documents, roles or responses.",
        ],
      },
      {
        heading: "What the questions actually test",
        paragraphs: [
          "Roughly half the marks sit in the seven themes — business case, organisation, quality, plans, risk, change and progress. Processes take around a quarter, principles-in-context the rest. The weighting tells you where to spend revision time.",
          "Each question gives you a situation from the scenario and four options that all sound plausible. Usually two are clearly wrong to a prepared candidate, leaving a genuine choice between the PRINCE2-correct action and the tempting real-world shortcut. The exam rewards the method, not your instincts about how projects really run.",
        ],
      },
      {
        heading: "What open book really means",
        paragraphs: [
          "Open book is a trap for the unprepared. There is no time to leaf through the manual hunting for answers — around two minutes per mark at best. The manual helps only if you already know roughly where the answer lives and have tabbed your way there.",
          "Before exam day, build a navigation system in your manual: tabs for each theme and process, a one-page summary of roles, and notes on the management products. In the exam, use it to confirm, not to discover.",
        ],
        bullets: [
          "Practise with the manual open so you learn its layout under time pressure.",
          "Tab the themes, the processes and the appendix on products.",
          "If a lookup will take more than a minute, guess, flag and move on.",
        ],
      },
      {
        heading: "Where candidates lose marks",
        paragraphs: [
          "The most common failure pattern is answering from memory of Foundation definitions instead of reading the question in front of you. Practitioner questions turn on small details — who is asking, at which stage boundary, within whose tolerance — and the scenario changes what \"correct\" means.",
          "The second pattern is time. Candidates who read the scenario once, slowly, at the start leave themselves short. Read it once properly, note who is who, then refer back per question. The scenario stays beside you throughout, so skim to orient, then let the questions guide your re-reading.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the pass mark for PRINCE2 Practitioner?",
        answer:
          "38 marks out of 68 — 56%. There is no negative marking, so answer every question even if you are guessing.",
      },
      {
        question: "Can I take the manual into the exam?",
        answer:
          "Yes. The paper is open book: the PRINCE2 7th edition manual is permitted. Annotate and tab it beforehand — you will not have time to browse it cold in the exam.",
      },
      {
        question: "Do I need Foundation first?",
        answer:
          "Yes. You must hold PRINCE2 Foundation, or another qualification PeopleCert accepts as equivalent, before sitting Practitioner.",
      },
      {
        question: "How is Practitioner different from Foundation?",
        answer:
          "Foundation tests whether you know the method; Practitioner tests whether you can apply it to a project scenario. Foundation is closed book and recall-heavy; Practitioner is open book, longer, and judgement-heavy.",
      },
    ],
    updated: "2026-12-01",
    primaryCta: { label: "Sit a free Practitioner paper", href: "/mock-exams/prince2-7th-edition-practitioner-mock" },
    secondaryCta: { label: "Study the Practitioner course", href: "/learning/prince2-practitioner" },
  },
  {
    slug: "how-to-pass-prince2-practitioner",
    badge: PRINCE2_BADGE,
    disclaimer: PRINCE2_DISCLAIMER,
    title: "How to pass PRINCE2 Practitioner: a four-week study plan",
    metaTitle: "How to Pass PRINCE2 Practitioner — 4-Week Plan",
    description:
      "A practical four-week plan to pass PRINCE2 7th edition Practitioner: manual setup, scenario practice, theme-by-theme drilling and timed open-book simulations.",
    intro: [
      "Passing Foundation proves you can remember PRINCE2. Passing Practitioner proves you can use it — under time pressure, with a scenario you have never seen, and four plausible options competing for your tick.",
      "The good news: Practitioner rewards preparation more than talent. This four-week plan assumes you already hold Foundation (or are close to sitting it) and can study about an hour on weekdays plus a longer weekend session.",
    ],
    sections: [
      {
        heading: "Week 1 — set up your manual and relearn the shape",
        paragraphs: [
          "Start with the tool you will carry into the exam. Tab your PRINCE2 7th edition manual by theme and process, mark the pages for each management product, and write a one-page map of the project board roles. Every minute this saves you in the exam is a minute of thinking time.",
          "Then rebuild your mental framework at Practitioner depth: for each theme, be able to say what it must produce on a real project, who owns it, and how it interacts with the others. Foundation-level definitions are no longer enough — the paper tests relationships, not recall.",
        ],
        bullets: [
          "Tab the manual: seven themes, seven processes, products appendix.",
          "For each theme, write three sentences on what it produces and who owns it.",
          "Sit one Practitioner mock cold to baseline yourself — expect it to feel slow.",
        ],
      },
      {
        heading: "Week 2 — the themes, with scenario practice",
        paragraphs: [
          "The seven themes carry roughly half the marks, so this is the week that matters most. Take them in pairs: business case and organisation on one day, quality and plans on another, risk and change next, progress to finish.",
          "After each pair, practise scenario questions on exactly that material. The point is not the score — it is noticing how the questions twist theme knowledge into decisions: who approves, what triggers escalation, which document records this. Keep a list of every question you got wrong and why.",
        ],
      },
      {
        heading: "Week 3 — processes, matching sets and weak spots",
        paragraphs: [
          "Cover the seven processes with the same method, paying attention to the decision points that belong to the board: authorising initiation, authorising each stage, handling exceptions, and closure. Practitioner loves asking who decides what, and at which moment.",
          "Spend dedicated time on matching questions. They are the highest-value items on the paper — three marks each — and they punish half-knowledge, since a stem you leave unpaired is a mark you cannot recover. Practise reading all stems before committing to any single pairing, because options are consumed as you go.",
          "End the week by working through your wrong-answer list. Every item on it is a mark the exam will try to take from you again.",
        ],
      },
      {
        heading: "Week 4 — timed simulations, open book",
        paragraphs: [
          "Now rehearse the real thing. Sit full-length papers under exam conditions: 2 hours 30, manual open, no phone, one sitting. Random-draw simulators are ideal here because a fresh paper every time is exactly what exam day will feel like — you cannot coast on memory of a previous sitting.",
          "Between attempts, review every wrong answer with the scenario in front of you and ask what you misread: the question, the situation, or the options. Most late-stage improvement comes from reading accuracy, not new knowledge.",
          "Aim to score comfortably above 56% on fresh papers before you book confidence into your exam slot — around 65% or better leaves room for a bad question or a slow patch.",
        ],
        bullets: [
          "At least two full timed simulations in the final week.",
          "Practise the read-the-scenario-once method: one proper read, then refer back per question.",
          "Stop new material two days out; review your tabs and your wrong-answer list only.",
        ],
      },
    ],
    faq: [
      {
        question: "How long should I leave between Foundation and Practitioner?",
        answer:
          "Most candidates sit Practitioner within a few months of Foundation, while the method is still fresh. If more than a year has passed, budget an extra week to rebuild the framework before starting scenario practice.",
      },
      {
        question: "Can I pass Practitioner without the manual?",
        answer:
          "The exam is open book, and candidates who skip the manual give up a real advantage — but the manual only helps if you can navigate it fast. An unprepared candidate with a pristine manual usually runs out of time.",
      },
      {
        question: "What score should I aim for in practice?",
        answer:
          "Target around 65% on fresh scenario papers. The pass mark is 56% (38 of 68), and a practice buffer absorbs exam-day nerves and one or two questions that read awkwardly under pressure.",
      },
      {
        question: "What happens if I fail?",
        answer:
          "You can retake the exam; PeopleCert sets the retake rules and waiting periods, so check the current position with them. Your preparation gap usually shows up in the topic breakdown of your score, which tells you what to fix before the next attempt.",
      },
    ],
    updated: "2026-12-01",
    primaryCta: { label: "Practise with the simulator", href: "/mock-exams/prince2-7th-edition-practitioner-simulator" },
    secondaryCta: { label: "Study the Practitioner course", href: "/learning/prince2-practitioner" },
  },
  {
    slug: "free-itil-5-foundation-mock-exam",
    badge: ITIL_BADGE,
    disclaimer: ITIL_DISCLAIMER,
    title: "Free ITIL 5 Foundation mock exam",
    metaTitle: "Free ITIL 5 Foundation Mock Exam",
    description:
      "Sit a free ITIL Foundation (Version 5) mock exam: 40 questions, 60 minutes, 65% pass mark. A random-draw simulator with a fresh paper every attempt and full answer review.",
    intro: [
      "The quickest way to find out whether you are ready for the ITIL Foundation exam is to sit a full paper under exam conditions. Reading the syllabus feels productive; a timed mock tells you the truth.",
      "MockAcademy offers a free ITIL Foundation (Version 5) simulator built around the current syllabus. No payment, no trial, no card — create a free account and start. Every attempt draws a fresh paper, so you cannot pass it from memory.",
    ],
    sections: [
      {
        heading: "How the simulator works",
        paragraphs: [
          "The simulator draws 40 multiple-choice questions at random from a bank of 118 on every attempt. You have 60 minutes, the paper is closed book, and you need 26 of 40 — 65% — to pass. That matches the shape of the live ITIL Foundation (Version 5) exam.",
          "Because each attempt is a new paper, the simulator is the closer check of exam readiness in your final weeks. You can sit it up to ten times, and every attempt comes with a full answer review.",
        ],
        bullets: [
          "40 single-answer multiple-choice questions, 60 minutes, closed book.",
          "Pass mark: 26 correct (65%).",
          "A fresh random paper on each of up to ten attempts.",
          "Questions are original practice items written around the Version 5 syllabus — not copies of live exam questions.",
          "Answers save as you go, the timer runs on the server, and scoring happens securely after you submit.",
        ],
      },
      {
        heading: "How to get the most out of a mock",
        paragraphs: [
          "Treat the first attempt like the real thing: one sitting, no notes, no pausing. A comfortable open-book score tells you very little about exam day, and ITIL Foundation is closed book.",
          "Afterwards, the review is where the learning happens. Every question comes with an explanation, and your result breaks down by syllabus area so you know exactly where to study next.",
        ],
        bullets: [
          "Note the syllabus area behind each wrong answer, not just the correct letter.",
          "Revisit the weak areas — key concepts, the four dimensions, the guiding principles, the practices — then sit another fresh paper.",
          "Finish with back-to-back attempts: new questions every time prove the knowledge stuck rather than the paper did.",
        ],
      },
    ],
    faq: [
      {
        question: "Is the mock exam really free?",
        answer:
          "Yes. The ITIL Foundation simulator is free with a MockAcademy account, which is also free. There is no card requirement and no trial period.",
      },
      {
        question: "Are these real PeopleCert exam questions?",
        answer:
          "No. Every question is an original practice item written around the ITIL Foundation (Version 5) syllabus. Real exam items are confidential and are never published.",
      },
      {
        question: "Is this ITIL 4 or ITIL 5?",
        answer:
          "Version 5 only. ITIL 4 modules are being retired and sunset on 31 December 2027, so practising on Version 4 material would prepare you for an exam that is going away.",
      },
      {
        question: "How many attempts do I get?",
        answer:
          "Ten, each drawing a different random paper and each with a full answer review and syllabus-area breakdown.",
      },
    ],
    updated: "2026-12-26",
    primaryCta: { label: "Sit the free ITIL simulator", href: "/mock-exams/itil-5-foundation-exam-simulator" },
    secondaryCta: { label: "Browse all mock exams", href: "/mock-exams" },
  },
  {
    slug: "itil-5-foundation-exam-format-pass-mark",
    badge: ITIL_BADGE,
    disclaimer: ITIL_DISCLAIMER,
    title: "ITIL 5 Foundation exam format and pass mark",
    metaTitle: "ITIL 5 Foundation Exam Format & Pass Mark",
    description:
      "ITIL Foundation (Version 5) exam: 40 multiple-choice questions, 60 minutes, 26 marks to pass (65%), closed book. Format, the eight syllabus areas and how to prepare.",
    intro: [
      "Before you book the ITIL Foundation exam, know exactly what you are walking into. The Version 5 Foundation paper is short, sharp and entirely multiple choice — there are no essays and no scenario booklets to manage.",
      "Version 5 is now the live Foundation exam, and ITIL 4 modules sunset on 31 December 2027. Here is the shape of the paper, and what each rule means for your preparation.",
    ],
    sections: [
      {
        heading: "The paper at a glance",
        paragraphs: [
          "The Foundation exam is a one-hour, closed-book paper of 40 multiple-choice questions. Each question has four options and one correct answer, and you need 26 of 40 — 65% — to pass. There is no negative marking, so never leave a question blank.",
        ],
        bullets: [
          "40 questions, each with four options and one correct answer.",
          "60 minutes — about ninety seconds per question on average.",
          "Pass mark: 26 correct (65%).",
          "Closed book: no manual, no notes.",
          "Question styles include classic single-answer and list questions asking which option does or does not apply.",
        ],
      },
      {
        heading: "The eight syllabus areas",
        paragraphs: [
          "The paper samples broadly across the Version 5 syllabus. Candidates who fail usually do so because whole areas were skipped, not because the questions were obscure. Know what each area covers and you can spread your revision evenly.",
        ],
        bullets: [
          "Key concepts — value, services, outcomes, outputs, utility and warranty.",
          "The four dimensions — organisations and people; information and technology; partners and suppliers; value streams and processes.",
          "Lifecycle and value streams — how value is planned, delivered and improved.",
          "The seven guiding principles.",
          "Value system and governance.",
          "Management practices.",
          "Continual improvement.",
          "AI and other frameworks.",
        ],
      },
      {
        heading: "What the 65% pass mark really demands",
        paragraphs: [
          "Sixty-five percent is a higher bar than many Foundation exams, and the syllabus is broad. You cannot afford to leave two or three areas untouched. Aim to score comfortably above the threshold in practice — around 72–75% on fresh questions — so exam-day nerves have room to cost you a few marks without costing you the pass.",
        ],
      },
      {
        heading: "Time management on the day",
        paragraphs: [
          "Ninety seconds per question is comfortable if you work in passes. Answer everything you know immediately, flag anything that needs thought, and return to the flagged questions with your remaining time.",
          "Do not spend four minutes wrestling one question while easy marks sit unanswered at the end of the paper. Every question is worth the same single mark.",
        ],
        bullets: [
          "First pass: answer the questions you know cold.",
          "Second pass: work through your flagged questions.",
          "Final minutes: guess anything still blank — there is no penalty.",
        ],
      },
    ],
    faq: [
      {
        question: "Is the ITIL Foundation exam open book?",
        answer:
          "No. Foundation is closed book. You cannot take the publication or any notes into the exam.",
      },
      {
        question: "Should I study ITIL 4 or ITIL 5?",
        answer:
          "Study Version 5. It is the live Foundation exam, and ITIL 4 modules sunset on 31 December 2027. Version 4 material would prepare you for a syllabus that is being retired.",
      },
      {
        question: "Do I need experience or prerequisites?",
        answer:
          "No. ITIL Foundation has no prerequisites — you do not need service-management experience or a prior qualification to sit it.",
      },
      {
        question: "How much does the exam cost?",
        answer:
          "PeopleCert sets the exam fee and it varies by region and booking route, often bundled with training. Check the current price with PeopleCert before booking. MockAcademy's practice papers are free.",
      },
    ],
    updated: "2026-12-26",
    primaryCta: { label: "Practise under exam conditions", href: "/mock-exams/itil-5-foundation-exam-simulator" },
    secondaryCta: { label: "Browse all mock exams", href: "/mock-exams" },
  },
  {
    slug: "itil-5-guiding-principles-explained",
    badge: ITIL_BADGE,
    disclaimer: ITIL_DISCLAIMER,
    title: "The seven ITIL guiding principles, explained simply",
    metaTitle: "The 7 ITIL Guiding Principles Explained (Version 5)",
    description:
      "The seven ITIL guiding principles explained in plain English with a bakery example: focus on value, start where you are, progress iteratively, collaborate, think holistically, keep it simple, optimise and automate.",
    intro: [
      "The seven guiding principles are the backbone of ITIL. Practices can be adapted and processes scaled, but the principles are the habits of mind that make service management work. Learn these properly and much of the syllabus falls into place.",
      "To keep them concrete, imagine Fern & Flour, a Leeds bakery running its online ordering service and opening a second shop in York. Every principle below is applied to that one organisation.",
    ],
    sections: [
      {
        heading: "1. Focus on value",
        paragraphs: [
          "Everything you do should link back to value for the customer or stakeholder. Before starting any work, ask who it is for and what outcome it creates. Value is perceived by the person receiving it, not by the team producing the output.",
          "At Fern & Flour, a faster checkout is only valuable if customers actually abandon fewer baskets. A feature nobody uses creates cost, not value.",
        ],
      },
      {
        heading: "2. Start where you are",
        paragraphs: [
          "Do not throw away what already works. Assess the current state through direct observation where possible, and reuse or improve existing services rather than starting from scratch every time.",
          "Before rebuilding its ordering page, Fern & Flour looks at how customers use the one that exists today. The data is useful, but watching a few real orders tells the team more than any report.",
        ],
      },
      {
        heading: "3. Progress iteratively with feedback",
        paragraphs: [
          "Organise work into smaller, manageable pieces and use feedback at each step to shape what comes next. A series of small improvements beats one big-bang change you cannot evaluate until it is too late.",
          "Fern & Flour rolls the new delivery-slot booking out to one neighbourhood first, reads the feedback, and only then widens it across Leeds and York.",
        ],
      },
      {
        heading: "4. Collaborate and promote visibility",
        paragraphs: [
          "Work across boundaries and share information openly. Hidden work and siloed teams produce duplicated effort and surprises. Involve the people who do and use the work, and make progress visible to everyone affected.",
          "When the bakery changes its allergen-labelling process, the bakers, the delivery drivers and the customer-service team all see the change and the reason for it — not just the final instruction.",
        ],
      },
      {
        heading: "5. Think and work holistically",
        paragraphs: [
          "No service stands alone. Consider all four dimensions — organisations and people, information and technology, partners and suppliers, and value streams and processes — because a change in one ripples through the others.",
          "A brilliant new ordering system still fails if the staff are not trained to use it, or if the courier contract cannot support the delivery volumes it promises.",
        ],
      },
      {
        heading: "6. Keep it simple and practical",
        paragraphs: [
          "Use the minimum number of steps necessary to accomplish an objective. If a process, step or control provides no value, eliminate it. Simplicity is not laziness — it is removing everything that does not earn its place.",
          "Fern & Flour's online order takes three taps, not nine. Every extra field is a chance for a customer to give up mid-order.",
        ],
      },
      {
        heading: "7. Optimise and automate",
        paragraphs: [
          "Make the work as effective as it can be before you automate it. Automating a broken process only produces broken results faster. First optimise the human steps, then automate what genuinely benefits — usually repetitive, high-volume work.",
          "The bakery automates its order confirmations because they are frequent and rule-based. It keeps the decision on a bespoke wedding order with a person, because judgement does not automate well.",
        ],
      },
    ],
    faq: [
      {
        question: "How are the guiding principles tested in the exam?",
        answer:
          "Mostly through short scenarios that ask which principle best fits a situation, or which principle a described behaviour represents. Know each principle by name and by the behaviour it drives, not just by definition.",
      },
      {
        question: "Do I need to memorise all seven?",
        answer:
          "Yes. You should be able to name all seven and recognise each one in a scenario. A common trap is an option that sounds sensible but belongs to another framework — 'manage by exception', for instance, is a PRINCE2 principle, not an ITIL one.",
      },
      {
        question: "Are these the same principles as ITIL 4?",
        answer:
          "ITIL Foundation (Version 5) is built around these seven guiding principles. Study them as they appear in the current Version 5 syllabus rather than relying on older summaries.",
      },
    ],
    updated: "2026-12-26",
    primaryCta: { label: "Practise with the simulator", href: "/mock-exams/itil-5-foundation-exam-simulator" },
    secondaryCta: { label: "Browse all mock exams", href: "/mock-exams" },
  },
  {
    slug: "how-to-pass-itil-5-foundation",
    badge: ITIL_BADGE,
    disclaimer: ITIL_DISCLAIMER,
    title: "How to pass ITIL 5 Foundation: a four-week study plan",
    metaTitle: "How to Pass ITIL 5 Foundation — 4-Week Plan",
    description:
      "A practical four-week plan to pass ITIL Foundation (Version 5): learn the key concepts, drill the four dimensions and guiding principles, cover the practices and sit timed simulations.",
    intro: [
      "ITIL Foundation rewards preparation far more than talent. It is a closed-book, recall-and-recognition paper: you either know what a term means and can spot the right principle in a scenario, or you do not.",
      "This four-week plan assumes no prior service-management background and about an hour on weekdays plus a longer weekend session. Work through the syllabus areas in order, then spend the final week on fresh timed papers.",
    ],
    sections: [
      {
        heading: "Week 1 — key concepts and a baseline",
        paragraphs: [
          "Start with the vocabulary the rest of the syllabus depends on: value, services, outcomes and outputs, utility and warranty, and the difference between a service provider and a service consumer. Everything later is built on these, so do not rush them.",
          "Sit one simulator paper cold before you study, purely to baseline yourself. Expect it to feel slow and the score to be low — that is the point. You now know which syllabus areas to attack first.",
        ],
        bullets: [
          "Learn the key concepts until you can explain each in one sentence with an example.",
          "Use a running example — Fern & Flour's online ordering service works well — to anchor abstract terms.",
          "Sit one cold simulator attempt for a baseline; note the syllabus-area breakdown.",
        ],
      },
      {
        heading: "Week 2 — the four dimensions and the guiding principles",
        paragraphs: [
          "These two areas carry a large share of the marks and are where scenario questions concentrate. For the four dimensions — organisations and people, information and technology, partners and suppliers, and value streams and processes — be able to recognise which dimension a problem belongs to.",
          "For the seven guiding principles, learn each by name and by the behaviour it drives, then practise matching scenarios to principles. The exam rarely asks for a definition; it asks which principle a described action represents.",
        ],
        bullets: [
          "Four dimensions: know what each covers and a one-line example.",
          "Seven guiding principles: name them all and recognise each in a scenario.",
          "Watch for distractors borrowed from other frameworks — 'manage by exception' is PRINCE2, not ITIL.",
        ],
      },
      {
        heading: "Week 3 — lifecycle, governance, practices and continual improvement",
        paragraphs: [
          "Cover the remaining syllabus areas: the service value system and governance, the lifecycle and value streams, the management practices, continual improvement, and the AI-and-other-frameworks area. Foundation tests breadth over depth here, so aim for confident recognition rather than expert detail.",
          "Keep a running list of every question you get wrong and why. Most late-stage improvement comes from closing these specific gaps, not from re-reading material you already know.",
        ],
      },
      {
        heading: "Week 4 — timed simulations and weak spots",
        paragraphs: [
          "Now rehearse the real thing. Sit full-length papers under exam conditions: 40 questions, 60 minutes, closed book, one sitting. Random-draw simulators are ideal because a fresh paper every time is exactly what exam day feels like — you cannot coast on memory of a previous sitting.",
          "Between attempts, review every wrong answer and work through your weak-area list. Aim to score comfortably above 65% on fresh papers before you book your exam slot — around 72% or better leaves room for a bad question or a slow patch.",
        ],
        bullets: [
          "At least three full timed simulations in the final week.",
          "Stop new material two days out; review your weak-area list only.",
          "Book the exam once fresh-paper scores sit consistently above the pass mark.",
        ],
      },
    ],
    faq: [
      {
        question: "How long do most people need to prepare?",
        answer:
          "With no service-management background, around four weeks of an hour on weekdays plus a weekend session is realistic. Experienced practitioners can compress this, but the closed-book recall still needs deliberate practice.",
      },
      {
        question: "Can I use my ITIL 4 study material?",
        answer:
          "Not for the Foundation exam. Study Version 5 material — ITIL 4 modules sunset on 31 December 2027 and the live Foundation paper is Version 5. Older summaries may mislead you on terminology and syllabus areas.",
      },
      {
        question: "What score should I aim for in practice?",
        answer:
          "Target around 72% on fresh random papers. The pass mark is 65% (26 of 40), and a practice buffer absorbs exam-day nerves and one or two questions that read awkwardly under pressure.",
      },
      {
        question: "What happens if I fail?",
        answer:
          "You can retake the exam; PeopleCert sets the retake rules and waiting periods, so check the current position with them. Your syllabus-area breakdown shows exactly which areas to fix before the next attempt.",
      },
    ],
    updated: "2026-12-26",
    primaryCta: { label: "Practise with the simulator", href: "/mock-exams/itil-5-foundation-exam-simulator" },
    secondaryCta: { label: "Browse all mock exams", href: "/mock-exams" },
  },
];

export const guideBySlug = new Map(guides.map((guide) => [guide.slug, guide]));
