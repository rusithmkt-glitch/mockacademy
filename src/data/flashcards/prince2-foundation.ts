export type FlashcardGrade = "know" | "unsure" | "dontknow";

export type Flashcard = {
  id: string;
  front: string;
  back: string;
};

export type FlashcardDeck = {
  slug: string;
  title: string;
  description: string;
  certification: string;
  cards: Flashcard[];
};

const cards: Flashcard[] = [
  {
    id: "pf-001",
    front: "What are the five integrated elements of PRINCE2 7th edition?",
    back: "Principles, People, Practices, Processes, and Project Context.",
  },
  {
    id: "pf-002",
    front:
      "Which PRINCE2 principle ensures that a project is not only justified at its start, but remains justified throughout its lifecycle?",
    back: "Continued business justification",
  },
  {
    id: "pf-003",
    front:
      "What three connected questions are used in PRINCE2 to express continued business justification?",
    back: "Is the project desirable, viable, and achievable?",
  },
  {
    id: "pf-004",
    front:
      "How does PRINCE2 define 'desirable' in the context of business justification?",
    back: "The assessment of whether the investment is worth making when balancing expected benefits against costs, adverse consequences, and risks.",
  },
  {
    id: "pf-005",
    front: "How does PRINCE2 define 'viable' in project justification?",
    back: "Whether the project products can practically be delivered with appropriate capability and resources.",
  },
  {
    id: "pf-006",
    front: "How does PRINCE2 define 'achievable' in project justification?",
    back: "Whether the target outcomes can be successfully delivered and the intended benefits actually realised.",
  },
  {
    id: "pf-007",
    front:
      "What is the minimum number of management stages required in a PRINCE2 project?",
    back: "At least two management stages: an initiation stage and at least one subsequent delivery stage.",
  },
  {
    id: "pf-008",
    front: "What is a 'management stage' in PRINCE2?",
    back: "A discrete, sequential section of a project managed by the project manager on behalf of the project board, at the end of which the board reviews progress and decides whether to authorise continuation.",
  },
  {
    id: "pf-009",
    front:
      "Which principle governs the delegation of authority by setting permissible performance limits before escalation is required?",
    back: "Manage by exception",
  },
  {
    id: "pf-010",
    front:
      "What are the six aspects of project performance for which tolerances are set?",
    back: "Time, Cost, Quality, Scope, Benefits, and Risk.",
  },
  {
    id: "pf-011",
    front: "In PRINCE2, what is an 'exception'?",
    back: "A forecast or actual situation where a planned target will exceed the agreed tolerance levels, requiring escalation to the next higher level of management.",
  },
  {
    id: "pf-012",
    front:
      "What is the distinction between a variance and an exception in PRINCE2?",
    back: "A variance is any difference between planned and actual performance, whereas an exception is a variance that exceeds or is forecast to exceed agreed tolerances.",
  },
  {
    id: "pf-013",
    front:
      "Which PRINCE2 principle mandates that a project must be output-oriented rather than activity-oriented?",
    back: "Focus on products",
  },
  {
    id: "pf-014",
    front: "What is the PRINCE2 definition of a 'product'?",
    back: "An input or output, whether tangible or intangible, that can be described in advance, created, and tested.",
  },
  {
    id: "pf-015",
    front: "What are the two primary types of products defined in PRINCE2?",
    back: "Management products and Specialist products.",
  },
  {
    id: "pf-016",
    front: "How do specialist products differ from management products?",
    back: "Specialist products are the specific outputs that form the final deliverable (e.g. software, buildings), while management products are created solely to direct, manage, and support the project.",
  },
  {
    id: "pf-017",
    front:
      "Which principle emphasises that PRINCE2 must be adapted to match a project's size, environment, complexity, risk, and capability?",
    back: "Tailor to suit the project",
  },
  {
    id: "pf-018",
    front: "What aspects of PRINCE2 can be tailored?",
    back: "Processes, themes/practices, roles, management products, and terminology.",
  },
  {
    id: "pf-019",
    front:
      "What elements of PRINCE2 cannot be omitted if a project claims to be a PRINCE2 project?",
    back: "The PRINCE2 principles (all seven must be applied, along with meeting the minimum requirements of the themes/practices).",
  },
  {
    id: "pf-020",
    front:
      "What are the three principal project interest groups that must be represented on the Project Board?",
    back: "Business, User, and Supplier.",
  },
  {
    id: "pf-021",
    front:
      "Which Project Board role holds ultimate accountability for the success of the project?",
    back: "The Executive",
  },
  {
    id: "pf-022",
    front: "What is the primary responsibility of the Senior User role?",
    back: "To represent user interests, specify user requirements, and ensure that project products deliver the expected benefits.",
  },
  {
    id: "pf-023",
    front: "What is the primary responsibility of the Senior Supplier role?",
    back: "To represent supplier interests, advise on technical feasibility, and commit supplier resources to deliver the specialist products.",
  },
  {
    id: "pf-024",
    front:
      "What are the four management levels in a PRINCE2 project management structure?",
    back: "1. Corporate, programme management or customer\n2. Directing (Project Board)\n3. Managing (Project Manager)\n4. Delivering (Team Manager)",
  },
  {
    id: "pf-025",
    front:
      "Why can the Project Manager role not be shared between multiple people?",
    back: "Because PRINCE2 requires a single focus for the day-to-day management of the project to ensure clear accountability.",
  },
  {
    id: "pf-026",
    front:
      "What rule governs combining the Executive and Project Manager roles?",
    back: "They must remain separate individuals; the Executive and Project Manager roles can never be combined.",
  },
  {
    id: "pf-027",
    front: "What is Project Assurance in PRINCE2?",
    back: "The Project Board's responsibility to independently assure itself that the project is being conducted correctly across business, user, and supplier interests.",
  },
  {
    id: "pf-028",
    front:
      "Why must Project Assurance roles be independent of the Project Manager?",
    back: "To maintain an objective, unbiased assessment of project performance and products on behalf of the Project Board.",
  },
  {
    id: "pf-029",
    front:
      "What is the difference between Quality Assurance and Project Assurance?",
    back: "Quality Assurance is external to the project and ensures compliance with corporate/programme standards. Project Assurance is internal to the project board and checks day-to-day project performance.",
  },
  {
    id: "pf-030",
    front: "What is the role of the Change Authority?",
    back: "A delegated entity (person or group) authorised by the Project Board to consider and approve requests for change or off-specifications within agreed limits.",
  },
  {
    id: "pf-031",
    front: "What is Project Support responsible for?",
    back: "Providing administrative services, tool support, record-keeping, and advice on project management tools to the Project Manager and Team Managers.",
  },
  {
    id: "pf-032",
    front:
      "What happens if no individual is allocated to the Team Manager role?",
    back: "The Project Manager directly manages specialist team members and takes on the team management responsibilities.",
  },
  {
    id: "pf-033",
    front:
      "What happens if no individual is allocated to the Project Support role?",
    back: "The Project Manager performs the Project Support responsibilities.",
  },
  {
    id: "pf-034",
    front:
      "What is the difference between an 'output', an 'outcome', and a 'benefit'?",
    back: "- Output: A specialist product handed over to users.\n- Outcome: The result of change resulting from using outputs.\n- Benefit: The measurable improvement resulting from an outcome.",
  },
  {
    id: "pf-035",
    front:
      "Which baseline management product documents the business justification for a project?",
    back: "The Business Case",
  },
  {
    id: "pf-036",
    front: "What is the purpose of the Benefits Management Approach?",
    back: "To define the benefits management actions and reviews needed to ensure project outcomes are achieved and benefits are measured and realised.",
  },
  {
    id: "pf-037",
    front:
      "Who maintains and executes the Benefits Management Approach post-project?",
    back: "Corporate, programme management, or the customer.",
  },
  {
    id: "pf-038",
    front:
      "What product-based planning technique hierarchy illustrates all deliverables required under a plan?",
    back: "Product Breakdown Structure (PBS)",
  },
  {
    id: "pf-039",
    front: "What are the three core levels of plan defined in PRINCE2?",
    back: "Project Plan, Stage Plan, and Team Plan.",
  },
  {
    id: "pf-040",
    front: "What is an Exception Plan in PRINCE2?",
    back: "A plan created to replace an existing Stage Plan or Project Plan that is forecast to exceed agreed tolerances.",
  },
  {
    id: "pf-041",
    front: "Are Exception Plans created for Team Plans?",
    back: "No, Exception Plans are not created for Team Plans. Work package deviations are escalated directly to the Project Manager.",
  },
  {
    id: "pf-042",
    front: "What is a Work Package in PRINCE2?",
    back: "A set of information relevant to the creation of one or more products, containing product descriptions, work instructions, constraints, and agreed tolerances.",
  },
  {
    id: "pf-043",
    front:
      "Which process establishes the operational link between the Project Manager and the Team Manager(s)?",
    back: "Managing Product Delivery (MPD)",
  },
  {
    id: "pf-044",
    front:
      "What management product specifies a product's purpose, composition, derivation, quality criteria, and checking methods?",
    back: "Product Description",
  },
  {
    id: "pf-045",
    front: "What is the Project Product Description?",
    back: "A high-level description of the main output of the overall project, created during Starting up a Project, detailing customer quality expectations and acceptance criteria.",
  },
  {
    id: "pf-046",
    front:
      "What is the difference between Quality Control and Quality Planning?",
    back: "Quality Planning defines quality standards, criteria, and methods in advance. Quality Control executes quality checks, inspections, and reviews during production.",
  },
  {
    id: "pf-047",
    front: "What is the purpose of the Risk Management Approach?",
    back: "To define the specific risk management procedures, techniques, standards, and responsibilities to be applied throughout the project lifecycle.",
  },
  {
    id: "pf-048",
    front:
      "What dynamic management record is used to log identified threats and opportunities along with their analysis and status?",
    back: "The Risk Register",
  },
  {
    id: "pf-049",
    front: "In PRINCE2 risk management, what is 'risk exposure'?",
    back: "The overall extent of risk facing the project at a given point in time, evaluated by combining probability and impact across identified risks.",
  },
  {
    id: "pf-050",
    front: "What are the three broad types of issues recognised in PRINCE2?",
    back: "1. Request for Change (RFC)\n2. Off-specification\n3. Problem / Concern",
  },
  {
    id: "pf-051",
    front: "What is an 'off-specification' in PRINCE2?",
    back: "Something that should be provided by the project but is currently not provided, or a forecast failure to satisfy a specified requirement or product quality criterion.",
  },
  {
    id: "pf-052",
    front: "What is a 'concession' in change control?",
    back: "An authorised decision by the Project Board to accept a product that departs from its specified quality requirements or requirements baseline without requiring immediate repair.",
  },
  {
    id: "pf-053",
    front: "What dynamic record lists all formal issues raised during the project?",
    back: "The Issue Register",
  },
  {
    id: "pf-054",
    front: "What is a Project Baseline?",
    back: "The reference set of current approved versions of management products and specialist products that are subject to formal change control.",
  },
  {
    id: "pf-055",
    front:
      "Which process covers pre-project activities to verify whether a project is worthwhile and viable before initiation?",
    back: "Starting up a Project (SU)",
  },
  {
    id: "pf-056",
    front: "What trigger initiates the Starting up a Project process?",
    back: "The Project Mandate (provided by corporate, programme management, or customer).",
  },
  {
    id: "pf-057",
    front:
      "What two core management products are output from Starting up a Project to gain initiation authorisation?",
    back: "The Project Brief and the Stage Plan for the initiation stage.",
  },
  {
    id: "pf-058",
    front:
      "Which process spans the entire project lifecycle from pre-project to final closure, enabling the Project Board to retain overall governance?",
    back: "Directing a Project (DP)",
  },
  {
    id: "pf-059",
    front: "Which process is owned solely by the Project Board?",
    back: "Directing a Project (DP)",
  },
  {
    id: "pf-060",
    front: "What is the primary objective of the Initiating a Project (IP) process?",
    back: "To establish solid management foundations, agree project approaches, assemble the PID, refine the Business Case, and enable authorisation to proceed.",
  },
  {
    id: "pf-061",
    front:
      "What composite baseline product is assembled during the Initiating a Project process?",
    back: "Project Initiation Documentation (PID)",
  },
  {
    id: "pf-062",
    front:
      "Which process handles the day-to-day management of an authorised management stage by the Project Manager?",
    back: "Controlling a Stage (CS)",
  },
  {
    id: "pf-063",
    front:
      "What progress report does the Team Manager send to the Project Manager during work package execution?",
    back: "Checkpoint Report",
  },
  {
    id: "pf-064",
    front:
      "What regular time-driven progress report does the Project Manager provide to the Project Board?",
    back: "Highlight Report",
  },
  {
    id: "pf-065",
    front:
      "What report is produced by the Project Manager to inform the board when a stage plan is forecast to exceed tolerance?",
    back: "Exception Report",
  },
  {
    id: "pf-066",
    front:
      "Which process provides the Project Board with information to review stage completion, approve the next Stage Plan, and verify continued justification?",
    back: "Managing a Stage Boundary (SB)",
  },
  {
    id: "pf-067",
    front: "When is the Managing a Stage Boundary process executed?",
    back: "At, or close to, the end of each management stage (except the final stage), or when preparing an Exception Plan in response to an escalated exception.",
  },
  {
    id: "pf-068",
    front:
      "If a project consists of only one initiation stage and one delivery stage, is an End Stage Report needed at the end of the delivery stage?",
    back: "No. The end of the sole delivery stage is the end of the project, so its content is covered in the End Project Report produced in Closing a Project.",
  },
  {
    id: "pf-069",
    front:
      "Which process prepares the project for an orderly end or handles premature closure upon request?",
    back: "Closing a Project (CP)",
  },
  {
    id: "pf-070",
    front:
      "Does Closing a Project take place in a separate management stage called 'closure'?",
    back: "No, Closing a Project normally takes place towards the end of the final management stage.",
  },
  {
    id: "pf-071",
    front: "Who formally authorises project closure?",
    back: "The Project Board (via the Directing a Project process).",
  },
  {
    id: "pf-072",
    front: "What action must be taken if a project is closed prematurely?",
    back: "Work in progress must not be abandoned; any value created to date must be salvaged, and open gaps or issues must be escalated to corporate/programme management.",
  },
  {
    id: "pf-073",
    front:
      "What management report provides the Project Board with the necessary performance information to evaluate the project and authorise closure?",
    back: "End Project Report",
  },
  {
    id: "pf-074",
    front:
      "What are the three main types of management products categorised by their dynamic nature?",
    back: "Baselines, Records, and Reports.",
  },
  {
    id: "pf-075",
    front:
      "What are the two informal repositories managed directly by the Project Manager that do not require Project Board agreement on format?",
    back: "The Daily Log and the Lessons Log.",
  },
  {
    id: "pf-076",
    front: "What is the primary function of the Daily Log?",
    back: "To record informal issues, commitments, operational observations, or actions that are not captured in other project registers.",
  },
  {
    id: "pf-077",
    front:
      "What management product details communication requirements, frequencies, and target stakeholder groups?",
    back: "Communication Management Approach",
  },
  {
    id: "pf-078",
    front:
      "What management product documents the status of physical products, including configuration details?",
    back: "Product Status Account",
  },
  {
    id: "pf-079",
    front:
      "What is 'fail fast' in an Agile project environment governed by PRINCE2?",
    back: "The use of short timeboxes/sprints and management control points to rapidly detect failing products or assumptions, reducing wasted resources.",
  },
  {
    id: "pf-080",
    front:
      "Does a delivery team's completion of an Agile sprint automatically authorise the next management stage?",
    back: "No. Sprints or iterations belong to delivery steps; management stage authorisation remains the exclusive responsibility of the Project Board.",
  },
  {
    id: "pf-081",
    front:
      "What maturity model framework is referenced in PRINCE2 for assessing organisational project management maturity on a 5-point scale?",
    back: "P3M3 (Portfolio, Programme and Project Management Maturity Model).",
  },
  {
    id: "pf-082",
    front:
      "At what P3M3 maturity level does an organisation consistently deploy a defined project management method like PRINCE2 across all projects?",
    back: "Level 3 (Defined process)",
  },
  {
    id: "pf-083",
    front:
      "What progress control curve graphs cumulative actual costs or effort against planned targets to detect overspend?",
    back: "S-curve",
  },
  {
    id: "pf-084",
    front: "What is an OGC Gateway Review?",
    back: "An independent peer review carried out at key project decision points to provide additional assurance on whether the project is likely to meet its objectives.",
  },
  {
    id: "pf-085",
    front:
      "What three categories of project work are considered outside the explicit scope of PRINCE2?",
    back: "1. Specialist aspects (industry-specific activities/models)\n2. Detailed techniques (e.g. Critical Path Analysis, Earned Value Analysis)\n3. Leadership capability (interpersonal/motivational skills)",
  },
  {
    id: "pf-086",
    front:
      "What project management structure level sits directly above the Project Management Team?",
    back: "Corporate, programme management, or the customer.",
  },
  {
    id: "pf-087",
    front:
      "If a forecast deviation exceeds project-level tolerances, to whom must the Project Board escalate the issue?",
    back: "Corporate, programme management, or the customer.",
  },
  {
    id: "pf-088",
    front:
      "If a forecast deviation exceeds work-package-level tolerances, to whom must the Team Manager escalate the issue?",
    back: "To the Project Manager (by raising an issue).",
  },
  {
    id: "pf-089",
    front:
      "What is the distinction between technical completion and preparation for organisational adoption?",
    back: "Technical completion means products pass quality tests; organisational adoption ensures operational teams are trained, willing, and able to work with the changes to realise benefits.",
  },
];

export const prince2FoundationFlashcards: FlashcardDeck = {
  slug: "prince2-foundation",
  title: "PRINCE2 Foundation Flashcards",
  description:
    "89 question-and-answer cards covering the full PRINCE2 7th edition Foundation syllabus: principles, people, practices, processes and project context. Flip each card, grade yourself honestly, and missed cards come back until you know them.",
  certification: "PRINCE2",
  cards,
};

export const flashcardDecks: FlashcardDeck[] = [prince2FoundationFlashcards];

export function getFlashcardDeckBySlug(slug: string): FlashcardDeck | null {
  return flashcardDecks.find((deck) => deck.slug === slug) ?? null;
}
