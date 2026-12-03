import type { Course } from "../types";
import { agileRootsModule } from "./01-agile-roots";
import { agileFrameworksModule } from "./02-agile-frameworks";
import { agileBehavioursModule } from "./03-agile-behaviours";
import { blendingModule } from "./04-blending";
import { focusAreasDeliveryModule } from "./05-focus-areas-delivery";
import { focusAreasPeopleModule } from "./06-focus-areas-people";

export const prince2AgileFoundation: Course = {
  id: "prince2-agile-foundation",
  slug: "prince2-agile-foundation",
  title: "PRINCE2® Agile Foundation",
  shortTitle: "PRINCE2 Agile Foundation",
  level: "Foundation",
  description:
    "A free, example-driven course for the PRINCE2 Agile Foundation paper: the manifesto and Cynefin, Scrum, Kanban and Lean, the behaviours and techniques, the blend with PRINCE2, and the focus areas — each session ending with checks written in the paper's register.",
  overview: [
    "PRINCE2 Agile is not two methods stapled together. It is a division of labour: PRINCE2 keeps the governance — business case, board, stages, tolerances — while agile becomes the delivery engine inside them. This course builds that picture from the ground up, one behaviour at a time.",
    "Six modules follow the syllabus: the agile roots and the four values as real trade-offs, the three frameworks (Scrum, Kanban, Lean) kept cleanly separate, the technique kit from timeboxes to story points, the blend itself with the Agilometer and agile maturity, then the focus areas — requirements, communication, releases, teams, leadership and culture.",
    "Every session works through examples on Fern & Flour's Digital Shopfront, the same bakery project our Agile Practitioner course and mock exams use, so the scenario is familiar before you ever sit a paper. Checks are written at Foundation register: recognise, distinguish, apply.",
  ],
  outcomes: [
    "State the four manifesto values as rankings and name what each one costs",
    "Place work in Cynefin and match the decision style to the domain",
    "Keep Scrum, Kanban and Lean separate: roles, events, practices, metrics, principles",
    "Use timeboxes, MoSCoW, story points, velocity and user stories without corrupting them",
    "Read the Agilometer's six sliders and turn a low score into a named risk",
    "Describe the blend: governance high, delivery low, tolerances joining them",
    "Apply the focus areas: flexible requirements, rich communication, frequent releases, self-organisation, servant leadership, trust",
    "Sit the 40-question, 60-minute paper with a two-pass pacing plan",
  ],
  benefits: [
    {
      title: "One running example",
      body: "Fern & Flour's Digital Shopfront carries every concept, and returns in the Agile Practitioner course and both agile mock exams.",
    },
    {
      title: "Trade-offs, not slogans",
      body: "Each value, ceremony and metric is taught with its failure mode, which is exactly how the paper tests it.",
    },
    {
      title: "Trap families named",
      body: "Absolutes, ceremony-as-goal, authority confusion and appearance-over-loop: learn the four wrong-option shapes once.",
    },
    {
      title: "Built for the blend",
      body: "PRINCE2 knowledge from the Foundation course is reused, not repeated — the agile tailoring of each theme is the new material.",
    },
  ],
  examDetails: {
    questions: 40,
    durationMinutes: 60,
    passMark: "60% (24 of 40)",
    format: "Multiple choice, closed book",
  },
  modules: [
    agileRootsModule,
    agileFrameworksModule,
    agileBehavioursModule,
    blendingModule,
    focusAreasDeliveryModule,
    focusAreasPeopleModule,
  ],
};
