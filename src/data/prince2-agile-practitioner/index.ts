import type { Course } from "../types";
import { agilePractitionerMindsetModule } from "./01-the-agile-practitioner-mindset";
import { behavioursInContextModule } from "./02-behaviours-in-context";
import { themesAgilePartOneModule } from "./03-themes-part-one";
import { themesAgilePartTwoModule } from "./04-themes-part-two";
import { requirementsEstimationMetricsModule } from "./05-requirements-estimation-metrics";
import { processesAgileModule } from "./06-processes-and-exam-technique";

export const prince2AgilePractitioner: Course = {
  id: "prince2-agile-practitioner",
  slug: "prince2-agile-practitioner",
  title: "PRINCE2® Agile Practitioner",
  shortTitle: "PRINCE2 Agile Practitioner",
  level: "Practitioner",
  description:
    "A free, scenario-driven course for the PRINCE2 Agile Practitioner paper: apply the blend to Fern & Flour's Digital Shopfront, run the tolerance and velocity arithmetic, and answer at decision depth against a live agile project.",
  overview: [
    "The Agile Practitioner paper does not ask what the Agilometer is. It hands you a live agile project — six sprints, a fixed pilot release, a legacy database that resists migration — and asks what you would do, who decides, and what the tolerance says. This course trains exactly that judgement.",
    "Six modules follow the paper's shape: reading the scenario and the 50-question open-book format, the common agile behaviours under pressure, the seven themes tailored to agile in two parts, requirements and metrics at decision depth, and the seven processes with an agile engine inside — closing with open-book exam technique and a 150-minute plan.",
    "Every session runs on the Digital Shopfront: the same bakery, the same people as the Practitioner course, now delivering online ordering in two-week sprints. Sessions assume Foundation knowledge and the Agile Foundation course's vocabulary; the work here is application, arithmetic and authority.",
  ],
  outcomes: [
    "Anchor cadence, velocity, backlog shape, tolerances and gates on a first scenario read",
    "Settle scenario items with three questions: who decides, which loop closes, what the tolerance says",
    "Run capacity-versus-Must arithmetic and order descoping through MoSCoW correctly",
    "Re-forecast the business case from release evidence and velocity ranges",
    "Route change to backlog or baseline authority without mixing altitudes",
    "Read burn, flow and risk burn-down evidence and spot the exception trigger",
    "Split stories along value lines and critique criteria for testability",
    "Sit the open-book paper with tabbed manual, three passes and a held reserve",
  ],
  benefits: [
    {
      title: "One live agile scenario",
      body: "The Digital Shopfront carries every lesson: sprints, releases, a compliance gate and a legacy-database risk that behaves like real risk.",
    },
    {
      title: "Arithmetic that marks",
      body: "Velocity ranges, capacity versus Must bands, tolerance crossings — worked as numbers, because the paper works them as numbers.",
    },
    {
      title: "Authority first",
      body: "Half the options die on 'who decides'. Every session routes decisions to board, product owner, scrum master, project manager or team.",
    },
    {
      title: "Exam strategy built in",
      body: "Open-book discipline, matching and hotspot technique, and a 70/60/20 plan drilled against the free mock.",
    },
  ],
  examDetails: {
    questions: 50,
    durationMinutes: 150,
    passMark: "30 of 50 (60%)",
    format: "Objective test, open book",
  },
  modules: [
    agilePractitionerMindsetModule,
    behavioursInContextModule,
    themesAgilePartOneModule,
    themesAgilePartTwoModule,
    requirementsEstimationMetricsModule,
    processesAgileModule,
  ],
};
