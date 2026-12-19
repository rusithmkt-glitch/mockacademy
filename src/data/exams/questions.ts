import { foundationMockQuestions } from "./foundation-mock";
import { practitionerMockQuestions } from "./practitioner-mock";
import { simulatorPoolQuestions } from "./simulator-pool";
import { practitionerSimulatorQuestions } from "./practitioner-simulator-pool";
import { ieltsReadingMockQuestions } from "./ielts-reading-mock";
import { agileFoundationMockQuestions } from "./agile-foundation-mock";
import { agilePractitionerMockQuestions } from "./agile-practitioner-mock";
import { itilFoundationSimulatorQuestions } from "./itil-foundation-simulator-pool";

/**
 * Original practice questions written for MockAcademy around the PRINCE2 7th
 * edition Foundation and Practitioner syllabuses, the PRINCE2 Agile Foundation
 * and Practitioner syllabuses, ITIL Foundation (Version 5) and the Academic
 * Reading skill set. They are not PeopleCert or IELTS exam items.
 */
export const examQuestionBank = [
  ...foundationMockQuestions,
  ...practitionerMockQuestions,
  ...simulatorPoolQuestions,
  ...practitionerSimulatorQuestions,
  ...ieltsReadingMockQuestions,
  ...agileFoundationMockQuestions,
  ...agilePractitionerMockQuestions,
  ...itilFoundationSimulatorQuestions,
];

export const examQuestionById = new Map(
  examQuestionBank.map((question) => [question.id, question]),
);
