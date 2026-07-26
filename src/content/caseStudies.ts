/**
 * Case studies backed by formal Certificates of Work Completion issued by the
 * clients. Quotes are verbatim (lightly trimmed) from those certificates —
 * keep them faithful to the source documents.
 */

export type CaseStudyCopy = {
  sector: string;
  title: string;
  summary: string;
  body: string[];
  services: string[];
  quote: { text: string; author: string; role: string };
};

export type CaseStudy = {
  key: string;
  client: string;
  en: CaseStudyCopy;
  fr: CaseStudyCopy;
};

export const caseStudies: CaseStudy[] = [
  {
    key: "crystal-ventures",
    client: "Crystal Ventures Ltd",
    en: {
      sector: "Investment group",
      title: "Group-wide IT, security & ERP partner",
      summary:
        "Managed network, cybersecurity and SAP integration support for Rwanda's largest investment group — plus on-schedule enterprise hardware supply.",
      body: [
        "Rwanda's largest investment group needed one accountable partner for its network, security and ERP environment. Under a service agreement running since October 2024, Maxventures delivers the full stack: network infrastructure assessment, fine-tuning and full topology design; cybersecurity audits with vulnerability remediation and firewall / IDS-IPS implementation; ERP integration support across SAP Business One and SAP S/4HANA; and managed services with monitoring, maintenance and knowledge transfer to the internal IT team.",
        "In parallel, Maxventures fulfils the group's hardware purchase orders — laptops, tablets, servers, networking and storage — delivered on schedule and accepted without defects.",
      ],
      services: ["Managed IT", "Cybersecurity", "Networking", "ERP integration", "Hardware supply"],
      quote: {
        text: "Maxventures demonstrated professionalism, strong technical expertise, and reliability throughout the engagement. We confidently recommend Maxventures for similar projects involving network & security services consultancy, cybersecurity, and ERP integration.",
        author: "Vlady Terimbere",
        role: "Group IT Director, Crystal Ventures Ltd",
      },
    },
    fr: {
      sector: "Groupe d'investissement",
      title: "Partenaire IT, sécurité & ERP du groupe",
      summary:
        "Réseau managé, cybersécurité et intégration SAP pour le plus grand groupe d'investissement du Rwanda — plus la fourniture de matériel livrée dans les délais.",
      body: [
        "Le plus grand groupe d'investissement du Rwanda cherchait un partenaire unique et responsable pour son réseau, sa sécurité et son environnement ERP. Dans le cadre d'un contrat de services en vigueur depuis octobre 2024, Maxventures livre l'ensemble : évaluation et optimisation de l'infrastructure réseau avec conception complète de la topologie ; audits de cybersécurité avec remédiation des vulnérabilités et déploiement de pare-feu / IDS-IPS ; support d'intégration ERP sur SAP Business One et SAP S/4HANA ; et services managés avec supervision, maintenance et transfert de compétences à l'équipe IT interne.",
        "En parallèle, Maxventures honore les bons de commande matériels du groupe — ordinateurs portables, tablettes, serveurs, équipements réseau et stockage — livrés dans les délais et acceptés sans défaut.",
      ],
      services: ["IT managé", "Cybersécurité", "Réseaux", "Intégration ERP", "Fourniture de matériel"],
      quote: {
        text: "Maxventures a fait preuve de professionnalisme, d'une solide expertise technique et de fiabilité tout au long de la mission. Nous recommandons Maxventures en toute confiance pour des projets similaires de conseil réseau et sécurité, de cybersécurité et d'intégration ERP.",
        author: "Vlady Terimbere",
        role: "Directeur IT du groupe, Crystal Ventures Ltd",
      },
    },
  },
  {
    key: "auca",
    client: "Adventist University of Central Africa (AUCA)",
    en: {
      sector: "Higher education",
      title: "Enterprise server infrastructure, delivered turnkey",
      summary:
        "Supply, installation and commissioning of an enterprise server platform — tested, validated and handed over fully operational with warranty and support.",
      body: [
        "AUCA required an enterprise server platform delivered as a turnkey project. Maxventures supplied the server, installed and configured the operating system and server environment, ran performance testing and system validation, and handed over a fully operational, warrantied system with technical support.",
        "The university certified the system as fully functional and performing satisfactorily, executed in accordance with industry best practices.",
      ],
      services: ["Server infrastructure", "Deployment & commissioning", "Warranty & support"],
      quote: {
        text: "Based on our experience, we confidently recommend Maxventures for similar projects involving server infrastructure, storage systems, and IT infrastructure deployment.",
        author: "Chief of Logistics",
        role: "Adventist University of Central Africa",
      },
    },
    fr: {
      sector: "Enseignement supérieur",
      title: "Infrastructure serveur d'entreprise, clé en main",
      summary:
        "Fourniture, installation et mise en service d'une plateforme serveur d'entreprise — testée, validée et remise pleinement opérationnelle avec garantie et support.",
      body: [
        "L'AUCA avait besoin d'une plateforme serveur d'entreprise livrée clé en main. Maxventures a fourni le serveur, installé et configuré le système d'exploitation et l'environnement serveur, réalisé les tests de performance et la validation du système, puis remis un système pleinement opérationnel, sous garantie et avec support technique.",
        "L'université a certifié le système comme pleinement fonctionnel et performant, exécuté selon les meilleures pratiques du secteur.",
      ],
      services: ["Infrastructure serveur", "Déploiement & mise en service", "Garantie & support"],
      quote: {
        text: "Sur la base de notre expérience, nous recommandons Maxventures en toute confiance pour des projets similaires d'infrastructure serveur, de systèmes de stockage et de déploiement d'infrastructure IT.",
        author: "Chef de la logistique",
        role: "Adventist University of Central Africa",
      },
    },
  },
  {
    key: "ruliba-clays",
    client: "Ruliba Clays Ltd",
    en: {
      sector: "Manufacturing",
      title: "IT infrastructure upgrade & modernization",
      summary:
        "Enterprise equipment supply, network build-out and server & storage commissioning for Rwanda's leading clay-products manufacturer.",
      body: [
        "Rwanda's leading clay-products manufacturer engaged Maxventures across multiple purchase orders: enterprise IT equipment (servers, laptops and networking devices), installation and configuration of network infrastructure, deployment and commissioning of enterprise server and storage systems, and system optimization as part of a broader infrastructure modernization.",
        "All items were supplied in full compliance with purchase-order specifications, delivered on schedule and accepted without defects.",
      ],
      services: ["Network infrastructure", "Server & storage", "Hardware supply", "Modernization"],
      quote: {
        text: "All items were supplied in full compliance with our purchase order specifications, delivered on schedule, and accepted without defects. Maxventures consistently demonstrated professionalism, product expertise, and reliability across all supply engagements.",
        author: "Benon Ngezahayo",
        role: "Finance and Admin Director, Ruliba Clays Ltd",
      },
    },
    fr: {
      sector: "Industrie",
      title: "Mise à niveau et modernisation de l'infrastructure IT",
      summary:
        "Fourniture d'équipements d'entreprise, déploiement réseau et mise en service serveurs & stockage pour le premier fabricant de produits en argile du Rwanda.",
      body: [
        "Le premier fabricant de produits en argile du Rwanda a fait appel à Maxventures dans le cadre de plusieurs bons de commande : équipements IT d'entreprise (serveurs, ordinateurs portables et équipements réseau), installation et configuration de l'infrastructure réseau, déploiement et mise en service de systèmes serveurs et de stockage d'entreprise, et optimisation des systèmes dans le cadre d'une modernisation plus large de l'infrastructure.",
        "Tous les articles ont été fournis en conformité totale avec les spécifications des bons de commande, livrés dans les délais et acceptés sans défaut.",
      ],
      services: ["Infrastructure réseau", "Serveurs & stockage", "Fourniture de matériel", "Modernisation"],
      quote: {
        text: "Tous les articles ont été fournis en conformité totale avec les spécifications de nos bons de commande, livrés dans les délais et acceptés sans défaut. Maxventures a constamment fait preuve de professionnalisme, d'expertise produit et de fiabilité.",
        author: "Benon Ngezahayo",
        role: "Directeur financier et administratif, Ruliba Clays Ltd",
      },
    },
  },
];
