import { createBank } from "./build";
import { practitionerTopicModules } from "./practitioner-mock";

/**
 * The Practitioner simulator pool: original scenario items written against
 * the same Fern & Flour wholesale-kitchen scenario as the fixed paper, so a
 * random draw always feels like one coherent project. Marks mirror the real
 * paper's mix — one-mark single answer, two-mark "which two" items and
 * three-mark matching sets.
 */
const bank = createBank("pracs", practitionerTopicModules);

const { mc, two, match } = bank;

// ---------------------------------------------------------------------------
// Principles in practice
// ---------------------------------------------------------------------------

mc(
  "Principles in practice",
  "At the stage two boundary, Ruth's updated forecast shows payback at seventeen months against Tom's eighteen-month limit. Which behaviour best applies continued business justification?",
  "The board reviews the updated business case and decides whether to continue, with the change request's impact assessed before any commitment",
  [
    "Sam confirms continuation without the board, because the project manager owns the business case",
    "The project continues automatically, because payback is still inside the limit",
    "Tom asks Dev to reduce the refit scope so the forecast improves before the board meets",
  ],
  "Continued business justification puts the decision with the board at each boundary, on current numbers. The project manager prepares the evidence; the executive and board decide. Continuing 'automatically' or delegating the decision downwards both hollow out the principle.",
);

mc(
  "Principles in practice",
  "After the chiller calibration issue, Sam adds the supplier's lesson from the Headingley fit-out — commission equipment a week before trial bakes — to the lessons log and updates the equipment stage plan. Which principle is being applied?",
  "Learn from experience, because a past lesson is changing current plans rather than sitting in a report",
  [
    "Manage by exception, because the calibration drift was escalated to the engineer",
    "Focus on products, because the chiller is a defined product with acceptance criteria",
    "Manage by stages, because the plan update happens at a stage boundary",
  ],
  "The principle is only applied when lessons change behaviour: here a recorded lesson reshapes the equipment plan before the same mistake can repeat. Escalation and product definitions are other principles' territory.",
);

mc(
  "Principles in practice",
  "Northgate's request for 1,600 loaves a week arrives mid-stage. Which response best reflects manage by exception?",
  "Sam assesses the request against stage tolerances and escalates to the board only if forecasts show a breach",
  [
    "Sam approves the increase, because customer requests are always within the project manager's authority",
    "The board meets immediately to decide every detail of the request",
    "Sam rejects the request, because changes mid-stage always breach tolerance",
  ],
  "Manage by exception means the board sets tolerances and intervenes only on forecast breach. The project manager assesses first; escalation follows the numbers, not habit — in either direction.",
);

mc(
  "Principles in practice",
  "The order portal's acceptance criteria were agreed with Kit and recorded in its project product description before build began. Which principle does this serve most directly?",
  "Focus on products, because scope and quality expectations are defined before work starts",
  [
    "Learn from experience, because Kit's past portals informed the criteria",
    "Manage by stages, because the portal belongs to one delivery stage",
    "Tailor to suit the project, because a small portal needs lighter control",
  ],
  "Defining products and their acceptance criteria up front is the practical form of focus on products: it fixes scope and quality expectations before effort is spent.",
);

mc(
  "Principles in practice",
  "Fern & Flour runs this project with a part-time project support role shared with the retail office, and combines senior user and senior supplier interests where they overlap in the small supplier firms. What does this illustrate?",
  "Tailoring: roles and documentation are scaled to the project while every responsibility stays covered",
  [
    "A breach of defined roles, because interests must never be combined",
    "Manage by exception, because fewer roles mean fewer escalations",
    "A breach of focus on products, because product descriptions were shortened",
  ],
  "Tailoring adjusts how the method is applied — lighter documents, combined roles — but never leaves a responsibility unowned. Combining interests is acceptable when accountability remains clear.",
);

mc(
  "Principles in practice",
  "Which pair of behaviours shows defined roles and responsibilities working on this project?",
  "Tom chairs the board and signs off change budget spend, while Sam runs day-to-day delivery and reports forecasts",
  [
    "Tom writes the stage plans and Sam chairs the board meetings",
    "Fern approves invoices from Fern's own supplier to keep decisions fast",
    "Ruth sets project tolerances alone, without board involvement",
  ],
  "The executive owns investment decisions and chairs the board; the project manager runs day-to-day work within tolerances. Swapping or self-approving those duties breaks the principle.",
);

mc(
  "Principles in practice",
  "The board commits funding stage by stage rather than for the whole 36 weeks at once. Which principle is this, and why does it matter here?",
  "Manage by stages: commitment is limited to one stage while the board keeps control of the overall investment",
  [
    "Manage by exception: stages remove the need for tolerances",
    "Continued business justification: stages replace the need for board decisions",
    "Learn from experience: each stage repeats the previous stage's plans",
  ],
  "Managing by stages gives the board control points: authority is granted one stage at a time, so a weakening case stops further commitment rather than the whole budget at once.",
);

mc(
  "Principles in practice",
  "Priya's audit date cannot move, and the trial-bake failure threatens it. Sam raises an exception report forecasting the stage will exceed its one-week tolerance. What should the board do first?",
  "Decide within its own tolerances whether to accept, adjust or stop the stage, using the options Sam presents",
  [
    "Instruct Sam to solve it without further escalation, because the report has been submitted",
    "Immediately stop the project, because any forecast breach ends a project",
    "Transfer the decision to Priya, because the audit date drives the problem",
  ],
  "An exception report triggers a board decision within its own authority: continue with adjustments, re-scope, or stop. Submission is not abdication, and a forecast breach is a decision point, not an automatic stop.",
);

mc(
  "Principles in practice",
  "Which statement about the seven principles is correct for this project?",
  "All seven apply in full; tailoring changes how they are applied, not whether they apply",
  [
    "A small commercial project may drop manage by stages to move faster",
    "Principles apply only during initiation and closing, when decisions are formal",
    "Tailoring permits removing learn from experience where no past projects exist",
  ],
  "The principles are universal: every project applies all seven. Tailoring scales the practice around them — documents, roles, cadence — never the principles themselves.",
);

two(
  "Principles in practice",
  "Which two statements correctly describe how the principles appear in the Thorn Edge project?",
  [
    "The business case is re-examined at each stage boundary with updated benefits",
    "Tolerances set by the board let Sam deliver without asking permission for every variance",
    "The principles are applied only where the external auditor requires evidence",
    "Combining the senior user and senior supplier roles removes the need for a project board",
  ],
  [1, 2],
  "Boundary reviews keep justification current, and tolerances are the mechanism of manage by exception. Principles do not depend on an auditor, and combining roles never removes the board.",
);

match(
  "Principles in practice",
  "Match each observed behaviour to the principle it best demonstrates.",
  [
    "Ruth logs the Manchester-supplier risk to the benefits forecast and reviews it monthly",
    "Sam replans stage three around deliverables — portal, accreditation, trained team — rather than a task list",
    "The board authorises only the equipment stage spend at this boundary",
  ],
  [
    "Continued business justification",
    "Focus on products",
    "Manage by stages",
    "Manage by exception",
    "Learn from experience",
  ],
  [0, 1, 2],
  "Protecting and re-testing the benefits forecast is justification; planning around deliverables is focus on products; releasing spend one stage at a time is manage by stages. The distractors describe other principles not evidenced here.",
);

// ---------------------------------------------------------------------------
// Theme: Business Case
// ---------------------------------------------------------------------------

mc(
  "Theme: Business Case",
  "Northgate's increase to 1,600 loaves a week would raise monthly income but needs chiller capacity work. Where does this benefits change belong first?",
  "In the benefits management approach, with the updated forecast feeding the business case at the next boundary",
  [
    "In the issue log, because benefits changes are always issues",
    "In the change budget record, because income changes are spend changes",
    "Nowhere until go-live, because benefits are only measured after handover",
  ],
  "Benefits changes are managed through the benefits management approach and flow into the business case at control points. They are not issues by default, and waiting until go-live loses the justification link.",
);

mc(
  "Theme: Business Case",
  "Who is accountable for the business case on this project, and what does that mean in practice?",
  "Tom as executive: Tom owns the investment case and ensures the board keeps testing it",
  [
    "Ruth as benefits lead: Ruth owns the case by maintaining the numbers",
    "Sam as project manager: Sam owns the case by writing the forecasts",
    "The senior supplier: Dev owns the case because refit costs dominate it",
  ],
  "The executive owns the business case; support roles maintain models and forecasts, but accountability for the investment decision sits with the executive and, through the executive, the board.",
);

mc(
  "Theme: Business Case",
  "The £5,000 gas overrun was paid from the £18,000 contingency reserve with the executive's agreement. How should this appear in the business case?",
  "As an updated cost forecast against the remaining contingency, reviewed at the stage boundary",
  [
    "As a write-off excluded from the case, because contingency is separate money",
    "As a benefit, because spending contingency early reduces later risk",
    "Only in the lessons log, because spent contingency cannot be recovered",
  ],
  "Contingency spend changes the cost forecast and the remaining buffer, so the business case must show both. Hiding it outside the case would misstate the investment.",
);

mc(
  "Theme: Business Case",
  "Which item is a dis-benefit that the business case should state honestly?",
  "Retail service may slow while Headingley staff support trial bakes and training",
  [
    "The £240,000 capital investment itself",
    "The fixed 9 February go-live date",
    "Northgate's letter of intent",
  ],
  "Dis-benefits are measurable negative outcomes of the project — here degraded retail service during dual-running. Capital cost is an input, and dates or contracts are constraints, not dis-benefits.",
);

two(
  "Theme: Business Case",
  "Which two statements about the Thorn Edge business case are correct?",
  [
    "Payback of fourteen months is a forecast benefit measure the board tests at boundaries",
    "If payback forecasts beyond Tom's eighteen-month limit, continuation is a board decision",
    "The business case is fixed at initiation and must not change during delivery",
    "The business case excludes benefits because Northgate's contract is commercial, not project, income",
  ],
  [1, 2],
  "Payback is a benefit measure re-tested at boundaries, and breaching the executive's limit makes continuation a board decision. The case is living, and contracted income is exactly the benefit it exists to justify.",
);

match(
  "Theme: Business Case",
  "Match each business case element to the Thorn Edge content that belongs in it.",
  [
    "Costs",
    "Benefits",
    "Dis-benefits",
  ],
  [
    "£55,000 for deck ovens and the blast chiller",
    "£45,000 monthly wholesale income from month four",
    "Slower retail service while staff support trial bakes",
    "The ±£8,000 project cost tolerance",
    "The 36-week schedule in four stages",
  ],
  [0, 1, 2],
  "Equipment spend is a cost, contracted income a benefit, and degraded retail service a dis-benefit. Tolerances belong to progress control and the schedule to the plan, not the case's money columns.",
);

mc(
  "Theme: Business Case",
  "Ruth proposes measuring on-time delivery at 98% of drops for six months after go-live. Which business case practice does this support?",
  "Post-project benefits review, so forecast benefits are confirmed against reality",
  [
    "Benefits truncation, because measurement should stop at handover",
    "Issue management, because late drops are issues",
    "Quality control, because delivery timing is a product criterion",
  ],
  "Benefits are confirmed after the project closes; scheduling that measurement is post-project benefits review. Delivery timing also appears in quality criteria, but measuring realised benefit is a business case practice.",
);

// ---------------------------------------------------------------------------
// Theme: Organisation
// ---------------------------------------------------------------------------

mc(
  "Theme: Organisation",
  "Fern represents the cafés' needs and will use the wholesale kitchen's output daily. Which role is Fern holding, and what is its core interest?",
  "Senior user: ensuring the products deliver the benefits the business expects in use",
  [
    "Project executive: funding the investment from retail profits",
    "Senior supplier: providing the bakers and ovens for delivery",
    "Project assurance: checking the board's decisions independently",
  ],
  "The senior user speaks for those who will use and benefit from the products — specifying needs, confirming fitness for purpose and owning benefit realisation in use.",
);

mc(
  "Theme: Organisation",
  "Who should provide independent project assurance on the refit's quality criteria, and why?",
  "Assurance appointed by the board, separate from Sam's delivery team, to check interests objectively",
  [
    "Sam alone, because the project manager knows the criteria best",
    "Dev, because the builder's reputation guarantees the work",
    "Priya, because the external auditor already visits the site",
  ],
  "Assurance must be independent of delivery: the board appoints it to check on behalf of business, user and supplier interests. Self-assurance or supplier assurance is not independent, and an external auditor audits accreditation, not the project.",
);

mc(
  "Theme: Organisation",
  "Sam delegates day-to-day supervision of trial bakes to a team manager with a defined work package and tolerance. Which organisation practice is this?",
  "Delegating delivery through work packages while retaining accountability at project level",
  [
    "Transferring accountability, because the team manager now owns the stage",
    "Tailoring away the project manager role for stage three",
    "Manage by exception at board level, because tolerances moved down two levels",
  ],
  "Work packages delegate authority for a defined slice of work with its own tolerances; accountability for the stage stays with the project manager and board. Delegation is not abdication.",
);

two(
  "Theme: Organisation",
  "Which two statements about the project board on this project are correct?",
  [
    "It represents business, user and supplier interests in one forum",
    "It can delegate assurance activities but remains accountable for the project's direction",
    "It must meet weekly regardless of stage tolerances",
    "It is chaired by the project manager to keep decisions fast",
  ],
  [1, 2],
  "The board unites the three interests and stays accountable even when it delegates checks. Cadence follows control needs, not a fixed weekly rule, and the executive — not the project manager — chairs it.",
);

mc(
  "Theme: Organisation",
  "Kit's developers report to Sam for portal work but to Oakline's director for standards and resourcing. What does this illustrate?",
  "A supplier team working within the project's management structure while retaining its own line management",
  [
    "A breach of defined roles, because two reporting lines are never allowed",
    "Manage by stages, because supplier work forms its own stage",
    "Project assurance, because the director checks Sam's decisions",
  ],
  "Supplier staff commonly keep their employer's line management while taking day-to-day direction through the project's structure — the roles define the project-side responsibilities clearly.",
);

mc(
  "Theme: Organisation",
  "The board wants a single page naming who decides what on cost, quality and scope. Which product provides this?",
  "The project management team structure with role descriptions and delegated authorities",
  [
    "The risk register, because decisions follow risks",
    "The benefits management approach, because money decisions are benefits decisions",
    "The daily log, because decisions are recorded as they happen",
  ],
  "Decision rights live in the organisation's team structure and role descriptions: who approves, who advises, who is informed. Registers and logs record outcomes, not authority.",
);

two(
  "Theme: Organisation",
  "Which two responsibilities belong to project support on this project?",
  [
    "Maintaining configuration records for product versions such as portal releases",
    "Providing administrative support to boards, including collating highlight reports",
    "Approving stage tolerances on behalf of the board",
    "Owning the business case forecast model",
  ],
  [1, 2],
  "Project support handles administration and configuration records. Tolerances are the board's to set, and the forecast model belongs to the benefits lead under the executive's ownership.",
);

// ---------------------------------------------------------------------------
// Theme: Quality
// ---------------------------------------------------------------------------

mc(
  "Theme: Quality",
  "The 800g ±40g loaf weight is checked on every trial batch and logged. Which quality practice is this?",
  "Quality control: inspecting products against agreed acceptance criteria and recording results",
  [
    "Quality planning: defining the weight tolerance in the product description",
    "Quality assurance: auditing whether the checking process itself is followed",
    "Configuration management: versioning the recipe card",
  ],
  "Control is the inspection activity against criteria; planning sets the criteria, and assurance checks that the management system is being followed. Recording the weight results is control evidence.",
);

mc(
  "Theme: Quality",
  "Where should the loaf-weight tolerance and the 98% on-time target be recorded so everyone checks the same standard?",
  "In each product's project product description, with the quality register tracking checks and concessions",
  [
    "In the daily log, because quality observations are informal notes",
    "In the risk register, because failed batches are risks",
    "In the stage plan only, because quality is a scheduling matter",
  ],
  "Acceptance criteria live in product descriptions; the quality register records planned checks, results and any concessions. Logs and registers for risks serve other purposes.",
);

mc(
  "Theme: Quality",
  "The morning-goods batch that failed chiller calibration was logged as an issue with the supplier engineer booked. If Fern & Flour decided to ship slightly under-weight loaves to keep Northgate happy, what would that decision be?",
  "A concession: a documented, authorised deviation from the acceptance criteria",
  [
    "A corrective action, because shipping fixes the delivery problem",
    "An acceptance criterion update, because criteria follow customer wishes",
    "A quality assurance finding, because the auditor will review it",
  ],
  "Shipping outside agreed criteria is only legitimate as a formal concession, authorised by the right level and recorded. Silently changing criteria to match output inverts quality control.",
);

two(
  "Theme: Quality",
  "Which two statements about quality on this project are correct?",
  [
    "Accreditation is a must-meet criterion: no wholesale tray leaves before the audit passes",
    "Quality assurance reviews whether the quality management approach is being followed",
    "Quality control is complete once the ovens are commissioned",
    "The external auditor sets the project's internal acceptance criteria",
  ],
  [1, 2],
  "Accreditation gates shipment, and assurance checks process adherence. Control continues for every product through trial bakes and beyond, and internal criteria are the project's own — the auditor audits accreditation, not them.",
);

match(
  "Theme: Quality",
  "Match each quality activity to its practice.",
  [
    "Writing the portal's acceptance criteria with Kit before build",
    "Weighing trial loaves and logging results against 800g ±40g",
    "Board-appointed reviewer checking that quality records exist and checks happened",
  ],
  [
    "Quality planning",
    "Quality control",
    "Quality assurance",
    "Configuration management",
    "Concession handling",
  ],
  [0, 1, 2],
  "Defining criteria is planning, inspecting is control, and independent checking of the system is assurance. Configuration tracks versions; concessions authorise deviations.",
);

mc(
  "Theme: Quality",
  "The recipe card version used at Headingley differs from the Kirkstall trial version. Which practice prevents bakers using the wrong one?",
  "Configuration management: identifying and controlling product and document versions",
  [
    "Quality assurance, because version errors are process failures",
    "Issue management, because a wrong recipe is an issue",
    "Change control, because recipes change through change requests",
  ],
  "Version identification and control is configuration management's job: the right baseline is available at the point of use. Issues and changes handle events, not version truth.",
);

// ---------------------------------------------------------------------------
// Theme: Plans
// ---------------------------------------------------------------------------

mc(
  "Theme: Plans",
  "Sam builds the stage three plan from the products to be delivered — portal release, accredited kitchen, trained team — then sequences activities. Which planning technique is this?",
  "Product-based planning: define products, then the activities and dependencies that create them",
  [
    "Rolling-wave planning only, because detail appears late",
    "Critical-path analysis, because sequencing comes first",
    "Timebox planning, because trial bakes are iterative",
  ],
  "Starting from products and their acceptance criteria, then deriving activities and dependencies, is product-based planning — the PRINCE2 default technique.",
);

mc(
  "Theme: Plans",
  "How much detail should the stage four plan carry when stage two is being approved?",
  "Stage four stays at outline level in the project plan; detail is added when that stage is authorised",
  [
    "Full task-level detail now, so the board can approve everything once",
    "No plan at all until stage three closes",
    "Detail only for accreditation, because the audit date is fixed",
  ],
  "Plans are layered: the project plan outlines later stages, and stage plans are detailed just before authorisation. Approving everything upfront defeats manage by stages.",
);

mc(
  "Theme: Plans",
  "The no-noisy-work window from 30 November to 4 January shapes the refit sequence. In plan terms, what is this?",
  "A constraint that the plan must respect, recorded as a planning assumption or constraint",
  [
    "A risk, because Christmas trade might overrun",
    "A tolerance, because the board set the window",
    "A dependency on Dev's resource calendar",
  ],
  "Fixed external limits are constraints the plan works around; they are not risks (uncertain events) nor tolerances (permitted variance). Recording them keeps the schedule honest.",
);

two(
  "Theme: Plans",
  "Which two statements about tolerances and plans on this project are correct?",
  [
    "Stage two's ±£4,000 and ±1 week were set by the board at the stage boundary",
    "If Sam forecasts breaching a stage tolerance, an exception report goes to the board",
    "Tolerances are set by the project manager to motivate the team",
    "The project plan replaces the need for stage plans once approved",
  ],
  [1, 2],
  "The board sets stage tolerances when authorising a stage, and forecast breach triggers exception. Tolerances are delegated authority, not motivation tools, and stage plans remain necessary control layers.",
);

mc(
  "Theme: Plans",
  "Trial bakes repeat weekly until consistent, with each bake reviewed before the next is scheduled. Which planning approach suits this best?",
  "Timeboxing: fixed periods with agreed deliverables and review points inside the stage",
  [
    "A single fixed sequence plan, because bakes must follow the recipe order",
    "No plan, because iterative work cannot be planned",
    "Critical-path only, because bakes determine go-live",
  ],
  "Iterative delivery fits timeboxes: a fixed window, agreed output per iteration and review gates. It is still planned — just in increments rather than one rigid sequence.",
);

mc(
  "Theme: Plans",
  "Which plan level answers 'how will stage three be delivered, by whom, and within what tolerances'?",
  "The stage plan, approved by the board at the stage two boundary",
  [
    "The project plan, because it covers all four stages",
    "The team plan for trial bakes, because delivery is team work",
    "The benefits management approach, because delivery serves benefits",
  ],
  "Stage plans carry the delivery detail — products, activities, resources, tolerances — for one management stage, authorised by the board at the boundary.",
);

// ---------------------------------------------------------------------------
// Theme: Risk
// ---------------------------------------------------------------------------

mc(
  "Theme: Risk",
  "The Manchester-supplier fallback if Fern & Flour misses go-live is best described as what, and how should it be managed?",
  "A threat to the benefits case, recorded in the risk register with probability, impact and a response",
  [
    "An issue, because Northgate has already stated its alternative",
    "An assumption, because Northgate's loyalty is presumed",
    "A constraint, because the contract fixes the outcome",
  ],
  "The fallback is uncertain until it happens — a threat to benefit realisation — so it belongs in the risk register with an owned response. Stated alternatives are not yet events.",
);

mc(
  "Theme: Risk",
  "Sam books the engineer visit before the chiller fails again, accepting a small cost to reduce the chance of audit delay. Which risk response is this?",
  "Reduce: acting to lower probability or impact of the threat",
  [
    "Avoid: removing the chiller from scope",
    "Transfer: making the supplier carry the audit risk contractually",
    "Accept: doing nothing and holding contingency",
  ],
  "Preventive maintenance to cut failure likelihood is a reduce response. Avoidance removes the source, transfer shifts ownership, acceptance takes no preventive action.",
);

mc(
  "Theme: Risk",
  "Nadia's vans could be delivered early if Kirkham's production slot frees up — a possible upside. How should Sam treat this?",
  "As an opportunity: assess it and plan a response to exploit or enhance it if worthwhile",
  [
    "As a risk to be avoided, because early delivery disrupts the refit",
    "As an issue, because delivery dates are contractual",
    "Ignore it, because opportunities are not managed in PRINCE2",
  ],
  "PRINCE2 manages upside as opportunities with responses such as exploit, enhance or share. Early delivery is only disruptive if unplanned — assessing it is the point.",
);

two(
  "Theme: Risk",
  "Which two statements about the risk management approach on this project are correct?",
  [
    "It defines how risks are identified, assessed and controlled, including scales and timing",
    "It names risk owners so each registered risk has someone accountable for its response",
    "It replaces the risk register once risks are assessed",
    "It is written by the external auditor to satisfy accreditation",
  ],
  [1, 2],
  "The approach sets the method and ownership framework; the register holds the live risks. The approach never replaces the register, and it is the project's own document, not the auditor's.",
);

match(
  "Theme: Risk",
  "Match each response to its risk type.",
  [
    "Holding a named backup auditor date in case Priya's slot moves",
    "Insuring the refit against fire damage during works",
    "Dropping the shopfront idea entirely to remove weather exposure",
  ],
  [
    "Prepare a contingency (threat)",
    "Transfer (threat)",
    "Avoid (threat)",
    "Exploit (opportunity)",
    "Share (opportunity)",
  ],
  [0, 1, 2],
  "A fallback plan is contingency, insurance transfers financial impact, and removing the source avoids the threat. Exploit and share apply to opportunities, which these are not.",
);

mc(
  "Theme: Risk",
  "After the gas overrun, Ruth re-scores the 'further services overrun' risk as more likely. What should happen to the risk register?",
  "Update probability, impact, exposure and the response adequacy, and re-report to the board if exposure changes materially",
  [
    "Close the risk, because the overrun has already happened",
    "Leave it unchanged, because registers are baselined at initiation",
    "Move it to the issue log and delete the risk entry",
  ],
  "A risk that has not occurred stays a risk; its assessment is refreshed as evidence arrives. The realised overrun is separate cost performance, not a reason to close forward-looking exposure.",
);

// ---------------------------------------------------------------------------
// Theme: Change
// ---------------------------------------------------------------------------

mc(
  "Theme: Change",
  "Northgate's 1,600-loaf request is logged as a change request with an impact assessment due Monday. What should the assessment cover before any decision?",
  "Impact on cost, time, risk, quality and the business case, with options including doing nothing",
  [
    "Only the chiller capacity, because that is the physical constraint",
    "Only cost, because the change budget covers spend",
    "A recommendation to approve, because the customer is key",
  ],
  "Change assessment is holistic: every control target plus the case, with options. Single-factor assessment hides trade-offs the decision-maker must see.",
);

mc(
  "Theme: Change",
  "Who should decide Northgate's volume change, given the £6,000 change budget sits with the executive?",
  "The board or executive within delegated authority, based on the assessed impact against tolerances",
  [
    "Sam alone, because change requests are project manager work",
    "Northgate, because it is their contract request",
    "Dev and Kit jointly, because suppliers deliver the change",
  ],
  "Change authority follows delegated budgets and tolerances: here the executive holds the change budget, so material changes rise to the executive or the board. Customers request; the project decides.",
);

mc(
  "Theme: Change",
  "The blast chiller's calibration drift was found in trial bakes and logged with an engineer visit booked. Why is this an issue rather than a change request?",
  "It is a current deviation from expectation already happening, not a proposed alteration to baseline",
  [
    "Because issues are always supplier-caused",
    "Because change requests require customer origin",
    "Because the quality register cannot hold technical faults",
  ],
  "Issues are matters already occurring that affect objectives — faults, queries, conflicts. Changes are proposed baseline alterations. Origin does not define the category; nature does.",
);

two(
  "Theme: Change",
  "Which two statements about the change budget on this project are correct?",
  [
    "It is held by the executive and funds approved changes without re-baselining the stage cost tolerance",
    "Spend from it is recorded against the change, keeping the baseline plan's variance meaningful",
    "It can silently absorb any overrun, including the gas upgrade",
    "It is part of the £18,000 contingency reserve",
  ],
  [1, 2],
  "A change budget ring-fences money for approved changes so baselines stay clean. Overruns draw on contingency by a separate decision — as the gas upgrade did — and the two reserves are distinct.",
);

mc(
  "Theme: Change",
  "Kit proposes a better portal login mid-build that adds two days. Sam rejects it to protect the audit-critical path. Which change principle applies?",
  "Every change is assessed against project objectives; 'no' is a valid, recorded outcome",
  [
    "All supplier proposals must be accepted to keep goodwill",
    "Changes inside a stage need no assessment",
    "Rejections must be escalated to the board in every case",
  ],
  "Change control exists to protect objectives: assessed proposals may be approved, deferred or rejected, and the decision with reasons is recorded. Not every rejection needs escalation.",
);

match(
  "Theme: Change",
  "Classify each event as a change request, an issue or a risk.",
  [
    "Northgate asks for 1,600 loaves a week instead of 1,200",
    "Trial-bake batch fails chiller calibration",
    "The chiller supplier warns that delivery may slip by a week",
  ],
  [
    "Change request",
    "Issue",
    "Risk",
    "Lesson",
    "Exception report",
  ],
  [0, 1, 2],
  "A proposed alteration to an agreed baseline is a change request; an event that has already happened and needs a response is an issue; an uncertain future event that would matter if it occurred is a risk. Lessons and exception reports are records and escalations, not classifications of events.",
);

// ---------------------------------------------------------------------------
// Theme: Progress
// ---------------------------------------------------------------------------

mc(
  "Theme: Progress",
  "Sam sends Tom a short weekly summary of stage position, forecast and exceptions. Which progress product is this?",
  "Highlight report: time-driven progress to the board within delegated authority",
  [
    "Checkpoint report: team-level progress to the project manager",
    "Exception report: raised only on forecast tolerance breach",
    "End stage report: produced at stage close",
  ],
  "Highlight reports are the routine time-driven upward report. Checkpoints flow from teams to the project manager; exceptions and end-stage reports are event-driven.",
);

mc(
  "Theme: Progress",
  "The team manager for trial bakes reports daily output to Sam against the work package tolerance. Which product is this?",
  "Checkpoint report: work package progress to the project manager",
  [
    "Highlight report: board-level summary",
    "Daily log entry: informal notes only",
    "Lessons log entry: experience capture",
  ],
  "Checkpoint reports give the project manager work-package status against tolerance — the layer below highlight reporting.",
);

mc(
  "Theme: Progress",
  "Stage two closed two days late with the gas overrun absorbed from contingency. What must the end stage report provide to the board?",
  "Actual performance against the stage plan, updates to project-level forecasts, and lessons for the next stage",
  [
    "Only the variance figures, because forecasts belong to the next stage plan",
    "A new business case, because any variance reopens justification",
    "The quality register, because quality closes the stage",
  ],
  "End stage reports close the loop: what happened, what it means for project forecasts, and what to carry forward. They inform — not replace — the business case review.",
);

two(
  "Theme: Progress",
  "Which two are event-driven controls on this project?",
  [
    "An exception report when the audit-date threat forecasts breaching stage tolerance",
    "A board decision at the stage two boundary to authorise stage three",
    "Sam's weekly highlight report to Tom",
    "The daily checkpoint rhythm during trial bakes",
  ],
  [1, 2],
  "Exceptions and boundary authorisations happen when triggered; highlight and checkpoint reports run on a time-driven cadence.",
);

mc(
  "Theme: Progress",
  "Tom wants boards 'short'. Which progress mechanism lets Tom keep them short without losing control?",
  "Delegated tolerances with exception reporting: the board intervenes on forecast breach, not routine detail",
  [
    "Skipping highlight reports entirely",
    "Reading the daily log in person each morning",
    "Approving every work package personally",
  ],
  "Manage by exception is what makes short boards possible: routine progress flows in highlights, and board time concentrates on decisions and exceptions.",
);

match(
  "Theme: Progress",
  "Match each report to its producer and audience.",
  [
    "Highlight report",
    "Checkpoint report",
    "Exception report",
  ],
  [
    "Project manager to board, time-driven",
    "Team manager to project manager, time-driven",
    "Project manager to board, on forecast breach",
    "Board to project manager, on authorisation",
    "Team manager to board, on request",
  ],
  [0, 1, 2],
  "Highlights flow manager-to-board on cadence, checkpoints team-to-manager on cadence, and exceptions manager-to-board when tolerances forecast breach. The board does not receive team reports directly.",
);

// ---------------------------------------------------------------------------
// Process: Starting Up a Project
// ---------------------------------------------------------------------------

mc(
  "Process: Starting Up a Project",
  "Before any refit money was committed, Tom's team produced a project brief with an outline business case and named the project manager and executive. Which process does this describe, and why does it stop there?",
  "Starting Up a Project: enough information to decide whether initiation is worthwhile, without full planning",
  [
    "Initiating a Project, because the brief contains the business case",
    "Directing a Project, because the board approved the team",
    "Controlling a Stage, because the brief set the first stage controls",
  ],
  "Starting Up is deliberately lightweight — viability, brief, appointments, stage plan for initiation — so the board can decide whether to invest in a full initiation.",
);

mc(
  "Process: Starting Up a Project",
  "The stage plan produced during Starting Up covers which stage of Fern & Flour's project?",
  "The initiation stage only, so the board controls what detailed planning is funded",
  [
    "All four stages, because the project plan is baselined early",
    "Stage one, because refit work starts immediately",
    "No stage, because plans belong to Initiating a Project",
  ],
  "The stage plan for initiation scopes and costs the planning work itself. Delivery stages are planned later, layer by layer.",
);

two(
  "Process: Starting Up a Project",
  "Which two products are outputs of Starting Up a Project for this project?",
  [
    "Appointment of the executive and project manager",
    "The project brief with outline business case and approach outline",
    "The fully costed stage three plan",
    "The signed contract with Dev for the refit",
  ],
  [1, 2],
  "Starting Up appoints leadership and produces the brief. Delivery-stage plans and supplier contracts come later, after authorisation.",
);

mc(
  "Process: Starting Up a Project",
  "Why did the outline business case at Starting Up not need Ruth's full financial model?",
  "It only needs enough justification to decide whether initiation is viable; detail is developed during Initiating",
  [
    "Because outline cases never contain financials",
    "Because the board trusts the executive's verbal summary",
    "Because financial modelling is the supplier's responsibility",
  ],
  "Proportionate effort: an outline case shows plausible justification. Initiating a Project then builds the detailed business case the board approves.",
);

// ---------------------------------------------------------------------------
// Process: Directing a Project
// ---------------------------------------------------------------------------

mc(
  "Process: Directing a Project",
  "Tom authorises the initiation stage, then each delivery stage at its boundary, and rules on Sam's exception for the gas upgrade. What does this show about Directing a Project?",
  "It is exercised continuously from Starting Up to closure through defined decision points, not by day-to-day involvement",
  [
    "It ends once initiation is authorised, because delivery runs itself",
    "It requires the board to approve every work package",
    "It is delegated to the project manager between boundaries",
  ],
  "The board directs through authorisations, exception decisions and stage-boundary choices. Continuity means the decision rights never lapse — not that the board manages daily.",
);

mc(
  "Process: Directing a Project",
  "Sam's exception report on the gas upgrade gave Tom options with a recommendation and impact. Which Directing decision point was Tom exercising?",
  "Dealing with project-level issues and exceptions raised to the board",
  [
    "Authorising the next stage, because the upgrade crosses stages",
    "Authorising project closure, because the stage ended early",
    "Approving the work package, because Dev requested the change",
  ],
  "Exception handling is its own decision point within Directing. Stage authorisation happens at boundaries; closure ends the project.",
);

two(
  "Process: Directing a Project",
  "Which two decisions belong to the board under Directing a Project on this project?",
  [
    "Authorising each delivery stage against the updated business case",
    "Deciding whether to accept or reject the project's early closure proposal",
    "Choosing which supplier installs the chiller",
    "Setting the daily trial-bake schedule",
  ],
  [1, 2],
  "Stage authorisation and premature-closure decisions are board-level. Supplier selection and delivery scheduling sit with the project manager and teams.",
);

mc(
  "Process: Directing a Project",
  "At the stage two boundary the board sees the end stage report, updated business case and next stage plan before authorising stage three. Why all three together?",
  "Authorisation requires evidence of past performance, continued justification and a controlled plan for what comes next",
  [
    "Because the auditor requires all documents before any work",
    "Because the end stage report alone cannot show the next plan",
    "Because the business case is only reviewed at closure otherwise",
  ],
  "The boundary decision is composite: what happened, whether the case still holds, and what is being committed. Any one alone leaves the board under-informed.",
);

// ---------------------------------------------------------------------------
// Process: Initiating a Project
// ---------------------------------------------------------------------------

mc(
  "Process: Initiating a Project",
  "The project initiation documentation for Fern & Flour bundles the detailed business case, project plan, and the risk, quality, change, communication and benefits management approaches. What is the purpose of assembling them this way?",
  "To give the board a complete, consistent management baseline to authorise before delivery stages begin",
  [
    "To satisfy the accreditation auditor's document checklist",
    "Because Initiating only produces paperwork with no decisions attached",
    "To replace the project brief with a longer version",
  ],
  "The PID is the baseline against which the project is directed and controlled. Its value is coherence between justification, plan and controls — not volume or audit theatre.",
);

mc(
  "Process: Initiating a Project",
  "The benefits management approach defines who owns each benefit and when it is measured after go-live. Who owns benefit realisation once the project closes?",
  "The senior user or business owner named in the approach — here Fern and Ruth for wholesale revenue and payback",
  [
    "The project manager, until the benefits are achieved",
    "The external auditor, who verifies each benefit claim",
    "The board collectively, because they approved the business case",
  ],
  "Benefits outlive the project, so a business-side owner carries them. The project's role is to define, enable and hand over measurement, not to realise benefits itself.",
);

two(
  "Process: Initiating a Project",
  "Which two statements about the project plan produced during Initiating are correct?",
  [
    "It is built product-based, from the products to be delivered across all stages",
    "It defines stage-level tolerances that the board delegates at authorisation",
    "It contains full task-level detail for stages three and four",
    "It is frozen at initiation and never updated",
  ],
  [1, 2],
  "The project plan is product-based and sets tolerance expectations; later stages stay at outline detail and the plan is re-baselined as stages progress and exceptions are resolved.",
);

mc(
  "Process: Initiating a Project",
  "Why did Sam set up the stage controls, reporting rhythm and quality approach during Initiating rather than waiting for stage one?",
  "Controls must be in place before delivery begins, so stage one starts inside an agreed management framework",
  [
    "Because Initiating must consume the full initiation budget",
    "Because the board requires controls only during exceptions",
    "Because quality approaches are supplier deliverables",
  ],
  "Initiating builds the control machinery — tolerances, reports, registers, approaches — so the first delivery stage operates under management from day one.",
);

// ---------------------------------------------------------------------------
// Process: Controlling a Stage
// ---------------------------------------------------------------------------

mc(
  "Process: Controlling a Stage",
  "During the refit stage Sam authorises work packages, reviews checkpoint reports, captures issues in registers and keeps the stage within ±£4,000 and ±1 week. Which purpose of Controlling a Stage does this describe?",
  "Day-to-day control: assign, monitor and deal with problems while keeping the stage within tolerance",
  [
    "Authorising delivery, because only the board can authorise work",
    "Stage boundary management, because tolerances are boundary matters",
    "Product delivery, because work packages are products",
  ],
  "Controlling a Stage is the project manager's operational loop. Board authorisation belongs to Directing; products are delivered under Delivering a Product.",
);

mc(
  "Process: Controlling a Stage",
  "The trial-bake team reports weekly output against its work package tolerance. What should Sam do with a checkpoint showing consistent under-performance?",
  "Deal with it at project level: support, re-plan the package within tolerance, or escalate by exception if the stage forecast breaches",
  [
    "Forward it to the board immediately, because performance is a board matter",
    "Record it in the daily log and wait for the stage end report",
    "Change the work package tolerance to match actual performance",
  ],
  "Project managers act within delegated authority first; only forecast tolerance breach rises as an exception. Adjusting tolerance downward to hide performance inverts control.",
);

two(
  "Process: Controlling a Stage",
  "Which two activities are part of Controlling a Stage on this project?",
  [
    "Approving and monitoring work packages against their tolerances",
    "Capturing issues and risks in registers and acting on them",
    "Authorising stage three at the boundary",
    "Producing the end project report at closure",
  ],
  [1, 2],
  "Work package control and register management are stage-level. Stage authorisation is Directing; the end project report belongs to Closing a Project.",
);

mc(
  "Process: Controlling a Stage",
  "Why are work package tolerances important to Sam's control of the trial bakes?",
  "They let the team operate freely within agreed limits, so Sam intervenes only on exception",
  [
    "They replace checkpoint reporting for small teams",
    "They allow the team to approve changes to acceptance criteria",
    "They fix the recipe so quality control is unnecessary",
  ],
  "Tolerances are delegated freedom within a range: routine variation is the team's, breach is the project manager's. Reporting continues regardless, and criteria stay controlled.",
);

// ---------------------------------------------------------------------------
// Process: Delivering a Product
// ---------------------------------------------------------------------------

mc(
  "Process: Delivering a Product",
  "Sam asks Kit's team to confirm they can achieve the portal release date before issuing the work package. Which step of Delivering a Product is this?",
  "Accepting the work package only after confirming delivery capability, resources and plan",
  [
    "Producing the product, because the portal is being built",
    "Delivering the completed work package back to the project",
    "Controlling a Stage, because dates are stage tolerances",
  ],
  "Acceptance is a negotiated commitment: the team checks feasibility before agreeing. Building and handing back are later steps within the same process.",
);

mc(
  "Process: Delivering a Product",
  "Before the refit work package closes, Dev confirms the kitchen passed its acceptance criteria and quality records are complete. Why does this confirmation matter to Sam?",
  "It evidences that the product meets approved criteria, allowing the work package to be delivered back and the stage to progress",
  [
    "It lets Dev invoice immediately upon confirmation",
    "It replaces the board's stage boundary review",
    "It closes the associated risks automatically",
  ],
  "Delivering back requires quality evidence — criteria met, records complete. Commercial and governance steps (payment, boundary, risk closure) follow separately.",
);

two(
  "Process: Delivering a Product",
  "Which two statements about work packages on this project are correct?",
  [
    "Each work package defines products, tolerances, constraints and reporting requirements",
    "The team manager reports progress via checkpoints, not by re-approving acceptance criteria",
    "Work packages are issued directly by the board to suppliers",
    "A work package can silently expand scope if the team has capacity",
  ],
  [1, 2],
  "Work packages are explicit contracts with tolerances and reporting; teams execute and report within them. They are issued by the project manager, and scope changes need formal change control.",
);

mc(
  "Process: Delivering a Product",
  "Kit's portal team wants to add a live chat feature while building the agreed scope. What must happen under Delivering a Product?",
  "The change goes through change control; the work package cannot be altered by the team unilaterally",
  [
    "Sam approves it verbally to keep momentum",
    "Kit adds it, because suppliers own their product detail",
    "It is deferred automatically to the next stage",
  ],
  "Work package scope is baselined at acceptance. Additions — however sensible — are change requests assessed and authorised at project level.",
);

// ---------------------------------------------------------------------------
// Process: Managing a Stage Boundary
// ---------------------------------------------------------------------------

mc(
  "Process: Managing a Stage Boundary",
  "At the stage two boundary Sam provides the end stage report, updated plan and business case review, and proposes the stage three plan. What is the purpose of this bundle?",
  "To give the board the evidence to decide whether continued business justification exists and whether to authorise the next stage",
  [
    "To close the project if any variance occurred in the stage",
    "To transfer control of the project to the senior user",
    "To satisfy the auditor's mid-project checkpoint",
  ],
  "Boundary management packages past performance, current justification and future commitment into one decision point for the board.",
);

mc(
  "Process: Managing a Stage Boundary",
  "Ruth updates the payback forecast at every boundary, and at stage two it worsens but stays within Tom's limit. What should the board's boundary review conclude?",
  "Continue, because justification is reassessed on current numbers and remains viable within limits",
  [
    "Stop, because any worsening forecast ends justification",
    "Continue without review, because the limit was not breached",
    "Delegate the decision to Sam, because forecasting is project work",
  ],
  "Continued justification is a living test, not a one-off gate: the board weighs updated numbers against limits. Neither blind continuation nor reflex stopping applies.",
);

two(
  "Process: Managing a Stage Boundary",
  "Which two activities happen at the stage two boundary on this project?",
  [
    "Review of the business case and risk position against current forecasts",
    "Authorisation of the stage three plan with its tolerances",
    "Signing the wholesale contract with Northgate",
    "Closing the project and measuring realised benefits",
  ],
  [1, 2],
  "Boundary reviews reassess justification and authorise the next stage. Contracts are delivery work; closure and benefits measurement come after the final stage.",
);

mc(
  "Process: Managing a Stage Boundary",
  "Why is the boundary review of Fern & Flour's project staged rather than a single initiation approval?",
  "Manage by stages commits funds incrementally, so each stage must re-earn authorisation on current evidence",
  [
    "Because the board distrusts the project manager's forecasts",
    "Because stage plans are too small to approve together",
    "Because suppliers require stage-by-stage contracts",
  ],
  "Staged commitment is the principle of manage by stages in practice: authority is refreshed, not assumed. Trust, plan size and contracts are not the drivers.",
);

// ---------------------------------------------------------------------------
// Process: Closing
// ---------------------------------------------------------------------------

mc(
  "Process: Closing",
  "After go-live, Sam produces the end project report, hands the operating kitchen to Fern's team with agreed follow-on actions, and releases resources. Which process is completing?",
  "Closing a Project: confirm handover, evaluate the project and release it in a controlled way",
  [
    "Managing a Stage Boundary, because the final stage ended",
    "Controlling a Stage, because resources are still assigned",
    "Directing a Project, because the board approves closure",
  ],
  "The final boundary authorises closure, but the closure process itself — handover, evaluation, release, lessons — is Closing a Project.",
);

mc(
  "Process: Closing",
  "The wholesale revenue benefit will be measured by Ruth six months after go-live, once the project team has disbanded. How is this handled at closure?",
  "Benefit ownership and measurement are formally transferred to the business, with reviews scheduled post-project",
  [
    "The project stays open until the benefit is measured",
    "Sam keeps responsibility because Sam wrote the benefits approach",
    "Benefits are written off if the project closes early",
  ],
  "Projects close on time; benefits live on in business ownership. Closure transfers the measurement duty and diary, rather than extending the project.",
);

two(
  "Process: Closing",
  "Which two are required elements of controlled closure for Fern & Flour?",
  [
    "Confirming products were accepted and handed over to operations",
    "Capturing lessons so future projects learn from this experience",
    "Measuring all benefits before the project can close",
    "Re-approving the business case at closure",
  ],
  [1, 2],
  "Handover confirmation and lessons are closure essentials. Benefits are mostly measured after closure by the business, and the business case is not re-approved once delivery ends.",
);

mc(
  "Process: Closing",
  "Sam's end project report compares actual cost and time against the approved plan and records what the project delivered. Who uses it, and for what?",
  "The board accepts it to confirm controlled closure, and the business uses it to inform benefit tracking and future projects",
  [
    "Only the auditor, as part of accreditation evidence",
    "Only the suppliers, to close their contracts",
    "No one, because the end stage report already closed everything",
  ],
  "The end project report is the closure evidence for the board and the organisational memory for the business — distinct from stage-level reporting.",
);

mc(
  "Process: Closing",
  "Which situation would trigger premature rather than planned closure for this project?",
  "The board concluding at a boundary that continued investment is no longer justified",
  [
    "Dev finishing the refit a week early",
    "Northgate reducing its first-month order",
    "Priya scheduling the audit later than planned",
  ],
  "Premature closure follows a justification failure — the case no longer holds. Schedule variance, demand fluctuation or audit timing are managed within the project, not ends of it.",
);

// ---------------------------------------------------------------------------
// Processes (additional scenario items)
// ---------------------------------------------------------------------------

mc(
  "Process: Starting Up a Project",
  "Before the project brief was written, Sam reviewed the lessons from the York shop fit-out and asked Dev what had gone wrong on the Headingley build. Why does this belong in Starting Up a Project?",
  "Previous lessons are captured at the outset so they can shape the brief, the approach and the initiation stage plan",
  [
    "It is premature, because lessons are only gathered during Closing a Project",
    "Lessons are reviewed at the start so the board can skip initiation on a familiar type of project",
    "It belongs here because the senior supplier must approve the project brief before it goes to the board",
  ],
  "Starting Up a Project deliberately looks back before looking forward: lessons from similar projects are sought so the brief and initiation plan avoid known mistakes. Closing a Project records lessons for future projects, but it is not the only point they are used. Familiarity never removes initiation, and the brief is the executive's product, not something the senior supplier signs off.",
);

mc(
  "Process: Directing a Project",
  "On Wednesday Tom phones Sam: Northgate's request for 1,600 loaves a week excites Tom, who wants to know whether to promise it to Northgate now. The impact assessment is not due until Monday's checkpoint. Which response best reflects Directing a Project?",
  "Tom gives ad hoc direction — no commitment to Northgate until the assessment is complete, and an early warning if it threatens tolerance — then decides formally once the evidence is in",
  [
    "Tom accepts the request on the call, because the executive owns the business case and the change budget",
    "Tom convenes a full board to authorise an additional stage for the extra volume",
    "Tom leaves the matter entirely to Sam, because the board should not communicate between stage boundaries",
  ],
  "Directing a Project includes giving ad hoc direction between formal decision points, so Tom can steer Sam without waiting for a boundary. Committing before the impact on cost, time and chiller capacity is known bypasses change control, even though Tom holds the change budget. A new stage is unwarranted for an unassessed request, and the board is not silent between boundaries.",
);

mc(
  "Process: Initiating a Project",
  "During initiation Sam records that Northgate is updated on go-live readiness at each stage boundary, that Priya receives the cleaning schedules and batch traceability evidence before 22 January, and that the board receives a weekly email report. Which initiation product holds these arrangements?",
  "The communication management approach",
  [
    "The quality management approach, because Priya's evidence concerns food safety",
    "The project plan, because the 22 January audit date is a schedule milestone",
    "The risk management approach, because missing the audit would delay go-live by six weeks",
  ],
  "The communication management approach defines who receives what information, when and how — internal reporting and external stakeholders alike. The quality management approach covers how quality is planned, controlled and assured, not who is told about it; the project plan schedules the audit but not the information flows around it. The six-week delay is a risk, but recording it does not set the reporting arrangements.",
);

mc(
  "Process: Controlling a Stage",
  "The failed batch of morning goods is recorded as an issue. Sam forecasts that re-running the trial bakes after the engineer's Thursday visit will add £1,200 and one day, and the stage still forecasts to finish within its ±£4,000 and ±1 week tolerance. What should Sam do?",
  "Take corrective action within delegated authority — re-plan the trial bakes, update the issue register and stage plan, and report it in the next weekly highlight report",
  [
    "Raise an exception report to the board, because a product has failed its quality check",
    "Raise a change request, because the morning goods did not meet the recipe card",
    "Hold the problem until the end stage report, because corrective action is decided at boundaries",
  ],
  "Controlling a Stage gives the project manager authority to deal with problems that stay inside stage tolerance: take corrective action, keep the registers and plan current, and keep the board informed through highlight reports. Exception reports are for a forecast breach, which this is not. The baseline recipe has not changed, so there is nothing to change-request, and waiting for the boundary would let the problem drift.",
);

two(
  "Process: Delivering a Product",
  "Kit's Oakline team builds the order portal in two-week cycles with daily stand-ups. Which two arrangements are consistent with managing product delivery on this project?",
  [
    "Kit may reprioritise features across the whole portal without reference to Sam, because Oakline works to a signed contract",
    "Before each cycle starts, Kit and Sam agree the work package, including the acceptance criteria for that cycle's features",
    "Completed portal features are handed straight to the board for approval, bypassing Sam",
    "Kit reports progress to Sam at the agreed checkpoint frequency, drawing on what the daily stand-ups surface",
  ],
  [2, 4],
  "The team manager accepts work packages from the project manager, agrees what will be delivered and to what criteria, and reports through checkpoints — the stand-ups can feed those reports rather than replace them. A supplier contract does not give Kit authority to reshape scope outside the work package, and completed work is handed back to the project manager, who controls the stage, rather than to the board.",
);

mc(
  "Process: Managing a Stage Boundary",
  "Suppose Monday's impact assessment shows that 1,600 loaves a week needs a second blast chiller, and the stage forecast breaches its ±£4,000 tolerance. After Sam's exception report, Tom asks for an exception plan. In which process is it produced, and what does it replace once approved?",
  "Managing a Stage Boundary; it replaces the current stage plan",
  [
    "Controlling a Stage; it is attached to the next highlight report",
    "Managing a Stage Boundary; it replaces the business case for the rest of the project",
    "Directing a Project; the board writes it and it replaces the project plan",
  ],
  "Exception plans are produced in Managing a Stage Boundary, because the board needs a re-planned stage to authorise before work continues. An exception plan replaces the plan at the level where tolerance was breached — here the stage plan — while the business case is updated, not replaced. The project manager prepares the plan; the board approves it under Directing a Project.",
);

mc(
  "Process: Closing",
  "At the handover meeting Nadia again offers Fern & Flour a depot-and-driver contract if delivery volumes double. The offer is outside the project's scope. How should Sam treat it in Closing a Project?",
  "Record it as a follow-on action recommendation for the business to consider after the project closes",
  [
    "Raise a change request so the project can add the contract before go-live",
    "Accept the offer, because it would support Northgate's on-time delivery target",
    "Leave it out of the closure records, because only accepted products are reported at closure",
  ],
  "Closing a Project hands unfinished business to the people who will own it: follow-on action recommendations capture worthwhile ideas that fall outside scope. Adding the contract now would expand scope days before a fixed go-live, and a project manager cannot commit the business to a new operating arrangement. Closure reporting covers more than accepted products — it includes open issues, risks and recommendations.",
);

match(
  "Process: Directing a Project",
  "Match each board action on the Fern & Flour project to the Directing a Project activity it represents.",
  [
    "Tom reviews the project brief and agrees to fund a short planning stage before any refit work",
    "Tom and Fern approve the project initiation documentation, committing to the project as a whole",
    "Between boundaries, Fern asks Sam to make sure trial loaves are tasted against the Headingley recipe card before any are shown to Northgate",
    "The board confirms handover to Fern's team, accepts the end project report and notifies the business that the project will end",
  ],
  [
    "Authorise initiation",
    "Authorise the project",
    "Authorise a stage or exception plan",
    "Give ad hoc direction",
    "Authorise project closure",
    "Managing a Stage Boundary",
  ],
  [0, 1, 3, 4],
  "Funding the planning work is authorising initiation; approving the PID authorises the project. Fern's mid-stage instruction is ad hoc direction from a board member. Confirming handover and the end project report authorises closure. Authorising a stage is not shown, and Managing a Stage Boundary is the project manager's process, not a board activity.",
);

export const practitionerSimulatorQuestions = bank.questions;
