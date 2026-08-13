export interface ServiceDetail {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  features: string[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: "machinisme-agricole",
    title: "Machinisme et Équipements Agricoles",
    subtitle: "Modernisez vos exploitations agricoles avec nos équipements de pointe",
    image: "/sectors/machinisme_agricole.png",
    shortDesc: "Fourniture de tracteurs, moissonneuses-batteuses et outils agricoles pour optimiser la productivité et les rendements en Afrique.",
    longDesc: "Nous fournissons une large gamme d'équipements agricoles de pointe conçus pour s'adapter aux conditions de sol et de climat en Afrique. Notre objectif est de faciliter la transition vers une agriculture mécanisée, augmentant ainsi la productivité, réduisant les pertes post-récolte et garantissant la sécurité alimentaire.",
    benefits: [
      "Augmentation significative des rendements à l'hectare",
      "Réduction de la pénibilité du travail de la terre",
      "Équipements robustes et adaptés aux sols africains",
      "Support technique, service après-vente et pièces d'origine disponibles"
    ],
    features: [
      "Tracteurs multi-usages (de 30 à 150 CV)",
      "Charrues, semoirs et pulvérisateurs de précision",
      "Moissonneuses-batteuses et remorques agricoles",
      "Systèmes d'irrigation modernes à haut rendement"
    ]
  },
  {
    slug: "agro-commodites",
    title: "Agro-Commodities et Agro-Industrie",
    subtitle: "Valorisation locale et transformation industrielle des ressources agricoles",
    image: "/sectors/agro_commodites.png",
    shortDesc: "Solutions de transformation agro-industrielle et commercialisation de produits agricoles bruts ou transformés.",
    longDesc: "Afri Techs accompagne les producteurs et coopératives dans la transformation locale de leurs récoltes. De la conception d'unités de transformation à la distribution sur les marchés locaux et internationaux, nous créons de la valeur ajoutée au cœur des zones de production.",
    benefits: [
      "Création de valeur ajoutée locale",
      "Réduction des pertes et gaspillage de récoltes",
      "Accès aux marchés régionaux et internationaux",
      "Conformité aux normes de qualité et d'hygiène internationales"
    ],
    features: [
      "Unités clés en main de traitement de noix de cajou, cacao et café",
      "Lignes de pressage d'huile végétale et raffinage",
      "Systèmes industriels de séchage et de conservation",
      "Emballage et conditionnement automatisés"
    ]
  },
  {
    slug: "energie",
    title: "Énergie Verte et Énergie Fossile",
    subtitle: "Solutions énergétiques durables et hybrides pour les entreprises et communautés",
    image: "/sectors/energie_verte.png",
    shortDesc: "Installations solaires résidentielles et industrielles, ainsi que des solutions d'alimentation énergétique conventionnelle.",
    longDesc: "Nous concevons et déployons des solutions énergétiques performantes et durables. De l'énergie solaire photovoltaïque aux générateurs industriels traditionnels, Afri Techs sécurise vos besoins en électricité de manière autonome et économique.",
    benefits: [
      "Indépendance énergétique complète face aux coupures de réseau",
      "Réduction drastique des factures d'électricité mensuelles",
      "Solutions écologiques et réduction de l'empreinte carbone",
      "Maintenance préventive assurant une continuité de service"
    ],
    features: [
      "Centrales solaires photovoltaïques avec stockage sur batterie",
      "Systèmes de pompage solaire pour l'agriculture et l'eau potable",
      "Groupes électrogènes industriels et systèmes hybrides",
      "Audits énergétiques pour optimiser la consommation"
    ]
  },
  {
    slug: "it-telecoms",
    title: "IT et Télécommunications",
    subtitle: "Infrastructures numériques, cybersécurité et transformation digitale",
    image: "/sectors/technologies_it.png",
    shortDesc: "Développement d'infrastructures réseaux, intégration de systèmes IT et solutions télécoms innovantes pour entreprises.",
    longDesc: "Afri Techs connecte votre entreprise au futur digital. Nous concevons des réseaux robustes, sécurisons vos données sensibles et intégrons des outils logiciels performants pour moderniser votre gestion opérationnelle au quotidien.",
    benefits: [
      "Infrastructures réseaux stables et ultra-rapides",
      "Protection optimale contre les cybermenaces",
      "Automatisation des processus internes pour plus d'efficacité",
      "Support d'ingénieurs certifiés disponible 24/7"
    ],
    features: [
      "Câblage structuré, fibre optique et liaisons sans fil professionnelles",
      "Solutions cloud, serveurs et stockage de données sécurisés",
      "Systèmes de cybersécurité et pare-feu d'entreprise",
      "Logiciels de gestion d'entreprise (ERP) sur mesure"
    ]
  },
  {
    slug: "export-import",
    title: "Exportation et Importation",
    subtitle: "Optimisation de votre logistique internationale et approvisionnement global",
    image: "/sectors/export_import.png",
    shortDesc: "Transit transfrontalier, négoce international et facilitation de l'accès aux marchandises mondiales.",
    longDesc: "Grâce à notre réseau de partenaires mondiaux, nous sécurisons vos approvisionnements et facilitons l'exportation de vos produits locaux. Nous prenons en charge la conformité réglementaire, la logistique et le dédouanement de vos cargaisons.",
    benefits: [
      "Sécurisation des délais de livraison internationaux",
      "Simplification des formalités douanières et réglementaires",
      "Tarifs de transport négociés et compétitifs",
      "Gestion de bout en bout de la chaîne logistique"
    ],
    features: [
      "Approvisionnement en matières premières et composants industriels",
      "Transit maritime, aérien et routier international",
      "Gestion complète des dossiers de douane et licences",
      "Entreposage et logistique de distribution locale"
    ]
  },
  {
    slug: "lubrifiants",
    title: "Lubrifiants et Pièces de Rechange",
    subtitle: "Maintenance de premier ordre pour prolonger la durée de vie de vos machines",
    image: "/sectors/lubrifiants.png",
    shortDesc: "Gamme de lubrifiants certifiés et pièces de rechange d'origine pour véhicules, engins et machines industrielles.",
    longDesc: "Afin de garantir le bon fonctionnement permanent de vos machines et d'éviter les pannes coûteuses, nous distribuons des lubrifiants haut de gamme et des pièces mécaniques certifiées d'origine par les plus grands constructeurs mondiaux.",
    benefits: [
      "Réduction maximale de l'usure mécanique des moteurs",
      "Diminution des temps d'arrêt non planifiés pour maintenance",
      "Disponibilité immédiate des pièces d'usure courante",
      "Économie de carburant et de lubrifiants grâce à la qualité premium"
    ],
    features: [
      "Huiles moteurs, fluides hydrauliques et graisses industrielles",
      "Filtres de rechange, courroies et pièces moteur d'origine",
      "Analyse technique préventive de la qualité des huiles usagées",
      "Livraison rapide sur site d'exploitation"
    ]
  },
  {
    slug: "forages",
    title: "Forages Industriels, Résidentiels et Miniers",
    subtitle: "Accès durable à l'eau potable et industrielle pour tous vos projets",
    image: "/sectors/forages_industriels.png",
    shortDesc: "Études hydrogéologiques, forages profonds et installation de pompage pour particuliers, industries et mines.",
    longDesc: "L'eau est une ressource stratégique. Afri Techs réalise des forages de haute précision pour capter l'eau souterraine de façon pérenne et sécurisée, que ce soit pour des besoins domestiques, des exploitations agricoles ou des sites miniers complexes.",
    benefits: [
      "Autonomie totale en eau propre et potable",
      "Débit d'eau régulier adapté aux besoins industriels ou agricoles",
      "Forages durables avec tubage de haute qualité résistant à la corrosion",
      "Respect strict des normes hydrogéologiques environnementales"
    ],
    features: [
      "Études géophysiques préalables pour localisation des nappes",
      "Forages d'eau de grand diamètre et grande profondeur",
      "Installation de pompes immergées électriques ou solaires",
      "Systèmes intégrés de filtration et traitement de l'eau"
    ]
  },
  {
    slug: "machines-vehicules",
    title: "Machines, Véhicules à Moteur et Équipements",
    subtitle: "Solutions de transport logistique et de manutention industrielle",
    image: "/sectors/machines_vehicules.png",
    shortDesc: "Vente et location de véhicules de transport, chariots élévateurs et machines de construction robustes.",
    longDesc: "Nous équipons vos flottes logistiques et de manutention. Nous importons des véhicules industriels, des utilitaires et des machines de terrassement pour soutenir vos chantiers de construction, vos projets de génie civil et vos besoins de transport.",
    benefits: [
      "Véhicules et machines fiables construits pour résister aux environnements sévères",
      "Garantie constructeur longue durée sur les nouveaux modèles",
      "Options flexibles de leasing ou de financement d'équipements",
      "Ateliers de maintenance et mécaniciens qualifiés sur site"
    ],
    features: [
      "Camions de transport lourd, bennes et utilitaires légers",
      "Chariots élévateurs et matériel de manutention d'entrepôt",
      "Engins de terrassement (pelleteuses, chargeuses, compacteurs)",
      "Service d'entretien mobile et assistance dépannage"
    ]
  },
  {
    slug: "formation-mentorat",
    title: "Formation et Mentorat",
    subtitle: "Développez les compétences techniques de vos équipes opérationnelles",
    image: "/sectors/formation_mentorat.png",
    shortDesc: "Formations certifiantes en conduite de machines, maintenance industrielle et transition numérique.",
    longDesc: "Parce que la technologie n'est efficace que si elle est maîtrisée, nous formons vos équipes à l'utilisation et à la maintenance de vos nouveaux outils. Nos programmes théoriques et pratiques renforcent l'autonomie technique de vos collaborateurs.",
    benefits: [
      "Personnel opérationnel plus qualifié et productif",
      "Réduction des accidents du travail liés à la mauvaise utilisation des engins",
      "Prolongation de la durée de vie de vos investissements matériels",
      "Certifications valorisantes pour vos équipes locales"
    ],
    features: [
      "Formations certifiantes à la conduite sécurisée de tracteurs et engins",
      "Ateliers pratiques sur la maintenance des installations solaires",
      "Formations IT sur l'utilisation des logiciels et cybersécurité",
      "Mentorat et accompagnement stratégique pour entrepreneurs agricoles"
    ]
  }
];
