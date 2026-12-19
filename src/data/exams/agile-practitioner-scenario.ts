import type { ExamSet } from "../types";

/**
 * The Digital Shopfront: Fern & Flour's agile rebuild of wholesale ordering.
 * Shown beside the paper as open-book reference material, exactly as the
 * Practitioner scenario documents are.
 */
export const agilePractitionerReferenceMaterials: NonNullable<
  ExamSet["referenceMaterials"]
> = [
  {
    title: "Project scenario — the Digital Shopfront",
    body: "Fern & Flour, the Leeds bakery, is replacing phone and fax wholesale ordering with an online portal. Twenty pilot wholesalers have promised early access and expect release one on the published date.",
    rows: [
      { label: "Funding", value: "£180,000, payback forecast 16 months" },
      {
        label: "Cadence",
        value: "Six two-week sprints in three stages; releases after sprints 2, 4 and 6",
      },
      {
        label: "Tolerances",
        value: "Stage cost ±£12,000; release dates fixed by the pilot commitment; ±1 week inside a stage",
      },
      {
        label: "Status",
        value: "Sprints 1–3 closed, release 1 shipped to pilots; sprint 4 at day 6",
      },
    ],
  },
  {
    title: "Delivery snapshot — end of sprint 4, day 6",
    rows: [
      { label: "Velocity history", value: "S1 30 · S2 34 · S3 36 · S4 in progress" },
      { label: "Remaining backlog", value: "About 130 points across all MoSCoW bands" },
      {
        label: "Sprint 4 burn-down",
        value: "Climbing at day 6 after a mid-sprint allergen-search request from a pilot",
      },
      {
        label: "Migration spike",
        value: "Consumed 9 points in sprint 3; proved the legacy ordering database must be re-sequenced, adding about 20 points to later sprints",
      },
      {
        label: "Completion forecast",
        value: "Six to seven sprints against a six-sprint plan; no tolerance breach forecast yet",
      },
    ],
  },
  {
    title: "Backlog snapshot — MoSCoW bands",
    rows: [
      { label: "Must have", value: "90 points, including reorder flow (40) and compliant checkout (26)" },
      { label: "Should have", value: "70 points" },
      { label: "Could have", value: "40 points" },
      { label: "Won't have this time", value: "10 points, recorded and communicated to pilots" },
      {
        label: "Release 1 capacity",
        value: "About 66 points at current velocity across sprints 1 and 2",
      },
    ],
  },
  {
    title: "Definition of done",
    body: "Applies to every backlog item without negotiation.",
    rows: [
      { label: "Code", value: "Peer reviewed and merged" },
      { label: "Tests", value: "Automated suite green, including regression" },
      { label: "Environment", value: "Deployed to staging and smoke-tested" },
      {
        label: "Acceptance",
        value: "Product owner accepts against the story's acceptance criteria" },
      { label: "Support", value: "Support notes and pilot guidance updated" },
    ],
  },
  {
    title: "People and gates",
    rows: [
      { label: "Executive", value: "Tom — owns the business case and tolerances" },
      {
        label: "Senior user / product owner",
        value: "Fern — owns backlog order and release content within delegation",
      },
      { label: "Finance and benefits", value: "Ruth — benefits measurement and compliance view" },
      { label: "Project manager", value: "Sam — plans, risks, exceptions, supplier contract" },
      { label: "Scrum master", value: "Ada — process integrity, impediments" },
      {
        label: "Delivery team",
        value: "Four developers including Dev, who leads Mistry Build's people inside the team",
      },
      {
        label: "External gate",
        value: "Priya reviews payment compliance; Priya's check gates release 2",
      },
    ],
  },
  {
    title: "Agilometer reading at start-up",
    rows: [
      { label: "Flexibility on what is delivered", value: "4 of 6" },
      { label: "Level of collaboration", value: "4 of 6" },
      { label: "Ease of communication", value: "3 of 6" },
      { label: "Ability to explore", value: "4 of 6" },
      { label: "Culture and acceptance of agile", value: "3 of 6" },
      {
        label: "Suitability of the technology",
        value: "2 of 6 — the legacy ordering database resists incremental migration",
      },
    ],
  },
];
