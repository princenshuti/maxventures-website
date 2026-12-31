import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { company, ui } from "@/content/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  return pageMetadata({
    locale,
    path: "/privacy",
    title: locale === "en" ? "Privacy Policy" : "Politique de confidentialité",
    description:
      locale === "en"
        ? "How Maxventures Ltd collects, uses and protects personal data, in line with Rwanda's Law No. 058/2021 on the protection of personal data and privacy."
        : "Comment Maxventures Ltd collecte, utilise et protège les données personnelles, conformément à la loi rwandaise n° 058/2021 sur la protection des données personnelles.",
  });
}

const content = {
  en: {
    updated: "Last updated: 31 December 2026",
    sections: [
      {
        h: "Who we are",
        p: [
          `${"Maxventures Ltd"} (TIN ${"121194296"}) is a technology and general trading company located at KN 83 St, Nyarugenge, Kigali, Rwanda. For any privacy matter, contact us at info@maxventures.rw or +250 788 320 597.`,
        ],
      },
      {
        h: "What data we collect",
        p: [
          "We collect the personal data you provide when you contact us: name, organisation, email address, phone number and the content of your message or request for quotation. Our website does not require accounts and does not collect payment details.",
        ],
      },
      {
        h: "Why we process it",
        p: [
          "We use this data to respond to your enquiry, prepare quotations, deliver and support contracted services, and meet legal and tax obligations. We do not sell personal data, and we do not send marketing communications without your consent.",
        ],
      },
      {
        h: "Legal basis and your rights",
        p: [
          "We process personal data in line with Rwanda's Law No. 058/2021 of 13 October 2021 relating to the protection of personal data and privacy. You have the right to access, correct, or request deletion of your personal data, to object to processing, and to lodge a complaint with the National Cyber Security Authority (NCSA). To exercise these rights, write to info@maxventures.rw.",
        ],
      },
      {
        h: "Retention and security",
        p: [
          "Enquiry data is retained only as long as needed to handle your request and any resulting business relationship, after which it is deleted or anonymised. Data related to contracts and invoices is retained as required by Rwandan law. We apply technical and organisational safeguards consistent with the security services we provide to our own clients.",
        ],
      },
      {
        h: "Analytics",
        p: [
          "When optional Google Analytics is enabled and you allow analytics, we measure page visits, campaign sources, successful quotation requests and contact-link clicks. We do not include names, contact details or the contents of your enquiry in our custom analytics events. You can change your analytics preference using the control at the bottom of the website.",
        ],
      },
    ],
  },
  fr: {
    updated: "Dernière mise à jour : 31 décembre 2026",
    sections: [
      {
        h: "Qui nous sommes",
        p: [
          "Maxventures Ltd (NIF 121194296) est une entreprise de technologie et de négoce général située KN 83 St, Nyarugenge, Kigali, Rwanda. Pour toute question de confidentialité, contactez-nous à info@maxventures.rw ou au +250 788 320 597.",
        ],
      },
      {
        h: "Les données que nous collectons",
        p: [
          "Nous collectons les données personnelles que vous fournissez lorsque vous nous contactez : nom, organisation, adresse e-mail, numéro de téléphone et contenu de votre message ou demande de devis. Notre site ne nécessite pas de compte et ne collecte pas de données de paiement.",
        ],
      },
      {
        h: "Pourquoi nous les traitons",
        p: [
          "Nous utilisons ces données pour répondre à votre demande, préparer des devis, livrer et soutenir les services contractés, et respecter nos obligations légales et fiscales. Nous ne vendons pas de données personnelles et n'envoyons pas de communications marketing sans votre consentement.",
        ],
      },
      {
        h: "Base légale et vos droits",
        p: [
          "Nous traitons les données personnelles conformément à la loi rwandaise n° 058/2021 du 13 octobre 2021 relative à la protection des données personnelles et de la vie privée. Vous avez le droit d'accéder à vos données, de les corriger, d'en demander la suppression, de vous opposer au traitement et de déposer une plainte auprès de la National Cyber Security Authority (NCSA). Pour exercer ces droits, écrivez à info@maxventures.rw.",
        ],
      },
      {
        h: "Conservation et sécurité",
        p: [
          "Les données de demandes sont conservées uniquement le temps nécessaire au traitement de votre demande et de la relation commerciale qui en découle, puis supprimées ou anonymisées. Les données liées aux contrats et factures sont conservées conformément à la loi rwandaise. Nous appliquons des mesures techniques et organisationnelles cohérentes avec les services de sécurité que nous fournissons à nos propres clients.",
        ],
      },
      {
        h: "Statistiques",
        p: [
          "Lorsque Google Analytics est activé et que vous autorisez les statistiques facultatives, nous mesurons les visites, les sources des campagnes, les demandes de devis envoyées avec succès et les clics sur les liens de contact. Nos événements statistiques personnalisés ne contiennent ni noms, ni coordonnées, ni contenu de vos demandes. Vous pouvez modifier votre préférence en bas du site.",
        ],
      },
    ],
  },
};

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const c = content[locale];

  return (
    <section className="bg-void">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="font-(family-name:--font-display) text-4xl font-semibold text-bright">
          {ui[locale].privacyPage.title}
        </h1>
        <p className="mt-3 text-sm text-dim">{c.updated}</p>
        <div className="mt-10 space-y-8">
          {c.sections.map((section) => (
            <div key={section.h}>
              <h2 className="font-(family-name:--font-display) text-xl font-semibold text-bright">{section.h}</h2>
              {section.p.map((para) => (
                <p key={para.slice(0, 24)} className="mt-3 max-w-[70ch] leading-relaxed text-dim">
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-12 border-t border-edge pt-6 text-sm text-dim">
          {company.legalName} · {company.address} · {company.emails.info}
        </p>
      </div>
    </section>
  );
}
