import { courses } from "./courses";
import { examSets } from "./mock-exams";

export interface HeaderNavLink {
  href: string;
  title: string;
  meta: string;
}

export interface HeaderNav {
  exams: HeaderNavLink[];
  courses: HeaderNavLink[];
}

/**
 * Slim navigation data for the header dropdowns. Computed server-side from the
 * exam and course registries so the menus never drift and no content reaches
 * the client bundle.
 */
export function getHeaderNav(): HeaderNav {
  return {
    exams: examSets.map((set) => ({
      href: `/mock-exams/${set.slug}`,
      title: set.title,
      meta: `${set.questionCount} questions · ${set.durationMinutes} min · ${
        set.isOpenBook ? "open book" : "closed book"
      }`,
    })),
    courses: Object.entries(courses).map(([slug, { course }]) => ({
      href: `/learning/${slug}`,
      title: course.title,
      meta: `${course.modules.length} modules · ${course.modules.reduce(
        (total, module) => total + module.sessions.length,
        0,
      )} sessions · ${course.level}`,
    })),
  };
}
