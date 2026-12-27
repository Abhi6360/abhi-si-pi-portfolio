import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";

// Required for Next.js static export: generate this metadata route at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (!baseUrl) return [];
  const home: MetadataRoute.Sitemap[number] = { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 };
  const caseStudyUrls: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: `${baseUrl}/case-studies/${study.slug}/`,
    changeFrequency: "yearly",
    priority: 0.65,
  }));
  return [home, ...caseStudyUrls];
}
