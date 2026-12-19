import { createBank } from "./build";

export const itilFoundationTopicModules = {
  "Key concepts": "itil-key-concepts",
  "Four dimensions": "itil-four-dimensions",
  "Lifecycle and value streams": "itil-lifecycle",
  "Guiding principles": "itil-guiding-principles",
  "Value system and governance": "itil-value-system",
  "Management practices": "itil-practices",
  "Continual improvement": "itil-continual-improvement",
  "AI and other frameworks": "itil-ai-and-frameworks",
} as const;

const { mc, two, questions } = createBank("itil5", itilFoundationTopicModules);

// Key concepts (26)
mc(
  "Key concepts",
  "Which statement best describes a service?",
  "A means of enabling value co-creation by facilitating outcomes customers want, without them managing specific costs and risks",
  [
    "A set of technical components that a provider installs and then hands over for the customer to run",
    "A contract that transfers every cost and risk of an activity from the customer to the provider",
    "A configuration of resources kept internal to the provider and never seen by the consumer",
  ],
  "A service enables value co-creation: it helps the customer achieve outcomes while the provider takes on certain costs and risks. Fern & Flour's online ordering service lets customers get fresh bread delivered without managing ovens, drivers or payment systems themselves.",
);
mc(
  "Key concepts",
  "What does ITIL mean by 'value'?",
  "The perceived benefits, usefulness and importance of something",
  [
    "The price a customer pays for a service offering",
    "The total cost of the resources used to deliver a service",
    "The number of outputs a team produces in a period",
  ],
  "Value is perceived by stakeholders: it is about benefits, usefulness and importance, not price or volume of work. Two customers can value the same service differently.",
);
mc(
  "Key concepts",
  "Fern & Flour's IT team installs a new label printer in the bakery. Staff can now print allergen labels in seconds, so fewer orders go out mislabelled. Which is the OUTCOME?",
  "Fewer orders go out mislabelled",
  [
    "The label printer is installed",
    "The printer driver is configured",
    "A test label is printed",
  ],
  "An output is a deliverable of an activity, such as an installed printer. An outcome is the result for a stakeholder that the output enables — here, fewer mislabelled orders.",
);
mc(
  "Key concepts",
  "Which is an OUTPUT rather than an outcome?",
  "A new delivery-slot booking page published on the website",
  [
    "Customers spend less time arranging deliveries",
    "The bakery receives fewer phone calls about delivery times",
    "Regular customers feel more confident ordering online",
  ],
  "An output is a tangible or intangible deliverable of an activity, such as a published web page. The other options are results for stakeholders that the page helps to bring about, so they are outcomes.",
);
mc(
  "Key concepts",
  "What does the utility of a service describe?",
  "The functionality it offers to meet a particular need — what the service does",
  [
    "The assurance that it will meet agreed requirements — how well it performs",
    "The amount of money spent on the resources it uses",
    "The contract terms agreed between consumer and provider",
  ],
  "Utility is the functionality that meets a need, often summarised as 'fit for purpose'. Warranty is the assurance that the service meets agreed requirements, such as availability and security — 'fit for use'.",
);
mc(
  "Key concepts",
  "The Fern & Flour app lets customers reorder their usual loaves. It is available 99.9% of the time and payment details are kept secure. What do availability and security relate to?",
  "Warranty",
  ["Utility", "Outputs", "Sponsorship"],
  "Warranty is the assurance that a product or service will meet agreed requirements, typically covering availability, capacity, security and continuity. The reorder feature itself is utility.",
);
two(
  "Key concepts",
  "Which two statements about utility and warranty are correct?",
  [
    "A service needs both utility and warranty to create value",
    "Warranty describes what a service does for the customer",
    "Utility is often summarised as 'fit for purpose'",
    "A service with good warranty does not need any utility",
  ],
  [1, 3],
  "Value depends on both: a service must do the right thing (utility, fit for purpose) and do it reliably and securely (warranty, fit for use). Statement 2 describes utility, not warranty, and statement 4 is wrong because reliable delivery of nothing useful creates no value.",
);
mc(
  "Key concepts",
  "Who, in ITIL terms, defines the requirements for a service and takes responsibility for the outcomes of consuming it?",
  "The customer",
  ["The user", "The sponsor", "The supplier"],
  "The customer defines requirements and owns the outcomes of service consumption. The user uses the service, and the sponsor authorises the budget. One person may hold more than one of these roles.",
);
mc(
  "Key concepts",
  "Fern & Flour subscribes to a cloud stock-control service. The finance director approves the budget, the operations manager sets the requirements and the bakery staff use it daily. Which role does the finance director hold?",
  "Sponsor",
  ["Customer", "User", "Service owner"],
  "The sponsor authorises the budget for service consumption. The operations manager, who defines requirements and owns the outcomes, is the customer, and the bakery staff are users.",
);
mc(
  "Key concepts",
  "Which statement about customers, users and sponsors is correct?",
  "One person can be the customer, user and sponsor of the same service",
  [
    "The three roles must always be held by different people",
    "Only a sponsor can raise a request for a service",
    "Users always define the requirements for a service",
  ],
  "The roles are distinct but can overlap. A sole trader buying an accounting app may be customer, user and sponsor at once.",
);
mc(
  "Key concepts",
  "What is a service offering?",
  "A description of one or more services designed to address the needs of a target consumer group",
  [
    "A formal agreement on the minimum service levels a supplier must hit",
    "The full set of resources a provider owns, whether or not they are offered",
    "A one-off discount that encourages customers to try a new service",
  ],
  "A service offering describes one or more services for a target consumer group. It can include goods, access to resources and service actions.",
);
mc(
  "Key concepts",
  "Fern & Flour offers a wholesale package to local cafés: weekly bread deliveries, access to an online ordering portal and a phone line for urgent changes. Which element is a SERVICE ACTION?",
  "Handling urgent order changes over the phone line",
  [
    "The loaves delivered each week",
    "Access to the online ordering portal",
    "The café's own coffee machine",
  ],
  "A service offering may include goods (ownership transfers, like the loaves), access to resources (like the portal) and service actions (activities performed by the provider, like handling urgent changes). The café's coffee machine is not part of the offering.",
);
mc(
  "Key concepts",
  "Which is NOT one of the elements a service offering may include?",
  "The consumer's own internal staff",
  ["Goods", "Access to resources", "Service actions"],
  "Service offerings can include goods, access to resources and service actions. The consumer's own staff belong to the consumer, not to the provider's offering.",
);
mc(
  "Key concepts",
  "What is a service relationship?",
  "A cooperation between a service provider and a service consumer",
  [
    "A legal contract that fixes the price of a service for its lifetime",
    "A reporting line between the service desk and the IT director",
    "A list of every user who has access to a service",
  ],
  "A service relationship is a cooperation between provider and consumer. It includes service provision, service consumption and service relationship management.",
);
two(
  "Key concepts",
  "Which two are activities within a service relationship?",
  [
    "Service provision",
    "Service consumption",
    "Service retirement auditing",
    "Supplier tendering",
  ],
  [1, 2],
  "Service relationships include service provision (activities the provider performs), service consumption (activities the consumer performs) and service relationship management (joint activities that keep the relationship working).",
);
mc(
  "Key concepts",
  "Fern & Flour uses a payment provider for its online shop. The payment provider in turn relies on a cloud hosting company. What does this illustrate?",
  "An organisation can be a service provider in one relationship and a service consumer in another",
  [
    "The bakery is responsible for managing the hosting company's servers",
    "Service relationships always involve exactly two organisations and no others",
    "The hosting company becomes Fern & Flour's customer",
  ],
  "Service relationships form networks. The payment provider is a provider to Fern & Flour and a consumer of the hosting company's services.",
);
mc(
  "Key concepts",
  "Complete the sentence: A product is a configuration of an organisation's _______ designed to offer value for a consumer.",
  "resources",
  ["contracts", "customers", "outcomes"],
  "A product is a configuration of an organisation's resources designed to offer value for a consumer. Services are based on one or more products.",
);
mc(
  "Key concepts",
  "Why does ITIL say that services remove specific costs and risks from the consumer?",
  "The consumer no longer has to manage certain resources directly, though they may take on new costs and risks",
  [
    "The consumer pays nothing and carries no risk at all",
    "All risks move permanently to the provider once a contract is signed",
    "Costs disappear entirely because services are shared",
  ],
  "A service takes some costs and risks away from the consumer, such as owning and maintaining delivery vans, but may impose others, such as subscription fees or dependency on the provider. Value depends on the balance.",
);
mc(
  "Key concepts",
  "Fern & Flour moves its till system to a cloud service. Which is a risk the bakery may now TAKE ON?",
  "Losing sales if its internet connection fails",
  [
    "Having to replace the provider's server hardware",
    "Patching the provider's database software",
    "Recruiting the provider's support engineers",
  ],
  "The cloud service removes the risks of running hardware and software, but introduces new ones, such as dependency on connectivity. Consumers should weigh the risks removed against those imposed.",
);
mc(
  "Key concepts",
  "What is meant by 'value co-creation'?",
  "Value is created jointly through active collaboration between providers and consumers",
  [
    "Value is created by the provider alone and delivered to a passive consumer",
    "Two providers jointly agree the price of a service",
    "The consumer creates value without any involvement from the provider",
  ],
  "ITIL sees value as co-created. The consumer's involvement — giving feedback, providing information, using the service well — shapes the value they receive.",
);
mc(
  "Key concepts",
  "Which term describes a person or group with its own functions, responsibilities, authorities and relationships to achieve its objectives?",
  "Organisation",
  ["Value stream", "Service offering", "Sponsor"],
  "ITIL defines an organisation in this broad way. It can range from one person, such as a sole trader, to a large multinational.",
);
mc(
  "Key concepts",
  "What does ITIL Foundation (Version 5) describe as its main scope?",
  "Digital product and service management",
  [
    "Hardware procurement only",
    "Project management for construction",
    "Financial auditing of IT departments",
  ],
  "ITIL Version 5 broadens its focus from IT service management to digital product and service management, with an emphasis on digital experience and AI.",
);
mc(
  "Key concepts",
  "Why does ITIL emphasise digital experience?",
  "Value is judged by how stakeholders experience products and services, not only by technical performance",
  [
    "Digital experience replaces the need to measure warranty",
    "Only external customers have experiences worth considering",
    "Experience matters only for services sold online",
  ],
  "Customers, users and staff judge value through their experience. A fast website that confuses customers still creates a poor experience, so experience must be designed and measured alongside technical targets.",
);
mc(
  "Key concepts",
  "Which statement about service consumers is correct?",
  "Consumers can be internal, such as another department, or external, such as members of the public",
  [
    "Consumers must always be external paying customers",
    "Internal departments cannot be service consumers",
    "A consumer must hold the customer, user and sponsor roles at once",
  ],
  "A consumer is anyone receiving services. Fern & Flour's kitchen team consumes services from its own IT support just as online shoppers consume the ordering service.",
);
two(
  "Key concepts",
  "Which two statements describe outcomes?",
  [
    "Customers receive their orders before 8 am",
    "A new route-planning app is configured",
    "Delivery drivers spend less time in traffic",
    "A firmware update is applied to the delivery vans' trackers",
  ],
  [1, 3],
  "Outcomes are results for stakeholders. Statements 2 and 4 are outputs — deliverables of activities that may help bring about those outcomes.",
);
mc(
  "Key concepts",
  "Which statement about value is correct?",
  "Different stakeholders may perceive the value of the same service differently",
  [
    "Value is fixed by the provider when the service is designed",
    "Value can always be expressed as a single financial figure",
    "Value is only experienced by the sponsor who pays",
  ],
  "Value is subjective. Fern & Flour's owners may value online ordering for revenue, while customers value convenience and staff value fewer phone calls.",
);

// Four dimensions (11)
mc(
  "Four dimensions",
  "Which is NOT one of the four dimensions of service management?",
  "Governance and compliance",
  [
    "Organisations and people",
    "Information and technology",
    "Partners and suppliers",
  ],
  "The four dimensions are organisations and people; information and technology; partners and suppliers; and value streams and processes. Governance is part of the value system, not a dimension.",
);
mc(
  "Four dimensions",
  "Why should all four dimensions be considered for every product and service?",
  "Ignoring any one of them can leave the service unable to deliver value",
  [
    "Each dimension is owned by a separate department that signs off the service",
    "Regulators require a report on each dimension every year",
    "Only one dimension can be active at a time, so each must be planned separately",
  ],
  "The dimensions give a holistic view. A brilliant new ordering system fails if staff are not trained (organisations and people) or the courier contract cannot support it (partners and suppliers).",
);
mc(
  "Four dimensions",
  "Fern & Flour launches a new online ordering system but forgets to train the shop staff, who cannot answer customer questions. Which dimension was neglected?",
  "Organisations and people",
  [
    "Information and technology",
    "Partners and suppliers",
    "Value streams and processes",
  ],
  "Organisations and people covers culture, roles, skills and competencies. The technology worked, but the people delivering the service were not ready.",
);
mc(
  "Four dimensions",
  "Which dimension covers the bakery's decision to use an external courier rather than its own vans?",
  "Partners and suppliers",
  [
    "Organisations and people",
    "Information and technology",
    "Value streams and processes",
  ],
  "Partners and suppliers covers relationships with other organisations involved in designing, delivering and supporting services, including sourcing decisions such as using a courier.",
);
mc(
  "Four dimensions",
  "Which question is most relevant to the information and technology dimension?",
  "What data does the service hold, and how is it secured?",
  [
    "Which teams are accountable for the service?",
    "Which supplier contracts support the service?",
    "In what order are the activities performed?",
  ],
  "Information and technology covers the information and knowledge needed to manage services and the technologies that support them, including security and data management.",
);
mc(
  "Four dimensions",
  "The sequence of steps from a customer placing an online order to receiving their loaves belongs mainly to which dimension?",
  "Value streams and processes",
  [
    "Organisations and people",
    "Information and technology",
    "Partners and suppliers",
  ],
  "Value streams and processes covers how the organisation's activities are combined and coordinated to create value, including the steps from demand to delivery.",
);
mc(
  "Four dimensions",
  "What does ITIL call the influences outside the organisation's control that affect all four dimensions?",
  "External factors",
  ["Guiding principles", "Service offerings", "Lifecycle activities"],
  "External factors include political, economic, social, technological, legal and environmental influences. For example, new food labelling law affects the bakery's people, technology, suppliers and processes.",
);
mc(
  "Four dimensions",
  "New UK rules on allergen labelling require Fern & Flour to change its product data, retrain staff and update its packaging supplier contract. What does this show?",
  "An external factor can affect several dimensions at once",
  [
    "Legal changes only affect the information and technology dimension",
    "External factors replace the need for the four dimensions",
    "Only the partners and suppliers dimension responds to regulation",
  ],
  "External factors such as legislation constrain and influence all four dimensions, which is why changes must be assessed holistically.",
);
two(
  "Four dimensions",
  "Which two are concerns of the organisations and people dimension?",
  [
    "Organisational culture",
    "Roles and responsibilities",
    "Database encryption",
    "Courier contract terms",
  ],
  [1, 2],
  "Organisations and people covers culture, structures, roles, responsibilities, skills and competencies. Encryption sits within information and technology, and contract terms within partners and suppliers.",
);
mc(
  "Four dimensions",
  "Which consideration belongs to the partners and suppliers dimension?",
  "Deciding whether to build an in-house delivery app or buy one from a supplier",
  [
    "Mapping the steps a customer takes to place an order",
    "Choosing which staff need training on the new app",
    "Deciding how customer data in the app is backed up",
  ],
  "Sourcing strategy — whether to build in-house or use partners — is a partners and suppliers concern. Factors include strategic focus, culture, resource scarcity, cost and regulatory constraints.",
);
mc(
  "Four dimensions",
  "Fern & Flour's head baker says the new recipe-management system is fine because 'the software works'. Which response best reflects the four dimensions?",
  "Also check the people, suppliers and workflows involved, not just the software",
  [
    "Agree, because technology is the only dimension that matters for software",
    "Ask the supplier to take responsibility for every dimension",
    "Wait for an external factor to reveal any problems",
  ],
  "The four dimensions guard against focusing on technology alone. Value depends on people, partners, processes and technology working together.",
);

// Lifecycle and value streams (15)
mc(
  "Lifecycle and value streams",
  "Which is NOT one of the eight product and service lifecycle activities in ITIL Version 5?",
  "Improve",
  ["Discover", "Acquire", "Transition"],
  "The eight lifecycle activities are Discover, Design, Acquire, Build, Transition, Operate, Deliver and Support. 'Improve' was a value chain activity in ITIL 4; in Version 5 improvement is handled through continual improvement across the value system.",
);
mc(
  "Lifecycle and value streams",
  "How many product and service lifecycle activities does ITIL Version 5 describe?",
  "Eight",
  ["Four", "Six", "Seven"],
  "ITIL Version 5 describes eight lifecycle activities: Discover, Design, Acquire, Build, Transition, Operate, Deliver and Support. ITIL 4's value chain had six activities.",
);
mc(
  "Lifecycle and value streams",
  "Which statement about the lifecycle activities is correct?",
  "They can be combined in different sequences to form value streams",
  [
    "They must always be performed in the order listed, once each",
    "Each activity belongs to a single team and cannot be shared",
    "They apply only to brand-new products, not changes to existing ones",
  ],
  "The lifecycle activities are not a fixed sequence. Organisations combine them, repeatedly if needed, into value streams that respond to particular types of demand.",
);
mc(
  "Lifecycle and value streams",
  "What is a value stream?",
  "A series of steps an organisation takes to create and deliver products and services to consumers",
  [
    "A financial forecast of the revenue a service will earn",
    "A list of every product an organisation has retired",
    "A single team responsible for all lifecycle activities",
  ],
  "A value stream is the series of steps an organisation undertakes to create and deliver products and services. Each value stream combines lifecycle activities and practices in a way that suits a particular demand.",
);
mc(
  "Lifecycle and value streams",
  "Fern & Flour wants to understand whether local cafés would use a subscription for daily bread deliveries before building anything. Which lifecycle activity is this?",
  "Discover",
  ["Operate", "Transition", "Support"],
  "Discover is about understanding needs, opportunities and the context in which a product or service could create value, before committing to design or build.",
);
mc(
  "Lifecycle and value streams",
  "Fern & Flour signs a contract with a software vendor for a ready-made loyalty app instead of writing its own. Which lifecycle activity does this most clearly represent?",
  "Acquire",
  ["Build", "Discover", "Deliver"],
  "Acquire covers obtaining components, products or services from suppliers or partners. Build would apply if the bakery's own team created the app.",
);
mc(
  "Lifecycle and value streams",
  "Moving a newly built online menu from testing into live use for customers is mainly which lifecycle activity?",
  "Transition",
  ["Discover", "Acquire", "Support"],
  "Transition covers moving new or changed products and services into live use, including deployment and release, while managing risk to existing services.",
);
mc(
  "Lifecycle and value streams",
  "A customer cannot log into the Fern & Flour app and contacts the help line, which resolves the problem. Which lifecycle activity is this?",
  "Support",
  ["Design", "Acquire", "Discover"],
  "Support covers helping users when they have issues, questions or requests while using products and services.",
);
mc(
  "Lifecycle and value streams",
  "Which activity is mainly concerned with keeping the technology and components behind a live service running day to day?",
  "Operate",
  ["Discover", "Design", "Acquire"],
  "Operate covers running and maintaining the components behind live services, such as monitoring servers and keeping systems healthy, so that the service can be delivered.",
);
mc(
  "Lifecycle and value streams",
  "Fern & Flour's team sketches the screens and customer journey for a new click-and-collect feature before any development starts. Which lifecycle activity is this?",
  "Design",
  ["Transition", "Operate", "Support"],
  "Design shapes products and services and the experience they offer, including journeys, interfaces and the components needed, before they are built or acquired.",
);
mc(
  "Lifecycle and value streams",
  "Which set lists ITIL 4 service value chain activities rather than ITIL Version 5 lifecycle activities?",
  "Plan, Improve, Engage",
  [
    "Discover, Design, Acquire",
    "Build, Transition, Operate",
    "Deliver, Support, Discover",
  ],
  "Plan, Improve and Engage are ITIL 4 value chain activities. ITIL Version 5 replaces the six-activity value chain with eight lifecycle activities: Discover, Design, Acquire, Build, Transition, Operate, Deliver and Support.",
);
two(
  "Lifecycle and value streams",
  "Which two statements about value streams are correct?",
  [
    "An organisation can have many value streams for different types of demand",
    "A value stream must include every lifecycle activity exactly once",
    "Value streams can be mapped to find delays and waste",
    "Value streams are designed by suppliers, not by the organisation",
  ],
  [1, 3],
  "Organisations design several value streams — for example one for new features and one for user support — and map them to remove delays and waste. A value stream uses only the activities it needs, possibly more than once.",
);
mc(
  "Lifecycle and value streams",
  "A customer reports a bug in the ordering app. The fix is built, tested and released. Which sequence of lifecycle activities is involved?",
  "Support, Build, Transition",
  [
    "Discover, Acquire, Support",
    "Operate, Discover, Acquire",
    "Design, Discover, Deliver",
  ],
  "The report is handled through Support, the fix is created in Build and moved into live use through Transition. This shows the activities combining into a value stream for fixing a defect.",
);
mc(
  "Lifecycle and value streams",
  "Why is mapping a value stream useful?",
  "It shows the steps, handoffs and waiting time between demand and value, so they can be improved",
  [
    "It replaces the need for any management practices",
    "It fixes the order of steps so they can never be changed",
    "It is needed only when a supplier contract is signed",
  ],
  "Value stream mapping makes the flow of work visible, revealing bottlenecks and unnecessary steps. Fern & Flour might find that wholesale orders wait a day for manual approval.",
);
mc(
  "Lifecycle and value streams",
  "Which lifecycle activity is mainly concerned with consumers actually using the product or service and the value being realised?",
  "Deliver",
  ["Acquire", "Discover", "Design"],
  "Deliver focuses on providing the product or service to consumers so that they can use it and realise value, such as customers receiving and using the online ordering service.",
);

// Guiding principles (20)
mc(
  "Guiding principles",
  "Which is NOT one of the seven ITIL guiding principles?",
  "Manage by exception",
  [
    "Focus on value",
    "Start where you are",
    "Keep it simple and practical",
  ],
  "The seven guiding principles are focus on value; start where you are; progress iteratively with feedback; collaborate and promote visibility; think and work holistically; keep it simple and practical; and optimise and automate. 'Manage by exception' is a PRINCE2 principle.",
);
mc(
  "Guiding principles",
  "How many guiding principles does ITIL describe?",
  "Seven",
  ["Five", "Six", "Eight"],
  "ITIL Version 5 keeps the seven guiding principles from ITIL 4.",
);
mc(
  "Guiding principles",
  "Fern & Flour plans to replace its till system. The project lead suggests first reviewing what works well in the current system before designing a new one. Which guiding principle is being applied?",
  "Start where you are",
  [
    "Optimise and automate",
    "Progress iteratively with feedback",
    "Collaborate and promote visibility",
  ],
  "Start where you are means assessing the current state, through direct observation where possible, and reusing what already works instead of starting from scratch.",
);
mc(
  "Guiding principles",
  "Which principle warns that measurement can distort the picture if relied on alone, and recommends observing work directly?",
  "Start where you are",
  [
    "Focus on value",
    "Optimise and automate",
    "Think and work holistically",
  ],
  "Start where you are encourages direct observation of the current state. Data is useful, but the act of measuring can affect results, and reports may not show what is really happening.",
);
mc(
  "Guiding principles",
  "Fern & Flour releases its new online shop to a small group of regular customers first, gathers their comments and improves it before a wider launch. Which guiding principle does this demonstrate?",
  "Progress iteratively with feedback",
  [
    "Start where you are",
    "Keep it simple and practical",
    "Think and work holistically",
  ],
  "Progress iteratively with feedback means organising work into smaller, manageable pieces and using feedback at each step to shape what comes next.",
);
mc(
  "Guiding principles",
  "What is the first step in applying the principle 'optimise and automate'?",
  "Optimise the work before automating it",
  [
    "Automate as many tasks as possible straight away",
    "Replace all manual checks with AI agents",
    "Buy a new tool and then design the process around it",
  ],
  "Automating a poor process only makes poor work happen faster. Simplify and optimise first, then automate where it adds value — without removing necessary human judgement.",
);
mc(
  "Guiding principles",
  "The bakery's online order form asks for 20 fields, but only six are ever used. Which guiding principle suggests removing the rest?",
  "Keep it simple and practical",
  [
    "Start where you are",
    "Collaborate and promote visibility",
    "Progress iteratively with feedback",
  ],
  "Keep it simple and practical means using the minimum number of steps to achieve an objective. If a field, step or control adds no value, eliminate it.",
);
mc(
  "Guiding principles",
  "Which guiding principle is applied when Fern & Flour publishes a simple board showing the status of every open IT request to the whole team?",
  "Collaborate and promote visibility",
  [
    "Keep it simple and practical",
    "Optimise and automate",
    "Start where you are",
  ],
  "Collaborate and promote visibility means working together across boundaries and making work and its progress visible, so decisions are based on good information and hidden work is avoided.",
);
mc(
  "Guiding principles",
  "A change to the online shop's checkout looked fine in isolation but broke the link to the delivery-planning system. Which guiding principle would most likely have prevented this?",
  "Think and work holistically",
  [
    "Start where you are",
    "Keep it simple and practical",
    "Progress iteratively with feedback",
  ],
  "Think and work holistically means recognising that no service or component stands alone. Outcomes suffer if the whole system and its interfaces are not considered.",
);
mc(
  "Guiding principles",
  "According to 'focus on value', what should an organisation understand first?",
  "Who the service consumer is and what they value",
  [
    "How much each component of the service costs",
    "Which tools the IT team prefers to use",
    "How many staff are needed to run the service",
  ],
  "Focus on value starts with knowing who the consumer is, what they value and how the service helps them achieve their outcomes. Everything the organisation does should link back to value.",
);
mc(
  "Guiding principles",
  "Which statement about the guiding principles is correct?",
  "They are universal recommendations that can guide an organisation in all circumstances",
  [
    "They must be applied one at a time in a fixed order",
    "They apply only to IT departments and not to the wider business",
    "Each principle is mandatory and must be audited separately",
  ],
  "The guiding principles are recommendations that apply in all circumstances, regardless of goals, strategy, type of work or structure. They interact and should be considered together.",
);
two(
  "Guiding principles",
  "Which two statements about the guiding principles are correct?",
  [
    "The principles interact, so several are usually considered together",
    "Only one principle should be applied to any single decision",
    "Not every principle will be critical in every situation",
    "The principles replace the need for management practices",
  ],
  [1, 3],
  "The principles support each other — for example, progressing iteratively relies on visibility. Organisations should review which principles matter most in each situation. They guide decisions; they do not replace practices.",
);
mc(
  "Guiding principles",
  "Fern & Flour is tempted to buy an expensive analytics tool. The operations manager asks, 'Will customers or staff actually benefit from this?' Which guiding principle is being applied?",
  "Focus on value",
  [
    "Optimise and automate",
    "Start where you are",
    "Think and work holistically",
  ],
  "Focus on value asks whether an activity contributes to value for stakeholders. If nobody benefits, the money and effort are better spent elsewhere.",
);
mc(
  "Guiding principles",
  "Which statement reflects 'progress iteratively with feedback'?",
  "Even large initiatives should be broken into smaller pieces that can be completed and evaluated",
  [
    "Feedback should only be gathered once the whole initiative is finished",
    "Iterations remove the need to understand the overall goal",
    "Each iteration must be the same length and size",
  ],
  "Iterative work keeps the whole in view but delivers and evaluates it in smaller steps. Feedback is sought before, during and after each iteration.",
);
mc(
  "Guiding principles",
  "Which approach reflects 'collaborate and promote visibility'?",
  "Involving the right stakeholders at the right time and sharing progress openly",
  [
    "Restricting information to managers to avoid confusion",
    "Asking all stakeholders to approve every decision",
    "Allowing each team to keep its own priorities private",
  ],
  "Collaboration means involving the right people with the right level of engagement, and visibility means work, priorities and progress are transparent. It does not mean everyone approves everything.",
);
mc(
  "Guiding principles",
  "Fern & Flour wants to automate stock reordering. Before doing so, the team removes two unnecessary approval steps. Which principles are being applied together?",
  "Keep it simple and practical; optimise and automate",
  [
    "Start where you are; collaborate and promote visibility",
    "Focus on value; progress iteratively with feedback",
    "Think and work holistically; start where you are",
  ],
  "Removing steps that add no value keeps the process simple, and optimising before automating follows 'optimise and automate'. The principles often work together like this.",
);
mc(
  "Guiding principles",
  "What does 'keep it simple and practical' advise about rules and controls?",
  "Every step and control should contribute to value; otherwise consider removing it",
  [
    "Add controls for every possible exception, however rare",
    "Rules should never be changed once agreed",
    "Complex processes are always more robust than simple ones",
  ],
  "Designing for every exception creates over-complicated processes. Start simple and add steps only where they create value, while respecting essential compliance needs.",
);
mc(
  "Guiding principles",
  "A team at Fern & Flour has worked for months on a feature without showing it to anyone outside the team. Which guiding principle is most at risk?",
  "Collaborate and promote visibility",
  [
    "Start where you are",
    "Optimise and automate",
    "Keep it simple and practical",
  ],
  "Hidden work makes it hard to spot problems, align priorities and get useful feedback. Making work visible helps the organisation make better decisions.",
);
mc(
  "Guiding principles",
  "Which statement about 'optimise and automate' is correct?",
  "Automation should support human decision-making, and human intervention should be used where it adds most value",
  [
    "Automation should always replace human decision-making",
    "Optimisation is unnecessary if a task is automated",
    "Only technical teams should be involved in optimising work",
  ],
  "Technology should help people work better, not remove judgement where it matters. ITIL advises using human intervention only where it really contributes value, and automating the rest once it is optimised.",
);
mc(
  "Guiding principles",
  "Which guiding principle encourages Fern & Flour to reuse its existing customer database when building a new loyalty scheme?",
  "Start where you are",
  [
    "Progress iteratively with feedback",
    "Collaborate and promote visibility",
    "Think and work holistically",
  ],
  "Start where you are discourages throwing everything away. Existing services, data and processes can often be reused, saving time and reducing risk.",
);

// Value system and governance (11)
mc(
  "Value system and governance",
  "What is the purpose of the service value system?",
  "To describe how all the components and activities of an organisation work together to enable value creation",
  [
    "To set the price of every service an organisation offers",
    "To replace an organisation's governance with automated controls",
    "To list the suppliers an organisation is allowed to use",
  ],
  "The service value system shows how an organisation's components and activities — guiding principles, governance, practices, continual improvement and the way work flows from demand to value — fit together.",
);
mc(
  "Value system and governance",
  "In the service value system, what turns opportunity and demand into value?",
  "The organisation's activities, organised into value streams",
  [
    "The governing body acting alone",
    "The suppliers, independent of the organisation",
    "The guiding principles, without any activity",
  ],
  "Opportunity and demand trigger activities in the organisation. Those activities, combined into value streams and supported by practices, create value for stakeholders.",
);
mc(
  "Value system and governance",
  "What is the difference between opportunity and demand?",
  "Demand is the need or desire for products and services; opportunity is a chance to add value or improve",
  [
    "Demand comes from internal staff; opportunity comes only from customers",
    "Opportunity is always financial; demand is never financial",
    "They are two names for the same input",
  ],
  "Demand comes from internal and external consumers who need products and services. Opportunity represents options to add value or improve the organisation, which may not yet be requested by anyone.",
);
mc(
  "Value system and governance",
  "Which activities describe governance?",
  "Evaluate, direct and monitor",
  [
    "Plan, do, check and act",
    "Discover, design and build",
    "Define, measure and analyse",
  ],
  "Governance is how an organisation is directed and controlled. The governing body evaluates the organisation, directs it by setting strategy and policy, and monitors performance and compliance.",
);
mc(
  "Value system and governance",
  "Fern & Flour's board sets a policy that customer payment data must never be stored on shop tills. Which governance activity is this?",
  "Direct",
  ["Evaluate", "Monitor", "Operate"],
  "Directing involves assigning responsibility and setting strategy and policies. Evaluating reviews the organisation's position, and monitoring checks performance and compliance against the policies.",
);
mc(
  "Value system and governance",
  "Which statement about governance is correct?",
  "Governance should be aligned with the guiding principles and supported by continual improvement",
  [
    "Governance applies only to IT and not to the wider organisation",
    "Governance is performed by front-line staff on the service desk",
    "Governance is a one-off activity completed when a service launches",
  ],
  "Governance applies across the organisation and is ongoing. It should reflect the guiding principles and be improved over time, like every other part of the value system.",
);
mc(
  "Value system and governance",
  "What is a key problem the service value system helps organisations avoid?",
  "Organisational silos that reduce flexibility and slow down change",
  [
    "Having too many guiding principles to follow",
    "Spending any money on suppliers",
    "Allowing customers to give feedback",
  ],
  "Silos make organisations resistant to change and prevent information flowing. The value system encourages integration and coordination across the whole organisation.",
);
two(
  "Value system and governance",
  "Which two are components of the ITIL service value system?",
  [
    "Guiding principles",
    "Continual improvement",
    "Project tolerances",
    "Stage boundaries",
  ],
  [1, 2],
  "Guiding principles and continual improvement are components of the service value system, alongside governance and practices. Tolerances and stage boundaries are PRINCE2 concepts.",
);
mc(
  "Value system and governance",
  "Fern & Flour's board reviews quarterly reports to check that the new data policy is being followed. Which governance activity is this?",
  "Monitor",
  ["Direct", "Evaluate", "Build"],
  "Monitoring checks the organisation's performance and its compliance with the strategy and policies set when directing.",
);
mc(
  "Value system and governance",
  "What is the output of the service value system?",
  "Value for the organisation, its customers and other stakeholders",
  [
    "A completed project management plan",
    "A list of approved suppliers",
    "A set of configuration items",
  ],
  "The value system takes opportunity and demand as inputs and produces value for stakeholders as its output.",
);
mc(
  "Value system and governance",
  "Which body is responsible for evaluating, directing and monitoring an organisation?",
  "The governing body",
  [
    "The service desk",
    "The change authority",
    "The external auditor",
  ],
  "The governing body, such as a board of directors, is accountable for governance. Auditors may provide independent assurance, but they do not direct the organisation.",
);

// Management practices (17)
mc(
  "Management practices",
  "Which are the two groups of management practices in ITIL Version 5?",
  "Product and service management practices, and general management practices",
  [
    "Strategic practices and operational practices",
    "Technical practices and financial practices",
    "Internal practices and supplier practices",
  ],
  "ITIL Version 5 organises its 34 management practices into two groups: product and service management practices, and general management practices.",
);
mc(
  "Management practices",
  "What is a management practice in ITIL?",
  "A set of organisational resources designed for performing work or accomplishing an objective",
  [
    "A single process document that must be followed step by step",
    "A legal requirement imposed by a regulator",
    "A job title held by one person in the organisation",
  ],
  "A practice is a set of organisational resources — people, information, technology, partners and processes — for performing work or meeting an objective. Practices contribute to many value streams.",
);
mc(
  "Management practices",
  "The Fern & Flour app suddenly stops accepting payments. What is the main aim of incident management in this situation?",
  "Restore normal service as quickly as possible to minimise the negative impact",
  [
    "Find and remove the underlying cause before restoring service",
    "Log a change request and wait for authorisation",
    "Update the service level agreement with new targets",
  ],
  "Incident management aims to minimise the negative impact of incidents by restoring normal service operation as quickly as possible. Investigating the underlying cause is the role of problem management.",
);
mc(
  "Management practices",
  "What does ITIL call an unplanned interruption to a service or a reduction in its quality?",
  "An incident",
  ["A problem", "A known error", "An event"],
  "An incident is an unplanned interruption or reduction in quality. A problem is a cause, or potential cause, of one or more incidents.",
);
mc(
  "Management practices",
  "The bakery's online shop has gone slow every Friday morning for a month. Each time, the team restarts a server to fix it. Which practice should investigate why it keeps happening?",
  "Problem management",
  [
    "Incident management",
    "Service request management",
    "Relationship management",
  ],
  "Problem management reduces the likelihood and impact of incidents by identifying actual and potential causes and managing workarounds and known errors. Repeated incidents are a strong trigger.",
);
mc(
  "Management practices",
  "In the Friday-morning slowdown, restarting the server restores service but does not fix the cause. What is the restart called?",
  "A workaround",
  ["A known error", "A standard change", "An event"],
  "A workaround is a solution that reduces or eliminates the impact of an incident or problem for which a full resolution is not yet available.",
);
mc(
  "Management practices",
  "What is a known error?",
  "A problem that has been analysed but has not been resolved",
  [
    "An incident that has been closed by the service desk",
    "A change that failed during deployment",
    "A defect found during testing that has already been fixed",
  ],
  "A known error is a problem that has been analysed and whose cause is understood, but which has not yet been resolved. Documenting known errors and workarounds helps resolve future incidents faster.",
);
mc(
  "Management practices",
  "A shop assistant asks IT for access to the shared recipe folder. This is a pre-defined, routine request. Which practice handles it?",
  "Service request management",
  [
    "Incident management",
    "Problem management",
    "Change enablement",
  ],
  "Service request management supports the agreed quality of a service by handling pre-defined, user-initiated requests effectively. Requests are part of normal service delivery, not failures.",
);
mc(
  "Management practices",
  "What is the main purpose of the service desk?",
  "To capture demand for incident resolution and service requests and act as a single point of contact for users",
  [
    "To approve every change before it is deployed",
    "To negotiate contracts with suppliers",
    "To set the organisation's strategy and policies",
  ],
  "The service desk is the entry point and single point of contact between the service provider and its users. It needs a good understanding of the wider organisation and empathy with users.",
);
mc(
  "Management practices",
  "What is the purpose of change enablement?",
  "To maximise the number of successful product and service changes by assessing risks and authorising changes",
  [
    "To prevent any changes to live services",
    "To restore service after an incident",
    "To record every user request for information",
  ],
  "Change enablement ensures risks are properly assessed, changes are authorised to proceed and the change schedule is managed, so that changes succeed.",
);
mc(
  "Management practices",
  "Adding a new loaf to the online menu is low risk, well understood and pre-authorised. What type of change is it?",
  "A standard change",
  ["A normal change", "An emergency change", "A known error"],
  "Standard changes are low-risk, pre-authorised changes that are well understood and fully documented, so they can be implemented without further authorisation each time.",
);
mc(
  "Management practices",
  "A security flaw in the payment page must be fixed immediately. What type of change is this?",
  "An emergency change",
  ["A standard change", "A normal change", "A service request"],
  "Emergency changes must be implemented as soon as possible, for example to resolve an incident or apply a security patch. They are still assessed and authorised, but often by a dedicated, faster route.",
);
mc(
  "Management practices",
  "What is the purpose of service level management?",
  "To set clear business-based targets for service performance and ensure delivery is assessed and managed against them",
  [
    "To restore service after every outage",
    "To manage the purchase of new hardware",
    "To approve changes to the live service",
  ],
  "Service level management sets business-based targets and makes sure performance is monitored and managed. It should capture the customer's experience, not just technical metrics.",
);
mc(
  "Management practices",
  "Fern & Flour's IT supplier reports 99.9% uptime every month, yet shop staff complain the till system is frustrating to use. What does this suggest?",
  "Service levels should reflect user experience and outcomes, not only technical metrics",
  [
    "Staff complaints can be ignored because the target was met",
    "The uptime target should be raised to 100%",
    "The service desk should stop recording complaints",
  ],
  "Meeting narrow technical targets while users are unhappy is sometimes called the 'watermelon effect' — green outside, red inside. Service level management should measure what matters to users.",
);
mc(
  "Management practices",
  "Which practice systematically observes services and components and records and reports selected changes of state?",
  "Monitoring and event management",
  [
    "Service request management",
    "Relationship management",
    "Supplier management",
  ],
  "Monitoring and event management observes services and their components and identifies events — changes of state that matter for the management of a service or component.",
);
two(
  "Management practices",
  "Which two statements about incidents and problems are correct?",
  [
    "Problems can be identified before any incident has occurred",
    "Every incident must be resolved by fixing its underlying cause first",
    "Incident management focuses on restoring service quickly",
    "Problem management is only performed by the service desk",
  ],
  [1, 3],
  "Problem management can be proactive, finding potential causes before incidents happen. Incident management restores service quickly, often using workarounds; fixing root causes is problem management's job and involves many teams.",
);
mc(
  "Management practices",
  "What is the purpose of relationship management?",
  "To establish and nurture links between the organisation and its stakeholders at strategic and tactical levels",
  [
    "To manage the day-to-day performance of suppliers against contracts",
    "To capture and route user requests",
    "To schedule changes to live services",
  ],
  "Relationship management builds and maintains links with stakeholders, helping to identify and prioritise their needs. Supplier management focuses specifically on suppliers and their performance.",
);

// Continual improvement (7)
mc(
  "Continual improvement",
  "What is the first step of the ITIL continual improvement model?",
  "What is the vision?",
  [
    "Where are we now?",
    "Take action",
    "Did we get there?",
  ],
  "The model begins with 'What is the vision?', linking the improvement to the organisation's goals. It continues with: Where are we now? Where do we want to be? How do we get there? Take action. Did we get there? How do we keep the momentum going?",
);
mc(
  "Continual improvement",
  "Fern & Flour measures how long customers currently wait for delivery confirmations. Which step of the continual improvement model is this?",
  "Where are we now?",
  [
    "What is the vision?",
    "How do we get there?",
    "How do we keep the momentum going?",
  ],
  "'Where are we now?' establishes a baseline of the current state, so the improvement can be measured and the gap to the target understood.",
);
mc(
  "Continual improvement",
  "Which step of the continual improvement model checks whether the improvement achieved its objectives?",
  "Did we get there?",
  [
    "Where do we want to be?",
    "Take action",
    "What is the vision?",
  ],
  "'Did we get there?' compares results with the targets set earlier. If the objectives were not met, the team learns why before deciding what to do next.",
);
mc(
  "Continual improvement",
  "Which statement about continual improvement is correct?",
  "It applies at every level of the organisation, and everyone should contribute to it",
  [
    "It is the sole responsibility of a dedicated improvement team",
    "It applies only to failing services",
    "It is carried out once a year during the annual review",
  ],
  "Continual improvement is everyone's responsibility and applies to all levels, from strategy to individual activities. A dedicated team may lead it, but it is not theirs alone.",
);
mc(
  "Continual improvement",
  "Where should an organisation record and track improvement ideas?",
  "In a continual improvement register",
  [
    "In the service level agreement",
    "In the change schedule only",
    "In each employee's personal notes",
  ],
  "A continual improvement register records improvement ideas so that they can be prioritised, tracked and managed. It keeps improvement visible across the organisation.",
);
mc(
  "Continual improvement",
  "After reducing delivery confirmation times, Fern & Flour shares the results with staff and celebrates the success. Which step of the model is this?",
  "How do we keep the momentum going?",
  [
    "Where are we now?",
    "Take action",
    "Where do we want to be?",
  ],
  "'How do we keep the momentum going?' embeds the change, shares successes and builds support for future improvements.",
);
two(
  "Continual improvement",
  "Which two statements about the continual improvement model are correct?",
  [
    "It starts by linking the improvement to the organisation's vision",
    "It must be followed only for large, expensive improvements",
    "It can be used iteratively, in small steps",
    "It replaces the guiding principles",
  ],
  [1, 3],
  "The model starts with the vision and can be applied iteratively for improvements of any size. It works alongside the guiding principles, not instead of them.",
);

// AI and other frameworks (11)
mc(
  "AI and other frameworks",
  "Which is NOT one of the six capabilities in the ITIL 6C AI Capability Model?",
  "Automation",
  ["Creation", "Curation", "Coordination"],
  "The six Cs are Creation, Curation, Clarification, Cognition, Communication and Coordination. Automation is a broader goal that AI can support, not one of the six capabilities.",
);
mc(
  "AI and other frameworks",
  "How many capabilities does the ITIL AI Capability Model describe?",
  "Six",
  ["Four", "Five", "Seven"],
  "The 6C AI Capability Model describes six capabilities: Creation, Curation, Clarification, Cognition, Communication and Coordination.",
);
mc(
  "AI and other frameworks",
  "Fern & Flour uses an AI tool to draft new product descriptions for its online shop. Which capability in the 6C model does this most clearly illustrate?",
  "Creation",
  ["Curation", "Coordination", "Cognition"],
  "Creation covers AI generating new content, such as text, images or code. A person should still review the descriptions, for example to check allergen information is correct.",
);
mc(
  "AI and other frameworks",
  "An AI agent at Fern & Flour hands tasks between the ordering system, the stock system and the courier's booking tool so that the whole order flows without manual steps. Which capability does this illustrate?",
  "Coordination",
  ["Creation", "Clarification", "Curation"],
  "Coordination covers AI orchestrating work across several systems, agents or people, so that activities happen in the right order.",
);
two(
  "AI and other frameworks",
  "Which two are capabilities in the ITIL 6C AI Capability Model?",
  [
    "Cognition",
    "Compliance",
    "Clarification",
    "Configuration",
  ],
  [1, 3],
  "Cognition and Clarification are two of the six Cs, along with Creation, Curation, Communication and Coordination. Compliance and Configuration are not part of the model.",
);
mc(
  "AI and other frameworks",
  "Fern & Flour lets an AI chatbot answer customer questions about orders. Which approach is most consistent with responsible use of AI?",
  "Define clear human oversight and accountability for the chatbot's answers",
  [
    "Let the chatbot make refund decisions with no human review",
    "Avoid telling customers that they are talking to an AI",
    "Remove the service desk, because the chatbot covers everything",
  ],
  "AI should be governed like any other part of a service: people remain accountable, risks are managed and users are treated transparently. Human oversight is especially important for decisions that affect customers.",
);
mc(
  "AI and other frameworks",
  "Why does ITIL Version 5 describe itself as AI-native?",
  "AI is considered throughout the framework as part of how products and services are designed, delivered and supported",
  [
    "It requires every organisation to replace staff with AI",
    "It applies only to organisations that sell AI products",
    "It treats AI as a separate add-on module for specialists",
  ],
  "ITIL Version 5 builds AI into its guidance across the lifecycle and practices, rather than treating it as a separate topic. Adoption should still focus on value and follow the guiding principles.",
);
mc(
  "AI and other frameworks",
  "Which statement about using ITIL alongside other frameworks is correct?",
  "ITIL can be combined with approaches such as PRINCE2 and DevOps",
  [
    "ITIL must be used on its own and cannot be combined with other methods",
    "Using DevOps means an organisation must stop using ITIL",
    "PRINCE2 replaces ITIL's management practices",
  ],
  "ITIL is designed to work with other frameworks. PRINCE2 can manage projects that create or change services, and DevOps practices can speed up the build and transition of software.",
);
mc(
  "AI and other frameworks",
  "Fern & Flour is running a PRINCE2 project to introduce a new ordering platform. How does ITIL complement this?",
  "ITIL guides how the platform is transitioned, operated and supported as a live service",
  [
    "ITIL replaces the project's business case",
    "ITIL decides the project's stage boundaries",
    "ITIL is not relevant until the project is cancelled",
  ],
  "PRINCE2 manages the temporary project that delivers the platform. ITIL covers managing the platform as a product and service across its lifecycle, including live operation and support.",
);
mc(
  "AI and other frameworks",
  "Which guiding principle should Fern & Flour apply first when deciding where to use AI?",
  "Focus on value",
  [
    "Optimise and automate",
    "Start where you are",
    "Collaborate and promote visibility",
  ],
  "AI should be adopted where it creates value for stakeholders, not because it is new. Optimising and automating follow once the value is clear.",
);
mc(
  "AI and other frameworks",
  "An AI tool summarises a long incident history into a short, plain-English note for the operations manager. Which capability in the 6C model is this closest to?",
  "Clarification",
  ["Creation", "Coordination", "Curation"],
  "Clarification covers AI making information easier to understand, such as summarising or explaining complex material in plain language.",
);

export const itilFoundationSimulatorQuestions = questions;
