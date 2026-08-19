import type { MetadataRoute } from "next";
import {
  absoluteUrl,
  landingPages,
  meetingNotesToRequirementsPage,
  requirementsDefinitionTemplatePage,
} from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const contentUpdatedAt = new Date("2026-08-19T00:00:00+09:00");
  const routes = [
    "/",
    "/about",
    "/pricing",
    "/demo",
    "/contact",
    "/privacy",
    "/terms",
    "/specified-commercial-transaction",
    requirementsDefinitionTemplatePage.slug,
    meetingNotesToRequirementsPage.slug,
    "/requirements-definition-sample",
    "/requirements-definition-tools",
    "/requirements-definition-how-to-write",
    "/requirements-definition-checklist",
    ...landingPages.map((page) => page.slug),
  ];

  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: contentUpdatedAt,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/pricing" ? 0.8 : 0.7,
  }));
}
