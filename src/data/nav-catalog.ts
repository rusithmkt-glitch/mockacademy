import { courses } from "./courses";
import { examSets } from "./mock-exams";

export interface HeaderNavLink {
  href: string;
  title: string;
  meta: string;
}

export interface HeaderNavFamily {
  family: string;
  links: HeaderNavLink[];
}

export interface HeaderNavCategory {
  category: string;
  families: HeaderNavFamily[];
}

export interface HeaderNav {
  exams: HeaderNavCategory[];
  courses: HeaderNavCategory[];
}

/**
 * Discipline each certification family belongs to, so the header reads
 * category-first (Project Management, IT Service Management, …) and drills
 * down family → papers.
 */
const categoryByFamily: Record<string, string> = {
  PRINCE2: "Project Management",
  "PRINCE2 Agile": "Project Management",
  ITIL: "IT Service Management",
  IELTS: "English Language",
};

const categoryOrder = [
  "Project Management",
  "IT Service Management",
  "English Language",
];

const familyOrder = ["PRINCE2", "PRINCE2 Agile", "ITIL", "IELTS"];

const FALLBACK_FAMILY = "Other";
const FALLBACK_CATEGORY = "More";

function familyForCertification(certification?: string) {
  return certification || FALLBACK_FAMILY;
}

function categoryForFamily(family: string) {
  return categoryByFamily[family] ?? FALLBACK_CATEGORY;
}

function familyForCourseSlug(slug: string) {
  if (slug.startsWith("prince2-agile")) return "PRINCE2 Agile";
  if (slug.startsWith("prince2")) return "PRINCE2";
  if (slug.startsWith("itil")) return "ITIL";
  if (slug.startsWith("ielts")) return "IELTS";
  return FALLBACK_FAMILY;
}

/** Nests links as category → family(certification) → links, order stable. */
function buildTree(entries: { family: string; link: HeaderNavLink }[]) {
  const byCategory = new Map<string, Map<string, HeaderNavLink[]>>();
  for (const { family, link } of entries) {
    const category = categoryForFamily(family);
    if (!byCategory.has(category)) byCategory.set(category, new Map());
    const families = byCategory.get(category)!;
    if (!families.has(family)) families.set(family, []);
    families.get(family)!.push(link);
  }
  const categories = [
    ...categoryOrder.filter((category) => byCategory.has(category)),
    ...[...byCategory.keys()].filter(
      (category) => !categoryOrder.includes(category),
    ),
  ];
  return categories.map((category) => {
    const families = byCategory.get(category)!;
    const ordered = [
      ...familyOrder.filter((family) => families.has(family)),
      ...[...families.keys()].filter((family) => !familyOrder.includes(family)),
    ];
    return {
      category,
      families: ordered.map((family) => ({
        family,
        links: families.get(family)!,
      })),
    };
  });
}

/**
 * Slim navigation tree for the header cascade. Computed server-side from the
 * exam and course registries so the menus never drift and no content reaches
 * the client bundle.
 */
export function getHeaderNav(): HeaderNav {
  return {
    exams: buildTree(
      examSets.map((set) => ({
        family: familyForCertification(set.certification),
        link: {
          href: `/mock-exams/${set.slug}`,
          title: set.title,
          meta: `${set.questionCount} questions · ${set.durationMinutes} min · ${
            set.isOpenBook ? "open book" : "closed book"
          }`,
        },
      })),
    ),
    courses: buildTree(
      Object.entries(courses).map(([slug, { course }]) => ({
        family: familyForCourseSlug(slug),
        link: {
          href: `/learning/${slug}`,
          title: course.title,
          meta: `${course.modules.length} modules · ${course.modules.reduce(
            (total, module) => total + module.sessions.length,
            0,
          )} sessions · ${course.level}`,
        },
      })),
    ),
  };
}
