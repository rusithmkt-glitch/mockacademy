import type { MetadataRoute } from "next";
import { guides } from "@/data/guides";
import { examSets } from "@/data/mock-exams";
import { courses } from "@/data/courses";

const base = "https://www.mockacademy.org";

export default function sitemap(): MetadataRoute.Sitemap {
  // Stable dates: a lastmod that is "now" on every fetch teaches Google to ignore it.
  const siteUpdated = new Date("2027-01-01");
  const coursesUpdated = new Date("2026-12-03");
  const staticRoutes = [
    "",
    "/learning",
    ...Object.keys(courses).map((slug) => `/learning/${slug}`),
    "/mock-exams",
    "/guides",
    "/register",
    "/login",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: siteUpdated,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...examSets.map((exam) => ({
      url: `${base}/mock-exams/${exam.slug}`,
      lastModified: siteUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...guides.map((guide) => ({
      url: `${base}/guides/${guide.slug}`,
      lastModified: new Date(guide.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...Object.values(courses).flatMap((entry) =>
      entry.course.modules.flatMap((courseModule) =>
        courseModule.sessions.map((session) => ({
          url: `${base}/learning/${entry.course.slug}/${courseModule.slug}/${session.slug}`,
          lastModified: coursesUpdated,
          changeFrequency: "monthly" as const,
          priority: 0.6,
        })),
      ),
    ),
  ];
}
