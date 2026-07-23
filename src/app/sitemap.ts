import type { MetadataRoute } from "next";

export const dynamic = "force-static";

import { locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { services } from "@/content/services";
import { articles } from "@/content/insights";

const staticPaths = [
  "",
  "/services",
  "/about",
  "/delivery-model",
  "/vendors",
  "/sectors",
  "/insights",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...services.map((svc) => `/services/${svc.slug}`),
    ...articles.map((a) => `/insights/${a.slug}`),
  ];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : path.startsWith("/services") ? 0.8 : 0.6,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}${path}`])),
      },
    }))
  );
}
