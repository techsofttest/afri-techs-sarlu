export interface ProjectDetail {
  slug: string;
  serviceSlug: string;
  tag: string;
  category: string;
  title: string;
  desc: string;
  location: string;
  img: string;
  gallery: string[];
  challenge: string;
  solution: string;
  results: string[];
}

export const projectsData: ProjectDetail[] = [
  {
    slug: "mecanisation-kankan",
    serviceSlug: "machinisme-agricole",
    tag: "Machinisme Agricole",
    category: "Agriculture & Machinisme",
    title: "Mécanisation de la Coopérative Kankan",
    desc: "Déploiement de 12 tracteurs Euro 50 Plus et équipements de labour pour moderniser la production rizicole locale.",
    location: "Kankan, Guinée",
    img: "/projects/project1.png",
    gallery: [
      "/projects/project1.png",
      "/sectors/machinisme_agricole.png",
      "/sectors/machinisme_agricole2.png"
    ],
    challenge: "Les agriculteurs locaux de la coopérative de Kankan travaillaient manuellement sur plus de 150 hectares de terres arables. Cela entraînait des retards importants dans la préparation des sols, des rendements de récolte faibles et une pénibilité extrême du travail agricole.",
    solution: "Afri Techs a déployé une flotte complète de 12 tracteurs Euro 50 Plus adaptés aux conditions pédologiques de la région. Nous avons également fourni des charrues à disques robustes et des semoirs de précision de dernière génération, tout en formant les opérateurs locaux à la conduite sécurisée et à la maintenance préventive des machines.",
    results: [
      "Temps de préparation des sols divisé par 8",
      "Augmentation de 45% du rendement annuel de riz",
      "Création de 24 emplois directs de conducteurs et mécaniciens qualifiés"
    ]
  },
  {
    slug: "irrigation-siguiri",
    serviceSlug: "machinisme-agricole",
    tag: "Machinisme Agricole",
    category: "Agriculture & Machinisme",
    title: "Irrigation & Labour de Siguiri",
    desc: "Optimisation de 150 hectares de terres agricoles grâce à nos semoirs de précision et charrues industrielles.",
    location: "Siguiri, Guinée",
    img: "/sectors/machinisme_agricole.png",
    gallery: [
      "/sectors/machinisme_agricole.png",
      "/sectors/machinisme_agricole2.png",
      "/projects/project1.png"
    ],
    challenge: "La dépendance totale à la pluviométrie saisonnière limitait les agriculteurs de Siguiri à une seule récolte par an. La sécheresse persistante menaçait la viabilité économique de la région.",
    solution: "Nous avons conçu et installé un système d'irrigation par aspersion alimenté par pompage solaire de grande capacité, combiné à des travaux intensifs de labour profond à l'aide de tracteurs haute puissance.",
    results: [
      "Double récolte annuelle rendue possible",
      "Sécurisation des ressources en eau pour 150 hectares de cultures",
      "Stabilité des revenus garantie pour plus de 80 familles d'agriculteurs"
    ]
  },
  {
    slug: "transformation-cajou-nzerekore",
    serviceSlug: "agro-commodites",
    tag: "Agro-Industrie",
    category: "Agro-Industrie",
    title: "Transformation de Cajou à N'zérékoré",
    desc: "Conception et installation d'une unité industrielle complète de traitement et calibrage de noix de cajou.",
    location: "N'zérékoré, Guinée",
    img: "/sectors/agro_commodites.png",
    gallery: [
      "/sectors/agro_commodites.png",
      "/sectors/machinisme_agricole2.png"
    ],
    challenge: "La quasi-totalité de la production locale de noix de cajou était exportée brute, privant la région de la valeur ajoutée liée au décorticage et au conditionnement.",
    solution: "Afri Techs a conçu une usine clé en main comprenant des calibreuses automatiques, des fours de fragilisation, des décortiqueuses semi-automatiques et des systèmes de conditionnement sous vide.",
    results: [
      "Capacité de traitement de 1 200 tonnes de noix de cajou par an",
      "Plus de 120 emplois industriels locaux créés, majoritairement féminins",
      "Marge bénéficiaire de la coopérative accrue de 65%"
    ]
  },
  {
    slug: "centrale-solaire-boke",
    serviceSlug: "energie",
    tag: "Énergie Solaire",
    category: "Énergie & Infrastructures",
    title: "Centrale Solaire Hybride de Boké",
    desc: "Installation d'un système micro-réseau solaire de 150 kWc pour alimenter en électricité verte un site industriel distant.",
    location: "Boké, Guinée",
    img: "/projects/project2.png",
    gallery: [
      "/projects/project2.png",
      "/sectors/energie_verte.png"
    ],
    challenge: "Une usine de transformation minière située hors réseau consommait plus de 8 000 litres de gasoil par mois pour ses générateurs, générant des coûts prohibitifs et une forte pollution.",
    solution: "Déploiement d'une centrale solaire photovoltaïque hybride de 150 kWc au sol avec un parc de batteries lithium-ion de stockage de 320 kWh et un système intelligent de gestion de l'énergie (EMS) connecté au générateur existant.",
    results: [
      "Consommation de carburant réduite de 70%",
      "Retour sur investissement estimé à 3,8 ans",
      "Production stable d'électricité verte sans aucune interruption de service"
    ]
  },
  {
    slug: "reseau-banque-centrale",
    serviceSlug: "it-telecoms",
    tag: "IT & Télécoms",
    category: "IT & Télécommunications",
    title: "Infrastructure Réseau de la Banque Centrale",
    desc: "Migration vers un cloud privé sécurisé avec intégration de solutions de cybersécurité haut de gamme.",
    location: "Conakry, Guinée",
    img: "/projects/project3.png",
    gallery: [
      "/projects/project3.png",
      "/sectors/technologies_it.png",
      "/sectors/telecommunications.png"
    ],
    challenge: "L'ancien système informatique central de l'institution présentait des vulnérabilités critiques face aux cyberattaques et souffrait de lenteurs majeures lors du traitement des données bancaires.",
    solution: "Afri Techs a mené un audit de sécurité complet, puis a déployé une infrastructure réseau redondée en fibre optique, migré les bases de données vers un cloud privé sécurisé et installé des pares-feux d'entreprise avec chiffrement de bout en bout.",
    results: [
      "Disponibilité du réseau portée à 99,99%",
      "Temps de réponse système améliorés de 300%",
      "Sécurité des données bancaires renforcée selon les standards internationaux"
    ]
  },
  {
    slug: "forage-kindia",
    serviceSlug: "forages",
    tag: "Forages",
    category: "Forages & Eau",
    title: "Forage Potable de Kindia",
    desc: "Forage de 12 puits d'eau potable profonds équipés de pompes solaires submersibles pour les zones rurales.",
    location: "Kindia, Guinée",
    img: "/projects/project4.png",
    gallery: [
      "/projects/project4.png",
      "/sectors/forages_industriels.png"
    ],
    challenge: "Les populations de plusieurs villages de Kindia n'avaient pas d'accès direct à l'eau potable, devant parcourir de longues distances pour s'approvisionner auprès de sources non protégées.",
    solution: "Afri Techs a réalisé des études hydrogéologiques approfondies suivies du forage de 12 puits tubés à 80 mètres de profondeur. Chaque puits a été équipé d'une pompe solaire submersible de haute performance et d'un réservoir de stockage de 5 000 litres.",
    results: [
      "Accès immédiat à l'eau potable pour plus de 6 000 habitants",
      "Éradication totale des maladies d'origine hydrique dans la zone",
      "Autonomie énergétique complète des pompes grâce à l'énergie solaire"
    ]
  },
  {
    slug: "flotte-logistique-camions",
    serviceSlug: "lubrifiants",
    tag: "Lubrifiants",
    category: "Logistique & Véhicules",
    title: "Maintenance de Flotte Logistique",
    desc: "Fourniture exclusive de lubrifiants certifiés et maintenance préventive pour une flotte de 80 camions.",
    location: "Conakry, Guinée",
    img: "/projects/project5.png",
    gallery: [
      "/projects/project5.png",
      "/sectors/lubrifiants.png",
      "/sectors/machines_vehicules.png"
    ],
    challenge: "Une entreprise logistique de premier plan subissait de fréquentes casses moteurs dues à des lubrifiants de mauvaise qualité, provoquant d'importants retards de livraison et des surcoûts d'entretien.",
    solution: "Mise en place d'un programme d'approvisionnement régulier en huiles moteurs premium, couplé à un service d'analyses préventives d'huile usée et à la mise à disposition de filtres d'origine certifiés.",
    results: [
      "Baisse de 85% des pannes moteur majeures en 12 mois",
      "Économies de carburant moyennes de 4.2% mesurées sur la flotte",
      "Durée de vie des véhicules considérablement prolongée"
    ]
  },
  {
    slug: "academie-agronome-kankan",
    serviceSlug: "formation-mentorat",
    tag: "Formation",
    category: "Formation & Mentorat",
    title: "Académie Agronome Afri Techs",
    desc: "Formation de 150 jeunes entrepreneurs aux techniques modernes de machinisme et d'agriculture de précision.",
    location: "Kankan, Guinée",
    img: "/sectors/formation_mentorat.png",
    gallery: [
      "/sectors/formation_mentorat.png",
      "/sectors/technologies_it.png"
    ],
    challenge: "Le manque de compétences techniques dans le maniement des technologies modernes empêchait les jeunes entrepreneurs d'optimiser leurs projets d'agro-business.",
    solution: "Création d'un programme de formation intensif combinant cours théoriques sur l'agriculture intelligente et sessions pratiques de manipulation de tracteurs, systèmes GPS et capteurs d'irrigation.",
    results: [
      "150 jeunes professionnels certifiés",
      "Lancement réussi de 18 nouvelles exploitations agricoles modernes",
      "Amélioration des compétences locales en maintenance préventive des engins"
    ]
  }
];
