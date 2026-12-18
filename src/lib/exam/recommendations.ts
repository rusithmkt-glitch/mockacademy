import type { ExamTopic, TopicResult } from "./types";
import { getCourseBySlug, getCourseTopicModules } from "@/data/courses";

export interface RecommendedLesson {
  moduleId: string;
  moduleTitle: string;
  topic: ExamTopic;
  percent: number;
  sessionTitle: string;
  href: string;
}

export function courseSlugFor(
  certification: string,
  level: string,
): string | undefined {
  const prefix =
    certification.toLowerCase() === "prince2 agile"
      ? "prince2-agile-"
      : certification.toLowerCase() === "prince2"
        ? "prince2-"
        : undefined;
  if (!prefix) return undefined;
  const slug = `${prefix}${level.toLowerCase()}`;
  return getCourseBySlug(slug) ? slug : undefined;
}

/**
 * Maps every weak exam topic to the first lesson in the matching course
 * module, weakest first. Topics sharing a module each get their own entry so
 * per-topic links never go missing.
 */
export function getTopicLessons(
  topics: TopicResult[],
  courseSlug: string,
): RecommendedLesson[] {
  const course = getCourseBySlug(courseSlug);
  if (!course) return [];
  const topicModules = getCourseTopicModules(courseSlug);
  const lessons: RecommendedLesson[] = [];

  for (const topic of [...topics].sort((a, b) => a.percent - b.percent)) {
    if (topic.percent >= 100) continue;
    const moduleSlug = topicModules[topic.topic];
    if (!moduleSlug) continue;
    const courseModule = course.modules.find((item) => item.slug === moduleSlug);
    const session = courseModule?.sessions[0];
    if (!courseModule || !session) continue;

    lessons.push({
      moduleId: courseModule.slug,
      moduleTitle: courseModule.title,
      topic: topic.topic,
      percent: topic.percent,
      sessionTitle: session.title,
      href: `/learning/${courseSlug}/${courseModule.slug}/${session.slug}`,
    });
  }

  return lessons;
}

/** Weakest topics deduped to one lesson per module, for recommendation lists. */
export function getRecommendedLessons(
  topics: TopicResult[],
  limit = 3,
  courseSlug = "prince2-foundation",
): RecommendedLesson[] {
  const seen = new Set<string>();
  const recommendations: RecommendedLesson[] = [];
  for (const lesson of getTopicLessons(topics, courseSlug)) {
    if (seen.has(lesson.moduleId)) continue;
    seen.add(lesson.moduleId);
    recommendations.push(lesson);
    if (recommendations.length === limit) break;
  }
  return recommendations;
}
