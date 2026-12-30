import { SITE_URL } from "@/lib/site-url";
import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

const base = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacidad/", ...projects.map((p) => `/proyectos/${p.slug}/`)].map((p) => ({ url: base + p }));
}
