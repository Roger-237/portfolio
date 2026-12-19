// Tout le contenu du portfolio est ici : modifier ce fichier suffit pour mettre le site à jour.

export const profile = {
  name: "Ntoko Roger Laurant",
  shortName: "Roger Ntoko",
  headline: "Développeur full-stack & IA",
  status: "Étudiant en génie informatique à l’INPTIC",
  location: "Libreville, Gabon",
  avatar: "/roger-costume.jpg",
  // `*mots*` s'affichent en orange
  bannerText:
    "*Simplifier* la complexité,\ntrouver des solutions efficaces et robustes\nest le fondement de mon expertise\npour transformer chaque perturbation\nen *opportunités*",
  tagline: "Du code utile, pensé pour l’Afrique.",
  phone: "+241 065406978",
  whatsapp: "241062896159",
  email: "pendingpending373@gmail.com",
  github: "https://github.com/Roger-237",
  linkedin: "https://www.linkedin.com/in/ntoko-roger-laurant-340522373",
  since: 2024,
  bio: [
    "Je suis Roger, développeur gabonais basé à Libreville et étudiant en génie informatique à l’INPTIC. Je conçois des applications web et mobiles de bout en bout : base de données, API, interface et déploiement.",
    "En 2026, Marga AI, mon assistant de gestion pour commerçants piloté par la voix et WhatsApp, a remporté la 1re place du Challenge Agentic AI by Qhala au Gabon, puis la 2e place de la finale continentale à Nairobi.",
    "Je m’intéresse aussi aux réseaux et à la cybersécurité : routage, VPN, détection d’intrusions. Mon objectif : construire des outils simples, fiables et vraiment utiles au quotidien.",
  ],
};

export type Category = "web" | "reseau";

export const categories: { id: Category; label: string }[] = [
  { id: "web", label: "Web, mobile & IA" },
  { id: "reseau", label: "Réseaux & cybersécurité" },
];

export type Project = {
  slug: string;
  title: string;
  category: Category;
  kind: string;
  summary: string;
  description: string[];
  tags: string[];
  url?: string;
  /** Capture d'écran 4K (3840×2160) dans /public/projets ; sans image, une couverture est générée. */
  cover?: string;
  award?: string;
  client?: string;
  year?: string;
};

export const projects: Project[] = [
  {
    slug: "marga-ai",
    title: "Marga AI",
    category: "web",
    kind: "Assistant IA",
    summary:
      "Assistant de gestion pour commerçants : ventes à crédit, dettes, rappels de paiement et stock, par la voix, le texte ou la photo, dans l’application ou sur WhatsApp.",
    description: [
      "Beaucoup de commerçants tiennent encore leurs comptes dans un cahier. Marga leur permet de tenir leur boutique d’un simple message vocal : le commerçant parle, Marga comprend et enregistre la vente, le crédit, le paiement ou l’arrivage de stock.",
      "L’assistant suit les dettes de chaque client, envoie des rappels de paiement et alerte quand le stock baisse. Il fonctionne dans l’application web comme directement dans WhatsApp, sans rien à installer.",
      "Le projet a remporté la 1re place du Challenge Agentic AI by Qhala au Gabon, organisé avec le Centre gabonais de l’innovation, puis la 2e place de la finale continentale à Nairobi (Kenya), organisée par Qhala en partenariat avec la Fondation Gates.",
    ],
    tags: ["IA agentique", "WhatsApp", "Commande vocale", "Gestion de stock"],
    url: "https://marga.yassinedigitech.com/",
    cover: "/projets/marga-4k.jpg",
    award: "1er au Gabon et 2e en Afrique au Challenge Agentic AI by Qhala",
    year: "2026",
  },
  {
    slug: "stackhealth",
    title: "StackHealth",
    category: "web",
    kind: "Santé numérique",
    summary:
      "Portail de santé numérique pour le Gabon : un agent IA écoute, repère l’urgence, donne les premiers conseils et oriente vers un lieu de soins ou une pharmacie.",
    description: [
      "Le patient décrit ce qui lui arrive. L’agent vérifie d’abord les signes d’urgence, puis pose les questions utiles une par une : pour qui, l’âge, la température, depuis quand. Ses conseils s’appuient sur des fiches relues (OMS, programmes nationaux) : premiers gestes et signes qui doivent faire consulter, jamais de diagnostic ni de dose.",
      "Les pharmacies reliées tiennent leurs stocks et leurs prix à jour. L’agent reconnaît les noms de marque courants au Gabon, indique les pharmacies ouvertes qui ont le médicament près de chez soi avec le prix en FCFA, et prévient sur WhatsApp ou Telegram quand un produit en rupture revient en stock.",
      "Chaque patient a un dossier médical unique qui le suit d’un hôpital à l’autre. Il voit qui l’a consulté grâce à un journal des accès infalsifiable, peut retirer un accès à tout moment, et reçoit ses ordonnances signées avec un code de retrait.",
    ],
    tags: ["IA agentique", "Santé", "Dossier médical", "Pharmacies", "WhatsApp"],
    url: "https://stack-health-seven.vercel.app/",
    cover: "/projets/stackhealth-4k.jpg",
    year: "2026",
  },
  {
    slug: "cnx-one",
    title: "CNX-One",
    category: "web",
    kind: "Plateforme de gestion",
    summary:
      "Plateforme de gestion d’entreprise tout-en-un (ventes, CRM, facturation, paie, agents IA) conforme OHADA, développée pour CNX 4.0.",
    description: [
      "CNX-One réunit dans un seul espace les outils dont une entreprise a besoin au quotidien : ventes, relation client, facturation et paie.",
      "La plateforme respecte le cadre comptable OHADA et intègre des agents IA pour automatiser les tâches répétitives. Elle s’installe comme une application sur mobile et sur ordinateur.",
    ],
    tags: ["ERP", "CRM", "Facturation", "Paie", "OHADA", "Agents IA"],
    url: "https://cnx-one.com/",
    cover: "/projets/cnx-one-4k.jpg",
    client: "CNX 4.0",
  },
  {
    slug: "cnx-link",
    title: "CNX LINK",
    category: "web",
    kind: "Plateforme partenaires",
    summary: "Plateforme unifiée de l’écosystème partenaires de CNX 4.0, à Libreville.",
    description: [
      "CNX LINK rassemble l’écosystème des partenaires de CNX 4.0 sur une plateforme unique : présentation des services, mise en relation et suivi des collaborations.",
    ],
    tags: ["Plateforme web", "Écosystème partenaires"],
    url: "https://cnxlink.cnx4-0.com/login",
    cover: "/projets/cnx-link-4k.jpg",
    client: "CNX 4.0",
  },
  {
    slug: "commune-de-moanda",
    title: "Site de la Commune de Moanda",
    category: "web",
    kind: "Site institutionnel",
    summary:
      "Site officiel de la ville : informations, démarches administratives et actualités municipales.",
    description: [
      "Le site permet aux habitants de Moanda de préparer leurs démarches, de signaler un problème et de suivre l’actualité et l’agenda de la commune.",
      "Il présente la mairie, ses services et ses projets, avec une navigation pensée pour le mobile.",
    ],
    tags: ["Site institutionnel", "Démarches en ligne", "Actualités"],
    url: "https://ville-monada.vercel.app/",
    cover: "/projets/moanda-4k.jpg",
    client: "Commune de Moanda",
  },
  {
    slug: "ridewave",
    title: "RideWave",
    category: "web",
    kind: "Location de véhicules",
    summary: "Service de location et de réservation de véhicules en ligne.",
    description: [
      "RideWave permet de choisir un type de véhicule, des dates et un lieu de retrait, puis de réserver en quelques clics.",
      "L’application gère les comptes clients, le catalogue des véhicules disponibles et les réservations.",
    ],
    tags: ["Réservation", "Catalogue", "Comptes clients"],
    url: "https://ride-wave-two.vercel.app/",
    cover: "/projets/ridewave-4k.jpg",
  },
  {
    slug: "quizmaster",
    title: "QuizMaster",
    category: "web",
    kind: "Application de quiz",
    summary: "Plateforme interactive de test de connaissances.",
    description: [
      "QuizMaster propose des quiz sur plusieurs sujets, avec des questions chronométrées et un classement général des joueurs.",
      "Chaque joueur crée son compte et suit sa progression partie après partie.",
    ],
    tags: ["Quiz", "Classement", "Comptes joueurs"],
    url: "https://projet-programmation-web.vercel.app/",
    cover: "/projets/quizmaster-4k.jpg",
  },
  {
    slug: "portfolio",
    title: "Portfolio personnel",
    category: "web",
    kind: "Site vitrine",
    summary:
      "Ce site : mon portfolio, qui présente mes projets, mon parcours et mes compétences, avec une prise de contact directe par WhatsApp ou e-mail.",
    description: [
      "Le site est construit avec Next.js 16, React 19, TypeScript et Tailwind CSS 4. Toutes les pages sont générées à l’avance : elles s’affichent vite, même avec une connexion lente.",
      "Tout le contenu (profil, projets, distinctions, compétences) se trouve dans un seul fichier : ajouter un projet revient à ajouter quelques lignes. Les captures des applications sont en 4K et chaque page projet a sa propre image d’aperçu pour les partages sur WhatsApp et LinkedIn.",
      "Le formulaire de contact fonctionne sans serveur : il ouvre le message dans WhatsApp ou dans la messagerie du visiteur. Le site est hébergé sur Vercel et se met à jour automatiquement à chaque envoi sur GitHub.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel", "SEO"],
    url: "https://roger-ntoko.vercel.app/",
    cover: "/projets/portfolio-4k.jpg",
    year: "2026",
  },
  {
    slug: "hotel-gabon",
    title: "Hotel Gabon",
    category: "web",
    kind: "Réservation hôtelière",
    summary: "Plateforme de réservation hôtelière en ligne.",
    description: [
      "Hotel Gabon permet de consulter les chambres disponibles et de réserver un séjour en ligne, avec un espace de gestion des réservations.",
    ],
    tags: ["Réservation", "Hôtellerie", "Python"],
    url: "https://ntoko.pythonanywhere.com/",
  },
  {
    slug: "examen-en-ligne",
    title: "Plateforme d’examen en ligne",
    category: "web",
    kind: "E-learning",
    summary: "Système d’organisation et de gestion d’examens en ligne.",
    description: [
      "La plateforme permet de créer des examens, de les faire passer en ligne et de gérer les résultats des candidats.",
    ],
    tags: ["Examens", "Gestion des résultats", "Python"],
    url: "https://examen.pythonanywhere.com/",
  },
  {
    slug: "siem-cybersecurite",
    title: "Solution SIEM",
    category: "reseau",
    kind: "Cybersécurité",
    summary:
      "Déploiement d’une solution SIEM pour la détection de menaces en temps réel et l’analyse de logs.",
    description: [
      "Mise en place d’une plateforme de supervision de sécurité réunissant Security Onion, Suricata, Zeek et Wazuh.",
      "Suricata et Zeek analysent le trafic réseau, Wazuh surveille les postes et les serveurs, et Security Onion centralise les alertes et les journaux pour détecter les menaces en temps réel.",
    ],
    tags: ["Security Onion", "Suricata", "Zeek", "Wazuh", "SIEM"],
  },
  {
    slug: "vpn-ipsec-pfsense",
    title: "VPN IPsec site-à-site",
    category: "reseau",
    kind: "Réseau sécurisé",
    summary:
      "Mise en place d’un VPN IPsec site-à-site avec pfSense, sécurisant les communications entre deux sites distants.",
    description: [
      "Configuration de deux pare-feu pfSense reliés par un tunnel IPsec, pour que deux réseaux distants communiquent comme s’ils étaient sur le même site, avec un trafic chiffré.",
    ],
    tags: ["pfSense", "IPsec", "VPN", "Pare-feu"],
  },
  {
    slug: "reseau-gabon-television",
    title: "Réseau Gabon Télévision",
    category: "reseau",
    kind: "Infrastructure réseau",
    summary:
      "Conception et déploiement d’un réseau complet pour Gabon Télévision : routage inter-VLAN sur switch de niveau 3 et service DHCP.",
    description: [
      "Découpage du réseau en VLAN par service, routage inter-VLAN sur un switch de niveau 3 et configuration d’un serveur DHCP pour la distribution automatique des adresses IP.",
    ],
    tags: ["VLAN", "Switch niveau 3", "DHCP", "Cisco"],
    client: "Gabon Télévision",
  },
];

export const awards = [
  {
    year: "2026",
    title: "Challenge Agentic AI by Qhala (Gabon)",
    detail:
      "Lauréat, 1re place du challenge national organisé avec le Centre gabonais de l’innovation (CGI), avec le projet Marga AI.",
    highlight: true,
  },
  {
    year: "2026",
    title: "Challenge Agentic AI by Qhala (Afrique)",
    detail:
      "2e place de la finale continentale à Nairobi (Kenya), organisée par Qhala en partenariat avec la Fondation Gates (du 16 au 20 novembre 2026).",
    highlight: true,
  },
  { year: "2026", title: "Concours de l’Artisan 2026", detail: "Lauréat du Concours de l’Artisan 2026." },
  {
    year: "2024 à 2025",
    title: "Concours IA & Robotique",
    detail: "Participation au concours organisé par Gabtrotter : conception d’une poubelle intelligente.",
  },
  {
    year: "2024 à 2025",
    title: "DevFest Libreville",
    detail: "Présentation du projet de poubelle intelligente au DevFest, organisé par l’ANINF.",
  },
];

export const education = [
  {
    years: "2024 à 2028",
    school: "Institut National de la Poste, des Technologies de l’Information et de la Télécommunication (INPTIC)",
    degree: "Licence professionnelle (en cours)",
    detail:
      "2e année, préparation du DTS (Diplôme de Technicien Supérieur). Algorithmique, programmation, maintenance informatique.",
  },
  {
    years: "2023 à 2024",
    school: "Lycée Bilingue de Buea, Cameroun",
    degree: "Baccalauréat, série TI (scientifique)",
    detail: "Une base solide en logique mathématique et en résolution de problèmes.",
  },
];

export const certifications = [
  { date: "2025", title: "CCNA 1 : Introduction aux réseaux", issuer: "Cisco" },
  { date: "2025", title: "CCNA 2 : Commutation, routage et sans fil", issuer: "Cisco" },
  { date: "2025", title: "Cybersecurity 1", issuer: "Cisco" },
  { date: "Juillet 2025", title: "Introduction à la cybersécurité", issuer: "Cisco · INPTIC" },
  { date: "Décembre 2025", title: "IA et robotique", issuer: "Centre Culturel Américain de Glass" },
  { date: "Décembre 2025", title: "Reconnaissance de projet au DevFest Libreville", issuer: "ANINF" },
];

export const skills = [
  { group: "Frontend", items: ["React", "Angular", "HTML", "CSS", "JavaScript"] },
  { group: "Backend", items: ["NestJS", "Express", "Django", "Laravel", "Spring Boot"] },
  { group: "Bases de données", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { group: "Mobile", items: ["Flutter", "Dart"] },
  { group: "Systèmes & réseaux", items: ["Linux (serveurs)", "VLAN", "Switch niveau 3", "DHCP", "pfSense", "VPN IPsec"] },
  { group: "Cybersécurité", items: ["Security Onion", "Suricata", "Zeek", "Wazuh"] },
];

export const claudeSkills = {
  title: "Compétences IA Claude",
  intro:
    "Je travaille au quotidien avec l’écosystème Claude d’Anthropic pour concevoir, coder et connecter des agents IA à de vrais outils.",
  items: [
    { name: "Claude Code", icon: "code", detail: "Développement assisté par agent, dans le terminal et l’éditeur." },
    { name: "Claude Design", icon: "design", detail: "Maquettes, prototypes et interfaces conçus et itérés avec Claude." },
    { name: "MCP", icon: "mcp", detail: "Model Context Protocol : relier Claude à des outils et des données." },
    { name: "Connectors", icon: "connectors", detail: "Brancher Claude sur les services existants : documents, agenda, bases…" },
    { name: "Plugins", icon: "plugins", detail: "Étendre Claude avec des commandes et des comportements sur mesure." },
    { name: "Skills", icon: "skills", detail: "Savoir-faire réutilisables que Claude charge à la demande." },
  ],
} as const;

export const languages = [
  { name: "Français", level: "Avancé" },
  { name: "Anglais", level: "Avancé" },
];
