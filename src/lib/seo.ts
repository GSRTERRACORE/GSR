import type { Metadata } from "next";
import { SITE_URL, company, BASE_PATH } from "@/content/company";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = `${SITE_URL}${BASE_PATH}${path}`;
  const og = `${SITE_URL}${BASE_PATH}/og-image.jpg`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${company.name}`, description, url, siteName: company.name, locale: "en_IN", type: "website", images: [{ url: og, width: 1200, height: 630, alt: company.name }] },
    twitter: { card: "summary_large_image", title: `${title} | ${company.name}`, description, images: [og] },
  };
}
