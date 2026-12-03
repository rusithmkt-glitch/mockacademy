import type { CourseModule } from "../types";

export const agileBehavioursModule: CourseModule = {
  id: "paf-m3",
  slug: "agile-behaviours-and-techniques",
  order: 3,
  title: "Agile behaviours, concepts and techniques",
  shortTitle: "Behaviours and techniques",
  tagline: "Timeboxes, MoSCoW, story points, user stories and the habits that make them work.",
  description:
    "The technique kit the Foundation paper drills: timeboxing and iteration, prioritisation and relative estimation, user stories and workshops, and the visibility behaviours — self-organisation, trust and keeping things in the open — that let the kit function.",
  scene: "planning",
  sessions: [
    {
      id: "agile-behaviours-and-techniques/timeboxing-and-iteration",
      slug: "timeboxing-and-iteration",
      title: "Timeboxing and iteration",
      summary:
        "Iterative versus incremental, the anatomy of a timebox, and why protecting it is a behaviour, not a rule.",
      durationMinutes: 11,
      objectives: [
        "Distinguish iterative development from incremental development",
        "Describe what a timebox protects and what happens when it is extended",
        "Explain 'fail fast' as a cost-saving behaviour",
      ],
      sections: [
        {
          id: "paf-m3-s1-1",
          paragraphs: [
            "Two words the paper keeps apart: **incremental** means delivering the product in usable slices — each slice adds finished capability. **Iterative** means refining through versions — each pass gets closer to the right thing. Real agile delivery is both: slices that improve.",
            "A **timebox** is a fixed period with a fixed purpose: a sprint, a daily scrum, a workshop, even a debugging attempt. The rule is asymmetric on purpose — a timebox can end early, never late.",
          ],
          callout: {
            tone: "exam",
            title: "Iterative versus incremental, in one image",
            body: "Incremental: build one complete room of the house at a time. Iterative: sketch, then draft, then paint the whole house. Agile does both — complete slices, repeatedly improved.",
          },
        },
        {
          id: "paf-m3-s1-2",
          heading: "What a timebox protects",
          paragraphs: [
            "A timebox protects **attention and truth**. Attention, because the scope of the box is small enough to finish; truth, because the deadline cannot move to hide reality. When a sprint's goal proves too big, the honest outcome is dropping scope — and that discomfort is the feedback the next planning needs.",
            "Extending a timebox buys comfort with information. The team learns nothing about its real capacity, the board's forecast stays fiction, and the next box inherits the same overreach.",
          ],
          bullets: [
            "End early: fine — surplus time becomes review, learning or rest",
            "End on time with less done: the scope flexes, the learning survives",
            "Extend: the signal dies, and the same mistake repeats larger",
          ],
        },
        {
          id: "paf-m3-s1-3",
          heading: "Fail fast, cheaply",
          paragraphs: [
            "'Fail fast' sounds reckless and is the opposite: it means discovering a fatal flaw for the price of one iteration rather than one project. A two-week probe that kills a bad idea saves sixteen weeks of building it.",
            "Pair it with **safe-to-fail** design: keep each probe small enough that its failure is survivable. That pairing is what turns failing fast from a slogan into a risk strategy — and it is exactly how agile delivery de-risks the complex domain from module one.",
          ],
        },
      ],
      keyPoints: [
        "Incremental = usable slices; iterative = refining versions; agile delivery is both.",
        "A timebox may end early, never late; extending it destroys the feedback.",
        "Scope flexes inside the box so that learning survives.",
        "Fail fast plus safe-to-fail sizing is a risk strategy, not recklessness.",
      ],
      knowledgeCheck: {
        id: "paf-m3-s1-kc",
        question: "A sprint goal proves half too large five days in. What is the agile-consistent response?",
        options: [
          "Extend the sprint by a week to finish everything",
          "Drop the lowest-priority slice from the sprint and protect the timebox",
          "Cancel the sprint and restart planning immediately",
          "Add contractors quietly to close the gap",
        ],
        correctOption: 1,
        explanation:
          "In the agile triangle scope flexes while time stays fixed. Dropping the least valuable slice preserves the timebox and yields honest velocity data; extending hides the overreach and teaches the team nothing.",
      },
    },
    {
      id: "agile-behaviours-and-techniques/prioritise-and-estimate",
      slug: "prioritise-and-estimate",
      title: "Prioritise and estimate",
      summary:
        "MoSCoW as a decision tool, relative estimation in story points, and velocity as a forecast — never a target.",
      durationMinutes: 13,
      objectives: [
        "Apply MoSCoW categories and explain what makes the ranking honest",
        "Explain relative estimation and why points are not days",
        "Describe velocity and the damage caused by treating it as a target",
      ],
      sections: [
        {
          id: "paf-m3-s2-1",
          paragraphs: [
            "**MoSCoW** ranks work into four bands: **Must have** (without these the release is worthless or unlawful), **Should have** (important but not vital now), **Could have** (desirable, first to drop), **Won't have this time** (explicitly out, and saying so is the point).",
            "The discipline lives in the proportions and the arguments. If everything is a Must, nothing is; a healthy release keeps Musts a minority of the effort so that Shoulds and Coulds give the timebox somewhere to flex. The 'Won't have this time' list is a promise to stakeholders, not a rubbish bin.",
          ],
          callout: {
            tone: "tip",
            title: "MoSCoW under exam pressure",
            body: "When an option says a Must 'can be descoped to save the date', it is wrong by definition. When an option says a Could 'must be included because users asked', it is wrong too. Category decides behaviour.",
          },
        },
        {
          id: "paf-m3-s2-2",
          heading: "Relative estimation",
          paragraphs: [
            "Humans compare badly in absolutes and well in relatives: 'this is about twice that' is reliable where 'this is 3.5 days' is not. **Relative estimation** sizes items against each other in **story points** — a blend of effort, complexity and uncertainty — often via planning poker, where the team's spread of guesses is the discussion worth having.",
            "Points are deliberately not days. The moment points are converted to a per-person daily rate, estimation becomes negotiation and teams inflate to survive.",
          ],
          bullets: [
            "Size against a reference item, not against the calendar",
            "Disagreement in planning poker is signal — surface the hidden assumption",
            "Points measure the item, not the person; never rank people by points",
          ],
        },
        {
          id: "paf-m3-s2-3",
          heading: "Velocity, used honestly",
          paragraphs: [
            "**Velocity** is the points a team completes per iteration — an empirical average, useful for forecasting: 'the backlog holds 180 points, we average 34, so roughly five to six sprints.' Note the roughness; velocity forecasts are ranges, not promises.",
            "Set velocity as a target and it stops being a measurement: points inflate, quality erodes, and the forecast lies in both directions. The behaviour the method wants is boring and powerful — keep the definition of done fixed and let velocity be what it is.",
          ],
        },
      ],
      keyPoints: [
        "MoSCoW: Must, Should, Could, Won't-have-this-time; Musts stay a minority so scope can flex.",
        "Relative estimation sizes items against each other in story points; points are not days.",
        "Planning poker's value is the conversation behind divergent guesses.",
        "Velocity forecasts ranges; as a target it corrupts itself.",
      ],
      knowledgeCheck: {
        id: "paf-m3-s2-kc",
        question: "Why are story points deliberately not converted into days?",
        options: [
          "Because days are too precise for legal contracts",
          "Because converting turns estimation into negotiation and invites inflation",
          "Because points measure calendar time more accurately",
          "Because only the product owner may know durations",
        ],
        correctOption: 1,
        explanation:
          "Points capture relative size — effort, complexity, uncertainty. Once mapped to days per person, estimates become commitments to defend, so they inflate and the forecast loses its empirical value.",
      },
    },
    {
      id: "agile-behaviours-and-techniques/user-stories-and-workshops",
      slug: "user-stories-and-workshops",
      title: "User stories and workshops",
      summary:
        "Requirements as conversations: the story shape, acceptance criteria, and the facilitated workshop that replaces the memo.",
      durationMinutes: 12,
      objectives: [
        "Write and critique a user story in the standard shape",
        "Explain the role of acceptance criteria and how they differ from the story",
        "Describe when a facilitated workshop beats documents and emails",
      ],
      sections: [
        {
          id: "paf-m3-s3-1",
          paragraphs: [
            "A **user story** is a placeholder for a conversation, written from the user's side: *As a* wholesale customer, *I want to* reorder my usual basket in one click, *so that* ordering before 6am does not eat my morning. The three clauses force three questions: who gains, what changes, why it matters.",
            "The story is deliberately small on paper because the detail lives in **acceptance criteria** — testable conditions the increment must meet — and in the conversation between product owner and team. A story that tries to hold all its detail becomes the specification it was meant to replace.",
          ],
          callout: {
            tone: "tip",
            title: "Critiquing stories on the paper",
            body: "Watch for stories written from the system's point of view ('As the database...') or without a 'so that' — both hide the value question. A story with no user and no purpose is a task, not a requirement.",
          },
        },
        {
          id: "paf-m3-s3-2",
          heading: "Acceptance criteria do the marking",
          paragraphs: [
            "Acceptance criteria turn 'works properly' into checkable statements: reordering uses the last delivered basket; the basket edits before 6am lock; the confirmation shows delivery slot and price. At review time they are the definition of whether the story is done — which is why they are written **before** building, ideally with the team present.",
            "They also feed the definition of done: criteria say what this story must satisfy; the definition of done says what every item must satisfy.",
          ],
        },
        {
          id: "paf-m3-s3-3",
          heading: "Workshops: the memo killer",
          paragraphs: [
            "A **facilitated workshop** puts the decision-makers, the users and the builders in one room with a clear agenda and a timebox. Requirements that would take three weeks of email ping-pong resolve in a day, because misunderstanding is caught in the sentence after it is spoken.",
            "Workshops are a rich-communication technique with a PRINCE2 pedigree too: they suit any moment where ambiguity is expensive — kickoff, backlog refinement, release planning, retrospectives. The facilitator's job is the room, not the content.",
          ],
        },
      ],
      keyPoints: [
        "A user story is a placeholder for a conversation: who, what, why — from the user's side.",
        "Acceptance criteria are testable conditions written before building; they do the marking.",
        "Story-level criteria plus the shared definition of done decide 'complete'.",
        "Facilitated workshops compress weeks of email into a timeboxed day of decisions.",
      ],
      knowledgeCheck: {
        id: "paf-m3-s3-kc",
        question: "What is the primary purpose of a user story?",
        options: [
          "To specify the requirement completely so no conversation is needed",
          "To act as a placeholder for a conversation about user value",
          "To record the technical design chosen by the developers",
          "To replace the project business case",
        ],
        correctOption: 1,
        explanation:
          "Stories stay small on purpose: the who/what/why frame opens the conversation, while acceptance criteria and dialogue carry the detail. A story claiming to hold everything becomes the heavyweight specification agile avoids.",
      },
    },
    {
      id: "agile-behaviours-and-techniques/visibility-and-common-behaviours",
      slug: "visibility-and-common-behaviours",
      title: "Visibility and the common agile behaviours",
      summary:
        "Information radiators, self-organisation and trust, and the list of common agile behaviours the method expects you to recognise.",
      durationMinutes: 12,
      objectives: [
        "Describe information radiators and why passive visibility matters",
        "Recognise the common agile behaviours and the traps that fake them",
        "Explain how trust and self-organisation interact with accountability",
      ],
      sections: [
        {
          id: "paf-m3-s4-1",
          paragraphs: [
            "An **information radiator** is a big, always-visible display of live project data — the task board, the burn-down, the cumulative flow diagram — placed where people glance at it without asking. The opposite is an information refrigerator: accurate, current, and locked behind a login nobody opens.",
            "Radiators work because they make status **passive**: nobody has to remember to report, so nobody has to remember to ask. Problems surface as shapes on a wall, early enough to be cheap.",
          ],
          callout: {
            tone: "note",
            title: "Keep things visible",
            body: "Visibility is listed among the common agile behaviours for a reason: hidden work cannot be inspected, and uninspected work cannot be adapted. The board is the team's honesty instrument.",
          },
        },
        {
          id: "paf-m3-s4-2",
          heading: "The common agile behaviours",
          paragraphs: [
            "PRINCE2 Agile names a set of behaviours that recur across agile methods. Learn them as habits, not vocabulary:",
          ],
          bullets: [
            "**Collaborate** — work with people, not at them; users included",
            "**Self-organise** — the people doing the work decide how",
            "**Prioritise** — always know what matters most right now",
            "**Timebox** — fix the period, flex the scope",
            "**Iterate and increment** — learn in slices",
            "**Keep things visible** — radiators over refrigerators",
            "**Accept you won't get it right first time** — design for correction",
            "**Inspect and adapt** — close every loop you open",
            "**Embrace change** — through the ranked backlog",
            "**Trust and be trustworthy** — the substrate everything else stands on",
            "**Think long term** — today's shortcut is next sprint's tax",
            "**Share the pain** — bottlenecks are the team's problem, not the bottleneck's",
          ],
        },
        {
          id: "paf-m3-s4-3",
          heading: "Trust, self-organisation, accountability",
          paragraphs: [
            "Self-organisation is often misread as self-governance. The team owns the **how** inside boundaries the project sets: the goal, the tolerances, the definition of done. Accountability does not dissolve — it moves closer to the work.",
            "Trust is the load-bearing behaviour. A team that hides bad news to look green destroys every radiator, forecast and review it touches; a board that punishes honest red news teaches that hiding. Both failures are behavioural, and both are examinable.",
          ],
        },
      ],
      keyPoints: [
        "Information radiators make status passive and problems early; refrigerators hide both.",
        "The common agile behaviours are habits: collaborate, self-organise, prioritise, timebox, iterate, keep visible, inspect and adapt, trust.",
        "Self-organisation owns the how inside set boundaries — accountability moves closer, not away.",
        "Trust failures show up as green reports on red projects; the fix is behavioural.",
      ],
      knowledgeCheck: {
        id: "paf-m3-s4-kc",
        question: "Which of these best describes an information radiator?",
        options: [
          "A password-protected dashboard updated monthly",
          "A large, always-visible display of live project data that people absorb without asking",
          "A weekly emailed status report to stakeholders",
          "A retrospective action log kept by the scrum master",
        ],
        correctOption: 1,
        explanation:
          "Radiators are big, live and glanceable — task boards and burn charts on the wall or shared screen. Reports behind logins or in inboxes are information refrigerators: correct but unconsulted.",
      },
    },
  ],
};
