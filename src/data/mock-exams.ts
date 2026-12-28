import type { ExamSet } from "./types";
import {
  AGILE_FOUNDATION_MOCK_ID,
  AGILE_PRACTITIONER_MOCK_ID,
  EXAM_SIMULATOR_ID,
  FOUNDATION_MOCK_ID,
  IELTS_READING_MOCK_ID,
  ITIL_FOUNDATION_SIMULATOR_ID,
  PRACTITIONER_MOCK_ID,
  PRACTITIONER_SIMULATOR_ID,
} from "./exams/config";
import { practitionerReferenceMaterials } from "./exams/practitioner-scenario";
import { agilePractitionerReferenceMaterials } from "./exams/agile-practitioner-scenario";
import { ieltsReadingPassages } from "./exams/ielts-reading-passages";

const elements = ["Principles", "People", "Practices", "Processes", "Project context"];

export const examSets: ExamSet[] = [
  {
    id: FOUNDATION_MOCK_ID,
    slug: "prince2-7th-edition-foundation-mock",
    title: "PRINCE2 7th Edition Foundation Mock Exam",
    description:
      "A full 60-question paper covering the whole PRINCE2 7th edition syllabus. The questions stay the same each time, so you can measure your progress.",
    questionCount: 60,
    durationMinutes: 60,
    format: "Multiple choice · closed book",
    difficulty: "Full simulation",
    topics: elements,
    free: true,
    featured: true,
    maxAttempts: 3,
    feedbackAttempts: 2,
    certification: "PRINCE2",
    level: "foundation",
  },
  {
    id: PRACTITIONER_MOCK_ID,
    slug: "prince2-7th-edition-practitioner-mock",
    title: "PRINCE2 7th Edition Practitioner Mock Exam",
    description:
      "68 marks in 2 hours 30 against a Fern & Flour project scenario, open book, just like the real Practitioner paper: 50 one-mark questions plus six matching sets worth three each. Pass with 38 marks.",
    questionCount: 56,
    durationMinutes: 150,
    format: "Multiple choice & matching · open book",
    difficulty: "Full simulation",
    topics: ["Principles in context", "Seven themes", "Seven processes"],
    free: true,
    maxAttempts: 3,
    feedbackAttempts: 2,
    certification: "PRINCE2",
    level: "practitioner",
    totalMarks: 68,
    passMark: 38,
    isOpenBook: true,
    referenceMaterials: practitionerReferenceMaterials,
  },
  {
    id: PRACTITIONER_SIMULATOR_ID,
    slug: "prince2-7th-edition-practitioner-simulator",
    title: "PRINCE2 7th Edition Practitioner Exam Simulator",
    description:
      "A fresh Practitioner paper every sitting: 56 questions drawn at random from a bank of 92 against the Fern & Flour scenario, open book, with 2 hours 30 on the clock and a 56% pass mark.",
    questionCount: 56,
    durationMinutes: 150,
    format: "Multiple choice & matching · open book",
    difficulty: "Full simulation",
    topics: ["Principles in context", "Seven themes", "Seven processes"],
    free: true,
    maxAttempts: 10,
    feedbackAttempts: 10,
    certification: "PRINCE2",
    level: "practitioner",
    isOpenBook: true,
    referenceMaterials: practitionerReferenceMaterials,
  },
  {
    id: AGILE_FOUNDATION_MOCK_ID,
    slug: "prince2-agile-foundation-mock",
    title: "PRINCE2 Agile Foundation Mock Exam",
    description:
      "A 40-question paper drawn from our 50-item bank across the whole PRINCE2 Agile syllabus — the manifesto and Cynefin, Scrum, Kanban and Lean, the blend with PRINCE2 and the focus areas. Mirrors the real paper: 40 multiple-choice questions, 60 minutes, closed book, pass with 24.",
    questionCount: 40,
    durationMinutes: 60,
    format: "Multiple choice · closed book",
    difficulty: "Full simulation",
    topics: [
      "Agile concepts",
      "Frameworks",
      "Behaviours and techniques",
      "Blending",
      "Focus areas",
    ],
    free: true,
    maxAttempts: 3,
    feedbackAttempts: 2,
    certification: "PRINCE2 Agile",
    level: "foundation",
    totalMarks: 40,
    passMark: 24,
  },
  {
    id: AGILE_PRACTITIONER_MOCK_ID,
    slug: "prince2-agile-practitioner-mock",
    title: "PRINCE2 Agile Practitioner Mock Exam",
    description:
      "50 objective-test questions in 2 hours 30 against the Digital Shopfront scenario, open book like the real paper: capacity arithmetic, authority calls and trade-offs across the blended themes and processes. Pass with 30 marks.",
    questionCount: 50,
    durationMinutes: 150,
    format: "Multiple choice & multiple response · open book",
    difficulty: "Full simulation",
    topics: [
      "Behaviours in context",
      "Themes in an agile context",
      "Requirements and metrics",
      "Processes in agile",
    ],
    free: true,
    maxAttempts: 3,
    feedbackAttempts: 2,
    certification: "PRINCE2 Agile",
    level: "practitioner",
    totalMarks: 50,
    passMark: 30,
    isOpenBook: true,
    referenceMaterials: agilePractitionerReferenceMaterials,
  },
  {
    id: EXAM_SIMULATOR_ID,
    slug: "prince2-foundation-exam-simulator",
    title: "PRINCE2 Foundation Exam Simulator",
    description:
      "As close to exam day as practice gets: 60 questions drawn at random from a bank of 1085, with 60 minutes on the clock and a 60% pass mark. Every attempt is a new paper.",
    questionCount: 60,
    durationMinutes: 60,
    format: "Multiple choice · closed book",
    difficulty: "Full simulation",
    topics: elements,
    free: true,
    maxAttempts: 10,
    feedbackAttempts: 10,
    certification: "PRINCE2",
    level: "foundation",
  },
  {
    id: ITIL_FOUNDATION_SIMULATOR_ID,
    slug: "itil-5-foundation-exam-simulator",
    title: "ITIL 5 Foundation Exam Simulator",
    description:
      "Practice for ITIL Foundation (Version 5): 40 questions drawn at random from a bank of 118, covering key concepts, the four dimensions, the eight lifecycle activities, the guiding principles, practices and AI. 60 minutes, closed book, pass with 26. Every attempt is a new paper.",
    questionCount: 40,
    durationMinutes: 60,
    format: "Multiple choice · closed book",
    difficulty: "Full simulation",
    topics: [
      "Key concepts",
      "Four dimensions",
      "Lifecycle",
      "Guiding principles",
      "Practices",
    ],
    free: true,
    maxAttempts: 10,
    feedbackAttempts: 10,
    certification: "ITIL",
    level: "foundation",
    totalMarks: 40,
    passMark: 26,
  },
  {
    id: IELTS_READING_MOCK_ID,
    slug: "ielts-academic-reading-mock",
    title: "IELTS Academic Reading Mock Test",
    description:
      "40 marks in the hour against three original academic passages: multiple choice, fact and claim questions, and matching sets, with the passages open beside you as on the real paper. 23 marks is roughly a band 6.0.",
    questionCount: 28,
    durationMinutes: 60,
    format: "Multiple choice & matching · open book",
    difficulty: "Full simulation",
    topics: [
      "Information & detail",
      "Writer's claims",
      "Text organisation",
    ],
    free: true,
    maxAttempts: 3,
    feedbackAttempts: 2,
    certification: "IELTS",
    level: "academic",
    totalMarks: 40,
    passMark: 23,
    isOpenBook: true,
    referenceMaterials: ieltsReadingPassages,
  },
];

export const examBlueprint = [
  {
    topic: "Foundations and principles",
    share: "About 18%",
    description:
      "What makes a project, the seven performance targets, the five integrated elements and the seven principles.",
  },
  {
    topic: "People",
    share: "About 8%",
    description:
      "Leadership, teams, stakeholder engagement, communication, culture and organisational change.",
  },
  {
    topic: "Business case, organising and plans",
    share: "About 23%",
    description:
      "Benefits and sustainability, the project board and other roles, levels of plan and product-based planning.",
  },
  {
    topic: "Quality, risk, issues and progress",
    share: "About 30%",
    description:
      "Quality reviews, risk responses, change control, tolerances, reports, logs and registers.",
  },
  {
    topic: "Processes and tailoring",
    share: "About 20%",
    description:
      "The seven processes from starting up to closing, and tailoring PRINCE2 to its context.",
  },
];

export const practitionerBlueprint = [
  {
    topic: "Principles in context",
    share: "8 of 68 marks",
    description:
      "Apply and assess the seven principles against a live project scenario, including the awkward trade-offs.",
  },
  {
    topic: "The seven themes",
    share: "35 of 68 marks",
    description:
      "Business case, organisation, quality, plans, risk, change and progress — what each must produce on this project and whether it holds up.",
  },
  {
    topic: "The seven processes",
    share: "25 of 68 marks",
    description:
      "From starting up to closing: who does what, when, and what the board should demand at each decision point.",
  },
  {
    topic: "Matching question sets",
    share: "18 of 68 marks",
    description:
      "Six three-mark sets match situations to documents, techniques or responses — one mark each, no negative marking.",
  },
];
