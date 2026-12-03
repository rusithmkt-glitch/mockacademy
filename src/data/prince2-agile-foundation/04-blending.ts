import type { CourseModule } from "../types";

export const blendingModule: CourseModule = {
  id: "paf-m4",
  slug: "blending-prince2-with-agile",
  order: 4,
  title: "Blending PRINCE2 with agile",
  shortTitle: "The blend",
  tagline: "The Agilometer, agile maturity, and tailoring that keeps every element's purpose.",
  description:
    "How a blended project actually runs: what stays PRINCE2, what goes agile, the six Agilometer sliders as a honesty check on context, and agile maturity as the question of whether this team, in this organisation, can live the behaviours.",
  scene: "starting",
  sessions: [
    {
      id: "blending-prince2-with-agile/the-blend-in-practice",
      slug: "the-blend-in-practice",
      title: "The blend in practice",
      summary:
        "Where PRINCE2 stays, where agile takes over, and how stage boundaries coexist with sprint reviews.",
      durationMinutes: 12,
      objectives: [
        "Map governance activities to PRINCE2 and delivery activities to agile on a blended project",
        "Explain how stage boundaries and release or sprint cadences coexist",
        "Describe tailoring that preserves each element's purpose",
      ],
      sections: [
        {
          id: "paf-m4-s1-1",
          paragraphs: [
            "On a blended project the two methods occupy different altitudes. **PRINCE2 flies high**: the business case, the project board, stage boundaries, exception management, closing and benefits handover. **Agile flies low**: sprints or flow, backlog refinement, daily coordination, increments and reviews.",
            "The join is the stage. A stage may contain several releases or sprints; at the stage boundary the board still asks the PRINCE2 questions — is the business case still sound, what did we learn, authorise the next stage — answered with agile evidence: working increments, burn data, a ranked backlog.",
          ],
          callout: {
            tone: "tip",
            title: "One sentence for the paper",
            body: "Governance asks 'still worth doing, still in control?'; delivery asks 'what is the most valuable thing we can finish next?'. The blend keeps both questions live at their own altitude.",
          },
        },
        {
          id: "paf-m4-s1-2",
          heading: "Tailoring without hollowing",
          paragraphs: [
            "Tailoring means adapting the method to the context while keeping every element's **purpose**. Renaming the project board to 'steering group' is tailoring; deleting the board is not. Replacing highlight reports with a live radiator is tailoring; removing progress visibility is not.",
            "The same test applies to the agile side: dropping the retrospective to save time removes the process-improvement loop, so the project is no longer agile in any sense that matters — it is just rushed.",
          ],
          bullets: [
            "Keep the purpose, adapt the form: boards, tolerances, reviews, retrospectives",
            "Reports can become radiators if the information still reaches the decision-maker",
            "Ceremony removed for speed must be weighed against the loop it closed",
          ],
        },
        {
          id: "paf-m4-s1-3",
          heading: "Roles in the blend",
          paragraphs: [
            "Common blends map cleanly: the PRINCE2 **project manager** coordinates the wrapper and the interface to the board; the **product owner** owns value and backlog order within delegated authority; the **scrum master** guards the team's process. One person may hold a PRINCE2 role and an agile role only where the accountabilities do not conflict — the project manager should not also be the product owner deciding their own tolerances.",
          ],
        },
      ],
      keyPoints: [
        "PRINCE2 governs high (board, business case, stages); agile delivers low (sprints, backlog, increments).",
        "The stage boundary is the join: PRINCE2 questions answered with agile evidence.",
        "Tailoring keeps every element's purpose; deletion is not tailoring.",
        "Role blending is fine until accountabilities conflict — never PM and product owner over the same tolerances.",
      ],
      knowledgeCheck: {
        id: "paf-m4-s1-kc",
        question: "Which change is genuine tailoring rather than hollowing the method?",
        options: [
          "Replacing highlight reports with a live information radiator the board actually reviews",
          "Removing the project board to speed up decisions",
          "Cancelling retrospectives for the remaining sprints",
          "Skipping stage boundaries because sprints already review progress",
        ],
        correctOption: 0,
        explanation:
          "Tailoring preserves purpose while adapting form: progress information still reaches the decision-maker, now passively and live. Removing boards, retrospectives or stage boundaries deletes the loops and controls those elements exist to provide.",
      },
    },
    {
      id: "blending-prince2-with-agile/the-agilometer",
      slug: "the-agilometer",
      title: "The Agilometer",
      summary:
        "Six sliders that rate how agile-friendly a project's context is — and what to do with a low score.",
      durationMinutes: 12,
      objectives: [
        "Name the six Agilometer sliders and what each assesses",
        "Interpret a low score on a given slider in practical terms",
        "Explain when and how often the Agilometer should be used",
      ],
      sections: [
        {
          id: "paf-m4-s2-1",
          paragraphs: [
            "The **Agilometer** is PRINCE2 Agile's context gauge: six sliders, each rated roughly one to five, answering 'how friendly is this environment to working agile?'. It is not a pass-fail test; it is a conversation starter with a number attached.",
          ],
          bullets: [
            "**Flexibility on what is delivered** — can scope genuinely flex, or is every detail contractual?",
            "**Level of collaboration** — are users and suppliers partners in the room, or adversaries across a contract?",
            "**Ease of communication** — do teams sit close, share tools, talk freely across organisations?",
            "**Ability to explore** — is there room to prototype, experiment and discard, or must the first answer be final?",
            "**Advantageous organisational culture / acceptance of agile** — does the organisation trust teams and accept iterative delivery?",
            "**Suitability of the technology** — can the tooling support incremental delivery, integration and testing?",
          ],
        },
        {
          id: "paf-m4-s2-2",
          heading: "Reading a low score",
          paragraphs: [
            "A low slider is a **risk with a name**. 'Flexibility on what is delivered' scoring two on a fixed-specification contract tells you where change requests will hurt; 'ease of communication' scoring two across three time zones tells you which ceremonies need extra structure.",
            "The response is never 'therefore not agile'. It is: mitigate (change the contract shape, co-locate key people, add integration tooling), or tailor (longer feedback loops where collaboration is thin), or accept and monitor — recorded, like any risk, with an owner.",
          ],
          callout: {
            tone: "exam",
            title: "When to use it",
            body: "The Agilometer is used at start-up and revisited — at stage boundaries or when context shifts. A one-off reading at initiation that is never revisited misses the point: context moves.",
          },
        },
        {
          id: "paf-m4-s2-3",
          heading: "Fern & Flour, scored",
          paragraphs: [
            "Score the Digital Shopfront honestly and the shape appears: collaboration high (Fern sits with the team weekly), flexibility medium-high (the board accepts MoSCoW within stage tolerances), communication medium (Mistry Build joins remotely), technology medium (the legacy ordering database resists incremental migration). Two middling sliders, two named risks, one tailored plan — that is the instrument doing its job.",
          ],
        },
      ],
      keyPoints: [
        "Six sliders: flexibility of delivery, collaboration, communication, ability to explore, culture/acceptance, technology suitability.",
        "A low score is a named risk with an owner — mitigate, tailor, or accept and monitor.",
        "Use it at start-up and revisit at boundaries; context moves.",
        "The output is a conversation and a tailored approach, not a verdict.",
      ],
      knowledgeCheck: {
        id: "paf-m4-s2-kc",
        question: "On the Agilometer, a project scores two out of six for 'flexibility on what is delivered'. What is the most agile-consistent reading?",
        options: [
          "The project must not use any agile practices",
          "Scope change is a named risk area: mitigate, tailor or accept it explicitly",
          "The team should ignore the contract and flex scope anyway",
          "The score means the technology is unsuitable",
        ],
        correctOption: 1,
        explanation:
          "Low sliders identify where agile will struggle so the project can respond deliberately — contract shape, change control, tolerances. Ignoring the constraint or abandoning agile altogether both waste the instrument.",
      },
    },
    {
      id: "blending-prince2-with-agile/agile-maturity",
      slug: "agile-maturity",
      title: "Agile maturity and transition",
      summary:
        "Maturity as lived behaviour rather than ceremony count, and how organisations move towards agile without faking it.",
      durationMinutes: 11,
      objectives: [
        "Describe agile maturity in terms of behaviours rather than rituals",
        "Recognise the signs of fake agile in an organisation",
        "Outline a sensible transition path for a team new to agile",
      ],
      sections: [
        {
          id: "paf-m4-s3-1",
          paragraphs: [
            "**Agile maturity** asks how deeply the behaviours from module three are actually lived. A team can run every Scrum event and still be immature — stand-ups as status theatre, retrospectives without actions, velocity as a target. Maturity shows up in what happens under pressure: does scope flex or does the weekend?",
            "Maturity also has an organisational face. Teams cannot self-organise inside a culture that punishes honest red news, and backlog prioritisation cannot survive a hierarchy that overrides the product owner monthly. The Agilometer's culture slider is measuring exactly this.",
          ],
          callout: {
            tone: "note",
            title: "Fake agile, spotted fast",
            body: "Ceremonies without loops: reviews with no backlog change, retrospectives with no actions, boards nobody reads, 'sprints' that extend whenever scope demands. The rituals remain; the inspect-and-adapt engine is gone.",
          },
        },
        {
          id: "paf-m4-s3-2",
          heading: "A transition that sticks",
          paragraphs: [
            "Transitions that work start small and prove themselves: one team, one real project, visible results, then spread. They invest in coaching rather than mandate, and they change the surrounding systems — reporting, budgeting, contracting — because agile teams inside plan-driven finance get crushed between the two.",
            "Transitions that fail announce themselves: big-bang rollouts, role titles without authority, metrics repurposed as targets. Each produces compliance rather than behaviour, and compliance decays the moment pressure arrives.",
          ],
          bullets: [
            "Start with one willing team and a real, bounded project",
            "Coach the behaviours; mandate only the boundaries",
            "Align reporting and funding with iterative delivery, or the old system wins",
            "Measure outcomes — lead time, value delivered — not ceremony attendance",
          ],
        },
        {
          id: "paf-m4-s3-3",
          heading: "What the Foundation paper wants",
          paragraphs: [
            "Expect scenario options that describe mature and immature responses to the same event. The mature one keeps loops closed and honesty intact: bad news radiated early, scope flexed by priority, retrospectives producing changed behaviour. The immature one protects appearances: green reports, extended timeboxes, silent scope creep. Choose the loop, not the appearance.",
          ],
        },
      ],
      keyPoints: [
        "Maturity is lived behaviour under pressure, not ceremony count.",
        "Fake agile keeps rituals and deletes loops: reviews, retrospectives, radiators without effect.",
        "Successful transitions start small, coach behaviours and fix surrounding systems.",
        "In scenarios, choose the option that keeps feedback loops and honesty intact.",
      ],
      knowledgeCheck: {
        id: "paf-m4-s3-kc",
        question: "Which observation most strongly indicates low agile maturity?",
        options: [
          "Retrospectives regularly produce one or two changes the team then adopts",
          "Sprint reviews sometimes lead to backlog reordering",
          "Stand-ups run daily but impediments raised are never tracked or removed",
          "The team uses story points and revises estimates as it learns",
        ],
        correctOption: 2,
        explanation:
          "Maturity shows in closed loops. Impediments raised and silently dropped mean inspection without adaptation — the ritual survives while the engine is dead. The other options all show loops closing.",
      },
    },
  ],
};
