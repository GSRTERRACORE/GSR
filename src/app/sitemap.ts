import type { MetadataRoute } from "next";
import { BASE_PATH, SITE_URL, nav } from "@/content/company";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav, { href: "/thank-you/", label: "Thank You" }].map((n) => ({ url: `${SITE_URL}${BASE_PATH}${n.href}`, lastModified: new Date(), changeFrequency: "monthly", priority: n.href === "/" ? 1 : 0.8 }));
}
