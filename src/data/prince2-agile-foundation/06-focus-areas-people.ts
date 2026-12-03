import type { CourseModule } from "../types";

export const focusAreasPeopleModule: CourseModule = {
  id: "paf-m6",
  slug: "focus-areas-teams-and-leadership",
  order: 6,
  title: "Focus areas: teams, leadership and the paper",
  shortTitle: "Teams and the paper",
  tagline: "Self-organisation, servant leadership, culture — and how to sit the Foundation paper itself.",
  description:
    "The people-side focus areas close the syllabus: what self-organisation actually delegates and what it never does, servant leadership as the scrum master's stance, and the culture of trust that lets honest news travel. The final session turns all of it into exam strategy for the 40-question, 60-minute paper.",
  scene: "people",
  sessions: [
    {
      id: "focus-areas-teams-and-leadership/self-organising-teams",
      slug: "self-organising-teams",
      title: "Self-organising teams",
      summary:
        "What self-organisation delegates (the how), what it never does (the why and the boundaries), and why boards should want it.",
      durationMinutes: 11,
      objectives: [
        "State precisely what a self-organising team owns and what it does not",
        "Explain the boundaries within which self-organisation operates",
        "Argue why self-organisation improves rather than weakens accountability",
      ],
      sections: [
        {
          id: "paf-m6-s1-1",
          paragraphs: [
            "Self-organisation means the people doing the work decide **how** to do it: task order, technique, internal coordination, who pairs with whom. It does not mean choosing **what** to build (the product owner ranks that), **why** it matters (the business case says), or **within which boundaries** (tolerances, definition of done, standards — the project sets those).",
            "Get the boundary sentence right and most exam traps dissolve: self-organisation is authority over method inside delegated limits, not autonomy over purpose.",
          ],
          callout: {
            tone: "exam",
            title: "The trap wording",
            body: "Options saying the team 'decides its own scope', 'sets its own quality standards' or 'needs no management at all' misstate self-organisation. Scope, standards and boundaries come from outside the team; method comes from within.",
          },
        },
        {
          id: "paf-m6-s1-2",
          heading: "Why boards should want it",
          paragraphs: [
            "The argument for self-organisation is informational, not ideological. The people closest to the work hold the freshest knowledge about it; routing every method decision through a manager adds delay and distortion. Delegating the how puts decisions where the information is.",
            "Accountability sharpens rather than blurs: a team that chose its approach owns its outcome, and retrospectives give it a formal loop for correcting itself. Compare the alternative — prescribed methods defended by the prescriber, with failure attributed to the executors.",
          ],
          bullets: [
            "Decisions move to where the information lives",
            "Ownership of method creates ownership of outcome",
            "The retrospective is the team's accountability loop to itself",
          ],
        },
        {
          id: "paf-m6-s1-3",
          heading: "When self-organisation struggles",
          paragraphs: [
            "Self-organisation is earned and supported, not decreed. New teams need clearer boundaries and more coaching; distributed or multi-supplier teams need explicit coordination agreements; organisations that override team decisions weekly will get compliance theatre instead. The Agilometer's culture slider predicts all of this before it hurts.",
          ],
        },
      ],
      keyPoints: [
        "Self-organisation owns the how inside set boundaries; never the what, why or standards.",
        "It puts method decisions where the freshest information lives.",
        "Choosing the approach creates ownership of the outcome — accountability sharpens.",
        "It needs support: coaching, stable boundaries, and a culture that stops overriding.",
      ],
      knowledgeCheck: {
        id: "paf-m6-s1-kc",
        question: "Which decision belongs to a self-organising delivery team?",
        options: [
          "Which backlog items enter the next release",
          "The order and technique of tasks inside the agreed sprint scope",
          "The project's cost tolerances for the stage",
          "The definition of done applied across the project",
        ],
        correctOption: 1,
        explanation:
          "Release content follows backlog priority (product owner), tolerances come from the board, and the definition of done is a shared project standard. Inside the agreed slice, method and task order are the team's to own.",
      },
    },
    {
      id: "focus-areas-teams-and-leadership/servant-leadership",
      slug: "servant-leadership",
      title: "Servant leadership",
      summary:
        "The scrum master's stance: serving the team, the product owner and the organisation — without line authority.",
      durationMinutes: 11,
      objectives: [
        "Describe servant leadership and how it differs from line management",
        "List the scrum master's services to team, product owner and organisation",
        "Recognise servant-leadership behaviour in scenario options",
      ],
      sections: [
        {
          id: "paf-m6-s2-1",
          paragraphs: [
            "A **servant leader** leads by serving: removing impediments, shielding the team from interruption, coaching the process, and making the environment one where good work is possible. Authority comes from trust and competence, not from a line-management chart.",
            "The scrum master is the method's standing example. To the **team**: coaching self-organisation, clearing blockers, keeping events purposeful. To the **product owner**: helping shape a backlog that communicates and ranks well. To the **organisation**: explaining agile, easing adoption, working the interfaces a team cannot.",
          ],
          callout: {
            tone: "tip",
            title: "Servant leader versus manager, in scenarios",
            body: "The servant-leader option removes the obstacle and asks what the team needs; the manager option assigns tasks and requests status. Same situation, opposite centre of gravity.",
          },
        },
        {
          id: "paf-m6-s2-2",
          heading: "Impediments are the job",
          paragraphs: [
            "An impediment is anything outside the team's control that blocks progress: a waiting decision, a missing environment, a dependency on another supplier. The scrum master's value shows in how fast impediments move — raised at a stand-up, owned by a name, visible on the board until gone.",
            "This is also the blend's pressure valve: impediments that touch tolerances or board authority travel up through the project manager as exceptions, keeping both loops honest.",
          ],
          bullets: [
            "Impediments get a name, an owner and a visible place on the board",
            "Team-level blockers resolve inside the team; boundary-level ones escalate properly",
            "Shielding the team from interruption is protective, not secretive",
          ],
        },
        {
          id: "paf-m6-s2-3",
          heading: "Leadership without authority",
          paragraphs: [
            "Servant leadership works only where the organisation respects it: a scrum master whose impediment list is ignored by management learns to stop keeping one. Culture again — the focus areas interlock, and trust is the mortar between them.",
          ],
        },
      ],
      keyPoints: [
        "Servant leadership: authority from trust and service, not line management.",
        "The scrum master serves team, product owner and organisation differently.",
        "Impediments get names, owners and visibility until removed.",
        "Boundary-level impediments escalate as exceptions through the project manager.",
      ],
      knowledgeCheck: {
        id: "paf-m6-s2-kc",
        question: "A dependency on another supplier is blocking the team for three days. Which response is most servant-leader?",
        options: [
          "Assign the blocked developers to other work and say nothing",
          "Make the impediment visible with an owner and work the interface, escalating through the project manager if it touches tolerances",
          "Instruct the supplier's team directly how to prioritise their backlog",
          "Wait for the next stage boundary to raise it formally",
        ],
        correctOption: 1,
        explanation:
          "Servant leadership surfaces and works impediments: visible, owned, escalated through the proper channel when it exceeds the team's authority. Silence, command over another team, and three-month delays all break the loop.",
      },
    },
    {
      id: "focus-areas-teams-and-leadership/culture-and-trust",
      slug: "culture-and-trust",
      title: "Culture and trust",
      summary:
        "The substrate focus area: why honest news, safe-to-fail experiments and no-blame reviews decide whether any of this works.",
      durationMinutes: 10,
      objectives: [
        "Explain why trust is prerequisite rather than outcome for agile behaviours",
        "Describe no-blame responses to failure and what they protect",
        "Identify cultural signals that predict agile success or failure",
      ],
      sections: [
        {
          id: "paf-m6-s3-1",
          paragraphs: [
            "Every technique in this course assumes something about human behaviour: that bad news travels fast, that estimates are honest, that retrospectives surface real causes. **Trust** is the substrate those assumptions stand on. Remove it and the ceremonies continue while the information dies.",
            "The failure mode has a familiar shape: a culture that punishes red reports gets green reports on red projects. The burn-down stays pretty, the review stays cheerful, and the truth arrives at the stage boundary wearing a crisis costume.",
          ],
          callout: {
            tone: "note",
            title: "Culture eats method",
            body: "Two teams, identical Scrum, opposite cultures: one radiates problems daily and adapts; one hides them and surprises. The difference in outcomes is cultural long before it is technical.",
          },
        },
        {
          id: "paf-m6-s3-2",
          heading: "No-blame, not no-standards",
          paragraphs: [
            "A no-blame response to failure asks **what in the system allowed this**, not who to punish. It protects the reporting of near-misses and small failures — the cheapest learning available. It is not an absence of standards: the definition of done stays firm, and repeated carelessness is still a conversation; the difference is that the conversation targets causes.",
            "Safe-to-fail experiments depend on this directly. If probes that disprove an idea are recorded as personal failures, nobody probes, and the project returns to betting everything early — the original disease agile treats.",
          ],
          bullets: [
            "Blameless questions: what did the system hide, reward or delay?",
            "Standards stay fixed while causes get examined",
            "Punished probes stop happening; unpunished probes keep paying",
          ],
        },
        {
          id: "paf-m6-s3-3",
          heading: "Signals to read in scenarios",
          paragraphs: [
            "Exam scenarios drop cultural signals casually: 'the project manager asks for good news before the board meeting', 'the team stopped raising risks after the last review', 'estimates are set by the sales team'. Each is a trust failure wearing ordinary clothing, and options that restore honesty — radiate early, welcome the red flag, let the team own its numbers — are the agile-consistent answers.",
          ],
        },
      ],
      keyPoints: [
        "Trust is the substrate: without it, ceremonies continue and information dies.",
        "Punished bad news becomes hidden bad news, arriving later as crisis.",
        "No-blame examines systems while standards stay fixed.",
        "Safe-to-fail probing only survives where disproven ideas are not personal failures.",
      ],
      knowledgeCheck: {
        id: "paf-m6-s3-kc",
        question: "After a release defect reaches users, which response best protects future learning?",
        options: [
          "Name the responsible developer in the retrospective record",
          "Examine what allowed the defect to pass — review, criteria, pressure — and adjust the system",
          "Skip the retrospective to protect morale",
          "Require individual sign-off on every future task",
        ],
        correctOption: 1,
        explanation:
          "No-blame analysis targets the system that let the defect through, keeping near-miss reporting alive. Individual naming teaches hiding; skipping the loop or adding blanket approvals removes learning without addressing causes.",
      },
    },
    {
      id: "focus-areas-teams-and-leadership/sitting-the-foundation-paper",
      slug: "sitting-the-foundation-paper",
      title: "Sitting the Agile Foundation paper",
      summary:
        "40 questions, 60 minutes, 60% to pass: pacing, question styles and a two-pass plan built from this course.",
      durationMinutes: 12,
      objectives: [
        "Recall the paper's format, timing and pass mark",
        "Apply a two-pass pacing strategy to a 40-question hour",
        "Recognise the recurring trap styles and their counters",
      ],
      sections: [
        {
          id: "paf-m6-s4-1",
          paragraphs: [
            "The PRINCE2 Agile Foundation paper is **40 multiple-choice questions in 60 minutes, closed book, passing at 60%** — 24 correct. That is a minute and a half per question, which is roomier than it sounds once the scenario items start eating time: what the paper actually rewards is recognition of behaviours and trade-offs you have just spent five modules internalising.",
          ],
          callout: {
            tone: "exam",
            title: "The numbers to internalise",
            body: "40 questions · 60 minutes · closed book · pass at 60% (24 of 40). Budget ninety seconds each, bank the surplus on recognition questions, spend it on scenarios.",
          },
        },
        {
          id: "paf-m6-s4-2",
          heading: "A two-pass plan",
          paragraphs: [
            "**Pass one** — answer everything you recognise instantly: values, roles, timebox rules, MoSCoW categories, Kanban metrics. Mark and move; do not polish. **Pass two** — spend the banked time on scenario items, where the work is eliminating one trap option among three plausible ones.",
            "Reserve two minutes at the end for the marked uncertainties only. Re-reading confident answers wastes the reserve; revisiting genuine coin-flips sometimes pays.",
          ],
          bullets: [
            "Pass one: recognition questions, fast and unpolished",
            "Pass two: scenarios, eliminating traps rather than hunting truth",
            "Reserve: marked uncertainties only, last two minutes",
          ],
        },
        {
          id: "paf-m6-s4-3",
          heading: "The recurring traps",
          paragraphs: [
            "Four trap styles cover most wrong options on this paper. **Absolutes**: 'agile rejects documentation/plans/contracts' — the manifesto ranks, never rejects. **Ceremony as goal**: options treating stand-ups or points as the purpose rather than the means. **Authority confusion**: teams deciding scope, scrum masters assigning tasks, product owners setting tolerances. **Appearance over loop**: extending timeboxes, green-washing reports, skipping retrospectives under pressure. Spot the family and the elimination is half done.",
            "Sit our free Agile Foundation mock under exam conditions at least twice: once to find your weak syllabus areas, once to prove the pacing holds. The review screen's topic breakdown maps straight back to the modules in this course.",
          ],
        },
      ],
      keyPoints: [
        "40 questions, 60 minutes, closed book, pass at 60% — 24 correct.",
        "Two passes: recognition first, scenarios with banked time second.",
        "Trap families: absolutes, ceremony-as-goal, authority confusion, appearance over loop.",
        "Sit the free mock twice: once to diagnose, once to prove pacing.",
      ],
      knowledgeCheck: {
        id: "paf-m6-s4-kc",
        question: "With ten minutes left and eight marked uncertainties, what is the best use of the time?",
        options: [
          "Re-read every confident answer for wording slips",
          "Revisit only the marked uncertainties, eliminating trap options",
          "Change all first-instinct answers to their opposites",
          "Leave early; the answers will not improve",
        ],
        correctOption: 1,
        explanation:
          "The reserve exists for genuine coin-flips, where eliminating one trap family shifts odds meaningfully. Re-reading confident answers rarely pays and can talk you out of correct first instincts.",
      },
    },
  ],
};
