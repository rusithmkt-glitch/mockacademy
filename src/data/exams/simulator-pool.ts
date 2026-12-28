import { createBank, examTopicModules } from "./build";

const { mc, two, questions } = createBank("sim", examTopicModules);

// Foundations (8)
mc(
  "Foundations",
  "PRINCE2 describes a project as a temporary organisation created for what purpose?",
  "To deliver business products according to an agreed business case",
  [
    "To run an organisation's routine, day-to-day operations more efficiently",
    "To manage a group of related programmes over several years",
    "To provide ongoing support for products already in use",
  ],
  "A project is a temporary organisation that delivers business products to an agreed business case. Routine operations and ongoing support are business as usual.",
);
mc(
  "Foundations",
  "Which statement about PRINCE2 is correct?",
  "It manages and controls the project but does not cover the specialist work",
  [
    "It includes detailed techniques for building the specialist products",
    "It is suitable only for large public-sector projects",
    "It cannot be used with iterative ways of working",
  ],
  "PRINCE2 provides the management and control around a project. The specialist work, such as baking or software development, uses its own methods. PRINCE2 works for any size or sector and with iterative delivery.",
);
mc(
  "Foundations",
  "In PRINCE2 7th edition, what are the former 'themes' now called?",
  "Practices",
  ["Principles", "Processes", "Management approaches"],
  "PRINCE2 7th edition renamed themes as practices and strategies as management approaches. The seven practices are business case, organising, plans, quality, risk, issues and progress.",
);
mc(
  "Foundations",
  "Why are the seven performance targets described as connected?",
  "Changing one, such as scope, usually affects the others",
  [
    "They are all owned and set by the project manager",
    "They are only measured once the project has closed",
    "They must all be given exactly the same tolerance",
  ],
  "The performance targets affect each other, so project decisions are trade-offs. Adding scope to the York shop, for example, is likely to raise cost and lengthen the timescale.",
);
mc(
  "Foundations",
  "Which is NOT one of the seven performance targets in PRINCE2 7th edition?",
  "Stakeholders",
  ["Sustainability", "Benefits", "Risk"],
  "The seven performance targets are benefits, cost, time, quality, scope, risk and sustainability. Stakeholders are managed through the people element, not as a performance target.",
);
mc(
  "Foundations",
  "Which delivery approach best suits a project whose requirements are expected to change as the work progresses?",
  "Iterative-incremental",
  ["Linear-sequential", "Business as usual", "Fixed-price contracting"],
  "Iterative-incremental delivery builds and refines products in repeated cycles, which suits uncertain or evolving requirements. Linear-sequential suits clear, stable requirements.",
);
two(
  "Foundations",
  "Which two are characteristics of a project?",
  ["Cross-functional", "Repeatable", "Uncertain", "Permanent"],
  [1, 3],
  "Projects are characterised by change, being temporary, cross-functional, unique and uncertain. Repeatable and permanent describe business as usual.",
);
mc(
  "Foundations",
  "What does PRINCE2 7th edition mean by project context?",
  "The setting the project works in, such as its sector and scale",
  [
    "The project's detailed schedule, resource plan and stage budgets",
    "The full list of products the project will deliver to users",
    "The terms of reference and meeting rules for the project board",
  ],
  "Project context is one of the five integrated elements. It covers the setting the project works in, and it shapes how PRINCE2 is tailored.",
);

// Principles (14)
mc(
  "Principles",
  "A project must remain desirable, viable and achievable. Which principle does this support?",
  "Ensure continued business justification",
  [
    "Focus on products",
    "Define roles, responsibilities and relationships",
    "Tailor to suit the project",
  ],
  "A business case shows the project is desirable, viable and achievable. Ensure continued business justification requires this to be true at the start and throughout.",
);
mc(
  "Principles",
  "The York project board authorises only one stage at a time, after reviewing progress at the end of each stage. Which principle is this?",
  "Manage by stages",
  ["Manage by exception", "Learn from experience", "Focus on products"],
  "Manage by stages means planning, monitoring and controlling the project one management stage at a time, with a decision point at each stage end.",
);
mc(
  "Principles",
  "Which principle was extended in PRINCE2 7th edition to include relationships?",
  "Define roles, responsibilities and relationships",
  [
    "Ensure continued business justification",
    "Learn from experience",
    "Manage by exception",
  ],
  "The 7th edition principle is define roles, responsibilities and relationships. It recognises that people need to work well together, not just know their roles.",
);
mc(
  "Principles",
  "PRINCE2 uses roles rather than job titles. What does this allow?",
  "People to hold several roles, or share one, if all duties are covered",
  [
    "Each person on the project to hold exactly one role, with no sharing",
    "Job titles to be used in place of role descriptions in the PID",
    "Roles to be left unfilled on small projects to reduce overheads",
  ],
  "Because PRINCE2 defines roles, not jobs, roles can be combined or shared to suit the project, provided all responsibilities are covered and no conflicting roles are combined.",
);
mc(
  "Principles",
  "Before the York project begins, Sam reads the notes from Fern & Flour's earlier pop-up stall project. Which principle is Sam applying?",
  "Learn from experience",
  [
    "Ensure continued business justification",
    "Focus on products",
    "Tailor to suit the project",
  ],
  "Seeking lessons from previous projects at the start is part of learn from experience. Lessons are also sought during the project and passed on at the end.",
);
mc(
  "Principles",
  "Which statement about manage by exception is correct?",
  "Each level escalates only when a tolerance is forecast to be exceeded",
  [
    "The project board receives no reports until an exception happens",
    "Only time and cost can be given tolerances",
    "The project manager sets the project tolerances",
  ],
  "Each level works within its tolerances and escalates when a breach is forecast. Regular reporting continues, tolerances can cover all seven performance targets, and project tolerances are set by the business layer.",
);
mc(
  "Principles",
  "How does the 'focus on products' principle help control scope?",
  "Agreeing what will be delivered, and to what quality, defines scope",
  [
    "It removes the need for a business case once products are agreed",
    "It lets the team start work before any products have been defined",
    "It means activities are planned first and products are agreed later",
  ],
  "Defining products first sets clear expectations about what will be delivered. This controls scope, reduces rework and makes acceptance easier.",
);
two(
  "Principles",
  "Which two statements about the PRINCE2 principles are correct?",
  [
    "They can be removed if the project is low risk.",
    "They are a set of mandatory document templates.",
    "They are universal and apply to every project.",
    "They have been proven in practice over many years.",
  ],
  [3, 4],
  "The principles are universal, apply to every PRINCE2 project and are proven in practice. They are not templates and can never be removed, though how they are applied is tailored.",
);
mc(
  "Principles",
  "The York project plan is kept at a high level, while each stage plan is produced in detail. Which principle explains this?",
  "Manage by stages",
  [
    "Manage by exception",
    "Define roles, responsibilities and relationships",
    "Ensure continued business justification",
  ],
  "Manage by stages recognises the limited planning horizon: the project plan is in outline and each stage is planned in detail when it is close.",
);
mc(
  "Principles",
  "If a project's business justification is no longer valid, what should happen?",
  "The project should change direction or be closed early",
  [
    "The project should continue so the money spent is not wasted",
    "The business case should be rewritten to match the current costs",
    "The project manager should lower quality to cut costs",
  ],
  "Under ensure continued business justification, a project that can no longer be justified should be changed so it is justified again, or closed early.",
);
mc(
  "Principles",
  "Which principle requires PRINCE2 to be adapted to the project's environment, size, complexity and risk?",
  "Tailor to suit the project",
  ["Focus on products", "Manage by exception", "Learn from experience"],
  "Tailor to suit the project means PRINCE2 is adapted to each project's context, so the method stays useful rather than bureaucratic.",
);
mc(
  "Principles",
  "When is a lesson truly learned?",
  "When it changes the way people work",
  [
    "When it is recorded in the lessons log",
    "When it is included in the end project report",
    "When the project board has read it",
  ],
  "Recording a lesson is only the start. A lesson is learned when it leads to a change in behaviour, on this project or on future ones.",
);
mc(
  "Principles",
  "The pre-order app team defines the features and acceptance tests for each release before building it. Which principle is this?",
  "Focus on products",
  ["Manage by stages", "Learn from experience", "Manage by exception"],
  "Focus on products applies to iterative work too. Detail is added as each release approaches, but products are still defined before the work to create them.",
);
mc(
  "Principles",
  "Which is a benefit of applying the 'define roles, responsibilities and relationships' principle?",
  "Everyone knows who decides, who does the work and who to consult",
  [
    "The project board no longer needs to meet",
    "Job titles can be used instead of roles",
    "Stakeholders outside the project team no longer need to be consulted",
  ],
  "Clear roles, responsibilities and relationships mean decisions are made by the right people, with business, user and supplier interests all represented.",
);

// People (10)
mc(
  "People",
  "Which statement best describes the people element of PRINCE2 7th edition?",
  "It covers how people lead, work together and adopt change",
  [
    "It is a list of every role and job title on the project, with names",
    "It replaces the organising practice and its role descriptions",
    "It applies only to the project board and the business layer",
  ],
  "Roles define who decides. The people element covers leadership, teams, stakeholders, communication, culture and change, which is how people actually work together.",
);
mc(
  "People",
  "Sam leads a team of shopfitters employed by another company and has no line authority over them. What will Sam rely on most?",
  "Leadership that builds trust and motivation",
  [
    "A contract clause allowing Sam to discipline the team",
    "The project executive managing the team directly",
    "Tighter work package tolerances",
  ],
  "Project managers often lead people they do not line-manage, so influence comes from leadership: clear direction, trust and motivation.",
);
mc(
  "People",
  "Which most helps a temporary project team to work effectively?",
  "A shared purpose, clear roles and trust",
  [
    "Avoiding any disagreement within the team",
    "Keeping the team unaware of the business case",
    "Drawing every member from one department",
  ],
  "Effective teams share a purpose, understand their roles, trust each other and have the right mix of skills. Some disagreement is normal and can be healthy.",
);
mc(
  "People",
  "Conflict appears in a newly formed York project team. What is the best approach?",
  "Bring it into the open early and resolve it constructively",
  [
    "Ignore it, because it will usually fade once the work starts",
    "Replace the people involved straight away",
    "Escalate it to the business layer",
  ],
  "Some conflict is normal as teams form. Dealing with it openly and early stops it from damaging trust and progress.",
);
mc(
  "People",
  "What is the purpose of analysing stakeholders, for example by interest and influence?",
  "To decide how to engage each stakeholder in a suitable way",
  [
    "To decide which stakeholders can be ignored for the whole project",
    "To choose the members of the project board",
    "To set the tolerances for each stage",
  ],
  "Stakeholder analysis helps plan the right level and style of engagement for each stakeholder. The analysis is revisited as stakeholders change.",
);
mc(
  "People",
  "Which management approach describes how the project will communicate with its stakeholders?",
  "Communication management approach",
  [
    "Commercial management approach",
    "Quality management approach",
    "Digital and data management approach",
  ],
  "The communication management approach records what each audience needs, when, how and from whom. It is prepared in initiation and reviewed at each stage boundary.",
);
mc(
  "People",
  "Which is good practice when a conversation leads to a decision?",
  "Confirm the decision in writing",
  [
    "Keep it verbal to save time",
    "Share it only with the project board",
    "Record it only at the end of the stage",
  ],
  "Anything that leads to a decision should be confirmed in writing, so there is a clear, shared record of what was agreed.",
);
mc(
  "People",
  "What does PRINCE2 7th edition mean by culture?",
  "The shared values, habits and unwritten rules that shape behaviour",
  [
    "The formal organisation chart showing who reports to whom",
    "The set of management products the project has chosen to use",
    "The written policies and procedures issued by the business layer",
  ],
  "Culture is how things are really done. Projects often bring different cultures together, so leaders need to understand and shape it.",
);
mc(
  "People",
  "A York team manager honestly reports a delay and is criticised in front of the whole team. What is the most likely effect?",
  "People become less willing to report bad news early",
  [
    "Future delays become much less likely to happen",
    "Progress reports become more accurate over time",
    "Tolerances become easier to set for each stage",
  ],
  "Leaders shape culture by how they respond to bad news. Punishing honesty discourages early warnings, which makes manage by exception harder.",
);
two(
  "People",
  "Which two statements about organisational change are correct?",
  [
    "Outputs create benefits as soon as they are delivered.",
    "The transition into business as usual should be planned.",
    "Resistance often comes from people's worries about the change.",
    "The supplier should lead lasting change in the business.",
  ],
  [2, 3],
  "Benefits only arise once people use the outputs, so the transition needs planning. Resistance usually comes from worry, and lasting change is led by the business, represented by the senior user.",
);

// Business case (10)
mc(
  "Business case",
  "What is the purpose of the business case practice?",
  "To help decide if the project is, and stays, desirable, viable and achievable",
  [
    "To set out the detailed schedule and the budget for each management stage",
    "To define the quality criteria and quality checks for each product",
    "To agree the contracts and payment terms with external suppliers",
  ],
  "The business case practice establishes and maintains the justification for the project, so decisions about starting, continuing or stopping are based on value.",
);
mc(
  "Business case",
  "Which of these is a benefit of the pre-order app?",
  "A 10% reduction in unsold bread",
  [
    "The pre-order app itself",
    "Customers ordering their bread the night before",
    "The date the app goes live",
  ],
  "A benefit is a measurable improvement. The app is the output, customers ordering ahead is the outcome, and less unsold bread is the benefit.",
);
mc(
  "Business case",
  "Why should a business case include a 'do nothing' option?",
  "It provides a baseline to compare the other options against",
  [
    "It must always be the option that is recommended to the board",
    "It removes the need for an investment appraisal",
    "It is required only for projects within a programme",
  ],
  "Comparing options, including doing nothing, shows whether the project gives better value than leaving things as they are.",
);
mc(
  "Business case",
  "When is the detailed business case produced?",
  "In initiating a project",
  [
    "In starting up a project",
    "In controlling a stage",
    "In closing a project",
  ],
  "The outline business case from starting up is developed into the detailed business case during initiating a project, and it becomes part of the PID.",
);
mc(
  "Business case",
  "Which is NOT normally part of a business case?",
  "The detailed work package for each team",
  [
    "Expected benefits and dis-benefits, with their timings",
    "Costs and timescale",
    "Major risks",
  ],
  "A business case covers reasons, options, benefits, dis-benefits, timescale, costs, investment appraisal and major risks. Work packages are planning and control products.",
);
mc(
  "Business case",
  "Why does each benefit need a baseline measurement?",
  "So the improvement can be measured and proved",
  [
    "So the benefit can be realised before the project closes",
    "So the project manager can set the stage tolerances",
    "So the benefit can be transferred to the supplier",
  ],
  "Without a starting measurement, there is no way to show how much things have improved. The benefits management approach records baselines and measures.",
);
mc(
  "Business case",
  "When is the business case reviewed?",
  "At stage ends, at exceptions, for major changes and at closure",
  [
    "Only once, when the project board first approves it at initiation",
    "Only at the end of the project, in closing a project",
    "Only when the project manager decides it needs updating",
  ],
  "The business case is reviewed regularly to confirm the project is still justified. Changes and risks are also judged by their effect on it.",
);
mc(
  "Business case",
  "Which role independently checks, on behalf of the project board, that the business case remains valid?",
  "Project assurance",
  ["Project support", "Team manager", "Change authority"],
  "Business assurance, part of project assurance, checks the business case independently for the project executive. The executive remains responsible for it.",
);
mc(
  "Business case",
  "How is sustainability treated in PRINCE2 7th edition?",
  "As a performance target with its own targets and tolerances",
  [
    "As an optional appendix to the end project report",
    "As the responsibility of the supplier alone",
    "As something considered only after the project closes",
  ],
  "Sustainability is one of the seven performance targets. It is planned, measured and controlled like cost or time, across the product's whole life.",
);
two(
  "Business case",
  "Which two statements about sustainability on the York project are correct?",
  [
    "It can be managed with targets and tolerances, like cost and time.",
    "It covers environmental impact only.",
    "The sustainability management approach plans how targets will be met and reported.",
    "It is assessed only once the project has closed.",
  ],
  [1, 3],
  "Sustainability has targets and tolerances and is planned through the sustainability management approach. It covers environmental, social and economic impact, throughout the project and beyond.",
);

// Organising (10)
mc(
  "Organising",
  "Why can there be only one project executive?",
  "So that one person is ultimately accountable for the project",
  [
    "So the senior user cannot attend board meetings",
    "So the project manager reports straight to the business layer instead",
    "So project assurance can be delegated",
  ],
  "PRINCE2 has a single project executive to give clear accountability. Shared accountability tends to lead to slow or unclear decisions.",
);
mc(
  "Organising",
  "Which project board role represents those who will design, develop or provide the project's products?",
  "Senior supplier",
  ["Senior user", "Project executive", "Team manager"],
  "The senior supplier represents the supplier interest and is accountable for the quality of what suppliers deliver. Team managers sit at the delivering level, not on the board.",
);
mc(
  "Organising",
  "At which level of organisation does the project manager work?",
  "Managing",
  ["Directing", "Delivering", "Business layer"],
  "The four levels are business layer, directing (project board), managing (project manager) and delivering (team managers and teams).",
);
mc(
  "Organising",
  "Which statement about project assurance is correct?",
  "It must be independent of the project manager",
  [
    "It can be delegated to the project manager",
    "It is another name for project support",
    "It is provided only by the business layer",
  ],
  "Project assurance acts for the project board and must be independent of the project manager. It cannot be delegated to the project manager and is kept separate from project support.",
);
mc(
  "Organising",
  "What is a change authority?",
  "A person or group the board lets decide on changes within agreed limits",
  [
    "The supplier who designs and builds any products that need to change",
    "The business layer team that approves the business case",
    "The project support role that keeps the issue register and logs up to date",
  ],
  "The project board can delegate change decisions to a change authority, with limits and often a change budget. Larger changes still go to the board.",
);
mc(
  "Organising",
  "Which role is responsible for administration, records and configuration management?",
  "Project support",
  ["Project assurance", "Senior supplier", "Change authority"],
  "Project support provides administration, records, tools and configuration management. It is the project manager's responsibility and can be combined with that role.",
);
mc(
  "Organising",
  "Which statement about combining roles is correct?",
  "The project manager and project support roles can be combined",
  [
    "The project executive and project manager roles can be combined",
    "The project manager can carry out project assurance",
    "Two directors can share the project executive role",
  ],
  "Project support can be held by the project manager. The executive and project manager roles cannot be combined, assurance must be independent of the project manager, and there is only one executive.",
);
mc(
  "Organising",
  "Fern & Flour's directors want one person on the York project board who is accountable for the shop's success. Who should normally be the project executive?",
  "A senior person who represents the business and can make decisions",
  [
    "Priya, because Priya will run the shop once it opens",
    "The shopfitter, because it will design and build the shop",
    "Sam, because Sam manages the project day to day",
  ],
  "The project executive represents the business interest and needs the authority to make decisions. Priya represents users, the shopfitter represents suppliers and Sam, as project manager, cannot also be the executive.",
);
mc(
  "Organising",
  "Which management approach describes how products and services will be sourced from suppliers?",
  "Commercial management approach",
  [
    "Communication management approach",
    "Benefits management approach",
    "Risk management approach",
  ],
  "The commercial management approach covers sourcing, contracts and supplier management, so that customer and supplier business reasons are aligned.",
);
mc(
  "Organising",
  "Which statement about the business layer is correct?",
  "It sits outside the project team and commissions the project",
  [
    "It is the formal PRINCE2 name for the project board",
    "It manages the project day to day on behalf of the project board",
    "It builds the specialist products for the project",
  ],
  "The business layer commissions the project, sets its tolerances and appoints the project executive, but sits outside the project management team.",
);

// Plans (8)
mc(
  "Plans",
  "Which plan is produced near the end of the previous stage?",
  "Stage plan",
  ["Project plan", "Team plan", "Exception plan"],
  "Each stage plan is produced near the end of the previous stage, in managing a stage boundary, so it uses the latest information. Exception plans are produced only when needed.",
);
mc(
  "Plans",
  "What does a product breakdown structure show?",
  "The products to be delivered, arranged in a hierarchy",
  [
    "The order in which the products will be created",
    "The activities to be done and the dependencies between them",
    "The cost of each product",
  ],
  "A product breakdown structure breaks the final product into its component products. The order of creation is shown in the product flow diagram.",
);
mc(
  "Plans",
  "What does a product flow diagram show?",
  "The sequence in which products are developed and their dependencies",
  [
    "The products arranged in a hierarchy, from the final product down",
    "The quality criteria and quality checks for each product",
    "Who is responsible for producing and approving each product",
  ],
  "A product flow diagram shows the order in which products are created and how they depend on each other. It follows the product breakdown structure.",
);
mc(
  "Plans",
  "Which statement about management stages is correct?",
  "Management stages never overlap, but delivery work can cross them",
  [
    "Management stages always match the technical phases of the work",
    "Management stages must all be the same length",
    "All delivery work must stop at every stage boundary",
  ],
  "Management stages are sequential decision points for the board. Technical work, such as a long build, can run across a stage boundary.",
);
mc(
  "Plans",
  "What does a project's budget include?",
  "The cost of the plan, plus any risk budget and change budget",
  [
    "Only the cost of the specialist work",
    "Only the cost of the current stage",
    "The cost of the plan, plus any business layer overheads",
  ],
  "The project budget covers the planned costs and any separate risk and change budgets set aside for risk responses and approved changes.",
);
mc(
  "Plans",
  "Which estimating technique uses a known rate, such as cost per square metre of shop floor, to calculate an estimate?",
  "Parametric",
  ["Top-down", "Expert judgement", "Bottom-up"],
  "Parametric estimating uses a measurable relationship, such as a cost per unit, to calculate the estimate.",
);
mc(
  "Plans",
  "What is good practice when estimating?",
  "Use more than one estimating technique and compare the results",
  [
    "Use one estimating technique throughout, for consistency",
    "Leave all estimating to the business layer",
    "Estimate only once, at the very start of the project",
  ],
  "Comparing results from different techniques, such as top-down and bottom-up, gives more reliable estimates and highlights assumptions.",
);
mc(
  "Plans",
  "What does a PRINCE2 plan describe?",
  "What will be delivered, how, by whom, when and for how much",
  [
    "Only the start and end dates of each planned activity",
    "Only the costs and the approvals needed to proceed",
    "Only the products and the quality criteria they must meet",
  ],
  "A plan covers what, how, by whom, when and for how much. A schedule is only part of a plan.",
);

// Quality (8)
mc(
  "Quality",
  "What are acceptance criteria?",
  "Measurable criteria the project product must meet to be accepted",
  [
    "The customer's general quality expectations, in their own words",
    "The checks the supplier carries out while the work is being done",
    "The list of signatures needed before the project can be closed",
  ],
  "Acceptance criteria turn quality expectations into measurable, prioritised tests, recorded in the project product description.",
);
mc(
  "Quality",
  "What does quality tolerance mean in a product description?",
  "The acceptable range for a quality specification",
  [
    "The time allowed to carry out a quality review",
    "The number of defects found in a quality review",
    "The budget for quality activities",
  ],
  "Quality tolerance sets the acceptable range, such as a counter height of 90 cm plus or minus 2 cm. A product within the range meets its specification.",
);
mc(
  "Quality",
  "Why should users and suppliers help write product descriptions?",
  "So they reflect what users need and suppliers can build",
  [
    "So the project manager no longer needs to approve them",
    "So the business case no longer needs to be updated",
    "So quality reviews are not needed for those products",
  ],
  "Involving users and suppliers makes product descriptions realistic and complete, which improves quality and acceptance.",
);
mc(
  "Quality",
  "When is the quality management approach created?",
  "In initiating a project, as part of the PID",
  [
    "In starting up a project, as part of the project brief",
    "At the end of each stage, in the end stage report",
    "In closing a project, as part of handover",
  ],
  "The quality management approach is prepared during initiation and describes how quality will be managed across the project.",
);
mc(
  "Quality",
  "What is a quality review?",
  "A structured check of a product against its quality criteria",
  [
    "An independent audit of the whole project by the business layer",
    "A meeting where the project board approves the next stage plan",
    "An informal opinion on the product from the project manager",
  ],
  "A quality review is a structured, team-based check of a product. It follows set steps and roles and records the result.",
);
mc(
  "Quality",
  "Which is a possible result of a quality review?",
  "Conditionally complete",
  ["Partly approved", "Escalated", "Deferred to closure"],
  "A quality review result is complete, conditionally complete (actions to finish) or incomplete (the product needs another review).",
);
mc(
  "Quality",
  "In a quality review, which role introduces the product and represents the people who produced it?",
  "Presenter",
  ["Chair", "Reviewer", "Administrator"],
  "The presenter introduces the product and represents its producers. The chair leads the review, reviewers assess the product and the administrator records the results.",
);
two(
  "Quality",
  "Which two statements about quality control are correct?",
  [
    "It is carried out only by the business layer.",
    "It checks products against their quality specifications.",
    "It replaces the need for acceptance of the final product.",
    "It produces quality records as evidence.",
  ],
  [2, 4],
  "Quality control checks products against their specifications and produces quality records. It is done within the project, and acceptance of the final product is still needed.",
);

// Risk (10)
mc(
  "Risk",
  "What is an opportunity in PRINCE2?",
  "An uncertain event that would have a positive effect if it happened",
  [
    "An event that has already happened and improved the project's position",
    "A measurable benefit that has been recorded in the business case",
    "A request for change that the users have suggested to the board",
  ],
  "A risk can be a threat (negative) or an opportunity (positive). Both are uncertain. Something that has already happened is managed as an issue.",
);
mc(
  "Risk",
  "What is the risk management procedure?",
  "Identify, assess, plan, implement, with communicate running throughout",
  [
    "Capture, assess, recommend, decide, implement",
    "Assess, identify, implement, plan, with communicate at the end",
    "Identify, plan, assess, implement, with communicate only at stage ends",
  ],
  "The risk management procedure is identify, assess, plan and implement, with communicate running alongside all the other steps.",
);
mc(
  "Risk",
  "Which threat response passes part of the financial impact to a third party, such as through insurance?",
  "Transfer",
  ["Avoid", "Accept", "Reduce"],
  "Transfer moves some of the financial impact to a third party, for example by insuring the York shop's equipment.",
);
mc(
  "Risk",
  "Heavy rain could delay outdoor signage work at the York shop. The team reschedules the signage for midsummer so the threat can no longer affect it. Which response is this?",
  "Avoid",
  ["Reduce", "Accept", "Share"],
  "Avoid changes the plan so the threat can no longer happen or no longer affects the project. Reduce lowers its probability or impact.",
);
mc(
  "Risk",
  "What is a secondary risk?",
  "A new risk that arises from carrying out a risk response",
  [
    "A risk that remains after a response has been carried out",
    "A risk with a low probability",
    "A risk owned by a team manager",
  ],
  "A secondary risk is created by a response, such as a new supplier risk when work is moved to another firm. What remains of the original risk is residual risk.",
);
mc(
  "Risk",
  "What is residual risk?",
  "The risk that remains after a response has been carried out",
  [
    "A new risk that is created by carrying out a response",
    "A risk that has been closed because it can no longer happen",
    "A risk that has been transferred to an insurer or third party",
  ],
  "Responses rarely remove a risk completely. The remaining exposure is residual risk, which still needs monitoring.",
);
mc(
  "Risk",
  "When assessing risks, what does 'evaluate' look at?",
  "The project's overall risk exposure, not just individual risks",
  [
    "The probability of each individual risk, considered on its own",
    "Whether every risk on the risk register has an owner",
    "Which risks can now be removed from the risk register",
  ],
  "Estimating looks at each risk's probability, impact and proximity. Evaluating looks at the combined effect of all risks on the project.",
);
mc(
  "Risk",
  "Who is accountable for risk management on the project?",
  "Project executive",
  ["Project manager", "Risk owner", "Project support"],
  "The project executive is accountable for risk management on the project. The project manager runs the procedure day to day, and risk owners manage individual risks.",
);
mc(
  "Risk",
  "What is the risk budget used for?",
  "Funding planned responses to risks",
  [
    "Paying for approved requests for change",
    "Covering any overspend in a stage",
    "Paying for the project manager's time",
  ],
  "The risk budget is a sum set aside to fund risk responses. It is separate from the change budget, which pays for approved changes.",
);
mc(
  "Risk",
  "What do risk appetite and risk tolerance describe?",
  "How much risk the business is willing to accept",
  [
    "How many risks the register can hold",
    "How quickly risks must be closed",
    "How far the risk budget can be overspent before escalating",
  ],
  "Risk appetite is the business's attitude to risk, and risk tolerance sets the thresholds beyond which risks must be escalated.",
);

// Issues (8)
mc(
  "Issues",
  "What is an issue?",
  "An unplanned event that has happened and needs managing",
  [
    "An uncertain event that might happen later in the project",
    "A product that has been approved and baselined by the board",
    "A lesson that was captured from a previous similar project",
  ],
  "An issue has already happened, unlike a risk, which is uncertain. Issues include requests for change, off-specifications, problems or concerns, business opportunities and external events.",
);
mc(
  "Issues",
  "Which type of issue is a proposal to change a baseline?",
  "Request for change",
  ["Off-specification", "Problem or concern", "External event"],
  "A request for change proposes a change to a baselined product. An off-specification is something that does not meet its specification.",
);
mc(
  "Issues",
  "What is a baseline?",
  "An approved version of a product used as a reference point",
  [
    "The first draft of a product, before it is quality reviewed",
    "The minimum quality a product must meet to pass",
    "The original budget agreed for the whole project at initiation",
  ],
  "Once a product is approved and baselined, it can only be changed through change control. The product register tracks versions and status.",
);
mc(
  "Issues",
  "Where can the project manager record an issue that can be handled informally within tolerance?",
  "Daily log",
  ["Issue register", "Risk register", "Lessons log"],
  "Issues the project manager can resolve informally are recorded in the daily log. Formal issues go in the issue register.",
);
mc(
  "Issues",
  "Which register tracks the project's products, their versions and their status?",
  "Product register",
  ["Quality register", "Issue register", "Daily log"],
  "The product register records products, versions and status, supporting change control and configuration management.",
);
mc(
  "Issues",
  "Priya asks for a hot-drinks station that is not in the approved York counter design. The cost is above the change authority's limit. What should happen?",
  "Refer the request for change to the project board for a decision",
  [
    "Let the shopfitter add it now and simply invoice for it later",
    "Ask Sam to approve it and pay for it from the risk budget",
    "Record it in the issue register as an off-specification",
  ],
  "A request for change beyond the change authority's limits goes to the project board. The risk budget is not for changes, and an off-specification is something that fails its specification.",
);
mc(
  "Issues",
  "What is the purpose of change control?",
  "To make sure baseline changes are assessed and agreed before being made",
  [
    "To prevent any changes to products once the PID has been approved",
    "To let suppliers change their products whenever they see fit",
    "To record lessons about changes when the project is closed",
  ],
  "Change control does not stop change. It makes sure changes are properly assessed against the business case and agreed by the right authority.",
);
two(
  "Issues",
  "Which two statements about issue decisions are correct?",
  [
    "A request for change can be approved, rejected or deferred.",
    "Every issue must be decided by the business layer.",
    "Priority and severity help decide how, and by whom, an issue is handled.",
    "The change budget and the risk budget are the same fund.",
  ],
  [1, 3],
  "Requests for change can be approved, rejected or deferred, or escalated if beyond authority. Priority and severity guide who handles an issue. The change and risk budgets are separate.",
);

// Progress (10)
mc(
  "Progress",
  "What is the purpose of the progress practice?",
  "To compare actual performance with the plan and control any deviation",
  [
    "To define the products and the quality criteria they must meet",
    "To decide whether the project is still worth carrying on with",
    "To identify and assess uncertain events that could affect the plan",
  ],
  "The progress practice monitors actual against planned performance, forecasts the outcome and controls deviations through tolerances and escalation.",
);
mc(
  "Progress",
  "Which report does the project manager send to the project board at regular intervals?",
  "Highlight report",
  ["Checkpoint report", "End project report", "Lessons report"],
  "Highlight reports give the board regular updates on stage progress. Checkpoint reports go from team managers to the project manager.",
);
mc(
  "Progress",
  "Who sets the project tolerances?",
  "The business layer",
  ["The project board", "The project manager", "The team manager"],
  "The business layer sets project tolerances when it commissions the project. The board then sets stage tolerances within them.",
);
mc(
  "Progress",
  "A York team manager forecasts that the counter build will exceed its work package tolerance. What should the team manager do?",
  "Raise an issue with the project manager",
  [
    "Send an exception report to the project board",
    "Take corrective action without telling anyone",
    "Ask the business layer for more tolerance",
  ],
  "Team managers escalate forecast work package breaches to the project manager by raising an issue. Escalation always goes to the level above.",
);
mc(
  "Progress",
  "Which is an event-driven report?",
  "End stage report",
  ["Highlight report", "Checkpoint report", "Weekly cost summary"],
  "End stage reports are produced when a stage ends, so they are event-driven. Highlight and checkpoint reports are produced at regular intervals.",
);
mc(
  "Progress",
  "Which registers are created during initiating a project?",
  "Issue, risk, quality and product registers",
  [
    "Daily log, lessons log and risk register",
    "Issue register and lessons log",
    "Risk register and daily log",
  ],
  "The four registers are set up in initiating a project. The daily log and lessons log are created earlier, in starting up a project.",
);
mc(
  "Progress",
  "Which management approach is new in PRINCE2 7th edition and covers data protection, digital tools and archiving?",
  "Digital and data management approach",
  [
    "Communication management approach",
    "Quality management approach",
    "Issue management approach",
  ],
  "The digital and data management approach covers project and product data, data protection, security, digital tools and archiving.",
);
mc(
  "Progress",
  "How does the project board control the project?",
  "Through authorisations, progress updates and exceptions",
  [
    "By attending the team's daily meetings and stand-ups",
    "By authorising each work package for the teams",
    "By keeping the logs and registers up to date",
  ],
  "The board controls through key authorisations, regular progress updates and exceptions. Work packages and day-to-day records belong to the project manager.",
);
mc(
  "Progress",
  "Which tolerances does the project manager set?",
  "Work package tolerances",
  ["Stage tolerances", "Project tolerances", "Benefits tolerances"],
  "The project manager sets tolerances for each work package, within the stage tolerances set by the project board.",
);
two(
  "Progress",
  "Which two statements about progress reports are correct?",
  [
    "Highlight reports are time-driven.",
    "Exception reports are produced at regular intervals.",
    "Reports should be honest and timely.",
    "Checkpoint reports go from the project manager to the board.",
  ],
  [1, 3],
  "Highlight reports are time-driven and all reports should be honest and timely. Exception reports are event-driven, and checkpoint reports go from team managers to the project manager.",
);

// Starting and initiating (10)
mc(
  "Starting and initiating",
  "Which management product is produced in starting up a project?",
  "Project brief",
  [
    "Project initiation documentation",
    "End stage report",
    "Project plan",
  ],
  "Starting up a project produces the project brief, including the outline business case, and the initiation stage plan. The PID and project plan come from initiation.",
);
mc(
  "Starting and initiating",
  "In starting up a project, which role is appointed first by the business layer?",
  "Project executive",
  ["Project manager", "Senior supplier", "Team manager"],
  "The business layer appoints the project executive, who then appoints the project manager. Together they design and appoint the rest of the project management team.",
);
mc(
  "Starting and initiating",
  "Why does PRINCE2 include an initiation stage?",
  "To set solid foundations before committing to major investment",
  [
    "To deliver the first specialist products to the users quickly",
    "To appoint the project executive and the project manager",
    "To confirm that the expected benefits have been realised",
  ],
  "Initiation lets the organisation understand the work, costs, risks and controls before committing to the full project.",
);
mc(
  "Starting and initiating",
  "Which process runs from the end of starting up a project until the project closes?",
  "Directing a project",
  [
    "Controlling a stage",
    "Initiating a project",
    "Managing product delivery",
  ],
  "Directing a project begins when the board receives the request to initiate and continues until the board authorises closure.",
);
mc(
  "Starting and initiating",
  "When the project board authorises initiation, what is it deciding?",
  "Whether to invest in initiation, based on the project brief",
  [
    "Whether to approve the full project and every one of its stages",
    "Whether the final product is ready to be handed over to users",
    "Whether the business layer should appoint the project executive",
  ],
  "Authorising initiation is the board's first decision. It commits resources only to the initiation stage, not to the whole project.",
);
mc(
  "Starting and initiating",
  "When can the project board give ad hoc direction?",
  "At any time it is needed between key decisions",
  [
    "Only at the end of each stage",
    "Only when the project manager raises an exception",
    "Only during initiation",
  ],
  "Ad hoc direction lets the board respond to requests, reports and changes in the business at any point in directing a project.",
);
mc(
  "Starting and initiating",
  "Which plan is created during starting up a project?",
  "Initiation stage plan",
  ["Project plan", "First delivery stage plan", "Exception plan"],
  "The initiation stage plan is prepared in starting up a project so the board can authorise initiation. The project plan is created during initiation.",
);
mc(
  "Starting and initiating",
  "Which is NOT produced during initiating a project?",
  "Project brief",
  ["Project plan", "Risk register", "Benefits management approach"],
  "The project brief is produced in starting up a project. Initiation produces the project plan, the registers, the management approaches including benefits management, and the PID.",
);
mc(
  "Starting and initiating",
  "In which process are lessons from previous projects first captured?",
  "Starting up a project",
  [
    "Initiating a project",
    "Managing a stage boundary",
    "Closing a project",
  ],
  "Starting up a project includes capturing previous lessons, which are recorded in the lessons log as soon as it is created.",
);
two(
  "Starting and initiating",
  "Which two statements about the project initiation documentation (PID) are correct?",
  [
    "It is produced by the business layer.",
    "It is assembled in initiating a project.",
    "It is never updated once it has been approved.",
    "It includes the project plan, business case and management approaches.",
  ],
  [2, 4],
  "The project manager assembles the PID in initiating a project, bringing together the business case, project plan and management approaches. It is updated at stage boundaries as needed.",
);

// Delivering and closing (10)
mc(
  "Delivering and closing",
  "Which is an activity in managing product delivery?",
  "Accept a work package",
  [
    "Authorise a work package",
    "Review the stage status",
    "Report highlights",
  ],
  "Managing product delivery has three activities: accept, execute and deliver a work package. The other options are project manager activities in controlling a stage.",
);
mc(
  "Delivering and closing",
  "What does the project manager use to pass work to a team manager?",
  "A work package",
  ["A highlight report", "A project brief", "An issue report"],
  "A work package sets out the products, tolerances, constraints and reporting arrangements agreed between the project manager and team manager.",
);
mc(
  "Delivering and closing",
  "In controlling a stage, a problem arises that is still within stage tolerance. What should the project manager do?",
  "Take corrective action",
  [
    "Raise an exception report",
    "Ask the board to authorise an exception plan",
    "Close the stage early",
  ],
  "Within tolerance, the project manager takes corrective action. Only forecast breaches of stage tolerance are escalated to the board.",
);
mc(
  "Delivering and closing",
  "Which report is produced in managing a stage boundary?",
  "End stage report",
  ["Project brief", "Checkpoint report", "Project mandate"],
  "Managing a stage boundary produces the end stage report, including lessons, so the board can review the stage and decide on the next one.",
);
mc(
  "Delivering and closing",
  "Which activity is part of managing a stage boundary?",
  "Update the business case",
  [
    "Execute a work package",
    "Authorise the project",
    "Hand over products",
  ],
  "Managing a stage boundary plans the next stage, updates the project plan and business case, and reports the stage end.",
);
mc(
  "Delivering and closing",
  "What is the purpose of closing a project?",
  "To provide a fixed point for acceptance and closure",
  [
    "To measure every benefit before the project team disbands",
    "To plan the next project in the programme or portfolio",
    "To approve the plan for the final stage of the project",
  ],
  "Closing a project confirms acceptance, checks objectives have been met, hands over products and passes on lessons. Many benefits are measured later.",
);
mc(
  "Delivering and closing",
  "Which activity takes place in closing a project?",
  "Hand over products",
  [
    "Plan the next stage",
    "Accept a work package",
    "Authorise initiation",
  ],
  "Closing a project includes preparing closure, handing over products, evaluating the project and recommending closure.",
);
mc(
  "Delivering and closing",
  "Who authorises project closure?",
  "The project board",
  ["The project manager", "The business layer", "The senior supplier"],
  "The project manager recommends closure, and the project board authorises it in directing a project.",
);
mc(
  "Delivering and closing",
  "The pre-order app is built in two-week iterations. Can controlling a stage still be used?",
  "Yes, it works with both linear and iterative delivery",
  [
    "No, it is designed only for linear, waterfall-style projects",
    "Only if every stage is exactly two weeks long",
    "Only if there are no team managers",
  ],
  "Controlling a stage works with any delivery approach. Work packages can cover iterations or releases, and progress is still monitored against tolerances.",
);
mc(
  "Delivering and closing",
  "Which report does the project manager produce in closing a project?",
  "End project report",
  ["End stage report", "Highlight report", "Project brief"],
  "The end project report reviews how the project performed against its targets and the business case, and includes lessons.",
);

// Tailoring (11)
mc(
  "Tailoring",
  "Who approves the tailoring proposed by the project manager?",
  "The project board",
  ["The team manager", "Project support", "The senior supplier alone"],
  "The project manager proposes how PRINCE2 will be tailored and the project board approves it. The decisions are recorded in the PID.",
);
mc(
  "Tailoring",
  "When should tailoring decisions be reviewed?",
  "At stage boundaries",
  [
    "Only at project closure",
    "Never, once the PID is approved",
    "Only by the business layer at the start",
  ],
  "Tailoring is reviewed at each stage boundary, as the project and its context change.",
);
mc(
  "Tailoring",
  "A project sits within a programme. What role can the programme play?",
  "It can act as the business layer for the project",
  [
    "It replaces the project board",
    "It removes the need for a business case on the project",
    "It manages the project day to day",
  ],
  "A programme or portfolio can act as the business layer, commissioning the project and setting tolerances. The project still has its own board and business case.",
);
mc(
  "Tailoring",
  "How does PRINCE2 work with agile delivery?",
  "It provides governance and control around agile working",
  [
    "PRINCE2 cannot be used alongside agile methods",
    "Agile working replaces the need for the PRINCE2 principles",
    "PRINCE2 dictates the agile techniques the team must use",
  ],
  "PRINCE2 provides the direction, management and control, while agile methods shape how the team delivers. The principles still apply.",
);
mc(
  "Tailoring",
  "The York shop project is a standalone project — it is not part of a programme or portfolio. What can act as its business layer?",
  "Corporate management, or the operational side of Fern & Flour",
  [
    "The project board, because it directs the project",
    "The senior supplier, because it holds the supply contracts",
    "Nothing — a business layer only exists above programmes",
  ],
  "Every project is commissioned from somewhere above it. When there is no programme or portfolio, corporate management or operations takes on the business-layer duties, such as setting project tolerances and owning the strategic context. The project board is the directing layer, not the business layer, and a standalone project still has one.",
);
mc(
  "Tailoring",
  "Sam is deciding which management products the York project will use. Which statement about tailoring management products is correct?",
  "Products may be combined or simplified, as long as their purpose and content are met",
  [
    "PRINCE2 7th edition fixes a list of products that must never change",
    "Products must keep their original names, so reviewers can find them",
    "Only the business layer may decide which products are used",
  ],
  "PRINCE2 cares about the information each product holds, not its format or name — products can be merged, simplified or kept in tools rather than documents. What cannot be lost is the purpose and content behind them. The project manager proposes these tailoring decisions and the project board approves them; they are not reserved for the business layer.",
);
mc(
  "Tailoring",
  "The York counter fit-out will be delivered in iterative cycles, each designing, building and testing part of the shop. Which statement about stages is correct?",
  "Technical stages do not have to line up with management stages, which are the project board's control points",
  [
    "Each delivery cycle must be authorised as its own management stage",
    "Management stages are replaced by technical stages when delivery is iterative",
    "The project board must authorise the start of every technical stage",
  ],
  "Management stages exist to give the board control: each is planned, monitored and authorised as a unit. Technical stages describe how the specialist work is delivered, and several may sit inside one management stage. Forcing the two to match, or asking the board to authorise every delivery cycle, would add exactly the overhead tailoring is meant to remove.",
);
mc(
  "Tailoring",
  "When is tailoring of PRINCE2 first considered on a project?",
  "During starting up a project, when the delivery approach and project management team are designed",
  [
    "At the first stage boundary, once actual progress is known",
    "Only during initiation, when the PID is produced",
    "After the project board has authorised initiation, so start-up is not delayed",
  ],
  "The starting up a project process shapes the project: the delivery approach, the project management team and the plans for initiation are all tailoring choices. Those choices are then refined and recorded in the PID during initiation, and reviewed at each stage boundary. Leaving tailoring until later would mean setting the project up with a method nobody had chosen.",
);
mc(
  "Tailoring",
  "Fern & Flour's directors ask whether the seven principles can be dropped for the small York project to keep it light. What is the correct answer?",
  "No — tailoring adapts roles, products and processes, but all seven principles always apply",
  [
    "Yes — any principle can be removed if the project board approves",
    "Yes — the principles apply only to large, high-risk projects",
    "No — the principles apply only during initiation and closure",
  ],
  "The principles are the foundation of the method: every PRINCE2 project applies all seven, whatever its size or risk. Tailoring scales how they are put into practice — through roles, management products, processes and approaches — never whether they apply. A project board can approve a lighter method, but it cannot set a principle aside.",
);
two(
  "Tailoring",
  "Which two statements about tailoring are correct?",
  [
    "Tailoring includes choosing the delivery approach and which management products to use",
    "Tailoring decisions are made once and must not change after the PID is approved",
    "The project context, such as sector, scale and organisational culture, shapes how the method is tailored",
    "The project board, rather than the project manager, designs the tailored approach",
  ],
  [1, 3],
  "The project manager designs the tailored approach — delivery approach, products, roles and processes — in response to the project's context, and the board approves it. Statement 2 is wrong because tailoring is reviewed at each stage boundary as the project changes. Statement 4 reverses who does the design work.",
);
mc(
  "Tailoring",
  "The York project is small, has a single supplier and involves low-risk fitting work. Which tailoring decision is appropriate?",
  "Combine some management products and simplify reporting, while keeping board authorisation at each stage boundary",
  [
    "Drop the business case, because the sums involved are small",
    "Remove independent project assurance, because there is only one supplier",
    "Replace the stage boundaries with a single final review at handover",
  ],
  "Proportionate tailoring simplifies documents, reporting and cadence, but never removes a control. The business case keeps the project justified, project assurance keeps independent challenge for the board, and stage boundaries keep the board's commitment points. Removing any of them is not tailoring — it breaks the method.",
);
mc(
  "Organising",
  "A small project proposes one person as both executive and project manager. How must the project board respond?",
  "Reject the combination, because the executive and project manager roles must be held by different people",
  [
    "Approve it, because small projects may combine any board and management roles",
    "Approve it if project assurance is bought in from an external auditor",
    "Reject it unless the senior user agrees to chair the stage boundaries",
  ],
  "The project manager is accountable to the project board, so the executive who leads that board cannot also manage the project. Direction and day-to-day management must stay separate.",
);
mc(
  "Business case",
  "Which is NOT a minimum requirement of the business case practice?",
  "Delegating all financial risk tolerances to the senior supplier",
  [
    "Maintaining a business justification from start to finish",
    "Defining management actions so outcomes are achieved and benefits realised",
    "Defining who is responsible for the business case and benefits management",
  ],
  "The minimum requirements keep the justification alive, plan the benefits management actions and name the roles accountable for them. Tolerances are set by the board and corporate, not handed to a supplier.",
);
mc(
  "Business case",
  "Fern & Flour sets a range for how many new wholesale customers the York shop must win for the project to stay worthwhile. Where is this benefits tolerance recorded?",
  "At project level, in the business case",
  [
    "At stage level, in each stage plan",
    "At work package level, in the work package descriptions",
    "At product level, in the product descriptions",
  ],
  "Benefits tolerance is set at project level and documented in the business case. Stage and work package tolerances cover time, cost and scope, not benefits.",
);
mc(
  "Organising",
  "Which is NOT a minimum requirement of the organisation practice?",
  "Ensuring every project board member holds a PRINCE2 Practitioner qualification",
  [
    "Defining a project management team structure that covers every PRINCE2 role",
    "Defining how the project will communicate with and engage its stakeholders",
    "Documenting how change authority will be delegated, if it is delegated at all",
  ],
  "PRINCE2 requires the structure, roles and stakeholder communication to be defined, plus clear delegation of change authority where it is used. It never mandates qualifications for board members.",
);
mc(
  "Progress",
  "Kit forecasts the York fit-out stage will finish five days late. Stage time tolerance is ±2 days, although the project as a whole remains within project tolerance. What must Kit do?",
  "Raise an exception report to the project board",
  [
    "Escalate straight to corporate management, skipping the board",
    "Absorb the delay using the remaining project-level time tolerance",
    "Ask the team manager to issue an exception plan to the board",
  ],
  "A forecast breach of stage tolerance is an exception the project manager cannot absorb, so it goes to the project board in an exception report. Project tolerance belongs to corporate or programme management, and only the board decides what happens next.",
);
mc(
  "Risk",
  "A contractor warns that ambiguous test results could trigger an extra £600 inspection. The stage budget is £12,400 with an upper tolerance of £12,800. How should the project manager treat the warning?",
  "Assess its probability and response options, rather than booking it as a forecast stage exception",
  [
    "Report a forecast stage exception of £13,000 to the project board immediately",
    "Pay the £600 now from the risk budget to make the warning go away",
    "Instruct the team manager to rebaseline the stage plan budget at once",
  ],
  "A risk is not yet a forecast breach: its probability and response options are assessed and recorded in the risk register. Only a forecast breach of stage tolerance triggers an exception report.",
);
mc(
  "Starting and initiating",
  "Which product is NOT part of the project initiation documentation?",
  "End stage report",
  [
    "Detailed business case",
    "Quality management approach",
    "Communication management approach",
  ],
  "The PID assembles the project definition, management approaches, plans and detailed business case at initiation. End stage reports are produced later, at each stage boundary.",
);
mc(
  "Quality",
  "How does PRINCE2 distinguish quality assurance from project assurance?",
  "Quality assurance is independent of the project, while project assurance is independent of the project manager but reports to the project board",
  [
    "Quality assurance is done by the project manager and project assurance by team managers",
    "Quality assurance covers specialist products only, while project assurance covers management products only",
    "Quality assurance is mandatory, while project assurance can be dropped on agile projects",
  ],
  "Quality assurance checks that corporate standards and processes are followed, from outside the project. Project assurance gives the board its own independent view, so it sits inside the project but outside the project manager's control.",
);
mc(
  "Principles",
  "An organisation is adapting PRINCE2 to its own environment. Which element must never be tailored away?",
  "The principles",
  ["The practices", "The process flow", "The role descriptions"],
  "Practices, processes, roles and products can all be tailored to suit the project. The seven principles are universal: a project that drops them is not being managed with PRINCE2.",
);
mc(
  "Risk",
  "Which is NOT a minimum requirement for managing risk on a PRINCE2 project?",
  "Buying commercial insurance for every high-impact risk",
  [
    "Defining a risk management approach covering identification, assessment and communication",
    "Maintaining a risk register of threats, opportunities, analysis and status",
    "Checking whether risks could affect the continued business justification",
  ],
  "PRINCE2 requires a defined approach, a live register and a link back to the business case. Insurance is one possible risk response, never a mandatory one.",
);
mc(
  "Issues",
  "The board delegates a £10,000 change budget to the project manager, with a £1,500 limit per individual change. A request for change arrives costing £2,200, and £6,000 of the change budget remains. Can the project manager approve it?",
  "No, because £2,200 exceeds the delegated limit of £1,500 per change",
  [
    "Yes, because the remaining £6,000 of change budget covers it",
    "Yes, if the senior user confirms the change is operationally necessary",
    "No, because project managers may never spend a change budget",
  ],
  "Delegation carries two limits: the total change budget and the value per decision. Exceeding either sends the decision up to the change authority or board, however much budget remains.",
);
mc(
  "Progress",
  "Which is NOT a minimum requirement of the progress practice?",
  "Tracking every team member on automated Gantt software daily",
  [
    "Managing the project by stages",
    "Setting tolerances and managing by exception against them",
    "Reviewing the business justification whenever an exception is raised",
  ],
  "The progress practice requires stages, tolerances with manage-by-exception, and justification reviews at exceptions and stage boundaries. The tooling is the organisation's choice.",
);
mc(
  "Progress",
  "Which technique plots cumulative actual cost and progress against time, so tolerance breaches can be forecast early?",
  "S-curve",
  ["Milestone chart", "Product breakdown structure", "Probability-impact grid"],
  "An S-curve charts cumulative cost or effort against time, making slippage and spend trends visible. Milestone charts show dates only, and the other two are planning and risk tools.",
);
mc(
  "Progress",
  "An agile team finishes a two-week sprint and releases a build to the test environment. How does PRINCE2 view that sprint?",
  "As a delivery iteration inside an authorised management stage, not a stage boundary",
  [
    "As a formal stage boundary needing board authorisation before the next sprint",
    "As an exception requiring an exception plan, because sprints replace stage plans",
    "As a trigger to review the corporate portfolio objectives",
  ],
  "Management stages are governance checkpoints set by the board, and delivery iterations happen inside them. The board does not re-authorise the project every sprint.",
);
mc(
  "Quality",
  "In the project product description, how do customer quality expectations differ from acceptance criteria?",
  "Expectations state the broad quality standards required, while acceptance criteria are a prioritised, measurable list of targets",
  [
    "Acceptance criteria describe broad standards, while expectations list measurable targets",
    "Expectations apply to work packages, while acceptance criteria apply to corporate policy",
    "Acceptance criteria may be tailored freely, while expectations are frozen once drafted",
  ],
  "Expectations capture the standards and experience the customer wants from the result; acceptance criteria turn them into a measurable, prioritised list used to accept the project product.",
);
mc(
  "Principles",
  "Which is NOT one of the seven PRINCE2 principles?",
  "Mandatory use of critical path software",
  ["Continued business justification", "Focus on products", "Manage by stages"],
  "The seven principles include continued business justification, focus on products and manage by stages. PRINCE2 is tool-agnostic: no software is ever mandated.",
);
mc(
  "Business case",
  "Midway through the York shop project a new competitor opens and the forecast payback collapses, so the justification no longer holds. What must happen?",
  "The executive stops or changes the project, following a project board review",
  [
    "The project manager continues until the stage funds are spent",
    "The senior supplier absorbs the remaining costs",
    "The team manager raises an exception report to corporate management",
  ],
  "Continued business justification is a principle: if the justification fails, the board reviews and the executive decides whether to stop or reshape the project. Spending remaining funds on a dead justification wastes money.",
);
mc(
  "Organising",
  "The project board represents three primary interests. Which role is NOT one of them?",
  "Project support",
  [
    "Executive, representing the business interest",
    "Senior user, representing those who will use the products",
    "Senior supplier, representing those who will provide them",
  ],
  "The board balances business, user and supplier interests through the executive, senior user and senior supplier. Project support assists the project manager and holds no board interest.",
);
mc(
  "Business case",
  "Which statement about the benefits management approach is NOT correct?",
  "It is written exclusively by external quality assurance auditors",
  [
    "It defines the management actions that will achieve the outcomes and realise the benefits",
    "It is produced during initiating a project",
    "After the project it is maintained by corporate, programme management or the customer",
  ],
  "The benefits management approach is a project product created at initiation and handed on for post-project benefits tracking. Auditors may review it but never own it.",
);
mc(
  "Progress",
  "What is the managing a stage boundary process mainly for?",
  "Giving the board enough information to review the stage, approve the next stage plan and reconfirm the justification",
  [
    "Directing the day-to-day work packages inside a stage",
    "Running post-project benefits reviews years after handover",
    "Replacing the initiation stage on simple projects",
  ],
  "At each boundary the project manager reports on the closing stage and plans the next, so the board can authorise continued investment. Day-to-day direction happens in controlling a stage.",
);
mc(
  "Plans",
  "How can a product breakdown structure be expressed on an agile project?",
  "As epics or user stories",
  ["As team velocity charts", "As burn-down ledgers", "As organisational charts"],
  "Product-based planning still applies in agile: the product breakdown structure simply appears as the backlog of epics and user stories rather than a product tree.",
);
mc(
  "People",
  "The new till software passes every functional test, yet counter staff say they have never practised the morning rush workflow on it. How should management read this?",
  "Technical completion is not adoption: user readiness needs its own management attention",
  [
    "Close the project, because test evidence outweighs how users feel",
    "Log a forecast cost exception before anyone uses the system",
    "Hand the project manager's role to the software supplier",
  ],
  "PRINCE2 separates delivering products from preparing people to use them. Adoption and readiness sit with the senior user and the change approach, not with test scripts.",
);
mc(
  "Quality",
  "Which is NOT a minimum requirement of the quality practice?",
  "Delegating every quality check to an external regulator",
  [
    "Defining a quality management approach covering quality control and assurance roles",
    "Specifying quality criteria in each product description",
    "Keeping records, such as a quality register, of planned and completed quality activities",
  ],
  "The quality practice requires a defined approach, criteria per product and evidence of what was checked. External regulators sit outside PRINCE2's requirements.",
);
mc(
  "Risk",
  "Which role owns the risk register day to day?",
  "Project manager",
  ["Senior supplier", "Executive", "Project board"],
  "The project manager maintains the risk register and keeps it current. The board sets the risk approach and tolerances, and project support may help with the records.",
);
mc(
  "Quality",
  "What is the key structural difference between a product description and the project product description?",
  "The project product description covers the whole project product with customer expectations and acceptance criteria, while product descriptions cover individual products",
  [
    "Team managers write the project product description and corporate writes product descriptions",
    "Product descriptions are optional and the project product description is used only outside PRINCE2",
    "The project product description holds stage tolerances and product descriptions hold benefits tolerances",
  ],
  "Every product gets a description with its quality criteria and method. The project product description sits above them, defining what the customer expects of the finished result and how it will be accepted.",
);
mc(
  "Tailoring",
  "When tailoring PRINCE2, which element may NOT be adapted, combined or split?",
  "The seven principles",
  ["Processes and their activities", "Roles and their appointments", "Management products and their formats"],
  "Processes, roles and products flex to fit the project, as long as accountability and governance survive. The principles are the non-negotiable core.",
);
mc(
  "Foundations",
  "An assessment finds every project manager invents their own method from scratch. The organisation now adopts one standard PRINCE2-based corporate method. In P3M3 terms, what changes?",
  "It moves from per-project processes to at least level 3, a defined corporate process",
  [
    "It drops from level 5 to level 1 because standardisation is rigid",
    "Nothing changes, because PRINCE2 cannot affect a P3M3 score",
    "It jumps straight to level 5 without embedding the method",
  ],
  "P3M3 level 2 is repeatable but project-by-project, while level 3 needs a standard corporate process. Reaching the higher levels still requires the method to be managed and embedded in practice.",
);
two(
  "Starting and initiating",
  "Which two describe what the lessons log is for?",
  [
    "Capturing lessons from earlier similar projects to inform the current plans",
    "Recording new experience from this project so others can reuse it",
    "Acting as a legally binding contract with suppliers",
    "Replacing the need for a risk register",
  ],
  [1, 2],
  "The lessons log looks both ways: it brings in experience from past projects and passes current experience on. It has no contractual force and never replaces risk management.",
);
mc(
  "Issues",
  "A change authority is appointed for the York shop. Which power is NOT delegated to it?",
  "Extending the project-level finish date on its own authority",
  [
    "Approving or rejecting requests for change and off-specifications within its limits",
    "Spending the change budget under the board's rules",
    "Referring decisions upwards when its limits or the change budget would be exceeded",
  ],
  "The change authority decides within delegated limits and escalates beyond them. Project-level tolerances belong to corporate or programme management and are never the change authority's to move.",
);
mc(
  "Business case",
  "When is the outline business case created, and when does it become the detailed business case?",
  "Created in starting up a project, refined in initiating a project",
  [
    "Created in directing a project, refined in closing a project",
    "Created in managing product delivery, refined in controlling a stage",
    "Created in managing a stage boundary, refined before the project exists",
  ],
  "The outline business case justifies the initiation work; during initiation it is developed into the detailed business case that the board approves with the PID.",
);
mc(
  "Foundations",
  "How does PRINCE2 treat specialist work such as software development lifecycles or engineering models?",
  "It excludes them from its scope, expecting them to be integrated alongside the management products",
  [
    "It mandates one proprietary engineering lifecycle for all IT projects",
    "It renames specialist deliverables as management products",
    "It prohibits agile development methods",
  ],
  "PRINCE2 manages the management layer only. Specialist lifecycles slot in around it, which is why PRINCE2 blends with agile, engineering and other delivery methods.",
);
mc(
  "Plans",
  "Which factor does NOT influence how long a management stage should be?",
  "A rule that every stage must last exactly 30 calendar days",
  [
    "The risk, uncertainty and complexity ahead",
    "Where key decision points and investment gates fall",
    "The balance between management overhead and level of control",
  ],
  "Stage length follows risk, decision points and the overhead-versus-control trade-off. PRINCE2 sets no fixed calendar length for stages.",
);
mc(
  "Quality",
  "What is the operational difference between quality control and quality assurance?",
  "Quality control checks products against their agreed criteria, while quality assurance independently checks that the management and quality processes follow corporate policy",
  [
    "Quality control is done by corporate audit and quality assurance by team managers",
    "Quality control applies to software and quality assurance to hardware",
    "Quality control sets risk tolerances and quality assurance sets benefits tolerances",
  ],
  "Quality control is product-focused and happens inside the project; quality assurance is process-focused and independent of the project team.",
);
mc(
  "Risk",
  "A threat is estimated to cost £160,000 if it occurs, with a 25% probability. What is its expected value?",
  "£40,000",
  ["£160,000", "£400,000", "£120,000"],
  "Expected value multiplies impact by probability: £160,000 × 0.25 = £40,000. It gives a single comparable figure for prioritising risks.",
);
two(
  "Organising",
  "Which two statements about business justification are correct?",
  [
    "The executive is ultimately accountable for the project's success and value for money",
    "The senior user specifies the benefits and ensures the products are adopted to realise them",
    "The executive writes the technical code for team work packages",
    "The senior user approves the organisation's commercial loan terms",
  ],
  [1, 2],
  "The executive owns the business case and value for money, while the senior user owns the benefits and makes sure operations actually adopt the products. Technical delivery and corporate finance sit elsewhere.",
);
mc(
  "Organising",
  "Which is NOT a core competency expected of a PRINCE2 project manager?",
  "Deep specialist mastery of legal or engineering delivery tasks",
  [
    "Planning and time management",
    "People management and communication",
    "Problem solving and negotiation",
  ],
  "The project manager manages; specialists deliver the specialist work. PRINCE2 expects planning, communication and negotiation skills, not technical mastery of every trade.",
);
mc(
  "Issues",
  "A minor documentation deviation affects no other product, costs nothing extra and sits inside stage tolerance. What should the project manager do?",
  "Take corrective action within their authority and record it, without escalating to the board",
  [
    "Stop all work and raise an exception report",
    "Ask corporate management to disband the project board",
    "Move the project-level finish date without approval",
  ],
  "Issues within delegated tolerance are resolved and logged by the project manager. Escalation is for forecast breaches, not for everything that goes slightly off.",
);
two(
  "Delivering and closing",
  "Which two trigger the closing a project process?",
  [
    "The final management stage approaching its planned end",
    "A premature closure instruction from the project board",
    "Every weekly checkpoint report being completed",
    "The project mandate being submitted",
  ],
  [1, 2],
  "Closure is planned at the end of the final stage, or forced early if the board instructs premature closure. Checkpoint reports and the mandate belong to other processes.",
);
mc(
  "Business case",
  "Which sequence correctly links project deliverables to strategic objectives?",
  "Outputs enable business changes, which create outcomes, measured as benefits that contribute to objectives",
  [
    "Objectives create outputs, which generate dis-benefits without any business change",
    "Benefits produce outputs, which let stage plans skip outcomes",
    "Outcomes produce specialist outputs, which remove the need for a business case",
  ],
  "The chain runs outputs, business changes, outcomes, benefits, objectives. Skipping the business changes is why benefits so often fail to appear.",
);
mc(
  "Progress",
  "Which is NOT a progress evaluation technique recognised in PRINCE2?",
  "Probability-impact grid",
  ["Milestone chart", "S-curve", "Earned value analysis"],
  "Milestone charts, S-curves and earned value analysis are the recognised progress techniques. Probability-impact grids belong to risk assessment.",
);
mc(
  "Business case",
  "The York shop project sits inside a wider expansion programme. How may the benefits management approach be handled?",
  "It may sit within the programme's benefits realisation plan and be executed at programme level",
  [
    "It must be deleted, because programmes forbid project-level benefit tracking",
    "It is handed to suppliers to execute during construction",
    "It replaces the project initiation documentation",
  ],
  "Where a programme already tracks benefits, the project's approach can fold into the programme's plan rather than duplicate it.",
);
mc(
  "Starting and initiating",
  "Which set lists the four management approaches defined in the PID?",
  "Quality, change control, risk and communication",
  [
    "Quality, benefits, risk and procurement",
    "Change control, communication, lessons and configuration",
    "Risk, communication, stage and benefits",
  ],
  "Initiation defines the quality, change control, risk and communication management approaches, alongside the benefits management approach that sits with the business case.",
);
mc(
  "Delivering and closing",
  "During planned closure, which activity is NOT the project manager's?",
  "Authorising funding for the next project lifecycle",
  [
    "Preparing the end project report against the PID baseline",
    "Confirming handover and operational acceptance are complete",
    "Reviewing lessons and recommending follow-on actions",
  ],
  "The project manager reports, hands over and captures lessons. Authorising future investment belongs to the board and corporate or programme management.",
);
mc(
  "Principles",
  "Why must a PRINCE2 project have at least two management stages?",
  "So planning and governance are in place before major delivery spend is committed",
  [
    "Because PRINCE2 software cannot process single-stage projects",
    "So suppliers can take ownership of the business case",
    "Because starting up a project counts as the delivery stage",
  ],
  "The initiation stage proves the project is worth planning in detail; the board then commits to delivery stages with eyes open. Starting up a project is pre-project work, not a stage.",
);

// Additional practice batch (26)
mc(
  "Business case",
  "A community pilot has spent £16,600 so far, but supplier delays mean another £20,000 is needed to finish. Analysis confirms the remaining benefits still justify the extra spend. How should the project board decide?",
  "Judge only whether the future £20,000 is justified by the remaining benefits, risks and alternatives",
  [
    "Continue in order to recover the £16,600 already invested",
    "Stop immediately, because any overspend ends the business case",
    "Claim a refund of the £16,600 before funding the remainder",
  ],
  "Money already spent is a sunk cost and cannot be recovered either way. Continued business justification looks forward: the board compares the remaining investment against the remaining benefits, risks and options.",
);
mc(
  "Issues",
  "A team manager finds that a delivered component fails its approved specification but believes the flaw can be tolerated safely. Who can approve a concession for this off-specification?",
  "The project board, or a change authority where the power has been delegated",
  [
    "The team manager, once it is noted in the next checkpoint report",
    "The project manager, as part of day-to-day issue handling",
    "The project assurance adviser, as it is a quality finding",
  ],
  "A concession accepts a departure from an approved quality baseline, so it sits with the project board unless the change control approach delegates it to a change authority. The project manager can record and recommend, not approve.",
);
mc(
  "Starting and initiating",
  "Which statement about the management approaches in the PID is NOT correct?",
  "Corporate policies automatically override project controls, so tailoring never needs documenting in the PID",
  [
    "Where a corporate strategy exists, the PID should reference it rather than repeat its full text",
    "Where no corporate strategy exists, a bespoke approach must be defined in the PID",
    "The communication management approach must show how information flows to corporate, programme or customer layers",
  ],
  "The PID's management approaches either reference corporate strategies or define bespoke ones, and they always record how the project tailors and connects to the wider organisation. Corporate policy does not remove the need to document the project's own approaches.",
);
mc(
  "Organising",
  "Which of the following is NOT a responsibility of the executive?",
  "Directly managing team managers and assigning their daily tasks",
  [
    "Holding ultimate accountability for the project and its business justification",
    "Balancing business, user and supplier interests with a cost-conscious approach",
    "Approving the project brief, the PID and stage plans",
  ],
  "The executive owns the business case, balances the three primary interests and approves the key plans, but never manages the day-to-day work. Directing team managers belongs to the project manager.",
);
mc(
  "Progress",
  "The board receives an exception report forecasting a stage six days late against a +3-day stage tolerance, while the project as a whole will still meet its target. Which is an authorised board decision?",
  "Instruct the project manager to prepare an exception plan for board approval",
  [
    "Refer it automatically to corporate management, as all stage breaches escalate",
    "Delegate the decision to the team manager to revise the work package",
    "Withdraw the project manager's authority and run the stage directly",
  ],
  "Stage tolerance belongs to the project board, so it decides the exception: accept, instruct an exception plan, or change the project's direction. Only a forecast breach of project tolerance goes up to corporate, programme management or the customer.",
);
mc(
  "Issues",
  "Survey feedback shows users are frustrated by a complex online form, yet the form matches its approved product description exactly. How should this feedback be classified?",
  "A request for change",
  [
    "An off-specification",
    "A project assurance breach",
    "A quality review defect",
  ],
  "Nothing is off-specification because the product meets its approved baseline. A proposal to alter an approved product, specification or plan is a request for change, handled through the change control approach.",
);
mc(
  "Quality",
  "Which of the following is NOT part of the PRINCE2 quality review technique?",
  "The chair updates stage budget tolerances when defects are found",
  [
    "Reviewers prepare by examining the product against its quality criteria before the meeting",
    "Agreed actions are completed, signed off and kept as quality records",
    "The presenter walks the product through while the chair keeps the review focused on defects",
  ],
  "A quality review prepares, holds the meeting and follows up the agreed actions. Tolerances are set by the plans and the board, never adjusted by a review chair mid-stage.",
);
mc(
  "Delivering and closing",
  "A commercial event forces the board to instruct premature closure. What is the project manager's responsibility in closing the project?",
  "Secure salvageable work, highlight the gaps and dependencies closure creates, and wind the project down in an orderly way",
  [
    "Stop all work immediately and disband the team without further spend",
    "Produce an exception plan to reverse the board's decision",
    "Hand the responsibilities to project support and leave",
  ],
  "Premature closure still needs a controlled shutdown: protecting work in progress that has value, telling corporate what the cancellation leaves unfinished, and completing the closure activities so nothing is simply abandoned.",
);
mc(
  "Quality",
  "A product description specifies light transmission of 70% with a tolerance of ±5%. Testing shows 62%. How is this treated?",
  "An off-specification that must be logged and escalated for a decision",
  [
    "Conforming, because 62% is close to the nominal 70%",
    "An automatic increase in stage cost tolerance to cover replacement",
    "An automatic request for change to the product description",
  ],
  "62% falls outside the 65–75% tolerance range, so the product is off-specification. It is recorded as an issue and the project board, or delegated change authority, decides between repair, replacement or a concession.",
);
mc(
  "Foundations",
  "Which of the following is NOT outside the scope of PRINCE2?",
  "Describing the roles on the project management team",
  [
    "Specialist work such as industry engineering models",
    "Detailed techniques such as earned value analysis and critical path analysis",
    "Leadership styles and interpersonal skills",
  ],
  "PRINCE2 excludes the specialist work, the detailed techniques used to perform it, and personal leadership and interpersonal skills. Defining project management roles and their accountabilities is core PRINCE2.",
);
mc(
  "Plans",
  "In product-based planning, what comes immediately after constructing the product breakdown structure?",
  "Writing product descriptions for the identified products",
  [
    "Creating the product flow diagram",
    "Drafting work packages for every leaf product",
    "Assigning resource costs to the schedule",
  ],
  "The sequence is project product description, product breakdown structure, product descriptions, product flow diagram, then the schedule. Descriptions define each product's quality criteria before dependencies are mapped.",
);
mc(
  "Foundations",
  "Which of the following is NOT a criterion for a project to count as using PRINCE2?",
  "Using MS Project to build the stage schedules",
  [
    "Applying all seven principles",
    "Meeting the minimum requirements of each practice",
    "Using the process model and tailoring it appropriately",
  ],
  "A PRINCE2 project applies all seven principles, meets the minimum requirements of the practices and uses the tailored process model. No particular software tool is required or implied.",
);
mc(
  "People",
  "A community stakeholder fears the library refurbishment will remove public internet stations, but the baseline design fully preserves them. What is the best engagement response?",
  "Engage the stakeholder with clear, accurate communication showing that access is retained",
  [
    "Ignore the concern, because it is based on wrong information",
    "Raise a request for change to add extra stations",
    "Ask the executive to remove the stakeholder from the register",
  ],
  "The concern is real to the stakeholder even though the facts say otherwise, so the response is engagement and accurate communication. Changing the design or dropping the stakeholder would both be disproportionate.",
);
mc(
  "Quality",
  "Which of the following is NOT recorded in a product description?",
  "The project's net present value",
  [
    "The purpose and composition of the product",
    "Quality criteria and quality tolerances",
    "The quality review method and the quality skills needed",
  ],
  "A product description covers purpose, composition, derivation, format, quality criteria, quality tolerance, quality method and quality skills. Financial appraisal such as net present value belongs in the business case.",
);
mc(
  "Progress",
  "An S-curve shows actual cost running well above the planned curve with a steep upward slope. What does this indicate?",
  "Spending is running ahead of plan, signalling a possible cost overrun or tolerance breach",
  [
    "The project is consuming fewer resources and will finish under budget",
    "Product quality has improved beyond its criteria",
    "Managing product delivery has finished early",
  ],
  "An S-curve plots cumulative cost or progress against time. Actual spend above the planned curve means the project is consuming budget faster than planned, which may forecast a tolerance breach.",
);
mc(
  "Risk",
  "A risk register entry notes that approving double-shift working could finish site preparation five days early and save £2,000 in hire costs. Which response aims to guarantee the benefit is realised?",
  "Exploit",
  [
    "Enhance",
    "Share",
    "Accept",
  ],
  "Exploiting an opportunity acts to make sure it happens. Enhancing only increases its probability or impact, sharing involves a third party in capturing it, and accepting takes no proactive action.",
);
mc(
  "Issues",
  "Which of the following is NOT a configuration management practice that supports change control?",
  "Letting delivery teams edit baseline products directly without logging the change",
  [
    "Keeping accurate records of product versions, status and relationships",
    "Periodically auditing products against the configuration records",
    "Issuing product status accounts summarising the state of deliverables",
  ],
  "Configuration management records product information, audits it for accuracy and reports status through product status accounts. Unlogged edits to baselines defeat change control entirely.",
);
mc(
  "Organising",
  "A customer commissions an external supplier under a legal contract. What constraint does this commercial arrangement introduce?",
  "Contract terms and legal rights may limit how the project manager directs supplier work and handles changes",
  [
    "The supplier's team manager takes over accountability for the business case",
    "The project board is dissolved and procurement manages the contract alone",
    "Quality criteria no longer need product descriptions",
  ],
  "A contract sets legal rights and duties that project management must work within, so direction and change handling may need contract mechanisms. Accountability for the business case stays with the executive and the board still governs the project.",
);
mc(
  "Organising",
  "Which of the following is NOT a responsibility of the senior user?",
  "Providing technical guarantees for the specialist supplier resources",
  [
    "Specifying the needs of those who will use the project's outputs",
    "Committing user resources to requirements definition, testing and transition",
    "Monitoring that the solution will deliver the expected benefits",
  ],
  "The senior user represents those who will use the products: specifying needs, committing user resources and monitoring benefits. Technical guarantees for supplier resources belong to the senior supplier.",
);
mc(
  "Progress",
  "At a stage boundary the project manager reports the stage finished £2,000 under budget, but readiness rehearsals were dropped to hit the date. Why is under-spend alone not proof of stage success?",
  "Success must be shown across scope, quality, time, cost, risk and benefits; low cost can mask omitted work",
  [
    "Under-spending proves the original estimates were deliberately inflated",
    "A cost under-spend automatically triggers re-initiation",
    "Stages are never allowed to finish under budget",
  ],
  "The performance targets are connected, so a cost saving bought by skipping quality activities is not success. The board reviews the whole picture, including what was actually delivered and the risks created.",
);
mc(
  "Tailoring",
  "Which of the following is NOT a factor to consider when tailoring PRINCE2 for a small, low-complexity project?",
  "Dropping the principle of continued business justification",
  [
    "The project's scale and importance to the organisation",
    "The team's capability, experience and delivery context",
    "The risk profile, including sustainability commitments",
  ],
  "Tailoring considers scale, importance, capability, risk and the environment, but the seven principles are never tailored away. A small project still needs a business justification kept under review.",
);
mc(
  "Risk",
  "A software upgrade may cause database incompatibility and a two-day outage at cutover. The team reserves standby engineers who intervene only if the initial tests fail. What kind of response is this?",
  "A contingent plan",
  [
    "Risk avoidance",
    "Risk transfer",
    "Exploiting an opportunity",
  ],
  "A contingent (fallback) plan is prepared action triggered only if the risk occurs. The risk is neither avoided nor shifted to a third party, and it is a threat rather than an opportunity.",
);
mc(
  "Principles",
  "Which of the following is NOT a standard requirement for lessons log entries?",
  "Erasing earlier negative entries once the project closes",
  [
    "Categorising the lesson as project-specific or useful to the wider organisation",
    "Recording the trigger, context, cause and a practical recommendation",
    "Capturing early lessons from previous projects during start-up",
  ],
  "Lessons entries are categorised, given context, cause and recommendation, and start flowing from the very beginning. Uncomfortable lessons are the most valuable to keep, never deleted at closure.",
);
mc(
  "Progress",
  "A project has a baselined cost of £80,000 with a project cost tolerance of ±£5,000 set by the business layer. An exception report forecasts total spend of £87,500. How must this be handled?",
  "The project board escalates the exception to corporate, programme management or the customer",
  [
    "The project manager absorbs it using stage cost tolerance",
    "The board approves an exception plan without involving the business layer",
    "The senior supplier raises the baseline unilaterally",
  ],
  "£87,500 breaches the £85,000 project tolerance ceiling. Project tolerance belongs to the layer above the board, so the board must escalate for a decision. Stage tolerance cannot cover a project-level breach.",
);
mc(
  "Progress",
  "Which of the following is NOT part of an end stage report?",
  "Contractual salary reviews for supplier delivery personnel",
  [
    "A summary of stage performance against planned targets and tolerances",
    "An updated review of the business case and benefits forecasts",
    "A review of project objectives and the status of the overall plan",
  ],
  "The end stage report compares the stage against its plan, updates the business case and reviews objectives and overall status so the board can authorise the next stage. Supplier pay is a commercial matter, not project governance.",
);
mc(
  "Progress",
  "Which of the following is NOT an activity within directing a project?",
  "Writing detailed product descriptions for specialist work packages",
  [
    "Authorising initiation on the basis of the project brief",
    "Approving the PID and committing to the project",
    "Authorising each stage and each stage boundary",
  ],
  "Directing a project holds the board's key decisions: authorising initiation, the project itself, stages, stage boundaries, exception responses and closure. Producing management products such as product descriptions is delivery-side work.",
);

// Additional practice batch 2 (9)
mc(
  "Plans",
  "Which is NOT a minimum requirement of the plans practice?",
  "Tracking every team plan with critical path software",
  [
    "Ensuring plans support the realisation of the business case",
    "Using a product-based approach to decompose the project product description",
    "Defining the roles, responsibilities and lessons that inform planning",
  ],
  "The plans practice requires plans that deliver the business case, a product-based planning approach, defined planning roles and the use of lessons. PRINCE2 never mandates particular software.",
);
mc(
  "Quality",
  "How do quality planning and quality control differ?",
  "Planning defines the products, criteria and methods up front; control runs the checks that verify products meet them",
  [
    "Planning is done by quality assurance and control by the project board",
    "Control defines the acceptance criteria and planning updates the quality register",
    "Planning measures benefits after closure and control manages stage tolerances",
  ],
  "Quality planning sets out what quality means for each product before the work starts. Quality control is the operational activity of checking the products against those planned criteria.",
);
mc(
  "Quality",
  "Which of the following is NOT part of the quality management approach?",
  "The maximum change budget delegated to the project manager",
  [
    "The quality process covering planning, control and assurance",
    "The tools, techniques and systems used for quality activities",
    "The quality records required and where they are stored",
  ],
  "The quality management approach covers the quality process, tools, responsibilities and records. Delegated change budgets belong in the change control approach.",
);
mc(
  "Risk",
  "A risk entry reads: 'Because specialist equipment travels a single route from an overseas supplier, holiday port congestion may delay its arrival, slipping the stage by two weeks.' Which part is the risk cause?",
  "The equipment being sourced from an overseas supplier with a single transport route",
  [
    "Holiday port congestion delaying the arrival",
    "The stage slipping by two weeks",
    "The stage cost budget being exceeded",
  ],
  "Risk entries follow a cause–risk–effect structure. The cause is the existing fact (the single-route supplier), the risk is the uncertain event (congestion causing delay), and the effect is the impact on objectives (the two-week slip).",
);
mc(
  "Risk",
  "A senior database administrator monitors migration logs and runs a recovery script if the transfer fails, while the infrastructure lead answers for the overall response. What are their risk roles?",
  "The infrastructure lead is the risk owner and the administrator is the risk actionee",
  [
    "The infrastructure lead is the change authority and the administrator is project support",
    "The infrastructure lead holds project assurance and the administrator is the risk owner",
    "The infrastructure lead is the risk actionee and the administrator is the senior supplier",
  ],
  "The risk owner is accountable for managing a particular risk, while the risk actionee carries out the specific response action. One person can hold both roles, but they are distinct.",
);
mc(
  "Risk",
  "In a probability impact grid, how is the severity of a threat in a given cell calculated?",
  "By multiplying the probability score by the impact score",
  [
    "By adding the risk proximity to the cost impact",
    "By dividing the expected monetary value by the stage cost tolerance",
    "By subtracting the residual rating from the inherent rating",
  ],
  "The grid gives each risk a probability score and an impact score from the scales defined in the risk management approach; severity is their product, which decides the cell and the priority.",
);
mc(
  "Issues",
  "What is a project baseline?",
  "The set of current approved versions of management and specialist products, held under change control",
  [
    "The original unedited draft of the project mandate",
    "The cumulative actual costs recorded in the stage plan",
    "The upper cost tolerance boundary set by corporate management",
  ],
  "A baseline is the approved reference set of products at a point in time. Once baselined, products can only change through the issue and change control procedure.",
);
mc(
  "Issues",
  "Which of the following is NOT a step in the PRINCE2 issue and change control procedure?",
  "Auditing the corporate strategy",
  [
    "Capturing the issue and assessing its impact",
    "Proposing responses and deciding which to take",
    "Implementing the approved response",
  ],
  "The procedure runs capture, assess, propose, decide and implement. Auditing corporate strategy is an organisational activity, not part of handling a project issue.",
);
mc(
  "Starting and initiating",
  "Why must the PID approved at initiation be preserved throughout the project?",
  "It is the baseline against which overall project performance is assessed at closure",
  [
    "So that later financial estimates cannot be audited",
    "To stop new board members reviewing the original objectives",
    "To force automatic rejection of scope changes raised later",
  ],
  "The PID evolves as the project is re-planned, but the original approved version stays as the reference point. The end project report compares what was achieved against that initiation baseline.",
);

// Additional practice batch 3 (11)
mc(
  "Delivering and closing",
  "A technical issue raised in stage three will cost more than the project manager's delegated authority allows. Which process flow handles it?",
  "The issue is captured in controlling a stage, escalated by exception report for the board to decide in directing a project, and an exception plan, if requested, is prepared in managing a stage boundary",
  [
    "The project manager alters the PID directly and instructs the teams to absorb the cost in managing product delivery",
    "The team manager reports the issue straight to corporate management, bypassing the project manager and board",
    "The project board takes over the day-to-day stage management until the issue is resolved",
  ],
  "Each process has its part: controlling a stage captures and assesses the issue, directing a project holds the board's decision on the exception, and managing a stage boundary produces the replacement plan. Escalation never skips levels or moves day-to-day control to the board.",
);
mc(
  "Tailoring",
  "A project faces high technical uncertainty and significant risk. How should the management stages be shaped?",
  "Shorter, more frequent stages, giving the board tighter control and more decision points",
  [
    "One long delivery stage, to keep management overhead down",
    "No initiation stage, so delivery can start sooner",
    "Stages whose boundaries the suppliers decide for themselves",
  ],
  "Stage length is tailored to risk and uncertainty: the less certain the work, the more often the board should stop and review. Each boundary is a decision point on whether continued investment still makes sense.",
);
mc(
  "Starting and initiating",
  "What influences the initiation stage plan prepared during starting up a project?",
  "The corporate, programme management or customer plan",
  [
    "The detailed team plans for the first delivery stage",
    "The end project report from the initiation stage",
    "The post-project benefits review schedule",
  ],
  "The initiation stage plan is shaped by the wider environment, such as corporate or programme schedules and release windows. Team plans come later, during delivery, and the other options do not exist at start-up.",
);
mc(
  "Progress",
  "At a stage boundary the project manager provides a product status account. What is it for?",
  "Reporting the status of the products against the plan at a point in time",
  [
    "Calculating the bonus payments due to the delivery teams",
    "Setting the branding guidelines for project communications",
    "Requesting the closure of neighbouring projects",
  ],
  "A product status account summarises the state of products, usually from the product register or configuration records, so the board can see what is complete, in progress or approved when it reviews the stage.",
);
mc(
  "Business case",
  "In a commercial customer and supplier relationship, how do the two parties' business cases typically differ?",
  "The customer's case rests on the benefits of the investment, while the supplier's rests on profit from delivering the contract",
  [
    "Both business cases must use identical figures and tolerances",
    "The supplier's business case replaces the customer's project brief",
    "PRINCE2 does not allow commercial customer and supplier relationships",
  ],
  "Each organisation justifies the project from its own perspective: the customer invests for benefits, the supplier contracts for profit. PRINCE2 brings both interests together on the project board under the executive.",
);
mc(
  "Progress",
  "What happens once the project board approves an exception plan?",
  "It replaces the plan that was in exception and marks a new management stage boundary",
  [
    "The project closes automatically and the suppliers are penalised",
    "The project manager is replaced by corporate management",
    "All project tolerances are removed for the rest of the project",
  ],
  "An approved exception plan becomes the new baselined plan for the stage or project, and its approval marks a management stage boundary so progress is controlled against the revised plan.",
);
mc(
  "Principles",
  "What happens to the lessons log at project closure?",
  "Relevant lessons are reviewed, summarised into reports where required, and passed to corporate, programme management or centres of excellence",
  [
    "It is erased once the end project report is signed",
    "It is converted into a contract with the operations team",
    "It is filed unreviewed until a future project raises an exception",
  ],
  "Closing includes reviewing the lessons log so the wider organisation can reuse the experience. Lessons only count as learned when they travel onward and change how future work is done.",
);
mc(
  "Starting and initiating",
  "What is the main purpose of starting up a project?",
  "To check the prerequisites for initiation are in place, so time is not wasted on unviable proposals",
  [
    "To produce the detailed project plan and the full PID",
    "To authorise delivery and assign the first work packages",
    "To run the first delivery iterations and report to corporate",
  ],
  "Starting up a project is a short, pre-project filter: it appoints the executive and project manager, produces the project brief and initiation stage plan, and confirms the project is worth initiating. Detailed planning and delivery come later.",
);
mc(
  "Starting and initiating",
  "What triggers the starting up a project process?",
  "The project mandate being submitted by corporate, programme management or the customer",
  [
    "The first highlight report from the project manager",
    "An exception report from a delivery stage",
    "A product status account from project support",
  ],
  "The mandate carries the initial instruction and rationale for the project. Starting up a project refines it into the project brief, which the board uses to decide whether to authorise initiation.",
);
mc(
  "Delivering and closing",
  "Why is managing a stage boundary not used near the end of the final delivery stage?",
  "Because the review of the final stage is covered by the closing a project process",
  [
    "The final stage has no stage plan or tolerances to review",
    "The project manager hands over the project before the final stage ends",
    "The board approves the final stage in advance, along with the PID",
  ],
  "There is no next stage to plan after the final one, so closing a project takes over: confirming acceptance, evaluating performance against the PID and completing the closure activities.",
);
mc(
  "Delivering and closing",
  "Before a completed work package is returned to the project manager, what must the team manager demonstrate?",
  "That each product meets its quality criteria through the specified quality methods and holds the required approvals",
  [
    "That the full stage budget has been committed to the work",
    "That the project board has personally signed off every product",
    "That the products have been handed to operational support",
  ],
  "Delivering a work package means showing the products are complete against their quality criteria and approvals, with records updated. The project manager then confirms acceptance in controlling a stage; board sign-off and operational handover are not the team's steps.",
);

// Additional practice batch 4 (6)
mc(
  "Foundations",
  "Which of the following is NOT classed as a record in PRINCE2?",
  "The end stage report",
  [
    "The issue register",
    "The daily log",
    "The lessons log",
  ],
  "Management products fall into baselines, records and reports. Registers and logs are records, holding information that is continuously updated. The end stage report is a report, produced at a point in time to support a board decision.",
);
mc(
  "Organising",
  "Which of the following is NOT a responsibility of the senior supplier?",
  "Designing the communication approach for the user groups",
  [
    "Confirming the proposed specialist products are technically viable and affordable",
    "Being accountable for the supplier-side business case, where one exists",
    "Committing the supplier resources needed to deliver the stage plans",
  ],
  "The senior supplier represents those designing and building the products: technical viability, supplier resources and any supplier business case. Engaging users and their communication needs belong to the senior user side of the board.",
);
mc(
  "Tailoring",
  "What is the difference between tailoring PRINCE2 and embedding PRINCE2?",
  "Tailoring adapts the method to a specific project, while embedding makes it part of how the organisation normally works",
  [
    "Embedding changes the seven principles, while tailoring only changes stage boundaries",
    "Tailoring is done by quality assurance and embedding by the team managers",
    "Embedding creates specialist products, while tailoring combines reports into baselines",
  ],
  "Tailoring is a project-level decision, proposed by the project manager and approved by the board. Embedding is organisation-level: adopting the method across the organisation so projects follow a common corporate approach, which is what raises maturity.",
);
mc(
  "Business case",
  "Who is accountable for the business case on a PRINCE2 project, and who usually prepares it?",
  "The executive is accountable, and the project manager prepares it on their behalf",
  [
    "The senior supplier is accountable and project support prepares it",
    "The senior user is accountable and the team managers prepare it",
    "Corporate management is accountable and project assurance prepares it",
  ],
  "The executive owns the business justification throughout the project. The project manager drafts and updates the business case day to day, while project assurance provides independent checks for the board.",
);
mc(
  "Plans",
  "Which sequence represents the PRINCE2 approach to planning?",
  "Design the plan, define and analyse the products, identify activities and dependencies, prepare estimates, prepare the schedule, document the plan",
  [
    "Prepare the schedule, identify the activities, write product descriptions, then seek board approval",
    "Write the project product description, set cost budgets, draw a Gantt chart, then authorise work packages",
    "Create team plans, set stage tolerances, compile the risk register, then issue highlight reports",
  ],
  "Planning starts by designing the plan's scope and style, then uses product-based planning to define and analyse the products before activities, dependencies, estimates and the schedule are prepared. The schedule comes from the products, not before them.",
);
mc(
  "Issues",
  "How do the quality register and a configuration item record differ?",
  "The quality register summarises planned and completed quality activities, while a configuration item record holds the history, status and version of one product",
  [
    "The quality register is a baseline product and the configuration item record is a report",
    "The quality register is kept by corporate management and configuration item records by the executive",
    "The quality register captures user requirements and configuration item records capture invoices",
  ],
  "Both are records, not baselines or reports. The quality register points to the evidence that quality activities happened, such as review results and test records, while each configuration item record tracks one product's identity, versions and status for change control.",
);

// Batch 2: +60 scenario questions (30 People, 30 Practices) across a new cast.
mc(
  "People",
  "How does the people element relate to the principles, practices and processes in PRINCE2 7th edition?",
  "It enables them — the method only works when people apply the principles, practices and processes effectively",
  [
    "It replaces the need for the processes",
    "It is optional and separate from the rest of the method",
    "It applies only to the project board, not the team",
  ],
  "The people element is not an optional extra; it enables the whole method. The principles, practices and processes only deliver value when people understand and apply them well, which is why people sit at the centre.",
);
mc(
  "People",
  "An NHS trust is introducing e-rostering for its wards. Clinical staff are anxious that the new system will cut the time they spend with patients. According to the people element, what should the project do first?",
  "Engage the clinical staff early to understand their concerns and shape the change with them",
  [
    "Roll the system out to one ward without telling the others",
    "Wait until go-live to explain the benefits to staff",
    "Ask the supplier to handle all staff communication",
  ],
  "The people element stresses early, genuine engagement with those affected by change. Understanding concerns and involving staff in shaping the change builds the trust and ownership that adoption depends on.",
);
mc(
  "People",
  "Which statement best captures the difference between leadership and management in the people element?",
  "Leadership inspires and influences people towards a shared purpose; management plans, organises and controls the work",
  [
    "Leadership is only for the project board; management is only for team managers",
    "Leadership sets the budget; management writes the business case",
    "Leadership and management are the same activity under two names",
  ],
  "PRINCE2 treats leadership and management as complementary: leadership motivates and aligns people around a vision, while management brings structure, planning and control. A project needs both.",
);
mc(
  "People",
  "A festival site-operations project brings together contractors, stewards and local authorities who have never worked together. Which action best builds the collaborative working culture the people element calls for?",
  "Agree shared goals and ways of working, and create regular forums where the groups can raise issues openly",
  [
    "Keep each group in its own silo to avoid conflict",
    "Let the loudest contractor set the rules for everyone",
    "Avoid meetings so the groups can focus on their own tasks",
  ],
  "A collaborative culture is built deliberately: shared objectives, agreed ways of working and open forums let diverse groups trust one another and surface problems early rather than hiding them.",
);
two(
  "People",
  "Which two statements describe effective communication in the people element?",
  [
    "Communication is tailored to the audience and checked for understanding.",
    "Information flows in both directions, so feedback can change the plan.",
    "Sending the same long report to everyone guarantees alignment.",
    "Only the project manager needs to understand the plan.",
  ],
  [1, 2],
  "Effective communication is audience-aware and two-way: messages are tailored and confirmed, and feedback is welcomed so it can improve decisions. One-size-fits-all reports and one-way briefings do not build shared understanding.",
);
mc(
  "People",
  "A council heat-pump retrofit will disturb residents for several weeks. Some residents oppose the scheme. What does the people element suggest the project should do?",
  "Identify the affected residents, understand their concerns and keep them involved through honest, timely communication",
  [
    "Exclude opposing residents from consultation to keep the project moving",
    "Assume all residents support the scheme because it is green",
    "Communicate only with residents who already agree",
  ],
  "Stakeholder engagement means identifying everyone affected, understanding their interests and concerns, and maintaining honest dialogue — including with those who disagree. Ignoring opponents creates resistance that can derail delivery.",
);
mc(
  "People",
  "Why does the people element emphasise clear roles and responsibilities?",
  "So everyone knows what is expected of them, who decides what, and where accountability sits",
  [
    "So the project manager can make every decision alone",
    "So team members can avoid accountability",
    "So the project board can skip its meetings",
  ],
  "Clear roles remove ambiguity about expectations, decision rights and accountability. When people know their remit and how it connects to others, collaboration and decision-making become faster and cleaner.",
);
mc(
  "People",
  "A fintech payments project is moving teams to a new release process. Several experienced engineers resist, saying the old way worked fine. What is the most constructive people-focused response?",
  "Listen to their concerns, explain the reasons for the change and involve them in refining the new process",
  [
    "Discipline the engineers for resisting",
    "Implement the change without explanation to show authority",
    "Abandon the change because some people object",
  ],
  "Resistance often signals unaddressed concerns or lost expertise. Listening, explaining the rationale and involving resisters in shaping the change turns opposition into ownership and preserves valuable knowledge.",
);
mc(
  "People",
  "A newly formed project team is polite but cautious, and members are unsure how they fit together. In team-development terms, which stage is this, and what does it need?",
  "Forming — it needs clear purpose, structure and introductions to build trust",
  [
    "Performing — it needs to be left entirely alone",
    "Storming — it needs the project manager to take over all tasks",
    "Adjourning — it needs a closure party",
  ],
  "In the forming stage a team is orienting: polite, uncertain and looking for direction. Clear purpose, structure and relationship-building help it move towards trust and, later, high performance.",
);
two(
  "People",
  "Which two behaviours build trust within a project team?",
  [
    "Following through on commitments consistently.",
    "Being open about mistakes and lessons learned.",
    "Taking credit for others' work to look strong.",
    "Withholding information to keep personal leverage.",
  ],
  [1, 2],
  "Trust grows from reliability and transparency: doing what you said you would, and being honest about setbacks. Hoarding credit or information erodes the psychological safety a team needs.",
);
mc(
  "People",
  "Which approach best sustains motivation across a long project, according to the people element?",
  "Connect people's work to a meaningful purpose and recognise their contribution",
  [
    "Rely only on deadline pressure to keep people moving",
    "Keep the purpose secret so people focus on tasks",
    "Avoid recognising effort so no one feels favoured",
  ],
  "Lasting motivation comes from purpose and recognition — people who see how their work matters and feel valued stay engaged. Pressure alone burns people out and hides the meaning that drives discretionary effort.",
);
mc(
  "People",
  "Two workstream leads on a retrofit project disagree about sequencing and the tension is affecting the team. What is the best people-focused way to handle it?",
  "Bring the leads together to understand each position and agree a way forward focused on project goals",
  [
    "Ignore the disagreement and hope it resolves itself",
    "Pick a winner publicly to end the debate quickly",
    "Remove both leads from the project",
  ],
  "Constructive conflict resolution surfaces the underlying interests and works towards a shared, goal-focused agreement. Suppressing or arbitrarily deciding the dispute leaves resentment and damages collaboration.",
);
mc(
  "People",
  "What does 'psychological safety' enable in a project team?",
  "People feel able to speak up, ask questions and admit mistakes without fear of blame",
  [
    "People avoid all disagreement to keep the peace",
    "Only senior staff are allowed to raise risks",
    "Mistakes are hidden so the project looks healthy",
  ],
  "Psychological safety lets team members raise concerns, ask questions and admit errors openly. That candour is what lets a project detect problems early and learn, rather than hiding them until they explode.",
);
mc(
  "People",
  "A project team spans different cultures, disciplines and seniority. What does inclusive leadership look like here?",
  "Actively seek out and value different perspectives so quieter voices shape decisions",
  [
    "Let the most senior person decide everything to save time",
    "Assume everyone thinks the same way to avoid complexity",
    "Only consult the loudest contributors",
  ],
  "Inclusive leadership deliberately draws on diverse perspectives and makes space for quieter voices, improving decisions and belonging. Defaulting to seniority or volume wastes the team's range of insight.",
);
two(
  "People",
  "Which two actions help people move through a project-driven change?",
  [
    "Explaining why the change is needed and what it means for each role.",
    "Providing training and support so people can succeed in the new way.",
    "Announcing the change once and assuming everyone adapts instantly.",
    "Removing anyone who asks questions about the change.",
  ],
  [1, 2],
  "Helping people through change means explaining the 'why' and the personal impact, then equipping them with training and support. One-off announcements and punishing questions leave people unable or unwilling to adopt the change.",
);
mc(
  "People",
  "When analysing stakeholders for a festival project, what is the main purpose of mapping their interest and influence?",
  "To tailor engagement and communication to each stakeholder's needs and power",
  [
    "To decide which stakeholders to ignore completely",
    "To rank stakeholders so only the top one is consulted",
    "To replace the communication plan entirely",
  ],
  "Mapping interest and influence lets the project tailor how it engages each stakeholder — high-influence, high-interest stakeholders need close management, while others need appropriate information. It is about fit, not exclusion.",
);
mc(
  "People",
  "What does empowering a team manager to make decisions within their remit demonstrate?",
  "Trust and clear delegated authority, which speeds delivery and builds ownership",
  [
    "A loss of control that should be avoided at all costs",
    "That the project manager has no remaining responsibilities",
    "That accountability no longer exists",
  ],
  "Delegating decisions within a clear remit shows trust and builds ownership, letting those closest to the work act quickly. Accountability still sits within the agreed roles — empowerment is not abdication.",
);
mc(
  "People",
  "A project wants to improve how it works mid-delivery. Which people-focused habit most supports this?",
  "Regular, honest retrospectives where the team reflects and agrees small improvements",
  [
    "A single lessons report written only at the very end",
    "Blaming individuals whenever something slips",
    "Avoiding reflection so morale stays high",
  ],
  "A feedback culture uses regular, blame-free reflection to agree and test small improvements while the project can still benefit. End-only reports and blame shut down the honesty that learning needs.",
);
mc(
  "People",
  "Why is a clear, shared vision important for the people element?",
  "It gives diverse people a common purpose to align their decisions and effort",
  [
    "It removes the need for any planning",
    "It lets the project skip stakeholder engagement",
    "It guarantees the project will finish early",
  ],
  "A shared vision aligns people around why the project exists, helping them make consistent decisions and pull together. It complements planning and engagement rather than replacing them.",
);
two(
  "People",
  "Which two behaviours strengthen stakeholder relationships?",
  [
    "Being transparent about progress, including bad news.",
    "Listening to concerns and responding to them genuinely.",
    "Over-promising benefits to keep stakeholders happy.",
    "Sharing information only when stakeholders demand it.",
  ],
  [1, 2],
  "Strong stakeholder relationships rest on transparency and genuine listening — including sharing bad news early. Over-promising and reactive, grudging communication destroy trust when reality catches up.",
);
mc(
  "People",
  "A project needs skills the current team does not have. What people-focused action best addresses this?",
  "Plan how to build or acquire the needed capability, through training, recruitment or partnering",
  [
    "Rely on the existing team to absorb the work without closing the gap",
    "Defer the work until a later project, when skills may be available",
    "Allocate the work by availability rather than by the skills it needs",
  ],
  "The people element expects the project to ensure it has the capability to deliver — by developing, recruiting or partnering for missing skills. Ignoring the gap or misallocating work sets the project up to fail.",
);
mc(
  "People",
  "Which is the most effective way to recognise contribution on a project?",
  "Timely, specific acknowledgement of what someone did and the difference it made",
  [
    "A generic annual award unrelated to actual work",
    "Praising only the project manager",
    "Waiting until the project closes to mention any contribution",
  ],
  "Recognition works when it is timely and specific — naming the contribution and its impact reinforces the behaviour and shows the person their work mattered. Generic, delayed or top-only praise has little effect.",
);
mc(
  "People",
  "Early in a project the requirements are unclear and people feel uneasy. What people-focused leadership response helps most?",
  "Acknowledge the uncertainty, set a clear short-term focus and keep communication open as clarity emerges",
  [
    "Pretend everything is certain to avoid worrying people",
    "Freeze all work until every requirement is fixed",
    "Let each person guess the priorities independently",
  ],
  "Leading through ambiguity means being honest about uncertainty while giving a clear near-term focus and open communication, so people can act confidently and adapt as understanding grows.",
);
two(
  "People",
  "Which two items belong in a team's agreed ways of working?",
  [
    "How decisions are made and who is consulted.",
    "How the team shares information and raises blockers.",
    "The personal preferences of the loudest team member only.",
    "A rule that no one may question the plan.",
  ],
  [1, 2],
  "Ways of working make collaboration explicit: decision rights, consultation, information flow and how blockers are raised. They are shared agreements, not one person's preferences or a ban on healthy challenge.",
);
mc(
  "People",
  "In PRINCE2, what does clear accountability for a role mean?",
  "The role-holder owns the outcome of their decisions and can be answerable for them",
  [
    "The role-holder can pass blame to the team when things go wrong",
    "Accountability is shared so no one is specifically answerable",
    "Only the project board is ever accountable",
  ],
  "Accountability means a defined role owns the outcome of its decisions and is answerable for them. PRINCE2 assigns clear accountability (for example the executive owns the business case) so decisions have an owner.",
);
mc(
  "People",
  "A resident group fears the heat-pump retrofit will raise their bills. Which response shows the empathy the people element values?",
  "Acknowledge the fear, check the facts with them and explain honestly how costs will be managed",
  [
    "Dismiss the fear as irrational and move on",
    "Tell them the costs are none of their concern",
    "Promise the bills will definitely fall without checking",
  ],
  "Empathetic engagement acknowledges feelings, verifies facts together and communicates honestly. Dismissal or unfounded promises break trust; empathy keeps the relationship and the dialogue intact.",
);
mc(
  "People",
  "When should stakeholder engagement happen on a project?",
  "Throughout the project, adapting as stakeholders and their interests change",
  [
    "Only at the start, during initiation",
    "Only at closure, to report results",
    "Only when a stakeholder complains",
  ],
  "Engagement is continuous: stakeholders and their interests evolve, so the project keeps communicating and involving them across the lifecycle, not just at the start or end.",
);
two(
  "People",
  "Which two actions develop people during a project?",
  [
    "Giving stretch tasks with support and feedback.",
    "Sharing knowledge and coaching across the team.",
    "Keeping all expertise with one person to protect their job.",
    "Avoiding feedback so no one feels challenged.",
  ],
  [1, 2],
  "Developing people means stretch opportunities backed by support and feedback, plus knowledge-sharing and coaching. Hoarding expertise and avoiding feedback stunt growth and create fragile single points of knowledge.",
);
mc(
  "People",
  "Why should the people element connect the team to the project's intended benefits?",
  "So people understand the value their work creates and stay focused on outcomes, not just outputs",
  [
    "So the team can ignore the business case",
    "So benefits are measured only by the project board",
    "So the team focuses on tasks without needing context",
  ],
  "Connecting people to benefits keeps them oriented on the value the project exists to deliver, not just tasks completed. That outcome focus is what makes the business case real rather than a document.",
);
mc(
  "People",
  "A team member's work is slipping and it is affecting the stage. What is the most constructive people-focused first step?",
  "Have a private, supportive conversation to understand the cause and agree a way to get back on track",
  [
    "Criticise them in front of the team to set an example",
    "Immediately remove them from the project",
    "Ignore it and redistribute their work silently",
  ],
  "Constructive performance handling starts with a private, supportive conversation to find the cause — skill, clarity, workload or personal factors — and agree support. Public blame or silent workarounds damage trust and miss the real issue.",
);
mc(
  "Business case",
  "An NHS trust's e-rostering project has a business case. What is the business case chiefly used for throughout the project?",
  "To check the project remains desirable, viable and achievable and worth continuing",
  [
    "To record the daily tasks of the project team",
    "To list every stakeholder's contact details",
    "To replace the project plan",
  ],
  "The business case is the continuing justification for the project: at each decision point it is reviewed to confirm the project is still desirable, viable and achievable. If it stops being justified, the project should change or stop.",
);
mc(
  "Business case",
  "A festival site-ops project delivers a new staging layout. Which of these is a benefit rather than an output?",
  "Faster site changeovers that let the festival host more acts safely",
  [
    "The completed staging layout itself",
    "The new barriers purchased for the site",
    "The signed supplier contract",
  ],
  "Outputs are the tangible deliverables (the layout, barriers, contract); benefits are the measurable improvements they enable (faster, safer changeovers). PRINCE2 distinguishes outputs, outcomes and benefits in the business case.",
);
mc(
  "Business case",
  "When building the business case for a council heat-pump retrofit, which cost should be included to reflect the whole investment?",
  "Both the project delivery costs and the ongoing operational costs of running the heat pumps",
  [
    "Only the purchase price of the heat pumps",
    "Only the project manager's salary",
    "Only costs incurred after the project closes",
  ],
  "A sound business case considers whole-life costs — delivery plus ongoing operation and maintenance — so the investment decision reflects the true cost of owning the change, not just the upfront spend.",
);
mc(
  "Business case",
  "When are benefits typically confirmed for a project such as a fintech payments upgrade?",
  "Some during delivery, but many only after closure when the changes are embedded and measured",
  [
    "All benefits are confirmed at project initiation",
    "Benefits are never measured once the project closes",
    "Benefits are confirmed only by the supplier",
  ],
  "Benefits often realise after the project closes, once outputs are used and outcomes settle. The business case and benefits management approach plan when and how each benefit will be measured, including post-closure reviews.",
);
mc(
  "Business case",
  "A new payments platform speeds up transactions but increases the need for specialist support staff. In business-case terms, what is the extra support cost an example of?",
  "A dis-benefit — a negative consequence of the change that must be weighed against the benefits",
  [
    "A benefit, because more staff are employed",
    "An output of the project",
    "A risk that has not yet occurred",
  ],
  "A dis-benefit is an outcome perceived as negative by one or more stakeholders, such as higher ongoing support costs. The business case weighs dis-benefits against benefits to judge whether the change is worthwhile.",
);
mc(
  "Organising",
  "On the NHS e-rostering project, who is ultimately accountable for the business case and the project's continued justification?",
  "The executive",
  [
    "The senior supplier",
    "The team manager",
    "The project support role",
  ],
  "The executive owns the business case and is accountable for the project being worthwhile. The senior user and senior supplier contribute, but the executive holds the single point of accountability for justification.",
);
mc(
  "Organising",
  "On a council heat-pump retrofit, who represents the interests of the residents who will use and be affected by the heating, and specifies the required outcomes?",
  "The senior user",
  [
    "The senior supplier",
    "The executive",
    "The project manager",
  ],
  "The senior user represents those who will use the outputs and be affected by the project, specifying needs and ensuring the outcomes meet them. Here that is the residents' interest, held by the senior user role.",
);
mc(
  "Organising",
  "A festival project uses an external staging contractor. Which project board role represents the interests of those designing and building the outputs, and the resources supplying them?",
  "The senior supplier",
  [
    "The senior user",
    "The executive",
    "The change authority",
  ],
  "The senior supplier represents the interests of those creating the outputs — the designers, builders and resource providers — and ensures the supplier side is feasible and properly resourced.",
);
mc(
  "Organising",
  "What is the key distinction between the project board and the project manager in the organising practice?",
  "The board is accountable for the project's success and makes key decisions; the manager runs day-to-day delivery within the board's direction",
  [
    "The board runs daily tasks; the manager sets the budget",
    "The manager is accountable for the business case; the board does the work",
    "There is no distinction — they are the same group",
  ],
  "The project board (executive, senior user, senior supplier) is accountable for success and takes key decisions; the project manager plans and controls day-to-day delivery within the board's direction and tolerances.",
);
mc(
  "Plans",
  "A festival site-ops team starts planning by describing the staging, power and safety deliverables and their quality criteria before listing activities. Which technique is this?",
  "Product-based planning",
  [
    "Critical path analysis",
    "Earned value management",
    "Monte Carlo simulation",
  ],
  "Product-based planning starts with the products (deliverables), their descriptions and quality criteria, then derives the activities and dependencies needed to create them. It keeps the plan focused on what must be produced.",
);
mc(
  "Plans",
  "Which plan in PRINCE2 covers the whole project and is used by the project board to monitor overall progress?",
  "The project plan",
  [
    "The team plan",
    "A stage plan for the current stage only",
    "The exception plan",
  ],
  "The project plan covers the entire project and is the board's baseline for overall progress and cost. Stage plans detail the current stage; team plans detail a team's work; an exception plan replaces a plan when tolerance is breached.",
);
mc(
  "Plans",
  "Why does PRINCE2 plan in detail only for the current management stage, with the rest of the project at a higher level?",
  "Because near-term work is known well enough to detail, while later work is planned progressively as understanding grows",
  [
    "Because the project board refuses to look beyond one stage",
    "Because detailed planning is not allowed in PRINCE2",
    "Because later stages never change",
  ],
  "PRINCE2 uses rolling-wave planning: the current stage is detailed because it is well understood, while later stages stay high-level until they approach. This avoids false precision and rework as the project learns.",
);
mc(
  "Plans",
  "On a retrofit project, heat-pump installation cannot start until the electrical upgrade is complete. What does this relationship represent in the plan?",
  "A dependency between products that determines their sequence",
  [
    "A dis-benefit",
    "A tolerance",
    "A quality criterion",
  ],
  "This is a dependency: one product must exist before another can be created. Identifying dependencies lets the plan sequence activities correctly and reveals the critical path.",
);
mc(
  "Quality",
  "A fintech payments feature must process a transaction in under two seconds. In the quality practice, what is this statement?",
  "A quality criterion — a measurable standard the product must meet",
  [
    "A risk response",
    "A tolerance for the stage",
    "A benefit in the business case",
  ],
  "Quality criteria are the measurable standards a product must satisfy, recorded in its product description. 'Under two seconds' is a testable criterion against which the product will be checked.",
);
mc(
  "Quality",
  "When should the quality criteria and the method for checking a product be agreed?",
  "When the product is planned, before it is built, so everyone knows what 'done' means",
  [
    "Only after the product has failed testing",
    "At project closure, during the benefits review",
    "Never — quality is judged subjectively at the end",
  ],
  "Quality is planned up front: criteria and checking methods are agreed in the product description before development, so the team builds to a shared, testable definition of done rather than guessing.",
);
mc(
  "Quality",
  "Which activity is quality control rather than quality assurance?",
  "Testing a built payments feature against its agreed criteria",
  [
    "Independently checking that the project's quality processes are being followed",
    "Auditing whether the quality management approach is fit for purpose",
    "Reviewing the project's overall quality governance",
  ],
  "Quality control checks the products themselves (testing, inspection) against criteria. Quality assurance is independent of the project and checks that the right processes and standards are being applied — it audits the system, not the product.",
);
mc(
  "Quality",
  "Why is quality assurance kept independent of the project manager?",
  "So there is an objective check that the project's quality processes are sound and being followed",
  [
    "So the project manager can avoid all quality responsibilities",
    "So assurance can be done by the supplier alone",
    "So quality criteria can be changed without agreement",
  ],
  "Quality assurance is independent (often corporate or a separate function) to give an objective view that processes and standards are appropriate and followed. It does not remove the project manager's responsibility for delivering quality.",
);
mc(
  "Quality",
  "Residents expect the retrofit to keep their homes warm without disruption. Where should these expectations be captured so the project delivers to them?",
  "In the quality management approach and the relevant product descriptions and criteria",
  [
    "Only in the risk register",
    "Only in the lessons log",
    "Nowhere — expectations are informal",
  ],
  "Customer quality expectations are captured in the quality management approach and translated into product descriptions and measurable criteria, so the project knows what to build and how to verify it meets those expectations.",
);
mc(
  "Risk",
  "A festival project notes that heavy rain could flood the site and delay build. In the risk practice, how is this best described?",
  "An uncertain event that, if it occurs, would affect the project's objectives",
  [
    "A certainty that has already happened",
    "An issue that is currently being managed",
    "A benefit of the project",
  ],
  "A risk is an uncertain event or set of events that, should it occur, will affect objectives. Rain flooding is uncertain and future; once it actually happens and impacts the project, it becomes an issue.",
);
mc(
  "Risk",
  "During a retrofit, a supplier has already missed a delivery date and work is stalled. How should this be classified?",
  "An issue — an event that has happened and now needs managing",
  [
    "A risk, because it might get worse",
    "A dis-benefit",
    "A quality criterion",
  ],
  "An issue is something that has already occurred and requires action (a problem, a change request or an off-specification). A missed delivery that has stalled work is a present issue, not an uncertain future risk.",
);
mc(
  "Risk",
  "A fintech project worries a key integration may fail under load. It adds extra load testing and a fallback design before go-live. Which risk response is this?",
  "Mitigate — reduce the probability or impact of the threat",
  [
    "Accept — do nothing and live with it",
    "Transfer — pass the risk to a third party",
    "Avoid — remove the threat entirely by changing scope",
  ],
  "Mitigation reduces a threat's likelihood or impact through proactive action (extra testing, a fallback). It does not remove the risk entirely (avoid) or hand it to someone else (transfer); it lessens it.",
);
mc(
  "Risk",
  "A festival project buys insurance for damage to hired staging. Which risk response does this represent?",
  "Transfer — shifting the financial impact to a third party",
  [
    "Mitigate — reducing the chance of damage",
    "Avoid — cancelling the staging",
    "Exploit — making the damage certain to happen",
  ],
  "Insurance transfers the financial consequence of a threat to a third party (the insurer) for a fee. The risk event can still occur, but its financial impact is borne by someone else — a classic transfer response.",
);
mc(
  "Risk",
  "A council states it will not accept any risk that could leave residents without heating in winter. What does this statement express?",
  "The organisation's risk appetite — the amount and type of risk it is willing to take",
  [
    "A quality criterion for the heat pumps",
    "A stage tolerance for cost",
    "A benefit target",
  ],
  "Risk appetite describes the amount and type of risk an organisation is willing to pursue or accept. 'No risk of winter heating loss' sets a boundary that shapes which risk responses are acceptable on the project.",
);
mc(
  "Issues",
  "Which set correctly lists the three types of issue in PRINCE2?",
  "A request for change, an off-specification, and a problem or concern",
  [
    "A risk, a benefit and a dis-benefit",
    "A plan, a product and a process",
    "A threat, an opportunity and a tolerance",
  ],
  "Issues come in three types: a request for change (a proposed change to a baseline), an off-specification (something not meeting its criteria), and a problem or concern (anything else needing resolution).",
);
mc(
  "Issues",
  "A delivered payments feature fails its agreed two-second criterion. What type of issue is this?",
  "An off-specification — a product that does not meet its agreed criteria",
  [
    "A request for change",
    "A risk opportunity",
    "A dis-benefit",
  ],
  "An off-specification is raised when a product does not, or is forecast not to, meet its agreed criteria. A feature failing its performance criterion is exactly that, and needs a decision on correction or concession.",
);
mc(
  "Issues",
  "A stakeholder requests a change to a baselined product on a retrofit project. Who decides whether to approve it within agreed limits?",
  "The change authority, within the authority and budget delegated by the project board",
  [
    "Any team member who receives the request",
    "The supplier, without reference to the project",
    "The project manager, with unlimited authority",
  ],
  "The project board delegates change-decision authority to a change authority within set limits and a change budget. Changes beyond those limits escalate to the board, keeping control of baselined products.",
);
mc(
  "Issues",
  "What is the purpose of the issue and change control procedure?",
  "To capture, assess and decide on issues and changes in a controlled way, protecting baselined products",
  [
    "To let anyone change baselined products freely",
    "To record only risks, not issues",
    "To avoid documenting changes so delivery is faster",
  ],
  "Issue and change control ensures issues and change requests are logged, assessed for impact and decided by the right authority, so baselined products stay controlled and the project knows what has changed and why.",
);
mc(
  "Progress",
  "A project board sets the project manager time and cost limits for a stage. What are these limits called?",
  "Tolerances — the permitted deviation before escalation is required",
  [
    "Baselines",
    "Quality criteria",
    "Benefits targets",
  ],
  "Tolerance is the permitted deviation from a plan (time, cost, scope, risk, quality, benefits) before escalation. Within tolerance the manager runs the stage; if a forecast breach occurs, it is escalated to the board.",
);
mc(
  "Progress",
  "A stage is forecast to exceed its cost tolerance. What should the project manager do under 'manage by exception'?",
  "Escalate to the project board with an exception report and options, rather than continue silently",
  [
    "Absorb the overrun without telling anyone",
    "Cancel the project immediately",
    "Reduce quality secretly to stay within cost",
  ],
  "Manage by exception means the manager acts within tolerance and escalates forecast breaches to the next level with an exception report and options. The board then decides, keeping control without micromanagement.",
);
mc(
  "Progress",
  "How does the project manager track progress against what was agreed for a stage?",
  "By comparing actual and forecast performance against the baselined stage plan and reporting via checkpoint and highlight reports",
  [
    "By asking the team how they feel each morning",
    "By comparing against a plan that is never baselined",
    "By waiting until closure to look at any numbers",
  ],
  "Progress is controlled by comparing actuals and forecasts to the baselined plan, with checkpoint reports from teams feeding highlight reports to the board. Baselining gives a fixed reference to measure deviation against.",
);

// Batch 3: +100 questions mirroring exam weighting, fresh UK scenario cast.
mc(
  "Principles",
  "A water utility's smart-metering project sees installation costs rise sharply mid-delivery. Which principle requires the board to keep checking whether the project is still worth doing?",
  "Continued business justification",
  [
    "Manage by stages",
    "Focus on products",
    "Learn from experience",
  ],
  "Continued business justification means the project must remain desirable, viable and achievable at every decision point. Rising costs trigger a review of the business case, and the project changes or stops if it is no longer justified.",
);
mc(
  "Principles",
  "A rail station accessibility project starts by reviewing lessons from two earlier station upgrades. Which principle is being applied?",
  "Learn from experience",
  [
    "Manage by exception",
    "Defined roles and responsibilities",
    "Tailor to suit the project",
  ],
  "Learn from experience means lessons are sought, recorded and acted on throughout the project — at the start from previous work, during delivery, and at closure for future projects.",
);
mc(
  "Principles",
  "A university online-learning platform project documents who is accountable, who decides and who does the work before delivery begins. Which principle does this reflect?",
  "Defined roles and responsibilities",
  [
    "Continued business justification",
    "Manage by stages",
    "Focus on products",
  ],
  "Defined roles and responsibilities ensures everyone knows their remit and decision rights, so the project has clear accountability and an agreed structure of stakeholders and team members.",
);
mc(
  "Principles",
  "A housing association breaks a large repairs programme into a sequence of management stages, each with a go/no-go decision. Which principle is this?",
  "Manage by stages",
  [
    "Manage by exception",
    "Learn from experience",
    "Tailor to suit the project",
  ],
  "Manage by stages means the project is planned, monitored and controlled stage by stage, with a decision point at each boundary. A project has at least two stages: initiation and one or more delivery stages.",
);
mc(
  "Principles",
  "A retail warehouse-automation project gives the project manager cost and time limits, and only escalates when a breach is forecast. Which principle does this illustrate?",
  "Manage by exception",
  [
    "Manage by stages",
    "Focus on products",
    "Continued business justification",
  ],
  "Manage by exception sets tolerances at each level so managers act within their authority and escalate only forecast breaches. It gives the board control without micromanaging day-to-day work.",
);
mc(
  "Principles",
  "An offshore-wind grid-connection project defines its deliverables and their quality criteria before scheduling activities. Which principle is being applied?",
  "Focus on products",
  [
    "Manage by exception",
    "Learn from experience",
    "Defined roles and responsibilities",
  ],
  "Focus on products means the project agrees what it will deliver (products), their descriptions and quality criteria, before planning the activities to create them — keeping everyone aligned on outputs and acceptance.",
);
mc(
  "Principles",
  "A small charity adapting a fundraising platform scales the PRINCE2 documentation and roles to fit the project's size and risk. Which principle permits this?",
  "Tailor to suit the project",
  [
    "Continued business justification",
    "Manage by stages",
    "Manage by exception",
  ],
  "Tailor to suit the project means the method is adapted to the project's environment, size, complexity, risk and capability — while still applying all the principles. Tailoring is not optional cherry-picking of the principles.",
);
two(
  "Principles",
  "Which two of the following are PRINCE2 principles rather than practices?",
  [
    "Manage by exception",
    "Learn from experience",
    "Risk",
    "Quality",
  ],
  [1, 2],
  "The seven principles are universal and cannot be tailored away: continued business justification, learn from experience, defined roles and responsibilities, manage by stages, manage by exception, focus on products, and tailor to suit the project. Risk and quality are practices.",
);
mc(
  "People",
  "A water utility rolling out smart meters faces customer suspicion about data privacy. What people-focused action best supports adoption?",
  "Engage customers early, explain how data is used and protected, and give them a route to raise concerns",
  [
    "Install meters without explanation to avoid debate",
    "Only communicate with customers who complain",
    "Let the meter supplier handle all customer trust",
  ],
  "Adoption depends on trust. Early, honest engagement that addresses the specific concern (privacy) and offers a feedback route turns suspicion into cooperation far better than silence or one-way briefings.",
);
mc(
  "People",
  "On a rail station upgrade, contractors and station staff blame each other for delays. What is the most constructive people-focused first step?",
  "Bring both groups together to surface the underlying issues and agree shared ways of working",
  [
    "Publicly back the contractors to end the dispute",
    "Separate the groups permanently to avoid friction",
    "Ignore the tension and push the schedule harder",
  ],
  "Constructive conflict handling surfaces the real interests behind the blame and builds shared goals and ways of working. Taking sides or separating groups entrenches the division and leaves the cause unaddressed.",
);
mc(
  "People",
  "A university project team is dispersed across campuses and rarely meets. Which action best builds a collaborative culture?",
  "Create regular shared forums and agree how the team communicates, decides and shares progress",
  [
    "Rely on a single monthly email to keep everyone aligned",
    "Let each campus work independently with no shared goals",
    "Centralise every decision with one person to save time",
  ],
  "A collaborative culture is built deliberately through shared goals, agreed ways of working and regular open forums — especially important for dispersed teams who lack informal contact.",
);
mc(
  "People",
  "A housing association repairs team is anxious about a new scheduling system. Which leadership response best supports them through the change?",
  "Explain why the change is needed, listen to concerns and provide training and support",
  [
    "Mandate the system immediately and discipline anyone who struggles",
    "Assume experienced staff will adapt without support",
    "Delay the change indefinitely to avoid any discomfort",
  ],
  "Helping people through change means explaining the rationale, listening, and equipping them with training and support. Mandates without support and indefinite delay both fail to deliver adoption.",
);
mc(
  "People",
  "A retail warehouse project needs automation skills the current team lacks. What people-focused action best addresses this?",
  "Plan to build or acquire the capability through training, recruitment or partnering",
  [
    "Proceed without the skills and hope the team learns on the job",
    "Cancel the project because the skills are missing",
    "Give the work to whoever is least busy regardless of ability",
  ],
  "The people element expects the project to ensure it has the capability to deliver. Ignoring a skills gap or misallocating work sets the project up to fail; planning to close the gap is the constructive response.",
);
mc(
  "People",
  "An offshore-wind project has team members from engineering, environmental and community backgrounds. What does inclusive leadership look like here?",
  "Actively draw out and value each discipline's perspective so quieter voices shape decisions",
  [
    "Let the engineering lead decide everything because it is technical",
    "Assume everyone shares the same priorities to keep things simple",
    "Consult only the most senior people to save time",
  ],
  "Inclusive leadership deliberately uses diverse perspectives and makes space for quieter voices, improving decisions and belonging. Defaulting to one discipline or to seniority wastes the team's range of insight.",
);
mc(
  "People",
  "A bank core-migration project runs for two years. Which approach best sustains team motivation over that time?",
  "Connect people's work to a meaningful purpose and recognise contribution along the way",
  [
    "Rely on constant deadline pressure to keep people moving",
    "Keep the purpose vague so people focus only on tasks",
    "Save all recognition for the final closure party",
  ],
  "Lasting motivation comes from purpose and timely recognition. Pressure alone burns people out, and delayed or absent recognition erodes the engagement a long project needs.",
);
mc(
  "People",
  "A charity platform project wants stakeholders to trust its reporting. Which behaviour most builds that trust?",
  "Being transparent about progress, including bad news, and following through on commitments",
  [
    "Sharing only good news to keep stakeholders confident",
    "Over-promising benefits to keep everyone happy",
    "Releasing information only when stakeholders demand it",
  ],
  "Trust is built on transparency and reliability — including sharing bad news early and doing what was promised. Spin, over-promising and grudging disclosure destroy trust when reality catches up.",
);
two(
  "People",
  "Which two actions help a project team learn and improve during delivery?",
  [
    "Holding regular, blame-free retrospectives and acting on the lessons.",
    "Sharing knowledge and coaching across the team.",
    "Recording lessons only at the very end of the project.",
    "Naming and blaming individuals whenever something slips.",
  ],
  [1, 2],
  "A learning culture uses regular, blame-free reflection acted on during delivery, plus knowledge-sharing and coaching. End-only reports and blame shut down the honesty that improvement needs.",
);
mc(
  "People",
  "A telecoms fibre-rollout project maps each stakeholder's interest and influence. What is the main purpose?",
  "To tailor engagement and communication to each stakeholder's needs and power",
  [
    "To decide which stakeholders can be ignored",
    "To rank stakeholders so only the top one is consulted",
    "To replace the need for a communication plan",
  ],
  "Mapping interest and influence lets the project tailor engagement — close management for high-power, high-interest stakeholders and appropriate information for others. It is about fit, not exclusion.",
);
mc(
  "People",
  "An insurance claims-modernisation project empowers a team manager to decide within an agreed remit. What does this demonstrate?",
  "Trust and clear delegated authority, which speeds delivery and builds ownership",
  [
    "A dangerous loss of control that should be reversed",
    "That the project manager no longer has responsibilities",
    "That accountability has been removed from the project",
  ],
  "Delegating decisions within a clear remit shows trust and builds ownership, letting those closest to the work act quickly. Accountability still sits within the agreed roles — empowerment is not abdication.",
);
mc(
  "People",
  "An airport baggage-system project has a resident group worried about noise. Which response shows the empathy the people element values?",
  "Acknowledge the concern, check the facts together and explain honestly how noise will be managed",
  [
    "Dismiss the worry as irrational and move on",
    "Tell residents the noise is none of their concern",
    "Promise there will be no noise without checking",
  ],
  "Empathetic engagement acknowledges feelings, verifies facts together and communicates honestly. Dismissal or unfounded promises break trust; empathy keeps the relationship and dialogue intact.",
);
mc(
  "People",
  "A police control-room upgrade needs clear accountability for its decisions. What does accountability for a role mean in PRINCE2?",
  "The role-holder owns the outcome of their decisions and is answerable for them",
  [
    "The role-holder can pass blame to the team when things go wrong",
    "Accountability is shared so no one is specifically answerable",
    "Only the project board is ever accountable for anything",
  ],
  "Accountability means a defined role owns the outcome of its decisions and is answerable for them. PRINCE2 assigns clear accountability — for example the executive owns the business case — so decisions have an owner.",
);
mc(
  "People",
  "Why is it important to communicate honestly about what is not yet known on a project?",
  "It builds trust and lets people plan around uncertainty rather than fear it",
  [
    "It shows the project manager lacks competence",
    "It guarantees the requirements will stabilise",
    "It removes the need for a risk register",
  ],
  "Honest communication about unknowns builds trust and lets people plan sensibly around uncertainty. Pretending to certainty destroys credibility when reality emerges, and openness complements — never replaces — risk management.",
);
mc(
  "Starting and initiating",
  "What triggers the 'starting up a project' process in PRINCE2?",
  "A project mandate from corporate or programme management",
  [
    "The approval of the project initiation documentation",
    "The completion of the first delivery stage",
    "A request for change from a stakeholder",
  ],
  "Starting up a project is triggered by a project mandate — the instruction or idea that prompts the project. It does the pre-project work needed to decide whether initiation is worthwhile.",
);
mc(
  "Starting and initiating",
  "Which product is created during 'starting up a project' to outline the project and justify initiating it?",
  "The project brief",
  [
    "The project initiation documentation",
    "The end stage report",
    "The benefits management approach",
  ],
  "The project brief captures the outline scope, purpose, costs and timescales, and is used to decide whether to authorise initiation. The detailed project initiation documentation is produced later, during initiation.",
);
mc(
  "Starting and initiating",
  "Who appoints the executive and the project manager during 'starting up a project'?",
  "Corporate or programme management",
  [
    "The project manager",
    "The senior supplier",
    "The team managers",
  ],
  "Corporate or programme management appoints the executive and project manager in starting up a project. The executive then helps appoint the rest of the project board and the project management team.",
);
mc(
  "Starting and initiating",
  "What is the main purpose of the 'initiating a project' process?",
  "To establish solid foundations so the organisation can decide whether to commit to the project",
  [
    "To deliver the project's products to the customer",
    "To close the project and hand over the outputs",
    "To manage day-to-day work within a single stage",
  ],
  "Initiating a project builds the project initiation documentation and detailed plans and approaches, giving the board a sound basis to decide whether to authorise the project and commit significant resources.",
);
mc(
  "Starting and initiating",
  "Which document assembled during initiation describes how the project will be delivered and is used by the board to authorise the project?",
  "The project initiation documentation (PID)",
  [
    "The project brief",
    "The checkpoint report",
    "The work package",
  ],
  "The PID sets out the what, why, who, how and when of the project — including the business case, plans and management approaches. The board uses it to decide whether to authorise the project.",
);
mc(
  "Starting and initiating",
  "Which management approach is NOT typically created during 'initiating a project'?",
  "The end project report",
  [
    "The risk management approach",
    "The quality management approach",
    "The change control approach",
  ],
  "Initiation creates the management approaches (risk, quality, change control, communication) and the benefits management approach. The end project report is a closure product, produced at the end of the project, not during initiation.",
);
mc(
  "Starting and initiating",
  "In the 'directing a project' process, who authorises initiation and authorises the project?",
  "The project board",
  [
    "The project manager",
    "The team managers",
    "Project support",
  ],
  "Directing a project is the project board's process: it authorises initiation, authorises the project, authorises each stage, gives ad-hoc direction and authorises closure. Day-to-day management sits with the project manager.",
);
mc(
  "Starting and initiating",
  "Why does 'starting up a project' capture previous lessons before initiation?",
  "So the project learns from earlier experience and avoids repeating past mistakes",
  [
    "To replace the need for a risk register",
    "To produce the final end project report early",
    "To allow the project to skip the initiation stage",
  ],
  "Capturing previous lessons at start-up applies the 'learn from experience' principle, so the project benefits from earlier work rather than repeating mistakes. Lessons continue to be captured throughout delivery.",
);
mc(
  "Delivering and closing",
  "What is the main purpose of the 'controlling a stage' process?",
  "To assign work, monitor progress against the stage plan and keep the stage within tolerances",
  [
    "To authorise the whole project on behalf of the board",
    "To appoint the executive and project manager",
    "To hand over the final products and close the project",
  ],
  "Controlling a stage is the project manager's day-to-day work: assigning work packages, monitoring progress and tolerances, managing issues and risks, and reporting to the board via highlight reports.",
);
mc(
  "Delivering and closing",
  "In 'managing product delivery', who accepts a work package and ensures the products are created and checked?",
  "The team manager",
  [
    "The executive",
    "The project board",
    "Corporate management",
  ],
  "Managing product delivery is where the team manager accepts a work package from the project manager, plans and executes the work, checks the products against their criteria, and delivers them back.",
);
mc(
  "Delivering and closing",
  "What is a work package?",
  "An authorised set of information about one or more products, passed to a team manager to deliver",
  [
    "The board's decision to authorise the whole project",
    "A report summarising the whole project's performance",
    "The document that closes the project",
  ],
  "A work package contains the product descriptions, quality criteria, tolerances and reporting arrangements for the work being assigned. It is the agreement between the project manager and a team manager.",
);
mc(
  "Delivering and closing",
  "What triggers the 'managing a stage boundary' process?",
  "The project manager nearing the end of the current management stage",
  [
    "The receipt of the initial project mandate",
    "A team manager finishing a single work package",
    "The appointment of the executive",
  ],
  "Managing a stage boundary is triggered near the end of a stage. The project manager reviews the stage, plans the next one, updates the business case and PID, and reports to the board so it can decide whether to continue.",
);
mc(
  "Delivering and closing",
  "Which report does the project manager give the board at the end of a stage to support the continue/stop decision?",
  "The end stage report",
  [
    "The checkpoint report",
    "The project brief",
    "The work package",
  ],
  "The end stage report summarises the stage's performance and forecasts the next stage, giving the board the information to decide whether to authorise continuation. Checkpoint reports come from team managers to the project manager.",
);
mc(
  "Delivering and closing",
  "What is the purpose of the 'closing a project' process?",
  "To confirm acceptance, hand over the products, evaluate the project and recommend closure in a controlled way",
  [
    "To start the next management stage",
    "To assign work packages to team managers",
    "To appoint the project board",
  ],
  "Closing a project provides a fixed point to confirm the outputs are accepted, hand them over, review performance against the business case, capture lessons and recommend closure to the board.",
);
mc(
  "Delivering and closing",
  "Which report flows from a team manager to the project manager to show progress on a work package?",
  "The checkpoint report",
  [
    "The highlight report",
    "The end project report",
    "The exception report",
  ],
  "Checkpoint reports flow from team managers to the project manager at agreed intervals, showing work-package progress. The project manager consolidates these into highlight reports for the board.",
);
mc(
  "Foundations",
  "How does PRINCE2 distinguish a project from routine business-as-usual operations?",
  "A project is temporary and cross-functional, created to deliver a unique change, whereas operations are ongoing and repetitive",
  [
    "A project is permanent and operations are temporary",
    "A project has no uncertainty while operations are uncertain",
    "A project is always larger than any operation",
  ],
  "Projects are temporary, cross-functional and unique, delivering change with inherent uncertainty. Business-as-usual is the ongoing, repetitive work that keeps the organisation running.",
);
mc(
  "Foundations",
  "Which set best describes the characteristics of a project?",
  "Change, temporary, cross-functional, unique and uncertainty",
  [
    "Permanent, repetitive, single-function and certain",
    "Ongoing, routine, isolated and risk-free",
    "Continuous, identical, departmental and predictable",
  ],
  "PRINCE2 describes projects by five characteristics: they drive change, are temporary, are cross-functional, are unique, and carry uncertainty. These distinguish projects from routine operations.",
);
mc(
  "Foundations",
  "Why is PRINCE2 described as a generic, principle-based method?",
  "Because it can be tailored to any project regardless of type, size or sector",
  [
    "Because it only applies to IT projects",
    "Because it cannot be adapted once adopted",
    "Because it replaces the need for any planning",
  ],
  "PRINCE2 is generic and principle-based: its principles are universal, while its practices, processes and documentation are tailored to the project's context, so it suits any type, size or sector of project.",
);
mc(
  "Business case",
  "A water utility smart-metering project delivers new meters. Which of these is an outcome rather than an output?",
  "Customers changing their behaviour to use less water after seeing their usage data",
  [
    "The installed smart meters themselves",
    "The meter-reading software purchased",
    "The signed installation contract",
  ],
  "Outputs are the deliverables (meters, software, contract); outcomes are the results of using them (changed customer behaviour); benefits are the measurable improvements that follow (reduced water loss). PRINCE2 separates all three.",
);
mc(
  "Business case",
  "A rail station upgrade lists three options: do nothing, do the minimum, and do more. Why does the business case compare options?",
  "To show that the chosen approach offers the best balance of benefits, costs and risks against the alternatives",
  [
    "To prove that doing nothing is always the best choice",
    "To avoid having to estimate any costs",
    "To remove the need for board approval",
  ],
  "The business case compares options — typically do nothing, do the minimum and do more — to justify the selected approach as the best value. This demonstrates the investment is worthwhile versus the alternatives.",
);
mc(
  "Business case",
  "A university platform project's benefits will only appear once staff adopt the new system. Where is the plan for measuring these benefits recorded?",
  "In the benefits management approach",
  [
    "In the risk register",
    "In the checkpoint report",
    "In the work package",
  ],
  "The benefits management approach defines how and when each benefit will be measured and reviewed, including post-closure reviews. It links the business case's expected benefits to actual measurement.",
);
mc(
  "Business case",
  "A housing association repairs project expects faster job completion but higher software licensing costs. What is the higher licensing cost an example of?",
  "A dis-benefit",
  [
    "A benefit",
    "An output",
    "A quality criterion",
  ],
  "A dis-benefit is an outcome perceived as negative by stakeholders, such as higher ongoing costs. The business case weighs dis-benefits against benefits to judge whether the change is worthwhile overall.",
);
mc(
  "Business case",
  "Who is accountable for the business case on a retail warehouse-automation project?",
  "The executive",
  [
    "The senior supplier",
    "The project manager",
    "The team manager",
  ],
  "The executive owns the business case and is accountable for the project's continued justification. The project manager maintains it day to day, but accountability sits with the executive.",
);
mc(
  "Business case",
  "When should the business case be reviewed on an offshore-wind grid-connection project?",
  "At every stage boundary and whenever significant changes affect its viability",
  [
    "Only once, at project initiation",
    "Only at closure, after all spend is committed",
    "Never, once the board has approved it",
  ],
  "Continued business justification requires the business case to be reviewed at each decision point — especially stage boundaries — and when changes affect viability, so the project can change or stop if no longer justified.",
);
mc(
  "Business case",
  "A bank core-migration business case includes both delivery costs and years of ongoing support. What is this approach called?",
  "Whole-life costing",
  [
    "Tolerance setting",
    "Product-based planning",
    "Quality assurance",
  ],
  "Whole-life costing considers the total cost of owning the change — delivery plus operation, maintenance and eventual disposal — so the investment decision reflects the true cost, not just upfront spend.",
);
mc(
  "Business case",
  "A charity platform project's business case states the problem, the expected benefits, the costs, the timescale and the risks. What is its core purpose?",
  "To provide the continuing justification for undertaking and continuing the project",
  [
    "To list the daily tasks of the project team",
    "To record every stakeholder's contact details",
    "To replace the project plan entirely",
  ],
  "The business case is the documented justification for the project: it explains why the project is worthwhile and is kept under review so the project remains desirable, viable and achievable.",
);
mc(
  "Business case",
  "A telecoms fibre project finishes delivery, but the take-up benefits will be measured over the following year. What does this illustrate?",
  "Benefits often realise after closure, so post-project reviews are planned",
  [
    "All benefits must be confirmed before delivery starts",
    "Benefits cannot be measured once a project closes",
    "Only the supplier can confirm benefits",
  ],
  "Many benefits realise after closure once outputs are used and outcomes settle. The benefits management approach plans post-closure reviews so the organisation can confirm whether the expected value was achieved.",
);
mc(
  "Organising",
  "On a water utility smart-metering project, who represents the interests of the customers who will use the meters and specifies the required outcomes?",
  "The senior user",
  [
    "The senior supplier",
    "The executive",
    "The project manager",
  ],
  "The senior user represents those who will use the outputs and be affected by the project, specifying needs and ensuring the outcomes meet them. Here that is the customers' interest.",
);
mc(
  "Organising",
  "On a hospital refurbishment board, the executive and senior user cannot agree on a change. Who has the deciding vote?",
  "The executive, who holds ultimate accountability and the casting vote",
  [
    "The senior supplier, as the delivery expert",
    "The project manager, who runs the project day to day",
    "The senior user, because users receive the benefits",
  ],
  "The board represents business, user and supplier interests, but the executive is ultimately accountable for the project and has the casting vote when the board cannot reach agreement.",
);
mc(
  "Organising",
  "What is the project manager's role in the organising practice?",
  "To plan and control day-to-day delivery within the board's direction and tolerances",
  [
    "To be accountable for the business case and authorise the project",
    "To represent the users and specify the required outcomes",
    "To independently audit the project's quality processes",
  ],
  "The project manager runs day-to-day delivery within the board's direction and agreed tolerances. The board is accountable for success; the manager plans, monitors and controls the work.",
);
mc(
  "Organising",
  "What is the purpose of project support on a university platform project?",
  "To provide administrative and configuration-management services to the project",
  [
    "To be accountable for the project's business case",
    "To authorise each management stage",
    "To represent the supplier's commercial interests",
  ],
  "Project support provides administration, advice and configuration-management services — maintaining records, plans and reports. It supports the project manager but does not hold board accountability.",
);
mc(
  "Organising",
  "A housing association project sets up a change authority. What is its role?",
  "To decide on change requests within the authority and budget delegated by the board",
  [
    "To authorise the whole project",
    "To appoint the executive",
    "To independently audit quality assurance",
  ],
  "The board delegates change-decision authority to a change authority within set limits and a change budget. Changes beyond those limits escalate to the board, keeping control of baselined products.",
);
mc(
  "Organising",
  "Which document defines how and when the project will communicate with its stakeholders?",
  "The communication management approach",
  [
    "The risk register",
    "The end stage report",
    "The product description",
  ],
  "The communication management approach describes the information needs of stakeholders and how, when and by whom communication will be delivered, so engagement is planned rather than ad hoc.",
);
two(
  "Organising",
  "Which two roles sit on the project board?",
  [
    "Executive",
    "Senior user",
    "Team manager",
    "Project support",
  ],
  [1, 2],
  "The project board comprises the executive, senior user and senior supplier. Team managers and project support are part of the project management team but do not sit on the board.",
);
mc(
  "Organising",
  "Why does PRINCE2 require a single point of accountability for the project's success?",
  "So there is clear ownership of the investment decision, held by the executive",
  [
    "So the project manager can avoid all responsibility",
    "So accountability is spread thinly across the team",
    "So the supplier can make all the decisions",
  ],
  "PRINCE2 places single-point accountability for the project with the executive, who owns the business case. Clear ownership avoids the diffusion of responsibility that comes with shared, vague accountability.",
);
mc(
  "Plans",
  "What is the correct first step of product-based planning?",
  "Write the project product description",
  [
    "Create the product breakdown structure",
    "Draw the product flow diagram",
    "Estimate the activity durations",
  ],
  "Product-based planning starts with the project product description (the overall deliverable and its acceptance criteria), then the product breakdown structure, then product descriptions, then the product flow diagram, then activities and estimates.",
);
mc(
  "Plans",
  "A retail warehouse-automation team decomposes the overall deliverable into hardware, software and documentation, then breaks each into smaller products. Which product-based planning output are they building?",
  "The product breakdown structure",
  [
    "The product flow diagram",
    "The project product description",
    "The work package",
  ],
  "The product breakdown structure decomposes the project's outputs into a hierarchy of products. The product flow diagram then shows the sequence and dependencies in which those products are created.",
);
mc(
  "Plans",
  "What does a product description contain?",
  "A product's purpose, composition, quality criteria and the method to check it",
  [
    "The project's overall budget and tolerances",
    "The list of stakeholders and their interests",
    "The risk responses for the project",
  ],
  "A product description defines what a product is, its quality criteria and how it will be checked, so the team builds to a shared, testable definition of done and acceptance is objective.",
);
mc(
  "Plans",
  "A retail warehouse project produces a plan to replace the stage plan after a forecast tolerance breach. What is this called?",
  "An exception plan",
  [
    "A team plan",
    "The project product description",
    "A checkpoint report",
  ],
  "An exception plan is produced when a stage (or project) is forecast to breach tolerance and the board requests it. If approved, it replaces the affected plan as the new baseline.",
);
mc(
  "Plans",
  "What does the product flow diagram show?",
  "The sequence and dependencies in which products are created",
  [
    "The hierarchy of products",
    "The project's risk appetite",
    "The board's reporting calendar",
  ],
  "The product flow diagram shows the order and dependencies of products, which then drives the sequencing of activities and helps identify the critical path.",
);
mc(
  "Plans",
  "Which plan is produced by a team manager for the work in a work package?",
  "A team plan",
  [
    "The project plan",
    "The exception plan",
    "The initiation stage plan",
  ],
  "Team plans detail the work a team manager will deliver for a work package. The project plan covers the whole project; stage plans cover a management stage; exception plans replace a plan after a breach.",
);
mc(
  "Plans",
  "Why does PRINCE2 baseline a plan once it is approved?",
  "To provide a fixed reference against which actual progress and forecasts can be measured",
  [
    "To prevent any reporting until closure",
    "To allow anyone to change the plan freely",
    "To remove the need for tolerances",
  ],
  "Baselining fixes an approved version of the plan so deviation can be measured. Changes to a baseline go through change control, keeping progress reporting meaningful and controlled.",
);
mc(
  "Plans",
  "An offshore-wind project lists installation, testing and commissioning activities with their durations and dependencies. What planning activity is this?",
  "Scheduling — sequencing activities and estimating their timing",
  [
    "Writing the project product description",
    "Setting the risk appetite",
    "Appointing the project board",
  ],
  "Scheduling sequences activities, estimates durations and resources, and maps dependencies to produce a timetable. It follows product-based planning, which defines the products the activities must create.",
);
mc(
  "Plans",
  "Which of the following is typically included in a plan?",
  "Products, activities, estimates, dependencies, resources and tolerances",
  [
    "Only a list of risks",
    "Only the stakeholder contact details",
    "Only the final end project report",
  ],
  "A plan contains the products to deliver, the activities and their sequence, estimates of time and cost, resources, dependencies, assumptions and the tolerances within which it will be controlled.",
);
mc(
  "Quality",
  "A water utility defines that each smart meter must read accurately within a stated tolerance. What is this statement?",
  "A quality criterion",
  [
    "A risk response",
    "A stage tolerance",
    "A dis-benefit",
  ],
  "Quality criteria are the measurable standards a product must meet, recorded in its product description. They make acceptance objective and testable rather than a matter of opinion.",
);
mc(
  "Quality",
  "What is the purpose of the quality management approach?",
  "To define how quality will be planned, assured and controlled on the project",
  [
    "To record the project's risks and responses",
    "To authorise each management stage",
    "To list the stakeholders and their interests",
  ],
  "The quality management approach sets out the quality standards, roles, tools and techniques for quality planning, assurance and control, so the project knows how it will deliver to the required quality.",
);
mc(
  "Quality",
  "Which activity is quality assurance rather than quality control?",
  "Independently checking that the project's quality processes are appropriate and being followed",
  [
    "Testing a meter against its accuracy criterion",
    "Inspecting a delivered product for defects",
    "Reviewing a product against its quality criteria",
  ],
  "Quality assurance is independent of the project and checks that the right processes and standards are applied. Quality control checks the products themselves against their criteria.",
);
mc(
  "Quality",
  "What is recorded in the quality register?",
  "The planned and completed quality activities and their results",
  [
    "The project's risks and their responses",
    "The stakeholder communication schedule",
    "The list of change requests",
  ],
  "The quality register summarises the quality activities planned and carried out — such as reviews and tests — and points to the evidence that products met their criteria. It is a record, not a baseline.",
);
mc(
  "Quality",
  "In the quality review technique, who is responsible for keeping the review focused on finding defects rather than solving them?",
  "The chair",
  [
    "The presenter",
    "The reviewers",
    "The project board",
  ],
  "The chair runs the quality review meeting, keeping it focused on identifying defects against the criteria. Reviewers prepare and raise defects; the presenter walks the product through; actions are agreed and followed up.",
);
mc(
  "Quality",
  "When are a product's quality criteria agreed?",
  "When the product is planned, before it is built",
  [
    "Only after the product fails testing",
    "At project closure during the benefits review",
    "Never — quality is judged subjectively at the end",
  ],
  "Quality is planned up front: criteria and checking methods are agreed in the product description before development, so the team builds to a shared, testable definition of done.",
);
mc(
  "Quality",
  "A rail station product is delivered but does not meet its agreed criteria. What is raised?",
  "An off-specification",
  [
    "A request for change",
    "A benefit",
    "A risk opportunity",
  ],
  "An off-specification is raised when a product does not, or is forecast not to, meet its agreed criteria. It is logged as an issue and a decision is made on correction, replacement or concession.",
);
mc(
  "Quality",
  "Where are the customer's overall quality expectations for a project captured?",
  "In the project product description and the quality management approach",
  [
    "Only in the risk register",
    "Only in the lessons log",
    "Nowhere — expectations stay informal",
  ],
  "The customer's quality expectations are captured in the project product description (with acceptance criteria) and the quality management approach, then translated into individual product criteria.",
);
mc(
  "Quality",
  "Who is responsible for ensuring products are checked against their quality criteria before delivery?",
  "The team manager, through quality control",
  [
    "The executive, through quality assurance",
    "Corporate management, through the board",
    "The senior user, through the benefits review",
  ],
  "Quality control — checking products against their criteria — is carried out by those creating them, typically the team manager. Quality assurance is independent and checks the processes, not the individual products.",
);
mc(
  "Risk",
  "A water utility notes that a supplier may deliver meters late. In the risk practice, how is this best described?",
  "An uncertain event that, if it occurs, would affect the project's objectives",
  [
    "An issue that has already happened",
    "A benefit of the project",
    "A quality criterion",
  ],
  "A risk is an uncertain future event that would affect objectives if it occurred. Once the late delivery actually happens and impacts the project, it becomes an issue to be managed.",
);
mc(
  "Risk",
  "What is the purpose of the risk register?",
  "To record and track identified risks, their assessment, owners and responses",
  [
    "To list the project's products and their criteria",
    "To record the stakeholder communication plan",
    "To baseline the project plan",
  ],
  "The risk register captures each risk's description, probability, impact, owner, actionee and response status, so risks are actively managed rather than forgotten.",
);
mc(
  "Risk",
  "A rail project decides to fix the scope so a particular threat cannot occur. Which risk response is this?",
  "Avoid",
  [
    "Mitigate",
    "Transfer",
    "Accept",
  ],
  "Avoid removes the threat entirely, often by changing the plan or scope so the risk can no longer arise. Mitigate reduces likelihood or impact; transfer shifts the impact to a third party; accept lives with it.",
);
mc(
  "Risk",
  "A university project buys insurance for damage to hired equipment. Which risk response is this?",
  "Transfer",
  [
    "Avoid",
    "Mitigate",
    "Exploit",
  ],
  "Insurance transfers the financial consequence of a threat to a third party for a fee. The event can still occur, but its financial impact is borne by the insurer — a classic transfer response.",
);
mc(
  "Risk",
  "A housing association identifies a chance to finish repairs early and reinvest the saving. It assigns extra resource to make that chance certain. Which opportunity response is this?",
  "Exploit",
  [
    "Enhance",
    "Share",
    "Accept",
  ],
  "Exploit makes an opportunity certain to happen, removing the uncertainty so the benefit is realised. Enhance increases probability or impact; share passes ownership to a third party better able to capture it; accept takes it if it comes.",
);
mc(
  "Risk",
  "What is the difference between a risk owner and a risk actionee?",
  "The owner is accountable for managing the risk; the actionee carries out the specific response actions",
  [
    "The owner carries out actions; the actionee is accountable for the risk",
    "They are two names for the same role",
    "The owner is always the executive; the actionee is always the supplier",
  ],
  "The risk owner is accountable for ensuring the risk is managed and the response is effective; the risk actionee implements the specific actions. One owner can have several actionees.",
);
mc(
  "Risk",
  "A retail project sets aside a sum to cover the cost of risks that may occur. What is this called?",
  "A risk budget",
  [
    "A change budget",
    "A tolerance",
    "A dis-benefit",
  ],
  "A risk budget is a sum set aside to fund responses to risks that occur, separate from the change budget. It is part of the project's cost planning for uncertainty.",
);
mc(
  "Risk",
  "An offshore-wind project assesses each risk by its probability and its impact. Why?",
  "To prioritise risks and decide proportionate responses",
  [
    "To remove the need for a risk register",
    "To guarantee no risk will ever occur",
    "To replace the business case",
  ],
  "Assessing probability and impact lets the project rank risks and focus effort on the most significant, choosing responses proportionate to the exposure rather than treating all risks equally.",
);
mc(
  "Risk",
  "A bank states it will not accept any risk that could expose customer data. What does this express?",
  "The organisation's risk appetite",
  [
    "A quality criterion",
    "A stage tolerance for cost",
    "A benefit target",
  ],
  "Risk appetite describes the amount and type of risk an organisation is willing to take. A zero-tolerance stance on data exposure sets a boundary that shapes which responses are acceptable.",
);
mc(
  "Issues",
  "Which of the following would NOT be logged as an issue on a housing association project?",
  "A risk that has not yet occurred",
  [
    "A request to change a baselined product",
    "A product that fails its agreed criteria",
    "A general concern raised by a stakeholder",
  ],
  "Issues are present events: a request for change, an off-specification, or a problem or concern. A risk is an uncertain future event managed in the risk register; it only becomes an issue if it actually occurs.",
);
mc(
  "Issues",
  "A stakeholder asks to add a feature to a baselined product on a charity platform project. What type of issue is this?",
  "A request for change",
  [
    "An off-specification",
    "A risk opportunity",
    "A dis-benefit",
  ],
  "A request for change is a proposal to alter a baselined product, specification or plan. It is assessed for impact and decided by the change authority within its delegated limits.",
);
mc(
  "Issues",
  "What is the purpose of configuration management in the issue practice?",
  "To track the identity, version and status of products so changes are controlled",
  [
    "To measure the project's benefits after closure",
    "To appoint the project board",
    "To set the project's risk appetite",
  ],
  "Configuration management records each product's identity, versions and status, so the project knows what exists, what has changed and which version is current — underpinning controlled change.",
);
mc(
  "Issues",
  "A change authority approves changes within a set sum of money. What is that sum called?",
  "A change budget",
  [
    "A risk budget",
    "A tolerance",
    "A quality criterion",
  ],
  "A change budget is a sum delegated to the change authority to fund approved changes. Changes beyond it escalate to the board, keeping financial control of change.",
);
mc(
  "Issues",
  "What should happen before a change request is decided?",
  "Its impact on time, cost, quality, risk and benefits is assessed",
  [
    "It is implemented immediately to save time",
    "It is ignored unless the supplier agrees",
    "It is decided by whoever received it first",
  ],
  "Change control requires an impact assessment so the change authority can make an informed decision. Implementing without assessment loses control of baselined products and their knock-on effects.",
);
mc(
  "Issues",
  "A telecoms project logs a problem that is neither a change request nor an off-specification. What type of issue is it?",
  "A problem or concern",
  [
    "A request for change",
    "An off-specification",
    "A benefit",
  ],
  "The third issue type, a problem or concern, covers anything else that needs resolution — for example a general question or difficulty raised by a stakeholder that is not a change or an off-specification.",
);
mc(
  "Issues",
  "Why are baselined products protected by change control?",
  "So changes are assessed and authorised, keeping the project's scope and plans controlled",
  [
    "So no one can ever propose a change",
    "So the supplier can change products freely",
    "So quality criteria can be removed without agreement",
  ],
  "Once baselined, products can only change through authorised change control. This keeps scope, cost and plans controlled and ensures the project knows what has changed and why.",
);
mc(
  "Issues",
  "An insurance project's change authority receives a request that exceeds its delegated authority. What should it do?",
  "Escalate the request to the project board for a decision",
  [
    "Approve it anyway to keep the project moving",
    "Reject it without assessment",
    "Pass it to the team manager to decide",
  ],
  "Changes beyond the change authority's delegated limits or budget must escalate to the project board. This preserves the board's control over significant changes to baselined products.",
);
mc(
  "Progress",
  "Which set lists the six aspects of performance for which tolerances can be set in PRINCE2?",
  "Time, cost, scope, risk, quality and benefits",
  [
    "Time, cost, scope, risk, quality and reputation",
    "Only time and cost",
    "Only scope and quality",
  ],
  "Tolerances can be set for six aspects: time, cost, scope, risk, quality and benefits. They define the permitted deviation before escalation is required at each management level.",
);
mc(
  "Progress",
  "A stage is forecast to exceed its time tolerance. What should the project manager do?",
  "Escalate to the board with an exception report and options",
  [
    "Absorb the delay without telling anyone",
    "Cancel the project immediately",
    "Reduce quality secretly to recover the time",
  ],
  "Manage by exception requires forecast breaches to be escalated to the next level with an exception report and options. The board then decides, keeping control without micromanagement.",
);
mc(
  "Progress",
  "Which report does the project manager send the board at regular intervals to summarise stage progress?",
  "The highlight report",
  [
    "The checkpoint report",
    "The end project report",
    "The project brief",
  ],
  "Highlight reports give the board a regular summary of stage progress against the plan. Checkpoint reports feed them from team managers; end stage and end project reports come at boundaries and closure.",
);
mc(
  "Progress",
  "What is the purpose of an exception report?",
  "To describe a forecast tolerance breach, its causes and the options for the board to decide",
  [
    "To summarise routine progress within tolerance",
    "To hand over the final products",
    "To appoint the project board",
  ],
  "An exception report is produced when a breach is forecast. It explains the deviation, its causes and consequences, and presents options (often with an exception plan) for the board to decide.",
);
mc(
  "Progress",
  "Why does PRINCE2 compare actual and forecast performance against a baseline?",
  "To detect deviation early and decide whether corrective action or escalation is needed",
  [
    "To avoid having to report to the board",
    "To allow the plan to change without control",
    "To remove the need for tolerances",
  ],
  "Comparing actuals and forecasts to the baseline reveals deviation early, so the manager can act within tolerance or escalate a forecast breach. The baseline is the fixed reference that makes this possible.",
);
mc(
  "Progress",
  "Who sets the project-level tolerances for the project manager?",
  "The project board",
  [
    "The project manager",
    "The team managers",
    "Project support",
  ],
  "The board sets project tolerances for the project manager; the manager sets stage tolerances for team managers within those limits. This cascade of tolerances is how manage by exception works across levels.",
);
mc(
  "Progress",
  "A team manager forecasts a work package will breach its tolerance. What should they do?",
  "Raise it with the project manager, who decides whether escalation to the board is needed",
  [
    "Hide the breach and recover the time secretly",
    "Escalate directly to corporate management",
    "Cancel the work package without telling anyone",
  ],
  "Team managers escalate forecast breaches to the project manager, who assesses whether the stage tolerance is threatened and whether the board must be informed. Escalation follows the management levels.",
);
mc(
  "Progress",
  "What is the relationship between checkpoint reports and highlight reports?",
  "Checkpoint reports from teams feed the project manager's highlight reports to the board",
  [
    "Highlight reports feed checkpoint reports to the teams",
    "They are the same report under two names",
    "Checkpoint reports go directly to the board, bypassing the manager",
  ],
  "Team managers send checkpoint reports to the project manager, who consolidates them into highlight reports for the board. This gives a clear reporting chain from work package to project level.",
);

// Batch 4: +100 questions, deeper concept coverage across the UK cast.
mc(
  "Principles",
  "Why must every PRINCE2 project have at least two management stages?",
  "Because there must be an initiation stage plus at least one delivery stage, with a decision point between them",
  [
    "Because each team manager must own a separate stage",
    "Because the principles require exactly seven stages",
    "Because every product must be delivered in its own stage",
  ],
  "Manage by stages requires a minimum of two stages: initiation and at least one delivery stage. The boundary between them gives the board a go/no-go decision before significant delivery spend is committed.",
);
mc(
  "Principles",
  "A project board wants to drop the principles it finds inconvenient. What does PRINCE2 say?",
  "All seven principles are universal and must be applied; tailoring applies to the practices, processes and documentation, not the principles",
  [
    "The board may drop any principle it chooses",
    "Only the executive decides which principles apply",
    "Principles are optional once the project is authorised",
  ],
  "The principles are the universal, mandatory core of PRINCE2 — a project is not PRINCE2 if it omits them. Tailoring adapts the practices, processes and documentation to the context while keeping all seven principles.",
);
mc(
  "Principles",
  "A factory-automation project keeps a lessons log and reviews it at each stage boundary. Which principle does this directly serve?",
  "Learn from experience",
  [
    "Manage by exception",
    "Focus on products",
    "Continued business justification",
  ],
  "Learn from experience means lessons are sought, recorded and acted on throughout the project. Reviewing the lessons log at stage boundaries ensures earlier learning actually shapes later decisions.",
);
mc(
  "Principles",
  "What is the main benefit of applying 'manage by exception' on a large project?",
  "The board focuses on key decisions while managers act within delegated authority, avoiding micromanagement",
  [
    "It removes the need for any reporting to the board",
    "It lets the project manager change the business case freely",
    "It guarantees the project will finish within budget",
  ],
  "Manage by exception sets tolerances at each level so managers run their work within authority and escalate only forecast breaches. This gives the board control of the important decisions without micromanaging daily work.",
);
mc(
  "Principles",
  "A food manufacturer's project agrees acceptance criteria for each product before work begins. Which principle is being applied?",
  "Focus on products",
  [
    "Manage by stages",
    "Learn from experience",
    "Manage by exception",
  ],
  "Focus on products means agreeing what will be delivered and its quality criteria before planning activities, so everyone shares a clear, testable definition of what 'done' and 'acceptable' mean.",
);
mc(
  "Principles",
  "A project's business case is reviewed at every stage boundary to confirm it is still worthwhile. Which principle does this directly support?",
  "Continued business justification",
  [
    "Defined roles and responsibilities",
    "Focus on products",
    "Tailor to suit the project",
  ],
  "Continued business justification requires the project to remain desirable, viable and achievable. Reviewing the business case at each boundary is how the board confirms the project is still justified before continuing.",
);
mc(
  "Principles",
  "Which statement about tailoring PRINCE2 is correct?",
  "The practices, processes and documentation are adapted to the project, but all seven principles are still applied",
  [
    "Tailoring means choosing which principles to apply",
    "Tailoring is only allowed on IT projects",
    "Once tailored, the method no longer needs a business case",
  ],
  "Tailoring adapts the method to the project's size, complexity, risk and environment — scaling documentation, roles and processes — while keeping all seven principles. It is not permission to drop the universal core.",
);
two(
  "Principles",
  "Which two of the following are universal principles that cannot be tailored away?",
  [
    "Manage by stages",
    "Focus on products",
    "Risk",
    "Plans",
  ],
  [1, 2],
  "Manage by stages and focus on products are two of the seven universal principles. Risk and plans are practices, which can be tailored in how they are applied but still exist within the method.",
);
mc(
  "Principles",
  "A construction project defines who is accountable for each decision before delivery starts. Which principle does this reflect?",
  "Defined roles and responsibilities",
  [
    "Manage by exception",
    "Continued business justification",
    "Learn from experience",
  ],
  "Defined roles and responsibilities ensures an agreed structure with clear accountability and decision rights, so everyone knows their remit and how they connect to others before work begins.",
);
mc(
  "People",
  "On a factory-automation project, team members admit mistakes openly and challenge ideas without fear. What does this indicate?",
  "A high level of psychological safety in the team",
  [
    "A lack of discipline that the manager should correct",
    "That the team has no clear roles",
    "That the project has no quality criteria",
  ],
  "Psychological safety lets people speak up, admit errors and challenge ideas without fear of blame. It is a strength that enables early problem detection and learning, not a discipline problem.",
);
mc(
  "People",
  "An airport baggage-system team has moved past politeness and is now arguing about how to work. In team-development terms, which stage is this?",
  "Storming — differences emerge and the team needs help to agree ways of working",
  [
    "Forming — the team is still orienting politely",
    "Performing — the team is working at full effectiveness",
    "Adjourning — the team is disbanding",
  ],
  "Storming is the stage where differences and conflict surface as people jockey for position. Skilled facilitation and agreed ways of working help the team move through it towards norming and performing.",
);
mc(
  "People",
  "A police control-room project has two leads in open disagreement that is affecting morale. What is the most constructive people-focused approach?",
  "Facilitate a discussion to understand each position and agree a goal-focused way forward",
  [
    "Back the more senior lead publicly to end it quickly",
    "Separate the leads onto different projects permanently",
    "Ignore the conflict and hope it fades",
  ],
  "Constructive conflict resolution surfaces the underlying interests and works towards a shared, goal-focused agreement. Taking sides or avoidance leaves resentment and the root cause unaddressed.",
);
two(
  "People",
  "Which two features make project communication effective?",
  [
    "Messages are tailored to the audience and checked for understanding.",
    "Feedback flows back so it can improve decisions.",
    "The same long report is sent to everyone regardless of need.",
    "Only the project manager is kept fully informed.",
  ],
  [1, 2],
  "Effective communication is audience-aware and two-way: messages are tailored and confirmed, and feedback is welcomed so it can improve decisions. Blanket reports and one-way briefings do not build shared understanding.",
);
mc(
  "People",
  "A food manufacturer's new-product-line project keeps stakeholders involved from start to finish. Why is continuous engagement important?",
  "Because stakeholders and their interests change, so engagement must adapt across the lifecycle",
  [
    "Because engagement is only needed at initiation",
    "Because stakeholders never change their views",
    "Because engagement replaces the need for a plan",
  ],
  "Stakeholder engagement is continuous: interests and influence evolve, so the project keeps communicating and involving people throughout, not just at the start or end.",
);
mc(
  "People",
  "On an energy grid-connection project, how do leadership and management complement each other?",
  "Leadership aligns people around a shared purpose; management brings planning, structure and control",
  [
    "Leadership is for the board only; management is for the team only",
    "Leadership sets tolerances; management writes the business case",
    "They are identical activities with different labels",
  ],
  "PRINCE2 treats leadership and management as complementary: leadership motivates and aligns people around a vision, while management provides the planning, structure and control to deliver. A project needs both.",
);
mc(
  "People",
  "A water utility project brings together engineers, contractors and community representatives. Which action best builds a collaborative culture?",
  "Agree shared goals and ways of working, with regular open forums for raising issues",
  [
    "Keep each group in its own silo to avoid friction",
    "Let the largest contractor set the rules for everyone",
    "Avoid joint meetings so groups focus on their own tasks",
  ],
  "A collaborative culture is built deliberately through shared objectives, agreed ways of working and open forums, letting diverse groups trust one another and surface problems early.",
);
mc(
  "People",
  "A university estate project runs for three years. Which approach best sustains motivation?",
  "Connect people's work to a meaningful purpose and recognise contribution throughout",
  [
    "Rely on relentless deadline pressure",
    "Keep the purpose vague so people focus on tasks",
    "Reserve all recognition for the closure event",
  ],
  "Lasting motivation comes from purpose and timely recognition. Pressure alone burns people out, and delayed or absent recognition erodes the engagement a long project needs.",
);
mc(
  "People",
  "Which is the most effective way to recognise a contribution on a rail project?",
  "Timely, specific acknowledgement of what was done and the difference it made",
  [
    "A generic annual award unrelated to the work",
    "Praising only the project manager",
    "Waiting until closure to mention any contribution",
  ],
  "Recognition works when it is timely and specific — naming the contribution and its impact reinforces the behaviour and shows the person their work mattered. Generic or delayed praise has little effect.",
);
mc(
  "People",
  "A bank core-migration team spans many disciplines and seniority levels. What does inclusive leadership look like?",
  "Actively drawing out and valuing different perspectives so quieter voices shape decisions",
  [
    "Letting the most senior person decide everything",
    "Assuming everyone thinks alike to keep things simple",
    "Consulting only the loudest contributors",
  ],
  "Inclusive leadership deliberately uses diverse perspectives and makes space for quieter voices, improving decisions and belonging. Defaulting to seniority or volume wastes the team's range of insight.",
);
mc(
  "People",
  "Why should a leader adapt their leadership style to the team's level of maturity?",
  "Different stages of team development need different levels of direction and support",
  [
    "Because PRINCE2 requires a single fixed leadership style",
    "So the loudest team member always sets the direction",
    "Because mature teams need more micromanagement, not less",
  ],
  "As a team develops it needs different leadership: more direction early on, then more delegation as it matures. Adapting style to the team's stage builds capability and ownership rather than applying one approach to every situation.",
);
mc(
  "People",
  "Why should a project manager delegate decisions within a clear remit rather than decide everything?",
  "It builds ownership and speeds decisions while keeping accountability clear",
  [
    "It removes the manager's accountability for outcomes",
    "It lets the team ignore the project's tolerances",
    "It means the manager no longer needs to monitor progress",
  ],
  "Delegating within an agreed remit puts decisions close to the work, building ownership and speed. Accountability stays with the manager, tolerances still apply, and progress still needs monitoring — delegation is not abdication.",
);
mc(
  "People",
  "An insurance claims project faces a customer group worried about job losses. Which response shows empathy?",
  "Acknowledge the concern, check the facts together and explain honestly how impacts will be managed",
  [
    "Dismiss the worry as irrational",
    "Tell the group the impacts are none of their concern",
    "Promise there will be no job losses without checking",
  ],
  "Empathetic engagement acknowledges feelings, verifies facts together and communicates honestly. Dismissal or unfounded promises break trust; empathy keeps the relationship and dialogue intact.",
);
mc(
  "People",
  "A manufacturing project manager notices a quiet engineer has valuable concerns but never speaks in meetings. What should they do?",
  "Create space for the engineer to contribute and actively invite their perspective",
  [
    "Assume silence means agreement and move on",
    "Only listen to the most vocal contributors",
    "Speak for the engineer to save time",
  ],
  "Inclusive leadership makes space for quieter voices and actively draws out their perspective, improving decisions and belonging. Assuming silence is agreement or only hearing the loudest wastes valuable insight.",
);
mc(
  "Starting and initiating",
  "Which activity belongs to 'starting up a project' rather than 'initiating a project'?",
  "Appointing the executive and the project manager",
  [
    "Producing the project initiation documentation",
    "Creating the detailed business case",
    "Producing the risk management approach",
  ],
  "Starting up a project does the pre-project work: appointing the executive and project manager, capturing previous lessons, outlining the business case and preparing the project brief. The detailed PID and approaches come during initiation.",
);
mc(
  "Starting and initiating",
  "What is the project brief used for?",
  "To outline the project and provide a basis for deciding whether to authorise initiation",
  [
    "To record the detailed day-to-day work of each team",
    "To hand over the final products at closure",
    "To log all project risks and responses",
  ],
  "The project brief captures the outline scope, purpose, costs and timescales, and is used by the board to decide whether initiation is worthwhile. The detailed PID is produced later, during initiation.",
);
mc(
  "Starting and initiating",
  "What is the purpose of the initiation stage plan?",
  "To plan the work needed to produce the project initiation documentation",
  [
    "To plan the entire project's delivery in detail",
    "To record the lessons from previous projects",
    "To hand over the products to the customer",
  ],
  "The initiation stage plan covers the work of the initiation stage — producing the PID and its components. The full project plan is produced during initiation, not before it.",
);
mc(
  "Starting and initiating",
  "The board reviews the PID at the end of initiation. What decision does it make?",
  "Whether to authorise the project and commit the resources for delivery",
  [
    "Whether to appoint the team managers",
    "Whether to close the project immediately",
    "Whether to skip the next management stage",
  ],
  "At the end of initiation the board uses the PID to decide whether to authorise the project — committing significant resources to delivery — or to stop. This is a key directing decision.",
);
mc(
  "Starting and initiating",
  "Which approach, created during initiation, defines how benefits will be measured and reviewed?",
  "The benefits management approach",
  [
    "The risk management approach",
    "The change control approach",
    "The quality management approach",
  ],
  "The benefits management approach defines how and when each benefit will be measured and reviewed, including post-closure reviews, linking the business case's expected benefits to actual measurement.",
);
mc(
  "Starting and initiating",
  "In 'directing a project', which decision authorises the work to produce the PID?",
  "Authorising initiation",
  [
    "Authorising a stage",
    "Authorising closure",
    "Authorising a work package",
  ],
  "Directing a project includes authorising initiation (the work to produce the PID), authorising the project, authorising each stage, giving ad-hoc direction and authorising closure. Work packages are authorised by the project manager, not the board.",
);
mc(
  "Starting and initiating",
  "Why is the communication management approach created during initiation?",
  "To plan how stakeholders will be kept informed and engaged throughout the project",
  [
    "To record the project's risks",
    "To baseline the project plan",
    "To appoint the project board",
  ],
  "The communication management approach describes stakeholders' information needs and how, when and by whom communication will be delivered, so engagement is planned from the outset rather than ad hoc.",
);
mc(
  "Starting and initiating",
  "What is assembled during 'initiating a project' to give the board a basis for its authorisation decision?",
  "The project initiation documentation",
  [
    "The end project report",
    "The checkpoint report",
    "The project mandate",
  ],
  "Initiating a project assembles the PID — the business case, plans and management approaches — giving the board a sound basis to decide whether to authorise the project and commit resources.",
);
mc(
  "Starting and initiating",
  "Where does a project mandate typically come from?",
  "Corporate or programme management, as the trigger for the project",
  [
    "The team managers during delivery",
    "The supplier after products are built",
    "The end project report at closure",
  ],
  "A project mandate comes from corporate or programme management (or sometimes a customer) and triggers starting up a project. It is the instruction or idea that prompts the project to be considered.",
);
mc(
  "Delivering and closing",
  "In 'controlling a stage', how does the project manager assign work to teams?",
  "By issuing authorised work packages to team managers",
  [
    "By authorising the whole project",
    "By appointing the executive",
    "By writing the end project report",
  ],
  "Controlling a stage includes assigning work through work packages — authorised sets of product information passed to team managers — and monitoring progress against the stage plan within tolerances.",
);
mc(
  "Delivering and closing",
  "Which item is NOT typically part of a work package?",
  "The board's decision to authorise the whole project",
  [
    "Product descriptions and quality criteria",
    "Tolerances for the work",
    "Reporting arrangements",
  ],
  "A work package contains product descriptions, quality criteria, tolerances and reporting arrangements for the assigned work. Authorising the whole project is a board directing decision, not part of a work package.",
);
mc(
  "Delivering and closing",
  "What does the team manager do on accepting a work package in 'managing product delivery'?",
  "Agrees the work, plans it and ensures the products are created and checked against their criteria",
  [
    "Authorises the next management stage",
    "Appoints the project board",
    "Writes the project initiation documentation",
  ],
  "In managing product delivery the team manager accepts the work package, plans and executes the work, checks the products against their quality criteria, and delivers them back to the project manager.",
);
mc(
  "Delivering and closing",
  "Which activity is part of 'managing a stage boundary'?",
  "Planning the next stage and updating the business case and PID for the board's review",
  [
    "Appointing the executive and project manager",
    "Issuing work packages to team managers",
    "Handing over the final products to the customer",
  ],
  "Managing a stage boundary reviews the current stage, plans the next, updates the business case and PID, and reports to the board so it can decide whether to authorise continuation.",
);
mc(
  "Delivering and closing",
  "What is a key activity in 'closing a project'?",
  "Confirming acceptance of the products and handing them over to the customer",
  [
    "Authorising the initiation stage",
    "Assigning work packages for the next stage",
    "Appointing the senior supplier",
  ],
  "Closing a project confirms the outputs are accepted, hands them over, reviews performance against the business case, captures lessons and recommends closure to the board — a controlled end point.",
);
mc(
  "Delivering and closing",
  "A board instructs premature closure of a construction project. What is the project manager's responsibility?",
  "Secure salvageable work, highlight the gaps closure creates and wind the project down in an orderly way",
  [
    "Stop all work instantly and disband the team with no further action",
    "Produce an exception plan to reverse the board's decision",
    "Hand everything to project support and leave",
  ],
  "Premature closure still needs a controlled shutdown: protecting work in progress that has value, telling corporate what is left unfinished, and completing closure activities so nothing is simply abandoned.",
);
mc(
  "Delivering and closing",
  "What is the purpose of the end project report?",
  "To review the project's performance against its objectives and capture lessons at closure",
  [
    "To summarise progress within a single stage",
    "To assign work to team managers",
    "To authorise the initiation stage",
  ],
  "The end project report reviews how the project performed against its business case and objectives, captures lessons and confirms the handover, giving the board the basis to authorise closure.",
);
mc(
  "Delivering and closing",
  "When are post-project benefits reviews typically carried out?",
  "After closure, once the outputs are in use and benefits can be measured",
  [
    "Only during the initiation stage",
    "Before any products are delivered",
    "Never, once the project closes",
  ],
  "Many benefits realise after closure once outputs are used and outcomes settle. The benefits management approach plans post-project reviews so the organisation can confirm whether expected value was achieved.",
);
mc(
  "Foundations",
  "How does a project differ from a programme?",
  "A project delivers specific outputs; a programme coordinates related projects and activities to achieve strategic outcomes and benefits",
  [
    "A programme is smaller than a project",
    "A project is permanent while a programme is temporary",
    "A programme has no business case",
  ],
  "A project is a temporary endeavour delivering specific outputs. A programme coordinates related projects and change activities to achieve strategic outcomes and benefits that would not be available from managing them separately.",
);
mc(
  "Foundations",
  "Why can PRINCE2 be used alongside Agile or other delivery methods?",
  "Because it is a generic, principle-based framework that can be tailored and integrated with other approaches",
  [
    "Because it forbids any other method being used",
    "Because it only applies to waterfall IT projects",
    "Because it replaces the need for any delivery technique",
  ],
  "PRINCE2 is generic and principle-based, so it can be tailored and combined with delivery approaches such as Agile. PRINCE2 provides the governance and direction; the delivery method creates the products.",
);
mc(
  "Business case",
  "A water utility compares 'do nothing', 'do the minimum' and 'do more' for smart metering. What is this called?",
  "Options appraisal",
  [
    "Tolerance setting",
    "Quality assurance",
    "Configuration management",
  ],
  "Options appraisal compares the alternatives — typically do nothing, do the minimum and do more — to justify the chosen approach as the best balance of benefits, costs and risks. It is a core part of the business case.",
);
mc(
  "Business case",
  "A rail project's business case shows the investment pays back its cost in three years. What kind of measure is this?",
  "An investment appraisal measure (payback)",
  [
    "A quality criterion",
    "A risk response",
    "A stage tolerance",
  ],
  "Investment appraisal techniques such as payback, net present value and return on investment help judge whether the investment is worthwhile. Payback measures how long it takes to recover the initial cost.",
);
mc(
  "Business case",
  "A university project delivers a platform (output), staff use it differently (outcome), and teaching time is saved. What is the saved teaching time?",
  "A benefit",
  [
    "An output",
    "An outcome",
    "A dis-benefit",
  ],
  "The platform is the output; changed working is the outcome; the measurable improvement (saved teaching time) is the benefit. PRINCE2 distinguishes outputs, outcomes and benefits in the business case.",
);
mc(
  "Business case",
  "What three tests must a project continually pass to remain justified?",
  "Desirable, viable and achievable",
  [
    "Fast, cheap and large",
    "Popular, simple and permanent",
    "Optional, informal and flexible",
  ],
  "Continued business justification requires the project to remain desirable (worth the benefits), viable (able to deliver) and achievable (the benefits are realistic). If any test fails, the project should change or stop.",
);
mc(
  "Business case",
  "Who maintains the business case day to day on a housing association project?",
  "The project manager, under the executive's accountability",
  [
    "The senior supplier, independently",
    "The team managers, collectively",
    "Project support, without oversight",
  ],
  "The project manager maintains and updates the business case day to day, but the executive remains accountable for it and for the project's continued justification.",
);
mc(
  "Business case",
  "A retail project identifies a negative consequence of its change. How should the business case treat it?",
  "As a dis-benefit to be weighed against the benefits when judging whether the change is worthwhile",
  [
    "As a benefit, because it is a consequence",
    "As an output to be delivered",
    "As a quality criterion to be tested",
  ],
  "A dis-benefit is an outcome perceived as negative by stakeholders. The business case weighs dis-benefits against benefits so the investment decision reflects the full picture, not just the positives.",
);
mc(
  "Business case",
  "A bank project's benefits will be owned by a business department after closure. Why does this matter?",
  "Because benefits need an owner who will embed the change and measure the value after the project ends",
  [
    "Because the project manager must measure all benefits forever",
    "Because benefits cannot be owned by anyone",
    "Because the supplier owns all benefits by default",
  ],
  "Benefits need an accountable owner — usually in the business — who embeds the change and measures the value, often after closure. Without an owner, expected benefits may never be realised.",
);
mc(
  "Business case",
  "When is the business case first developed in outline?",
  "During 'starting up a project', then detailed during initiation",
  [
    "Only at project closure",
    "Only after the first delivery stage",
    "It is never written down",
  ],
  "An outline business case is developed in starting up a project (within the project brief) and refined into a detailed business case during initiation, then kept under review throughout the project.",
);
mc(
  "Business case",
  "An offshore-wind project's costs rise but its benefits also increase. What should the board do?",
  "Review the business case to confirm the project is still desirable, viable and achievable",
  [
    "Continue automatically because benefits rose",
    "Stop immediately because costs rose",
    "Ignore both changes until closure",
  ],
  "Continued business justification requires a review whenever significant changes affect viability. The board weighs the updated costs and benefits to confirm the project remains worthwhile before continuing.",
);
mc(
  "Organising",
  "Which responsibility belongs to the project board rather than the project manager?",
  "Authorising the project and each management stage",
  [
    "Issuing work packages to team managers",
    "Producing checkpoint reports",
    "Maintaining the issue register day to day",
  ],
  "The board directs the project: authorising initiation, the project, each stage and closure, and giving ad-hoc direction. Day-to-day tasks such as work packages and registers sit with the project manager and team.",
);
mc(
  "Organising",
  "What is project assurance, and who is it independent of?",
  "An independent check that the project is being run correctly, independent of the project manager",
  [
    "A daily task performed by the project manager",
    "A supplier-only check of product quality",
    "A report written by team managers",
  ],
  "Project assurance (business, user and supplier assurance) is independent of the project manager and checks that the project is being run correctly from each interest. It supports the board's accountability.",
);
mc(
  "Organising",
  "Which assurance role checks that the project remains worthwhile from the business perspective?",
  "Business assurance, supporting the executive",
  [
    "Supplier assurance, supporting the senior supplier",
    "User assurance, supporting the senior user",
    "Quality control, supporting the team manager",
  ],
  "Business assurance supports the executive and checks the project remains justified from the business perspective. User assurance supports the senior user; supplier assurance supports the senior supplier.",
);
mc(
  "Organising",
  "What is the team manager's role in the organising practice?",
  "To deliver the products in a work package to the agreed quality criteria",
  [
    "To be accountable for the business case",
    "To authorise each management stage",
    "To represent the users on the board",
  ],
  "Team managers accept work packages and ensure the products are created and checked against their criteria. They are part of the project management team but do not sit on the board.",
);
mc(
  "Organising",
  "A project sets up a change authority with a delegated budget. What does this enable?",
  "Faster decisions on changes within agreed limits, without escalating everything to the board",
  [
    "The removal of all change control",
    "Unlimited authority to change baselined products",
    "The supplier deciding all changes alone",
  ],
  "Delegating change authority within limits and a budget lets routine changes be decided quickly while significant changes still escalate to the board, balancing speed and control.",
);
mc(
  "Organising",
  "Why does PRINCE2 identify stakeholders and their interests during initiation?",
  "So engagement and communication can be planned to meet their needs and manage their influence",
  [
    "So stakeholders can be excluded from decisions",
    "So only the most powerful stakeholder is consulted",
    "So the project can avoid a communication plan",
  ],
  "Identifying stakeholders and their interests lets the project plan appropriate engagement and communication, managing influence and expectations rather than reacting to problems later.",
);
two(
  "Organising",
  "Which two statements about the executive role are correct?",
  [
    "The executive owns the business case.",
    "The executive is the single point of accountability for the project.",
    "The executive represents the supplier's commercial interests.",
    "The executive issues work packages to team managers.",
  ],
  [1, 2],
  "The executive owns the business case and is the single point of accountability for the project. The senior supplier represents supplier interests; issuing work packages is the project manager's task.",
);
mc(
  "Organising",
  "How can roles be tailored on a small charity project?",
  "One person may hold several roles, provided accountability and the board's interests are still covered",
  [
    "The principles can be dropped to save effort",
    "The business case can be omitted entirely",
    "No roles are needed on small projects",
  ],
  "On small projects roles can be combined — for example the executive and senior user — as long as accountability and the business, user and supplier interests are still represented. The principles still apply.",
);
mc(
  "Plans",
  "When is the full project plan first produced?",
  "During initiating a project, as part of the PID",
  [
    "During starting up a project, within the project brief",
    "At the first delivery stage boundary",
    "Only at project closure",
  ],
  "Starting up produces only the initiation stage plan. The full project plan is developed during initiation and forms part of the PID, giving the board its overall baseline before delivery is authorised.",
);
mc(
  "Plans",
  "What is the project product description?",
  "A description of the overall deliverable, its acceptance criteria and the customer's quality expectations",
  [
    "A list of all project risks",
    "The board's reporting calendar",
    "A record of all change requests",
  ],
  "The project product description defines the overall output of the project, its acceptance criteria and the customer's quality expectations, so everyone agrees what the project must ultimately deliver.",
);
mc(
  "Plans",
  "Which is a recognised estimating technique in the plans practice?",
  "Bottom-up estimating from the activities and products",
  [
    "Estimating by guessing the final cost only",
    "Ignoring dependencies to save time",
    "Setting tolerances before defining products",
  ],
  "Estimating techniques include bottom-up (from activities/products), top-down and comparative estimating. Bottom-up builds the estimate from the detailed work, giving a defensible basis for the plan.",
);
mc(
  "Plans",
  "What does the critical path represent in a schedule?",
  "The longest sequence of dependent activities, determining the shortest possible project duration",
  [
    "The cheapest set of activities",
    "The activities with the most risks",
    "The products with the highest quality criteria",
  ],
  "The critical path is the longest sequence of dependent activities; any delay on it delays the project. Identifying it helps focus control on the activities that determine the finish date.",
);
mc(
  "Plans",
  "Why does PRINCE2 use rolling-wave planning?",
  "Because near-term work is detailed while later work is planned progressively as understanding grows",
  [
    "Because the board refuses to look beyond one stage",
    "Because detailed planning is forbidden",
    "Because later stages never change",
  ],
  "Rolling-wave planning details the current stage, which is well understood, while later stages stay high-level until they approach. This avoids false precision and rework as the project learns.",
);
mc(
  "Plans",
  "A plan is approved and fixed as the reference for measuring progress. What is this called?",
  "Baselining",
  [
    "Tailoring",
    "Escalating",
    "Concessioning",
  ],
  "Baselining fixes an approved version of a plan so actual and forecast performance can be measured against it. Changes to a baseline go through change control.",
);
mc(
  "Plans",
  "Which dependency type means a product cannot start until another is finished?",
  "A finish-to-start dependency",
  [
    "A dis-benefit",
    "A tolerance",
    "A quality criterion",
  ],
  "A finish-to-start dependency means one product must be complete before another can begin. Mapping dependencies lets the plan sequence activities correctly and reveals the critical path.",
);
mc(
  "Plans",
  "What is the purpose of an exception plan?",
  "To replace a plan after a forecast tolerance breach, if the board approves it",
  [
    "To record routine progress within tolerance",
    "To appoint the project board",
    "To hand over the final products",
  ],
  "An exception plan is produced when a stage or project is forecast to breach tolerance and the board requests it. If approved, it replaces the affected plan as the new baseline.",
);
mc(
  "Quality",
  "Which sequence correctly describes the quality practice?",
  "Quality planning, then quality control, with quality assurance independent throughout",
  [
    "Quality assurance, then quality control, then quality planning",
    "Quality control only, with no planning",
    "Quality planning only, with no checking",
  ],
  "The quality practice plans the criteria and methods up front, controls quality by checking products against criteria, and assures quality independently by checking the processes are appropriate and followed.",
);
mc(
  "Quality",
  "In a quality review, what is the presenter's role?",
  "To walk the reviewers through the product being reviewed",
  [
    "To keep the meeting focused on finding defects",
    "To independently audit the project's processes",
    "To authorise the next management stage",
  ],
  "The presenter walks the product through the review; the chair keeps the meeting focused on defects; the reviewers prepare and raise defects; agreed actions are followed up and recorded.",
);
mc(
  "Quality",
  "What is a concession in the quality practice?",
  "Accepting a product that does not fully meet its criteria, through an authorised decision",
  [
    "Automatically increasing the stage budget",
    "Removing the product's quality criteria without agreement",
    "Skipping quality control to save time",
  ],
  "A concession is an authorised decision to accept a product that is off-specification, usually after assessing the impact. It is a controlled choice, not a silent lowering of standards.",
);
mc(
  "Quality",
  "Where are the acceptance criteria for the overall project deliverable recorded?",
  "In the project product description",
  [
    "In the risk register",
    "In the checkpoint report",
    "In the lessons log",
  ],
  "The project product description records the overall deliverable's acceptance criteria and the customer's quality expectations, so the project knows what must be true for the output to be accepted.",
);
mc(
  "Quality",
  "A corporate team audits whether a project's quality processes are fit for purpose and being followed. What is this an example of?",
  "Quality assurance",
  [
    "Quality control",
    "Quality planning",
    "A quality review of a single product",
  ],
  "Quality assurance is independent of the project and checks that the right processes and standards are appropriate and followed. Quality control checks individual products against their criteria; quality planning sets the criteria up front.",
);
mc(
  "Quality",
  "What does quality control primarily check?",
  "The products themselves, against their agreed quality criteria",
  [
    "The project's governance, independently of the team",
    "The stakeholder communication plan",
    "The board's authorisation decisions",
  ],
  "Quality control checks the products against their criteria through testing, inspection and review. Quality assurance, by contrast, independently checks that the right processes are being applied.",
);
mc(
  "Quality",
  "A product's quality tolerance is exceeded. What should happen?",
  "The deviation is logged and escalated for an authorised decision",
  [
    "The criteria are silently lowered to match the product",
    "The product is accepted without record",
    "The stage budget is automatically increased",
  ],
  "When a product falls outside its quality tolerance it is off-specification: logged as an issue and escalated for a decision on correction, replacement or concession. Standards are not silently lowered.",
);
mc(
  "Quality",
  "What is the quality register used for?",
  "To summarise planned and completed quality activities and point to their evidence",
  [
    "To record the project's risks and responses",
    "To baseline the project plan",
    "To list stakeholder contact details",
  ],
  "The quality register summarises the quality activities planned and carried out — reviews, tests — and points to the evidence that products met their criteria. It is a record, not a baseline.",
);
mc(
  "Risk",
  "What does the risk management approach define?",
  "How risks will be identified, assessed, managed and reported on the project",
  [
    "The project's product breakdown structure",
    "The board's authorisation calendar",
    "The stakeholder communication schedule",
  ],
  "The risk management approach sets out the risk procedure, tools, roles, scales and reporting, so risk management is consistent and proportionate across the project.",
);
mc(
  "Risk",
  "Which field is typically recorded for each risk in the risk register?",
  "Its probability, impact, owner and response status",
  [
    "The product's quality criteria",
    "The stakeholder's contact details",
    "The stage's cost baseline only",
  ],
  "The risk register records each risk's description, probability, impact, proximity, owner, actionee and response status, so risks are actively tracked and managed rather than forgotten.",
);
mc(
  "Risk",
  "A project increases the probability of an opportunity without making it certain. Which response is this?",
  "Enhance",
  [
    "Exploit",
    "Share",
    "Accept",
  ],
  "Enhance increases an opportunity's probability or impact. Exploit makes it certain; share passes ownership to a third party better able to capture it; accept takes the opportunity if it arises.",
);
mc(
  "Risk",
  "A project passes ownership of an opportunity to a partner better placed to capture it. Which response is this?",
  "Share",
  [
    "Exploit",
    "Enhance",
    "Avoid",
  ],
  "Share passes ownership of an opportunity to a third party better able to capture it for the project's benefit, often in exchange for a share of the gain. It is an opportunity response, not a threat response.",
);
mc(
  "Risk",
  "A project introduces a fallback supplier to reduce a delivery risk, but this creates a new dependency on that supplier. What should the project do?",
  "Identify and manage the new risk created by the response, alongside the original risk",
  [
    "Ignore the new dependency because the original risk is reduced",
    "Remove the original risk from the register immediately",
    "Accept the original risk and cancel the fallback",
  ],
  "A response can create a secondary risk — here, a new dependency on the fallback supplier. It must be identified, assessed and managed alongside the original risk, not ignored because the first risk improved.",
);
mc(
  "Risk",
  "What is the difference between risk appetite and risk tolerance?",
  "Appetite is the amount of risk an organisation seeks or accepts; tolerance is the specific deviation a project can bear before escalation",
  [
    "They are identical terms",
    "Appetite applies only to opportunities; tolerance only to threats",
    "Tolerance is set by the supplier; appetite by the team",
  ],
  "Risk appetite is the organisation's broad willingness to take risk; risk tolerance is the specific, measurable deviation a project or stage can bear before escalation. Appetite shapes the tolerances set.",
);
mc(
  "Risk",
  "When should risks be reviewed on a project?",
  "Continuously, and formally at stage boundaries and when significant changes occur",
  [
    "Only once, at initiation",
    "Only at closure",
    "Never, once the register is written",
  ],
  "Risk management is continuous: risks are reviewed as the project progresses, formally at stage boundaries and when changes occur, so new risks are caught and existing responses stay effective.",
);
mc(
  "Risk",
  "Why should a project consider the combined effect of several related risks?",
  "Because their aggregate exposure can threaten objectives even when each looks small alone",
  [
    "Because risks must always be transferred together",
    "Because the risk register can only hold one risk",
    "Because individual risks never affect the business case",
  ],
  "Risks can interact, so their combined probability and impact may be far greater than any single entry suggests. Assessing aggregation helps the project see the true exposure to its objectives and respond proportionately.",
);
mc(
  "Issues",
  "What does the issue and change control approach define?",
  "How issues and change requests are captured, assessed, decided and recorded",
  [
    "How products are tested against criteria",
    "How benefits are measured after closure",
    "How the board is appointed",
  ],
  "The issue and change control approach sets out the procedure for logging, assessing and deciding issues and changes, the roles and authorities involved, and the records kept, so change is controlled.",
);
mc(
  "Issues",
  "What is a configuration item record?",
  "A record of one product's identity, version, status and history",
  [
    "A summary of the whole project's progress",
    "The board's authorisation decision",
    "The project's risk register",
  ],
  "A configuration item record tracks one product's identity, versions and status over time, so the project knows what exists, what has changed and which version is current — underpinning controlled change.",
);
mc(
  "Issues",
  "What is the first step when an issue is raised?",
  "Capture and log it in the issue register",
  [
    "Implement the change immediately",
    "Escalate it to corporate management",
    "Delete it if it seems minor",
  ],
  "Issue control starts by capturing and logging the issue so it is tracked. It is then assessed for impact and decided by the appropriate authority — not implemented or discarded on receipt.",
);
mc(
  "Issues",
  "A change request is assessed for its effect on time, cost, quality, risk and benefits. What is this called?",
  "An impact assessment",
  [
    "A quality review",
    "A benefits review",
    "A tolerance cascade",
  ],
  "An impact assessment examines how a proposed change affects the project's performance aspects, so the change authority can make an informed decision before authorising or rejecting it.",
);
mc(
  "Issues",
  "Why are issues prioritised by severity and urgency?",
  "So the most significant and time-critical issues are addressed first",
  [
    "So all issues are treated identically",
    "So the supplier decides which issues matter",
    "So issues can be ignored until closure",
  ],
  "Prioritising by severity and urgency ensures effort goes to the issues that most threaten objectives or need quick action, rather than treating every issue equally or leaving them to pile up.",
);
mc(
  "Issues",
  "A baselined product needs to change. What must happen first?",
  "A request for change is raised, assessed and authorised through change control",
  [
    "The team changes it immediately to save time",
    "The supplier changes it without reference to the project",
    "The criteria are removed so no change is needed",
  ],
  "Once baselined, a product can only change through authorised change control: a request is raised, its impact assessed, and the change authority (or board) decides. This keeps scope and plans controlled.",
);
mc(
  "Issues",
  "Who can approve a change within the delegated change budget?",
  "The change authority",
  [
    "Any team member",
    "The supplier alone",
    "Project support, without oversight",
  ],
  "The change authority decides changes within its delegated authority and budget. Changes beyond those limits escalate to the project board, preserving control of significant change.",
);
mc(
  "Issues",
  "What is the issue register used for?",
  "To record and track all issues, their type, status and decisions",
  [
    "To record only risks",
    "To baseline the project plan",
    "To list the project's products",
  ],
  "The issue register captures every issue — request for change, off-specification, problem or concern — with its status, assessment and decision, so issues are tracked to resolution.",
);
mc(
  "Progress",
  "Who sets stage tolerances for team managers?",
  "The project manager, within the project tolerances set by the board",
  [
    "The board, directly for each team",
    "The team managers, for themselves",
    "Corporate management, for each work package",
  ],
  "Tolerances cascade: the board sets project tolerances for the project manager, who sets stage tolerances for team managers within those limits. This is how manage by exception works across levels.",
);
mc(
  "Progress",
  "What is the purpose of a highlight report?",
  "To give the board a regular summary of stage progress against the plan",
  [
    "To report a forecast tolerance breach with options",
    "To hand over the final products",
    "To assign work to a team manager",
  ],
  "Highlight reports give the board a regular summary of stage progress, risks and issues. An exception report is different — it is raised specifically for a forecast breach, with options for decision.",
);
mc(
  "Progress",
  "What triggers an exception report?",
  "A forecast breach of a tolerance at the relevant management level",
  [
    "Routine progress within tolerance",
    "The appointment of a new team manager",
    "The completion of a single product",
  ],
  "An exception report is triggered when a breach is forecast. It explains the deviation, causes and consequences and presents options for the next level to decide — the heart of manage by exception.",
);
mc(
  "Progress",
  "Why are forecasts as important as actuals in progress control?",
  "Because they reveal likely future breaches early enough to act or escalate",
  [
    "Because actuals are never recorded",
    "Because forecasts replace the need for a baseline",
    "Because the board only wants good news",
  ],
  "Comparing forecasts to the baseline reveals likely breaches early, so the manager can take corrective action within tolerance or escalate before the breach occurs. Looking only at actuals is too late.",
);
mc(
  "Progress",
  "What is the reporting chain from team to board?",
  "Checkpoint reports to the project manager, who sends highlight reports to the board",
  [
    "Highlight reports to teams, who send checkpoint reports to the board",
    "Checkpoint reports directly to the board",
    "End project reports every week",
  ],
  "Team managers send checkpoint reports to the project manager, who consolidates them into highlight reports for the board. This gives a clear, level-appropriate reporting chain.",
);
mc(
  "Progress",
  "What does 'manage by exception' avoid?",
  "Micromanagement of day-to-day work by senior management",
  [
    "All reporting to the board",
    "The need for any tolerances",
    "The project manager's accountability",
  ],
  "Manage by exception lets managers act within delegated tolerances and escalates only forecast breaches, so senior management focuses on key decisions rather than micromanaging daily work.",
);
mc(
  "Progress",
  "A project is within all its tolerances. What should the project manager do?",
  "Continue managing the stage and report progress via highlight reports",
  [
    "Escalate to the board immediately",
    "Produce an exception plan",
    "Stop work until the board meets",
  ],
  "Within tolerance the project manager runs the stage and reports routine progress via highlight reports. Escalation and exception plans are only needed when a breach is forecast.",
);
mc(
  "Progress",
  "Which report is produced at the end of the project rather than at a stage boundary?",
  "The end project report",
  [
    "The end stage report",
    "The highlight report",
    "The checkpoint report",
  ],
  "The end project report reviews the whole project's performance at closure. The end stage report reviews a single stage at its boundary; highlight and checkpoint reports are routine progress reports.",
);
mc(
  "Progress",
  "What is the role of baselines in progress control?",
  "They provide the fixed reference against which deviation is measured",
  [
    "They allow the plan to change without control",
    "They remove the need for reporting",
    "They set the project's risk appetite",
  ],
  "A baseline is an approved, fixed version of a plan. Comparing actuals and forecasts to it reveals deviation, enabling corrective action or escalation. Changes to the baseline go through change control.",
);

// Batch 5: +100 application-focused questions plus tailoring/exam technique.
mc(
  "Principles",
  "A project keeps spending after its expected benefits have disappeared. Which principle is being broken?",
  "Continued business justification",
  [
    "Manage by stages",
    "Focus on products",
    "Learn from experience",
  ],
  "Continued business justification requires the project to remain worthwhile. If the benefits disappear, the justification is gone and the project should change or stop rather than keep spending.",
);
mc(
  "Principles",
  "A team repeats a mistake from an earlier project because no lessons were captured. Which principle was neglected?",
  "Learn from experience",
  [
    "Manage by exception",
    "Defined roles and responsibilities",
    "Tailor to suit the project",
  ],
  "Learn from experience means lessons are sought from previous work and acted on. Failing to capture and use earlier lessons leads to repeating avoidable mistakes.",
);
mc(
  "Principles",
  "Two people believe they own the same decision, causing delay and confusion. Which principle was poorly applied?",
  "Defined roles and responsibilities",
  [
    "Manage by stages",
    "Continued business justification",
    "Focus on products",
  ],
  "Defined roles and responsibilities gives clear accountability and decision rights. When two people think they own the same decision, the structure is ambiguous and work stalls.",
);
mc(
  "Principles",
  "A board tries to control every daily task on a large project. Which principle would best reduce this?",
  "Manage by exception",
  [
    "Manage by stages",
    "Learn from experience",
    "Focus on products",
  ],
  "Manage by exception delegates authority within tolerances so managers run day-to-day work and escalate only forecast breaches, freeing the board to focus on key decisions instead of micromanaging.",
);
mc(
  "Principles",
  "A project is run as one long block with no intermediate go/no-go decisions. Which principle is missing?",
  "Manage by stages",
  [
    "Manage by exception",
    "Focus on products",
    "Tailor to suit the project",
  ],
  "Manage by stages requires the project to be broken into management stages with decision points at each boundary, so the board can confirm continued justification before committing further spend.",
);
mc(
  "Principles",
  "A team starts activities before agreeing what 'acceptable' means for each deliverable. Which principle is missing?",
  "Focus on products",
  [
    "Manage by stages",
    "Learn from experience",
    "Manage by exception",
  ],
  "Focus on products means agreeing the products and their quality criteria before planning activities, so the team builds to a shared, testable definition of acceptable rather than guessing.",
);
mc(
  "Principles",
  "A small project uses the full heavy documentation of a mega-project. Which principle should guide scaling it down?",
  "Tailor to suit the project",
  [
    "Continued business justification",
    "Manage by exception",
    "Defined roles and responsibilities",
  ],
  "Tailor to suit the project means adapting the documentation, roles and processes to the project's size, complexity and risk — while keeping all seven principles. Over-documenting a small project wastes effort.",
);
two(
  "Principles",
  "Which two of the following are practices rather than principles?",
  [
    "Risk",
    "Progress",
    "Manage by stages",
    "Focus on products",
  ],
  [1, 2],
  "Risk and progress are two of the seven practices. Manage by stages and focus on products are universal principles. The practices describe how to apply the method; the principles are its mandatory core.",
);
mc(
  "Principles",
  "A project keeps all seven principles but scales its roles and documents to fit its size. Is this still PRINCE2?",
  "Yes — tailoring the practices, processes and documentation while keeping the principles is expected",
  [
    "No — PRINCE2 must be applied identically to every project",
    "No — scaling roles breaks the method",
    "Yes — but only if the principles are also reduced",
  ],
  "A project is PRINCE2 if it applies all seven principles. Tailoring the practices, processes, roles and documentation to the context is expected and does not break the method.",
);
mc(
  "People",
  "A council retrofit project faces organised resident opposition. What is the most constructive people-focused response?",
  "Meet the opponents, understand their concerns and keep an honest dialogue open",
  [
    "Exclude opponents from consultation to keep moving",
    "Communicate only with residents who already agree",
    "Assume the opposition will fade without engagement",
  ],
  "Engagement includes those who disagree. Understanding opponents' concerns and keeping honest dialogue open reduces resistance; excluding them entrenches opposition that can derail delivery.",
);
mc(
  "People",
  "A festival site-ops team is in open conflict about sequencing. What should the project manager do first?",
  "Facilitate a discussion to surface the underlying interests and agree a goal-focused way forward",
  [
    "Pick a winner publicly to end the debate",
    "Ignore the conflict and push the schedule",
    "Remove both leads from the project",
  ],
  "Constructive conflict resolution surfaces the real interests and works towards a shared, goal-focused agreement. Arbitrary decisions or avoidance leave resentment and the root cause unaddressed.",
);
mc(
  "People",
  "A university project team is spread across campuses with little informal contact. What best builds collaboration?",
  "Regular shared forums and agreed ways of working for communication and decisions",
  [
    "A single monthly email to everyone",
    "Letting each campus work independently with no shared goals",
    "Centralising every decision with one person",
  ],
  "Dispersed teams need deliberate collaboration: shared goals, agreed ways of working and regular open forums replace the informal contact that co-located teams get naturally.",
);
mc(
  "People",
  "Experienced staff on a bank migration resist a new process. What is the most constructive response?",
  "Listen to their concerns, explain the rationale and involve them in refining the process",
  [
    "Discipline the resisters to set an example",
    "Implement without explanation to show authority",
    "Abandon the change because some object",
  ],
  "Resistance often signals unaddressed concerns or valuable expertise at risk. Listening, explaining and involving resisters turns opposition into ownership and preserves knowledge.",
);
mc(
  "People",
  "A charity project wants to keep volunteers engaged over a long delivery. What helps most?",
  "Connect their work to the cause and recognise contribution along the way",
  [
    "Rely on constant pressure to keep them moving",
    "Keep the purpose vague so they focus on tasks",
    "Save all thanks for the final event",
  ],
  "Lasting motivation comes from purpose and timely recognition — especially for volunteers. Pressure alone burns people out, and delayed recognition erodes engagement.",
);
mc(
  "People",
  "On a police control-room project, staff hide mistakes for fear of blame. What should the leader build?",
  "Psychological safety, so people can admit errors and raise concerns openly",
  [
    "Stricter punishment to force compliance",
    "A rule that only seniors may raise issues",
    "Less transparency so the project looks healthy",
  ],
  "Psychological safety lets people admit mistakes and raise concerns without fear, enabling early problem detection and learning. Blame drives problems underground until they explode.",
);
mc(
  "People",
  "An energy project's decisions are dominated by one loud discipline. What does inclusive leadership require?",
  "Actively drawing out and valuing the other disciplines' perspectives",
  [
    "Letting the loudest discipline decide everything",
    "Assuming everyone shares the same priorities",
    "Consulting only the most senior people",
  ],
  "Inclusive leadership deliberately uses diverse perspectives and makes space for quieter voices, improving decisions. Defaulting to volume or seniority wastes the team's range of insight.",
);
mc(
  "People",
  "What is the difference between a work group and a project team?",
  "A team shares a common purpose and mutual accountability for outcomes",
  [
    "A group simply has more members than a team",
    "They are identical in how they work and what they owe each other",
    "A team avoids shared goals so members stay flexible",
  ],
  "A work group may coordinate individual tasks, but a team is bound by a shared purpose and mutual accountability for the result. Building that shared commitment is central to the people element.",
);
mc(
  "People",
  "What does a shared sense of purpose give a project team?",
  "A common reason for the work that aligns effort and sustains motivation",
  [
    "A reason to avoid measuring progress",
    "Permission to skip agreed ways of working",
    "A substitute for a clear project plan",
  ],
  "A shared purpose gives people a common reason for the work, aligning effort and sustaining motivation through difficulties. It complements plans, measurement and agreed ways of working rather than replacing them.",
);
mc(
  "People",
  "A housing association project faces residents worried about disruption. Which response shows empathy?",
  "Acknowledge the worry, check the facts together and explain honestly how disruption will be managed",
  [
    "Dismiss the worry as irrational",
    "Tell residents the disruption is none of their concern",
    "Promise there will be no disruption without checking",
  ],
  "Empathetic engagement acknowledges feelings, verifies facts together and communicates honestly. Dismissal or unfounded promises break trust; empathy keeps the relationship intact.",
);
mc(
  "People",
  "An insurance project wants stakeholders to trust its reporting. Which behaviour most builds trust?",
  "Transparency about progress, including bad news, and following through on commitments",
  [
    "Sharing only good news to keep confidence high",
    "Over-promising benefits to keep everyone happy",
    "Releasing information only when demanded",
  ],
  "Trust rests on transparency and reliability — including sharing bad news early and doing what was promised. Spin and over-promising destroy trust when reality catches up.",
);
mc(
  "People",
  "A retail warehouse project wants to improve how it works mid-delivery. Which habit best supports this?",
  "Regular, blame-free retrospectives where the team agrees and tests small improvements",
  [
    "A single lessons report written only at the end",
    "Blaming individuals whenever something slips",
    "Avoiding reflection so morale stays high",
  ],
  "A feedback culture uses regular, blame-free reflection acted on during delivery, so improvements benefit the project while it can still change. End-only reports and blame shut down honesty.",
);
mc(
  "People",
  "A project manager consistently does what they promised and admits setbacks openly. What is the likely effect on the team?",
  "Trust and psychological safety grow, so people collaborate and raise issues early",
  [
    "The team becomes dependent on the manager for every decision",
    "People hide problems to avoid disappointing the manager",
    "Accountability disappears because everyone relaxes",
  ],
  "Reliability and transparency build trust and psychological safety, so people collaborate openly and raise issues early. Hoarding credit or hiding setbacks erodes that safety.",
);
mc(
  "Starting and initiating",
  "The project brief is approved by the board. What does the board authorise next?",
  "Initiation — the work to produce the project initiation documentation",
  [
    "The first delivery stage immediately",
    "Project closure",
    "The appointment of team managers",
  ],
  "After approving the project brief, the board authorises initiation. The detailed PID and plans are produced during initiation, after which the board decides whether to authorise the project itself.",
);
mc(
  "Starting and initiating",
  "Who prepares the project brief during 'starting up a project'?",
  "The project manager, working with the executive",
  [
    "The team managers",
    "The senior supplier alone",
    "Project support, without oversight",
  ],
  "The project manager prepares the project brief with the executive, capturing the outline scope, purpose, costs and timescales so the board can decide whether to authorise initiation.",
);
mc(
  "Starting and initiating",
  "Which version of the business case is produced during initiation?",
  "The detailed business case",
  [
    "Only the outline business case",
    "The end project report",
    "The benefits realised report",
  ],
  "An outline business case is developed in starting up; initiation refines it into the detailed business case within the PID, giving the board a sound basis to authorise the project.",
);
mc(
  "Starting and initiating",
  "Which process authorises the project after the PID is assembled?",
  "Directing a project",
  [
    "Controlling a stage",
    "Managing product delivery",
    "Closing a project",
  ],
  "Directing a project is the board's process: it authorises initiation, authorises the project (after reviewing the PID), authorises each stage, gives ad-hoc direction and authorises closure.",
);
mc(
  "Starting and initiating",
  "Which item is NOT part of the project initiation documentation?",
  "The end project report",
  [
    "The detailed business case",
    "The project plan",
    "The risk management approach",
  ],
  "The PID contains the business case, plans and management approaches. The end project report is a closure product produced at the end of the project, not during initiation.",
);
mc(
  "Starting and initiating",
  "What is the purpose of the initiation stage?",
  "To establish solid foundations so the board can decide whether to commit to the project",
  [
    "To deliver the project's products to the customer",
    "To close the project and hand over outputs",
    "To manage day-to-day work within a delivery stage",
  ],
  "Initiation builds the PID, detailed plans and approaches, giving the board a sound basis to decide whether to authorise the project and commit significant resources to delivery.",
);
mc(
  "Starting and initiating",
  "Which plan for the whole project is produced during initiation?",
  "The project plan",
  [
    "The initiation stage plan only",
    "A team plan",
    "The end stage report",
  ],
  "The project plan, covering the whole project, is produced during initiation as part of the PID. The initiation stage plan covers only the initiation work; team plans come later during delivery.",
);
mc(
  "Starting and initiating",
  "Why are the executive and project manager appointed during starting up rather than initiation?",
  "So the right people are in place to define and plan the project before initiation begins",
  [
    "Because the board is not allowed to meet during initiation",
    "Because team managers must be appointed before the executive",
    "Because the PID must be signed before any roles can exist",
  ],
  "Starting up appoints the executive and project manager so that accountable leadership and day-to-day management are in place to shape the brief and then run initiation effectively.",
);
mc(
  "Starting and initiating",
  "What is captured during starting up to apply the 'learn from experience' principle?",
  "Lessons from previous projects, recorded in a lessons log",
  [
    "The final end project report",
    "The detailed project plan",
    "The benefits realised report",
  ],
  "Starting up captures previous lessons so the project benefits from earlier experience. The lessons log is then maintained and reviewed throughout the project.",
);
mc(
  "Delivering and closing",
  "At a stage boundary, what does the project manager prepare for the board's continue/stop decision?",
  "An end stage report and a plan for the next stage",
  [
    "The project mandate",
    "The project brief",
    "A work package for each team",
  ],
  "Managing a stage boundary produces the end stage report (reviewing the current stage) and the next stage plan, with an updated business case and PID, so the board can decide whether to continue.",
);
mc(
  "Delivering and closing",
  "Who authorises the next management stage?",
  "The project board",
  [
    "The project manager",
    "The team managers",
    "Project support",
  ],
  "Authorising each stage is a directing decision by the project board, based on the end stage report and next stage plan. The project manager then controls the authorised stage.",
);
mc(
  "Delivering and closing",
  "A work package is completed. Who checks the products against their quality criteria before delivery?",
  "The team manager",
  [
    "The executive",
    "The project board",
    "Corporate management",
  ],
  "In managing product delivery the team manager ensures the products are created and checked against their quality criteria before delivering them back to the project manager.",
);
mc(
  "Delivering and closing",
  "What is the purpose of 'closing a project'?",
  "To provide a controlled end point: confirm acceptance, hand over, evaluate and recommend closure",
  [
    "To start the next management stage",
    "To assign work packages to teams",
    "To appoint the project board",
  ],
  "Closing a project confirms the outputs are accepted, hands them over, reviews performance against the business case, captures lessons and recommends closure to the board.",
);
mc(
  "Delivering and closing",
  "At the end of a project, the end project report recommends closure. Who makes the final closure decision?",
  "The project board",
  [
    "The project manager",
    "The team managers",
    "The supplier",
  ],
  "Authorising closure is a directing decision by the project board, based on the end project report and the recommendation to close. The project manager prepares the closure activities but does not authorise them.",
);
mc(
  "Delivering and closing",
  "What must be confirmed before the products are handed over at closure?",
  "That the products have been accepted against their criteria",
  [
    "That the next stage has been authorised",
    "That the project mandate has been issued",
    "That the initiation stage plan is complete",
  ],
  "Closing a project confirms the outputs are accepted against their acceptance criteria before handover, so the customer receives what was agreed and the project can be evaluated honestly.",
);
mc(
  "Delivering and closing",
  "What happens to lessons at project closure?",
  "They are captured and passed on for future projects to use",
  [
    "They are discarded once the project ends",
    "They are kept secret from the organisation",
    "They replace the business case",
  ],
  "Closure captures lessons and passes them to corporate or programme management and future projects, applying 'learn from experience' so the organisation benefits beyond this project.",
);
mc(
  "Delivering and closing",
  "A board orders premature closure. What must the project manager still do?",
  "Wind the project down in a controlled way, protecting salvageable work and highlighting gaps",
  [
    "Stop instantly and disband the team with no further action",
    "Reverse the board's decision with an exception plan",
    "Hand everything to project support and leave",
  ],
  "Premature closure still needs a controlled shutdown: protecting valuable work in progress, telling corporate what is unfinished, and completing closure activities so nothing is simply abandoned.",
);
mc(
  "Delivering and closing",
  "Which report reviews the whole project's performance at closure?",
  "The end project report",
  [
    "The end stage report",
    "The highlight report",
    "The checkpoint report",
  ],
  "The end project report reviews the whole project against its business case and objectives at closure. The end stage report reviews a single stage; highlight and checkpoint reports are routine progress reports.",
);
mc(
  "Business case",
  "A water utility's smart-metering benefits depend on customers changing behaviour. What does this highlight?",
  "Benefits depend on outcomes being realised, not just outputs being delivered",
  [
    "Outputs alone guarantee the benefits",
    "Benefits are confirmed at initiation",
    "The supplier is responsible for realising benefits",
  ],
  "Delivering outputs (meters) is not enough; benefits depend on the outcomes (changed behaviour) being realised. The business case and benefits management approach plan how outcomes and benefits will be achieved and measured.",
);
mc(
  "Business case",
  "A rail project's business case shows costs exceeding benefits. What should the board do?",
  "Reconsider whether the project is still justified, and change or stop it if not",
  [
    "Continue regardless because the project has started",
    "Hide the figures until closure",
    "Transfer the costs to the supplier automatically",
  ],
  "Continued business justification requires the project to remain worthwhile. If costs exceed benefits, the board must reconsider and change or stop the project rather than continue an unjustified investment.",
);
mc(
  "Business case",
  "A university project lists 'do nothing' as an option. Why include it?",
  "To provide a baseline against which the value of the other options can be judged",
  [
    "Because doing nothing is always the best choice",
    "To avoid estimating any costs",
    "To remove the need for board approval",
  ],
  "The 'do nothing' option provides a baseline for comparing the costs, benefits and risks of the other options, so the chosen approach can be justified as better than the alternatives.",
);
mc(
  "Business case",
  "A housing association project's benefits will be measured after closure. Who should own them?",
  "A business owner who will embed the change and measure the value",
  [
    "The project manager, forever",
    "The supplier, by default",
    "No one — benefits measure themselves",
  ],
  "Benefits need an accountable business owner who embeds the change and measures the value, often after closure. Without an owner, expected benefits may never be realised.",
);
mc(
  "Business case",
  "A retail project's business case is updated when a major change is approved. Why?",
  "To keep the justification current so the board can confirm the project remains worthwhile",
  [
    "To avoid having to report to the board",
    "To remove the need for tolerances",
    "To replace the project plan",
  ],
  "The business case is a living document, updated when changes affect costs, benefits or risks, so continued business justification can be assessed against the current position at each decision point.",
);
mc(
  "Business case",
  "An offshore-wind project's business case includes ongoing maintenance costs. What is this an example of?",
  "Whole-life costing",
  [
    "Tolerance setting",
    "Quality assurance",
    "Configuration management",
  ],
  "Whole-life costing considers delivery plus operation, maintenance and disposal, so the investment decision reflects the true cost of owning the change, not just the upfront spend.",
);
mc(
  "Business case",
  "A bank project identifies higher support costs as a negative consequence. How is this treated in the business case?",
  "As a dis-benefit, weighed against the benefits",
  [
    "As a benefit, because it is a consequence",
    "As an output to be delivered",
    "As a quality criterion",
  ],
  "A dis-benefit is an outcome perceived as negative. The business case weighs dis-benefits against benefits so the investment decision reflects the full picture.",
);
mc(
  "Business case",
  "When is the business case first created in outline?",
  "During starting up a project, within the project brief",
  [
    "Only at closure",
    "Only after the first delivery stage",
    "It is never written down",
  ],
  "An outline business case is developed in starting up (within the project brief), refined into a detailed business case during initiation, and kept under review throughout.",
);
mc(
  "Organising",
  "A smart-metering board wants an independent check that the products will meet the needs of those who will use them. Which assurance covers this?",
  "User assurance, on behalf of the senior user",
  [
    "Business assurance, on behalf of the executive",
    "Supplier assurance, on behalf of the senior supplier",
    "Quality control, on behalf of the team manager",
  ],
  "User assurance independently checks that user needs are specified and will be met by the products. It acts on behalf of the senior user and is separate from the project manager.",
);
mc(
  "Organising",
  "A council board wants an independent check that its project still represents value for money. Which assurance provides this?",
  "Business assurance, on behalf of the executive",
  [
    "User assurance, on behalf of the senior user",
    "Supplier assurance, on behalf of the senior supplier",
    "Project support, on behalf of the project manager",
  ],
  "Business assurance checks, independently of the project manager, that the project remains justified and value for money from the business perspective. It acts on behalf of the executive.",
);
mc(
  "Organising",
  "Which task belongs to the project manager rather than the board?",
  "Issuing work packages and monitoring stage progress",
  [
    "Authorising the project",
    "Authorising each stage",
    "Authorising closure",
  ],
  "The project manager runs day-to-day delivery: issuing work packages, monitoring progress and managing issues within tolerances. Authorising the project, stages and closure are board directing decisions.",
);
mc(
  "Organising",
  "What is the purpose of project assurance?",
  "To independently check the project is being run correctly from business, user and supplier perspectives",
  [
    "To manage the project day to day",
    "To issue work packages to teams",
    "To write the business case",
  ],
  "Project assurance is independent of the project manager and checks the project is being run correctly from each interest, supporting the board's accountability. It is not day-to-day management.",
);
mc(
  "Organising",
  "A small charity project combines the executive and senior user roles. Is this acceptable?",
  "Yes, provided accountability and the business, user and supplier interests are still covered",
  [
    "No — every role must always be a separate person",
    "Yes — and the principles can also be dropped",
    "No — small projects cannot use PRINCE2",
  ],
  "Roles can be combined on small projects as long as accountability and the three interests are represented. The principles still apply; tailoring roles does not remove them.",
);
mc(
  "Organising",
  "A change authority has a delegated budget. What happens to a change beyond it?",
  "It escalates to the project board for a decision",
  [
    "It is approved automatically",
    "It is rejected without assessment",
    "The supplier decides it alone",
  ],
  "Changes beyond the change authority's delegated limits or budget escalate to the board, preserving control of significant change while routine changes are decided quickly.",
);
two(
  "Organising",
  "Which two statements about the make-up of the project board are correct?",
  [
    "There is only one executive on the board.",
    "The senior user and senior supplier roles may be held by more than one person.",
    "The team manager is a full member of the project board.",
    "Project support chairs the board when the executive is absent.",
  ],
  [1, 2],
  "The executive is a single person with ultimate accountability. The senior user and senior supplier can represent several interests and be held by more than one person. Team managers and project support are not board members.",
);
mc(
  "Organising",
  "Why does the project board represent business, user and supplier interests together?",
  "So decisions balance investment value, user needs and delivery feasibility",
  [
    "So each interest can approve changes independently of the others",
    "So the project manager reports to three separate bosses for daily work",
    "To remove the need for any stakeholder analysis",
  ],
  "The three interests ensure no single perspective dominates: the executive guards value for money, the senior user guards needs and benefits, and the senior supplier guards feasible, properly resourced delivery.",
);
mc(
  "Plans",
  "A retail team writes the overall deliverable's acceptance criteria first. Which product-based planning output is this?",
  "The project product description",
  [
    "The product breakdown structure",
    "The product flow diagram",
    "The work package",
  ],
  "Product-based planning starts with the project product description — the overall deliverable, its acceptance criteria and the customer's quality expectations — before decomposing it into products.",
);
mc(
  "Plans",
  "A team lists all deliverables in a hierarchy before sequencing them. Which output is the hierarchy?",
  "The product breakdown structure",
  [
    "The product flow diagram",
    "The project plan",
    "The risk register",
  ],
  "The product breakdown structure is the hierarchy of products. The product flow diagram then shows the sequence and dependencies in which those products are created.",
);
mc(
  "Plans",
  "What does a product description define?",
  "A product's purpose, composition, quality criteria and checking method",
  [
    "The project's overall budget",
    "The stakeholder communication schedule",
    "The board's authorisation calendar",
  ],
  "A product description defines what a product is, its quality criteria and how it will be checked, so the team builds to a shared, testable definition of done.",
);
mc(
  "Plans",
  "A stage is forecast to breach tolerance and the board requests a replacement plan. What is produced?",
  "An exception plan",
  [
    "A team plan",
    "The project product description",
    "A checkpoint report",
  ],
  "An exception plan replaces the affected plan after a forecast breach, if the board approves it. It becomes the new baseline for the remainder of the stage or project.",
);
mc(
  "Plans",
  "Why does PRINCE2 detail only the current stage's plan?",
  "Because near-term work is well understood, while later work is planned progressively",
  [
    "Because the board refuses to look ahead",
    "Because detailed planning is forbidden",
    "Because later stages never change",
  ],
  "Rolling-wave planning details the current stage, which is well understood, while later stages stay high-level until they approach, avoiding false precision and rework as the project learns.",
);
mc(
  "Plans",
  "A team maps the order in which products must be created and the dependencies between them. Which output is this?",
  "The product flow diagram",
  [
    "The product breakdown structure",
    "The project product description",
    "The risk register",
  ],
  "The product flow diagram shows the sequence and dependencies of products, driving the sequencing of activities and helping identify the critical path. The product breakdown structure is the hierarchy, not the sequence.",
);
mc(
  "Plans",
  "Which level of plan is optional in PRINCE2?",
  "The team plan",
  [
    "The project plan",
    "The stage plan",
    "The initiation stage plan",
  ],
  "Project and stage plans are required. A team plan is optional — useful when a team manager needs to detail a work package, but not mandatory for every project.",
);
mc(
  "Plans",
  "What is the effect of a delay on the critical path?",
  "It delays the project's finish date",
  [
    "It has no effect on the finish date",
    "It only affects the cost, never the time",
    "It automatically increases the quality tolerance",
  ],
  "The critical path is the longest sequence of dependent activities determining the shortest possible duration. A delay on it delays the finish, so it is the focus of schedule control.",
);
mc(
  "Quality",
  "A water utility agrees each meter's accuracy criterion before building. Which quality activity is this?",
  "Quality planning",
  [
    "Quality control",
    "Quality assurance",
    "A concession",
  ],
  "Quality planning agrees the criteria and checking methods up front, in the product description, so the team builds to a shared, testable definition of done before development.",
);
mc(
  "Quality",
  "A team tests a built meter against its accuracy criterion. Which quality activity is this?",
  "Quality control",
  [
    "Quality planning",
    "Quality assurance",
    "Quality governance",
  ],
  "Quality control checks the products themselves against their criteria through testing, inspection and review. Quality assurance independently checks the processes; quality planning sets the criteria.",
);
mc(
  "Quality",
  "How does a quality criterion differ from a tolerance?",
  "A criterion states what a product must achieve; a tolerance is the allowed deviation on a plan target",
  [
    "They are two names for the same limit",
    "A criterion applies to budgets; a tolerance applies to products",
    "A tolerance sets the product's quality standard",
  ],
  "Quality criteria define the measurable requirements a product must meet. Tolerances belong to plans and set the permissible deviation on targets such as time and cost, enabling manage by exception.",
);
mc(
  "Quality",
  "In a quality review, who keeps the meeting focused on finding defects?",
  "The chair",
  [
    "The presenter",
    "The reviewers",
    "The project board",
  ],
  "The chair runs the review and keeps it focused on identifying defects against the criteria. The presenter walks the product through; reviewers prepare and raise defects; actions are followed up.",
);
mc(
  "Quality",
  "A product fails its criteria but the board authorises accepting it anyway. What is this called?",
  "A concession",
  [
    "A baseline",
    "A tolerance increase",
    "A quality review",
  ],
  "A concession is an authorised decision to accept an off-specification product, usually after assessing the impact. It is a controlled choice, not a silent lowering of standards.",
);
mc(
  "Quality",
  "Where are the customer's overall quality expectations captured?",
  "In the project product description and quality management approach",
  [
    "Only in the risk register",
    "Only in the lessons log",
    "Nowhere — they stay informal",
  ],
  "The customer's quality expectations are captured in the project product description (with acceptance criteria) and the quality management approach, then translated into individual product criteria.",
);
mc(
  "Quality",
  "What does the quality register record?",
  "Planned and completed quality activities and their results",
  [
    "The project's risks and responses",
    "The stakeholder communication plan",
    "The list of change requests",
  ],
  "The quality register summarises the quality activities planned and carried out — reviews, tests — and points to the evidence that products met their criteria. It is a record, not a baseline.",
);
mc(
  "Quality",
  "A product falls outside its quality tolerance. What should happen?",
  "It is logged as off-specification and escalated for an authorised decision",
  [
    "The criteria are silently lowered to match",
    "It is accepted without record",
    "The stage budget is automatically increased",
  ],
  "A product outside its quality tolerance is off-specification: logged as an issue and escalated for a decision on correction, replacement or concession. Standards are not silently lowered.",
);
mc(
  "Quality",
  "Who is responsible for quality control of the products?",
  "Those creating them, typically the team manager",
  [
    "The executive, through assurance",
    "Corporate management, through the board",
    "The senior user, through the benefits review",
  ],
  "Quality control — checking products against criteria — is carried out by those creating them, typically the team manager. Quality assurance is independent and checks the processes, not individual products.",
);
mc(
  "Risk",
  "A festival project notes heavy rain could flood the site. How is this classified?",
  "A risk — an uncertain future event that would affect objectives",
  [
    "An issue that has already happened",
    "A benefit",
    "A quality criterion",
  ],
  "A risk is an uncertain future event that would affect objectives if it occurred. Once the flooding actually happens and impacts the project, it becomes an issue to be managed.",
);
mc(
  "Risk",
  "A supplier has already missed a delivery and work is stalled. How is this classified?",
  "An issue — an event that has happened and needs managing",
  [
    "A risk, because it might get worse",
    "A dis-benefit",
    "A quality criterion",
  ],
  "An issue is something that has already occurred and requires action. A missed delivery that has stalled work is a present issue, not an uncertain future risk.",
);
mc(
  "Risk",
  "A fintech project adds load testing and a fallback to lessen a threat. Which response is this?",
  "Mitigate (reduce)",
  [
    "Avoid",
    "Transfer",
    "Accept",
  ],
  "Mitigate reduces a threat's probability or impact through proactive action. Avoid removes it entirely; transfer shifts the impact to a third party; accept lives with it.",
);
mc(
  "Risk",
  "A festival project insures hired staging against damage. Which response is this?",
  "Transfer",
  [
    "Mitigate",
    "Avoid",
    "Exploit",
  ],
  "Insurance transfers the financial consequence of a threat to a third party for a fee. The event can still occur, but its financial impact is borne by the insurer.",
);
mc(
  "Risk",
  "When assessing a risk, what does its proximity tell the project?",
  "How soon the risk might occur, so responses can be timed",
  [
    "The total cost of the risk if it occurs",
    "The number of people affected by the risk",
    "The probability that the risk will occur",
  ],
  "Proximity is the time dimension of a risk — how soon it could happen. It helps the project prioritise and schedule responses, alongside probability and impact which size the exposure.",
);
mc(
  "Risk",
  "In a risk statement, what is the 'effect'?",
  "The impact on project objectives if the risk occurs",
  [
    "The uncertain event itself",
    "The source of the uncertainty",
    "The planned response to the risk",
  ],
  "A risk statement separates cause (the source or condition), event (the uncertainty) and effect (the impact on objectives if it happens). The effect is what would change for the project's targets.",
);
mc(
  "Risk",
  "Who is accountable for ensuring a risk is managed effectively?",
  "The risk owner",
  [
    "The risk actionee",
    "The supplier",
    "Project support",
  ],
  "The risk owner is accountable for managing the risk and ensuring the response is effective; the risk actionee carries out the specific actions. One owner can have several actionees.",
);
mc(
  "Risk",
  "How does a risk tolerance differ from a risk appetite?",
  "Tolerance is the acceptable deviation around a specific target; appetite is the overall amount of risk the organisation will take",
  [
    "They are two names for the same measure",
    "Tolerance is set by the supplier and appetite by the team",
    "Appetite applies only to threats and tolerance only to opportunities",
  ],
  "Risk appetite is the broad amount and type of risk an organisation is willing to take; risk tolerance is the permissible deviation around a particular objective or target. Appetite sets the boundary, tolerances operationalise it.",
);
mc(
  "Risk",
  "Why are risks assessed by probability and impact?",
  "To prioritise them and choose proportionate responses",
  [
    "To remove the need for a risk register",
    "To guarantee no risk occurs",
    "To replace the business case",
  ],
  "Assessing probability and impact lets the project rank risks and focus effort on the most significant, choosing responses proportionate to the exposure rather than treating all risks equally.",
);
mc(
  "Issues",
  "A supplier has already missed a delivery date, disrupting the stage. How is this classified?",
  "An issue, because it has already happened",
  [
    "A risk, because it concerns the supplier",
    "An opportunity, because it may prompt improvement",
    "A dis-benefit, because it reduces value",
  ],
  "A risk is an uncertain future event; once it has occurred it becomes an issue to be managed through issue and change control. A missed delivery that is already disrupting the stage is a current issue, not a future uncertainty.",
);
mc(
  "Issues",
  "A delivered product fails its agreed criteria. What type of issue is this?",
  "An off-specification",
  [
    "A request for change",
    "A benefit",
    "A risk opportunity",
  ],
  "An off-specification is raised when a product does not, or is forecast not to, meet its agreed criteria. It is logged and a decision made on correction, replacement or concession.",
);
mc(
  "Issues",
  "A product is forecast to miss its quality criteria unless action is taken. How is this raised?",
  "As an off-specification, because a product is forecast not to meet its criteria",
  [
    "As a request for change, because the criteria must change",
    "As a risk, because it has not happened yet",
    "As a benefit, because it can be corrected",
  ],
  "An off-specification covers a product that does not, or is forecast not to, meet its agreed criteria. Forecasting the shortfall still raises an off-specification so it is assessed and controlled before delivery.",
);
mc(
  "Issues",
  "What is the purpose of configuration management?",
  "To track products' identity, version and status so changes are controlled",
  [
    "To measure benefits after closure",
    "To appoint the project board",
    "To set the risk appetite",
  ],
  "Configuration management records each product's identity, versions and status, so the project knows what exists, what has changed and which version is current — underpinning controlled change.",
);
mc(
  "Issues",
  "Why must a significant change be assessed against the business case before approval?",
  "To confirm the project remains justified after the change's costs and benefits are counted",
  [
    "To let the supplier set the new baseline",
    "To avoid updating the project plan",
    "To remove the need for board approval",
  ],
  "A change can alter costs, timescale, risk and benefits, so its impact on the business case must be assessed. The decision-makers need to know the project is still desirable, viable and achievable before approving it.",
);
mc(
  "Issues",
  "A change authority receives a request beyond its delegated authority. What should it do?",
  "Escalate it to the project board for a decision",
  [
    "Approve it anyway to keep moving",
    "Reject it without assessment",
    "Pass it to the team manager to decide",
  ],
  "Changes beyond the change authority's delegated limits or budget escalate to the board, preserving the board's control over significant changes to baselined products.",
);
mc(
  "Issues",
  "What is a change budget?",
  "A sum delegated to the change authority to fund approved changes",
  [
    "A sum set aside for risk responses",
    "The project's total cost baseline",
    "A quality tolerance",
  ],
  "A change budget is a sum delegated to the change authority to fund approved changes, separate from the risk budget. Changes beyond it escalate to the board.",
);
mc(
  "Issues",
  "Why does PRINCE2 require changes to baselined products to pass through change control?",
  "To keep scope, cost and plans controlled and record what changed and why",
  [
    "To prevent anyone from ever proposing a change",
    "To let the supplier change products freely",
    "To allow quality criteria to be removed without agreement",
  ],
  "Once baselined, products change only through authorised change control, keeping scope, cost and plans controlled and ensuring the project knows what changed and why. It is control, not a ban on change.",
);
mc(
  "Progress",
  "A project manager is given time and cost limits for a stage. What are these called?",
  "Tolerances",
  [
    "Baselines",
    "Quality criteria",
    "Benefits targets",
  ],
  "Tolerance is the permitted deviation from a plan before escalation. Within tolerance the manager runs the stage; a forecast breach is escalated to the board.",
);
mc(
  "Progress",
  "What should an exception report contain?",
  "The forecast breach, its causes, options and the project manager's recommendation",
  [
    "A detailed schedule of every team task",
    "The full product breakdown structure",
    "A list of stakeholder contact details",
  ],
  "An exception report describes the forecast tolerance breach, why it is happening, the options for recovery and a recommended way forward, so the board can make an informed decision without micromanaging the detail.",
);
mc(
  "Progress",
  "What is a lessons report used for?",
  "To pass on experience so other projects can avoid mistakes and repeat successes",
  [
    "To authorise the next management stage",
    "To record the project's cost baseline",
    "To assign work packages to team managers",
  ],
  "A lessons report distils the experience gathered in the lessons log into a form other projects can use. It is produced at stage boundaries and closure so learning is transferred, not just collected.",
);
mc(
  "Progress",
  "Which report flows from a team manager to the project manager?",
  "The checkpoint report",
  [
    "The highlight report",
    "The end project report",
    "The exception report",
  ],
  "Checkpoint reports flow from team managers to the project manager at agreed intervals, showing work-package progress. The manager consolidates them into highlight reports for the board.",
);
mc(
  "Progress",
  "Who sets the tolerances within which a team manager delivers a work package?",
  "The project manager, within the stage tolerances set by the board",
  [
    "The team manager, for themselves",
    "The supplier, under the contract",
    "Corporate management, directly",
  ],
  "Tolerances cascade: the board sets project tolerances for the project manager, who sets stage and work-package tolerances for team managers within those limits. Each level acts within its delegated authority under manage by exception.",
);
mc(
  "Progress",
  "A team manager forecasts a work-package breach. What should they do?",
  "Raise it with the project manager, who decides whether to escalate to the board",
  [
    "Hide the breach and recover secretly",
    "Escalate directly to corporate management",
    "Cancel the work package without telling anyone",
  ],
  "Team managers escalate forecast breaches to the project manager, who assesses whether the stage tolerance is threatened and whether the board must be informed. Escalation follows the management levels.",
);
mc(
  "Progress",
  "Why compare forecasts to the baseline as well as actuals?",
  "To reveal likely breaches early enough to act or escalate",
  [
    "Because actuals are never recorded",
    "Because forecasts replace the baseline",
    "Because the board only wants good news",
  ],
  "Comparing forecasts to the baseline reveals likely breaches early, so the manager can act within tolerance or escalate before the breach occurs. Looking only at actuals is too late.",
);
mc(
  "Progress",
  "A stage is forecast to slip but still within its time tolerance. What may the project manager do?",
  "Take corrective action within their delegated authority, without board approval",
  [
    "Raise an exception report to the board",
    "Request an exception plan immediately",
    "Escalate to corporate management",
  ],
  "Within tolerance the project manager has delegated authority to act. A forecast slip inside the tolerance is managed with corrective action; only a forecast breach beyond tolerance requires escalation to the board.",
);
mc(
  "Tailoring",
  "A small project has low complexity and risk. How should PRINCE2 be tailored?",
  "Scale the documentation, roles and processes to fit, while keeping all seven principles",
  [
    "Drop the principles that seem unnecessary",
    "Use the full documentation of a mega-project",
    "Skip the business case to save time",
  ],
  "Tailoring adapts the method to the project's size, complexity, risk and capability — scaling documentation and combining roles — while keeping all seven principles. It is not permission to drop the core.",
);
mc(
  "Tailoring",
  "Which element of PRINCE2 cannot be tailored away?",
  "The seven principles",
  [
    "The number of management stages",
    "The format of the documentation",
    "The number of separate roles",
  ],
  "The seven principles are universal and mandatory. The practices, processes, documentation and roles can be tailored to the context, but a project is not PRINCE2 if it omits the principles.",
);
mc(
  "Tailoring",
  "A project combines several roles into one person. What must still be ensured?",
  "That accountability and the business, user and supplier interests are covered",
  [
    "That every principle is reduced",
    "That the business case is omitted",
    "That no reporting is done",
  ],
  "Combining roles is acceptable on small projects as long as accountability and the three interests are still represented. Tailoring roles does not remove the need for clear accountability.",
);
mc(
  "Tailoring",
  "On the Foundation exam, a question asks what the project manager should do 'next' in a scenario. What is the best approach?",
  "Identify the process and role involved, then apply the method's prescribed action for that point",
  [
    "Pick the option that sounds most senior",
    "Choose the longest answer",
    "Assume the board always decides everything",
  ],
  "Scenario questions test whether you can place the situation in the right process and role, then apply the method. Identify where you are in the lifecycle and who owns the action, rather than guessing by seniority or answer length.",
);

// Batch 6: +100 questions using product-content, sequencing and role stems.
mc(
  "Principles",
  "Which of the following is NOT a PRINCE2 principle?",
  "Manage by products",
  [
    "Manage by stages",
    "Focus on products",
    "Manage by exception",
  ],
  "The seven principles include manage by stages, focus on products and manage by exception. 'Manage by products' is not a principle — it is a distractor that mixes up the real names.",
);
mc(
  "Principles",
  "A project applies all seven principles but uses only two management stages. Is this consistent with PRINCE2?",
  "Yes — the minimum is an initiation stage plus at least one delivery stage",
  [
    "No — every project must have at least five stages",
    "No — two stages break the manage by stages principle",
    "Yes — but only if the principles are also reduced",
  ],
  "Manage by stages requires a minimum of two stages: initiation and at least one delivery stage. The number of delivery stages is tailored to the project; the principles still all apply.",
);
mc(
  "Principles",
  "Which statement about 'manage by exception' is correct?",
  "Tolerances are set at each management level, and forecast breaches are escalated",
  [
    "The board makes every daily decision",
    "Tolerances are optional once a project is authorised",
    "The project manager can breach tolerances without reporting",
  ],
  "Manage by exception sets tolerances at each level so managers act within authority and escalate forecast breaches. It gives control without micromanagement, not a licence to ignore limits.",
);
mc(
  "Principles",
  "When does the 'learn from experience' principle apply?",
  "Throughout the project — at the start, during delivery and at closure",
  [
    "Only at the start of the project",
    "Only at closure",
    "Only when a problem occurs",
  ],
  "Learn from experience is continuous: lessons are sought from previous work at the start, captured and acted on during delivery, and passed on at closure for future projects.",
);
mc(
  "Principles",
  "Which principle ensures the project delivers agreed outputs to agreed criteria?",
  "Focus on products",
  [
    "Manage by exception",
    "Learn from experience",
    "Tailor to suit the project",
  ],
  "Focus on products means agreeing the products and their quality criteria before planning activities, so the project delivers outputs that meet an agreed, testable definition of acceptable.",
);
mc(
  "Principles",
  "A mega-project and a small project both apply all seven principles. What does this show?",
  "The principles are universal, regardless of the project's size or type",
  [
    "The principles only apply to large projects",
    "Small projects can drop the principles",
    "The principles change with project size",
  ],
  "The seven principles are universal and apply to every PRINCE2 project. What changes with size and context is the tailoring of practices, processes, roles and documentation — not the principles.",
);
two(
  "Principles",
  "Which two of the following are NOT principles?",
  [
    "Quality",
    "Risk",
    "Manage by stages",
    "Continued business justification",
  ],
  [1, 2],
  "Quality and risk are practices, not principles. Manage by stages and continued business justification are two of the seven universal principles.",
);
mc(
  "Principles",
  "A project keeps all seven principles but scales its roles and documents to fit its size. Which principle is being applied?",
  "Tailor to suit the project",
  [
    "Manage by exception",
    "Focus on products",
    "Learn from experience",
  ],
  "Tailor to suit the project adapts the practices, processes, roles and documentation to the context while keeping all seven principles — so a small project is not burdened with mega-project overhead.",
);
mc(
  "People",
  "Which is NOT an effective way to build trust with stakeholders?",
  "Over-promising benefits to keep everyone happy",
  [
    "Being transparent about progress, including bad news",
    "Following through on commitments",
    "Listening to concerns and responding genuinely",
  ],
  "Trust rests on transparency, reliability and genuine listening. Over-promising destroys trust when reality catches up, so it is not an effective trust-building behaviour.",
);
mc(
  "People",
  "An ambulance service project faces staff opposition to a new control system. What is the most constructive response?",
  "Meet the staff, understand their concerns and keep an honest dialogue open",
  [
    "Exclude opponents from consultation to keep moving",
    "Communicate only with staff who already agree",
    "Assume the opposition will fade without engagement",
  ],
  "Engagement includes those who disagree. Understanding opponents' concerns and keeping honest dialogue open reduces resistance; excluding them entrenches opposition that can derail delivery.",
);
mc(
  "People",
  "What is the value of constructive conflict within a project team?",
  "It surfaces different perspectives that can lead to better decisions",
  [
    "It proves the team is failing and should be replaced",
    "It always delays delivery with no benefit",
    "It means the project manager has lost control",
  ],
  "Handled constructively, disagreement surfaces perspectives a single viewpoint would miss, testing assumptions and improving decisions. It is a sign of engagement, not failure — the leader's job is to keep it focused on the goal.",
);
mc(
  "People",
  "Which behaviour undermines psychological safety in a project team?",
  "Blaming individuals whenever a mistake is admitted",
  [
    "Encouraging people to raise concerns openly",
    "Treating mistakes as learning opportunities",
    "Inviting quieter voices into decisions",
  ],
  "Psychological safety lets people admit mistakes and raise concerns without fear. Blame drives problems underground until they explode, so it undermines the safety a learning team needs.",
);
mc(
  "People",
  "What should a leader do to build belonging in a team that rarely meets face to face?",
  "Create regular shared rituals and recognise contributions so people feel part of the team",
  [
    "Assume belonging develops on its own without contact",
    "Replace all meetings with a single monthly email",
    "Leave each site to work in isolation",
  ],
  "Belonging in a dispersed team needs deliberate effort: shared rituals, visible recognition and regular contact make people feel part of something. Left alone, distance erodes identity and engagement.",
);
mc(
  "People",
  "Experienced staff on a museum gallery project resist a new way of working. What is the most constructive response?",
  "Listen to their concerns, explain the rationale and involve them in refining the approach",
  [
    "Discipline the resisters to set an example",
    "Implement without explanation to show authority",
    "Abandon the change because some object",
  ],
  "Resistance often signals unaddressed concerns or valuable expertise at risk. Listening, explaining and involving resisters turns opposition into ownership and preserves knowledge.",
);
mc(
  "People",
  "Which is NOT inclusive leadership?",
  "Letting the loudest discipline decide everything",
  [
    "Actively drawing out quieter voices",
    "Valuing different disciplines' perspectives",
    "Making space for people to challenge ideas",
  ],
  "Inclusive leadership deliberately uses diverse perspectives and makes space for quieter voices. Defaulting to the loudest or most senior wastes the team's range of insight, so it is not inclusive.",
);
mc(
  "People",
  "A port freight project wants to keep a long delivery team motivated. What helps most?",
  "Connect their work to a meaningful purpose and recognise contribution throughout",
  [
    "Rely on relentless deadline pressure",
    "Keep the purpose vague so they focus on tasks",
    "Reserve all recognition for the closure event",
  ],
  "Lasting motivation comes from purpose and timely recognition. Pressure alone burns people out, and delayed or absent recognition erodes engagement on a long project.",
);
mc(
  "People",
  "Why should a project manager understand each team member's strengths and development needs?",
  "To allocate work to strengths and plan growth that benefits the project and the person",
  [
    "To rank people so the weakest can be removed first",
    "To concentrate all critical work on a single expert",
    "To avoid giving anyone new responsibilities",
  ],
  "Knowing strengths and development needs lets the manager place work where it will succeed and grow capability over time. It supports both delivery and the individual, rather than hoarding work or labelling people.",
);
mc(
  "People",
  "How should a leader respond to healthy challenge of their ideas?",
  "Welcome it as a way to improve decisions and strengthen the team's thinking",
  [
    "Treat it as disloyalty and shut it down",
    "Assume the challenger wants their job",
    "Avoid anyone who questions the plan",
  ],
  "Welcoming healthy challenge improves decisions and signals that honest thinking is valued. Treating challenge as disloyalty silences the team, leaving weak assumptions untested until they cause failures.",
);
mc(
  "People",
  "What does empathetic listening involve?",
  "Understanding the other person's perspective and feelings before responding",
  [
    "Preparing your rebuttal while the other person talks",
    "Agreeing with everything to avoid tension",
    "Interrupting to fix the problem immediately",
  ],
  "Empathetic listening means genuinely understanding the other person's perspective and feelings first. Rebutting, rubber-stamping or rushing to fix skips the understanding that makes people feel heard and builds trust.",
);
two(
  "People",
  "Which two behaviours build a collaborative working culture?",
  [
    "Agreeing shared goals and ways of working.",
    "Creating open forums where issues can be raised.",
    "Keeping each group in its own silo.",
    "Letting the loudest group set the rules for everyone.",
  ],
  [1, 2],
  "A collaborative culture is built deliberately through shared objectives, agreed ways of working and open forums. Silos and dominance by one group prevent the trust and openness collaboration needs.",
);
mc(
  "Starting and initiating",
  "Which is NOT an output of 'starting up a project'?",
  "The project initiation documentation",
  [
    "The project brief",
    "The appointment of the executive",
    "The outline business case",
  ],
  "Starting up produces the project brief (with the outline business case) and appoints the executive and project manager. The PID is produced later, during initiation.",
);
mc(
  "Starting and initiating",
  "What happens immediately after the project brief is approved by the board?",
  "Initiation is authorised",
  [
    "The first delivery stage starts",
    "The project is closed",
    "The products are handed over",
  ],
  "After approving the project brief, the board authorises initiation. The detailed PID and plans are produced during initiation, after which the board decides whether to authorise the project itself.",
);
mc(
  "Starting and initiating",
  "Who is responsible for preparing the project brief?",
  "The project manager, working with the executive",
  [
    "The team managers",
    "The senior supplier alone",
    "Project support, without oversight",
  ],
  "The project manager prepares the project brief with the executive, capturing the outline scope, purpose, costs and timescales so the board can decide whether to authorise initiation.",
);
mc(
  "Starting and initiating",
  "Which process produces the project initiation documentation?",
  "Initiating a project",
  [
    "Starting up a project",
    "Controlling a stage",
    "Closing a project",
  ],
  "Initiating a project assembles the PID — the detailed business case, plans and management approaches — giving the board a sound basis to decide whether to authorise the project.",
);
mc(
  "Starting and initiating",
  "Which management stage must every PRINCE2 project include first?",
  "An initiation stage",
  [
    "A delivery stage",
    "A closure stage",
    "An exception stage",
  ],
  "Every PRINCE2 project begins with an initiation stage to establish solid foundations, followed by at least one delivery stage. Closure is a process, not a management stage.",
);
mc(
  "Starting and initiating",
  "What happens immediately after initiation is complete?",
  "The board decides whether to authorise the project",
  [
    "The project is closed automatically",
    "The products are handed over",
    "The project mandate is issued",
  ],
  "At the end of initiation the board reviews the PID and decides whether to authorise the project and commit resources to delivery, or to stop. This is a key directing decision.",
);
mc(
  "Starting and initiating",
  "In which process does the board authorise initiation?",
  "Directing a project",
  [
    "Controlling a stage",
    "Managing product delivery",
    "Managing a stage boundary",
  ],
  "Directing a project is the board's process: authorising initiation, the project, each stage, giving ad-hoc direction and authorising closure. The project manager runs the stages between these decisions.",
);
mc(
  "Starting and initiating",
  "Which plan is produced during 'starting up a project'?",
  "The initiation stage plan",
  [
    "The full project plan",
    "A team plan",
    "An exception plan",
  ],
  "Starting up produces the initiation stage plan, covering the work to produce the PID. The full project plan is produced during initiation; team plans come during delivery.",
);
mc(
  "Starting and initiating",
  "What is the project mandate used for?",
  "To trigger 'starting up a project'",
  [
    "To authorise project closure",
    "To hand over the products",
    "To baseline the project plan",
  ],
  "The project mandate — the instruction or idea from corporate or programme management — triggers starting up a project, prompting the pre-project work to decide whether initiation is worthwhile.",
);
mc(
  "Delivering and closing",
  "Which process assigns work packages to team managers?",
  "Controlling a stage",
  [
    "Directing a project",
    "Initiating a project",
    "Closing a project",
  ],
  "Controlling a stage is the project manager's day-to-day work: assigning work packages, monitoring progress against the stage plan, managing issues and risks, and reporting to the board.",
);
mc(
  "Delivering and closing",
  "What happens immediately after a team manager accepts a work package?",
  "The team manager plans and executes the work",
  [
    "The board authorises the next stage",
    "The project is closed",
    "The project mandate is issued",
  ],
  "In managing product delivery the team manager accepts the work package, then plans and executes the work, checks the products against their criteria, and delivers them back to the project manager.",
);
mc(
  "Delivering and closing",
  "Which process reviews the current stage and plans the next?",
  "Managing a stage boundary",
  [
    "Controlling a stage",
    "Starting up a project",
    "Managing product delivery",
  ],
  "Managing a stage boundary reviews the current stage, plans the next, updates the business case and PID, and reports to the board so it can decide whether to authorise continuation.",
);
mc(
  "Delivering and closing",
  "Which is NOT an activity of 'closing a project'?",
  "Authorising the next management stage",
  [
    "Confirming acceptance of the products",
    "Handing over the products",
    "Capturing lessons for future projects",
  ],
  "Closing a project confirms acceptance, hands over, evaluates performance and captures lessons. Authorising the next stage is a directing decision at a stage boundary, not a closure activity.",
);
mc(
  "Delivering and closing",
  "Who prepares the end project report?",
  "The project manager",
  [
    "The executive",
    "The team managers",
    "The supplier",
  ],
  "The project manager prepares the end project report, reviewing the project's performance against its business case and objectives, for the board to consider when authorising closure.",
);
mc(
  "Delivering and closing",
  "What happens immediately after the end stage report is presented to the board?",
  "The board decides whether to authorise the next stage",
  [
    "The project is closed automatically",
    "The products are handed over",
    "The project mandate is issued",
  ],
  "At a stage boundary the board reviews the end stage report and next stage plan and decides whether to authorise continuation. The project manager then controls the authorised stage.",
);
mc(
  "Delivering and closing",
  "Which process confirms product acceptance and handover?",
  "Closing a project",
  [
    "Controlling a stage",
    "Initiating a project",
    "Managing product delivery",
  ],
  "Closing a project provides the controlled end point: confirming the outputs are accepted, handing them over, evaluating performance and recommending closure to the board.",
);
mc(
  "Delivering and closing",
  "In which process is project closure authorised?",
  "Directing a project",
  [
    "Controlling a stage",
    "Managing a stage boundary",
    "Managing product delivery",
  ],
  "Authorising closure is a directing decision by the project board, based on the end project report and the recommendation to close. The project manager prepares the closure activities.",
);
mc(
  "Delivering and closing",
  "What is confirmed at a stage boundary before the next stage is authorised?",
  "That the business case still justifies continuing the project",
  [
    "That the project mandate has been issued",
    "That the products have been handed over",
    "That the project is ready to close",
  ],
  "At each stage boundary the board confirms continued business justification — that the project remains desirable, viable and achievable — before authorising the next stage and committing further spend.",
);
mc(
  "Business case",
  "Which is NOT typically part of a business case?",
  "The detailed activity schedule",
  [
    "The expected benefits",
    "The costs and timescale",
    "The options appraisal",
  ],
  "The business case covers the justification: benefits, costs, timescale, risks and options. The detailed activity schedule belongs in the plans, not the business case.",
);
mc(
  "Business case",
  "Which document records how and when benefits will be measured?",
  "The benefits management approach",
  [
    "The risk register",
    "The checkpoint report",
    "The work package",
  ],
  "The benefits management approach defines how and when each benefit will be measured and reviewed, including post-closure reviews, linking expected benefits to actual measurement.",
);
mc(
  "Business case",
  "Which is NOT a standard business-case option?",
  "Do everything at once",
  [
    "Do nothing",
    "Do the minimum",
    "Do more",
  ],
  "The business case typically compares do nothing, do the minimum and do more (or do something). 'Do everything at once' is not a standard option — it is a distractor.",
);
mc(
  "Business case",
  "A water treatment project delivers new plant but the leakage benefit is not yet realised. What does this illustrate?",
  "Benefits depend on outcomes being realised, not just outputs delivered",
  [
    "Outputs alone guarantee the benefits",
    "Benefits are confirmed at initiation",
    "The supplier is responsible for realising benefits",
  ],
  "Delivering outputs (plant) is not enough; benefits depend on the outcomes being realised. The business case and benefits management approach plan how outcomes and benefits will be achieved and measured.",
);
mc(
  "Business case",
  "Which justification test asks whether the expected benefits are realistic?",
  "Achievable",
  [
    "Desirable",
    "Viable",
    "Optional",
  ],
  "The three tests are desirable (worth the benefits), viable (able to deliver) and achievable (the benefits are realistic). 'Achievable' asks whether the expected benefits can actually be realised.",
);
mc(
  "Business case",
  "Which justification test asks whether the project is worth the benefits it offers?",
  "Desirable",
  [
    "Viable",
    "Achievable",
    "Mandatory",
  ],
  "Desirable asks whether the project is worthwhile — whether the benefits justify the costs and risks. Viable asks whether it can be delivered; achievable asks whether the benefits are realistic.",
);
mc(
  "Business case",
  "Which justification test asks whether the project can actually deliver its outputs?",
  "Viable",
  [
    "Desirable",
    "Achievable",
    "Optional",
  ],
  "Viable asks whether the project is able to deliver — whether the outputs can be created within the constraints. Desirable asks whether it is worthwhile; achievable asks whether the benefits are realistic.",
);
mc(
  "Business case",
  "Which cost is part of whole-life costing for a motorway project?",
  "Ongoing maintenance after delivery",
  [
    "Only the initial purchase price",
    "Only the project manager's salary",
    "Only costs incurred before initiation",
  ],
  "Whole-life costing considers delivery plus operation, maintenance and disposal, so the investment decision reflects the true cost of owning the change, not just the upfront spend.",
);
mc(
  "Organising",
  "Which is NOT a project board role?",
  "Team manager",
  [
    "Executive",
    "Senior user",
    "Senior supplier",
  ],
  "The board comprises the executive, senior user and senior supplier. Team managers are part of the project management team but do not sit on the board.",
);
mc(
  "Organising",
  "Who is responsible for specifying the required outcomes on a ferry terminal project?",
  "The senior user",
  [
    "The senior supplier",
    "The executive",
    "The project manager",
  ],
  "The senior user represents those who will use the outputs and be affected, specifying needs and ensuring the outcomes meet them. Here that is the passengers' interest.",
);
mc(
  "Organising",
  "Which role is accountable for the project's overall success?",
  "The executive",
  [
    "The project manager",
    "The senior supplier",
    "The team manager",
  ],
  "The executive is the single point of accountability for the project and owns the business case. The project manager runs day-to-day delivery but is not accountable for the investment decision.",
);
mc(
  "Organising",
  "Which is NOT a project assurance role?",
  "Team assurance",
  [
    "Business assurance",
    "User assurance",
    "Supplier assurance",
  ],
  "Project assurance comprises business, user and supplier assurance, supporting the executive, senior user and senior supplier respectively. 'Team assurance' is not a recognised assurance role.",
);
mc(
  "Organising",
  "Who provides administrative and configuration-management services to the project?",
  "Project support",
  [
    "The executive",
    "The senior supplier",
    "The change authority",
  ],
  "Project support provides administration, advice and configuration-management services — maintaining records, plans and reports. It supports the project manager but does not hold board accountability.",
);
mc(
  "Organising",
  "Who is responsible for the communication management approach?",
  "The project manager",
  [
    "The executive",
    "The team managers",
    "The supplier",
  ],
  "The project manager produces and maintains the communication management approach, defining stakeholders' information needs and how, when and by whom communication will be delivered.",
);
mc(
  "Organising",
  "Who delegates authority to the change authority?",
  "The project board",
  [
    "The project manager",
    "The team managers",
    "The supplier",
  ],
  "The board delegates change-decision authority to a change authority within set limits and a change budget. Changes beyond those limits escalate back to the board.",
);
two(
  "Organising",
  "Which two statements about project support are correct?",
  [
    "It provides administration and configuration management.",
    "It can be combined with the project manager role.",
    "It is independent of the project manager.",
    "It authorises work packages.",
  ],
  [1, 2],
  "Project support provides administration, advice and configuration management, and on smaller projects the project manager may perform it. It is not independent — that describes project assurance — and work packages are authorised by the project manager.",
);
mc(
  "Plans",
  "Which is NOT a type of plan in PRINCE2?",
  "Risk plan",
  [
    "Project plan",
    "Stage plan",
    "Team plan",
  ],
  "PRINCE2 has project, stage and team plans, plus exception plans. A 'risk plan' is not a plan type — risks are managed through the risk management approach and risk register.",
);
mc(
  "Plans",
  "Which is NOT part of a product description?",
  "The project's risk appetite",
  [
    "The product's purpose",
    "The product's quality criteria",
    "The method to check the product",
  ],
  "A product description defines the product's purpose, composition, quality criteria and checking method. The project's risk appetite belongs in the risk management approach, not a product description.",
);
mc(
  "Plans",
  "Which is NOT part of product-based planning?",
  "Setting the risk appetite",
  [
    "Writing the project product description",
    "Creating the product breakdown structure",
    "Drawing the product flow diagram",
  ],
  "Product-based planning produces the project product description, product breakdown structure, product descriptions and product flow diagram. Setting the risk appetite is part of the risk practice, not product-based planning.",
);
mc(
  "Plans",
  "Which is NOT in the project product description?",
  "The detailed activity schedule",
  [
    "The overall deliverable's acceptance criteria",
    "The customer's quality expectations",
    "The purpose of the project's output",
  ],
  "The project product description records the overall deliverable, its acceptance criteria and the customer's quality expectations. The detailed activity schedule belongs in the plans.",
);
mc(
  "Plans",
  "Which estimating approach builds the estimate from detailed activities and products?",
  "Bottom-up estimating",
  [
    "Guessing the final cost only",
    "Ignoring dependencies",
    "Setting tolerances before defining products",
  ],
  "Bottom-up estimating builds the estimate from the detailed activities and products, giving a defensible basis for the plan. Top-down and comparative estimating are alternatives.",
);
mc(
  "Plans",
  "Which is NOT a planning dependency?",
  "A dis-benefit",
  [
    "A finish-to-start relationship",
    "A product that must exist before another",
    "A sequence constraint between activities",
  ],
  "Dependencies describe the sequence relationships between products or activities. A dis-benefit is a negative consequence in the business case, not a planning dependency.",
);
mc(
  "Plans",
  "Who produces a team plan?",
  "The team manager",
  [
    "The project board",
    "The executive",
    "Corporate management",
  ],
  "Team plans are produced by team managers for the work in a work package. The project plan covers the whole project; stage plans cover a management stage.",
);
mc(
  "Plans",
  "Which is NOT a reason to baseline a plan?",
  "To allow anyone to change it freely",
  [
    "To provide a fixed reference for measuring progress",
    "To control changes through change control",
    "To make deviation visible",
  ],
  "Baselining fixes an approved version so deviation can be measured and changes controlled. Allowing free changes is the opposite of baselining — changes go through change control.",
);
mc(
  "Quality",
  "Which is NOT a quality activity in PRINCE2?",
  "Quality escalation",
  [
    "Quality planning",
    "Quality control",
    "Quality assurance",
  ],
  "The quality practice comprises quality planning, quality control and quality assurance. 'Quality escalation' is not a recognised quality activity — it is a distractor.",
);
mc(
  "Quality",
  "Which document records the quality criteria for an individual product?",
  "The product description",
  [
    "The risk register",
    "The issue register",
    "The lessons log",
  ],
  "A product's quality criteria and checking method are recorded in its product description, so the team builds to a shared, testable definition of done.",
);
mc(
  "Quality",
  "Which is NOT recorded in the quality register?",
  "The project's risk responses",
  [
    "Planned quality activities",
    "Completed quality activities",
    "The results of quality checks",
  ],
  "The quality register summarises planned and completed quality activities and their results. Risk responses belong in the risk register, not the quality register.",
);
mc(
  "Quality",
  "Which is NOT a quality review role?",
  "The change authority",
  [
    "The chair",
    "The presenter",
    "The reviewers",
  ],
  "A quality review has a chair, presenter, reviewers and administrator. The change authority decides change requests — it is not a quality review role.",
);
mc(
  "Quality",
  "Who is responsible for quality assurance on a project?",
  "An independent function, such as corporate or programme management",
  [
    "The project manager, alone",
    "The team managers, collectively",
    "The supplier, without oversight",
  ],
  "Quality assurance is independent of the project manager and is often provided by corporate or programme management, giving an objective check that the right processes are appropriate and followed.",
);
mc(
  "Quality",
  "Which is NOT a step in the quality review technique?",
  "Authorising the next management stage",
  [
    "Preparing for the review",
    "Holding the review meeting",
    "Following up the agreed actions",
  ],
  "The quality review technique prepares, holds the meeting and follows up agreed actions. Authorising the next stage is a directing decision, not part of a quality review.",
);
mc(
  "Quality",
  "Who authorises a concession on an off-specification product?",
  "The change authority or project board, within their delegated limits",
  [
    "Any team member",
    "The supplier alone",
    "Project support, without oversight",
  ],
  "A concession — accepting an off-specification product — is an authorised decision by the change authority or board, usually after assessing the impact. It is not a silent lowering of standards.",
);
mc(
  "Quality",
  "Which is NOT a source of a product's quality criteria?",
  "The risk register",
  [
    "The customer's quality expectations",
    "The product description",
    "The quality management approach",
  ],
  "Quality criteria flow from the customer's expectations (in the project product description and quality management approach) into individual product descriptions. The risk register records risks, not quality criteria.",
);
mc(
  "Quality",
  "What is the difference between quality control and quality assurance?",
  "Control checks products against their criteria; assurance independently checks the processes",
  [
    "Control checks the processes; assurance checks the products",
    "They are the same activity under two names",
    "Control is done by the board; assurance by the delivery team",
  ],
  "Quality control tests, inspects and reviews the products themselves against their criteria. Quality assurance is independent of the project and checks that the right processes are appropriate and being followed.",
);
mc(
  "Risk",
  "Which is NOT recorded in the risk register?",
  "The product's quality criteria",
  [
    "The risk's probability and impact",
    "The risk owner and actionee",
    "The response status",
  ],
  "The risk register records each risk's description, probability, impact, owner, actionee and response status. Product quality criteria belong in product descriptions, not the risk register.",
);
mc(
  "Risk",
  "Which document defines the risk procedure, scales and roles?",
  "The risk management approach",
  [
    "The quality register",
    "The issue register",
    "The project brief",
  ],
  "The risk management approach sets out the risk procedure, tools, roles, probability/impact scales and reporting, so risk management is consistent and proportionate across the project.",
);
mc(
  "Risk",
  "Which is NOT a threat response?",
  "Exploit",
  [
    "Avoid",
    "Mitigate",
    "Transfer",
  ],
  "Threat responses include avoid, mitigate (reduce), transfer and accept. Exploit is an opportunity response — it makes a positive risk certain, not a threat.",
);
mc(
  "Risk",
  "Which is NOT an opportunity response?",
  "Avoid",
  [
    "Exploit",
    "Enhance",
    "Share",
  ],
  "Opportunity responses include exploit, enhance, share and accept. Avoid is a threat response — it removes a negative risk, not an opportunity.",
);
mc(
  "Risk",
  "Who carries out the specific actions of a risk response?",
  "The risk actionee",
  [
    "The risk owner",
    "The executive",
    "Project support",
  ],
  "The risk actionee implements the specific response actions; the risk owner is accountable for ensuring the risk is managed and the response is effective. One owner can have several actionees.",
);
mc(
  "Risk",
  "Which is NOT a factor in assessing a risk?",
  "The product's version number",
  [
    "Probability",
    "Impact",
    "Proximity",
  ],
  "Risks are assessed by probability, impact and proximity (when it might occur), among other factors. A product's version number is a configuration-management detail, not a risk assessment factor.",
);
mc(
  "Risk",
  "Which is an example of a secondary risk?",
  "A new dependency created by introducing a fallback supplier",
  [
    "A risk that has already occurred",
    "A benefit of the project",
    "A product's quality criterion",
  ],
  "A secondary risk arises from the response itself — here, a fallback supplier reduces the original delivery risk but creates a new dependency. It must be identified and managed alongside the original.",
);
mc(
  "Risk",
  "Which is NOT what a risk budget is used for?",
  "Funding approved changes to baselined products",
  [
    "Funding responses to risks that occur",
    "Covering the cost of realised threats",
    "Providing for uncertainty",
  ],
  "A risk budget funds responses to risks that occur. Funding approved changes is the purpose of the change budget — a separate sum.",
);
mc(
  "Risk",
  "Which document records the chosen responses for identified risks?",
  "The risk register",
  [
    "The quality register",
    "The issue register",
    "The lessons log",
  ],
  "The risk register records each risk's assessment, owner, actionee and chosen response, with its status, so risks are actively tracked and managed rather than forgotten.",
);
mc(
  "Issues",
  "Which is NOT a type of issue?",
  "A risk opportunity",
  [
    "A request for change",
    "An off-specification",
    "A problem or concern",
  ],
  "Issues come in three types: request for change, off-specification, and problem or concern. A risk opportunity is managed in the risk register, not as an issue.",
);
mc(
  "Issues",
  "Which is NOT recorded in the issue register?",
  "The project's product hierarchy",
  [
    "The issue type",
    "The issue status",
    "The decision made",
  ],
  "The issue register records each issue's type, status, assessment and decision. The product hierarchy belongs in the product breakdown structure, not the issue register.",
);
mc(
  "Issues",
  "Which document defines the change control procedure?",
  "The issue and change control approach",
  [
    "The risk management approach",
    "The benefits management approach",
    "The project brief",
  ],
  "The issue and change control approach sets out how issues and changes are logged, assessed and decided, the roles and authorities involved, and the records kept.",
);
mc(
  "Issues",
  "Which is NOT a change authority responsibility?",
  "Authorising the whole project",
  [
    "Deciding changes within delegated limits",
    "Assessing the impact of change requests",
    "Escalating changes beyond its authority",
  ],
  "The change authority decides changes within its delegated limits and budget. Authorising the whole project is a board directing decision, not a change authority responsibility.",
);
mc(
  "Issues",
  "Which is NOT tracked in a configuration item record?",
  "The stakeholder's contact details",
  [
    "The product's identity",
    "The product's version",
    "The product's status",
  ],
  "A configuration item record tracks a product's identity, versions and status over time. Stakeholder contact details belong in stakeholder records, not configuration item records.",
);
mc(
  "Issues",
  "Which is NOT part of controlled change control?",
  "Implementing a change before assessing its impact",
  [
    "Logging the change request",
    "Assessing the impact",
    "Authorising through the change authority",
  ],
  "Change control logs, assesses and authorises changes before implementation. Implementing before assessment loses control of baselined products and their knock-on effects.",
);
mc(
  "Issues",
  "Which is an example of an off-specification?",
  "A delivered product that fails its agreed quality criteria",
  [
    "A proposal to alter a baselined product",
    "A general stakeholder question",
    "An uncertain future event",
  ],
  "An off-specification is a product that does not, or is forecast not to, meet its agreed criteria. A proposal to alter a baseline is a request for change; an uncertain event is a risk.",
);
mc(
  "Issues",
  "Who sets the change budget?",
  "The project board",
  [
    "The change authority, for itself",
    "The team managers",
    "The supplier",
  ],
  "The board sets the change budget and delegates it to the change authority. Changes beyond the budget escalate to the board, preserving financial control of change.",
);
mc(
  "Progress",
  "Which is NOT an aspect for which tolerance can be set?",
  "Reputation",
  [
    "Time",
    "Cost",
    "Scope",
  ],
  "Tolerances can be set for six aspects: time, cost, scope, risk, quality and benefits. Reputation is not one of the six tolerance aspects.",
);
mc(
  "Progress",
  "Which is NOT typically in an exception report?",
  "The product breakdown structure",
  [
    "The cause of the forecast breach",
    "The consequences of the breach",
    "Options for the board to decide",
  ],
  "An exception report explains a forecast breach, its causes and consequences, and presents options. The product breakdown structure is a planning product, not part of an exception report.",
);
mc(
  "Progress",
  "Which is NOT a use of a checkpoint report?",
  "Authorising the whole project",
  [
    "Reporting work-package progress",
    "Feeding the project manager's highlight report",
    "Flagging issues to the project manager",
  ],
  "Checkpoint reports report work-package progress from team managers to the project manager. Authorising the whole project is a board directing decision, not a checkpoint report use.",
);
mc(
  "Progress",
  "Which is NOT a level at which tolerances are set?",
  "The supplier's internal team",
  [
    "Project level, by the board",
    "Stage level, by the project manager",
    "Work-package level, by the project manager",
  ],
  "Tolerances cascade from the board (project) to the project manager (stage and work package). The supplier's internal team is not a PRINCE2 management level for setting tolerances.",
);
mc(
  "Progress",
  "Which is NOT typically in a highlight report?",
  "The detailed work-package schedule",
  [
    "A summary of stage progress",
    "Key risks and issues",
    "The forecast against the stage plan",
  ],
  "Highlight reports give the board a summary of stage progress, risks and issues. The detailed work-package schedule sits in team plans and checkpoint reports, not the highlight report.",
);
mc(
  "Progress",
  "How does an exception plan differ from an exception report?",
  "The report describes the breach and options; the plan is the proposed replacement baseline if the board asks for one",
  [
    "They are the same document under two names",
    "The report is produced by the team manager and the plan by the supplier",
    "The plan describes the breach and the report replaces the baseline",
  ],
  "An exception report tells the board about a forecast breach, its causes and options. If the board wants a detailed recovery proposal, it requests an exception plan, which if approved replaces the affected plan as the new baseline.",
);
mc(
  "Progress",
  "Which is NOT a progress control in PRINCE2?",
  "The product flow diagram",
  [
    "Tolerances",
    "Baselines",
    "Highlight and checkpoint reports",
  ],
  "Progress controls include tolerances, baselines and the reporting chain. The product flow diagram is a product-based planning output showing dependencies, not a progress control.",
);
mc(
  "Progress",
  "Which is NOT a reason to compare forecasts to the baseline?",
  "To avoid reporting to the board",
  [
    "To reveal likely breaches early",
    "To decide on corrective action",
    "To decide whether to escalate",
  ],
  "Comparing forecasts to the baseline reveals likely breaches early so the manager can act or escalate. It supports reporting, not avoids it — the board still needs highlight reports.",
);
mc(
  "Tailoring",
  "Which of the following can be tailored to the project?",
  "The number of management stages",
  [
    "The seven principles",
    "The need for continued business justification",
    "The need for defined roles",
  ],
  "The number of stages, the documentation, roles and processes can be tailored. The seven principles — including continued business justification and defined roles — are universal and cannot be tailored away.",
);
mc(
  "Tailoring",
  "Which is NOT a valid tailoring decision?",
  "Dropping a principle that seems unnecessary",
  [
    "Combining roles on a small project",
    "Scaling the documentation to the project's size",
    "Adjusting the number of management stages",
  ],
  "Tailoring adapts roles, documentation, processes and stages to the context. Dropping a principle is not valid tailoring — a project is not PRINCE2 if it omits any of the seven principles.",
);
mc(
  "Tailoring",
  "Who proposes tailoring decisions for a project, and who approves them?",
  "The project manager proposes them; the project board approves them",
  [
    "The board proposes them; the project manager approves them",
    "Corporate management decides them alone",
    "The senior supplier decides them for the whole project",
  ],
  "The project manager designs how PRINCE2 is tailored to the project and proposes those decisions; the project board approves them. Tailoring is not reserved for the business layer or the supplier.",
);
mc(
  "Tailoring",
  "How should you approach a 'which is NOT' question on the Foundation exam?",
  "Identify the three correct options and eliminate them to find the exception",
  [
    "Pick the first option that sounds familiar",
    "Choose the longest option",
    "Assume the question has no answer",
  ],
  "For 'which is NOT' questions, verify which options are correct applications of the method and eliminate them; the remaining option is the exception. Read each option against the syllabus rather than guessing.",
);

// Batch 7: +100 questions using purpose, lookup and classification stems.
mc(
  "Principles",
  "A recycling plant project's board asks for a go/no-go decision at every stage boundary. Which principle does this reflect?",
  "Manage by stages",
  [
    "Focus on products",
    "Learn from experience",
    "Tailor to suit the project",
  ],
  "Manage by stages breaks the project into controlled management stages with a board decision at each boundary, so the project is only continued while it remains justified.",
);
mc(
  "Principles",
  "A project is on time and on budget, but a market shift has removed its expected benefits. What does continued business justification require?",
  "Stop the project — healthy delivery does not justify continuing without a valid business case",
  [
    "Continue, because delivery performance is within tolerance",
    "Continue until all products are complete, then review",
    "Widen the tolerances so the project can finish",
  ],
  "Continued business justification means the project must remain desirable, viable and achievable throughout. Being on time and on budget is not enough — if the justification disappears, the project should change or stop.",
);
mc(
  "Principles",
  "A care home project sets tolerances so the project manager can act without board approval within agreed limits. Which principle does this reflect?",
  "Manage by exception",
  [
    "Manage by stages",
    "Learn from experience",
    "Continued business justification",
  ],
  "Manage by exception sets tolerances at each level so managers act within authority and only escalate forecast breaches, giving efficient control without micromanagement.",
);
mc(
  "Principles",
  "An academy project agrees its products and their quality criteria before planning the activities. Which principle does this reflect?",
  "Focus on products",
  [
    "Manage by exception",
    "Tailor to suit the project",
    "Manage by stages",
  ],
  "Focus on products means defining the outputs and their acceptance criteria first, so planning and delivery are driven by what must be produced to an agreed standard.",
);
mc(
  "Principles",
  "A flood defence project holds a lessons workshop at the start, drawing on previous schemes. Which principle does this reflect?",
  "Learn from experience",
  [
    "Focus on products",
    "Manage by stages",
    "Defined roles and responsibilities",
  ],
  "Learn from experience means actively seeking and applying lessons from previous work at the start, capturing them during delivery and passing them on at closure.",
);
mc(
  "Principles",
  "A small tram depot project combines the project manager and team manager roles. Which principle permits this?",
  "Tailor to suit the project",
  [
    "Manage by exception",
    "Continued business justification",
    "Focus on products",
  ],
  "Tailor to suit the project adapts roles, documentation and processes to the context while keeping all seven principles, so a small project is not burdened with unnecessary overhead.",
);
mc(
  "Principles",
  "Which statement about the seven principles is true?",
  "They apply to every PRINCE2 project, regardless of its scale or type",
  [
    "They only apply to large, complex projects",
    "A project can drop a principle if it is too small",
    "They are optional once a project is authorised",
  ],
  "The seven principles are universal. What is tailored to the project is the practices, processes, roles and documentation — never the principles themselves.",
);
two(
  "Principles",
  "Which two statements correctly describe 'defined roles and responsibilities'?",
  [
    "The project board represents the business, user and supplier interests.",
    "The project manager runs the project day to day on behalf of the board.",
    "The supplier authorises the project and owns the business case.",
    "The team manager is accountable for the project's overall success.",
  ],
  [1, 2],
  "Defined roles and responsibilities gives an explicit structure: the board (executive, senior user, senior supplier) is accountable, and the project manager runs day-to-day delivery. The supplier does not own the business case, and the team manager is not accountable for overall success.",
);
mc(
  "People",
  "On a recycling facility project, two suppliers blame each other for a delay. What should the project manager do?",
  "Bring both together to focus on the shared goal and agree a way forward",
  [
    "Take one supplier's side to end the argument",
    "Let the blame continue and push the schedule",
    "Remove both suppliers from the project",
  ],
  "Constructive conflict resolution brings the parties together around the shared objective rather than picking sides or avoiding the issue, preserving the working relationship and the schedule.",
);
mc(
  "People",
  "Job centre staff fear a new booking system will cut jobs. What is the most constructive response?",
  "Communicate honestly about what will and will not change, and listen to concerns",
  [
    "Deny any change will happen to keep people calm",
    "Avoid the topic and hope the fear fades",
    "Tell staff the decision is none of their concern",
  ],
  "Honest, two-way communication about the real impact addresses fear and builds trust. Denial or avoidance lets rumour fill the gap and entrenches resistance.",
);
mc(
  "People",
  "On a courts refurbishment project, judges and admin staff disagree on priorities. What should the project manager do first?",
  "Understand both groups' interests and align them to the agreed project outcomes",
  [
    "Back the more senior group to settle it",
    "Ignore the disagreement and proceed",
    "Let each group run its own separate project",
  ],
  "Surfacing the underlying interests and aligning them to the agreed outcomes resolves the conflict constructively, rather than imposing a winner or fragmenting the project.",
);
mc(
  "People",
  "Residents' families on a care home project are anxious about disruption. Which response shows empathy?",
  "Acknowledge their worry and explain honestly how disruption will be managed",
  [
    "Dismiss the worry as overreaction",
    "Promise there will be no disruption without checking",
    "Tell families the details are confidential",
  ],
  "Empathetic engagement acknowledges feelings and communicates honestly about the real plan, keeping trust intact. Dismissal or unfounded promises damage the relationship.",
);
mc(
  "People",
  "Teachers on an academy project resist new timetable software. What is the most constructive response?",
  "Involve them in shaping the rollout and explain the rationale",
  [
    "Impose the software without explanation",
    "Discipline the resisters to set an example",
    "Abandon the change because some object",
  ],
  "Involving those affected turns resistance into ownership and preserves their expertise. Imposition or abandonment both waste the opportunity to improve the approach.",
);
mc(
  "People",
  "Volunteers on a hospice project feel their views are ignored. What should the project manager do?",
  "Invite their views into decisions and recognise their contribution",
  [
    "Keep decisions with paid staff only",
    "Tell volunteers to focus on tasks, not ideas",
    "Reserve all recognition for the closure event",
  ],
  "Inclusive engagement draws on volunteers' insight and recognises their contribution, building the motivation and ownership a project needs from everyone involved.",
);
mc(
  "People",
  "Rangers and contractors on a national park project clash over working methods. What best builds collaboration?",
  "Agree shared goals and ways of working, with open forums for issues",
  [
    "Let each group work in its own silo",
    "Let the loudest group set the rules",
    "Centralise every decision with one person",
  ],
  "A collaborative culture is built deliberately through shared objectives, agreed ways of working and open forums — not through silos or dominance by one group.",
);
mc(
  "People",
  "A swimming pool project's team morale is low mid-delivery. What helps most?",
  "Connect the work to a meaningful purpose and recognise progress",
  [
    "Apply relentless deadline pressure",
    "Keep the purpose vague so people focus on tasks",
    "Wait until closure to give any recognition",
  ],
  "Lasting motivation comes from purpose and timely recognition. Pressure alone burns people out, and delayed recognition erodes engagement on a long project.",
);
mc(
  "People",
  "A cinema chain project has teams dispersed across sites with little informal contact. What best builds collaboration?",
  "Regular open forums and agreed ways of working for communication and decisions",
  [
    "A single monthly email to everyone",
    "Letting each site work independently with no shared goals",
    "Centralising every decision with one person",
  ],
  "Dispersed teams need deliberate collaboration: shared goals, agreed ways of working and regular open forums replace the informal contact co-located teams get naturally.",
);
mc(
  "People",
  "New staff on a garden centre project lack a needed skill. What people-focused action best addresses this?",
  "Plan to build the capability through training or partnering",
  [
    "Rely on the existing team to absorb the work without closing the gap",
    "Defer the work until a later project, when skills may be available",
    "Allocate the work by availability rather than by the skills it needs",
  ],
  "The people element expects the project to ensure it has the capability to deliver. Planning to close a skills gap is constructive; ignoring or misallocating it sets the project up to fail.",
);
mc(
  "People",
  "Which behaviour most damages trust on a cycle hire project?",
  "Hiding bad news until it can no longer be concealed",
  [
    "Being transparent about progress, including problems",
    "Following through on commitments",
    "Listening to concerns and responding genuinely",
  ],
  "Trust rests on transparency, reliability and genuine listening. Concealing bad news destroys trust when reality surfaces, so it is the most damaging behaviour here.",
);
two(
  "People",
  "Which two actions help a food bank project team adapt to a change in approach?",
  [
    "Explaining the rationale for the change.",
    "Involving the team in planning how to implement it.",
    "Imposing the change silently to avoid debate.",
    "Punishing anyone who questions the change.",
  ],
  [1, 2],
  "People adapt to change when they understand why it is happening and have a hand in shaping it. Silent imposition and punishing questions breed resistance and undermine the change.",
);
mc(
  "Starting and initiating",
  "A recycling project receives a mandate from the council. What is the first process?",
  "Starting up a project",
  [
    "Initiating a project",
    "Controlling a stage",
    "Directing a project",
  ],
  "The project mandate triggers starting up a project — the pre-project work to appoint the executive and project manager and produce the project brief, so the board can decide whether to initiate.",
);
mc(
  "Starting and initiating",
  "Where would you look to find the outline business case before initiation?",
  "The project brief",
  [
    "The end project report",
    "The quality register",
    "The work package",
  ],
  "The project brief, produced during starting up, contains the outline business case and scope so the board can decide whether to authorise initiation. The detailed business case comes in the PID.",
);
mc(
  "Starting and initiating",
  "In 'starting up a project', who is appointed first?",
  "The executive",
  [
    "The team managers",
    "The senior supplier",
    "Project support",
  ],
  "The executive is appointed first to own the business case and be accountable for the project; the executive then appoints the project manager to run the day-to-day work.",
);
mc(
  "Starting and initiating",
  "A small project wants to skip initiation and move straight to delivery. Is this acceptable?",
  "No — every project needs an initiation stage, though it can be scaled to the project's size",
  [
    "Yes — small projects may omit initiation entirely",
    "Yes — provided the executive agrees in writing",
    "No — unless the project uses an Agile delivery approach",
  ],
  "Initiation establishes the foundations the board needs to commit to delivery. It is always required, but on a small project it can be lightweight and proportionate rather than skipped.",
);
mc(
  "Starting and initiating",
  "Which is NOT decided during 'starting up a project'?",
  "Authorising the project to proceed to delivery",
  [
    "Appointing the executive",
    "Appointing the project manager",
    "Producing the project brief",
  ],
  "Starting up appoints the executive and project manager and produces the project brief. Authorising the project itself happens after initiation, when the board reviews the PID.",
);
mc(
  "Starting and initiating",
  "A job centre project's initiation stage plan covers what?",
  "The work needed to produce the project initiation documentation",
  [
    "The full delivery of all products",
    "The closure and handover activities",
    "The post-closure benefits reviews",
  ],
  "The initiation stage plan covers the work to produce the PID during initiation. The full project plan, covering delivery, is produced within the PID itself.",
);
mc(
  "Starting and initiating",
  "What happens if the board rejects the project brief?",
  "The project stops before initiation",
  [
    "Initiation proceeds anyway",
    "The products are handed over",
    "The project is closed with a full report",
  ],
  "If the board decides the project is not worth initiating, it stops at the starting-up stage. This early go/no-go avoids spending on initiation for an unjustified project.",
);
mc(
  "Starting and initiating",
  "Who decides whether a project is worth initiating?",
  "The project board",
  [
    "The project manager alone",
    "The team managers",
    "The supplier",
  ],
  "The board reviews the project brief and decides whether to authorise initiation. The project manager prepares the brief but does not make the investment decision.",
);
mc(
  "Delivering and closing",
  "A care home project's team manager finishes a work package. What happens next?",
  "The products are checked against their criteria and delivered back to the project manager",
  [
    "The board authorises the next stage",
    "The project is closed",
    "The project mandate is issued",
  ],
  "In managing product delivery the team manager executes the work, checks the products against their quality criteria, and delivers them back to the project manager for acceptance into the stage.",
);
mc(
  "Delivering and closing",
  "Where would you look to find the agreed scope of a work package?",
  "The work package itself",
  [
    "The end project report",
    "The lessons log",
    "The project mandate",
  ],
  "The work package defines the work to be done, its products, constraints and reporting, agreed between the project manager and team manager. It is the reference for what the team is to deliver.",
);
mc(
  "Delivering and closing",
  "What is the main purpose of an end stage report?",
  "To summarise stage performance for the board's decision on whether to continue",
  [
    "To assign work packages to team managers",
    "To record the project mandate",
    "To hand over the finished products",
  ],
  "The end stage report summarises the stage's performance against its plan and the updated business case, giving the board the information to decide whether to authorise the next stage.",
);
mc(
  "Delivering and closing",
  "An academy project forecasts a stage breach. Which process produces the exception report?",
  "Controlling a stage",
  [
    "Directing a project",
    "Initiating a project",
    "Closing a project",
  ],
  "Controlling a stage is where the project manager monitors progress, and on a forecast breach beyond tolerance raises an exception report to the board with options for a decision.",
);
mc(
  "Delivering and closing",
  "Which is NOT produced during 'managing a stage boundary'?",
  "A checkpoint report",
  [
    "The end stage report",
    "The next stage plan",
    "An updated business case",
  ],
  "Managing a stage boundary produces the end stage report, next stage plan and updated business case and PID. Checkpoint reports come from team managers during controlling a stage, not at the boundary.",
);
mc(
  "Delivering and closing",
  "What is the main purpose of the end project report?",
  "To evaluate the project's performance against its business case for the closure decision",
  [
    "To assign work packages to team managers",
    "To trigger starting up a project",
    "To baseline the project plan",
  ],
  "The end project report reviews how the project performed against its objectives and business case, including benefits realised so far, so the board can decide whether to authorise closure.",
);
mc(
  "Delivering and closing",
  "Who represents those accepting the outputs at closure?",
  "The senior user",
  [
    "The senior supplier",
    "The executive",
    "The project manager",
  ],
  "The senior user represents those who will use and be affected by the outputs, confirming that the products meet the agreed needs and acceptance criteria at handover and closure.",
);
mc(
  "Delivering and closing",
  "Which process recommends closure to the board?",
  "Closing a project",
  [
    "Controlling a stage",
    "Managing product delivery",
    "Initiating a project",
  ],
  "Closing a project confirms acceptance, hands over, evaluates performance and prepares the end project report, recommending closure to the board, which then authorises it through directing a project.",
);
mc(
  "Business case",
  "A motorway service area project's costs rise but its benefits are unchanged. What should the executive do?",
  "Reassess whether the business case still justifies continuing the project",
  [
    "Continue regardless, because the project is already authorised",
    "Cancel the project automatically",
    "Hand the decision to the supplier",
  ],
  "Continued business justification means the executive reassesses the balance of costs, benefits and risks whenever they change. A rising cost may erode justification, so the business case must be re-checked, not ignored.",
);
mc(
  "Business case",
  "Where would you look to find the expected benefits of a recycling project?",
  "The business case",
  [
    "The risk register",
    "The quality register",
    "The checkpoint report",
  ],
  "The business case records the expected benefits, costs, timescale and risks that justify the project. The benefits management approach then defines how and when those benefits will be measured.",
);
mc(
  "Business case",
  "A recycling project delivers new sorting equipment and, as a result, less waste goes to landfill. Which is the outcome?",
  "Less waste going to landfill",
  [
    "The new sorting equipment",
    "The project's budget",
    "The supplier's contract",
  ],
  "The output is the deliverable (the equipment); the outcome is the change resulting from using it (less waste to landfill). Benefits are the measurable improvements flowing from the outcome.",
);
mc(
  "Business case",
  "A job centre project delivers a booking system (output) and shorter queues (outcome). Which is a benefit?",
  "The measurable staff time saved from the shorter queues",
  [
    "The booking system itself",
    "The shorter queues",
    "The project's initiation plan",
  ],
  "The output is the system, the outcome is the shorter queues, and the benefit is the measurable improvement — here, staff time saved. Benefits are what justify the investment in the business case.",
);
mc(
  "Business case",
  "Which is an example of a dis-benefit on a care home project?",
  "Staff overtime and disruption during the transition",
  [
    "The improved care records system",
    "The measurable time saved by staff",
    "The reduced paperwork",
  ],
  "A dis-benefit is a measurable negative consequence of the project, such as transition disruption or overtime. It is weighed against the benefits in the business case, not ignored.",
);
mc(
  "Business case",
  "Who is responsible for ensuring benefits reviews happen after closure?",
  "The senior user",
  [
    "The senior supplier",
    "The project manager, indefinitely",
    "The team managers",
  ],
  "The senior user is responsible for realising the benefits and ensuring post-closure benefits reviews take place, since many benefits only emerge once the outputs are in use.",
);
mc(
  "Business case",
  "A care home project's business case shows benefits only emerging two years after closure. What does this mean for reviews?",
  "Benefits reviews must be planned to continue after the project closes",
  [
    "All benefits must be confirmed before closure",
    "No reviews are needed once the project closes",
    "The supplier must run the reviews",
  ],
  "Because many benefits are realised after handover, the benefits management approach plans post-closure reviews. The project closes when its outputs are delivered, not when every benefit has appeared.",
);
mc(
  "Business case",
  "Which statement about the business case is true?",
  "It is updated at each stage boundary to confirm continued justification",
  [
    "It is written once at initiation and never changed",
    "It is owned by the senior supplier",
    "It is only reviewed at closure",
  ],
  "The business case is a living document, updated at each stage boundary (and when circumstances change) so the board can confirm the project remains desirable, viable and achievable.",
);
mc(
  "Organising",
  "A flood defence project needs someone to represent local residents' interests. Which role?",
  "The senior user",
  [
    "The senior supplier",
    "The executive",
    "The project manager",
  ],
  "The senior user represents those who will use the outputs and be affected by them — here, the residents — specifying needs and ensuring the outcomes meet them.",
);
mc(
  "Organising",
  "Who ensures the project remains aligned with corporate strategy?",
  "The executive",
  [
    "The senior supplier",
    "The team manager",
    "Project support",
  ],
  "The executive owns the business case and is the single point of accountability, ensuring the project stays aligned with corporate or programme strategy and remains a worthwhile investment.",
);
mc(
  "Organising",
  "A tram depot project's supplier wants its commercial interest protected. Which board role represents this?",
  "The senior supplier",
  [
    "The senior user",
    "The executive",
    "The project manager",
  ],
  "The senior supplier represents those designing, developing and delivering the outputs, protecting the supplier's interests and ensuring the technical integrity and feasibility of the approach.",
);
mc(
  "Organising",
  "Where would you look to find who needs what information and when?",
  "The communication management approach",
  [
    "The risk register",
    "The product breakdown structure",
    "The end project report",
  ],
  "The communication management approach defines stakeholders' information needs and how, when and by whom communication will be delivered, so engagement is planned rather than ad hoc.",
);
mc(
  "Organising",
  "What is the main purpose of project assurance?",
  "To give an independent check that the project is being conducted properly for each interest",
  [
    "To run the day-to-day delivery of products",
    "To own the business case",
    "To assign work packages",
  ],
  "Project assurance — business, user and supplier — is independent of the project manager and checks that the project is being run correctly from each interest's perspective, supporting the board roles.",
);
mc(
  "Organising",
  "Which is true about project assurance?",
  "It is independent of the project manager",
  [
    "It is carried out by the project manager alone",
    "It replaces the project board",
    "It is only needed at closure",
  ],
  "Assurance must be independent of the project manager to be objective, supporting the executive, senior user and senior supplier. It checks the project is being conducted properly throughout, not just at closure.",
);
mc(
  "Organising",
  "A national park project combines the executive and senior user in one person. What must be ensured?",
  "That both the business and user interests are still represented",
  [
    "That the principles are reduced to fit",
    "That the business case is omitted",
    "That no reporting is done",
  ],
  "Combining roles is acceptable on smaller projects as long as accountability and the business, user and supplier interests are all still covered. Tailoring roles does not remove the need for clear representation.",
);
two(
  "Organising",
  "Which two are responsibilities of the senior user?",
  [
    "Specifying the needs of those who will use the outputs.",
    "Ensuring the expected benefits are realised.",
    "Owning the business case and being accountable for the project.",
    "Supplying the resources to design and build the outputs.",
  ],
  [1, 2],
  "The senior user specifies user needs and ensures benefits are realised. Owning the business case is the executive's role; supplying design and build resources is the senior supplier's role.",
);
mc(
  "Plans",
  "A swimming pool project wants to know the order in which products must be created. Where would you look?",
  "The product flow diagram",
  [
    "The risk register",
    "The issue register",
    "The lessons log",
  ],
  "The product flow diagram shows the sequence and dependencies between products, so the team knows the order in which they must be created. It feeds the activity sequencing in the plan.",
);
mc(
  "Plans",
  "What is the main purpose of a stage plan?",
  "To give the project manager day-to-day control of a management stage",
  [
    "To give the board a baseline for the whole project",
    "To record the project mandate",
    "To hand over the finished products",
  ],
  "The stage plan is the project manager's detailed control document for a management stage. The project plan gives the board the overall baseline; the stage plan drives day-to-day delivery.",
);
mc(
  "Plans",
  "Who approves the next stage plan at a stage boundary?",
  "The project board",
  [
    "The team managers",
    "Project assurance",
    "The senior supplier alone",
  ],
  "The project manager prepares the next stage plan, but the project board approves it as part of authorising the next stage. Team plans, by contrast, are agreed by the project manager.",
);
mc(
  "Plans",
  "Which is true about the project plan?",
  "It provides the board's baseline for overall progress and cost",
  [
    "It is produced by each team manager",
    "It replaces the business case",
    "It is only used at closure",
  ],
  "The project plan covers the whole project and is the board's baseline for monitoring overall progress, cost and time. It is produced during initiation and maintained as the project progresses.",
);
mc(
  "Plans",
  "A garden centre project estimates by comparing to a similar past project. What is this?",
  "Comparative (top-down) estimating",
  [
    "Bottom-up estimating",
    "Ignoring dependencies",
    "Setting tolerances before defining products",
  ],
  "Comparative estimating uses a similar past project as a reference, a top-down approach useful early on. Bottom-up estimating builds from detailed activities and products for a more defensible figure.",
);
mc(
  "Plans",
  "What is the main purpose of a work package?",
  "To define the work to be done, agreed between the project manager and team manager",
  [
    "To record the project's overall business case",
    "To trigger starting up a project",
    "To authorise project closure",
  ],
  "A work package defines the products, constraints, reporting and tolerances for a piece of work, agreed between the project manager and team manager so both share a clear definition of what is to be delivered.",
);
mc(
  "Plans",
  "Which is NOT agreed in a work package?",
  "The project's overall business case",
  [
    "The products to be delivered",
    "The reporting requirements",
    "The constraints and tolerances",
  ],
  "A work package agrees the products, constraints, reporting and tolerances for a piece of work. The overall business case sits at project level, owned by the executive, not in a work package.",
);
mc(
  "Plans",
  "What does a plan's risk allowance cover?",
  "The impact of identified risks if they occur",
  [
    "The cost of approved changes to baselined products",
    "The project manager's salary only",
    "Benefits that have already been realised",
  ],
  "A plan's risk allowance provides for the impact of identified risks should they occur. Funding approved changes is the separate change budget; the two are not the same.",
);
mc(
  "Quality",
  "A food bank project wants to check its new stock system meets its criteria. Which activity is this?",
  "Quality control",
  [
    "Quality assurance",
    "Risk management",
    "Change control",
  ],
  "Quality control checks products against their agreed quality criteria. It is carried out by those creating the products, typically the team manager, as part of delivery.",
);
mc(
  "Quality",
  "Where would you look to find how quality will be managed on the project?",
  "The quality management approach",
  [
    "The risk register",
    "The issue register",
    "The project mandate",
  ],
  "The quality management approach defines the quality standards, methods, responsibilities and records for the project, so quality is planned and consistent rather than left to chance.",
);
mc(
  "Quality",
  "A hospice project checks each product against its criteria, while corporate checks the processes independently. Which is quality assurance?",
  "The independent check of the processes",
  [
    "Checking each product against its criteria",
    "Assigning work packages",
    "Updating the business case",
  ],
  "Quality control checks individual products against criteria; quality assurance is the independent check that the right processes are appropriate and being followed. Here the corporate process check is assurance.",
);
mc(
  "Quality",
  "A hospice project's delivered product fails its agreed criteria. What is this?",
  "An off-specification",
  [
    "A request for change",
    "A risk opportunity",
    "A benefit",
  ],
  "A product that does not meet its agreed quality criteria is an off-specification, logged as an issue. It may be corrected, or accepted via an authorised concession.",
);
mc(
  "Quality",
  "What is the output of a quality review?",
  "A record of the review and agreed actions to address any defects",
  [
    "A decision to authorise the next stage",
    "A new work package for the team",
    "An updated business case",
  ],
  "A quality review records its results in the quality register and agrees actions to correct any defects found against the criteria. Those actions are then followed up to closure.",
);
mc(
  "Quality",
  "An academy project wants an independent view that its quality processes are fit for purpose. Who provides this?",
  "Quality assurance, often from corporate or programme management",
  [
    "The project manager, alone",
    "The team managers, collectively",
    "The supplier, without oversight",
  ],
  "Quality assurance is independent of the project manager and is often provided by corporate or programme management, giving an objective check that the quality processes are appropriate and followed.",
);
mc(
  "Quality",
  "Which is true about quality planning?",
  "It defines the quality criteria and methods before products are built",
  [
    "It happens only after products are delivered",
    "It is the same as quality assurance",
    "It is optional on small projects",
  ],
  "Quality planning defines the customer's expectations, the product criteria and the methods to check them before delivery, so the team builds to a shared, testable definition of acceptable.",
);
mc(
  "Quality",
  "A courts project accepts a slightly off-specification product with approval. What is this called?",
  "A concession",
  [
    "A request for change",
    "A risk response",
    "A benefit",
  ],
  "A concession is an authorised decision to accept an off-specification product, usually after assessing the impact. It is a controlled decision by the change authority or board, not a silent lowering of standards.",
);
two(
  "Quality",
  "Which two are part of the quality management approach?",
  [
    "The quality standards and criteria to be applied.",
    "The quality responsibilities and methods.",
    "The responses to identified risks.",
    "The measures for realising benefits.",
  ],
  [1, 2],
  "The quality management approach defines the standards, criteria, responsibilities and methods for quality. Risk responses belong in the risk management approach; benefit measures in the benefits management approach.",
);
mc(
  "Risk",
  "A recycling project identifies a chance that a grant may be awarded. What is this?",
  "An opportunity — a positive risk",
  [
    "A threat that must be avoided",
    "An issue that has already occurred",
    "A dis-benefit",
  ],
  "An uncertain event that would have a positive effect is an opportunity, managed with responses such as exploit, enhance, share or accept. Risks include both threats and opportunities.",
);
mc(
  "Risk",
  "Where would you look to find the project's risk appetite?",
  "The risk management approach",
  [
    "The quality register",
    "The issue register",
    "The end project report",
  ],
  "The risk management approach sets out the risk procedure, scales, roles and the project's risk appetite — the amount of risk it is willing to accept — so risk decisions are consistent.",
);
mc(
  "Risk",
  "A job centre project buys insurance for a delivery risk. Which response is this?",
  "Transfer",
  [
    "Avoid",
    "Exploit",
    "Enhance",
  ],
  "Transfer passes the impact of a threat to a third party, such as through insurance or a contract. The risk still exists, but another party bears the financial consequence.",
);
mc(
  "Risk",
  "A care home project removes a risky feature from scope. Which response is this?",
  "Avoid",
  [
    "Mitigate",
    "Transfer",
    "Share",
  ],
  "Avoid removes the threat entirely, for example by taking the risky element out of scope so the risk can no longer occur. It is a threat response, distinct from reducing or transferring the risk.",
);
mc(
  "Risk",
  "A flood defence project adds extra testing to reduce the likelihood of failure. Which response is this?",
  "Mitigate (reduce)",
  [
    "Avoid",
    "Exploit",
    "Transfer",
  ],
  "Mitigate reduces the probability or impact of a threat — here, extra testing lowers the chance of failure. The risk remains, but at a more acceptable level.",
);
mc(
  "Risk",
  "A tram depot project partners with a firm to share an opportunity. Which response is this?",
  "Share",
  [
    "Avoid",
    "Mitigate",
    "Transfer",
  ],
  "Share allocates ownership of an opportunity to a third party best able to capture it, such as a partner. It is an opportunity response, distinct from the threat responses.",
);
mc(
  "Risk",
  "A national park project acts to increase the chance of a beneficial event. Which response is this?",
  "Enhance",
  [
    "Avoid",
    "Mitigate",
    "Transfer",
  ],
  "Enhance increases the probability or impact of an opportunity, making a positive risk more likely or more valuable. It is an opportunity response, distinct from exploit (making it certain).",
);
mc(
  "Risk",
  "Which is true about risk proximity?",
  "It indicates when a risk might occur, helping prioritise responses",
  [
    "It measures the financial value of a benefit",
    "It is the same as the risk's probability",
    "It records the product's version number",
  ],
  "Proximity indicates how soon a risk might occur, so risks needing near-term action are prioritised. It complements probability and impact in assessing and ordering risks.",
);
mc(
  "Risk",
  "A swimming pool project's identified risk has now occurred. What should happen to it?",
  "It becomes an issue and is managed through the issue register",
  [
    "It stays in the risk register as an uncertain event",
    "It is deleted from all records",
    "It is treated as a benefit",
  ],
  "Once a risk occurs it is no longer uncertain — it becomes an issue (a problem or concern) and is managed through the issue register and change control, not left as a risk.",
);
mc(
  "Issues",
  "A serious problem needs a formal decision from the change authority. Which product documents its assessment and options?",
  "An issue report",
  [
    "A checkpoint report",
    "An exception report",
    "A highlight report",
  ],
  "An issue report defines the issue, assesses its impact on the business case, plans and risks, and sets out options and a recommendation for the change authority or board. Checkpoint, exception and highlight reports serve progress reporting, not issue decisions.",
);
mc(
  "Issues",
  "Where would you look to find the status of all raised issues?",
  "The issue register",
  [
    "The risk register",
    "The quality register",
    "The product breakdown structure",
  ],
  "The issue register records every issue's type, status, assessment and decision, so issues are tracked and controlled rather than lost. It is the single record for issues and change requests.",
);
mc(
  "Issues",
  "Why does the project board delegate change decisions to a change authority?",
  "To speed up decisions on changes within agreed limits, without board meetings for each one",
  [
    "To remove the board's accountability for the project",
    "To let the supplier approve its own changes",
    "To avoid assessing the impact of changes",
  ],
  "A change authority lets the board delegate decisions on changes within set limits, so routine changes are decided quickly and proportionately. The board keeps accountability and handles changes beyond the delegated authority.",
);
mc(
  "Issues",
  "Who can authorise a concession to accept an off-specification product?",
  "The change authority or project board, within their delegated limits",
  [
    "The team manager who built the product",
    "Any team member, to keep delivery moving",
    "The supplier, without project agreement",
  ],
  "Accepting an off-specification product is a controlled decision. A concession is authorised by the change authority or project board within their delegated limits, after assessing the impact — not by the producer or supplier alone.",
);
mc(
  "Issues",
  "What is the main purpose of configuration management?",
  "To track and control the versions of products over time",
  [
    "To realise the project's benefits",
    "To assign work packages",
    "To authorise the project",
  ],
  "Configuration management identifies, tracks and controls the versions and status of products, so the project always knows which version is current and changes are controlled.",
);
mc(
  "Issues",
  "A food bank project wants to know which version of a document is current. Where would you look?",
  "The configuration item record",
  [
    "The risk register",
    "The benefits management approach",
    "The project mandate",
  ],
  "A configuration item record tracks a product's identity, versions and status over time, so the project can identify the current approved version and control changes to it.",
);
mc(
  "Issues",
  "Which is true about the change authority?",
  "It decides changes within its delegated limits and budget",
  [
    "It authorises the whole project",
    "It owns the business case",
    "It can approve any change without limit",
  ],
  "The change authority decides change requests within the limits and change budget delegated by the board. Changes beyond those limits escalate to the board for decision.",
);
mc(
  "Issues",
  "A motorway project's change exceeds the change budget. What happens?",
  "It is escalated to the project board for decision",
  [
    "The change authority approves it anyway",
    "The team manager decides",
    "It is implemented without assessment",
  ],
  "Changes beyond the change authority's delegated limits or budget escalate to the board, preserving financial control of change. The authority cannot approve beyond its remit.",
);
mc(
  "Progress",
  "A courts project's project manager forecasts a cost breach beyond stage tolerance. What should they do?",
  "Raise an exception report to the board with options",
  [
    "Continue and hope the breach resolves itself",
    "Hide the forecast until closure",
    "Change the baseline without approval",
  ],
  "Manage by exception requires the project manager to escalate a forecast breach beyond tolerance via an exception report, giving the board options. The baseline cannot be changed without approval.",
);
mc(
  "Progress",
  "What is the end project report used for?",
  "To assess overall project performance against the PID and recommend closure",
  [
    "To authorise the first delivery stage",
    "To assign work packages to team managers",
    "To record the project mandate",
  ],
  "The end project report reviews how the project performed against the initiation baseline in the PID, confirms what was achieved and any follow-on actions, and supports the board's decision on whether to close the project.",
);
mc(
  "Progress",
  "What is the main purpose of a checkpoint report?",
  "To report work-package progress from the team manager to the project manager",
  [
    "To authorise the whole project",
    "To hand over the finished products",
    "To record the project mandate",
  ],
  "Checkpoint reports report work-package progress from team managers to the project manager at agreed intervals, feeding the highlight report and flagging issues early.",
);
mc(
  "Progress",
  "For which performance targets can tolerances be set?",
  "Time, cost, quality, scope, risk, benefits and sustainability",
  [
    "Only time and cost",
    "Only quality and scope",
    "Only benefits and sustainability",
  ],
  "Tolerances can be set for all seven performance targets — time, cost, quality, scope, risk, benefits and sustainability — so manage by exception applies across the whole picture of project performance, not just the schedule and budget.",
);
mc(
  "Progress",
  "An academy project breaches its tolerance. Who decides the response?",
  "The project board",
  [
    "The team manager",
    "The supplier",
    "Project support",
  ],
  "A breach beyond the project manager's tolerance is escalated to the board, which decides the response — possibly requesting an exception plan. The project manager cannot exceed delegated authority.",
);
mc(
  "Progress",
  "Who sets project-level tolerance?",
  "Corporate or programme management",
  [
    "The team manager",
    "The supplier",
    "Project support",
  ],
  "Project-level tolerance is set by corporate or programme management for the board; the board then sets stage tolerance for the project manager. Tolerances cascade down the management levels.",
);
mc(
  "Progress",
  "Which is true about an exception plan?",
  "If approved, it replaces the current plan as the new baseline",
  [
    "It is produced by the team manager",
    "It authorises the whole project",
    "It is optional and never baselined",
  ],
  "An exception plan is produced when the board requests it after a forecast breach. If approved, it replaces the affected plan as the new baseline, restoring controlled progress.",
);
two(
  "Progress",
  "Which two are progress controls in PRINCE2?",
  [
    "Tolerances",
    "Baselines",
    "The product flow diagram",
    "The risk appetite",
  ],
  [1, 2],
  "Progress controls include tolerances, baselines and the reporting chain. The product flow diagram is a planning output showing dependencies; risk appetite belongs in the risk management approach.",
);
mc(
  "Foundations",
  "Which best describes a project?",
  "A temporary organisation created to deliver one or more business products according to an agreed business case",
  [
    "A permanent team running routine operations",
    "A continuous process with no defined end",
    "A department that never changes",
  ],
  "A project is temporary, created to deliver specific business products to an agreed business case, with a defined start and end. It differs from ongoing business-as-usual operations.",
);
mc(
  "Foundations",
  "What distinguishes a project from business-as-usual?",
  "It is temporary, unique and cross-functional, with a defined end",
  [
    "It is permanent and repetitive",
    "It has no defined end point",
    "It involves only one discipline",
  ],
  "Projects are temporary, unique and cross-functional, with a defined end when the products are delivered. Business-as-usual is ongoing, repetitive and maintains the status quo.",
);
mc(
  "Tailoring",
  "A small food bank project wants to use fewer documents. What must it keep?",
  "All seven principles",
  [
    "Only the principles that seem useful",
    "None of the principles, to save effort",
    "Just the business case, dropping the rest",
  ],
  "Tailoring can reduce documentation, roles and stages to fit a small project, but all seven principles must still apply. A project is not PRINCE2 if it drops any principle.",
);
mc(
  "Tailoring",
  "Which is a valid reason to tailor PRINCE2?",
  "To match the project's scale, complexity and risk",
  [
    "To avoid having a business case",
    "To remove accountability",
    "To skip the principles that slow delivery",
  ],
  "Tailoring adapts the method to the project's scale, complexity, risk and context so it is proportionate. It never removes the principles, accountability or the need for a business case.",
);
mc(
  "Tailoring",
  "A Foundation scenario mentions a 'forecast breach'. Which concept is being tested?",
  "Manage by exception and tolerances",
  [
    "The product breakdown structure",
    "The benefits management approach",
    "The project mandate",
  ],
  "A forecast breach beyond tolerance triggers escalation under manage by exception. Recognising this cue tells you the question is about tolerances, exception reports and the board's decision.",
);
mc(
  "Tailoring",
  "Where are the project's tailoring decisions recorded?",
  "In the project initiation documentation",
  [
    "In the project mandate",
    "Only in the end project report",
    "In the highlight reports",
  ],
  "Tailoring choices are refined and recorded in the PID during initiation, so the board can see how the method will be applied. They are then reviewed at stage boundaries as the project evolves.",
);

// Batch 8: +100 questions using true-statement, timing and comparison stems.
mc(
  "Principles",
  "Which statement about 'continued business justification' is true?",
  "A documented justification must exist and be maintained throughout the project",
  [
    "It is only needed at the start of the project",
    "It can be dropped once the project is authorised",
    "It is the supplier's responsibility to maintain",
  ],
  "Continued business justification requires a documented, maintained reason for the project that is checked at each stage boundary. A project must remain desirable, viable and achievable to continue.",
);
mc(
  "Principles",
  "Which statement about 'manage by stages' is true?",
  "A project is broken into a minimum of two management stages",
  [
    "A project must have at least five stages",
    "Stages are optional on small projects",
    "The board runs each stage day to day",
  ],
  "Manage by stages requires at least an initiation stage and one delivery stage, with a board decision at each boundary. The number of delivery stages is tailored to the project.",
);
mc(
  "Principles",
  "Which statement about 'learn from experience' is true?",
  "Lessons are recorded and acted on, not just collected",
  [
    "Lessons are only gathered at closure",
    "Collecting lessons without acting on them is enough",
    "Lessons are optional on small projects",
  ],
  "Learn from experience means seeking lessons at the start, recording and acting on them during delivery, and passing them on at closure. Collecting without acting wastes the opportunity to improve.",
);
mc(
  "Principles",
  "Which statement about 'defined roles and responsibilities' is true?",
  "The project board represents the business, user and supplier interests",
  [
    "The supplier owns the business case",
    "The team manager is accountable for the project's success",
    "Roles can be left undefined on small projects",
  ],
  "Defined roles and responsibilities gives an explicit structure: the board (executive, senior user, senior supplier) represents the three interests and is accountable, while the project manager runs day-to-day delivery.",
);
mc(
  "Principles",
  "Which statement about 'focus on products' is true?",
  "Products and their quality criteria are agreed before activities are planned",
  [
    "Activities are planned before products are defined",
    "Quality criteria are optional",
    "Only the final product needs defining",
  ],
  "Focus on products means agreeing the outputs and their acceptance criteria first, so planning and delivery are driven by what must be produced to an agreed, testable standard.",
);
mc(
  "Principles",
  "Which statement about 'manage by exception' is true?",
  "Each management level has defined tolerances for delegated authority",
  [
    "The board makes every daily decision",
    "Tolerances are optional once a project is authorised",
    "A manager can breach tolerances without reporting",
  ],
  "Manage by exception sets tolerances at each level so managers act within authority and escalate forecast breaches. It gives efficient control without micromanagement, not a licence to ignore limits.",
);
mc(
  "Principles",
  "Which statement about 'tailor to suit the project' is true?",
  "The method is adapted to the context, but all seven principles still apply",
  [
    "Tailoring lets a project drop a principle",
    "Tailoring only applies to large projects",
    "Tailoring removes the need for a business case",
  ],
  "Tailor to suit the project adapts practices, processes, roles and documentation to the context while keeping all seven principles — so the method is proportionate without losing its foundations.",
);
two(
  "Principles",
  "Which two are true of the seven principles?",
  [
    "They are universal and apply to every PRINCE2 project.",
    "They cannot be tailored away.",
    "They are optional on small projects.",
    "They only apply to large, complex projects.",
  ],
  [1, 2],
  "The seven principles are universal and cannot be tailored away. What is tailored to the project is the practices, processes, roles and documentation — never the principles themselves.",
);
mc(
  "People",
  "Volunteers and contractors on a canal restoration project have different working cultures. What best builds collaboration?",
  "Bridge the cultures with a shared purpose and mutual respect for each group's contribution",
  [
    "Let each group work in its own silo",
    "Force one culture on everyone",
    "Let the loudest group set the rules",
  ],
  "A collaborative culture respects different contributions and unites them around a shared purpose. Silos or forcing one culture waste the range of insight and breed resentment.",
);
mc(
  "People",
  "Technicians on a wind farm maintenance project feel decisions are made without them. What should the project manager do?",
  "Involve them in decisions that affect their work",
  [
    "Keep all decisions with management only",
    "Tell them to focus on tasks, not decisions",
    "Ignore their concerns to save time",
  ],
  "Involving those affected by decisions builds ownership and uses their expertise. Excluding them breeds disengagement and misses insight that could improve the approach.",
);
mc(
  "People",
  "Scientists on a food standards project question the project manager's authority. What is the most constructive response?",
  "Respect their expertise and clarify the roles and decision rights",
  [
    "Assert authority without explanation",
    "Dismiss their expertise as irrelevant",
    "Hand all decisions to the scientists",
  ],
  "Constructive leadership respects specialist expertise while clarifying who decides what. This preserves the relationship and the project's accountability, rather than escalating a power struggle.",
);
mc(
  "People",
  "Bus depot drivers worry a new rostering system will worsen their shifts. What is the most constructive response?",
  "Engage honestly about the real impact and listen to their concerns",
  [
    "Deny any change will happen",
    "Avoid the topic and hope the fear fades",
    "Tell drivers the decision is none of their concern",
  ],
  "Honest, two-way engagement about the real impact addresses fear and builds trust. Denial or avoidance lets rumour fill the gap and entrenches resistance.",
);
mc(
  "People",
  "Which behaviour best builds psychological safety on a leisure centre project?",
  "The leader admitting their own mistakes openly",
  [
    "Blaming individuals whenever a mistake is admitted",
    "Punishing anyone who raises a concern",
    "Letting the loudest voice dominate",
  ],
  "Psychological safety grows when leaders model openness, admitting their own mistakes so others feel safe to raise concerns and learn. Blame and punishment drive problems underground.",
);
mc(
  "People",
  "Archivists on a digitisation project work remotely and feel isolated. What best builds collaboration?",
  "Regular connection and shared goals, with open forums for issues",
  [
    "A single monthly email to everyone",
    "Letting each archivist work alone with no shared goals",
    "Centralising every decision with one person",
  ],
  "Dispersed teams need deliberate collaboration: shared goals, regular connection and open forums replace the informal contact co-located teams get naturally.",
);
mc(
  "People",
  "Landowners oppose a coastal path project. What is the most constructive response?",
  "Understand their interests and negotiate a way that addresses their concerns",
  [
    "Exclude opponents from consultation",
    "Communicate only with supporters",
    "Assume the opposition will fade",
  ],
  "Engagement includes those who disagree. Understanding opponents' interests and negotiating reduces resistance; excluding them entrenches opposition that can derail delivery.",
);
mc(
  "People",
  "Residents distrust a district heating project after a previous scheme failed. What best rebuilds trust?",
  "Be transparent about progress and follow through on commitments",
  [
    "Over-promise benefits to win them round",
    "Hide bad news until it can no longer be concealed",
    "Tell residents the past is irrelevant",
  ],
  "Trust is rebuilt through transparency and reliability — being honest about progress and keeping commitments. Over-promising or concealment destroys trust when reality surfaces.",
);
mc(
  "People",
  "An EV charging project's team is in conflict over technical standards. What should the project manager do first?",
  "Facilitate a goal-focused discussion to surface the underlying interests",
  [
    "Pick a winner publicly to end the debate",
    "Ignore the conflict and push the schedule",
    "Remove both leads from the project",
  ],
  "Constructive conflict resolution surfaces the real interests and works towards a shared, goal-focused agreement. Arbitrary decisions or avoidance leave resentment and the root cause unaddressed.",
);
mc(
  "People",
  "Which is NOT empowerment on a community solar project?",
  "Micromanaging every decision the team makes",
  [
    "Delegating decisions within a clear remit",
    "Trusting the team to act within agreed limits",
    "Giving the team ownership of its work",
  ],
  "Empowerment means delegating decisions within a clear remit and trusting the team. Micromanaging every decision removes ownership and is the opposite of empowerment.",
);
mc(
  "People",
  "What does emotional intelligence help a project leader do?",
  "Recognise and manage emotions — their own and others' — to build trust and handle conflict",
  [
    "Replace the need for a project plan and controls",
    "Make every decision without consulting the team",
    "Avoid all difficult conversations to keep the peace",
  ],
  "Emotional intelligence lets a leader read and manage emotions, build trust and work through conflict constructively. It complements, rather than replaces, the method's plans and controls.",
);
two(
  "People",
  "Which two help a project manager lead a diverse rail signalling team?",
  [
    "Valuing the different perspectives people bring.",
    "Making space for all voices to be heard.",
    "Letting the loudest voice decide everything.",
    "Ignoring differences to keep things simple.",
  ],
  [1, 2],
  "Inclusive leadership values diverse perspectives and makes space for all voices, using the team's range of insight. Letting the loudest dominate or ignoring differences wastes that insight.",
);
mc(
  "Starting and initiating",
  "When is the project brief first produced?",
  "During 'starting up a project'",
  [
    "During 'initiating a project'",
    "During 'controlling a stage'",
    "During 'closing a project'",
  ],
  "The project brief is produced during starting up, capturing the outline scope and business case so the board can decide whether to authorise initiation. The detailed PID comes during initiation.",
);
mc(
  "Starting and initiating",
  "When is the project initiation documentation first produced?",
  "During 'initiating a project'",
  [
    "During 'starting up a project'",
    "During 'managing product delivery'",
    "During 'closing a project'",
  ],
  "The PID is assembled during initiating a project — the detailed business case, plans and management approaches — giving the board a sound basis to decide whether to authorise the project.",
);
mc(
  "Starting and initiating",
  "Which statement about the project mandate is true?",
  "It comes from outside the project and triggers 'starting up a project'",
  [
    "It is produced by the team managers",
    "It authorises project closure",
    "It is the detailed project plan",
  ],
  "The project mandate is the instruction or idea from corporate or programme management that triggers starting up. It is external to the project and prompts the pre-project work.",
);
mc(
  "Starting and initiating",
  "How does the project brief differ from the PID?",
  "The brief is an outline for the initiation decision; the PID is detailed for the project decision",
  [
    "They are the same document",
    "The brief is produced at closure",
    "The PID is produced before the brief",
  ],
  "The project brief gives the board an outline to decide whether to initiate; the PID gives the detailed business case, plans and approaches to decide whether to authorise the project itself.",
);
mc(
  "Starting and initiating",
  "Who appoints the executive?",
  "Corporate or programme management",
  [
    "The project manager",
    "The team managers",
    "The supplier",
  ],
  "Corporate or programme management appoints the executive to own the business case and be accountable for the project. The executive then appoints the project manager to run day-to-day work.",
);
mc(
  "Starting and initiating",
  "Which statement about the initiation stage plan is true?",
  "It plans the work needed to produce the PID",
  [
    "It covers the full delivery of all products",
    "It is produced at closure",
    "It is the board's baseline for the whole project",
  ],
  "The initiation stage plan covers the work to produce the PID during initiation. The full project plan, covering delivery, is produced within the PID itself.",
);
mc(
  "Starting and initiating",
  "When does the board first decide whether to authorise the project?",
  "After reviewing the PID at the end of initiation",
  [
    "Before the project brief is produced",
    "At project closure",
    "During managing product delivery",
  ],
  "At the end of initiation the board reviews the PID and decides whether to authorise the project and commit resources to delivery. This is a key directing decision.",
);
mc(
  "Starting and initiating",
  "Which is NOT a 'starting up a project' activity?",
  "Producing the detailed project plan",
  [
    "Appointing the executive",
    "Appointing the project manager",
    "Producing the project brief",
  ],
  "Starting up appoints the executive and project manager and produces the project brief and initiation stage plan. The detailed project plan is produced during initiation, within the PID.",
);
mc(
  "Delivering and closing",
  "When is a work package first agreed?",
  "During 'controlling a stage', between the project manager and team manager",
  [
    "During 'starting up a project'",
    "During 'closing a project'",
    "During 'directing a project'",
  ],
  "Work packages are agreed during controlling a stage, defining the work, products, constraints and reporting between the project manager and team manager so both share a clear definition of delivery.",
);
mc(
  "Delivering and closing",
  "When is the end stage report produced?",
  "At the end of a management stage, in 'managing a stage boundary'",
  [
    "At the start of the project",
    "During 'managing product delivery'",
    "Only at project closure",
  ],
  "The end stage report is produced in managing a stage boundary, summarising the stage's performance for the board's decision on whether to authorise the next stage.",
);
mc(
  "Delivering and closing",
  "When is the end project report produced?",
  "During 'closing a project'",
  [
    "During 'starting up a project'",
    "During 'controlling a stage'",
    "During 'initiating a project'",
  ],
  "The end project report is produced during closing a project, evaluating the project's performance against its business case and objectives for the board's closure decision.",
);
mc(
  "Delivering and closing",
  "How does a highlight report differ from an end stage report?",
  "A highlight report is a regular summary during a stage; an end stage report is at the boundary for the continuation decision",
  [
    "They are the same report",
    "A highlight report is produced at closure",
    "An end stage report is produced by team managers",
  ],
  "Highlight reports give the board regular summaries during a stage; the end stage report is produced at the boundary to support the decision on whether to authorise the next stage.",
);
mc(
  "Delivering and closing",
  "Which statement about 'managing product delivery' is true?",
  "The team manager plans and executes the work in a work package",
  [
    "The board assigns work packages",
    "The executive checks each product",
    "The project manager builds the products",
  ],
  "In managing product delivery the team manager accepts the work package, plans and executes the work, checks the products against their criteria, and delivers them back to the project manager.",
);
mc(
  "Delivering and closing",
  "What should a team manager do if a work package will breach its tolerance?",
  "Raise an issue to the project manager",
  [
    "Hide the forecast until closure",
    "Change the baseline without approval",
    "Continue and hope it resolves itself",
  ],
  "A forecast breach beyond a work package's tolerance is escalated as an issue to the project manager, who decides within their authority or escalates to the board. The baseline cannot be changed without approval.",
);
mc(
  "Delivering and closing",
  "When is the next stage plan produced?",
  "During 'managing a stage boundary'",
  [
    "During 'starting up a project'",
    "During 'closing a project'",
    "During 'managing product delivery'",
  ],
  "The next stage plan is produced in managing a stage boundary, giving the board the detail to decide whether to authorise the next stage. The project manager then controls the authorised stage.",
);
mc(
  "Delivering and closing",
  "Which is NOT a 'directing a project' activity?",
  "Assigning work packages to team managers",
  [
    "Authorising initiation",
    "Authorising the project",
    "Authorising closure",
  ],
  "Directing a project is the board's process: authorising initiation, the project, each stage and closure, and giving ad-hoc direction. Assigning work packages is the project manager's work in controlling a stage.",
);
mc(
  "Business case",
  "In which document does the outline business case first appear?",
  "The project brief",
  [
    "The end project report",
    "The quality register",
    "The work package",
  ],
  "The outline business case first appears in the project brief, produced during starting up, so the board can decide whether to initiate. It is refined into the detailed business case during initiation.",
);
mc(
  "Business case",
  "The detailed business case is part of which product?",
  "The project initiation documentation",
  [
    "The project brief",
    "The end project report",
    "The checkpoint report",
  ],
  "The detailed business case is part of the PID, produced during initiation, giving the board the full justification to decide whether to authorise the project. The outline version sits in the project brief.",
);
mc(
  "Business case",
  "How does the business case differ from the benefits management approach?",
  "The business case justifies the project; the benefits management approach defines how benefits are measured",
  [
    "They are the same document",
    "The business case is produced at closure",
    "The benefits management approach owns the project",
  ],
  "The business case records the justification — benefits, costs, risks and options. The benefits management approach defines how and when each benefit will be measured and reviewed, including after closure.",
);
mc(
  "Business case",
  "Which statement about ownership of the business case is true?",
  "The executive owns the business case",
  [
    "The senior supplier owns the business case",
    "The project manager owns the business case",
    "The team managers own the business case",
  ],
  "The executive owns the business case and is the single point of accountability for the project. The project manager maintains it day to day, but ownership and the investment decision sit with the executive.",
);
mc(
  "Business case",
  "A wind farm project's expected benefits fall. What should happen to the business case?",
  "It is updated and reassessed for continued justification",
  [
    "It is left unchanged because the project is authorised",
    "It is deleted",
    "It is handed to the supplier to decide",
  ],
  "Continued business justification means the business case is updated when circumstances change and reassessed at each stage boundary. Falling benefits may erode justification, so the balance must be re-checked.",
);
mc(
  "Business case",
  "Which is NOT a reason to update the business case?",
  "To hide a forecast breach from the board",
  [
    "A change in expected benefits",
    "A change in costs or risks",
    "A stage-boundary review of continued justification",
  ],
  "The business case is updated to reflect real changes in benefits, costs and risks and to confirm continued justification. Using it to hide a breach is contrary to transparency and manage by exception.",
);
mc(
  "Business case",
  "When are benefits typically reviewed?",
  "At stage boundaries and after closure",
  [
    "Only at the start of the project",
    "Only by the supplier",
    "Never, once the project is authorised",
  ],
  "Benefits are reviewed at stage boundaries and, because many emerge only after handover, through post-closure reviews planned in the benefits management approach and led by the senior user.",
);
mc(
  "Business case",
  "Which statement about dis-benefits is true?",
  "They are measurable negative consequences weighed in the business case",
  [
    "They are the same as benefits",
    "They are ignored in the justification",
    "They are always uncertain future events",
  ],
  "A dis-benefit is a measurable negative consequence of the project, such as transition disruption. It is weighed against the benefits in the business case, not ignored or confused with a risk.",
);
mc(
  "Organising",
  "How does the executive differ from the senior user?",
  "The executive owns the business case and is accountable; the senior user represents users and benefits",
  [
    "They are the same role",
    "The senior user owns the business case",
    "The executive represents the supplier",
  ],
  "The executive is the single point of accountability and owns the business case. The senior user represents those who will use the outputs, specifies needs and ensures benefits are realised.",
);
mc(
  "Organising",
  "How does the senior supplier differ from the senior user?",
  "The senior supplier represents delivery and technical integrity; the senior user represents needs and benefits",
  [
    "They are the same role",
    "The senior supplier specifies user needs",
    "The senior user supplies the build resources",
  ],
  "The senior supplier represents those designing and delivering the outputs, protecting technical integrity and feasibility. The senior user represents user needs and benefits realisation.",
);
mc(
  "Organising",
  "Which statement about the project board is true?",
  "It is accountable for the project's success",
  [
    "It runs the day-to-day delivery",
    "It is optional on small projects",
    "It reports to the team managers",
  ],
  "The project board — executive, senior user and senior supplier — is accountable for the project's success and makes the directing decisions. The project manager runs day-to-day delivery on its behalf.",
);
mc(
  "Organising",
  "When is the project management team formed?",
  "During 'starting up a project' and 'initiating a project'",
  [
    "Only at project closure",
    "During 'managing product delivery'",
    "After the products are handed over",
  ],
  "The project management team is formed during starting up (executive and project manager) and fleshed out during initiation (board roles, support and assurance), so accountability is clear before delivery.",
);
mc(
  "Organising",
  "Which statement about project support is true?",
  "On small projects it can be provided by the project manager",
  [
    "It must always be a separate team",
    "It owns the business case",
    "It is a project board role",
  ],
  "Project support provides administration and configuration-management services. On small projects the project manager can provide it; on larger ones it is a separate function. It is not a board role.",
);
mc(
  "Organising",
  "Which statement about project assurance is true?",
  "It supports the board and is independent of the project manager",
  [
    "It is carried out by the project manager alone",
    "It replaces the project board",
    "It is only needed at closure",
  ],
  "Project assurance — business, user and supplier — supports the board roles and is independent of the project manager, giving an objective check that the project is being conducted properly throughout.",
);
mc(
  "Organising",
  "Who can act as the change authority?",
  "A person or group delegated by the board, such as the project manager within limits",
  [
    "Only the executive, always",
    "Any team member, without delegation",
    "The supplier, without oversight",
  ],
  "The board delegates change-decision authority to a change authority — a person or group, sometimes the project manager — within set limits and a change budget. Changes beyond those limits escalate to the board.",
);
two(
  "Organising",
  "Which two are true of the senior supplier?",
  [
    "They represent those designing and delivering the outputs.",
    "They ensure the technical integrity and feasibility of the approach.",
    "They own the business case.",
    "They specify the needs of the users.",
  ],
  [1, 2],
  "The senior supplier represents the delivery interest and ensures technical integrity and feasibility. Owning the business case is the executive's role; specifying user needs is the senior user's role.",
);
mc(
  "Plans",
  "How does a stage plan differ from a team plan?",
  "A stage plan is the project manager's control for a stage; a team plan is the team manager's for a work package",
  [
    "They are the same plan",
    "A team plan covers the whole project",
    "A stage plan is produced by the supplier",
  ],
  "The stage plan is the project manager's detailed control document for a management stage; the team plan is the team manager's plan for the work in a work package beneath it.",
);
mc(
  "Plans",
  "When is the project plan first produced?",
  "During 'initiating a project'",
  [
    "During 'starting up a project'",
    "During 'closing a project'",
    "During 'managing product delivery'",
  ],
  "The project plan is produced during initiation, within the PID, as the board's baseline for overall progress, cost and time across the whole project.",
);
mc(
  "Plans",
  "When is a stage plan produced for the next stage?",
  "During 'managing a stage boundary'",
  [
    "During 'starting up a project'",
    "During 'closing a project'",
    "During 'managing product delivery'",
  ],
  "The next stage plan is produced in managing a stage boundary so the board can decide whether to authorise the next stage. The first delivery stage plan is produced during initiation.",
);
mc(
  "Plans",
  "Which statement about the product breakdown structure is true?",
  "It shows the hierarchy of products to be delivered",
  [
    "It shows the sequence of activities",
    "It records the project's risks",
    "It is the board's baseline for cost",
  ],
  "The product breakdown structure decomposes the overall deliverable into a hierarchy of products, so the team knows what must be produced. The product flow diagram then shows their sequence.",
);
mc(
  "Plans",
  "Which statement about the product flow diagram is true?",
  "It shows the sequence and dependencies of products",
  [
    "It shows the hierarchy of products",
    "It records the project's issues",
    "It is the business case",
  ],
  "The product flow diagram shows the order and dependencies between products, so the team knows the sequence in which they must be created. It feeds the activity sequencing in the plan.",
);
mc(
  "Plans",
  "How does the project product description differ from a product description?",
  "The project product description defines the overall deliverable and acceptance; a product description defines an individual product",
  [
    "They are the same document",
    "A product description covers the whole project",
    "The project product description is produced at closure",
  ],
  "The project product description defines the overall deliverable, its acceptance criteria and the customer's quality expectations. Individual product descriptions define each product's purpose, criteria and checking method.",
);
mc(
  "Plans",
  "Which is NOT a planning technique?",
  "Risk exploitation",
  [
    "Product-based planning",
    "Bottom-up estimating",
    "Identifying dependencies",
  ],
  "Planning techniques include product-based planning, estimating and identifying dependencies. Risk exploitation is an opportunity response in the risk practice, not a planning technique.",
);
mc(
  "Plans",
  "Which statement about tolerances in plans is true?",
  "They define the permissible deviation before escalation is required",
  [
    "They allow unlimited deviation",
    "They are optional once a plan is baselined",
    "They are set by the supplier",
  ],
  "Tolerances define the permissible deviation from a plan before escalation is required, giving managers delegated authority under manage by exception. They are set at each management level.",
);
mc(
  "Quality",
  "When are quality criteria first defined?",
  "During quality planning, before products are built",
  [
    "After products are delivered",
    "Only at closure",
    "During the benefits review",
  ],
  "Quality planning defines the customer's expectations and the product criteria before delivery, so the team builds to a shared, testable definition of acceptable rather than checking after the fact.",
);
mc(
  "Quality",
  "Which statement about the quality register is true?",
  "It records planned and completed quality activities and their results",
  [
    "It records the project's risks",
    "It is the business case",
    "It assigns work packages",
  ],
  "The quality register summarises planned and completed quality activities and their results, so quality work is tracked and evidenced. Risk responses belong in the risk register, not here.",
);
mc(
  "Quality",
  "How does quality control differ from quality assurance?",
  "Quality control checks products; quality assurance independently checks the processes",
  [
    "They are the same activity",
    "Quality assurance checks each product",
    "Quality control is independent of the project",
  ],
  "Quality control checks individual products against their criteria, carried out by those creating them. Quality assurance is independent and checks that the right processes are appropriate and followed.",
);
mc(
  "Quality",
  "Which statement about the quality management approach is true?",
  "It defines the quality standards, methods and responsibilities",
  [
    "It records the project's risks",
    "It is the project plan",
    "It is only produced at closure",
  ],
  "The quality management approach defines the quality standards, criteria, methods, responsibilities and records for the project, so quality is planned and consistent rather than left to chance.",
);
mc(
  "Quality",
  "When is a quality review typically held?",
  "When a product is ready to be checked against its criteria",
  [
    "Before any products are defined",
    "Only at project closure",
    "During the benefits review",
  ],
  "A quality review is held when a product is ready to be assessed against its quality criteria, bringing the right people together to agree actions where it falls short. It is a quality control technique.",
);
mc(
  "Quality",
  "A quality review is being arranged. Which of these is NOT a review role?",
  "The risk owner",
  [
    "The chair",
    "The presenter",
    "The reviewers",
  ],
  "A quality review has a chair, presenter, reviewers and administrator. The risk owner manages a risk — it is not a quality review role.",
);
mc(
  "Quality",
  "What must happen before a concession is granted?",
  "The impact of accepting the off-specification product is assessed",
  [
    "The product's quality criteria are quietly removed",
    "The stage budget is automatically increased",
    "Quality control is skipped to save time",
  ],
  "A concession is a controlled decision: the impact of accepting the off-specification product is assessed before the change authority or board authorises it. Standards are not silently lowered.",
);
mc(
  "Quality",
  "Who is responsible for defining the customer's quality expectations?",
  "The senior user",
  [
    "The senior supplier",
    "The project manager, alone",
    "The team managers",
  ],
  "The senior user represents those who will use the outputs and defines the customer's quality expectations, captured in the project product description and quality management approach.",
);
two(
  "Quality",
  "Which two are quality activities in PRINCE2?",
  [
    "Quality planning",
    "Quality control",
    "Risk exploitation",
    "Benefits realisation",
  ],
  [1, 2],
  "The quality practice comprises quality planning, quality control and quality assurance. Risk exploitation is a risk response; benefits realisation belongs to the business case practice.",
);
mc(
  "Risk",
  "When are risks first identified?",
  "During 'starting up a project' and 'initiating a project', then continuously",
  [
    "Only at project closure",
    "Only after a risk occurs",
    "Only by the supplier",
  ],
  "Risks are first identified during starting up and initiation, then continuously throughout delivery and at stage boundaries. Risk management is an ongoing activity, not a one-off.",
);
mc(
  "Risk",
  "Which statement about the risk register is true?",
  "It records each risk's assessment, owner and response",
  [
    "It records the project's quality criteria",
    "It is the business case",
    "It assigns work packages",
  ],
  "The risk register records each risk's description, probability, impact, owner, actionee and chosen response with its status, so risks are actively tracked and managed rather than forgotten.",
);
mc(
  "Risk",
  "How does a risk owner differ from a risk actionee?",
  "The owner is accountable for managing the risk; the actionee carries out the response actions",
  [
    "They are the same role",
    "The actionee is accountable for the risk",
    "The owner carries out every action personally",
  ],
  "The risk owner is accountable for ensuring the risk is managed and the response is effective; the risk actionee implements the specific actions. One owner can have several actionees.",
);
mc(
  "Risk",
  "Which statement about risk appetite is true?",
  "It is the amount of risk the project is willing to accept",
  [
    "It is the probability of a risk occurring",
    "It is the project's budget",
    "It is a type of risk response",
  ],
  "Risk appetite is the amount of risk the project (or organisation) is willing to accept in pursuit of its objectives, set out in the risk management approach to guide risk decisions.",
);
mc(
  "Risk",
  "Which is NOT a risk response?",
  "Escalating to the benefits review",
  [
    "Avoid",
    "Mitigate",
    "Share",
  ],
  "Risk responses include avoid, mitigate, transfer and accept for threats, and exploit, enhance, share and accept for opportunities. 'Escalating to the benefits review' is not a risk response.",
);
mc(
  "Risk",
  "When is a risk reassessed?",
  "Continuously and at stage boundaries",
  [
    "Only when it occurs",
    "Only at the start of the project",
    "Never, once recorded",
  ],
  "Risks are reassessed continuously and at stage boundaries as circumstances change, so probability, impact, proximity and responses stay current. A risk recorded once is not managed.",
);
mc(
  "Risk",
  "Which statement about a fallback plan is true?",
  "It is used if the primary risk response fails",
  [
    "It is the first response always tried",
    "It is the business case",
    "It authorises the project",
  ],
  "A fallback plan is a contingency used if the primary risk response does not work or the risk occurs despite it, so the project has a prepared alternative rather than improvising.",
);
mc(
  "Risk",
  "Which statement about risk probability is true?",
  "It is the likelihood that the risk will occur",
  [
    "It is the financial value of a benefit",
    "It is when the risk will occur",
    "It is the product's version number",
  ],
  "Probability is the likelihood a risk will occur; impact is its effect; proximity is when it might occur. Together they help assess and prioritise risks.",
);
mc(
  "Risk",
  "How does a threat differ from an opportunity?",
  "A threat has a negative effect; an opportunity has a positive effect",
  [
    "They are the same",
    "A threat is certain; an opportunity is uncertain",
    "An opportunity is always avoided",
  ],
  "Both are uncertain events, but a threat would have a negative effect and an opportunity a positive one. Threats use responses like avoid and mitigate; opportunities use exploit and enhance.",
);
mc(
  "Issues",
  "When is the issue register first set up?",
  "During 'initiating a project'",
  [
    "During 'closing a project'",
    "During 'managing product delivery'",
    "Only after an issue occurs",
  ],
  "The issue register is set up during initiation as part of the issue and change control approach, so issues and change requests can be logged and controlled from the start of delivery.",
);
mc(
  "Issues",
  "Which statement about the issue and change control approach is true?",
  "It defines how issues are logged, assessed and decided",
  [
    "It records the project's risks",
    "It is the project plan",
    "It is only produced at closure",
  ],
  "The issue and change control approach sets out how issues and changes are logged, assessed and decided, the roles and authorities involved, and the records kept, so change is controlled.",
);
mc(
  "Issues",
  "How does an issue differ from a risk?",
  "An issue is certain or has occurred; a risk is an uncertain future event",
  [
    "They are the same",
    "A risk has already occurred; an issue is uncertain",
    "An issue is always positive",
  ],
  "A risk is an uncertain event that may occur; once it occurs it becomes an issue. Issues also include change requests, off-specifications and concerns that are already certain, not uncertain.",
);
mc(
  "Issues",
  "Which statement about a request for change is true?",
  "It proposes a change to a baselined product",
  [
    "It is a product that fails its criteria",
    "It is an uncertain future event",
    "It is a general concern only",
  ],
  "A request for change proposes an alteration to a baselined product, logged and assessed through change control before any decision. It is distinct from an off-specification or a general concern.",
);
mc(
  "Issues",
  "When is a change request assessed?",
  "Before it is decided, to understand its impact",
  [
    "After it is implemented",
    "Only at project closure",
    "Never, if the change authority likes it",
  ],
  "A change request is assessed before decision to understand its impact on cost, time, quality, scope, risk and benefits, so the change authority or board can make an informed decision.",
);
mc(
  "Issues",
  "Which statement about configuration management is true?",
  "It tracks product versions and status over time",
  [
    "It realises the project's benefits",
    "It assigns work packages",
    "It authorises the project",
  ],
  "Configuration management identifies, tracks and controls the versions and status of products, so the project always knows which version is current and changes are controlled.",
);
mc(
  "Issues",
  "Which is NOT an issue type?",
  "A benefit",
  [
    "A request for change",
    "An off-specification",
    "A problem or concern",
  ],
  "Issues come in three types: request for change, off-specification, and problem or concern. A benefit is a measurable improvement in the business case, not an issue type.",
);
mc(
  "Issues",
  "Who decides a change within the change authority's limits?",
  "The change authority",
  [
    "The project board, always",
    "The team manager",
    "The supplier",
  ],
  "The change authority decides changes within its delegated limits and budget. Changes beyond those limits escalate to the board, preserving control of change.",
);
mc(
  "Progress",
  "When are highlight reports produced?",
  "At agreed intervals during a management stage",
  [
    "Only at project closure",
    "Only at the start of the project",
    "Only by team managers",
  ],
  "Highlight reports are produced by the project manager for the board at agreed intervals during a stage, summarising progress, risks and issues against the stage plan.",
);
mc(
  "Progress",
  "When are checkpoint reports produced?",
  "At agreed intervals during a work package",
  [
    "Only at project closure",
    "Only at the start of the project",
    "Only by the project board",
  ],
  "Checkpoint reports are produced by team managers for the project manager at agreed intervals during a work package, reporting progress and flagging issues, feeding the highlight report.",
);
mc(
  "Progress",
  "How does an exception report differ from a highlight report?",
  "An exception report is for a forecast breach; a highlight report is a regular summary",
  [
    "They are the same report",
    "An exception report is a regular summary",
    "A highlight report is only for breaches",
  ],
  "An exception report is raised when a forecast breach beyond tolerance needs a board decision; a highlight report is the regular summary of stage progress. They serve different purposes.",
);
mc(
  "Progress",
  "Which statement about tolerances is true?",
  "They set the limits of delegated authority at each management level",
  [
    "They allow unlimited deviation",
    "They are optional once a project is authorised",
    "They are set only by the supplier",
  ],
  "Tolerances set the limits of delegated authority at each level under manage by exception. A forecast breach beyond tolerance is escalated to the next level for decision.",
);
mc(
  "Progress",
  "When is an exception plan produced?",
  "When the board requests it after a forecast breach",
  [
    "At the start of every stage",
    "Only at project closure",
    "Whenever the team manager wishes",
  ],
  "An exception plan is produced when the board requests it after a forecast breach beyond tolerance. If approved, it replaces the affected plan as the new baseline.",
);
mc(
  "Progress",
  "Which statement about baselines is true?",
  "They are the approved reference for measuring deviation",
  [
    "They can be changed freely by anyone",
    "They are optional on small projects",
    "They are produced at closure only",
  ],
  "A baseline is the approved version of a plan against which progress and deviation are measured. Changes to it go through change control, so it remains a stable reference.",
);
mc(
  "Progress",
  "Which is NOT a progress reporting product?",
  "The product flow diagram",
  [
    "The highlight report",
    "The checkpoint report",
    "The exception report",
  ],
  "Progress reporting products include highlight, checkpoint and exception reports. The product flow diagram is a planning output showing product dependencies, not a progress report.",
);
mc(
  "Progress",
  "What should the project manager do on a forecast breach within their tolerance?",
  "Take corrective action within their delegated authority",
  [
    "Escalate to the board immediately",
    "Change the baseline without approval",
    "Hide the forecast until closure",
  ],
  "A forecast breach within the project manager's tolerance is handled by corrective action within their authority. Only a breach beyond tolerance is escalated to the board via an exception report.",
);
mc(
  "Foundations",
  "Which statement about PRINCE2 is true?",
  "It is a structured, scalable project management method",
  [
    "It is a software tool",
    "It only applies to IT projects",
    "It cannot be tailored",
  ],
  "PRINCE2 is a structured, scalable method for managing projects, applicable to any type or size of project. It is tailored to the context while keeping its universal principles.",
);
mc(
  "Foundations",
  "Which are the integrated elements of PRINCE2 7th edition?",
  "Principles, people, practices, processes and the project context",
  [
    "Only the processes",
    "Only the principles and the budget",
    "Only the roles and the schedule",
  ],
  "PRINCE2 7th edition integrates seven principles, the people element, seven practices, seven processes and the project context, all tailored to suit the project. They work together, not in isolation.",
);
mc(
  "Tailoring",
  "Which statement about tailoring is true?",
  "It adapts the method to the project context while keeping the principles",
  [
    "It lets a project drop a principle",
    "It removes accountability",
    "It only applies to large projects",
  ],
  "Tailoring adapts practices, processes, roles and documentation to the project's scale, complexity and risk while keeping all seven principles, so the method is proportionate without losing its foundations.",
);
mc(
  "Tailoring",
  "Which is NOT tailored in PRINCE2?",
  "The seven principles",
  [
    "The number of management stages",
    "The documentation",
    "The roles",
  ],
  "The number of stages, documentation, roles and processes can be tailored. The seven principles are universal and cannot be tailored away — a project is not PRINCE2 if it omits any.",
);
mc(
  "Tailoring",
  "Which delivery approach best suits a project with stable, well-understood requirements?",
  "Linear-sequential",
  [
    "Iterative-incremental",
    "Business as usual",
    "No delivery approach is needed",
  ],
  "When requirements are stable and understood up front, a linear-sequential approach that defines then builds the products fits well. Iterative-incremental suits requirements expected to evolve as work progresses.",
);
mc(
  "Tailoring",
  "A Foundation scenario describes a product failing its criteria. Which concept is being tested?",
  "Off-specification and quality control",
  [
    "The project mandate",
    "The benefits management approach",
    "The product flow diagram",
  ],
  "A product failing its agreed criteria is an off-specification, an issue managed through quality control and change control. Recognising this cue tells you the question is about quality and issues, not planning.",
);

// Batch 9: +100 questions using breach, risk-of and example stems.
mc(
  "Principles",
  "A heritage railway project skips defining product criteria to save time. Which principle is at risk?",
  "Focus on products",
  [
    "Manage by stages",
    "Learn from experience",
    "Manage by exception",
  ],
  "Focus on products requires agreeing the products and their quality criteria before planning activities. Skipping criteria leaves no shared, testable definition of what acceptable looks like.",
);
mc(
  "Principles",
  "A lifeboat station project continues despite the business case no longer justifying it. Which principle is breached?",
  "Continued business justification",
  [
    "Focus on products",
    "Tailor to suit the project",
    "Defined roles and responsibilities",
  ],
  "Continued business justification requires the project to remain desirable, viable and achievable. Continuing after the justification is lost breaches the principle — the project should be stopped or re-justified.",
);
mc(
  "Principles",
  "A mountain rescue project's manager makes every decision with no tolerances set. Which principle is missing?",
  "Manage by exception",
  [
    "Focus on products",
    "Learn from experience",
    "Continued business justification",
  ],
  "Manage by exception sets tolerances at each level so managers act within delegated authority and escalate forecast breaches. Without tolerances there is no clear delegation or escalation trigger.",
);
mc(
  "Principles",
  "An air ambulance project has no clear accountability for its success. Which principle is breached?",
  "Defined roles and responsibilities",
  [
    "Manage by stages",
    "Focus on products",
    "Tailor to suit the project",
  ],
  "Defined roles and responsibilities requires an explicit structure with clear accountability — the board for success, the project manager for day-to-day delivery. Without it, decisions and ownership are unclear.",
);
mc(
  "Principles",
  "A blood service project ignores lessons from a previous rollout. Which principle is neglected?",
  "Learn from experience",
  [
    "Manage by exception",
    "Focus on products",
    "Manage by stages",
  ],
  "Learn from experience means actively seeking and applying lessons from previous work. Ignoring them repeats avoidable mistakes and wastes the opportunity to improve delivery.",
);
mc(
  "Principles",
  "A vaccine project runs as one long stage with no board checkpoints. Which principle is breached?",
  "Manage by stages",
  [
    "Focus on products",
    "Learn from experience",
    "Defined roles and responsibilities",
  ],
  "Manage by stages requires the project to be broken into controlled stages with a board decision at each boundary. One long stage removes the go/no-go control and continued-justification checks.",
);
mc(
  "Principles",
  "A census project copies a mega-project's documentation wholesale for a tiny team. Which principle is neglected?",
  "Tailor to suit the project",
  [
    "Manage by exception",
    "Continued business justification",
    "Focus on products",
  ],
  "Tailor to suit the project adapts the method to the context so it is proportionate. Copying mega-project overhead onto a tiny team burdens it unnecessarily — the opposite of tailoring.",
);
two(
  "Principles",
  "Which two actions uphold 'continued business justification'?",
  [
    "Reviewing the business case at each stage boundary.",
    "Stopping the project if it is no longer justified.",
    "Continuing regardless once the project is authorised.",
    "Hiding rising costs from the board.",
  ],
  [1, 2],
  "Continued business justification means reviewing the justification at each boundary and stopping (or re-justifying) if it is lost. Continuing regardless or hiding costs breaches the principle and transparency.",
);
mc(
  "People",
  "Residents near a tram extension fear construction noise. What is the most constructive response?",
  "Engage honestly about the impact and explain the mitigation plan",
  [
    "Dismiss the worry as overreaction",
    "Promise there will be no noise without checking",
    "Tell residents the details are none of their concern",
  ],
  "Honest, two-way engagement about the real impact and the mitigation plan addresses fear and builds trust. Dismissal or unfounded promises damage the relationship.",
);
mc(
  "People",
  "Volunteers and paid staff on a heritage railway project are in tension. What best builds collaboration?",
  "Unite them around a shared purpose with mutual respect for each contribution",
  [
    "Let each group work in its own silo",
    "Force one group's culture on the other",
    "Let the loudest group set the rules",
  ],
  "A collaborative culture respects different contributions and unites them around a shared purpose. Silos or forcing one culture waste insight and breed resentment.",
);
mc(
  "People",
  "Lighthouse keepers fear automation will make them redundant. What is the most constructive response?",
  "Be honest about the impact and discuss retraining or redeployment",
  [
    "Deny any change will happen",
    "Avoid the topic and hope the fear fades",
    "Tell keepers the decision is none of their concern",
  ],
  "Honest engagement about the real impact, with a constructive path such as retraining, addresses fear and preserves trust. Denial or avoidance lets rumour entrench resistance.",
);
mc(
  "People",
  "A lifeboat crew doubts new equipment. What should the project manager do?",
  "Involve the crew in trials and listen to their practical concerns",
  [
    "Impose the equipment without explanation",
    "Dismiss their expertise as irrelevant",
    "Ignore the concerns to save time",
  ],
  "Involving those who will use the equipment turns doubt into ownership and uses their practical expertise. Imposition or dismissal misses insight and breeds resistance.",
);
mc(
  "People",
  "Which behaviour best builds trust on a mountain rescue project?",
  "Following through on commitments",
  [
    "Over-promising to keep everyone happy",
    "Hiding bad news until it can no longer be concealed",
    "Making promises without checking feasibility",
  ],
  "Trust rests on transparency, reliability and genuine listening. Following through on commitments builds reliability; over-promising and concealment destroy trust when reality surfaces.",
);
mc(
  "People",
  "Clinicians and managers on an air ambulance project clash over priorities. What should the project manager do first?",
  "Align both groups to the shared patient outcome the project serves",
  [
    "Back the more senior group to settle it",
    "Ignore the disagreement and proceed",
    "Let each group run its own separate project",
  ],
  "Surfacing the shared objective and aligning both groups to it resolves the conflict constructively, rather than imposing a winner or fragmenting the project.",
);
mc(
  "People",
  "Donors to a blood service are anxious about a change in collection. What is the most constructive response?",
  "Communicate transparently about what will change and why",
  [
    "Deny any change will happen",
    "Avoid the topic and hope the anxiety fades",
    "Tell donors the details are confidential",
  ],
  "Transparent, honest communication about the real change and its rationale addresses anxiety and preserves the relationship. Denial or avoidance lets rumour fill the gap.",
);
mc(
  "People",
  "A team member admits a mistake early, before it affects delivery. What response builds psychological safety?",
  "Thank them for raising it and focus on fixing the issue, not on blame",
  [
    "Criticise them publicly so others learn the lesson",
    "Record it in their performance file before discussing it",
    "Keep the mistake from the board to protect the team",
  ],
  "Psychological safety means people can speak up and admit mistakes without fear of blame. Thanking early honesty and fixing the problem encourages the openness that lets issues surface while they are still small.",
);
mc(
  "People",
  "A vaccine rollout team is burned out mid-project. What helps most?",
  "Recognise contribution and protect a sustainable pace",
  [
    "Apply relentless deadline pressure",
    "Keep the purpose vague so people focus on tasks",
    "Wait until closure to give any recognition",
  ],
  "Lasting motivation comes from purpose, timely recognition and a sustainable pace. Relentless pressure burns people out, and delayed recognition erodes engagement.",
);
mc(
  "People",
  "A census office project has remote teams with little informal contact. What best builds collaboration?",
  "Shared goals and regular open forums for communication and decisions",
  [
    "A single monthly email to everyone",
    "Letting each team work alone with no shared goals",
    "Centralising every decision with one person",
  ],
  "Dispersed teams need deliberate collaboration: shared goals, agreed ways of working and regular open forums replace the informal contact co-located teams get naturally.",
);
mc(
  "People",
  "Why agree the team's ways of working early rather than letting them emerge informally?",
  "Shared expectations for decisions and communication reduce friction as pressure rises",
  [
    "To prevent anyone from challenging the plan later",
    "So the loudest member can set the rules for everyone",
    "Because ways of working cannot be changed once agreed",
  ],
  "Agreeing ways of working early gives the team a shared basis for decisions, information flow and raising blockers. That shared understanding holds up under pressure; it is a living agreement, not a ban on challenge.",
);
two(
  "People",
  "Which two help manage stakeholder resistance on a driving test centre project?",
  [
    "Understanding the stakeholders' underlying concerns.",
    "Involving them in shaping the approach.",
    "Excluding opponents from consultation.",
    "Imposing the change silently to avoid debate.",
  ],
  [1, 2],
  "Resistance is best managed by understanding concerns and involving stakeholders in shaping the approach, turning opposition into ownership. Exclusion and silent imposition entrench resistance.",
);
mc(
  "Starting and initiating",
  "A harbour project's mandate is vague. What should 'starting up a project' do?",
  "Clarify enough to produce a project brief for the board's initiation decision",
  [
    "Authorise the project immediately",
    "Start delivering products",
    "Close the project",
  ],
  "Starting up clarifies the mandate enough to produce the project brief, giving the board a sound outline basis to decide whether to authorise initiation. It does not authorise delivery.",
);
mc(
  "Starting and initiating",
  "Which action would breach 'starting up a project'?",
  "Authorising the project before the PID exists",
  [
    "Appointing the executive",
    "Appointing the project manager",
    "Producing the project brief",
  ],
  "Starting up produces the brief and appointments; the project is only authorised after initiation produces the PID. Authorising delivery before the PID exists skips the detailed justification and planning.",
);
mc(
  "Starting and initiating",
  "What should the project manager do first when appointed?",
  "Work with the executive to prepare the project brief",
  [
    "Start delivering products",
    "Authorise the project",
    "Close the project",
  ],
  "On appointment the project manager works with the executive to prepare the project brief and initiation stage plan, so the board can decide whether to authorise initiation.",
);
mc(
  "Starting and initiating",
  "Which is an example of a 'starting up a project' output?",
  "The appointment of the project manager",
  [
    "The end project report",
    "The detailed project plan",
    "The quality register",
  ],
  "Starting up appoints the executive and project manager and produces the project brief and initiation stage plan. The detailed project plan and quality register come during initiation.",
);
mc(
  "Starting and initiating",
  "What is the risk if the project brief is skipped?",
  "The board decides on initiation without a sound outline basis",
  [
    "The products are delivered faster",
    "The business case is automatically justified",
    "The project closes sooner",
  ],
  "The project brief gives the board the outline scope, purpose, costs and timescales to decide whether to initiate. Skipping it leaves the initiation decision without a sound basis.",
);
mc(
  "Starting and initiating",
  "Which decision does the board make at the end of 'starting up a project'?",
  "Whether to authorise initiation",
  [
    "Whether to authorise closure",
    "Whether to hand over the products",
    "Whether to assign work packages",
  ],
  "At the end of starting up the board reviews the project brief and decides whether to authorise initiation. Authorising the project itself comes later, after the PID is produced.",
);
mc(
  "Starting and initiating",
  "Why should 'starting up a project' be kept short and lightweight?",
  "It is a viability check, so effort stays proportionate until initiation is authorised",
  [
    "Because it must produce the detailed project plan",
    "Because every product must be fully defined in it",
    "Because corporate management forbids any planning",
  ],
  "Starting up is a pre-project filter to avoid wasting effort on unviable proposals. It produces the brief and appointments, not detailed plans — that work belongs in initiation.",
);
mc(
  "Starting and initiating",
  "What should happen if the executive cannot be appointed?",
  "Escalate to corporate or programme management",
  [
    "Proceed without an executive",
    "Let the supplier own the business case",
    "Close the project automatically",
  ],
  "The executive is essential to own the business case and be accountable. If one cannot be appointed, the issue escalates to corporate or programme management — starting up cannot proceed properly without that accountability.",
);
mc(
  "Delivering and closing",
  "What should a team manager do before starting work on a work package?",
  "Confirm the work package with the project manager",
  [
    "Authorise the next stage",
    "Close the project",
    "Change the project baseline",
  ],
  "In managing product delivery the team manager agrees and accepts the work package with the project manager, so both share a clear definition of the work, products, constraints and reporting before execution.",
);
mc(
  "Delivering and closing",
  "Which action would breach 'controlling a stage'?",
  "Changing the baseline without approval",
  [
    "Assigning work packages",
    "Monitoring progress against the stage plan",
    "Raising an exception report on a forecast breach",
  ],
  "Controlling a stage monitors progress and manages issues within authority. Changing the baseline without approval breaches change control — baselines are altered only through authorised change.",
);
mc(
  "Delivering and closing",
  "What should the project manager do first on receiving a checkpoint report showing a problem?",
  "Assess it and act within authority, or escalate if beyond tolerance",
  [
    "Ignore it until closure",
    "Change the baseline without approval",
    "Hide it from the board",
  ],
  "The project manager assesses the problem and takes corrective action within delegated authority, escalating to the board only if a forecast breach exceeds tolerance. This is manage by exception in action.",
);
mc(
  "Delivering and closing",
  "Which is an example of a 'managing a stage boundary' output?",
  "The next stage plan",
  [
    "The project mandate",
    "A checkpoint report",
    "The work package",
  ],
  "Managing a stage boundary produces the end stage report, next stage plan and updated business case and PID. Checkpoint reports come from team managers during controlling a stage.",
);
mc(
  "Delivering and closing",
  "What is the risk if stage boundaries are skipped?",
  "Loss of board control and continued-justification checks",
  [
    "Only a small increase in reporting effort",
    "A shorter project plan with no loss of control",
    "Less need for stage tolerances",
  ],
  "Stage boundaries give the board go/no-go control and a check that the project remains justified. Skipping them removes that control and risks continuing an unjustified project.",
);
mc(
  "Delivering and closing",
  "Which would be inappropriate at closure?",
  "Authorising the next management stage",
  [
    "Confirming acceptance of the products",
    "Handing over the products",
    "Capturing lessons for future projects",
  ],
  "Closure confirms acceptance, hands over, evaluates performance and captures lessons. Authorising the next stage is a directing decision at a stage boundary, not a closure activity.",
);
mc(
  "Delivering and closing",
  "What should the project manager do before recommending closure?",
  "Confirm the products are accepted and evaluate performance",
  [
    "Authorise the next stage",
    "Issue the project mandate",
    "Assign new work packages",
  ],
  "Before recommending closure the project manager confirms acceptance and handover and evaluates performance against the business case in the end project report, so the board can decide whether to close.",
);
mc(
  "Delivering and closing",
  "Which decision does the board make at a stage boundary?",
  "Whether to authorise the next stage",
  [
    "Whether to issue the project mandate",
    "Whether to assign work packages",
    "Whether to build the products",
  ],
  "At a stage boundary the board reviews the end stage report and next stage plan and decides whether to authorise continuation. The project manager then controls the authorised stage.",
);
mc(
  "Business case",
  "A MOT centre project's costs double. What is the risk if the business case is not reviewed?",
  "Continuing an unjustified project",
  [
    "The project closes automatically once costs rise",
    "Benefits grow to offset the higher costs",
    "The supplier absorbs the extra cost",
  ],
  "Continued business justification requires reassessing the balance of costs, benefits and risks when they change. Doubling costs may erode justification, so failing to review risks continuing an unjustified project.",
);
mc(
  "Business case",
  "Which is an example of a benefit on a driving test project?",
  "A measurable reduction in test waiting times",
  [
    "The new booking system itself",
    "The project's initiation plan",
    "The supplier's contract",
  ],
  "A benefit is a measurable improvement flowing from an outcome — here, reduced waiting times. The booking system is the output; the shorter queues are the outcome; the time saved is the benefit.",
);
mc(
  "Business case",
  "Which is an example of an outcome on a MOT centre project?",
  "A faster testing process resulting from new equipment",
  [
    "The new equipment itself",
    "The project's budget",
    "The supplier's invoice",
  ],
  "The output is the deliverable (the equipment); the outcome is the change resulting from using it (a faster testing process). Benefits are the measurable improvements flowing from the outcome.",
);
mc(
  "Business case",
  "Which action would breach continued business justification?",
  "Continuing after the justification is lost",
  [
    "Reviewing the business case at each stage boundary",
    "Updating the business case when costs change",
    "Stopping a project that is no longer worthwhile",
  ],
  "Continued business justification requires the project to remain worthwhile. Continuing after the justification is lost breaches the principle; reviewing, updating and stopping when unjustified uphold it.",
);
mc(
  "Business case",
  "What should the executive do first if benefits look unrealistic?",
  "Reassess the 'achievable' test and the business case",
  [
    "Continue regardless",
    "Hide the concern from the board",
    "Hand the decision to the supplier",
  ],
  "The achievable test asks whether the expected benefits are realistic. If they look unrealistic, the executive reassesses the business case and the justification rather than pressing on regardless.",
);
mc(
  "Business case",
  "Which is an example of a dis-benefit on a MOT centre project?",
  "Temporary loss of testing capacity during installation",
  [
    "The new testing equipment",
    "The measurable time saved afterwards",
    "The reduced paperwork",
  ],
  "A dis-benefit is a measurable negative consequence — here, lost capacity during installation. It is weighed against the benefits in the business case, not ignored.",
);
mc(
  "Business case",
  "What is the risk of not planning post-closure benefits reviews?",
  "Benefits are never confirmed or realised",
  [
    "The project closes faster with no downside",
    "The business case is automatically justified",
    "The supplier realises the benefits",
  ],
  "Many benefits emerge only after handover, so the benefits management approach plans post-closure reviews led by the senior user. Without them, benefits may never be confirmed or realised.",
);
two(
  "Business case",
  "Which two belong in a business case?",
  [
    "The expected benefits",
    "The costs and risks",
    "The detailed activity schedule",
    "The product quality criteria",
  ],
  [1, 2],
  "The business case records the justification: benefits, costs, risks, timescale and options. The detailed activity schedule belongs in the plans; product quality criteria in product descriptions.",
);
mc(
  "Organising",
  "Which action would breach defined roles and responsibilities?",
  "The supplier owning the business case",
  [
    "The executive owning the business case",
    "The senior user specifying user needs",
    "The senior supplier representing the delivery interest",
  ],
  "The executive owns the business case and is accountable. The supplier represents the delivery interest, not the investment decision — letting it own the business case breaches the defined roles.",
);
mc(
  "Organising",
  "What should the senior user do first if user needs are unclear?",
  "Specify and agree the needs with the users",
  [
    "Own the business case",
    "Supply the build resources",
    "Authorise the project",
  ],
  "The senior user represents those who will use the outputs and is responsible for specifying and agreeing their needs, so the project delivers outcomes that meet them.",
);
mc(
  "Organising",
  "Which is an example of project assurance?",
  "An independent check that user needs are being met",
  [
    "The project manager assigning work packages",
    "The team manager building a product",
    "The supplier invoicing for work",
  ],
  "Project assurance is an independent check, supporting the board roles, that the project is being conducted properly from each interest's perspective — here, user assurance that needs are met.",
);
mc(
  "Organising",
  "What is the risk if the executive and project manager roles are confused?",
  "Unclear accountability for the investment versus delivery",
  [
    "Faster decisions with no loss of accountability",
    "Clearer ownership because the roles are merged",
    "Less need for a project board",
  ],
  "The executive is accountable for the investment and owns the business case; the project manager runs day-to-day delivery. Confusing them blurs accountability for the decision versus the execution.",
);
mc(
  "Organising",
  "Which is an example of project support work?",
  "Maintaining the configuration item records",
  [
    "Authorising the project",
    "Owning the business case",
    "Deciding changes beyond the change budget",
  ],
  "Project support provides administration and configuration-management services, such as maintaining records, plans and reports. It supports the project manager but does not hold board accountability.",
);
mc(
  "Organising",
  "Which would be inappropriate for the change authority?",
  "Approving a change beyond its budget",
  [
    "Deciding changes within delegated limits",
    "Assessing the impact of change requests",
    "Escalating changes beyond its authority",
  ],
  "The change authority decides changes within its delegated limits and budget. Approving beyond them breaches its remit — such changes escalate to the board.",
);
mc(
  "Organising",
  "What is the risk of having no project assurance?",
  "The board's interests go unchecked and problems are missed",
  [
    "Quicker delivery because there is less checking",
    "The project manager gains an independent check",
    "Fewer issues raised, so quality improves",
  ],
  "Project assurance gives the board an independent check that the project is being conducted properly for each interest. Without it, problems and drift go unchecked until they become crises.",
);
two(
  "Organising",
  "Which two are project board responsibilities?",
  [
    "Authorising each management stage",
    "Authorising project closure",
    "Assigning work packages to team managers",
    "Building the products",
  ],
  [1, 2],
  "The board makes the directing decisions: authorising initiation, the project, each stage and closure. Assigning work packages and building products are the project manager's and team managers' work.",
);
mc(
  "Plans",
  "Which is an example of a product on a coastguard project?",
  "A delivered training manual",
  [
    "The project's risk appetite",
    "The board's tolerance for cost",
    "The project mandate",
  ],
  "A product is a deliverable output — here, a training manual. The risk appetite, tolerances and mandate are management constructs, not products to be delivered.",
);
mc(
  "Plans",
  "What should the project manager do first when planning a stage?",
  "Define the products and their quality criteria",
  [
    "Assign work packages before defining products",
    "Set the risk appetite",
    "Authorise the next stage",
  ],
  "Product-based planning starts by defining the products and their criteria, then their sequence, then the activities. Planning activities before defining products breaches focus on products.",
);
mc(
  "Plans",
  "Which action would breach product-based planning?",
  "Planning activities before defining products",
  [
    "Writing the project product description",
    "Creating the product breakdown structure",
    "Drawing the product flow diagram",
  ],
  "Product-based planning defines the products first, then their dependencies, then the activities. Planning activities before defining products puts the cart before the horse and breaches focus on products.",
);
mc(
  "Plans",
  "What is the risk of having no product descriptions?",
  "No shared, testable definition of done",
  [
    "Less documentation with no loss of quality",
    "Quality assurance is no longer needed",
    "The team agrees criteria informally, so nothing is lost",
  ],
  "Product descriptions define each product's purpose, criteria and checking method. Without them the team has no shared, testable definition of acceptable, so quality is left to chance.",
);
mc(
  "Plans",
  "Which is an example of a dependency?",
  "Testing can only start after the system is built",
  [
    "A dis-benefit in the business case",
    "The project's risk appetite",
    "A stakeholder's contact details",
  ],
  "A dependency is a sequence relationship — here, testing depends on the system being built. Dependencies drive the order of activities in the plan.",
);
mc(
  "Plans",
  "A team manager thinks a work package's time tolerance is too tight to deliver safely. What should they do?",
  "Negotiate the tolerance with the project manager before accepting the work package",
  [
    "Accept it and raise an exception report as soon as work starts",
    "Widen the tolerance themselves and inform the board afterwards",
    "Refuse the work and ask the board to reassign the package",
  ],
  "Work packages are agreed, not imposed. If a tolerance is unrealistic, the team manager negotiates with the project manager before acceptance; tolerances cannot be changed unilaterally once agreed.",
);
mc(
  "Plans",
  "What is the risk of estimating without considering dependencies?",
  "An unrealistic schedule",
  [
    "A shorter schedule with no added risk",
    "More accurate estimates because there is less detail",
    "Automatic resource levelling",
  ],
  "Dependencies determine the sequence and shortest possible duration. Estimating without them ignores constraints that drive the schedule, producing an unrealistic plan.",
);
mc(
  "Plans",
  "Which is an example of a tolerance?",
  "Allowing plus or minus 10% cost deviation before escalation",
  [
    "The project's overall business case",
    "The product flow diagram",
    "The project mandate",
  ],
  "A tolerance defines permissible deviation before escalation — here, ±10% on cost. It gives the manager delegated authority under manage by exception.",
);
mc(
  "Quality",
  "Which action would breach quality control?",
  "Accepting a product without checking its criteria",
  [
    "Checking a product against its criteria",
    "Logging an off-specification when a product fails",
    "Holding a quality review with the right people",
  ],
  "Quality control checks products against their agreed criteria. Accepting without checking breaches it — there is no evidence the product meets the definition of acceptable.",
);
mc(
  "Quality",
  "What should the team manager do first if a product fails its criteria?",
  "Log an off-specification issue",
  [
    "Accept it silently",
    "Change the criteria without approval",
    "Hide the failure until closure",
  ],
  "A product failing its criteria is an off-specification, logged as an issue and assessed through change control. It may be corrected or accepted via an authorised concession, not silently.",
);
mc(
  "Quality",
  "Which is an example of quality assurance?",
  "A corporate audit of the project's quality processes",
  [
    "The team manager checking a product",
    "The project manager assigning work packages",
    "The supplier building a product",
  ],
  "Quality assurance is independent of the project and checks that the right processes are appropriate and followed — here, a corporate audit. Checking individual products is quality control.",
);
mc(
  "Quality",
  "What is the risk of having no quality planning?",
  "Products are built without agreed criteria",
  [
    "Products reach acceptable quality by default",
    "Quality assurance replaces the need for criteria",
    "The board approves quality implicitly",
  ],
  "Quality planning defines the criteria and methods before delivery. Without it, products are built without a shared, testable definition of acceptable, so quality is left to chance.",
);
mc(
  "Quality",
  "Which would be inappropriate for quality assurance?",
  "Being carried out by the project manager alone",
  [
    "Being independent of the project manager",
    "Checking that the quality processes are appropriate",
    "Being provided by corporate or programme management",
  ],
  "Quality assurance must be independent of the project manager to be objective. The project manager carrying it out alone removes the independence that gives the board assurance.",
);
mc(
  "Quality",
  "Which is an example of a quality criterion?",
  "The system must process 100 records per minute",
  [
    "The project's risk appetite",
    "The board's cost tolerance",
    "The project mandate",
  ],
  "A quality criterion is a testable measure a product must meet — here, a throughput requirement. It is recorded in the product description so the team builds to it.",
);
mc(
  "Quality",
  "What is the risk of accepting off-specification products without a concession?",
  "Uncontrolled lowering of standards",
  [
    "Acceptance is faster with no quality impact",
    "The product is automatically reclassified as acceptable",
    "Quality assurance covers the shortfall",
  ],
  "A concession is an authorised decision to accept an off-specification product after assessing impact. Accepting without one lowers standards silently and loses control of quality.",
);
mc(
  "Quality",
  "Who should be involved in a quality review of a user-facing product?",
  "Reviewers including user representatives",
  [
    "Only the supplier",
    "Only the project manager",
    "Only the executive",
  ],
  "A quality review brings the right people — chair, presenter, reviewers and administrator — including user representatives for a user-facing product, so it is assessed against the criteria that matter to users.",
);
two(
  "Quality",
  "Which two are quality planning outputs?",
  [
    "The quality criteria for products",
    "The quality management approach",
    "The risk register",
    "The issue register",
  ],
  [1, 2],
  "Quality planning defines the customer's expectations, product criteria and the quality management approach. The risk and issue registers belong to the risk and issues practices.",
);
mc(
  "Risk",
  "A vaccine project identifies a possible supply delay. What is this?",
  "A threat — a negative risk",
  [
    "An opportunity",
    "An issue that has already occurred",
    "A benefit",
  ],
  "An uncertain event that would have a negative effect is a threat, managed with responses such as avoid, mitigate, transfer or accept. It is not yet an issue because it has not occurred.",
);
mc(
  "Risk",
  "Which action would breach risk management?",
  "Ignoring identified risks",
  [
    "Assessing probability, impact and proximity",
    "Assigning a risk owner and actionee",
    "Planning and tracking responses",
  ],
  "Risk management requires identifying, assessing, owning and responding to risks. Ignoring identified risks breaches it — they remain unmanaged until they become issues.",
);
mc(
  "Risk",
  "What should the risk owner do first after a risk is identified?",
  "Assess probability, impact and proximity, and plan a response",
  [
    "Ignore it until it occurs",
    "Delete it from the register",
    "Treat it as a benefit",
  ],
  "The risk owner is accountable for managing the risk: assessing it, planning a response, assigning actionees and tracking it. Ignoring or deleting it leaves the project exposed.",
);
mc(
  "Risk",
  "Which is an example of transferring a risk?",
  "Insuring against equipment damage",
  [
    "Removing the risky feature from scope",
    "Adding extra testing",
    "Partnering to share an opportunity",
  ],
  "Transfer passes the impact of a threat to a third party, such as through insurance. The risk still exists, but another party bears the financial consequence.",
);
mc(
  "Risk",
  "What is the risk of having no risk register?",
  "Risks are forgotten and unmanaged",
  [
    "Less administration with no added exposure",
    "Risks are managed informally, so nothing is lost",
    "The business case absorbs the uncertainty",
  ],
  "The risk register records each risk's assessment, owner and response so they are actively tracked. Without it, risks are forgotten and unmanaged until they become issues.",
);
mc(
  "Risk",
  "Which is an example of an opportunity?",
  "A chance to secure extra funding",
  [
    "A possible supply delay",
    "A delivered product failing its criteria",
    "A stakeholder's change request",
  ],
  "An opportunity is an uncertain event that would have a positive effect — here, extra funding. It is managed with responses such as exploit, enhance, share or accept.",
);
mc(
  "Risk",
  "Which would be inappropriate for a threat?",
  "Applying 'exploit'",
  [
    "Applying 'avoid'",
    "Applying 'mitigate'",
    "Applying 'transfer'",
  ],
  "Exploit is an opportunity response — it makes a positive risk certain. Applying it to a threat is inappropriate; threats use avoid, mitigate, transfer or accept.",
);
mc(
  "Risk",
  "What is the risk of not reassessing risks?",
  "Outdated responses to changed circumstances",
  [
    "Responses stay valid because risks are fixed",
    "Less review effort with no added exposure",
    "The risk budget covers any change",
  ],
  "Risks change as the project progresses, so they are reassessed continuously and at stage boundaries. Without reassessment, responses become outdated and the project is exposed to changed circumstances.",
);
mc(
  "Risk",
  "Which is an example of mitigating a risk?",
  "Adding backup suppliers to reduce the impact of supply failure",
  [
    "Removing the risky feature from scope",
    "Insuring against the loss",
    "Partnering to share an opportunity",
  ],
  "Mitigate reduces the probability or impact of a threat — here, backup suppliers reduce the impact of supply failure. The risk remains, but at a more acceptable level.",
);
mc(
  "Issues",
  "Which action would breach change control?",
  "Implementing a change before assessing its impact",
  [
    "Logging the change request",
    "Assessing the impact before decision",
    "Authorising through the change authority",
  ],
  "Change control logs, assesses and authorises changes before implementation. Implementing before assessment loses control of baselined products and their knock-on effects.",
);
mc(
  "Issues",
  "What should the project manager do first on receiving a change request?",
  "Log it in the issue register",
  [
    "Implement it immediately",
    "Delete it",
    "Hide it from the change authority",
  ],
  "A change request is first logged in the issue register, then assessed for impact before the change authority or board decides. Logging ensures it is tracked and controlled.",
);
mc(
  "Issues",
  "Which situation is an off-specification?",
  "A delivered report missing required sections",
  [
    "A proposal to alter a baselined product",
    "A general stakeholder worry",
    "An uncertain future event",
  ],
  "An off-specification is a product that fails its agreed criteria — here, a report missing required sections. A proposal to alter a baseline is a request for change; a worry is a problem or concern.",
);
mc(
  "Issues",
  "What is the risk of having no issue register?",
  "Issues are lost and uncontrolled",
  [
    "Issues resolve themselves without a record",
    "Less administration with no loss of control",
    "Change control works without a record",
  ],
  "The issue register records every issue's type, status, assessment and decision so they are tracked and controlled. Without it, issues are lost and change is uncontrolled.",
);
mc(
  "Issues",
  "Which action exceeds the change authority's remit?",
  "Approving a change beyond its delegated limits",
  [
    "Deciding changes within its limits",
    "Assessing the impact of changes",
    "Escalating changes beyond its authority",
  ],
  "The change authority decides changes within its delegated limits and budget. Approving beyond them breaches its remit — such changes escalate to the board.",
);
mc(
  "Issues",
  "Which is an example of configuration management?",
  "Recording a new version of a baselined document",
  [
    "Realising a benefit",
    "Authorising the project",
    "Assigning a work package",
  ],
  "Configuration management identifies, tracks and controls product versions and status — here, recording a new version of a baselined document so the current approved version is known.",
);
mc(
  "Issues",
  "What is the risk of uncontrolled changes?",
  "Baselined products drift without oversight",
  [
    "Products improve because changes are unrestricted",
    "Faster delivery with no loss of control",
    "The baseline updates itself automatically",
  ],
  "Change control keeps baselined products stable by assessing and authorising changes. Without it, products drift without oversight, breaking the baseline and knock-on plans.",
);
mc(
  "Issues",
  "Which is an example of a problem or concern?",
  "A stakeholder worry about data security",
  [
    "A proposal to alter a baselined product",
    "A delivered product failing its criteria",
    "An uncertain future event",
  ],
  "A general problem or concern that is not a change request or off-specification — here, a worry about data security — is the third issue type, logged and assessed through change control.",
);
mc(
  "Progress",
  "A driving test project forecasts a 15% cost overrun beyond tolerance. What should the project manager do?",
  "Raise an exception report to the board with options",
  [
    "Continue and hope it resolves itself",
    "Hide the forecast until closure",
    "Change the baseline without approval",
  ],
  "A forecast breach beyond tolerance is escalated via an exception report with options for the board. The baseline cannot be changed without approval, and concealment breaches manage by exception.",
);
mc(
  "Progress",
  "Which action would breach manage by exception?",
  "Hiding a forecast breach from the board",
  [
    "Taking corrective action within tolerance",
    "Raising an exception report on a breach beyond tolerance",
    "Setting tolerances at each management level",
  ],
  "Manage by exception requires escalating forecast breaches beyond tolerance. Hiding a breach breaches the principle and transparency; acting within tolerance and escalating beyond it uphold it.",
);
mc(
  "Progress",
  "Which is an example of highlight report content?",
  "A summary of stage progress and key risks",
  [
    "The detailed work-package schedule",
    "The project mandate",
    "The product breakdown structure",
  ],
  "A highlight report summarises stage progress, risks and issues for the board. The detailed work-package schedule sits in team plans and checkpoint reports, not the highlight report.",
);
mc(
  "Progress",
  "What is the risk of having no tolerances?",
  "No clear delegated authority or escalation trigger",
  [
    "Managers use judgement, so escalation is unchanged",
    "Faster decisions with no loss of control",
    "The board decides everything more efficiently",
  ],
  "Tolerances define delegated authority and the trigger for escalation under manage by exception. Without them, managers have no clear limits and breaches are not escalated consistently.",
);
mc(
  "Progress",
  "Which would be inappropriate for a team manager?",
  "Changing the stage baseline",
  [
    "Reporting progress in checkpoint reports",
    "Raising an issue on a forecast work-package breach",
    "Checking products against their criteria",
  ],
  "A team manager reports progress, raises issues and checks products within the work package. Changing the stage baseline is beyond their authority — baselines change only through authorised change control.",
);
mc(
  "Progress",
  "Which is an example of checkpoint report content?",
  "Work-package progress and issues",
  [
    "The board's decision on the next stage",
    "The project's overall business case",
    "The end project report",
  ],
  "A checkpoint report reports work-package progress and issues from the team manager to the project manager, feeding the highlight report. Board decisions and the business case sit at higher levels.",
);
mc(
  "Progress",
  "What is the risk of not comparing forecasts to the baseline?",
  "Breaches are missed until too late",
  [
    "Forecasts are accurate without a reference",
    "Less reporting with no loss of control",
    "Breaches surface automatically at closure",
  ],
  "Comparing forecasts to the baseline reveals likely breaches early so the manager can act or escalate. Without it, breaches are missed until too late to correct within authority.",
);
mc(
  "Progress",
  "What should the board do on receiving an exception report?",
  "Decide the response, possibly requesting an exception plan",
  [
    "Ignore it",
    "Assign work packages",
    "Build the products",
  ],
  "On an exception report the board decides the response to a forecast breach — it may request an exception plan, which if approved replaces the affected plan as the new baseline.",
);
mc(
  "Foundations",
  "Which is an example of a project rather than business-as-usual?",
  "Building a new lifeboat station",
  [
    "Running routine lifeboat patrols",
    "Processing daily donations",
    "Maintaining the existing station",
  ],
  "A project is temporary and unique, created to deliver a specific output — here, a new station. Routine patrols, donations and maintenance are ongoing business-as-usual.",
);
mc(
  "Foundations",
  "What is a key characteristic of a project?",
  "It is temporary, with a defined end",
  [
    "It is permanent and repetitive",
    "It has no defined end point",
    "It involves only one discipline",
  ],
  "Projects are temporary, unique and cross-functional, with a defined end when the products are delivered. Business-as-usual is ongoing and repetitive.",
);
mc(
  "Tailoring",
  "A small heritage railway project wants to combine roles. What must it keep?",
  "Accountability and the business, user and supplier interests",
  [
    "Only the principles that seem useful",
    "None of the principles, to save effort",
    "Just the schedule, dropping the rest",
  ],
  "Combining roles is acceptable on small projects as long as accountability and the three interests are still covered. Tailoring roles does not remove the need for clear representation.",
);
mc(
  "Tailoring",
  "Which action would breach tailoring?",
  "Dropping a principle that seems unnecessary",
  [
    "Combining roles on a small project",
    "Scaling the documentation to the project's size",
    "Adjusting the number of management stages",
  ],
  "Tailoring adapts roles, documentation, processes and stages to the context. Dropping a principle is not valid tailoring — a project is not PRINCE2 if it omits any of the seven principles.",
);
mc(
  "Tailoring",
  "Why should tailoring be reviewed at stage boundaries rather than fixed at initiation?",
  "Because the project's context, risks and understanding can change as it progresses",
  [
    "Because the principles must eventually be dropped",
    "Because tailoring is only valid at closure",
    "Because the board cannot approve a fixed approach",
  ],
  "Tailoring is revisited as the project evolves: new risks, changed context or better understanding may call for different roles, products or controls. The principles still apply throughout.",
);
mc(
  "Tailoring",
  "A Foundation scenario gives a role and a trigger. What identifies the answer?",
  "The process and that role's prescribed responsibility",
  [
    "The seniority of the role",
    "The length of the option",
    "The supplier's preference",
  ],
  "Scenario answers follow from the process and the role's prescribed responsibility at that point in the lifecycle. Identify the role and trigger, then apply the method rather than guessing by seniority or length.",
);

// Batch 10: +100 questions using rationale, best-description and ordering stems.
mc(
  "Principles",
  "Why does PRINCE2 require a minimum of two management stages?",
  "So there is a board go/no-go decision between initiation and delivery",
  [
    "To make every project last at least five stages",
    "To remove the need for a business case",
    "To let the supplier authorise the project",
  ],
  "Manage by stages requires at least an initiation stage and one delivery stage, with a board decision at the boundary, so the project is only continued while it remains justified.",
);
mc(
  "Principles",
  "Why does PRINCE2 require tolerances at each management level?",
  "To delegate authority while retaining control through escalation",
  [
    "To let managers breach limits without reporting",
    "To remove the board's involvement",
    "To make every decision a board decision",
  ],
  "Tolerances give each level delegated authority to act within limits, with forecast breaches escalated to the next level. This is manage by exception — control without micromanagement.",
);
mc(
  "Principles",
  "Why does PRINCE2 require a business case throughout the project?",
  "To ensure the project remains a worthwhile investment",
  [
    "To satisfy the supplier's contract",
    "To replace the project plan",
    "To avoid any reporting",
  ],
  "Continued business justification requires a documented, maintained reason for the project, checked at each stage boundary, so the project stays desirable, viable and achievable.",
);
mc(
  "Principles",
  "Why does PRINCE2 define products before activities?",
  "So delivery is driven by agreed outputs and their criteria",
  [
    "To make planning faster by skipping criteria",
    "To let the supplier decide the scope",
    "To avoid quality control",
  ],
  "Focus on products means agreeing the outputs and their quality criteria first, so planning and delivery are driven by what must be produced to an agreed, testable standard.",
);
mc(
  "Principles",
  "Why does PRINCE2 require lessons to be acted on, not just collected?",
  "To avoid repeating mistakes and improve delivery",
  [
    "To fill the lessons log for its own sake",
    "To replace the risk register",
    "To avoid planning",
  ],
  "Learn from experience means seeking lessons at the start, recording and acting on them during delivery, and passing them on at closure. Collecting without acting wastes the opportunity to improve.",
);
mc(
  "Principles",
  "Why does PRINCE2 require defined roles and responsibilities?",
  "So accountability and the three interests are clear",
  [
    "To let the supplier own the business case",
    "To remove the project board",
    "To avoid any reporting",
  ],
  "Defined roles and responsibilities gives an explicit structure: the board represents business, user and supplier interests and is accountable, while the project manager runs day-to-day delivery.",
);
mc(
  "Principles",
  "Why does PRINCE2 allow tailoring?",
  "So the method is proportionate to the project's context",
  [
    "So a project can drop a principle",
    "So accountability can be removed",
    "So only large projects can use it",
  ],
  "Tailor to suit the project adapts practices, processes, roles and documentation to the scale, complexity and risk while keeping all seven principles, so the method is proportionate.",
);
two(
  "Principles",
  "Which two statements about 'manage by stages' are correct?",
  [
    "The project is planned, monitored and controlled stage by stage.",
    "A project must have at least two management stages: initiation and at least one delivery stage.",
    "Every management stage must last the same number of days.",
    "The board authorises all stages in a single decision at the start.",
  ],
  [1, 2],
  "Manage by stages breaks the project into manageable chunks with a go/no-go decision at each boundary. At minimum there is an initiation stage and one delivery stage; stage lengths vary with risk and decision points.",
);
mc(
  "People",
  "Engineers and customer-service staff on a smart meter project clash over priorities. What should the project manager do first?",
  "Align both groups to the shared customer outcome the project serves",
  [
    "Back the more senior group to settle it",
    "Ignore the disagreement and proceed",
    "Let each group run its own separate project",
  ],
  "Surfacing the shared objective and aligning both groups to it resolves the conflict constructively, rather than imposing a winner or fragmenting the project.",
);
mc(
  "People",
  "Which behaviour best builds trust on a grid battery project?",
  "Being transparent about progress and following through on commitments",
  [
    "Over-promising to keep everyone happy",
    "Hiding bad news until it can no longer be concealed",
    "Making promises without checking feasibility",
  ],
  "Trust rests on transparency, reliability and genuine listening. Over-promising and concealment destroy trust when reality surfaces.",
);
mc(
  "People",
  "Drivers on a hydrogen bus trial fear the new technology. What is the most constructive response?",
  "Involve them in training and listen to their practical concerns",
  [
    "Impose the technology without explanation",
    "Dismiss their concerns as irrelevant",
    "Ignore the fear to save time",
  ],
  "Involving those who will use the technology turns fear into ownership and uses their practical expertise. Imposition or dismissal misses insight and breeds resistance.",
);
mc(
  "People",
  "Residents oppose a flood barrier project. What is the most constructive response?",
  "Understand their interests and negotiate a way that addresses their concerns",
  [
    "Exclude opponents from consultation",
    "Communicate only with supporters",
    "Assume the opposition will fade",
  ],
  "Engagement includes those who disagree. Understanding opponents' interests and negotiating reduces resistance; excluding them entrenches opposition that can derail delivery.",
);
mc(
  "People",
  "How should a leader handle specialist expertise they do not personally have?",
  "Respect the specialist's expertise and involve them in decisions within their domain",
  [
    "Overrule specialists to assert authority",
    "Assume seniority equals technical knowledge",
    "Exclude experts so decisions stay simple",
  ],
  "No leader knows everything. Respecting specialist expertise and involving experts in their domain produces better decisions and keeps specialists engaged; overruling or excluding them wastes the knowledge the project depends on.",
);
mc(
  "People",
  "Volunteers on a peatland restoration project work remotely and feel isolated. What best builds collaboration?",
  "Shared goals and regular open forums for communication and decisions",
  [
    "A single monthly email to everyone",
    "Letting each volunteer work alone with no shared goals",
    "Centralising every decision with one person",
  ],
  "Dispersed teams need deliberate collaboration: shared goals, regular connection and open forums replace the informal contact co-located teams get naturally.",
);
mc(
  "People",
  "Why is consistency between words and actions important for a leader?",
  "It builds credibility so people trust what the leader says",
  [
    "It lets the leader avoid making commitments",
    "It guarantees everyone agrees with the plan",
    "It removes the need for transparency",
  ],
  "When actions match words, people learn the leader can be relied on, and credibility grows. Gaps between the two teach people to discount what the leader says, whatever the intent.",
);
mc(
  "People",
  "A quiet team member has relevant expertise but rarely speaks in meetings. What should the leader do?",
  "Create space and invite their input directly so their expertise shapes decisions",
  [
    "Assume their silence means they agree with the majority",
    "Let the louder members continue to make the decisions",
    "Ask them to leave technical decisions to senior staff",
  ],
  "Inclusive leadership actively draws out quieter voices rather than equating silence with agreement. Inviting the expert's input directly uses insight that would otherwise be lost to the loudest contributors.",
);
mc(
  "People",
  "What is a sign that a team's pace of work is unsustainable?",
  "Rising errors, fatigue and disengagement that signal the pace cannot continue",
  [
    "Faster delivery with no change in quality",
    "More ideas being raised in meetings",
    "Improved morale across the team",
  ],
  "An unsustainable pace shows up as rising errors, fatigue and disengagement — output bought at the cost of quality and people. Spotting the signs early lets the leader protect a pace the team can maintain to the end.",
);
mc(
  "People",
  "Residents are angry about a low-traffic neighbourhood project. Which response shows empathy?",
  "Acknowledge their concerns and explain honestly how impacts will be managed",
  [
    "Dismiss the anger as irrational",
    "Promise there will be no impact without checking",
    "Tell residents the details are none of their concern",
  ],
  "Empathetic engagement acknowledges feelings and communicates honestly about the real plan, keeping trust intact. Dismissal or unfounded promises damage the relationship.",
);
mc(
  "People",
  "A setback has dented the team's morale. What is the most constructive people-focused response?",
  "Acknowledge the setback honestly, refocus on achievable next steps and recognise effort",
  [
    "Blame the team publicly so they try harder next time",
    "Ignore morale and push for longer hours until it passes",
    "Insist the setback never happened to keep spirits up",
  ],
  "Leading through a setback means being honest about what happened, restoring a clear short-term focus and recognising effort. Blame, denial or relentless pressure erode the psychological safety and motivation the team needs to recover.",
);
two(
  "People",
  "Which two help a newly formed team move through the 'storming' stage?",
  [
    "Agreeing shared ways of working for decisions and communication.",
    "Facilitating open discussion of the differences that have emerged.",
    "Suppressing all disagreement to keep the peace.",
    "Letting the loudest member set the rules for everyone.",
  ],
  [1, 2],
  "In storming, differences surface as the team works out how to collaborate. Agreeing ways of working and discussing differences openly moves the team toward norming and performing; suppressing conflict or letting one voice dominate stalls it.",
);
mc(
  "Starting and initiating",
  "What is the correct order of these 'starting up a project' activities?",
  "Appoint the executive, appoint the project manager, prepare the project brief",
  [
    "Prepare the project brief, appoint the executive, appoint the project manager",
    "Appoint the project manager, prepare the project brief, appoint the executive",
    "Prepare the project brief, appoint the project manager, appoint the executive",
  ],
  "The executive is appointed first to own the business case, then appoints the project manager, who prepares the project brief with the executive for the board's initiation decision.",
);
mc(
  "Starting and initiating",
  "What does the executive do in 'starting up a project'?",
  "Own the business case and appoint the project manager",
  [
    "Build the products",
    "Assign work packages",
    "Check each product against its criteria",
  ],
  "In starting up the executive is appointed to own the business case and be accountable, and appoints the project manager to run the day-to-day pre-project work.",
);
mc(
  "Starting and initiating",
  "What does the project manager do in 'starting up a project'?",
  "Prepare the project brief with the executive",
  [
    "Authorise the project",
    "Hand over the products",
    "Close the project",
  ],
  "The project manager prepares the project brief and initiation stage plan with the executive, so the board can decide whether to authorise initiation.",
);
mc(
  "Starting and initiating",
  "Why does PRINCE2 separate 'starting up a project' from 'initiating a project'?",
  "To avoid spending on detailed planning before the project is worth initiating",
  [
    "To make every project last longer",
    "To remove the board's involvement",
    "To let the supplier authorise delivery",
  ],
  "Starting up is a light pre-project check to decide whether initiation is worthwhile; initiation then does the detailed planning. Separating them avoids spending on detailed planning for an unjustified project.",
);
mc(
  "Starting and initiating",
  "At the end of initiation the board authorises the project. What does this authorisation cover?",
  "The project plan and the first delivery stage — later stages are authorised one at a time",
  [
    "Every remaining stage in a single decision",
    "Only the initiation stage itself",
    "The handover of the final products to users",
  ],
  "Authorising the project commits to the project plan and the first delivery stage. Subsequent stages are authorised individually at stage boundaries, keeping control with the board throughout.",
);
mc(
  "Starting and initiating",
  "What does the board do at the end of 'starting up a project'?",
  "Decide whether to authorise initiation",
  [
    "Authorise project closure",
    "Hand over the products",
    "Assign work packages",
  ],
  "At the end of starting up the board reviews the project brief and decides whether to authorise initiation. Authorising the project itself comes later, after the PID is produced.",
);
mc(
  "Starting and initiating",
  "Which is the correct trigger for 'starting up a project'?",
  "The project mandate",
  [
    "The end project report",
    "The quality register",
    "The checkpoint report",
  ],
  "The project mandate — the instruction or idea from corporate or programme management — triggers starting up, prompting the pre-project work to decide whether initiation is worthwhile.",
);
mc(
  "Starting and initiating",
  "What does corporate or programme management do in 'starting up a project'?",
  "Appoint the executive and issue the project mandate",
  [
    "Build the products",
    "Assign work packages",
    "Check each product against its criteria",
  ],
  "Corporate or programme management issues the mandate and appoints the executive to own the business case and be accountable, triggering the starting-up work.",
);
mc(
  "Delivering and closing",
  "What is the correct order of these 'managing a stage boundary' activities?",
  "Review the current stage, plan the next, update the business case, report to the board",
  [
    "Report to the board, review the current stage, plan the next, update the business case",
    "Plan the next, report to the board, review the current stage, update the business case",
    "Update the business case, report to the board, plan the next, review the current stage",
  ],
  "Managing a stage boundary reviews the current stage, plans the next, updates the business case and PID, and reports to the board so it can decide whether to authorise continuation.",
);
mc(
  "Delivering and closing",
  "What does the project manager do in 'controlling a stage'?",
  "Assign work packages, monitor progress and manage issues and risks",
  [
    "Authorise the project",
    "Issue the project mandate",
    "Authorise closure",
  ],
  "Controlling a stage is the project manager's day-to-day work: assigning work packages, monitoring progress against the stage plan, managing issues and risks, and reporting to the board.",
);
mc(
  "Delivering and closing",
  "What does the team manager do in 'managing product delivery'?",
  "Plan and execute the work, check the products and deliver them back",
  [
    "Authorise the next stage",
    "Own the business case",
    "Issue the project mandate",
  ],
  "In managing product delivery the team manager accepts the work package, plans and executes the work, checks the products against their criteria, and delivers them back to the project manager.",
);
mc(
  "Delivering and closing",
  "What does the board do in 'directing a project'?",
  "Authorise initiation, the project, stages and closure, and give ad-hoc direction",
  [
    "Assign work packages",
    "Build the products",
    "Write checkpoint reports",
  ],
  "Directing a project is the board's process: authorising initiation, the project, each stage and closure, and giving ad-hoc direction. The project manager runs the stages between these decisions.",
);
mc(
  "Delivering and closing",
  "Why does PRINCE2 require a stage boundary review?",
  "To confirm continued justification before committing further spend",
  [
    "To make every project last longer",
    "To remove the business case",
    "To let the supplier authorise the next stage",
  ],
  "At each stage boundary the board confirms the project remains desirable, viable and achievable before authorising the next stage and committing further spend — continued business justification in action.",
);
mc(
  "Delivering and closing",
  "Which best describes the end stage report?",
  "A summary of stage performance for the board's continuation decision",
  [
    "The record of work-package progress",
    "The outline for the initiation decision",
    "The trigger for starting up",
  ],
  "The end stage report summarises the stage's performance against its plan and the updated business case, giving the board the information to decide whether to authorise the next stage.",
);
mc(
  "Delivering and closing",
  "What does the project manager do in 'closing a project'?",
  "Confirm acceptance, hand over, evaluate performance and recommend closure",
  [
    "Authorise the next stage",
    "Issue the project mandate",
    "Assign new work packages",
  ],
  "Closing a project confirms the outputs are accepted, hands them over, evaluates performance against the business case and recommends closure to the board, which authorises it through directing a project.",
);
mc(
  "Delivering and closing",
  "What is the correct order of these closure activities?",
  "Confirm acceptance, hand over the products, evaluate performance, recommend closure",
  [
    "Recommend closure, confirm acceptance, hand over, evaluate performance",
    "Hand over, recommend closure, confirm acceptance, evaluate performance",
    "Evaluate performance, recommend closure, hand over, confirm acceptance",
  ],
  "Closure confirms acceptance, hands over the products, evaluates performance in the end project report, and recommends closure to the board for authorisation.",
);
mc(
  "Business case",
  "Why does PRINCE2 require the business case to be updated at stage boundaries?",
  "To confirm continued justification before committing further spend",
  [
    "To satisfy the supplier's contract",
    "To replace the project plan",
    "To avoid any reporting",
  ],
  "The business case is updated at each stage boundary so the board can confirm the project remains desirable, viable and achievable before authorising the next stage and committing further spend.",
);
mc(
  "Business case",
  "Which best describes a benefit?",
  "A measurable improvement resulting from an outcome",
  [
    "A deliverable output of the project",
    "An uncertain future event",
    "A product's quality criterion",
  ],
  "A benefit is a measurable improvement flowing from an outcome. The output is the deliverable; the outcome is the change from using it; the benefit is the measurable improvement that justifies the investment.",
);
mc(
  "Business case",
  "What is the relationship between output, outcome and benefit?",
  "An output enables an outcome, which yields a measurable benefit",
  [
    "They are the same thing",
    "A benefit enables an output, which yields an outcome",
    "An outcome is a deliverable, an output is a benefit",
  ],
  "The output is the deliverable; using it produces an outcome (a change); the outcome yields a measurable benefit. The business case links them to justify the investment.",
);
mc(
  "Business case",
  "Why does PRINCE2 plan post-closure benefits reviews?",
  "Because many benefits emerge only after the outputs are in use",
  [
    "To delay project closure indefinitely",
    "To let the supplier realise the benefits",
    "To avoid measuring benefits",
  ],
  "Many benefits are realised after handover, so the benefits management approach plans post-closure reviews led by the senior user. The project closes when outputs are delivered, not when every benefit appears.",
);
mc(
  "Business case",
  "What does the executive do with the business case?",
  "Own it and ensure continued justification",
  [
    "Hand it to the supplier to own",
    "Delete it after initiation",
    "Ignore it once the project is authorised",
  ],
  "The executive owns the business case and is the single point of accountability, ensuring it is maintained and the project remains a worthwhile investment throughout.",
);
mc(
  "Business case",
  "Which best describes a dis-benefit?",
  "A measurable negative consequence weighed in the business case",
  [
    "A measurable improvement from an outcome",
    "An uncertain future event",
    "A deliverable output",
  ],
  "A dis-benefit is a measurable negative consequence of the project, such as transition disruption. It is weighed against the benefits in the business case, not ignored or confused with a risk.",
);
mc(
  "Business case",
  "Why does PRINCE2 compare options in the business case?",
  "To choose the most worthwhile way to meet the need",
  [
    "To avoid making a decision",
    "To let the supplier choose the scope",
    "To remove the need for justification",
  ],
  "The business case compares options — typically do nothing, do the minimum and do more — to choose the most worthwhile way to meet the need, balancing benefits, costs and risks.",
);
two(
  "Business case",
  "Which two are justification tests in the business case?",
  [
    "Desirable",
    "Viable",
    "Optional",
    "Mandatory",
  ],
  [1, 2],
  "The three justification tests are desirable (worth the benefits), viable (able to deliver) and achievable (benefits are realistic). 'Optional' and 'mandatory' are not justification tests.",
);
mc(
  "Organising",
  "What does the senior user do on the board?",
  "Represent users, specify needs and ensure benefits are realised",
  [
    "Own the business case",
    "Supply the build resources",
    "Authorise the project alone",
  ],
  "The senior user represents those who will use the outputs and be affected, specifies their needs and ensures the expected benefits are realised, including post-closure reviews.",
);
mc(
  "Organising",
  "What does the senior supplier do on the board?",
  "Represent the delivery interest and ensure technical integrity",
  [
    "Own the business case",
    "Specify user needs",
    "Ensure benefits are realised",
  ],
  "The senior supplier represents those designing, developing and delivering the outputs, protecting the supplier's interests and ensuring the technical integrity and feasibility of the approach.",
);
mc(
  "Organising",
  "What does the executive do on the board?",
  "Own the business case and be the single point of accountability",
  [
    "Specify user needs",
    "Supply the build resources",
    "Build the products",
  ],
  "The executive owns the business case and is the single point of accountability for the project's success, ensuring it stays aligned with corporate strategy and remains a worthwhile investment.",
);
mc(
  "Organising",
  "Why does PRINCE2 require three board interests?",
  "To balance the business, user and supplier perspectives",
  [
    "To let the supplier own the business case",
    "To remove accountability",
    "To avoid any reporting",
  ],
  "The board represents the business (executive), user (senior user) and supplier (senior supplier) interests, so decisions balance investment, needs and delivery feasibility rather than favouring one.",
);
mc(
  "Organising",
  "Which best describes project assurance?",
  "An independent check supporting the board's interests",
  [
    "The day-to-day delivery of products",
    "Ownership of the business case",
    "The assignment of work packages",
  ],
  "Project assurance — business, user and supplier — is independent of the project manager and checks that the project is being conducted properly from each interest's perspective, supporting the board roles.",
);
mc(
  "Organising",
  "What does project support do?",
  "Provide administration and configuration-management services",
  [
    "Own the business case",
    "Authorise the project",
    "Decide changes beyond the change budget",
  ],
  "Project support provides administration, advice and configuration-management services — maintaining records, plans and reports. It supports the project manager but does not hold board accountability.",
);
mc(
  "Organising",
  "Why does PRINCE2 allow a change authority?",
  "To delegate change decisions within limits for efficiency",
  [
    "To let anyone approve any change",
    "To remove the board's control of change",
    "To avoid assessing changes",
  ],
  "The board delegates change-decision authority to a change authority within set limits and a change budget, so routine changes are decided efficiently while larger ones escalate to the board.",
);
two(
  "Organising",
  "Which two statements about project assurance are correct?",
  [
    "Supplier assurance checks that the delivery side is feasible and properly resourced.",
    "Project assurance is independent of the project manager.",
    "Supplier assurance is performed by the project manager.",
    "Project assurance administers the issue register day to day.",
  ],
  [1, 2],
  "Project assurance covers business, user and supplier interests and is independent of the project manager. Supplier assurance acts for the senior supplier; administering the issue register is a project support task.",
);
mc(
  "Plans",
  "What is the correct order of product-based planning?",
  "Project product description, product breakdown structure, product descriptions, product flow diagram",
  [
    "Product flow diagram, product descriptions, product breakdown structure, project product description",
    "Product breakdown structure, project product description, product flow diagram, product descriptions",
    "Product descriptions, product flow diagram, project product description, product breakdown structure",
  ],
  "Product-based planning writes the project product description, creates the product breakdown structure, writes the product descriptions, then draws the product flow diagram to show dependencies.",
);
mc(
  "Plans",
  "Why does PRINCE2 use product-based planning?",
  "To define the outputs and their criteria before planning activities",
  [
    "To plan activities before defining products",
    "To avoid quality criteria",
    "To let the supplier decide the scope",
  ],
  "Product-based planning defines the products and their quality criteria first, then their sequence, then the activities — so delivery is driven by agreed outputs, reflecting focus on products.",
);
mc(
  "Plans",
  "Which best describes a stage plan?",
  "The project manager's detailed control document for a management stage",
  [
    "The board's baseline for the whole project",
    "The team manager's plan for a work package",
    "The outline for the initiation decision",
  ],
  "The stage plan is the project manager's detailed control document for a management stage. The project plan gives the board the overall baseline; the team plan covers a work package.",
);
mc(
  "Plans",
  "What is the relationship between the project plan and a stage plan?",
  "The project plan is the overall baseline; a stage plan details a stage beneath it",
  [
    "They are the same plan",
    "A stage plan covers the whole project",
    "The project plan is produced by each team manager",
  ],
  "The project plan is the board's baseline for the whole project; stage plans are the project manager's detailed control documents for each management stage beneath it.",
);
mc(
  "Plans",
  "Why does PRINCE2 baseline plans?",
  "To measure deviation and control change",
  [
    "To allow anyone to change them freely",
    "To avoid reporting progress",
    "To remove tolerances",
  ],
  "Baselining fixes an approved version so deviation can be measured and changes controlled through change control. It provides a stable reference for progress, not a licence for free changes.",
);
mc(
  "Plans",
  "Which best describes a work package?",
  "An agreed definition of work between the project manager and team manager",
  [
    "The board's baseline for the whole project",
    "The outline for the initiation decision",
    "The report evaluating project closure",
  ],
  "A work package defines the products, constraints, reporting and tolerances for a piece of work, agreed between the project manager and team manager so both share a clear definition of delivery.",
);
mc(
  "Plans",
  "Which details are recorded in a product description?",
  "The product's purpose, composition, quality criteria and checking method",
  [
    "The project's overall business case",
    "The board's cost tolerance",
    "The project mandate",
  ],
  "A product description defines the product's purpose, composition, quality criteria and checking method, so the team builds to a shared, testable definition of acceptable.",
);
mc(
  "Plans",
  "Why does PRINCE2 identify dependencies in planning?",
  "To sequence activities and find the realistic duration",
  [
    "To avoid defining products",
    "To remove tolerances",
    "To let the supplier set the schedule",
  ],
  "Dependencies determine the sequence of products and activities and the shortest possible duration. Identifying them produces a realistic schedule rather than an optimistic guess.",
);
mc(
  "Quality",
  "Why does PRINCE2 define quality criteria before delivery?",
  "So products are built to a shared, testable standard",
  [
    "To check quality only after delivery",
    "To avoid quality control",
    "To let the supplier decide acceptance",
  ],
  "Quality planning defines the customer's expectations and product criteria before delivery, so the team builds to a shared, testable definition of acceptable rather than checking after the fact.",
);
mc(
  "Quality",
  "Which best describes quality control?",
  "Checking products against their agreed criteria",
  [
    "Independently checking the project's processes",
    "Defining the project's risk appetite",
    "Authorising the next stage",
  ],
  "Quality control checks individual products against their criteria, carried out by those creating them, typically the team manager. Quality assurance independently checks the processes.",
);
mc(
  "Quality",
  "Which best describes quality assurance?",
  "An independent check that the processes are appropriate and followed",
  [
    "Checking each product against its criteria",
    "Assigning work packages",
    "Updating the business case",
  ],
  "Quality assurance is independent of the project manager and checks that the right processes are appropriate and being followed, giving the board an objective check. Checking products is quality control.",
);
mc(
  "Quality",
  "What is the relationship between quality planning, control and assurance?",
  "Planning sets criteria; control checks products; assurance checks processes",
  [
    "They are the same activity",
    "Assurance sets criteria; planning checks products; control checks processes",
    "Control sets criteria; assurance checks products; planning checks processes",
  ],
  "Quality planning defines the criteria and methods; quality control checks products against them; quality assurance independently checks the processes. Together they make quality planned, checked and assured.",
);
mc(
  "Quality",
  "Why does PRINCE2 require quality assurance to be independent?",
  "To give an objective check for the board",
  [
    "To let the project manager check their own work",
    "To avoid any quality checking",
    "To let the supplier assure itself",
  ],
  "Quality assurance must be independent of the project manager to be objective, giving the board confidence that the right processes are appropriate and followed. Self-checking removes that independence.",
);
mc(
  "Quality",
  "What does the quality management approach define?",
  "The quality standards, methods, responsibilities and records",
  [
    "The project's risk responses",
    "The measures for realising benefits",
    "The project mandate",
  ],
  "The quality management approach defines the quality standards, criteria, methods, responsibilities and records for the project, so quality is planned and consistent rather than left to chance.",
);
mc(
  "Quality",
  "In a quality review, what does the administrator do?",
  "Records the review results and tracks the agreed actions",
  [
    "Presents the product and answers questions about it",
    "Chairs the meeting and keeps it focused on defects",
    "Assesses the product against its criteria",
  ],
  "The administrator records the results and administers the follow-up of agreed actions. The chair runs the meeting, the presenter walks the product through, and the reviewers assess it and raise defects.",
);
mc(
  "Quality",
  "Why does PRINCE2 require a concession to be authorised?",
  "To control the acceptance of off-specification products",
  [
    "To allow silent lowering of standards",
    "To avoid assessing impact",
    "To let any team member accept off-spec products",
  ],
  "A concession is an authorised decision to accept an off-specification product, usually after assessing impact, by the change authority or board. Authorisation keeps the acceptance controlled, not silent.",
);
two(
  "Quality",
  "Which two are quality review roles?",
  [
    "The chair",
    "The presenter",
    "The risk owner",
    "The change authority",
  ],
  [1, 2],
  "A quality review has a chair, presenter, reviewers and administrator. The risk owner manages a risk; the change authority decides changes — neither is a quality review role.",
);
mc(
  "Risk",
  "Why does PRINCE2 manage both threats and opportunities?",
  "Because uncertainty can have negative or positive effects",
  [
    "Because all risks are negative",
    "Because opportunities are certain events",
    "To avoid assessing risks",
  ],
  "Risk is uncertainty that matters: a threat would have a negative effect, an opportunity a positive one. PRINCE2 manages both, with responses tailored to each.",
);
mc(
  "Risk",
  "Which best describes a risk owner?",
  "The person accountable for managing a risk",
  [
    "The person who carries out the response actions",
    "The person who owns the business case",
    "The person who assigns work packages",
  ],
  "The risk owner is accountable for ensuring the risk is managed and the response is effective. The risk actionee carries out the specific actions; one owner can have several actionees.",
);
mc(
  "Risk",
  "Which best describes a risk actionee?",
  "The person who carries out the risk response actions",
  [
    "The person accountable for managing the risk",
    "The person who owns the business case",
    "The person who authorises the project",
  ],
  "The risk actionee implements the specific response actions; the risk owner is accountable for ensuring the risk is managed. One owner can have several actionees.",
);
mc(
  "Risk",
  "What is the correct order of the risk management procedure?",
  "Identify, assess, plan, implement, communicate",
  [
    "Plan, identify, communicate, assess, implement",
    "Assess, implement, identify, plan, communicate",
    "Communicate, plan, assess, implement, identify",
  ],
  "The risk management procedure identifies risks, assesses them, plans responses, implements the responses and communicates throughout, so risks are actively managed rather than forgotten.",
);
mc(
  "Risk",
  "Why does PRINCE2 require a risk register?",
  "To track risks, their owners and responses",
  [
    "To record the project's quality criteria",
    "To replace the business case",
    "To assign work packages",
  ],
  "The risk register records each risk's assessment, owner, actionee and chosen response with its status, so risks are actively tracked and managed rather than forgotten.",
);
mc(
  "Risk",
  "Which best describes risk appetite?",
  "The amount of risk the project is willing to accept",
  [
    "The likelihood a risk will occur",
    "The project's budget",
    "A type of risk response",
  ],
  "Risk appetite is the amount of risk the project or organisation is willing to accept in pursuit of its objectives, set out in the risk management approach to guide risk decisions.",
);
mc(
  "Risk",
  "What is the relationship between a risk and an issue?",
  "A risk is uncertain; once it occurs it becomes an issue",
  [
    "They are the same",
    "An issue is uncertain; a risk has occurred",
    "A risk is always positive",
  ],
  "A risk is an uncertain event that may occur; once it occurs it is no longer uncertain and becomes an issue, managed through the issue register and change control.",
);
mc(
  "Risk",
  "Why does PRINCE2 reassess risks continuously?",
  "Because circumstances change as the project progresses",
  [
    "To fill the risk register for its own sake",
    "To avoid planning responses",
    "To remove the risk owner",
  ],
  "Risks change as the project progresses, so they are reassessed continuously and at stage boundaries, keeping probability, impact, proximity and responses current. A risk recorded once is not managed.",
);
mc(
  "Risk",
  "Which best describes a fallback plan?",
  "A contingency used if the primary risk response fails",
  [
    "The first response always tried",
    "The project's business case",
    "The trigger for starting up",
  ],
  "A fallback plan is a contingency used if the primary risk response does not work or the risk occurs despite it, so the project has a prepared alternative rather than improvising.",
);
mc(
  "Issues",
  "Why does PRINCE2 require change control?",
  "To keep baselined products stable and controlled",
  [
    "To allow anyone to change products freely",
    "To avoid assessing changes",
    "To remove the baseline",
  ],
  "Change control logs, assesses and authorises changes to baselined products before implementation, keeping them stable and their knock-on effects controlled rather than drifting.",
);
mc(
  "Issues",
  "Which best describes a request for change?",
  "A proposal to alter a baselined product",
  [
    "A product that fails its criteria",
    "An uncertain future event",
    "A general concern only",
  ],
  "A request for change proposes an alteration to a baselined product, logged and assessed through change control before any decision. It is distinct from an off-specification or a general concern.",
);
mc(
  "Issues",
  "What is the correct order of change control?",
  "Log the issue, assess the impact, decide, implement if approved",
  [
    "Implement, log, decide, assess",
    "Decide, implement, log, assess",
    "Assess, implement, log, decide",
  ],
  "Change control logs the issue, assesses its impact, decides through the change authority or board, and implements only if approved — so change is controlled, not improvised.",
);
mc(
  "Issues",
  "Which best describes configuration management?",
  "Tracking and controlling the versions and status of products",
  [
    "Realising the project's benefits",
    "Assigning work packages",
    "Authorising the project",
  ],
  "Configuration management identifies, tracks and controls the versions and status of products, so the project always knows which version is current and changes are controlled.",
);
mc(
  "Issues",
  "Why does PRINCE2 require an issue register?",
  "To track issues and the decisions made on them",
  [
    "To record the project's quality criteria",
    "To replace the business case",
    "To assign work packages",
  ],
  "The issue register records every issue's type, status, assessment and decision, so issues and change requests are tracked and controlled rather than lost.",
);
mc(
  "Issues",
  "What is the relationship between the change authority and the board?",
  "The authority decides within delegated limits; the board decides beyond them",
  [
    "They are the same",
    "The board decides all changes; the authority none",
    "The authority decides beyond its limits",
  ],
  "The board delegates change-decision authority within set limits and a change budget; changes beyond those limits escalate to the board, preserving control of change.",
);
mc(
  "Issues",
  "Which best describes an off-specification?",
  "A product that fails its agreed quality criteria",
  [
    "A proposal to alter a baselined product",
    "An uncertain future event",
    "A measurable improvement",
  ],
  "An off-specification is a product that does not, or is forecast not to, meet its agreed criteria. It is logged as an issue and may be corrected or accepted via an authorised concession.",
);
mc(
  "Issues",
  "Why does PRINCE2 assess a change before deciding on it?",
  "To understand its impact on the project",
  [
    "To implement it faster",
    "To avoid any decision",
    "To remove the baseline",
  ],
  "A change is assessed before decision to understand its impact on cost, time, quality, scope, risk and benefits, so the change authority or board can make an informed decision.",
);
mc(
  "Progress",
  "Why does PRINCE2 use highlight reports?",
  "To give the board regular visibility of stage progress",
  [
    "To report work-package progress to the team manager",
    "To trigger starting up",
    "To authorise closure",
  ],
  "Highlight reports give the board a regular summary of stage progress, risks and issues against the stage plan, so it has visibility without micromanaging day-to-day delivery.",
);
mc(
  "Progress",
  "Why does PRINCE2 use checkpoint reports?",
  "To feed work-package progress from team managers to the project manager",
  [
    "To give the board a regular summary",
    "To authorise the next stage",
    "To trigger starting up",
  ],
  "Checkpoint reports report work-package progress from team managers to the project manager at agreed intervals, feeding the highlight report and flagging issues early.",
);
mc(
  "Progress",
  "What is the correct progress reporting chain?",
  "Team manager checkpoint report, project manager highlight report, project board",
  [
    "Project board highlight report, project manager checkpoint report, team manager",
    "Team manager highlight report, project board checkpoint report, project manager",
    "Project manager checkpoint report, team manager highlight report, project board",
  ],
  "Team managers send checkpoint reports to the project manager, who consolidates them into highlight reports for the board. Exception reports escalate forecast breaches beyond tolerance.",
);
mc(
  "Progress",
  "Which best describes an exception report?",
  "A forecast breach beyond tolerance, raised for a board decision",
  [
    "A regular summary of stage progress",
    "A report of work-package progress",
    "The outline for the initiation decision",
  ],
  "An exception report is raised when a forecast breach beyond tolerance needs a board decision, explaining the cause, consequences and options. It is distinct from the regular highlight report.",
);
mc(
  "Progress",
  "Why does PRINCE2 set tolerances?",
  "To delegate authority and trigger escalation on forecast breaches",
  [
    "To allow unlimited deviation",
    "To remove the board's involvement",
    "To avoid reporting",
  ],
  "Tolerances define delegated authority at each level under manage by exception. A forecast breach beyond tolerance is escalated to the next level for decision.",
);
mc(
  "Progress",
  "What is the relationship between a baseline and a forecast?",
  "The baseline is the reference; the forecast is compared to it to reveal deviation",
  [
    "They are the same",
    "The forecast is the reference; the baseline is compared to it",
    "Neither is used for control",
  ],
  "The baseline is the approved reference; comparing the forecast to it reveals likely breaches early so the manager can act within authority or escalate.",
);
mc(
  "Progress",
  "Which best describes an exception plan?",
  "A replacement plan produced after a forecast breach, if the board approves it",
  [
    "The regular plan for every stage",
    "The outline for the initiation decision",
    "A report of work-package progress",
  ],
  "An exception plan is produced when the board requests it after a forecast breach beyond tolerance. If approved, it replaces the affected plan as the new baseline.",
);
mc(
  "Progress",
  "Why does PRINCE2 compare forecasts to the baseline?",
  "To reveal likely breaches early so action can be taken",
  [
    "To avoid reporting to the board",
    "To remove tolerances",
    "To let the supplier set the schedule",
  ],
  "Comparing forecasts to the baseline reveals likely breaches early, so the manager can take corrective action within authority or escalate before the breach becomes unmanageable.",
);
mc(
  "Foundations",
  "Which best describes PRINCE2?",
  "A structured, scalable and tailorable project management method",
  [
    "A software tool for scheduling",
    "A method only for IT projects",
    "A fixed method that cannot be tailored",
  ],
  "PRINCE2 is a structured, scalable method for managing projects, applicable to any type or size. It is tailored to the context while keeping its universal principles.",
);
mc(
  "Foundations",
  "What is the relationship between principles, practices and processes in PRINCE2?",
  "Principles underpin the method; practices are aspects to manage; processes are the steps",
  [
    "They are the same thing",
    "Processes underpin the method; principles are the steps",
    "Practices are the steps; processes are aspects to manage",
  ],
  "The seven principles underpin the method; the seven practices are aspects of project management to address; the seven processes are the steps through the lifecycle. They integrate, tailored to the project.",
);
mc(
  "Tailoring",
  "Why does PRINCE2 require tailoring?",
  "To make the method proportionate to the project's context",
  [
    "To let a project drop a principle",
    "To remove accountability",
    "To make every project use the same documents",
  ],
  "Tailoring adapts practices, processes, roles and documentation to the project's scale, complexity and risk while keeping all seven principles, so the method is proportionate rather than one-size-fits-all.",
);
mc(
  "Tailoring",
  "Which best describes valid tailoring?",
  "Adapting roles, documentation, processes and stages while keeping the principles",
  [
    "Dropping a principle that seems unnecessary",
    "Removing accountability to save effort",
    "Omitting the business case on small projects",
  ],
  "Valid tailoring adapts roles, documentation, processes and stages to the context while keeping all seven principles, accountability and the business case. Dropping any of these is not valid tailoring.",
);
mc(
  "Tailoring",
  "A small, low-risk project applies every process and product in full detail. What is the likely result?",
  "Unnecessary overhead that slows delivery without adding useful control",
  [
    "Stronger control that always justifies the extra effort",
    "Faster delivery because every step is documented",
    "No effect, because tailoring is optional",
  ],
  "Tailoring scales the method to the project. Applying full detail to a small, low-risk project adds bureaucracy without proportionate benefit; the aim is enough control, not maximum paperwork.",
);
mc(
  "Tailoring",
  "A Foundation scenario spans several processes. What identifies the answer?",
  "Pinpoint the exact process and role the question targets",
  [
    "Pick the most senior role's action",
    "Choose the longest option",
    "Assume the board decides everything",
  ],
  "When a scenario spans processes, identify the exact point in the lifecycle and the role the question targets, then apply that process's prescribed action rather than guessing by seniority or length.",
);

export const simulatorPoolQuestions = questions;
