import type { Metadata } from "next";
import { Lexend, Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { SITE_URL, localizedPageUrl, localBusinessJsonLd, organizationJsonLd } from "@/lib/seo";
import { company, ui } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ChatWidgets } from "@/components/ChatWidgets";
import "../globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const title =
    locale === "en"
      ? "Maxventures | IT, Security & Infrastructure — Kigali, Rwanda"
      : "Maxventures | IT, Sécurité & Infrastructure — Kigali, Rwanda";
  const description =
    locale === "en"
      ? "One accountable partner for managed IT, cybersecurity, CCTV, audio-visual, HVAC & MEP across Rwanda. Design, supply, implement, support. Get a quotation."
      : "Un partenaire unique pour l'infogérance, la cybersécurité, la vidéosurveillance, l'audiovisuel, la climatisation et le MEP au Rwanda. Demandez un devis.";
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${company.name}` },
    description,
    alternates: {
      canonical: localizedPageUrl(locale),
      languages: {
        en: localizedPageUrl("en"),
        fr: localizedPageUrl("fr"),
        "x-default": localizedPageUrl("en"),
      },
    },
    openGraph: {
      title,
      description,
      url: localizedPageUrl(locale),
      siteName: company.name,
      locale: locale === "en" ? "en_US" : "fr_FR",
      type: "website",
      images: [{ url: `${SITE_URL}/og/og-${locale}.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-touch-icon.png",
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang={locale} className={`${lexend.variable} ${sourceSans.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Script id="mv-theme" strategy="beforeInteractive">
          {`try{if(localStorage.getItem('mv-theme')==='light')document.documentElement.setAttribute('data-theme','light');}catch(e){}`}
        </Script>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-panel focus:px-4 focus:py-2 focus:text-white"
        >
          {ui[locale].skipToContent}
        </a>
        <Header locale={locale} />
        <main id="content">{children}</main>
        <Footer locale={locale} />
        <ChatWidgets locale={locale} />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={localBusinessJsonLd()} />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
