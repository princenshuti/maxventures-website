import type { Locale } from "@/lib/i18n";

/** Canonical company facts — single source of truth (one spelling: "Maxventures"). */
export const company = {
  name: "Maxventures",
  legalName: "Maxventures Ltd",
  tin: "121194296",
  address: "KN 83 St, Nyarugenge, Kigali, Rwanda",
  phones: ["+250 788 320 597", "+250 788 332 442"],
  phoneHref: "+250788320597",
  whatsapp: "250788320597",
  emails: { info: "info@maxventures.rw", sales: "sales@maxventures.rw" },
  url: "https://www.maxventures.rw",
  shopUrl: "https://shop.maxventures.rw",
  founded: 2023,
  geo: { lat: -1.9497, lng: 30.0587 },
  mapUrl: "https://maps.google.com/?q=KN+83+St,+Nyarugenge,+Kigali,+Rwanda",
  social: {
    instagram: "https://www.instagram.com/maxventures_rw/",
    facebook: "https://www.facebook.com/people/Maxventures/61575590901419/",
    linkedin: "https://www.linkedin.com/company/maxventuresltd/",
    whatsapp: "https://wa.me/250788320597",
  },
} as const;

export const vendors: { key: string; name: string; field: { en: string; fr: string } }[] = [
  { key: "cisco", name: "Cisco", field: { en: "Enterprise networking", fr: "Réseaux d'entreprise" } },
  { key: "fortinet", name: "Fortinet", field: { en: "Network security", fr: "Sécurité réseau" } },
  { key: "hpe", name: "HP / HPE", field: { en: "Compute & printing", fr: "Serveurs & impression" } },
  { key: "sophos", name: "Sophos", field: { en: "Firewall & endpoint", fr: "Pare-feu & postes" } },
  { key: "veeam", name: "Veeam", field: { en: "Backup & recovery", fr: "Sauvegarde & reprise" } },
  { key: "lenovo", name: "Lenovo", field: { en: "Devices & workstations", fr: "Postes de travail" } },
  { key: "microsoft", name: "Microsoft", field: { en: "Cloud & productivity", fr: "Cloud & productivité" } },
  { key: "vmware", name: "VMware", field: { en: "Virtualization", fr: "Virtualisation" } },
  { key: "kaspersky", name: "Kaspersky", field: { en: "Endpoint protection", fr: "Protection des postes" } },
  { key: "ubiquiti", name: "Ubiquiti", field: { en: "Wi-Fi & surveillance", fr: "Wi-Fi & surveillance" } },
  { key: "juniper", name: "Juniper", field: { en: "Routing & switching", fr: "Routage & commutation" } },
  { key: "samsung", name: "Samsung", field: { en: "Displays & AV", fr: "Écrans & audiovisuel" } },
];

/** Clients served — shown on the Sectors & references page (logo files may be
 * dropped in /public/clients/<slug>.svg|png and wired up later). */
export const clients: string[] = [
  "Crystal Ventures",
  "Ruliba Clays",
  "Green Hills Academy",
  "RPF–Inkotanyi",
  "One&Only Nyungwe House",
  "One&Only Gorilla's Nest",
  "Giheke Dairy Ltd",
  "Inyange Industries",
  "NPD Ltd",
  "ISCO Technologies",
  "ISCO Security",
  "Intare Investment Ltd",
  "Broadband Systems Corporation",
  "Real Contractors Ltd",
  "AUCA — Université Adventiste d'Afrique Centrale",
  "Ruzizi III Energy",
  "QT Global Software",
  "Beth Ammi Christian Fellowship Church",
  "Construck Ltd",
  "BK General Insurance",
  "Lagardère — Flairway Travel Retail",
  "Government institutions",
  "Mount Meru Soyco",
  "Mount Meru Petroleum",
];

export const sectors: { en: string; fr: string }[] = [
  { en: "Government institutions", fr: "Institutions publiques" },
  { en: "Enterprises", fr: "Grandes entreprises" },
  { en: "SMEs", fr: "PME" },
  { en: "Development organisations", fr: "Organisations de développement" },
  { en: "Schools & campuses", fr: "Écoles & campus" },
  { en: "Retail customers", fr: "Clients particuliers" },
];

export const deliverySteps: { key: string; en: { name: string; desc: string }; fr: { name: string; desc: string } }[] = [
  {
    key: "assess",
    en: { name: "Assess", desc: "Needs discovery, site survey, current-state review and risk identification." },
    fr: { name: "Évaluer", desc: "Analyse des besoins, visite du site, état des lieux et identification des risques." },
  },
  {
    key: "design",
    en: { name: "Design", desc: "Solution architecture, bill of materials, budget, timeline and implementation scope." },
    fr: { name: "Concevoir", desc: "Architecture de la solution, nomenclature, budget, calendrier et périmètre de mise en œuvre." },
  },
  {
    key: "source",
    en: { name: "Source", desc: "Vendor selection, procurement, import coordination, warranty and logistics." },
    fr: { name: "Approvisionner", desc: "Sélection des fournisseurs, achats, coordination des importations, garanties et logistique." },
  },
  {
    key: "implement",
    en: { name: "Implement", desc: "Installation, configuration, testing, documentation and user handover." },
    fr: { name: "Déployer", desc: "Installation, configuration, tests, documentation et transfert aux utilisateurs." },
  },
  {
    key: "secure",
    en: { name: "Secure", desc: "Hardening, access control, monitoring, backup and disaster-recovery readiness." },
    fr: { name: "Sécuriser", desc: "Durcissement, contrôle d'accès, supervision, sauvegarde et préparation à la reprise d'activité." },
  },
  {
    key: "support",
    en: { name: "Support", desc: "SLA, helpdesk, preventive maintenance, reporting and continuous improvement." },
    fr: { name: "Soutenir", desc: "SLA, assistance, maintenance préventive, rapports et amélioration continue." },
  },
];

export const homeFaq: { en: { q: string; a: string }; fr: { q: string; a: string } }[] = [
  {
    en: {
      q: "What services does Maxventures offer in Rwanda?",
      a: "We deliver managed IT and helpdesk support, cybersecurity, cloud and backup, network infrastructure, CCTV and smart security, audio-visual systems, HVAC and server-room cooling, MEP works, power and UPS, equipment supply and leasing, and general trading — designed, implemented and supported by one accountable team in Kigali, and monitored 24/7 from our NOC, SOC and BMS operations center.",
    },
    fr: {
      q: "Quels services Maxventures propose-t-il au Rwanda ?",
      a: "Nous fournissons l'infogérance et l'assistance IT, la cybersécurité, le cloud et la sauvegarde, les infrastructures réseau, la vidéosurveillance et la sécurité intelligente, l'audiovisuel, la climatisation et le refroidissement de salles serveurs, les travaux MEP, l'énergie et les onduleurs, la fourniture et la location d'équipements, ainsi que le négoce général — conçus, déployés et soutenus par une seule équipe responsable à Kigali, et supervisés 24h/24 depuis notre centre d'opérations NOC, SOC et GTB/BMS.",
    },
  },
  {
    en: {
      q: "Who do you serve?",
      a: "Government institutions, enterprises, SMEs, development organisations, schools and campuses across Rwanda — plus retail customers through our shop. Reference letters and case studies are available for tender submissions.",
    },
    fr: {
      q: "Qui servez-vous ?",
      a: "Institutions publiques, grandes entreprises, PME, organisations de développement, écoles et campus à travers le Rwanda — ainsi que les particuliers via notre boutique. Des lettres de référence et études de cas sont disponibles pour les soumissions d'appels d'offres.",
    },
  },
  {
    en: {
      q: "What does \"one accountable partner\" mean in practice?",
      a: "Instead of buying from one supplier, installing through another and troubleshooting through a third, Maxventures owns the whole chain — assessment, design, sourcing, implementation, security and support — under a single SLA. One phone number, one party accountable for uptime.",
    },
    fr: {
      q: "Que signifie « un partenaire unique et responsable » en pratique ?",
      a: "Au lieu d'acheter chez un fournisseur, d'installer via un autre et de dépanner via un troisième, Maxventures prend en charge toute la chaîne — évaluation, conception, approvisionnement, déploiement, sécurité et support — sous un seul SLA. Un seul numéro, un seul responsable de la disponibilité.",
    },
  },
  {
    en: {
      q: "Do you support flexible payment models?",
      a: "Yes. We support direct purchase, phased rollout, managed services contracts, equipment leasing with Opex-style monthly payments, and maintenance agreements — including tender-ready quotations for public institutions.",
    },
    fr: {
      q: "Proposez-vous des modèles de paiement flexibles ?",
      a: "Oui. Nous proposons l'achat direct, le déploiement par phases, les contrats de services managés, la location d'équipements avec paiements mensuels de type Opex et les contrats de maintenance — y compris des devis conformes aux appels d'offres pour les institutions publiques.",
    },
  },
  {
    en: {
      q: "How fast can you respond to an incident?",
      a: "Support contracts include 24/7 coverage with SLA-defined response times. Our team operates from Kigali, so on-site intervention anywhere in the city is measured in hours, not days.",
    },
    fr: {
      q: "En combien de temps répondez-vous à un incident ?",
      a: "Les contrats de support incluent une couverture 24h/24 et 7j/7 avec des délais de réponse définis par SLA. Notre équipe opère depuis Kigali : une intervention sur site en ville se compte en heures, pas en jours.",
    },
  },
  {
    en: {
      q: "Can you help us migrate to the cloud safely?",
      a: "Yes — we plan and execute cloud migrations with backup strategy, testing and disaster-recovery playbooks built in from day one, so continuity is designed before the first workload moves.",
    },
    fr: {
      q: "Pouvez-vous nous aider à migrer vers le cloud en toute sécurité ?",
      a: "Oui — nous planifions et exécutons les migrations cloud avec une stratégie de sauvegarde, des tests et des plans de reprise d'activité intégrés dès le premier jour, afin que la continuité soit garantie avant le déplacement de la première charge de travail.",
    },
  },
  {
    en: {
      q: "Which technology vendors do you work with?",
      a: "We deliver across a trusted ecosystem including Cisco, Fortinet, HP/HPE, Sophos, Veeam, Lenovo, Microsoft, VMware, Kaspersky, Ubiquiti, Juniper and Samsung — selected per project based on budget, performance, warranty and lifecycle.",
    },
    fr: {
      q: "Avec quels constructeurs et éditeurs travaillez-vous ?",
      a: "Nous travaillons avec un écosystème éprouvé : Cisco, Fortinet, HP/HPE, Sophos, Veeam, Lenovo, Microsoft, VMware, Kaspersky, Ubiquiti, Juniper et Samsung — sélectionnés selon le budget, la performance, la garantie et le cycle de vie de chaque projet.",
    },
  },
];

/** All shared UI strings, keyed by locale. */
export const ui = {
  en: {
    skipToContent: "Skip to content",
    nav: {
      services: "Services",
      deliveryModel: "Delivery model",
      sectors: "Sectors",
      vendors: "Vendors",
      insights: "Insights",
      about: "About",
      contact: "Contact",
      requestQuote: "Request Free Consultation",
      allServices: "All services",
      shop: "Online shop",
      caseStudies: "Case studies",
    },
    engines: {
      technology: "Technology",
      infrastructure: "Smart Infrastructure",
      commercial: "Commercial & Trading",
    },
    engineLeads: {
      technology: "Managed IT, cybersecurity and cloud resilience for always-on operations.",
      infrastructure: "The physical systems that keep digital operations alive — security, AV, power, cooling.",
      commercial: "Procurement, retail, leasing and trading with tender-ready execution.",
    },
    hero: {
      eyebrow: "Kigali, Rwanda · Technology & infrastructure partner",
      title: "Built for institutions that cannot afford downtime.",
      lead: "Maxventures designs, supplies, secures and supports the technology and infrastructure Rwanda's organisations run on — IT, cybersecurity, CCTV, audio-visual, HVAC and MEP — under one accountable partner.",
      ctaPrimary: "Request Free Consultation",
      ctaSecondary: "Explore services",
      stats: [
        { value: "24/7", label: "Support positioning" },
        { value: "15", label: "Service lines" },
        { value: "360°", label: "Design-to-support model" },
        { value: "RWF", label: "Local execution & sourcing" },
      ],
    },
    trustBand: "Serving government institutions, schools, enterprises and SMEs across Rwanda — reference letters available for tender submissions.",
    problems: {
      title: "The operational gap we close",
      lead: "Most organisations buy from one supplier, install through another and troubleshoot through a third. When something fails, everyone points at everyone — and your operations wait.",
      items: [
        { problem: "Fragmented vendors", response: "Integrated delivery — design, source, install, secure, maintain and improve with a single accountable team." },
        { problem: "Rising cyber exposure", response: "Resilience-first design — backup, disaster recovery, monitoring and cybersecurity built into the operating model." },
        { problem: "Capital pressure", response: "Flexible commercial models — direct sale, managed service, leasing, maintenance contracts and staged rollout." },
        { problem: "Facility dependence", response: "Smart infrastructure scope — ICT, CCTV, audio-visual, access, UPS, HVAC and MEP under one framework." },
      ],
    },
    servicesSection: {
      title: "One platform for technology & infrastructure execution",
      lead: "Three engines, fifteen service lines, one accountable partner.",
      viewAll: "View all services",
    },
    delivery: {
      title: "From idea to reliable operation",
      lead: "Every engagement follows the same accountable path — whether it is a firewall, a boardroom or a server-room cooling system.",
      link: "See the full delivery model",
    },
    vendorsSection: {
      title: "Vendor-aligned delivery",
      lead: "We help you select, procure, deploy and support proven technologies — based on budget, performance, warranty and lifecycle, never on what a reseller needs to move.",
      link: "Our technology ecosystem",
    },
    insightsSection: {
      title: "Insights",
      lead: "Practical guidance for IT, security and infrastructure decisions in Rwanda.",
      readMore: "Read article",
      all: "All insights",
      backToInsights: "All insights",
      minRead: "min read",
    },
    faqSection: {
      title: "Questions we hear from institutions",
      lead: "Straight answers — and a team one phone call away for everything else.",
    },
    ctaBand: {
      title: "Let us build your next reliable, secure and future-ready operating environment.",
      lead: "For proposals, tenders, infrastructure projects, cybersecurity engagements, audio-visual, HVAC, MEP supply or lifecycle support contracts — talk to Maxventures.",
      primary: "Request Free Consultation",
      whatsapp: "Chat on WhatsApp",
    },
    servicePage: {
      deliverables: "What we deliver",
      related: "Related services",
      faqTitle: "Frequently asked questions",
      breadcrumbServices: "Services",
      visitShop: "Visit the online shop",
    },
    footer: {
      tagline: "Innovative Solutions, Limitless Possibilities",
      company: "Company",
      services: "Services",
      contact: "Contact",
      legal: "Privacy Policy",
      followUs: "Follow us",
      rights: "All rights reserved.",
      tin: "TIN",
    },
    contactPage: {
      title: "Book Your Free Consultation",
      lead: "Tell us about your project and get a free, no-obligation consultation — by form, phone, WhatsApp or email. We respond within one business day.",
      form: {
        name: "Full name",
        organisation: "Organisation",
        email: "Email address",
        phone: "Phone number",
        service: "Service of interest",
        servicePlaceholder: "Select a service",
        message: "Tell us about your project or problem",
        messageHint: "Site details, quantities, timelines or tender references all help us quote faster.",
        submit: "Send request",
        sending: "Sending…",
        sent: "Thank you — your request has been sent. Our team replies within one business day.",
        error: "We could not send your message right now. Please chat with us on WhatsApp or email sales@maxventures.rw directly.",
        note: "Your message goes straight to our team — no email app needed. Prefer chat?",
        whatsappCta: "Send it via WhatsApp instead",
        required: "Required",
      },
      details: {
        address: "Address",
        phones: "Phone",
        email: "Email",
        hours: "Hours",
        hoursValue: "Mon–Fri 8:00–18:00 · 24/7 under support contracts",
        map: "Open in Google Maps",
      },
    },
    aboutPage: {
      title: "One accountable partner for technology and infrastructure",
      identityTitle: "Company identity",
      visionTitle: "Our vision",
      vision: "To become a trusted leader in technology solutions and general trading, providing world-class IT services that drive digital transformation across Africa.",
      missionTitle: "Our mission",
      mission: "To deliver innovative, reliable, and cost-effective solutions and products that enhance business and individual efficiency and security while fostering long-term client success.",
      futureTitle: "Where Maxventures is heading",
    },
    caseStudiesPage: {
      eyebrow: "Proven in the field",
      title: "Case studies & client references",
      lead: "Real projects, certified complete by the clients themselves. Each engagement below is backed by a formal Certificate of Work Completion — available for tender submissions and due-diligence reviews.",
      certificateNote: "Backed by a signed Certificate of Work Completion",
      servicesLabel: "Services delivered",
      cta: "Discuss a similar project",
      homeTitle: "Proven in the field",
      homeLead: "Certified project completions from organisations that cannot afford downtime.",
      homeCta: "Read the case studies",
    },
    sectorsPage: {
      title: "Sectors & references",
      lead: "We serve organisations across public, education, manufacturing, finance, retail and enterprise sectors in Rwanda.",
      referencesTitle: "References for tenders",
      clientsTitle: "Clients we have worked with",
      clientsLead: "A selection of the organisations we have served across Rwanda — public, education, hospitality, manufacturing, finance, energy, construction and enterprise.",
      andMore: "And many more",
      referencesBody: "Reference letters and detailed case studies are available for tender submissions and due-diligence reviews — on request and under NDA where applicable.",
      requestReferences: "Request references",
    },
    vendorsPage: {
      title: "Technology ecosystem",
      lead: "Maxventures works across a trusted ecosystem of major global vendors — used to inform procurement, deployment and lifecycle support decisions, so every recommendation is grounded in what performs, not what is in stock.",
      note: "Vendor names and marks belong to their respective owners; they indicate the ecosystems we design, deploy and support.",
    },
    deliveryPage: {
      title: "The Maxventures delivery model",
      lead: "Six stages, one accountable team. This is how a requirement becomes a reliable, supported operating environment — for a single firewall or a whole campus.",
    },
    privacyPage: { title: "Privacy Policy" },
    notFound: {
      title: "Page not found",
      body: "The page you are looking for does not exist or has moved.",
      cta: "Back to home",
    },
    chat: {
      whatsapp: "Chat with us on WhatsApp",
      whatsappPrefill: "Hello Maxventures, I'm visiting your website and I'd like to ask about...",
    },
    langSwitch: "Français",
    langSwitchShort: "FR",
  },
  fr: {
    skipToContent: "Aller au contenu",
    nav: {
      services: "Services",
      deliveryModel: "Modèle de livraison",
      sectors: "Secteurs",
      vendors: "Partenaires",
      insights: "Actualités",
      about: "À propos",
      contact: "Contact",
      requestQuote: "Consultation gratuite",
      allServices: "Tous les services",
      shop: "Boutique en ligne",
      caseStudies: "Études de cas",
    },
    engines: {
      technology: "Technologie",
      infrastructure: "Infrastructure intelligente",
      commercial: "Commercial & Négoce",
    },
    engineLeads: {
      technology: "Infogérance, cybersécurité et résilience cloud pour des opérations sans interruption.",
      infrastructure: "Les systèmes physiques qui maintiennent vos opérations numériques en vie — sécurité, AV, énergie, climatisation.",
      commercial: "Achats, vente, location et négoce avec une exécution conforme aux appels d'offres.",
    },
    hero: {
      eyebrow: "Kigali, Rwanda · Partenaire technologie & infrastructure",
      title: "Conçu pour les institutions qui ne peuvent pas se permettre d'interruption.",
      lead: "Maxventures conçoit, fournit, sécurise et soutient la technologie et les infrastructures des organisations rwandaises — IT, cybersécurité, vidéosurveillance, audiovisuel, climatisation et MEP — avec un seul partenaire responsable.",
      ctaPrimary: "Demander une consultation gratuite",
      ctaSecondary: "Découvrir nos services",
      stats: [
        { value: "24/7", label: "Positionnement support" },
        { value: "15", label: "Lignes de service" },
        { value: "360°", label: "Modèle conception-support" },
        { value: "RWF", label: "Exécution et achats locaux" },
      ],
    },
    trustBand: "Au service des institutions publiques, écoles, entreprises et PME à travers le Rwanda — lettres de référence disponibles pour les appels d'offres.",
    problems: {
      title: "L'écart opérationnel que nous comblons",
      lead: "La plupart des organisations achètent chez un fournisseur, installent via un autre et dépannent via un troisième. En cas de panne, chacun rejette la faute sur l'autre — et vos opérations attendent.",
      items: [
        { problem: "Fournisseurs fragmentés", response: "Livraison intégrée — concevoir, approvisionner, installer, sécuriser, maintenir et améliorer avec une seule équipe responsable." },
        { problem: "Exposition cyber croissante", response: "Conception axée résilience — sauvegarde, reprise d'activité, supervision et cybersécurité intégrées au modèle opérationnel." },
        { problem: "Pression budgétaire", response: "Modèles commerciaux flexibles — vente directe, services managés, location, contrats de maintenance et déploiement par étapes." },
        { problem: "Dépendance aux installations", response: "Infrastructure intelligente — ICT, vidéosurveillance, audiovisuel, accès, onduleurs, climatisation et MEP dans un cadre unique." },
      ],
    },
    servicesSection: {
      title: "Une plateforme unique pour la technologie et l'infrastructure",
      lead: "Trois moteurs, quinze lignes de service, un partenaire responsable.",
      viewAll: "Voir tous les services",
    },
    delivery: {
      title: "De l'idée à l'exploitation fiable",
      lead: "Chaque mission suit le même parcours responsable — qu'il s'agisse d'un pare-feu, d'une salle de conseil ou du refroidissement d'une salle serveurs.",
      link: "Voir le modèle de livraison complet",
    },
    vendorsSection: {
      title: "Livraison alignée sur les constructeurs",
      lead: "Nous vous aidons à sélectionner, acquérir, déployer et soutenir des technologies éprouvées — selon le budget, la performance, la garantie et le cycle de vie, jamais selon le stock d'un revendeur.",
      link: "Notre écosystème technologique",
    },
    insightsSection: {
      title: "Actualités",
      lead: "Des conseils pratiques pour vos décisions IT, sécurité et infrastructure au Rwanda.",
      readMore: "Lire l'article",
      all: "Toutes les actualités",
      backToInsights: "Toutes les actualités",
      minRead: "min de lecture",
    },
    faqSection: {
      title: "Les questions que posent les institutions",
      lead: "Des réponses directes — et une équipe joignable en un appel pour tout le reste.",
    },
    ctaBand: {
      title: "Construisons votre prochain environnement d'exploitation fiable, sécurisé et prêt pour l'avenir.",
      lead: "Propositions, appels d'offres, projets d'infrastructure, missions de cybersécurité, audiovisuel, climatisation, fourniture MEP ou contrats de support — parlez à Maxventures.",
      primary: "Demander une consultation gratuite",
      whatsapp: "Discuter sur WhatsApp",
    },
    servicePage: {
      deliverables: "Ce que nous livrons",
      related: "Services associés",
      faqTitle: "Questions fréquentes",
      breadcrumbServices: "Services",
      visitShop: "Visiter la boutique en ligne",
    },
    footer: {
      tagline: "Des solutions innovantes, des possibilités illimitées",
      company: "Entreprise",
      services: "Services",
      contact: "Contact",
      legal: "Politique de confidentialité",
      followUs: "Suivez-nous",
      rights: "Tous droits réservés.",
      tin: "NIF",
    },
    contactPage: {
      title: "Réservez votre consultation gratuite",
      lead: "Parlez-nous de votre projet et obtenez une consultation gratuite et sans engagement — par formulaire, téléphone, WhatsApp ou e-mail. Nous répondons sous un jour ouvrable.",
      form: {
        name: "Nom complet",
        organisation: "Organisation",
        email: "Adresse e-mail",
        phone: "Numéro de téléphone",
        service: "Service concerné",
        servicePlaceholder: "Sélectionnez un service",
        message: "Parlez-nous de votre projet ou de votre problème",
        messageHint: "Détails du site, quantités, délais ou références d'appel d'offres nous aident à chiffrer plus vite.",
        submit: "Envoyer la demande",
        sending: "Envoi en cours…",
        sent: "Merci — votre demande a bien été envoyée. Notre équipe répond sous un jour ouvrable.",
        error: "Impossible d'envoyer votre message pour le moment. Contactez-nous sur WhatsApp ou écrivez à sales@maxventures.rw.",
        note: "Votre message arrive directement à notre équipe — aucune application e-mail nécessaire. Vous préférez discuter ?",
        whatsappCta: "Envoyer via WhatsApp",
        required: "Obligatoire",
      },
      details: {
        address: "Adresse",
        phones: "Téléphone",
        email: "E-mail",
        hours: "Horaires",
        hoursValue: "Lun–Ven 8h00–18h00 · 24/7 sous contrat de support",
        map: "Ouvrir dans Google Maps",
      },
    },
    aboutPage: {
      title: "Un partenaire unique et responsable pour la technologie et l'infrastructure",
      identityTitle: "Identité de l'entreprise",
      visionTitle: "Notre vision",
      vision: "Devenir un leader de confiance des solutions technologiques et du négoce général, en fournissant des services IT de classe mondiale qui portent la transformation numérique à travers l'Afrique.",
      missionTitle: "Notre mission",
      mission: "Fournir des solutions et des produits innovants, fiables et économiques qui renforcent l'efficacité et la sécurité des organisations et des particuliers, tout en favorisant la réussite durable de nos clients.",
      futureTitle: "Où va Maxventures",
    },
    caseStudiesPage: {
      eyebrow: "Éprouvé sur le terrain",
      title: "Études de cas & références clients",
      lead: "Des projets réels, certifiés achevés par les clients eux-mêmes. Chaque mission ci-dessous est appuyée par un certificat officiel d'achèvement des travaux — disponible pour les appels d'offres et les revues de due diligence.",
      certificateNote: "Appuyé par un certificat d'achèvement des travaux signé",
      servicesLabel: "Services livrés",
      cta: "Discuter d'un projet similaire",
      homeTitle: "Éprouvé sur le terrain",
      homeLead: "Des projets certifiés achevés par des organisations qui ne peuvent pas se permettre d'interruption.",
      homeCta: "Lire les études de cas",
    },
    sectorsPage: {
      title: "Secteurs & références",
      lead: "Nous servons des organisations des secteurs public, éducatif, manufacturier, financier, commercial et privé au Rwanda.",
      referencesTitle: "Références pour appels d'offres",
      clientsTitle: "Des clients qui nous ont fait confiance",
      clientsLead: "Une sélection des organisations que nous avons servies au Rwanda — secteurs public, éducatif, hôtelier, manufacturier, financier, énergétique et de la construction.",
      andMore: "Et bien d'autres",
      referencesBody: "Lettres de référence et études de cas détaillées disponibles pour les soumissions d'appels d'offres et les vérifications préalables — sur demande et sous NDA le cas échéant.",
      requestReferences: "Demander des références",
    },
    vendorsPage: {
      title: "Écosystème technologique",
      lead: "Maxventures travaille avec un écosystème éprouvé de grands constructeurs mondiaux — pour éclairer les décisions d'achat, de déploiement et de support, afin que chaque recommandation repose sur la performance, pas sur le stock.",
      note: "Les noms et marques des constructeurs appartiennent à leurs propriétaires respectifs ; ils indiquent les écosystèmes que nous concevons, déployons et soutenons.",
    },
    deliveryPage: {
      title: "Le modèle de livraison Maxventures",
      lead: "Six étapes, une équipe responsable. Voici comment un besoin devient un environnement d'exploitation fiable et soutenu — pour un simple pare-feu comme pour tout un campus.",
    },
    privacyPage: { title: "Politique de confidentialité" },
    notFound: {
      title: "Page introuvable",
      body: "La page que vous recherchez n'existe pas ou a été déplacée.",
      cta: "Retour à l'accueil",
    },
    chat: {
      whatsapp: "Discutez avec nous sur WhatsApp",
      whatsappPrefill: "Bonjour Maxventures, je visite votre site web et j'aimerais me renseigner sur...",
    },
    langSwitch: "English",
    langSwitchShort: "EN",
  },
} as const;

export type UIStrings = (typeof ui)[Locale];

export const futureDirections: { en: { title: string; desc: string }; fr: { title: string; desc: string } }[] = [
  {
    en: { title: "Managed Security Services", desc: "Endpoint, firewall, monitoring, vulnerability checks and executive cyber reporting as monthly subscriptions." },
    fr: { title: "Services de sécurité managés", desc: "Postes, pare-feu, supervision, contrôles de vulnérabilité et rapports cyber pour dirigeants en abonnement mensuel." },
  },
  {
    en: { title: "Smart Facility Operations", desc: "CCTV, audio-visual, access control, UPS, HVAC, MEP, sensors and preventive maintenance bundled for schools, offices and hospitals." },
    fr: { title: "Exploitation intelligente des bâtiments", desc: "Vidéosurveillance, audiovisuel, contrôle d'accès, onduleurs, climatisation, MEP, capteurs et maintenance préventive pour écoles, bureaux et hôpitaux." },
  },
  {
    en: { title: "AI-Enabled Support", desc: "AI dashboards, Odoo-linked executive reporting, support-ticket intelligence and network-assistant workflows." },
    fr: { title: "Support augmenté par l'IA", desc: "Tableaux de bord IA, rapports de direction liés à Odoo, intelligence des tickets de support et assistants réseau." },
  },
  {
    en: { title: "Equipment-as-a-Service", desc: "Leasing at scale for CCTV, AV, laptops, Wi-Fi, UPS and infrastructure to reduce client capex barriers." },
    fr: { title: "Équipement en tant que service", desc: "Location à grande échelle de vidéosurveillance, AV, ordinateurs, Wi-Fi, onduleurs et infrastructures pour réduire les barrières d'investissement." },
  },
  {
    en: { title: "Data Protection & Continuity", desc: "Backup, disaster recovery, incident readiness and monitoring positioned as core resilience products." },
    fr: { title: "Protection des données & continuité", desc: "Sauvegarde, reprise d'activité, préparation aux incidents et supervision comme produits de résilience à part entière." },
  },
  {
    en: { title: "Regional Expansion", desc: "Rwanda execution as a base for Burundi, eastern DRC, Uganda and broader East-African supply needs." },
    fr: { title: "Expansion régionale", desc: "L'exécution au Rwanda comme base pour le Burundi, l'est de la RDC, l'Ouganda et les besoins d'approvisionnement est-africains." },
  },
];
