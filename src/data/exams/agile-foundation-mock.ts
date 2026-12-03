import { createBank } from "./build";

/** Exam topic label -> course module slug that teaches it. */
export const agileFoundationTopicModules = {
  "Agile concepts": "agile-roots",
  Scrum: "agile-frameworks",
  "Kanban and Lean": "agile-frameworks",
  "Behaviours and techniques": "agile-behaviours-and-techniques",
  "Blending and the Agilometer": "blending-prince2-with-agile",
  "Requirements and releases": "focus-areas-requirements-and-releases",
  "Teams and leadership": "focus-areas-teams-and-leadership",
  "Exam technique": "focus-areas-teams-and-leadership",
} as const;

const bank = createBank("agf", agileFoundationTopicModules);

// --- Agile concepts -------------------------------------------------------
bank.mc(
  "Agile concepts",
  "What does the manifesto value 'individuals and interactions over processes and tools' mean in practice?",
  "When the two conflict, individuals and interactions are valued more — while processes and tools still have value",
  [
    "Processes and tools are forbidden on agile projects",
    "Only individuals matter; interactions should be minimised",
    "Tools must be chosen by the team rather than the organisation",
  ],
  "Each manifesto value is a ranking, not a rejection: the right-hand item keeps its value but loses the tie-break.",
);
bank.mc(
  "Agile concepts",
  "In the agile triangle, which element is allowed to flex while time and cost stay fixed?",
  "Scope, in prioritised order",
  [
    "Time, by extending iterations as needed",
    "Cost, by adding people when behind",
    "The definition of done, to protect the date",
  ],
  "Agile inverts the traditional triangle: time and cost are fixed and scope flexes through the ranked backlog. Quality standards never flex.",
);
bank.mc(
  "Agile concepts",
  "Customer reactions to a new self-service feature will only be knowable after release. Which Cynefin domain applies, and what decision style follows?",
  "Complex — probe, sense, respond",
  [
    "Clear — sense, categorise, respond",
    "Complicated — sense, analyse, respond",
    "Chaotic — act, sense, respond",
  ],
  "Cause and effect perceivable only in retrospect marks the complex domain, where small experiments and adaptation are the rational style.",
);
bank.mc(
  "Agile concepts",
  "An ordering system outage in peak week must be stabilised before anything can be analysed. Which Cynefin domain is this?",
  "Chaotic",
  ["Complex", "Complicated", "Clear"],
  "With no perceivable cause and effect and no time to probe, the chaotic domain applies: act first to stabilise, then sense and respond.",
);
bank.mc(
  "Agile concepts",
  "Stripped of ceremonies, what is agile's single core job?",
  "Shortening the loop between deciding and learning",
  [
    "Removing documentation from delivery",
    "Making every team member interchangeable",
    "Replacing managers with boards",
  ],
  "Timeboxes, increments and prioritisation all exist to compress the decide-learn loop; ceremonies are scaffolding around it.",
);
bank.mc(
  "Agile concepts",
  "In a PRINCE2 Agile blend, what is the division of labour between the two methods?",
  "PRINCE2 provides the governance wrapper while agile is the delivery engine inside stages",
  [
    "PRINCE2 handles testing while agile handles planning",
    "Agile replaces the project board and business case",
    "PRINCE2 applies to suppliers and agile to the customer",
  ],
  "The blend keeps PRINCE2's governance — board, business case, stages, tolerances — and places agile delivery inside that wrapper.",
);
bank.two(
  "Agile concepts",
  "Which two statements misread the agile manifesto?",
  [
    "Agile rejects comprehensive documentation entirely",
    "The values rank the left-hand item above the right-hand item",
    "Following a plan is forbidden once a sprint starts",
    "Customer collaboration is valued over contract negotiation",
  ],
  [1, 3],
  "The manifesto ranks rather than rejects, so 'rejects documentation' and 'plans forbidden' are misreadings; the other two statements quote the values correctly.",
);

// --- Scrum ----------------------------------------------------------------
bank.mc(
  "Scrum",
  "Who is accountable for maximising the value of the work and for the order of the product backlog?",
  "The product owner",
  [
    "The scrum master",
    "The project manager",
    "The developers collectively",
  ],
  "One accountable person owns backlog order and clarity so priority disputes resolve in a single place.",
);
bank.mc(
  "Scrum",
  "Which role is accountable for Scrum being understood and enacted, including removing impediments?",
  "The scrum master",
  [
    "The product owner",
    "The most senior developer",
    "The project board",
  ],
  "The scrum master serves the team, product owner and organisation as a servant leader — coaching and clearing blockers rather than assigning work.",
);
bank.mc(
  "Scrum",
  "Which Scrum event exists to inspect and adapt the team's own way of working?",
  "The sprint retrospective",
  [
    "The sprint review",
    "The daily scrum",
    "Sprint planning",
  ],
  "The review inspects the increment and adapts the backlog; the retrospective inspects process, tools and relationships and adapts them.",
);
bank.mc(
  "Scrum",
  "A timeboxed event overruns its slot with discussion unfinished. What is the agile-consistent outcome?",
  "The event ends on time and the unfinished discussion is treated as a signal",
  [
    "The event extends until the discussion concludes",
    "The event is cancelled and rescheduled in full",
    "Only senior attendees stay beyond the timebox",
  ],
  "A timebox is a ceiling: ending early is fine, extending is not. The overrun itself is the feedback the next iteration needs.",
);
bank.mc(
  "Scrum",
  "What makes an increment trustworthy rather than 'nearly done'?",
  "Meeting the shared, explicit definition of done",
  [
    "The product owner's verbal acceptance at the review",
    "Passing the developers' own informal checks",
    "Being demonstrated on a slide deck",
  ],
  "The definition of done is the non-negotiable standard every item must meet; without it, progress reports become fiction.",
);
bank.mc(
  "Scrum",
  "Mid-sprint, a burn-down chart's remaining-work line climbs. What does this most directly indicate?",
  "Work remaining has grown because scope entered the sprint",
  [
    "The team's velocity has improved",
    "The sprint should be extended to recover",
    "The definition of done is too strict",
  ],
  "A rising burn-down means remaining work increased after planning — the signal to protect or renegotiate the sprint goal, not to extend the timebox.",
);
bank.mc(
  "Scrum",
  "Which event adapts the product backlog with stakeholders present?",
  "The sprint review",
  [
    "The sprint retrospective",
    "The daily scrum",
    "Backlog refinement only",
  ],
  "The review inspects the increment with stakeholders and adapts the backlog on what is learned; refinement sharpens items but the review is the stakeholder loop.",
);
bank.mc(
  "Scrum",
  "Within an agreed sprint scope, who decides the order and technique of the tasks?",
  "The developers, self-organising",
  [
    "The scrum master, as team manager",
    "The product owner, who owns value",
    "The project manager, via the stage plan",
  ],
  "Self-organisation gives the people doing the work authority over the how inside the agreed slice; the product owner owns what, not how.",
);

// --- Kanban and Lean ------------------------------------------------------
bank.mc(
  "Kanban and Lean",
  "Which practice is the highest-leverage move in Kanban?",
  "Limiting work in progress",
  [
    "Appointing a scrum master",
    "Timeboxing iterations to two weeks",
    "Writing a comprehensive backlog up front",
  ],
  "WIP limits convert hidden overload into visible choice, expose bottlenecks as queues and force finishing over starting.",
);
bank.mc(
  "Kanban and Lean",
  "Kanban's approach to change is best described as:",
  "Start with the current way of working and change evolutionarily",
  [
    "Adopt a prescribed rhythm of roles and events immediately",
    "Reorganise the team before visualising work",
    "Replace all existing metrics with velocity",
  ],
  "Kanban begins where you are; visualisation, WIP limits and flow management drive evolutionary change without mandated roles or iterations.",
);
bank.mc(
  "Kanban and Lean",
  "The clock measured from a request arriving to its delivery is:",
  "Lead time",
  ["Cycle time", "Throughput", "Sprint length"],
  "Lead time spans request to delivery; cycle time spans work start to finish; throughput counts completed items per period.",
);
bank.mc(
  "Kanban and Lean",
  "A team completes about seven items per week on average. Which metric is that, and what is its honest use?",
  "Throughput — forecasting queue duration as a range",
  [
    "Velocity — setting individual performance targets",
    "Cycle time — ranking team members",
    "Lead time — fixing contractual dates exactly",
  ],
  "Throughput per period supports honest range forecasts; using any flow metric as a target corrupts the behaviour it measures.",
);
bank.mc(
  "Kanban and Lean",
  "In Kanban, when does a team member take the next item from the board?",
  "When capacity frees up, by pulling work",
  [
    "When the project manager assigns it at the stand-up",
    "At the start of each timeboxed iteration",
    "Whenever the queue looks full",
  ],
  "Kanban is a pull system: work is taken when capacity frees, not pushed onto people at stated capacity.",
);
bank.mc(
  "Kanban and Lean",
  "The Lean principle 'decide as late as possible' means:",
  "Deferring irreversible decisions to the last responsible moment, then deciding promptly",
  [
    "Postponing decisions indefinitely to avoid accountability",
    "Letting the most junior team member decide everything",
    "Deciding only after the project has closed",
  ],
  "Keeping options open until information is richest reduces the cost of being wrong — the opposite of procrastination, which misses the 'responsible moment'.",
);
bank.mc(
  "Kanban and Lean",
  "Which of these does Lean thinking classify as waste?",
  "Partially done work that delivers no value yet",
  [
    "Timeboxed iteration planning",
    "Daily inspection of progress",
    "Empowering teams to choose techniques",
  ],
  "Partially done work consumes capacity and decays without delivering value — classic waste. Planning, inspection and empowerment enable value.",
);

// --- Behaviours and techniques --------------------------------------------
bank.mc(
  "Behaviours and techniques",
  "Delivering a product as a series of usable, finished slices is called:",
  "Incremental development",
  [
    "Iterative development",
    "Timeboxed development",
    "Sequential development",
  ],
  "Incremental adds finished capability slice by slice; iterative refines through versions. Agile delivery usually combines both.",
);
bank.mc(
  "Behaviours and techniques",
  "Five days into a sprint the goal proves half too large. What is the agile-consistent response?",
  "Drop the lowest-priority slice and protect the timebox",
  [
    "Extend the sprint by a week",
    "Cancel the sprint and restart planning",
    "Add contractors quietly to close the gap",
  ],
  "Scope flexes inside a fixed timebox; dropping the least valuable slice preserves the learning about real capacity.",
);
bank.mc(
  "Behaviours and techniques",
  "In MoSCoW, which category is designed to be dropped first when the timebox bites?",
  "Could have",
  ["Must have", "Should have", "Won't have this time"],
  "Could-haves are desirable but first to drop; Musts by definition cannot be descoped, and Won't-haves are already out of this release.",
);
bank.mc(
  "Behaviours and techniques",
  "Why are story points deliberately not converted into days per person?",
  "Converting turns estimation into negotiation and invites inflation",
  [
    "Days are illegal under agile contracts",
    "Points measure calendar time more precisely",
    "Only the product owner may know durations",
  ],
  "Points capture relative size — effort, complexity, uncertainty. Mapping them to personal days makes estimates commitments to defend, so they inflate.",
);
bank.mc(
  "Behaviours and techniques",
  "Velocity is best described as:",
  "The points a team completes per iteration, useful for range forecasts",
  [
    "A target the team must reach each sprint",
    "A measure of individual contributor output",
    "The percentage of backlog items started",
  ],
  "Velocity is an empirical average for forecasting ranges. As a target it corrupts itself through inflation and eroded quality.",
);
bank.mc(
  "Behaviours and techniques",
  "Which user story is written in the strongest form?",
  "As a wholesale customer, I want to reorder my usual basket in one click so that ordering before 6am does not eat my morning",
  [
    "As the database, I want to store orders so that records persist",
    "Build the reorder screen with a confirmation dialog",
    "As a project manager, I want a report so that I can email it weekly",
  ],
  "Strong stories name a user, a change and a purpose. System-voiced stories and bare tasks hide the value question the 'so that' clause forces.",
);
bank.mc(
  "Behaviours and techniques",
  "What is the role of acceptance criteria on a user story?",
  "Testable conditions, written before building, that decide whether the story is done",
  [
    "A summary of the technical design chosen",
    "A list of tasks for the developers to tick off",
    "The product owner's signature approving spend",
  ],
  "Criteria turn 'works properly' into checkable statements agreed up front; they complement, rather than replace, the shared definition of done.",
);
bank.mc(
  "Behaviours and techniques",
  "An information radiator is best described as:",
  "A large, always-visible display of live project data absorbed without asking",
  [
    "A password-protected dashboard updated monthly",
    "A weekly emailed status report",
    "A retrospective action log held by the scrum master",
  ],
  "Radiators make status passive and problems early; information behind logins or in inboxes is accurate but unconsulted.",
);

// --- Blending and the Agilometer ------------------------------------------
bank.mc(
  "Blending and the Agilometer",
  "On a blended project, where do PRINCE2's stage-boundary questions get their answers from?",
  "Agile evidence: working increments, burn data and the ranked backlog",
  [
    "Percentage-complete reports from each team",
    "The sprint retrospective minutes alone",
    "Supplier invoices and timesheets",
  ],
  "The stage boundary remains a PRINCE2 decision point — business case, learning, authorisation — answered with agile delivery evidence.",
);
bank.mc(
  "Blending and the Agilometer",
  "Which change is genuine tailoring rather than hollowing the method?",
  "Replacing highlight reports with a live radiator the board actually reviews",
  [
    "Removing the project board to speed decisions",
    "Cancelling retrospectives for the remaining sprints",
    "Skipping stage boundaries because sprints review progress",
  ],
  "Tailoring keeps each element's purpose while adapting its form; deleting boards, loops or decision points removes the control itself.",
);
bank.mc(
  "Blending and the Agilometer",
  "What does the Agilometer assess?",
  "How friendly the project's context is to working agile, across six sliders",
  [
    "The team's certification levels",
    "Whether the project will pass its stage gates",
    "The maturity of the supplier's tooling only",
  ],
  "Six sliders — flexibility of delivery, collaboration, communication, ability to explore, culture and technology — rate the environment, not the team's credentials.",
);
bank.mc(
  "Blending and the Agilometer",
  "Which of these is one of the Agilometer's sliders?",
  "Flexibility on what is delivered",
  [
    "Number of sprints remaining",
    "Team size in full-time equivalents",
    "Percentage of requirements signed off",
  ],
  "The sliders cover flexibility of delivery, collaboration, communication, ability to explore, culture/acceptance and technology suitability.",
);
bank.mc(
  "Blending and the Agilometer",
  "A project scores two out of six for 'ease of communication' across three time zones. What is the agile-consistent reading?",
  "A named risk area: mitigate, tailor or accept it explicitly with an owner",
  [
    "The project must abandon agile delivery",
    "The score can be ignored because it is subjective",
    "The team should work weekends to compensate",
  ],
  "Low sliders name where agile will struggle so the project responds deliberately — extra structure, tooling or tailored loops — rather than discovering it mid-flight.",
);
bank.mc(
  "Blending and the Agilometer",
  "When should the Agilometer be used on a project?",
  "At start-up and revisited at stage boundaries or when context shifts",
  [
    "Once at initiation, filed with the project mandate",
    "Only when the project is in exception",
    "At project closure as a lessons exercise",
  ],
  "Context moves — contracts tighten, teams change, culture shifts — so a single early reading misses the instrument's point.",
);
bank.mc(
  "Blending and the Agilometer",
  "Which observation most strongly indicates low agile maturity?",
  "Impediments raised at stand-ups are never tracked or removed",
  [
    "Retrospectives regularly produce changes the team adopts",
    "Sprint reviews sometimes reorder the backlog",
    "Estimates are revised as the team learns",
  ],
  "Maturity is closed loops. Inspection without adaptation — impediments vanishing silently — keeps the ritual while killing the engine.",
);

// --- Requirements and releases --------------------------------------------
bank.mc(
  "Requirements and releases",
  "How is detail distributed through a healthy product backlog?",
  "Rich with acceptance criteria at the top, directional one-liners at the bottom",
  [
    "Equally detailed throughout, specified up front",
    "Detailed only for items already completed",
    "Detail is added by the project board at stage gates",
  ],
  "Detail is added just in time: precise for the next sprint, provisional for the next release, directional beyond — because learning rewrites distant items.",
);
bank.mc(
  "Requirements and releases",
  "A stakeholder proposes a new feature mid-project on an agile delivery. What happens first?",
  "It enters the product backlog and is ranked against existing items by value",
  [
    "A formal change request pauses the current sprint",
    "It is refused because sprint scope is fixed forever",
    "It is inserted into the current sprint if room allows",
  ],
  "Change enters through the ranked backlog — the ranking is the control. Mid-sprint insertion breaks the timebox; blanket refusal ignores legitimate priority shifts.",
);
bank.mc(
  "Requirements and releases",
  "On a blended project, which change still requires formal change authority?",
  "A change to board-agreed tolerances or contractual scope baselines",
  [
    "Reordering two backlog items within the sprint scope",
    "Splitting a story during refinement",
    "Moving a Could-have out of this release by priority",
  ],
  "Day-to-day backlog movement inside delegated tolerances is the delegation working; baselines, tolerances and contracts remain board-level change control.",
);
bank.mc(
  "Requirements and releases",
  "Which release qualifies as minimum viable in the agile sense?",
  "A narrow but complete, tested slice delivering real value to pilot users",
  [
    "Half the screens built, none tested, shown for sympathy",
    "The full product released to one friendly customer",
    "A prototype that cannot retain data",
  ],
  "Minimum viable means narrow in scope but complete in quality — definition of done met, usable by real users, generating real feedback.",
);
bank.mc(
  "Requirements and releases",
  "Beyond earlier benefits, what strategic option do frequent releases give a project board?",
  "The option to conclude early with value already delivered",
  [
    "The option to extend the project without approval",
    "The option to defer all testing to closure",
    "The option to fix scope contractually at initiation",
  ],
  "Each complete release banks value, so stopping early leaves something working — an option single-release projects never have.",
);
bank.mc(
  "Requirements and releases",
  "Stakeholders disagree fundamentally about how a new screen should behave. Which technique resolves this cheapest?",
  "A short facilitated workshop with a clickable prototype to react to",
  [
    "A detailed specification circulated for comment",
    "An email thread with screenshots attached",
    "Deferring the decision to the next stage boundary",
  ],
  "High ambiguity wants high-bandwidth channels: everyone in one room reacting to something tangible beats weeks of low-bandwidth documents.",
);
bank.mc(
  "Requirements and releases",
  "How should prototypes and spikes be treated once they have answered their question?",
  "As disposable artefacts, discarded or rebuilt properly",
  [
    "As production code, to save effort",
    "As the release increment for pilot users",
    "As contractual evidence of completion",
  ],
  "Prototypes and spikes are questions made tangible; treating them as solutions converts a communication tool into a liability.",
);

// --- Teams and leadership --------------------------------------------------
bank.mc(
  "Teams and leadership",
  "Which decision belongs to a self-organising delivery team?",
  "The order and technique of tasks inside the agreed sprint scope",
  [
    "Which backlog items enter the next release",
    "The stage cost tolerances",
    "The project-wide definition of done",
  ],
  "Self-organisation owns the how inside set boundaries; release content, tolerances and shared standards come from outside the team.",
);
bank.mc(
  "Teams and leadership",
  "A servant leader's authority comes primarily from:",
  "Trust and competence expressed through service to the team",
  [
    "Line-management position over the developers",
    "Contractual power over suppliers",
    "Board delegation of budget authority",
  ],
  "Servant leadership leads by removing impediments, shielding and coaching — authority earned through service, not a management chart.",
);
bank.mc(
  "Teams and leadership",
  "An impediment needs a decision that exceeds the team's delegated tolerances. What is the correct route?",
  "Escalate through the project manager as an exception",
  [
    "The team decides anyway to keep momentum",
    "Wait for the project closure report",
    "Ask the product owner to absorb it silently",
  ],
  "Team-level blockers resolve inside the team; boundary-level ones travel the PRINCE2 exception route so both loops stay honest.",
);
bank.mc(
  "Teams and leadership",
  "After a release defect reaches users, which response best protects future learning?",
  "Examine what in the system allowed it and adjust, keeping standards fixed",
  [
    "Name the responsible developer in the retrospective record",
    "Skip the retrospective to protect morale",
    "Require individual sign-off on every future task",
  ],
  "No-blame analysis targets causes in the system while the definition of done stays firm; naming individuals teaches hiding instead.",
);
bank.mc(
  "Teams and leadership",
  "Which cultural signal most reliably predicts agile failure on a project?",
  "Green reports consistently produced on projects that are actually in trouble",
  [
    "Teams radiating bad news early and adapting",
    "Retrospectives producing one or two adopted changes",
    "Product owners reordering backlogs after reviews",
  ],
  "Punished bad news becomes hidden bad news: ceremonies continue while information dies, and truth arrives at the boundary as crisis.",
);

// --- Exam technique --------------------------------------------------------
bank.mc(
  "Exam technique",
  "What is the format of the PRINCE2 Agile Foundation paper?",
  "40 multiple-choice questions in 60 minutes, closed book, passing at 60%",
  [
    "68 marks in 150 minutes, open book, passing at 38",
    "50 questions in 150 minutes, open book, passing at 60%",
    "40 questions in 90 minutes, open book, passing at 50%",
  ],
  "The Agile Foundation paper is 40 one-mark multiple-choice questions in one hour, closed book, with a 60% pass mark — 24 correct.",
);

export const agileFoundationMockQuestions = bank.questions;
