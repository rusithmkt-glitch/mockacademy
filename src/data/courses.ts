import type { Course } from "./types";
import { prince2Foundation } from "./prince2-foundation";
import { prince2Practitioner } from "./prince2-practitioner";
import { prince2AgileFoundation } from "./prince2-agile-foundation";
import { prince2AgilePractitioner } from "./prince2-agile-practitioner";
import { examTopicModules } from "./exams/build";
import { practitionerTopicModules } from "./exams/practitioner-mock";
import { agileFoundationTopicModules } from "./exams/agile-foundation-mock";
import { agilePractitionerTopicModules } from "./exams/agile-practitioner-mock";

export interface RegistryCourse {
  course: Course;
  /** Exam topic label -> module slug that teaches it. */
  topicModules: Record<string, string>;
}

/**
 * Every learnable certification in one place. New exams (ACP, AgilePM, ITIL)
 * add an entry here plus their bank topic map, and the routes, results
 * recommendations and catalogue pick them up automatically.
 */
export const courses: Record<string, RegistryCourse> = {
  "prince2-foundation": {
    course: prince2Foundation,
    topicModules: { ...examTopicModules },
  },
  "prince2-practitioner": {
    course: prince2Practitioner,
    topicModules: { ...practitionerTopicModules },
  },
  "prince2-agile-foundation": {
    course: prince2AgileFoundation,
    topicModules: { ...agileFoundationTopicModules },
  },
  "prince2-agile-practitioner": {
    course: prince2AgilePractitioner,
    topicModules: { ...agilePractitionerTopicModules },
  },
};

export function getCourseBySlug(slug: string): Course | undefined {
  return courses[slug]?.course;
}

export function getCourseTopicModules(slug: string): Record<string, string> {
  return courses[slug]?.topicModules ?? {};
}
