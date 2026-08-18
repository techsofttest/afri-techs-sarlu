export interface Product {
  id: string;
  tag: string;
  category: string;
  categoryName: string;
  title: string;
  desc: string;
  img: string;
  price: string;
  priceValue: number;
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  img: string;
}

export const mockProducts: Product[] = [
  {
    id: "agri-1",
    tag: "Machines",
    category: "agri",
    categoryName: "Machinisme Agricole",
    title: "Euro 50 Plus Powerhouse",
    desc: "Tracteur puissant de 50 HP idéal pour les petites et moyennes exploitations.",
    img: "/products/machines/EURO-50-Plus-Powerhouse-1.jpg",
    price: "9 800 €",
    priceValue: 9800,
    inStock: true
  },
  {
    id: "agri-2",
    tag: "Outillage",
    category: "agri",
    categoryName: "Machinisme Agricole",
    title: "Rotavator Fixe 1.2m",
    desc: "Fraise rotative robuste pour la préparation et le fraisage du sol.",
    img: "/products/machines/bahce-tipi-sabit-rotovator-on-1170x500.png",
    price: "1 450 €",
    priceValue: 1450,
    inStock: true
  },
  {
    id: "agri-3",
    tag: "Outillage",
    category: "agri",
    categoryName: "Machinisme Agricole",
    title: "Herse à Disques Mahindra",
    desc: "Herse robuste conçue pour le broyage des mottes et l'ameublissement de la terre.",
    img: "/products/machines/Mahindra Channel Type Disc Harrow.png",
    price: "1 990 €",
    priceValue: 1990,
    inStock: true
  },
  {
    id: "agri-4",
    tag: "Outillage",
    category: "agri",
    categoryName: "Machinisme Agricole",
    title: "Charrue à Double Disque",
    desc: "Charrue à double disque conçue pour le labour profond en terrains difficiles.",
    img: "/products/machines/2-bottom-disc-plough-500x500.webp",
    price: "1 200 €",
    priceValue: 1200,
    inStock: false
  },
  {
    id: "agri-5",
    tag: "Équipement",
    category: "agri",
    categoryName: "Machinisme Agricole",
    title: "Épandeur Farm Maxx",
    desc: "Épandeur centrifuge pour une fertilisation uniforme de vos parcelles.",
    img: "/products/machines/sp_spreader_farm_maxx__72277.jpg",
    price: "850 €",
    priceValue: 850,
    inStock: true
  },
  {
    id: "agri-6",
    tag: "Machines",
    category: "agri",
    categoryName: "Machinisme Agricole",
    title: "Tracteur Powertrac 75 HP",
    desc: "Tracteur agricole de 75 HP conçu pour les gros travaux à haut rendement.",
    img: "/products/machines/Tractor-de-75-Hp.png",
    price: "16 990 €",
    priceValue: 16990,
    inStock: true
  },
  {
    id: "solar-1",
    tag: "Énergie",
    category: "solar",
    categoryName: "Énergie Solaire",
    title: "Installations Solaires",
    desc: "Systèmes solaires complets de haute performance pour besoins résidentiels et industriels.",
    img: "/products/Installations Solaires.jpg",
    price: "2 990 €",
    priceValue: 2990,
    inStock: true
  },
  {
    id: "solar-2",
    tag: "Énergie",
    category: "solar",
    categoryName: "Énergie Solaire",
    title: "Kit Résidentiel Autonome",
    desc: "Électricité verte pour la maison avec batteries de stockage intégrées.",
    img: "/products/Installations Solaires.jpg",
    price: "1 850 €",
    priceValue: 1850,
    inStock: true
  },
  {
    id: "solar-3",
    tag: "Énergie",
    category: "solar",
    categoryName: "Énergie Solaire",
    title: "Onduleurs Hybrides",
    desc: "Gestion intelligente de l'énergie et basculement automatique sans coupure.",
    img: "/products/Installations Solaires.jpg",
    price: "950 €",
    priceValue: 950,
    inStock: false
  },
  {
    id: "solar-4",
    tag: "Énergie",
    category: "solar",
    categoryName: "Énergie Solaire",
    title: "Panneaux Monocristallins",
    desc: "Rendement photovoltaïque supérieur même par faible ensoleillement.",
    img: "/products/Installations Solaires.jpg",
    price: "220 €",
    priceValue: 220,
    inStock: true
  },
  {
    id: "it-1",
    tag: "IT & Réseaux",
    category: "it",
    categoryName: "IT & Cloud Solutions",
    title: "Infrastructures Cloud",
    desc: "Intégration cloud hybride sécurisée et cybersécurité avancée pour entreprises.",
    img: "/products/Cloud Infrastructures.jpg",
    price: "450 €",
    priceValue: 450,
    inStock: true
  },
  {
    id: "it-2",
    tag: "IT & Réseaux",
    category: "it",
    categoryName: "IT & Cloud Solutions",
    title: "Serveurs & Racks IT",
    desc: "Matériel informatique robuste et baies de brassage préconfigurées.",
    img: "/products/Cloud Infrastructures.jpg",
    price: "1 200 €",
    priceValue: 1200,
    inStock: true
  },
  {
    id: "it-3",
    tag: "IT & Réseaux",
    category: "it",
    categoryName: "IT & Cloud Solutions",
    title: "Routeurs & Cisco",
    desc: "Équipements réseau professionnels pour des connexions stables et sécurisées.",
    img: "/products/Cloud Infrastructures.jpg",
    price: "350 €",
    priceValue: 350,
    inStock: true
  },
  {
    id: "it-4",
    tag: "IT & Réseaux",
    category: "it",
    categoryName: "IT & Cloud Solutions",
    title: "Solutions de Cybersécurité",
    desc: "Protection active contre les menaces, pare-feu et audits de sécurité.",
    img: "/products/Cloud Infrastructures.jpg",
    price: "290 €",
    priceValue: 290,
    inStock: true
  },
  {
    id: "lubricants-1",
    tag: "Lubrifiants",
    category: "lubricants",
    categoryName: "Lubrifiants Industriels",
    title: "Huiles de Qualité",
    desc: "Gamme de lubrifiants industriels certifiés pour garantir la longévité de vos moteurs.",
    img: "/products/Quality Oils.jpg",
    price: "45 €",
    priceValue: 45,
    inStock: true
  },
  {
    id: "lubricants-2",
    tag: "Lubrifiants",
    category: "lubricants",
    categoryName: "Lubrifiants Industriels",
    title: "Lubrifiants Moteur",
    desc: "Huiles moteur synthétiques haute performance pour véhicules utilitaires et machines.",
    img: "/products/Quality Oils.jpg",
    price: "60 €",
    priceValue: 60,
    inStock: true
  },
  {
    id: "lubricants-3",
    tag: "Lubrifiants",
    category: "lubricants",
    categoryName: "Lubrifiants Industriels",
    title: "Filtres de Rechange",
    desc: "Filtres à huile, air et carburant de qualité premium pour vos équipements.",
    img: "/products/Quality Oils.jpg",
    price: "15 €",
    priceValue: 15,
    inStock: true
  },
  {
    id: "drills-1",
    tag: "Forage",
    category: "drills",
    categoryName: "Forages Hydrauliques",
    title: "Forages Hydrauliques",
    desc: "Forages de précision pour l'alimentation en eau potable et l'irrigation agricole.",
    img: "/products/Precision drilling for drinking water supply and agricultural irrigation..jpg",
    price: "3 800 €",
    priceValue: 3800,
    inStock: true
  },
  {
    id: "drills-2",
    tag: "Forage",
    category: "drills",
    categoryName: "Forages Hydrauliques",
    title: "Pompes Submersibles",
    desc: "Pompes électriques robustes pour puits profonds et adduction d'eau.",
    img: "/products/Precision drilling for drinking water supply and agricultural irrigation..jpg",
    price: "750 €",
    priceValue: 750,
    inStock: true
  }
];

export const categoriesList: Category[] = [
  { id: "all", name: "Toutes les Catégories", img: "/sectors/export_import.png" },
  { id: "agri", name: "Machinisme Agricole", img: "/sectors/machinisme_agricole2.png" },
  { id: "agro", name: "Agro-Commodités", img: "/sectors/agro_commodites.png" },
  { id: "solar", name: "Énergie Solaire", img: "/sectors/energie_verte.png" },
  { id: "it", name: "IT & Cloud Solutions", img: "/sectors/technologies_it.png" },
  { id: "trade", name: "Export & Import", img: "/sectors/export_import.png" },
  { id: "lubricants", name: "Lubrifiants Industriels", img: "/sectors/lubrifiants.png" },
  { id: "drills", name: "Forages Industriels", img: "/sectors/forages_industriels.png" },
  { id: "machines", name: "Machines & Véhicules", img: "/sectors/machines_vehicules.png" },
  { id: "mentor", name: "Formation & Mentorat", img: "/sectors/formation_mentorat.png" },
  { id: "civil", name: "Génie Civil & Construction", img: "/sectors/genie_civil.png" },
  { id: "telecom", name: "Télécommunications", img: "/sectors/telecommunications.png" },
  { id: "logistics", name: "Logistique & Transport", img: "/sectors/logistique_transport.png" }
];
