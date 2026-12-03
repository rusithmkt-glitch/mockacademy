import type { CourseModule } from "../types";

export const themesAgilePartOneModule: CourseModule = {
  id: "pap-m3",
  slug: "themes-in-an-agile-context-part-one",
  order: 3,
  title: "Themes in an agile context I: business case, organisation, quality",
  shortTitle: "Themes I",
  tagline: "Value per release, authority in the blend, and the definition of done as the quality gate.",
  description:
    "The first three themes, tailored: a business case that re-forecasts at every release and holds a stop-option, an organisation where product owner, scrum master and project manager keep distinct authorities, and quality carried by acceptance criteria and a non-negotiable definition of done.",
  scene: "starting",
  sessions: [
    {
      id: "themes-in-an-agile-context-part-one/business-case-in-agile",
      slug: "business-case-in-agile",
      title: "The business case in an agile context",
      summary:
        "Benefits arriving per release, re-forecasting with velocity, and the stop-option that makes the Digital Shopfront a safer bet.",
      durationMinutes: 13,
      objectives: [
        "Explain how frequent releases change business-case arithmetic",
        "Re-forecast benefits and payback using release evidence",
        "Apply the stop-option at a stage boundary",
      ],
      sections: [
        {
          id: "pap-m3-s1-1",
          paragraphs: [
            "The Digital Shopfront's business case promised £180,000 against a sixteen-month payback, built on wholesaler time saved and order errors removed. In plan-driven delivery that case would next be examined at month eighteen, when it can only be confirmed or mourned. In the blend it is examined **at every release**: release one's pilots produce real ordering data in week four, and the benefits forecast gets its first honest correction while fifteen months of runway remain.",
            "This is continued business justification with a pulse. The board's stage-boundary question — still worth doing? — is answered with evidence rather than optimism: pilot order volumes, error rates, support calls avoided.",
          ],
          callout: {
            tone: "tip",
            title: "Release evidence beats percentage complete",
            body: "At a stage boundary, '62% of points completed' tells the board nothing about value. 'Pilots placed 340 orders, error rate down from 7% to 1%' tells them everything.",
          },
        },
        {
          id: "pap-m3-s1-2",
          heading: "Re-forecasting with velocity",
          paragraphs: [
            "Velocity turns the business case from a promise into a running forecast. After four sprints at 30, 34, 36, 33, the remaining backlog of about 130 points forecasts at roughly four more sprints — against a plan of two. That gap is a business-case event, not a team-performance event: either scope shrinks, funding extends, or the stop-option is considered.",
            "Note the discipline: the forecast is a **range** built from empirical velocity, restated at each boundary, and owned by the board once it touches tolerances. A single-number promise after four sprints of variance is not a forecast; it is a wish with a decimal point.",
          ],
          bullets: [
            "Benefits re-forecast per release from real usage, not activity",
            "Completion forecast from empirical velocity, expressed as a range",
            "Board owns the response when the range touches funding or dates",
          ],
        },
        {
          id: "pap-m3-s1-3",
          heading: "The stop-option, priced",
          paragraphs: [
            "Because releases bank value, the board holds a genuine option at each boundary: conclude after release two with reorder flow and compliance live, pilots served, and the bulk migration deferred to a later project. That option has real value — it caps downside at spend-to-date minus benefits-banked — and it exists only because scope was released in complete slices.",
            "Scenarios test whether you can see it: options that treat 'stopping early' as failure miss that a project concluding with value delivered and lessons recorded is a success the method explicitly enables.",
          ],
        },
      ],
      keyPoints: [
        "Frequent releases let the business case be corrected by evidence at every boundary.",
        "Velocity-based completion forecasts are ranges owned by the board at tolerance level.",
        "The stop-option — conclude early with value banked — is a feature, not a failure.",
        "Stage-boundary answers use usage evidence, not percentage complete.",
      ],
      knowledgeCheck: {
        id: "pap-m3-s1-kc",
        question: "At a stage boundary, which evidence best answers 'is the business case still sound?'",
        options: [
          "Percentage of story points completed against plan",
          "Pilot usage and error-rate data from release one against the benefits forecast",
          "The team's confidence rating in the sprint review",
          "Number of backlog items refined",
        ],
        correctOption: 1,
        explanation:
          "Continued business justification asks about value, and only release evidence speaks to it: real orders, real error rates, real support load. Activity metrics describe delivery, not justification.",
      },
    },
    {
      id: "themes-in-an-agile-context-part-one/organisation-in-agile",
      slug: "organisation-in-agile",
      title: "Organisation in an agile context",
      summary:
        "Who decides what in the blend: board, product owner, scrum master, project manager — and where suppliers sit.",
      durationMinutes: 13,
      objectives: [
        "Map decision rights across board, product owner, scrum master and project manager",
        "Place suppliers and external reviewers inside the blended organisation",
        "Route a contested decision to its accountable owner",
      ],
      sections: [
        {
          id: "pap-m3-s2-1",
          paragraphs: [
            "The blend's organisation chart is short because authority is explicit. The **board** (Tom executive, Fern senior user, Ruth senior supplier side of finance) owns justification, tolerances and stage decisions. **Fern as product owner** owns backlog order and release content within delegation. **Ada as scrum master** owns the process's integrity. **Sam as project manager** owns the wrapper: plans, risks, exceptions, supplier contracts, board interface. The **delivery team**, Dev included, owns method inside the sprint.",
            "Every scenario dispute about 'who should decide this?' resolves against that list. Contested backlog order goes to Fern, not Sam; a tolerance forecast breach goes to the board via Sam, not to Ada; task order inside sprint four goes to the team, not to Fern.",
          ],
          callout: {
            tone: "exam",
            title: "Authority traps to expect",
            body: "Board reordering the sprint backlog; product owner setting tolerances; scrum master assigning tasks; project manager accepting a tolerance breach silently. Each option sounds managerial; each crosses a line the blend draws deliberately.",
          },
        },
        {
          id: "pap-m3-s2-2",
          heading: "Suppliers and external gates",
          paragraphs: [
            "Dev's Mistry Build colleagues sit **inside** the delivery team for sprint work — one team, one board, one definition of done — while Sam holds the commercial relationship outside it. That separation is the blend's supplier answer: collaborate at the delivery altitude, contract at the governance altitude, and never let an invoice dispute reorder a sprint.",
            "Priya's payment-compliance review is an **external acceptance condition** on release two: not a team task to squeeze in, but a gate the release plan names, with its own lead time and owner. Gates like Priya's belong in the plan from initiation, because discovering them in sprint three is how releases slip.",
          ],
          bullets: [
            "Suppliers inside the team for delivery; contracts outside it with the project manager",
            "External reviews are named gates with owners and lead times, not surprises",
            "Commercial disputes never enter the sprint backlog as leverage",
          ],
        },
        {
          id: "pap-m3-s2-3",
          heading: "Worked: the contested Must",
          paragraphs: [
            "Ruth insists email receipts are a release-one Must; Fern ranks them Should, citing pilot interviews. The conflict is not resolved by seniority or volume: it is a **backlog-order decision**, therefore Fern's — with Ruth's compliance concern recorded as an acceptance consideration and, if Ruth believes a legal obligation exists, escalated to Tom as a business-case and compliance question rather than fought in refinement.",
            "Notice the routing: authority first (Fern), evidence second (pilot interviews plus Ruth's obligation test), escalation only on the compliance question that exceeds product-owner delegation.",
          ],
        },
      ],
      keyPoints: [
        "Board: justification and tolerances. Product owner: backlog order. Scrum master: process. Project manager: wrapper. Team: method.",
        "Suppliers collaborate inside the team; contracts stay with the project manager outside it.",
        "External reviews are planned gates with owners, discovered at initiation not sprint three.",
        "Contested priorities resolve at the product owner, escalating only on questions beyond delegation.",
      ],
      knowledgeCheck: {
        id: "pap-m3-s2-kc",
        question: "Mid-sprint, an invoice dispute arises with Mistry Build. Where does it belong?",
        options: [
          "In the sprint backlog as top priority until resolved",
          "With Sam at the governance altitude, keeping the delivery team's sprint intact",
          "With Ada, to mediate at the daily scrum",
          "With the board, as an immediate exception",
        ],
        correctOption: 1,
        explanation:
          "Commercial matters sit with the project manager outside the delivery loop; dragging them into the sprint spends the team's focus and mixes altitudes. Only a tolerance-level forecast impact would make it a board exception.",
      },
    },
    {
      id: "themes-in-an-agile-context-part-one/quality-in-agile",
      slug: "quality-in-agile",
      title: "Quality in an agile context",
      summary:
        "Acceptance criteria as the item-level contract, the definition of done as the project-level gate, and technical debt as risk.",
      durationMinutes: 13,
      objectives: [
        "Distinguish acceptance criteria from the definition of done and use both",
        "Explain how quality is built in rather than inspected on",
        "Treat technical debt and skipped testing as risk, with owners",
      ],
      sections: [
        {
          id: "pap-m3-s3-1",
          paragraphs: [
            "Quality in the blend has two written edges. **Acceptance criteria** are the item-level contract: reorder uses the last delivered basket; edits lock at 6am; confirmation shows slot and price. The **definition of done** is the project-level gate every item passes: reviewed, automated tests green, staged, accepted against criteria, support notes updated.",
            "Criteria say whether *this story* is right; the definition of done says whether *anything* may call itself complete. Both are written before building, both are visible, and neither flexes when the sprint gets tight.",
          ],
          callout: {
            tone: "exam",
            title: "The never-available trade",
            body: "Any option that thins testing, skips review or 'accepts with known defects to protect the date' trades quality for schedule. In the blend that trade is not the team's, not the product owner's, and not offered by the method at all.",
          },
        },
        {
          id: "pap-m3-s3-2",
          heading: "Built in, not inspected on",
          paragraphs: [
            "Agile quality is continuous: criteria tested as code lands, integration every sprint, reviews folded into the flow rather than massed at the end. The Digital Shopfront's definition of done includes automated tests precisely so that quality evidence arrives with each increment instead of in a pre-release panic.",
            "Massed end-of-project testing is where plan-driven quality fails: defects discovered at integration arrive when reaction costs most. Spreading the same checks across six sprints is not less rigour — it is the same rigour at a tenth of the reaction cost.",
          ],
          bullets: [
            "Criteria tested per item; definition of done applied per increment",
            "Integration and review inside the sprint, not before release",
            "Quality evidence travels with the increment into every review",
          ],
        },
        {
          id: "pap-m3-s3-3",
          heading: "Technical debt is risk, wearing overalls",
          paragraphs: [
            "Skipped tests, deferred refactoring and 'temporary' migration shims are **risk entries with owners**, not private team debts. On the Digital Shopfront the legacy-database shim is exactly this: acceptable for release one if named, owned and scheduled for replacement — unacceptable as an unrecorded habit.",
            "Scenarios reward the move that makes debt visible: risk register entry, cost of carry stated, repayment planned into a sprint. They punish the move that hides it: shipping quietly and hoping the next sprint is calmer.",
          ],
        },
      ],
      keyPoints: [
        "Acceptance criteria: item-level contract. Definition of done: project-level gate. Neither flexes.",
        "Quality is built in per increment; massed late testing prices defects at their worst moment.",
        "Technical debt is risk: named, owned, costed, scheduled — or hidden and compounding.",
        "Trading testing for schedule is never an available option in the blend.",
      ],
      knowledgeCheck: {
        id: "pap-m3-s3-kc",
        question: "The team proposes a temporary migration shim to protect release one, to be replaced in sprint five. What is the quality-consistent handling?",
        options: [
          "Accept it silently; raising it would alarm the board",
          "Record it as a risk with an owner, cost of carry and a replacement sprint",
          "Refuse all temporary approaches on principle",
          "Let the retrospective decide after release one ships",
        ],
        correctOption: 1,
        explanation:
          "Deliberate, visible technical debt with an owner and a repayment plan is managed risk. Hiding it compounds; blanket refusal ignores legitimate trade-offs; deferring the decision to after shipping removes the board's and product owner's chance to weigh it.",
      },
    },
  ],
};
