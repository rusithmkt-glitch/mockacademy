import type { CourseModule } from "../types";

export const agileRootsModule: CourseModule = {
  id: "paf-m1",
  slug: "agile-roots",
  order: 1,
  title: "Agile roots and the manifesto",
  shortTitle: "Agile roots",
  tagline: "Why agile exists, what the four values really trade away, and where agile fits.",
  description:
    "Before any framework or ceremony: the problem agile was invented to solve, the four values as genuine trade-offs, the Cynefin lens for knowing when agile helps, and why PRINCE2 and agile were designed to blend rather than compete.",
  scene: "foundations",
  sessions: [
    {
      id: "agile-roots/why-agile-exists",
      slug: "why-agile-exists",
      title: "Why agile exists",
      summary:
        "The failure mode of plan-driven delivery in uncertain work, and the four manifesto values as the response to it.",
      durationMinutes: 11,
      objectives: [
        "Describe the failure mode of fully plan-driven delivery in uncertain work",
        "Recall the four agile manifesto values and what each one prefers",
        "Explain in one sentence what problem agile exists to solve",
      ],
      sections: [
        {
          id: "paf-m1-s1-1",
          paragraphs: [
            "Picture a project planned end to end before anyone builds anything: requirements signed, schedule drawn, budget fixed. Eighteen months later the thing ships — and the market has moved, the users wanted something else, and half the signed requirements were guesses dressed as decisions.",
            "That is not a discipline failure. It is a **knowledge failure**: at the start of uncertain work, nobody can know what they will learn halfway through. Plan-driven delivery bets everything on being right early. Agile delivery spreads that bet: build a little, learn, adjust, build the next little.",
            "In 2001 seventeen software practitioners wrote down what they had independently converged on — four values and twelve principles now known as the agile manifesto. The Foundation paper expects you to know the values cold and to understand *why* each one exists.",
          ],
          scenario: {
            question: "Fern & Flour want an online ordering portal. What would a fully plan-driven approach assume?",
            steps: [
              {
                title: "That requirements can be frozen",
                body: "Every ordering flow, price rule and report specified up front — before a single wholesaler has clicked anything.",
              },
              {
                title: "That learning adds nothing",
                body: "The first draft of the specification is treated as the best draft, because changing it would break the plan.",
              },
              {
                title: "That value arrives once, at the end",
                body: "Nothing is usable until everything is done — so all the risk sits at the finish line.",
              },
              {
                title: "The agile counter-bet",
                body: "Release a narrow ordering flow early, watch real wholesalers use it, and let what you learn rewrite the backlog. Same budget, far less guesswork.",
              },
            ],
          },
        },
        {
          id: "paf-m1-s1-2",
          heading: "The four values",
          paragraphs: [
            "The manifesto is four paired statements, and the pairing is the point: the things on the right have value, but the things on the left are valued **more**.",
          ],
          bullets: [
            "**Individuals and interactions** over processes and tools — a good conversation beats a well-configured workflow when the two disagree",
            "**Working software** over comprehensive documentation — the increment is the honest status report; documents are supporting cast",
            "**Customer collaboration** over contract negotiation — the user in the room catches the misunderstanding in minute two, not month six",
            "**Responding to change** over following a plan — the plan is a hypothesis; learning is allowed to overrule it",
          ],
          callout: {
            tone: "exam",
            title: "How the paper asks this",
            body: "Foundation items love the trap 'agile rejects documentation and plans'. It does not. Every value keeps the right-hand item — it simply ranks the left-hand one higher. Watch for 'instead of' in an option; the manifesto says 'over', not 'instead of'.",
          },
        },
        {
          id: "paf-m1-s1-3",
          heading: "What agile is actually for",
          paragraphs: [
            "Strip the ceremonies away and agile has one job: **shorten the loop between deciding and learning**. Timeboxes force decisions to surface. Increments force assumptions to meet users. Prioritisation forces the expensive guesses to be tested first.",
            "Everything else — stand-ups, backlogs, burn charts — is scaffolding around that loop. When an exam option describes a ceremony as the goal rather than the means, it is wrong.",
          ],
        },
      ],
      keyPoints: [
        "Plan-driven delivery bets on being right early; agile spreads the bet across short learning loops.",
        "The four values rank the left-hand item above the right-hand one — they do not delete it.",
        "Agile's single job is shortening the loop between deciding and learning.",
        "Ceremonies are means; the learning loop is the goal.",
      ],
      knowledgeCheck: {
        id: "paf-m1-s1-kc",
        question: "Which statement best captures what the agile manifesto values say?",
        options: [
          "Processes, documentation, contracts and plans have no value on agile projects",
          "The left-hand items are valued more than the right-hand items, which still have value",
          "The right-hand items are only for regulated or safety-critical work",
          "The values apply to software teams and nothing else",
        ],
        correctOption: 1,
        explanation:
          "Each value is a ranking, not a rejection: 'over' means the left-hand item wins when the two conflict, not that the right-hand item disappears. Options that say agile rejects documentation or plans misread the manifesto.",
      },
      assessment: [
        {
          id: "paf-m1-s1-a1",
          type: "single",
          prompt:
            "A stakeholder says: 'We are agile now, so we have stopped writing anything down.' Which response is most in the spirit of the manifesto?",
          options: [
            { id: "a", label: "Correct — comprehensive documentation is explicitly rejected by the values" },
            { id: "b", label: "Working software is valued over comprehensive documentation, but useful documentation still belongs on the project" },
            { id: "c", label: "Documentation should be replaced by longer stand-up meetings" },
            { id: "d", label: "Only the customer may decide what gets written down" },
          ],
          correctOptionIds: ["b"],
          explanation:
            "The value ranks working software above comprehensive documentation; it does not abolish documentation. Agile projects keep the documents that help delivery and drop the ones that only satisfy habit.",
          topic: "Agile concepts",
        },
        {
          id: "paf-m1-s1-a2",
          type: "single",
          prompt:
            "Why does agile delivery shorten the loop between deciding and learning?",
          options: [
            { id: "a", label: "Because decisions are deferred until the very end of the project" },
            { id: "b", label: "Because timeboxes, increments and prioritisation force assumptions to be tested early and often" },
            { id: "c", label: "Because learning is captured in a comprehensive final report" },
            { id: "d", label: "Because the plan cannot be changed once agreed" },
          ],
          correctOptionIds: ["b"],
          explanation:
            "Timeboxes surface decisions, increments expose assumptions to users, and prioritisation tests the expensive guesses first. Together they compress the decide-learn loop that plan-driven delivery stretches across the whole project.",
          topic: "Agile concepts",
        },
      ],
    },
    {
      id: "agile-roots/the-four-values-as-trade-offs",
      slug: "the-four-values-as-trade-offs",
      title: "The four values as trade-offs",
      summary:
        "What each value costs when you honour it, and the agile triangle: time and cost fixed, scope flexible.",
      durationMinutes: 12,
      objectives: [
        "Name the concrete cost of honouring each manifesto value",
        "Contrast the traditional triangle (scope fixed) with the agile triangle (scope flexible)",
        "Explain how scope flexibility is controlled rather than chaotic",
      ],
      sections: [
        {
          id: "paf-m1-s2-1",
          paragraphs: [
            "A value you never pay for is a slogan. Each manifesto value has a price, and the Foundation paper rewards candidates who know the price.",
            "**Individuals and interactions** costs you the comfort of 'the process says so'. When people decide, people own the decision — including when it goes wrong. **Working software** costs you the illusion of progress from documents: a beautiful specification that builds nothing is now visibly worthless at every review.",
          ],
        },
        {
          id: "paf-m1-s2-2",
          heading: "Collaboration and change have prices too",
          paragraphs: [
            "**Customer collaboration** costs time and ego: real users in real rooms will disagree with your favourite design, loudly, early. **Responding to change** costs the plan you proudly published — and demands something in its place, or flexibility becomes drift.",
            "That something is **prioritisation**. Change is welcomed *into an ordered backlog*, not into a free-for-all. This is the hinge between agile and anarchy, and it is exactly where PRINCE2's control machinery earns its keep.",
          ],
          callout: {
            tone: "tip",
            title: "The sentence to remember",
            body: "Agile welcomes change through a prioritised backlog; it does not welcome change instead of a backlog.",
          },
        },
        {
          id: "paf-m1-s2-3",
          heading: "Two triangles",
          paragraphs: [
            "Traditional delivery fixes **scope** and lets time and cost flex: the feature list is sacred, so dates slip and budgets grow to protect it. Agile inverts the triangle: **time and cost are fixed** — the sprint length, the team size, the release date — and **scope flexes** through prioritisation.",
            "For a project board this is liberating rather than loose. A fixed date with a ranked backlog means the date holds and the least valuable items drop first. The board's tolerance conversation moves from 'will scope fit?' to 'what is the minimum that must fit?'",
          ],
          bullets: [
            "Traditional: scope fixed, time and cost flex — slips hide in the schedule",
            "Agile: time and cost fixed, scope flexes — cuts happen visibly, in priority order",
            "The flexing is governed: MoSCoW ranking and the backlog order decide what drops",
          ],
        },
      ],
      keyPoints: [
        "Every manifesto value has a concrete cost; knowing the costs is what the paper tests.",
        "Change enters through a prioritised backlog — that ordering is the control.",
        "The agile triangle fixes time and cost and lets scope flex in priority order.",
        "Boards gain a held date and a visible, ranked list of what may drop.",
      ],
      knowledgeCheck: {
        id: "paf-m1-s2-kc",
        question: "In the agile triangle, which element is allowed to flex?",
        options: [
          "Time",
          "Cost",
          "Scope, in prioritised order",
          "Quality standards",
        ],
        correctOption: 2,
        explanation:
          "Agile fixes time and cost — sprint lengths, team size, release dates — and flexes scope through the ranked backlog. Quality standards and the definition of done are not scope flex; they stay fixed.",
      },
    },
    {
      id: "agile-roots/cynefin-and-where-agile-fits",
      slug: "cynefin-and-where-agile-fits",
      title: "Cynefin and where agile fits",
      summary:
        "The Cynefin domains, how decisions differ in each, and why complex work is agile's home territory.",
      durationMinutes: 12,
      objectives: [
        "Name the Cynefin domains and the decision style each implies",
        "Classify example work as simple, complicated, complex or chaotic",
        "Explain why complex work rewards probe-sense-respond delivery",
      ],
      sections: [
        {
          id: "paf-m1-s3-1",
          paragraphs: [
            "Cynefin is a sense-making frame: before choosing *how* to deliver, ask what **kind** of problem you have. It sorts work into domains by how cause and effect relate — and therefore by how you should decide.",
          ],
          bullets: [
            "**Clear / simple** — cause and effect obvious to everyone; sense, categorise, respond; apply best practice (rolling out payroll software as the vendor documents it)",
            "**Complicated** — cause and effect knowable but only to experts; sense, analyse, respond; apply good practice (designing the cold-chain logistics for Fern & Flour's chilled range)",
            "**Complex** — cause and effect only visible in retrospect; probe, sense, respond; run safe-to-fail experiments (will wholesalers actually order online at 5am?)",
            "**Chaotic** — no perceivable cause and effect; act, sense, respond; stabilise first (the night the ordering phone line dies in peak week)",
          ],
        },
        {
          id: "paf-m1-s3-2",
          heading: "Why complex work is agile's home",
          paragraphs: [
            "In the complex domain you cannot analyse your way to the right answer, because the answer only becomes obvious **after** you have tried something. The only rational move is to probe: ship a small, cheap experiment, sense what happened, respond by amplifying or damping it.",
            "That is precisely an agile iteration. Timeboxed sprints, small increments and inspect-and-adapt loops are probe-sense-respond made into a delivery rhythm. Using a plan-driven approach in the complex domain is not cautious — it is a category error.",
          ],
          callout: {
            tone: "note",
            title: "Agile is not universal",
            body: "Clear work wants best practice and a checklist, not a sprint review. The mature answer to 'should this be agile?' is 'which parts are complex, and which are merely complicated?' — and tailoring delivery accordingly.",
          },
        },
        {
          id: "paf-m1-s3-3",
          heading: "Most projects are a mix",
          paragraphs: [
            "Real projects straddle domains: the migration itself may be complicated (expert planning helps), while user behaviour around the new portal is complex (only experiments will tell). PRINCE2 Agile expects you to hold both at once — govern the whole, deliver the complex parts iteratively.",
          ],
        },
      ],
      keyPoints: [
        "Cynefin sorts work by how cause and effect relate, which dictates the decision style.",
        "Complex work: cause and effect only clear in retrospect, so probe-sense-respond.",
        "An agile iteration is probe-sense-respond made into a delivery rhythm.",
        "Most projects mix domains; tailor delivery per part rather than per project label.",
      ],
      knowledgeCheck: {
        id: "paf-m1-s3-kc",
        question:
          "A team cannot predict how customers will react to a new self-service feature; reactions will only be knowable after release. Which Cynefin domain is this, and what decision style follows?",
        options: [
          "Clear — sense, categorise, respond",
          "Complicated — sense, analyse, respond",
          "Complex — probe, sense, respond",
          "Chaotic — act, sense, respond",
        ],
        correctOption: 2,
        explanation:
          "When cause and effect are only perceivable in retrospect, the work is complex and the rational style is probe-sense-respond: run small experiments and adapt. Chaotic applies when there is no time to probe at all because stability must be restored first.",
      },
    },
    {
      id: "agile-roots/why-prince2-and-agile-blend",
      slug: "why-prince2-and-agile-blend",
      title: "Why PRINCE2 and agile blend",
      summary:
        "PRINCE2 as the governance wrapper, agile as the delivery engine — and what each side keeps in the blend.",
      durationMinutes: 11,
      objectives: [
        "Describe the division of labour between PRINCE2 governance and agile delivery",
        "Identify which PRINCE2 elements remain untouched in a blended project",
        "Explain why blending protects both control and flexibility",
      ],
      sections: [
        {
          id: "paf-m1-s4-1",
          paragraphs: [
            "PRINCE2 and agile answer different questions. PRINCE2 asks: **is this project worth doing, who decides, and how do we stay in control?** Agile asks: **how do we discover and build the right thing, fast, with the people closest to the work?** Neither question is optional on a real project.",
            "The blend is therefore a division of labour, not a compromise: PRINCE2 remains the governance wrapper — principles, themes, processes, the project board, the business case — while agile becomes the delivery engine inside the stages, turning backlog into working product.",
          ],
        },
        {
          id: "paf-m1-s4-2",
          heading: "What each side keeps",
          paragraphs: [
            "PRINCE2 keeps what boards need: continued business justification, defined roles and authority, management by exception, and a stage structure that gives decision points. Agile keeps what teams need: self-organisation, timeboxed iterations, a ranked backlog and the freedom to flex scope within agreed tolerances.",
            "The tolerance concept is where the two shake hands. The board sets time and cost tolerances for a stage; inside them, the team flexes scope by priority. Control does not disappear — it moves from approving every change to guarding the boundaries.",
          ],
          callout: {
            tone: "exam",
            title: "Foundation favourite",
            body: "If an option says blending means 'dropping PRINCE2 governance' or 'dropping agile flexibility', it is wrong. The blend keeps both: governance at the wrapper level, flexibility at the delivery level.",
          },
        },
        {
          id: "paf-m1-s4-3",
          heading: "Where agile sits in the five elements",
          paragraphs: [
            "Of PRINCE2's five integrated elements — principles, themes, processes, tailoring and the project context — agile lives mostly in **how products are delivered within processes**, and in **how themes like plans, quality and change are tailored**. The principles themselves are untouched; a blended project still starts, continues and closes by them.",
            "Later modules walk each theme and process through its agile tailoring. For now, hold the shape: wrapper governs, engine delivers, tolerances connect them.",
          ],
        },
      ],
      keyPoints: [
        "PRINCE2 answers 'worth doing, who decides, in control?'; agile answers 'right thing, fast, by the closest people'.",
        "The blend: governance wrapper plus agile delivery engine inside stages.",
        "Tolerances are the handshake — boards guard boundaries, teams flex scope inside them.",
        "PRINCE2 principles stay untouched; tailoring happens in themes, processes and delivery.",
      ],
      knowledgeCheck: {
        id: "paf-m1-s4-kc",
        question: "In a PRINCE2 Agile blend, what connects board-level control to team-level flexibility?",
        options: [
          "The daily stand-up",
          "Time and cost tolerances within which scope flexes by priority",
          "The product backlog owner's personal authority",
          "A fixed, signed scope statement",
        ],
        correctOption: 1,
        explanation:
          "The board sets time and cost tolerances for each stage; inside those boundaries the delivery team flexes scope in prioritised order. That is how management by exception survives contact with agile delivery.",
      },
    },
  ],
};
