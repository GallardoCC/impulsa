import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

const base = "https://gallardocc.github.io/impulsa";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacidad/", ...projects.map((p) => `/proyectos/${p.slug}/`)].map((p) => ({ url: base + p }));
}
