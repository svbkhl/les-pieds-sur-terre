export const PHONE = "0615745860";
export const PHONE_DISPLAY = "06 15 74 58 60";
export const ADDRESS = "2 Rue Aimé Levet, 74000 Annecy";
export const ZONE = "Annecy & alentours";
export const HOURS = "Lun – Sam · Ouvert jusqu'à 19h30";
export const GOOGLE_SCORE = "5/5";
export const GOOGLE_COUNT = "2 avis Google";

export const SERVICES = [
  {
    id: "taille-haies",
    icon: "✂️",
    number: "01",
    title: "Taille de haies",
    badge: "Grande hauteur & zones difficiles",
    description:
      "Taille précise de toutes vos haies, y compris en grande hauteur et sur terrains difficiles d'accès. Équipement adapté, finitions impeccables, évacuation comprise.",
    featured: true,
  },
  {
    id: "entretien-jardins",
    icon: "🌿",
    number: "02",
    title: "Entretien de jardins",
    badge: null,
    description:
      "Entretien régulier ou ponctuel. Tonte, désherbage, taille, soins des massifs — tout est fait avec soin pour un résultat impeccable à chaque passage.",
    featured: false,
  },
  {
    id: "amenagement",
    icon: "🌳",
    number: "03",
    title: "Aménagement paysager",
    badge: null,
    description:
      "Conception et réalisation d'espaces extérieurs sur mesure. Création de massifs, allées, plantations — un jardin pensé pour durer.",
    featured: false,
  },
  {
    id: "terrains-complexes",
    icon: "⛰️",
    number: "04",
    title: "Terrains en pente & complexes",
    badge: "Spécialité maison",
    description:
      "Intervention sur terrains escarpés, en pente, ou difficiles d'accès. Ce que d'autres refusent, nous le réalisons avec sécurité et précision.",
    featured: false,
  },
  {
    id: "travaux-exterieurs",
    icon: "🛠️",
    number: "05",
    title: "Travaux extérieurs",
    badge: null,
    description:
      "Tous types de travaux d'entretien extérieur adaptés à votre situation. Devis gratuit, intervention rapide à Annecy et alentours.",
    featured: false,
  },
] as const;

export const VALUES = [
  { icon: "⛰️", label: "Terrains difficiles" },
  { icon: "✓", label: "Travail impeccable" },
  { icon: "⚡", label: "Grande réactivité" },
  { icon: "🤝", label: "Relation conviviale" },
  { icon: "⏱️", label: "Délais respectés" },
  { icon: "📍", label: "Annecy & alentours" },
];

export const REVIEWS = [
  {
    initials: "PL",
    name: "Pierre L.",
    date: "Il y a 1 mois",
    text: "Intervention sur un jardin en forte pente que tous les autres paysagistes avaient refusé. Travail absolument impeccable, délais respectés. Un vrai professionnel sérieux et sympathique.",
  },
  {
    initials: "CB",
    name: "Claire B.",
    date: "Il y a 2 mois",
    text: "Taille de haies en grande hauteur réalisée avec une précision remarquable. Chantier propre, résultat parfait. Je recommande Les Pieds sur Terre sans la moindre hésitation.",
  },
];

export const STATS = [
  { value: "5/5", label: "Note Google" },
  { value: "19h30", label: "Ouvert jusqu'à" },
  { value: "74", label: "Haute-Savoie" },
];

export const NAV_SECTIONS = [
  { id: "about", label: "À propos" },
  { id: "services", label: "Services" },
  { id: "reviews", label: "Avis" },
  { id: "contact", label: "Contact" },
] as const;
