// Informations générales du site
export const SITE_INFO = {
  name: "Centre d'Aide Communautaire",
  tagline: "Ensemble pour un avenir meilleur",
  description: "Nous œuvrons chaque jour pour améliorer les conditions de vie de notre communauté à travers l'éducation, la santé et le développement social.",
  email: "contact@centre-aide.tg",
  phone: "+228 12 34 56 78",
  whatsapp: "+228 12 34 56 78",
  address: {
    street: "123 Rue de l'Espoir",
    district: "Quartier Nyékonakpoè",
    city: "Lomé",
    country: "Togo"
  },
  hours: {
    weekdays: "8h00 - 17h00",
    saturday: "8h00 - 12h00",
    sunday: "Fermé"
  }
};

// Réseaux sociaux
export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/centre-aide-communautaire",
  twitter: "https://twitter.com/centre_aide",
  instagram: "https://instagram.com/centre_aide_communautaire",
  linkedin: "https://linkedin.com/company/centre-aide-communautaire"
};

// Statistiques du centre
export const STATS = {
  beneficiaries: "500+",
  projects: "25+",
  partners: "10+",
  experience: "5"
};

// Domaines d'intervention
export const SERVICES = [
  {
    id: "education",
    name: "Éducation",
    description: "Programmes d'alphabétisation et de formation professionnelle pour tous les âges.",
    icon: "BookOpen",
    color: "from-blue-500 to-blue-600"
  },
  {
    id: "health",
    name: "Santé",
    description: "Campagnes de sensibilisation et accès aux soins de santé de base.",
    icon: "Stethoscope",
    color: "from-green-500 to-green-600"
  },
  {
    id: "social",
    name: "Développement Social",
    description: "Projets communautaires pour améliorer les conditions de vie.",
    icon: "Users",
    color: "from-purple-500 to-purple-600"
  }
];

// Valeurs du centre
export const VALUES = [
  {
    name: "Compassion",
    description: "Nous agissons avec empathie et bienveillance envers tous ceux que nous servons.",
    icon: "Heart",
    color: "from-red-500 to-pink-500"
  },
  {
    name: "Solidarité",
    description: "Nous croyons en la force de l'union et du travail collectif pour créer le changement.",
    icon: "Users",
    color: "from-blue-500 to-indigo-500"
  },
  {
    name: "Excellence",
    description: "Nous nous efforçons d'offrir des services de qualité et des résultats durables.",
    icon: "Award",
    color: "from-yellow-500 to-orange-500"
  },
  {
    name: "Innovation",
    description: "Nous adoptons des approches créatives pour résoudre les défis communautaires.",
    icon: "Lightbulb",
    color: "from-green-500 to-teal-500"
  }
];

// Témoignages
export const TESTIMONIALS = [
  {
    name: "Marie Kouassi",
    role: "Bénéficiaire du programme d'alphabétisation",
    content: "Grâce au centre, j'ai appris à lire et écrire. Maintenant je peux aider mes enfants avec leurs devoirs.",
    avatar: "/api/placeholder/60/60",
    rating: 5
  },
  {
    name: "Jean Baptiste",
    role: "Participant aux formations professionnelles",
    content: "La formation en menuiserie m'a permis de créer ma propre entreprise et de subvenir aux besoins de ma famille.",
    avatar: "/api/placeholder/60/60",
    rating: 5
  },
  {
    name: "Fatou Diallo",
    role: "Mère de famille",
    content: "Les campagnes de santé ont sauvé la vie de mon enfant. Je suis reconnaissante pour tout ce que fait le centre.",
    avatar: "/api/placeholder/60/60",
    rating: 5
  }
];

// Équipe
export const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Dr. Amina Koffi",
    role: "Directrice Générale",
    department: "Direction",
    bio: "Médecin de formation avec 15 ans d'expérience dans le développement communautaire.",
    specialties: ["Santé publique", "Gestion de projets", "Leadership"],
    email: "amina.koffi@centre-aide.tg",
    phone: "+228 12 34 56 78"
  },
  {
    id: 2,
    name: "Jean-Baptiste Mensah",
    role: "Coordinateur des Programmes",
    department: "Programmes",
    bio: "Spécialiste en développement social avec une expertise en gestion de programmes éducatifs.",
    specialties: ["Éducation", "Formation professionnelle", "Suivi-évaluation"],
    email: "jean.mensah@centre-aide.tg",
    phone: "+228 12 34 56 79"
  }
];

// Options de don
export const DONATION_AMOUNTS = [
  { value: "5000", label: "5,000 FCFA", impact: "Fourniture de matériel scolaire pour 2 enfants" },
  { value: "10000", label: "10,000 FCFA", impact: "Vaccination complète d'un enfant" },
  { value: "25000", label: "25,000 FCFA", impact: "Formation d'alphabétisation pour 1 adulte (1 mois)" },
  { value: "50000", label: "50,000 FCFA", impact: "Kit de formation professionnelle complet" },
  { value: "100000", label: "100,000 FCFA", impact: "Construction d'une latrine familiale" },
  { value: "250000", label: "250,000 FCFA", impact: "Équipement complet d'une salle de classe" }
];

// Méthodes de paiement
export const PAYMENT_METHODS = [
  {
    id: "tmoney",
    name: "T-Money",
    description: "Paiement mobile via T-Money",
    icon: "Smartphone",
    color: "from-blue-500 to-blue-600",
    available: true
  },
  {
    id: "flooz",
    name: "Flooz",
    description: "Paiement mobile via Flooz",
    icon: "Smartphone",
    color: "from-orange-500 to-orange-600",
    available: true
  },
  {
    id: "paypal",
    name: "PayPal",
    description: "Paiement international via PayPal",
    icon: "Globe",
    color: "from-blue-600 to-blue-700",
    available: true
  },
  {
    id: "card",
    name: "Carte Bancaire",
    description: "Visa, Mastercard, American Express",
    icon: "CreditCard",
    color: "from-gray-600 to-gray-700",
    available: true
  }
];
