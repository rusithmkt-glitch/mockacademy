import type { CourseModule } from "../types";

export const behavioursInContextModule: CourseModule = {
  id: "pap-m2",
  slug: "behaviours-in-context",
  order: 2,
  title: "Behaviours in context",
  shortTitle: "Behaviours in context",
  tagline: "The common agile behaviours applied under pressure — where they bend, where they break, and what the method says.",
  description:
    "Collaborate, self-organise, prioritise, timebox, iterate, keep things visible, trust: easy to list, hard to honour in sprint four with a board meeting on Friday. This module works each behaviour through Digital Shopfront pressure and the trade-offs the paper marks.",
  scene: "risk",
  sessions: [
    {
      id: "behaviours-in-context/behaviours-under-pressure",
      slug: "behaviours-under-pressure",
      title: "Behaviours under pressure",
      summary:
        "What each common agile behaviour looks like in sprint four, and the recognisable shapes of its failure.",
      durationMinutes: 13,
      objectives: [
        "Apply each common agile behaviour to a pressured scenario",
        "Recognise the failure shape of each behaviour under stress",
        "Choose the loop-preserving option when two actions look defensible",
      ],
      sections: [
        {
          id: "pap-m2-s1-1",
          paragraphs: [
            "Behaviours are easy in sprint one. The paper tests them in sprint four, with a release date fixed by a pilot commitment and a board meeting on Friday. Work each behaviour to its pressure point:",
          ],
          bullets: [
            "**Timebox** — the sprint goal is half too big at day six: drop the lowest-priority slice, protect the box. Failure shape: 'we extended by two days, it was fine.'",
            "**Prioritise** — Fern receives three 'urgent' pilot requests in one week: they enter the backlog and get ranked, not queued by arrival time. Failure shape: a shadow list beside the backlog.",
            "**Keep things visible** — the burn-down looks bad: it goes on the wall anyway. Failure shape: two boards, one for the team and one for visitors.",
            "**Collaborate** — Mistry Build's invoice dispute tempts Sam to contract language: the problem stays a shared problem at the delivery altitude first. Failure shape: emails copied to lawyers before conversations.",
            "**Inspect and adapt** — the retrospective names a real cause: one change gets adopted and checked next sprint. Failure shape: actions recorded, never reviewed.",
          ],
        },
        {
          id: "pap-m2-s1-2",
          heading: "The pressure tells you the behaviour",
          paragraphs: [
            "Notice the pattern: every failure shape is **comfort chosen over truth**. Extending the box comforts the plan; the shadow list comforts the product owner; the second board comforts the board. The method's answers all accept short-term discomfort to keep information alive.",
            "On the paper, when an option buys comfort with information — hiding, extending, softening — it is wrong even when its motive is kind. Kindness that destroys feedback costs the project more than candour ever did.",
          ],
          callout: {
            tone: "exam",
            title: "Spot the comfort buy",
            body: "Underline what each option spends: truth, time, authority or comfort. The method spends time and comfort freely; it never spends truth or authority.",
          },
        },
        {
          id: "pap-m2-s1-3",
          heading: "Worked: the two boards",
          paragraphs: [
            "Ada discovers the team keeps a real board and a 'tidy' board for stakeholder visits, because the real one 'worries people'. The fix is not a lecture on transparency: it is a conversation about what the worry means — stakeholders reading WIP as failure — and a radiator redesign that shows flow honestly without alarming: columns for state, a WIP limit line, and a legend.",
            "Visibility failures are usually interpretation failures underneath. Fix the interpretation and the single board survives; mandate the single board without fixing it and the two boards return by Friday.",
          ],
        },
      ],
      keyPoints: [
        "Each behaviour has a recognisable failure shape under pressure — learn both together.",
        "Failure shapes are comfort bought with truth: extending, hiding, shadow lists.",
        "The method spends time and comfort freely; never truth or authority.",
        "Visibility failures often hide interpretation failures — fix the reading, not just the board.",
      ],
      knowledgeCheck: {
        id: "pap-m2-s1-kc",
        question: "Sprint four's goal is half too big at day six, with a fixed release date. Which option honours the timebox behaviour?",
        options: [
          "Extend the sprint by two days; the release date still holds",
          "Drop the lowest-priority slice from the sprint and protect the timebox",
          "Keep all scope and shorten the retrospective to recover time",
          "Move the whole sprint goal to the next sprint intact",
        ],
        correctOption: 1,
        explanation:
          "Scope flexes inside a fixed box: dropping the least valuable slice preserves cadence and yields honest velocity data. Extending spends truth; cutting the retrospective kills a loop; deferring everything wastes the completed work.",
      },
    },
    {
      id: "behaviours-in-context/trade-offs-that-mark",
      slug: "trade-offs-that-mark",
      title: "Trade-offs that mark",
      summary:
        "The arithmetic of the agile triangle on real numbers: when Musts do not fit, what drops, who decides, and when it becomes an exception.",
      durationMinutes: 14,
      objectives: [
        "Run the capacity-versus-Must arithmetic on a release plan",
        "Order descoping correctly through MoSCoW bands",
        "Identify when a capacity shortfall becomes a board-level exception",
      ],
      sections: [
        {
          id: "pap-m2-s2-1",
          paragraphs: [
            "Release one is sprints one and two: at a velocity around 33, that is roughly **66 points of capacity**. The backlog's Must band holds **90 points**. The arithmetic is the scenario: the Musts do not fit release one, and somebody must decide what happens next — correctly.",
            "First moves in order: **split** any Must that can deliver value in parts (reorder-from-last-basket can ship before bulk account migration); **challenge** any Must whose 'must' is habit rather than law or value; then **descope** upward from Could through Should for the release — never touching quality or the definition of done.",
          ],
          scenario: {
            question: "90 points of Must against 66 of capacity. Walk the decision in order.",
            steps: [
              {
                title: "Split before cutting",
                body: "Which Musts deliver value in slices? Reorder flow first, bulk migration later — both stay Must, but in different releases.",
              },
              {
                title: "Challenge the band, not the team",
                body: "Is 'email receipts' a Must for release one, or a Should wearing a Must's coat? Fern decides, with Ruth's compliance view.",
              },
              {
                title: "Descope by band",
                body: "Could-haves leave release one first, then Shoulds — visibly, recorded, with the Won't-this-time list updated so nobody grieves in silence.",
              },
              {
                title: "Escalate only if Musts still fail",
                body: "If genuine Musts still exceed capacity after splitting and challenging, the release date or the stage tolerance is at risk — that is the board's conversation, as an exception.",
              },
            ],
          },
        },
        {
          id: "pap-m2-s2-2",
          heading: "When it becomes an exception",
          paragraphs: [
            "The line is tolerance, not emotion. Descoping Coulds and Shoulds inside a stage sits within the product owner's delegated authority — recorded, visible, no crisis. The moment the forecast says a **genuine Must misses its release date** or a stage breaches ±£12,000, the project manager raises an **exception report**: the board owns tolerances, so the board owns the breach.",
            "Options that let a team silently absorb a tolerance breach ('we'll work weekends to keep the Musts') fail twice: they break the tolerance control and they break the honesty behaviour in one move.",
          ],
          callout: {
            tone: "tip",
            title: "The escalation test in one line",
            body: "Inside tolerance and inside the MoSCoW delegation: manage and record. Touching a tolerance, a date the board fixed, or a genuine Must: escalate.",
          },
        },
        {
          id: "pap-m2-s2-3",
          heading: "Quality is not a band",
          paragraphs: [
            "One descoping move is never available: thinning the definition of done. Untested code shipped to meet a date is not a release, it is a liability with a launch email. On the paper, any option trading testing or acceptance for schedule is wrong without further reading.",
          ],
        },
      ],
      keyPoints: [
        "Run the arithmetic first: capacity per release versus the Must band.",
        "Order of moves: split Musts, challenge the band, descope Could then Should.",
        "Genuine Must missing a fixed date or a tolerance breach = exception to the board.",
        "The definition of done is never a descoping option.",
      ],
      knowledgeCheck: {
        id: "pap-m2-s2-kc",
        question: "After splitting and challenging, genuine Musts still exceed release-one capacity, putting the pilot date at risk. What is the correct move?",
        options: [
          "The team absorbs it with overtime to protect the date",
          "Sam raises an exception report; the board owns the tolerance and date decision",
          "Fern silently drops a Must to keep the date",
          "Extend sprints one and two by a week each",
        ],
        correctOption: 1,
        explanation:
          "A genuine Must missing a board-fixed date is a tolerance-level forecast breach: management by exception puts it with the board. Silent descoping of a Must exceeds the product owner's delegation; overtime and extension spend truth and break the timebox.",
      },
    },
    {
      id: "behaviours-in-context/trust-and-honest-reporting",
      slug: "trust-and-honest-reporting",
      title: "Trust and honest reporting",
      summary:
        "Green-on-red, burned honesty and the board's half of the trust contract — worked through the Digital Shopfront's worst week.",
      durationMinutes: 12,
      objectives: [
        "Describe how trust failures distort radiators, forecasts and reviews",
        "Explain the board's obligations in the trust contract",
        "Choose the honest-reporting option under political pressure",
      ],
      sections: [
        {
          id: "pap-m2-s3-1",
          paragraphs: [
            "Sprint three closed at 36 points — the team's best. Sprint four is at day six with a climbing burn-down and a legacy-database migration spike that has already consumed nine points and produced only knowledge: the migration must be re-sequenced. Both facts are true at once, and Friday's board meeting wants a colour.",
            "The trust failure to watch is **selective truth**: leading with the 36, burying the spike, calling the burn-down 'a blip'. Nothing stated is false; everything communicated is. The method's answer is the whole picture early — spike findings, re-sequencing proposal, forecast range — because a board that learns it on Friday from a radiator behaves very differently from one that learns it in month five from a crisis.",
          ],
          callout: {
            tone: "note",
            title: "Nine points for knowledge is not waste",
            body: "A spike that disproves an approach has paid for itself: the project now knows the migration must be re-sequenced while four sprints remain. Reporting it as failure teaches the team to stop probing.",
          },
        },
        {
          id: "pap-m2-s3-2",
          heading: "The board's half of the contract",
          paragraphs: [
            "Trust is bilateral. A board that receives red news with interrogation teaches green news; a board that receives it with 'what do you need, and what did we learn?' keeps the radiators honest. Practitioner scenarios test both halves: the team's candour and the board's response.",
            "When an option describes the board punishing, micromanaging or demanding certainty after an honest forecast, it is modelling the failure — even when the team's behaviour in the same option looks fine.",
          ],
          bullets: [
            "Team half: whole picture early, bad news first, forecasts as ranges",
            "Board half: respond to candour with decisions and support, not interrogation",
            "Certainty demands after honest ranges produce invented certainty",
          ],
        },
        {
          id: "pap-m2-s3-3",
          heading: "Worked: the Friday colour",
          paragraphs: [
            "Sam's honest highlight: release one on track for its pilot scope after descoping two Coulds; migration re-sequencing adds an estimated 20 points to later sprints, moving the forecast range for full backlog completion from six sprints to six-or-seven; no tolerance breach forecast yet, watch item open. Amber, with reasons and a watch item — the colour that invites decisions rather than applause or alarm.",
          ],
        },
      ],
      keyPoints: [
        "Selective truth — true statements, false picture — is the subtle trust failure.",
        "Spike knowledge is value bought, not waste; report it as learning with a proposal.",
        "Trust is bilateral: boards punish candour into hiding, or reward it into flow.",
        "Amber with reasons and watch items invites decisions; green and red both can hide.",
      ],
      knowledgeCheck: {
        id: "pap-m2-s3-kc",
        question: "A spike consumed nine points and proved the planned migration sequence unworkable, with four sprints left. How should this appear in the stage report?",
        options: [
          "As overspend requiring apology and recovery overtime",
          "As a finding: approach disproved, re-sequencing proposed, forecast range updated",
          "Omitted until the re-sequencing succeeds",
          "As a team performance issue for the retrospective to sanction",
        ],
        correctOption: 1,
        explanation:
          "The spike did its job: knowledge bought while reaction is still cheap. Reporting it as a finding with a proposal and an updated range keeps the loop honest; hiding or punishing it stops future probing.",
      },
    },
  ],
};
