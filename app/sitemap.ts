import type { MetadataRoute } from "next";
import { CATEGORIES, allTools } from "@/data/toolsRegistry";
import { getSiteUrl } from "@/lib/siteUrl";

const STATIC_INFO_PATHS = ["/about", "/privacy", "/terms", "/contact", "/licenses"] as const;
const LAST_MODIFIED = "2026-12-09T00:00:00.000Z";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  const coreEntries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const infoEntries: MetadataRoute.Sitemap = STATIC_INFO_PATHS.map((routePath) => ({
    url: `${baseUrl}${routePath}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${baseUrl}/category/${category.id}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const toolEntries: MetadataRoute.Sitemap = allTools.map((tool) => ({
    url: `${baseUrl}/tools/${tool.id}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: tool.featured ? 0.85 : 0.7,
  }));

  return [...coreEntries, ...infoEntries, ...categoryEntries, ...toolEntries];
}
