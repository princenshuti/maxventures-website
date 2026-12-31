import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { company } from "@/content/site";
import type { Service } from "@/content/types";

export const SITE_URL = company.url;

/** Preserve the established indexed URL convention. A redirect migration requires a separate, validated release. */
export function localizedPageUrl(locale: Locale, path = ""): string {
  const route = path.replace(/^\/+|\/+$/g, "");
  return `${SITE_URL}/${locale}${route ? `/${route}` : ""}`;
}

/** Build per-page metadata with canonical + hreflang alternates (SEO audit §03). */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  /** Path after the locale segment, starting with "/" (or "" for the locale home). */
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localizedPageUrl(locale, path),
      languages: {
        en: localizedPageUrl("en", path),
        fr: localizedPageUrl("fr", path),
        "x-default": localizedPageUrl("en", path),
      },
    },
    openGraph: {
      title,
      description,
      url: localizedPageUrl(locale, path),
      siteName: company.name,
      locale: locale === "en" ? "en_US" : "fr_FR",
      type: "website",
      images: [{ url: `${SITE_URL}/og/og-${locale}.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: company.legalName,
    alternateName: company.name,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    taxID: company.tin,
    foundingDate: String(company.founded),
    email: company.emails.info,
    telephone: company.phones[0].replace(/\s/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: "KN 83 St",
      addressLocality: "Nyarugenge, Kigali",
      addressCountry: "RW",
    },
    sameAs: [
      company.shopUrl,
      company.social.instagram,
      company.social.facebook,
      company.social.linkedin,
    ],
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: company.legalName,
    image: `${SITE_URL}/icon.svg`,
    url: SITE_URL,
    telephone: company.phones[0].replace(/\s/g, ""),
    email: company.emails.info,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "KN 83 St",
      addressLocality: "Nyarugenge, Kigali",
      addressCountry: "RW",
    },
    geo: { "@type": "GeoCoordinates", latitude: company.geo.lat, longitude: company.geo.lng },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    areaServed: { "@type": "Country", name: "Rwanda" },
  };
}

export function serviceJsonLd(service: Service, locale: Locale) {
  const copy = service[locale];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: copy.name,
    description: copy.metaDescription,
    url: localizedPageUrl(locale, `/services/${service.slug}`),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Rwanda" },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleJsonLd({
  locale,
  slug,
  title,
  description,
  date,
}: {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  date: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: date,
    inLanguage: locale,
    mainEntityOfPage: localizedPageUrl(locale, `/insights/${slug}`),
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}
