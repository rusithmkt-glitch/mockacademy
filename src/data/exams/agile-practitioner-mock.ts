import { createBank } from "./build";

/** Exam topic label -> course module slug that teaches it. */
export const agilePractitionerTopicModules = {
  "Agilometer and transition": "the-agile-practitioner-mindset",
  "Behaviours in context": "behaviours-in-context",
  "Business case and organisation": "themes-in-an-agile-context-part-one",
  Quality: "themes-in-an-agile-context-part-one",
  "Plans and progress": "themes-in-an-agile-context-part-two",
  "Risk and change": "themes-in-an-agile-context-part-two",
  "Requirements and estimation": "requirements-estimation-and-metrics",
  "Metrics and forecasting": "requirements-estimation-and-metrics",
  "Processes in agile": "processes-in-an-agile-context",
} as const;

const bank = createBank("agp", agilePractitionerTopicModules);

// --- Agilometer and transition --------------------------------------------
bank.mc(
  "Agilometer and transition",
  "At start-up the Digital Shopfront scores 2 of 6 on the Agilometer's technology slider because the legacy ordering database resists incremental migration. What is the method-consistent response?",
  "Record it as a named risk with an owner and plan probes — such as the sprint-one migration spike — around it",
  [
    "Abandon agile delivery because the score is below three",
    "Ignore the score, since Agilometer readings are advisory only",
    "Raise the score to four in the project brief so the board approves confidently",
  ],
  "A low slider names where agile will struggle so the project can respond: mitigate, tailor, or accept with an owner. Fudging or ignoring it removes the instrument's value.",
);
bank.mc(
  "Agilometer and transition",
  "Mid-project, Mistry Build replaces its team inside the delivery team and communication slows noticeably. What should happen to the Agilometer?",
  "The relevant sliders are re-read and the change discussed at the next boundary or review",
  [
    "Nothing — the reading is fixed at start-up",
    "The project re-runs start-up approval from scratch",
    "The scrum master adjusts the score privately to keep reports stable",
  ],
  "Context moves, so the Agilometer is revisited at boundaries or when circumstances shift; a frozen reading hides exactly the drift it exists to surface.",
);
bank.mc(
  "Agilometer and transition",
  "Which observation best indicates an agile transition that is likely to stick?",
  "One willing team proving itself on a real, bounded project while reporting and funding adapt alongside",
  [
    "A big-bang rollout mandating ceremonies across all teams at once",
    "Role titles changed before any authority or coaching follows",
    "Velocity published as a cross-team league table from week one",
  ],
  "Transitions stick when they start small, coach behaviours and fix the surrounding systems; mandates, titles and league tables produce compliance that decays under pressure.",
);
bank.mc(
  "Agilometer and transition",
  "A team runs every Scrum event, yet impediments raised at stand-ups are never removed and retrospectives produce no changes. How should this be classified?",
  "Low agile maturity: inspection without adaptation",
  [
    "High maturity, because all ceremonies occur on schedule",
    "A normal early-stage pattern requiring no response",
    "Evidence the Agilometer technology slider is too low",
  ],
  "Maturity is closed loops, not ceremony count. Rituals surviving while adaptation dies is the signature of fake agile.",
);
bank.mc(
  "Agilometer and transition",
  "The board asks whether the Digital Shopfront should 'be agile' given its mixed work: complex user behaviour plus a complicated bulk migration. What is the strongest answer?",
  "Tailor by part: iterate the complex user-facing work, plan the complicated migration expertly inside the same wrapper",
  [
    "The whole project must use one approach, so choose agile throughout",
    "The whole project must use one approach, so choose plan-driven throughout",
    "Defer the decision until release two evidence arrives",
  ],
  "Most projects straddle Cynefin domains; the mature response tailors delivery per part while one governance wrapper holds the whole.",
);

// --- Behaviours in context -------------------------------------------------
bank.mc(
  "Behaviours in context",
  "Sprint four's goal is half too big at day six and the release date is fixed by the pilot commitment. Which action honours the timebox behaviour?",
  "Drop the lowest-priority slice from the sprint and protect the timebox",
  [
    "Extend the sprint by two days; the release date still holds",
    "Cancel the retrospective to recover the lost time",
    "Move the entire goal intact into sprint five",
  ],
  "Scope flexes inside a fixed box. Extending spends truth, cutting loops kills adaptation, and deferring everything wastes completed work.",
);
bank.mc(
  "Behaviours in context",
  "Ada discovers the team keeps a 'tidy' board for stakeholder visits alongside the real one. What is the most effective response?",
  "Fix the interpretation problem — stakeholders reading WIP as failure — then restore one honest radiator with a legend",
  [
    "Mandate a single board immediately and audit it weekly",
    "Accept two boards as pragmatic stakeholder management",
    "Escalate Ada's finding to the board as an exception",
  ],
  "Visibility failures usually hide interpretation failures; mandating without fixing the reading brings the shadow board back, and acceptance normalises hidden work.",
);
bank.mc(
  "Behaviours in context",
  "Fern receives three 'urgent' pilot requests in one week. How should they enter delivery?",
  "Into the product backlog, ranked by Fern against existing items, with displacement visible",
  [
    "Into the current sprint in arrival order to keep pilots happy",
    "Into a separate pilot-request list reviewed at release three",
    "Directly to the board, since pilots are stakeholders",
  ],
  "Change is welcomed through the ranked backlog — the ranking is the control. Arrival-order insertion breaks the timebox; shadow lists bypass prioritisation entirely.",
);
bank.mc(
  "Behaviours in context",
  "An invoice dispute arises with Mistry Build mid-sprint. Where does it belong?",
  "With Sam at the governance altitude, keeping the delivery team's sprint intact",
  [
    "At the top of the sprint backlog until resolved",
    "With Ada to mediate at the daily scrum",
    "With the board as an immediate exception",
  ],
  "Commercial matters sit with the project manager outside the delivery loop; only tolerance-level forecast impact would make them a board exception.",
);
bank.mc(
  "Behaviours in context",
  "Sprint three closed at 36 points while the migration spike consumed nine points and produced only knowledge. How should the stage report present this?",
  "As a finding: approach disproved, re-sequencing proposed, forecast range updated",
  [
    "As overspend requiring recovery overtime",
    "Omitted until re-sequencing succeeds",
    "As a team performance issue for sanction",
  ],
  "A spike that disproves an approach has paid for itself while reaction is cheap. Reporting it as failure teaches the team to stop probing.",
);
bank.two(
  "Behaviours in context",
  "Which two options buy comfort with truth — the recognisable failure shape under pressure?",
  [
    "Extending a sprint by two days because 'it was fine'",
    "Publishing the climbing burn-down on the wall anyway",
    "Keeping a second, tidier board for stakeholder visits",
    "Ranking three pilot requests in the backlog with displacement visible",
  ],
  [1, 3],
  "Extending timeboxes and shadow boards both spend truth to buy comfort. Publishing honest radiators and ranking change visibly are the behaviours themselves, not their failures.",
);

// --- Business case and organisation ----------------------------------------
bank.mc(
  "Business case and organisation",
  "At the stage boundary after release one, which evidence best answers 'is the business case still sound?'",
  "Pilot ordering volumes and error rates from release one against the benefits forecast",
  [
    "Percentage of story points completed against the release plan",
    "The team's confidence rating recorded at the sprint review",
    "Count of backlog items refined since initiation",
  ],
  "Continued business justification asks about value; only release evidence speaks to it. Activity metrics describe delivery, not justification.",
);
bank.mc(
  "Business case and organisation",
  "Three sprints have closed at 30, 34 and 36 points, sprint four is under way, and about 130 points remain across the backlog bands — including the roughly 20 points added by the migration spike's finding. What completion forecast should Sam prepare for the stage boundary?",
  "Six to seven sprints in total, stated as a range with the movers named",
  [
    "Exactly six sprints, to give the board a firm commitment",
    "Six sprints, as originally planned, since plans should hold",
    "No forecast until the final sprint completes",
  ],
  "Empirical velocity of about 33 points a sprint against the in-scope remainder supports six to seven sprints — a range restated at each boundary with what moved it. Single numbers pretend variance away; silence forfeits the board's decision time.",
);
bank.mc(
  "Business case and organisation",
  "Because releases bank value, what genuine option does the board hold at each stage boundary?",
  "Conclude early with value delivered and lessons recorded",
  [
    "Extend the project without further approval",
    "Defer all remaining testing to closure",
    "Fix the backlog scope contractually",
  ],
  "Complete slices mean stopping early still leaves working value — an option single-release projects never possess and the method explicitly enables.",
);
bank.mc(
  "Business case and organisation",
  "Ruth insists email receipts are a release-one Must; Fern ranks them Should on pilot evidence. How is the conflict resolved?",
  "Fern decides backlog order as product owner; Ruth's compliance concern is tested and, if it asserts a legal obligation, escalated to Tom",
  [
    "Ruth wins because finance outranks the product owner",
    "Sam decides, as the neutral wrapper role",
    "The delivery team votes during refinement",
  ],
  "Backlog order is the product owner's accountability; genuine legal or business-case questions exceed that delegation and travel to the executive, not into a shouting match.",
);
bank.mc(
  "Business case and organisation",
  "Where do Dev's Mistry Build colleagues sit in the blended organisation?",
  "Inside the delivery team for sprint work, while Sam holds the commercial relationship outside it",
  [
    "Outside the team, receiving work packages per sprint",
    "Inside the team including its commercial negotiations",
    "On the project board as senior supplier",
  ],
  "One team, one board, one definition of done for delivery; contracts stay at the governance altitude so invoice disputes never reorder sprints.",
);
bank.mc(
  "Business case and organisation",
  "Priya's payment-compliance review gates release two. How should it appear in planning?",
  "As a named external gate with an owner and lead time, scheduled from initiation",
  [
    "As a sprint backlog item sized in points during sprint three",
    "As an assumption revisited at the release-two review",
    "As a risk owned by the delivery team",
  ],
  "External acceptance conditions are gates with owners and lead times; discovering them mid-flight is how releases slip, and sizing them as stories hides their authority.",
);
bank.mc(
  "Business case and organisation",
  "A forecast range now touches the stage cost tolerance. Whose decision is the response?",
  "The board's, via an exception report from Sam",
  [
    "Fern's, as product owner of the backlog",
    "Ada's, as guardian of the process",
    "The delivery team's, inside the retrospective",
  ],
  "Tolerances are board property; a forecast crossing them is management by exception in action. Delivery roles manage inside tolerances, not the tolerances themselves.",
);

// --- Quality ----------------------------------------------------------------
bank.mc(
  "Quality",
  "On the Digital Shopfront, what distinguishes acceptance criteria from the definition of done?",
  "Criteria are the item-level contract; the definition of done is the project-level gate every item passes",
  [
    "Criteria are written by the board; the definition of done by the team",
    "Criteria apply to releases; the definition of done to sprints",
    "They are two names for the same artefact",
  ],
  "Criteria decide whether this story is right; the definition of done decides whether anything may call itself complete. Both are written before building and neither flexes.",
);
bank.mc(
  "Quality",
  "Sprint four is tight on time. Which trade is available to protect the release date?",
  "Descoping lower-priority slices; testing and review stay intact",
  [
    "Skipping regression tests for this release only",
    "Accepting stories with known defects, logged afterwards",
    "Shortening peer review to a single approver",
  ],
  "The definition of done is never a descoping option. Quality trades are not the team's or the product owner's to make; scope is the only flexible element.",
);
bank.mc(
  "Quality",
  "The team proposes a temporary migration shim for release one, replaced in sprint five. What is the quality-consistent handling?",
  "Record it as a risk with an owner, cost of carry and a replacement sprint",
  [
    "Accept it silently to avoid alarming the board",
    "Refuse all temporary approaches on principle",
    "Decide after release one ships, at the retrospective",
  ],
  "Deliberate, visible technical debt with a repayment plan is managed risk; hidden debt compounds, and deferring the decision removes the owners' chance to weigh it.",
);
bank.mc(
  "Quality",
  "Why does the blend spread testing across sprints rather than massing it before release?",
  "The same rigour arrives while reaction cost is still low",
  [
    "Testing is cheaper when deferred to specialists at the end",
    "Massed testing gives the board a single quality gate to approve",
    "Sprint testing replaces the need for acceptance criteria",
  ],
  "Late massed testing discovers defects at integration, when reaction costs most. Continuous checks price the same rigour at a fraction of the correction cost.",
);
bank.mc(
  "Quality",
  "A story demos poorly at the sprint review despite a smooth burn-down. What should the review do first?",
  "Treat the demo as the truth and inspect the gap against criteria and the definition of done",
  [
    "Accept the story, since the burn-down shows completion",
    "Extend the sprint so the demo can be rehearsed",
    "Record the demo failure as a pilot training issue",
  ],
  "Working software is the honest status report; charts are supporting cast. When they disagree, the increment wins and the gap gets inspected.",
);

// --- Plans and progress ------------------------------------------------------
bank.mc(
  "Plans and progress",
  "What should the Digital Shopfront's release plan fix?",
  "MoSCoW bands per release against fixed release dates, plus gates and tolerances",
  [
    "Task order for every sprint through to closure",
    "Acceptance criteria for all six sprints' stories",
    "Daily stand-up agendas for the delivery team",
  ],
  "Each planning horizon fixes only what it can honestly fix: bands, dates, gates and tolerances at release level; detail belongs to shorter horizons.",
);
bank.mc(
  "Plans and progress",
  "How do stages and releases relate on this project?",
  "Each stage ends at a release, so boundary decisions and release evidence meet in one board meeting",
  [
    "Stages replace releases once agile delivery begins",
    "Releases occur only at project closure",
    "Stage boundaries fall mid-sprint to keep teams honest",
  ],
  "Aligning boundaries with releases lets the board see working product and stage evidence together — deliberate tailoring, not coincidence.",
);
bank.mc(
  "Plans and progress",
  "The sprint-four burn-down climbs at day six. What is the first reading?",
  "Remaining work grew: scope entered the sprint after planning",
  [
    "Velocity improved mid-sprint",
    "The definition of done tightened",
    "The chart was drawn incorrectly and should be restarted",
  ],
  "A rising burn-down means work remaining increased. The conversation it forces — protect or renegotiate the sprint goal — is the chart's entire purpose.",
);
bank.mc(
  "Plans and progress",
  "The cumulative flow diagram shows the testing column widening for three sprints. What does that indicate?",
  "Testing is the current constraint; flow into it outpaces flow through it",
  [
    "Testing quality is improving measurably",
    "The team's WIP limits are set too high overall",
    "Developers are idle awaiting work",
  ],
  "A widening band marks the queue where work accumulates — the system's current bottleneck and the first place to add help or reduce input.",
);
bank.mc(
  "Plans and progress",
  "The completion forecast range moves to six-to-seven sprints against a six-sprint plan and stage tolerance. What is the correct status?",
  "A watch item now, becoming an exception when the range's low end crosses the tolerance",
  [
    "Green, because the plan still says six",
    "An immediate exception regardless of the range",
    "Unreported until a sprint actually overruns",
  ],
  "A range touching tolerance warrants watch status; the exception triggers when the forecast crosses the boundary — reporting only at certainty converts forecasts into surprises.",
);
bank.mc(
  "Plans and progress",
  "What belongs on the blended project's wrapper plan-on-a-page?",
  "Vision, stage tolerances, release dates, MoSCoW shape, gates and the exception route",
  [
    "Every story with acceptance criteria for all sprints",
    "The team's task board layout and stand-up rota",
    "Velocity history graphs for each developer",
  ],
  "The wrapper plan stays small because detail lives where it changes least and is consulted most: backlog, board, definition of done. Brevity is tailoring, not neglect.",
);

// --- Risk and change ---------------------------------------------------------
bank.mc(
  "Risk and change",
  "The sprint-one migration spike spent nine points to prove the planned sequence unworkable. Which risk response category did it serve?",
  "Mitigate — reducing exposure by buying knowledge early",
  [
    "Avoid — removing the migration from scope",
    "Share — transferring exposure to Mistry Build",
    "Accept — carrying the exposure unchanged",
  ],
  "Probes are mitigations with a known point cost and date: they shrink uncertainty while reaction remains cheap, which is exactly what mitigation means.",
);
bank.mc(
  "Risk and change",
  "A project risk burn-down line has been flat for three sprints despite responses 'in progress'. What is the most likely reading?",
  "Responses are not landing; owners and actions need chasing",
  [
    "Exposure is stable by design and needs no action",
    "The chart should be replaced by the sprint burn-down",
    "Risk exposure cannot be estimated, so the chart is decorative",
  ],
  "Flat exposure with claimed activity usually means responses are not completing or not reducing exposure. The trend exists to provoke that chase early.",
);
bank.mc(
  "Risk and change",
  "Which risk on the Digital Shopfront needs register ownership beyond the sprint board?",
  "Priya's compliance gate and the legacy migration re-sequencing",
  [
    "Today's stand-up impediment: staging environment down",
    "A missing acceptance criterion on one story",
    "Pairing arrangements inside sprint four",
  ],
  "Slow risks outlive the cadence and need project-level owners and review rhythms; sprint-sized impediments belong on the team board where they move daily.",
);
bank.mc(
  "Risk and change",
  "A pilot requests basket-sharing mid-project; it touches no baseline or tolerance. Correct handling?",
  "Backlog entry ranked by Fern, with displacement visible if it enters a release",
  [
    "Formal change request to the board before discussion",
    "Immediate insertion into the current sprint",
    "Refusal until release three planning",
  ],
  "Baseline-neutral change is backlog-level change: welcomed, ranked, recorded. Escalation wastes authority; insertion breaks the timebox; refusal ignores real value.",
);
bank.mc(
  "Risk and change",
  "Priya flags incoming payment-surcharge rules affecting release two's checkout. How do the two altitudes respond?",
  "Delivery reorders backlog and updates criteria; governance logs an issue and takes baseline options to the board if dates or tolerances move",
  [
    "The board reorders the sprint backlog directly",
    "The team absorbs both criteria and date impact silently",
    "Sam decides both the criteria and the release date alone",
  ],
  "Each altitude handles its own: story-level change is the product owner's; baseline-level change is the board's via formal route. One-altitude answers fail by crossing the line.",
);
bank.mc(
  "Risk and change",
  "Why must accepted change record its displacements?",
  "Silent scope movement — in or out — breeds the same stakeholder distrust",
  [
    "Displacement records replace the need for a backlog",
    "The board requires line-item approval of every swap",
    "Displaced items must be deleted permanently",
  ],
  "Welcomed change still leaves a trace stakeholders need: what left, why, on whose authority. Silent shrinking erodes trust exactly as silent growing does.",
);

// --- Requirements and estimation ----------------------------------------------
bank.mc(
  "Requirements and estimation",
  "A 21-point 'wholesale customer can reorder' story must be split for a two-week sprint. Strongest split?",
  "Reorder from last basket; edit before lock; confirmation with slot and price; reorder history",
  [
    "Database layer, API layer, UI layer, testing",
    "Happy path first, then all error paths as one story",
    "One unchanged story per sprint across three sprints",
  ],
  "Value-line splits yield independently usable, testable slices; technical layers produce items no user can touch, and an unsized whole breaks the sprint.",
);
bank.mc(
  "Requirements and estimation",
  "Which acceptance criterion is strongest for the basket-edit story?",
  "Edits lock at 6am with a visible countdown on the basket page",
  [
    "The basket page loads quickly for pilots",
    "The page uses a 200ms server cache",
    "Users can edit their basket easily",
  ],
  "Strong criteria state observable outcomes a tester or pilot can check — neither vague ('quickly', 'easily') nor implementation-bound ('200ms cache').",
);
bank.mc(
  "Requirements and estimation",
  "In planning poker, Dev says 8 and a new developer says 3 for the same story. What is the product of the exercise?",
  "The disclosed assumption behind the gap — here, the legacy batch job touching the 6am lock",
  [
    "The average, 5.5, recorded as the estimate",
    "Dev's number, as the most experienced voice",
    "A re-vote until the team converges without discussion",
  ],
  "The spread is signal: the gap forces the hidden assumption into the open, which is worth more than the number it eventually produces.",
);
bank.mc(
  "Requirements and estimation",
  "A story estimated at 5 points finishes 90% complete at sprint end. Its velocity contribution is:",
  "Zero — only completed stories count",
  [
    "4.5 points, rounded by team convention",
    "5 points, since the work was nearly finished",
    "Re-estimated at 8 to explain the overrun",
  ],
  "Partial credit makes velocity editable and therefore a target in disguise; ninety percent done delivers nothing a user can touch.",
);
bank.mc(
  "Requirements and estimation",
  "How much backlog should each refinement cycle sharpen on this project?",
  "Roughly the next sprint's worth — about 35 points — kept one sprint ahead",
  [
    "The entire remaining backlog, to remove uncertainty",
    "Nothing until sprint planning selects items",
    "Only Must-band items, ignoring Should and Could",
  ],
  "Just-in-time refinement keeps planning from stalling without wasting effort on items learning will rewrite; six sprints ahead is waste, none is starvation.",
);
bank.mc(
  "Requirements and estimation",
  "A forecast of 'six to seven sprints' enters board minutes as 'completion: six sprints'. What is the danger?",
  "The range hardens into a commitment and conversations start defending the number instead of reading evidence",
  [
    "Boards cannot understand ranges at all",
    "The low end is statistically wrong and must be the high end",
    "Minutes must never contain forecasts",
  ],
  "False precision converts a measurement into a promise; from then on variance is hidden rather than reported. Restate ranges alive, with their movers.",
);

// --- Metrics and forecasting ---------------------------------------------------
bank.mc(
  "Metrics and forecasting",
  "The board praises '36 points!' after sprint three. What is the likely downstream effect?",
  "Points become a target and inflate until the praised number recurs",
  [
    "Velocity becomes more accurate through motivation",
    "The team will descope less often",
    "Lead time will shorten automatically",
  ],
  "Any measure that becomes a target stops measuring — praise sets targets as surely as frowns do. Praise outcomes and honesty, never the shape of a number.",
);
bank.mc(
  "Metrics and forecasting",
  "Lead time lengthens for three sprints while the team board shows WIP within limits. Most likely reading?",
  "Work is flowing off-board, hiding real WIP from the limits",
  [
    "Velocity is improving while queues shrink",
    "Lead time and WIP are unrelated measures",
    "WIP limits should be raised to match observed behaviour",
  ],
  "Longer lead time with stable visible WIP points to a shadow queue; raising limits to match hidden behaviour rewards the hiding.",
);
bank.mc(
  "Metrics and forecasting",
  "Which pair detects point inflation?",
  "Points delivered versus value released per release",
  [
    "Velocity this sprint versus velocity last sprint",
    "Burn-down smoothness versus sprint length",
    "Stand-up attendance versus impediment count",
  ],
  "Inflation shows as rising points with flat released value; comparing velocity to itself only confirms the inflation is consistent.",
);
bank.mc(
  "Metrics and forecasting",
  "Which metric set belongs at board level on a blended project?",
  "Value per release against benefits forecast, lead time trend, release frequency, defect escape rate, forecast movement",
  [
    "Individual velocity rankings and story counts",
    "Burn-down smoothness scores per sprint",
    "Ceremony attendance across teams",
  ],
  "Board metrics should measure outcomes and flow that cannot be gamed without visibly damaging what the board wants; output metrics belong in team improvement conversations.",
);

// --- Processes in agile ---------------------------------------------------------
bank.mc(
  "Processes in agile",
  "In the blend, where does the sprint rhythm live among the seven processes?",
  "Inside controlling a stage, as its delivery-altitude control mechanics",
  [
    "Inside directing a project, replacing board decisions",
    "Inside managing product delivery, replacing work packages entirely",
    "Outside the processes, as an agile overlay",
  ],
  "Stand-ups, reviews and radiators carry daily control and checkpoint evidence within controlling a stage; the board's directing role stays above them.",
);
bank.mc(
  "Processes in agile",
  "Which start-up product carries the Digital Shopfront's technology-2 finding?",
  "The project approach and risk register, naming the legacy migration risk before commitment",
  [
    "The sprint zero backlog",
    "The team's working agreements",
    "The release-one burn-down",
  ],
  "Start-up is where context is assessed and structural risks named: the Agilometer reading feeds the approach and the register before anyone commits funding.",
);
bank.mc(
  "Processes in agile",
  "Highlight reports are replaced by information radiators plus a one-line commentary. When is that acceptable tailoring?",
  "When the board and project manager actually consume the radiator at the needed rhythm",
  [
    "Always, since radiators are strictly better",
    "Never, since highlight reports are mandatory",
    "Only if the team also writes reports privately",
  ],
  "Tailoring keeps purpose: progress information must reach its decision-maker. If the board reads the radiator, the control lives in lighter form.",
);
bank.mc(
  "Processes in agile",
  "At a stage boundary that coincides with release two, what does the board see?",
  "Working product plus stage evidence: benefits data, updated velocity forecast and the next stage's release plan",
  [
    "Percentage-complete charts for each sprint",
    "The sprint backlog with all items closed",
    "Retrospective minutes only",
  ],
  "Boundaries ask PRINCE2 questions — justification, learning, authorisation — answered with agile evidence: increments, flow data and an honest forecast.",
);
bank.mc(
  "Processes in agile",
  "At closing, what happens to benefits measurement on the Digital Shopfront?",
  "It hands over to Ruth's measurement rhythm, with the blend itself retrospectively reviewed",
  [
    "It ends, since releases already proved value",
    "It transfers to the delivery team's retrospective backlog",
    "It pauses until a future project funds it",
  ],
  "Closing hands benefits to their operational owners and reviews how the wrapper served delivery — lessons the next blended project inherits.",
);

export const agilePractitionerMockQuestions = bank.questions;
