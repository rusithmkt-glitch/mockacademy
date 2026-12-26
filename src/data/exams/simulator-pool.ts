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
    "Products must keep their official names, so reviewers can find them",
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

export const simulatorPoolQuestions = questions;
