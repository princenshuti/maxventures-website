/**
 * The 3D ecosystem tour — a scroll-driven flight through a stylized facility.
 * Each stop anchors a zone of the building to the services delivered there.
 * Positions are scene-space coordinates consumed by BuildingScene.
 */
export interface TourLabel {
  pos: [number, number, number];
  en: string;
  fr: string;
}

export interface TourStop {
  key: string;
  /** Camera position at this stop. */
  cam: [number, number, number];
  /** Where the camera looks at this stop. */
  look: [number, number, number];
  /** Anchor point of the zone (used for the ecosystem connection lines). */
  anchor: [number, number, number];
  /** Service slugs surfaced on this stop's card. */
  services: string[];
  /** Floating device name tags shown while this stop is active. */
  labels: TourLabel[];
  en: { name: string; desc: string };
  fr: { name: string; desc: string };
}

export const tourStops: TourStop[] = [
  {
    key: "gate",
    cam: [3, 2.6, 21],
    look: [0, 1.4, 13.5],
    anchor: [0, 2, 13.5],
    services: ["cctv-smart-security", "access-control"],
    labels: [
      { pos: [-4.5, 3.9, 13.2], en: "IP CCTV camera", fr: "Caméra CCTV IP" },
      { pos: [0, 2.4, 13.5], en: "Automatic barrier", fr: "Barrière automatique" },
      { pos: [2.5, 2.6, 13.6], en: "Access reader", fr: "Lecteur d'accès" },
    ],
    en: {
      name: "The Gate",
      desc: "Every visit starts here — cameras that actually record and access that leaves an audit trail.",
    },
    fr: {
      name: "L'entrée",
      desc: "Tout commence ici — des caméras qui enregistrent vraiment et des accès qui laissent une trace.",
    },
  },
  {
    key: "yard",
    cam: [21, 4.5, 11],
    look: [15, 1.2, 0],
    anchor: [15, 2, 0],
    services: ["institutional-supply", "equipment-leasing", "retail-hardware", "general-trading"],
    labels: [
      { pos: [15, 4.2, -1], en: "Warehouse & stores", fr: "Entrepôt & stocks" },
      { pos: [17.6, 2.9, 2.6], en: "Delivery fleet", fr: "Flotte de livraison" },
    ],
    en: {
      name: "The Yard & Stores",
      desc: "Supply, leasing and trading — tender-ready procurement that arrives on schedule, with the paperwork right.",
    },
    fr: {
      name: "La cour & les stocks",
      desc: "Fourniture, location et négoce — des achats conformes aux appels d'offres, livrés à temps, dossiers en règle.",
    },
  },
  {
    key: "server-room",
    cam: [0.5, 2.4, 4.5],
    look: [-5.5, 1.2, -2.6],
    anchor: [-5.5, 1.5, -2.6],
    services: ["network-infrastructure", "power-ups"],
    labels: [
      { pos: [-5.5, 2.7, -2.6], en: "Server racks", fr: "Baies serveurs" },
      { pos: [-6.6, 1.8, 0.6], en: "UPS & batteries", fr: "Onduleur & batteries" },
    ],
    en: {
      name: "The Server Room",
      desc: "Clean racks, labelled cabling, sized UPS — the room everything else in the building depends on.",
    },
    fr: {
      name: "La salle serveurs",
      desc: "Baies propres, câblage étiqueté, onduleurs dimensionnés — la salle dont tout le bâtiment dépend.",
    },
  },
  {
    key: "ops-center",
    cam: [5, 2.9, 4.8],
    look: [5, 1.5, -3.8],
    anchor: [5, 1.6, -3],
    services: ["managed-it-support", "cybersecurity", "access-control"],
    labels: [
      { pos: [5, 3.4, -4.3], en: "NOC · SOC · BMS video wall", fr: "Mur d'images NOC · SOC · BMS" },
      { pos: [5, 2.1, -1.4], en: "24/7 monitoring team", fr: "Équipe de surveillance 24/7" },
    ],
    en: {
      name: "The Operations Center",
      desc: "NOC, SOC and BMS in one room — our team watches your networks, security and building systems around the clock, with the 24/7 support desk behind them.",
    },
    fr: {
      name: "Le centre d'opérations",
      desc: "NOC, SOC et BMS dans une même salle — notre équipe surveille vos réseaux, votre sécurité et vos bâtiments 24h/24, avec le support 24/7 derrière elle.",
    },
  },
  {
    key: "offices",
    cam: [9.5, 5.8, 8],
    look: [1.5, 4.2, 0],
    anchor: [2, 4.5, 0],
    services: ["managed-it-support"],
    labels: [
      { pos: [2, 5, 0.4], en: "Managed workstations", fr: "Postes de travail gérés" },
      { pos: [0.5, 6.3, 0], en: "Wi-Fi access point", fr: "Borne Wi-Fi" },
    ],
    en: {
      name: "The Offices",
      desc: "Where your team works — devices managed, Wi-Fi that holds, and a helpdesk one call away.",
    },
    fr: {
      name: "Les bureaux",
      desc: "Là où votre équipe travaille — postes gérés, Wi-Fi stable et assistance à un appel.",
    },
  },
  {
    key: "boardroom",
    cam: [-9.5, 8.6, 7],
    look: [-2.5, 7.3, -1],
    anchor: [-3, 7.5, -1],
    services: ["audio-visual"],
    labels: [
      { pos: [-7.5, 8.8, -1], en: "4K video wall", fr: "Mur d'images 4K" },
      { pos: [-3, 7.5, 0.2], en: "Conference system", fr: "Système de conférence" },
    ],
    en: {
      name: "The Boardroom",
      desc: "One touch starts the meeting — conferencing, displays and audio designed as a single system.",
    },
    fr: {
      name: "La salle de conseil",
      desc: "Une touche lance la réunion — visioconférence, écrans et audio conçus comme un seul système.",
    },
  },
  {
    key: "rooftop",
    cam: [7, 13.5, 9],
    look: [0, 9.4, -1],
    anchor: [0, 10, -1],
    services: ["hvac-cooling", "mep-systems"],
    labels: [
      { pos: [0, 11.4, -2], en: "Cooling units", fr: "Unités de climatisation" },
      { pos: [0, 10.2, 1], en: "MEP services", fr: "Réseaux MEP" },
    ],
    en: {
      name: "The Plant Level",
      desc: "Cooling, power distribution, mechanical works — the physical systems that keep digital operations alive.",
    },
    fr: {
      name: "Le niveau technique",
      desc: "Climatisation, distribution électrique, travaux mécaniques — les systèmes physiques qui font vivre le numérique.",
    },
  },
  {
    key: "ecosystem",
    cam: [22, 17, 24],
    look: [0, 7, 0],
    anchor: [0, 16, 0],
    services: ["cybersecurity", "cloud-backup-dr", "web-apps-automation"],
    labels: [{ pos: [0, 18.6, 0], en: "Cloud & automation", fr: "Cloud & automatisation" }],
    en: {
      name: "One Connected Ecosystem",
      desc: "Security, cloud and automation tie every zone together — monitored from our Operations Center, backed by one accountable partner, one SLA, one phone number.",
    },
    fr: {
      name: "Un écosystème connecté",
      desc: "Sécurité, cloud et automatisation relient chaque zone — supervisées depuis notre centre d'opérations, avec un partenaire responsable, un SLA, un numéro.",
    },
  },
];

export const tourUi = {
  en: {
    eyebrow: "The Maxventures ecosystem",
    title: "Walk through a building we run",
    lead: "Every service we deliver lives somewhere in a real facility. Scroll to fly from the gate to the cloud — past the server room, our 24/7 operations center, the boardroom and the plant level — and see how it all connects.",
    hint: "Scroll to explore",
    skip: "Skip the tour",
    stopLabel: "Stop",
    fallbackNote: "Interactive 3D tour available on devices with WebGL and motion enabled.",
  },
  fr: {
    eyebrow: "L'écosystème Maxventures",
    title: "Visitez un bâtiment que nous exploitons",
    lead: "Chaque service que nous livrons vit quelque part dans un bâtiment réel. Faites défiler pour voler de l'entrée jusqu'au cloud — en passant par la salle serveurs, notre centre d'opérations 24/7, la salle de conseil et le niveau technique — et voyez comment tout se connecte.",
    hint: "Faites défiler pour explorer",
    skip: "Passer la visite",
    stopLabel: "Étape",
    fallbackNote: "Visite 3D interactive disponible sur les appareils avec WebGL et animations activées.",
  },
} as const;
