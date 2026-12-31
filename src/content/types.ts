export type Engine = "technology" | "infrastructure" | "commercial";

export interface ServiceCopy {
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  heroLead: string;
  bullets: string[];
  paragraphs: string[];
  faq: { q: string; a: string }[];
}

export interface Service {
  slug: string;
  engine: Engine;
  icon: string;
  /** External destination (e.g. the online shop) shown as a prominent link on the page. */
  externalUrl?: string;
  en: ServiceCopy;
  fr: ServiceCopy;
}

export interface ArticleCopy {
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  /** Markdown-lite: paragraphs, and lines starting with "## " become H2s, "- " become list items. */
  body: string;
}

export interface Article {
  slug: string;
  date: string;
  relatedService?: { slug: string; en: string; fr: string };
  en: ArticleCopy;
  fr: ArticleCopy;
}
