import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/matric-results", "/applications", "/funding", "/rewrite", "/tools/final-mark", "/tools/subject-check"].map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date() }));
}
