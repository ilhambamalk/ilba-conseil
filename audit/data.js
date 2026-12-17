
const CATEGORIES = [
  { id: 1, name: "Identification et conformité réglementaire" },
  { id: 2, name: "Implantation et aménagement des locaux" },
  { id: 3, name: "Ventilation et prévention des risques d'explosion" },
  { id: 4, name: "Exploitation et entretien" },
  { id: 5, name: "Prévention et maîtrise des risques" },
  { id: 6, name: "Gestion de l’eau et prévention des pollutions" },
  { id: 7, name: "Gestion des déchets" },
  { id: 8, name: "Bruit et vibrations" },
  { id: 9, name: "Cessation d'activité" }
];

const ANSWER_OPTIONS = [
  "Conforme",
  "Non conforme",
  "À vérifier",
  "Non applicable"
];


const QUESTIONS = [
  {
    id: "Q01",
    categoryId: 1,
    question: "Les caractéristiques de l'installation et des batteries chargées sont-elles identifiées et documentées ?",
    applicability: "Tous les ateliers concernés par le champ d'application de la rubrique 2925.",
    explanation: "Il est nécessaire de connaître les caractéristiques des batteries et des équipements de charge pour déterminer les prescriptions réglementaires applicables et identifier les risques associés.",
    verificationCriteria: [
      "Type de batteries : traction ou stationnaires.",
      "Technologie : ouvertes ou à recombinaison des gaz.",
      "Puissance électrique maximale de charge.",
      "Nombre d'éléments chargés simultanément.",
      "Caractéristiques des chargeurs.",
      "Présence éventuelle de dégagement d'hydrogène."
    ],
    evidence: [
      "Inventaire des batteries.",
      "Fiches techniques des batteries.",
      "Documentation des chargeurs.",
      "Plans de l'installation.",
      "Données relatives aux puissances de charge."
    ],
    correctiveActions: [
      "Réaliser un inventaire des batteries et chargeurs.",
      "Récupérer les fiches techniques manquantes.",
      "Identifier les puissances et conditions de charge.",
      "Actualiser la documentation."
    ],
    reference: "Point de cadrage relatif au champ d'application de l'arrêté.",
    conditionalDetails: "Contrôle préalable et non prescription autonome."
  },
  {
    id: "Q02",
    categoryId: 1,
    question: "L'installation est-elle implantée, réalisée et exploitée conformément aux plans et documents joints à sa déclaration ?",
    applicability: "Tous les ateliers concernés.",
    explanation: "L'installation réelle doit correspondre aux informations communiquées à l'administration lors de la déclaration.",
    verificationCriteria: [
      "Comparer les plans déclarés avec la situation réelle.",
      "Vérifier l'emplacement des équipements.",
      "Vérifier la configuration des locaux.",
      "Identifier les différences entre l'installation déclarée et l'installation existante.",
      "Vérifier la cohérence des conditions d'exploitation."
    ],
    evidence: [
      "Récépissé de déclaration.",
      "Plans de masse et plans des locaux.",
      "Dossier de déclaration.",
      "Observation sur le terrain.",
      "Documents décrivant les conditions d'exploitation."
    ],
    correctiveActions: [
      "Identifier les écarts entre les plans et la situation réelle.",
      "Vérifier leurs conséquences réglementaires.",
      "Mettre à jour les documents lorsque nécessaire.",
      "Effectuer les démarches administratives requises."
    ],
    reference: "Article 1.1",
    conditionalDetails: "Tous les ateliers concernés."
  },
  {
    id: "Q03",
    categoryId: 1,
    question: "Les modifications notables de l'installation, de son exploitation ou de son voisinage sont-elles signalées au préfet avant leur réalisation ?",
    applicability: "Tous les ateliers concernés, lorsqu'une modification notable est envisagée.",
    explanation: "Certaines modifications peuvent modifier les caractéristiques ou les risques de l'installation. Elles doivent être signalées préalablement au préfet conformément aux exigences réglementaires.",
    verificationCriteria: [
      "Identifier les modifications réalisées ou prévues.",
      "Examiner les changements d'équipements, de locaux ou de conditions d'exploitation.",
      "Évaluer leur caractère notable.",
      "Vérifier l'information préalable du préfet."
    ],
    evidence: [
      "Historique des modifications.",
      "Dossiers techniques.",
      "Courriers adressés au préfet.",
      "Accusés de réception.",
      "Plans actualisés."
    ],
    correctiveActions: [
      "Recenser les modifications non signalées.",
      "Évaluer leurs conséquences réglementaires.",
      "Effectuer les démarches nécessaires.",
      "Mettre en place une procédure de gestion des modifications."
    ],
    reference: "Article 1.2",
    conditionalDetails: "Application en cas de modification notable."
  },
  {
    id: "Q04",
    categoryId: 1,
    question: "Les documents réglementaires de l'installation sont-ils complets, actualisés et accessibles à l'inspection ?",
    applicability: "Tous les ateliers concernés.",
    explanation: "L'exploitant doit pouvoir présenter les documents réglementaires applicables à son installation et justifier de leur mise à jour.",
    verificationCriteria: [
      "Disponibilité du dossier de déclaration.",
      "Présence du récépissé.",
      "Disponibilité des plans actualisés.",
      "Présence des prescriptions générales applicables.",
      "Disponibilité des éventuels arrêtés préfectoraux.",
      "Accessibilité des autres documents réglementaires exigés."
    ],
    evidence: [
      "Dossier réglementaire physique ou numérique.",
      "Registre documentaire.",
      "Plans à jour.",
      "Récépissé et arrêtés applicables.",
      "Historique des mises à jour."
    ],
    correctiveActions: [
      "Compléter le dossier réglementaire.",
      "Récupérer les documents manquants.",
      "Actualiser les plans.",
      "Mettre en place un suivi documentaire."
    ],
    reference: "Articles 1.3 et 1.4",
    conditionalDetails: "Tous les ateliers concernés."
  },
  {
    id: "Q05",
    categoryId: 1,
    question: "Les accidents ou pollutions accidentelles répondant aux critères réglementaires sont-ils déclarés à l'inspection dans les meilleurs délais ?",
    applicability: "Tous les ateliers concernés, lorsqu'un événement répondant aux critères de déclaration survient.",
    explanation: "Les événements concernés doivent être signalés à l'inspection des installations classées dans les meilleurs délais. L'exploitant doit conserver une traçabilité des événements et des démarches effectuées.",
    verificationCriteria: [
      "Existence d'un registre des accidents et incidents.",
      "Identification des événements déclarables.",
      "Vérification des déclarations effectuées.",
      "Traçabilité des informations transmises."
    ],
    evidence: [
      "Registre des accidents.",
      "Rapports d'incidents.",
      "Courriers de déclaration.",
      "Accusés de réception.",
      "Rapports d'analyse des événements."
    ],
    correctiveActions: [
      "Identifier les événements non déclarés.",
      "Vérifier leur caractère déclarable.",
      "Effectuer les démarches nécessaires.",
      "Mettre en place une procédure de remontée et de déclaration des événements."
    ],
    reference: "Article 1.5",
    conditionalDetails: "Application lorsqu'un événement déclarable survient."
  },
  {
    id: "Q06",
    categoryId: 1,
    question: "Le changement d'exploitant est-il déclaré au préfet dans le délai réglementaire ?",
    applicability: "Tous les ateliers concernés, lorsqu'un changement d'exploitant intervient.",
    explanation: "En cas de changement de la personne responsable de l'exploitation de l'installation, le nouvel exploitant doit effectuer la déclaration administrative prévue par l'arrêté.",
    verificationCriteria: [
      "Identifier l'exploitant actuel.",
      "Vérifier l'existence éventuelle d'un changement d'exploitant.",
      "Vérifier la déclaration adressée au préfet.",
      "Contrôler le respect du délai d'un mois suivant la prise en charge de l'exploitation."
    ],
    evidence: [
      "Déclaration de changement d'exploitant.",
      "Accusé de réception.",
      "Documents attestant de la date de prise en charge.",
      "Documents administratifs de l'installation."
    ],
    correctiveActions: [
      "Effectuer la déclaration manquante.",
      "Régulariser le dossier administratif.",
      "Conserver les justificatifs.",
      "Mettre en place une procédure interne de gestion des changements d'exploitant."
    ],
    reference: "Article 1.6",
    conditionalDetails: "Application en cas de changement d'exploitant."
  },
  
  {
    id: "Q07",
    categoryId: 2,
    question: "L'installation respecte-t-elle les distances réglementaires par rapport aux limites de propriété ?",
    applicability: "Ateliers de batteries industrielles, lorsque les conditions d'application de l'article 2 sont réunies.",
    explanation: "Certains locaux doivent respecter une distance minimale par rapport aux limites de propriété afin de limiter les conséquences d'un éventuel incident.",
    verificationCriteria: [
      "Identifier les limites de propriété.",
      "Mesurer la distance entre les locaux concernés et ces limites.",
      "Vérifier le respect de la distance minimale de 5 mètres.",
      "Vérifier le champ d'application de l'article 2."
    ],
    evidence: [
      "Plan de masse.",
      "Plan d'implantation.",
      "Mesures réalisées sur site.",
      "Documents de construction."
    ],
    correctiveActions: [
      "Confirmer les distances réelles.",
      "Évaluer les écarts.",
      "Étudier les mesures de mise en conformité adaptées.",
      "Solliciter une analyse réglementaire complémentaire si nécessaire."
    ],
    reference: "Article 2.1 – Industriel, sous réserve du champ d'application de l'article 2.",
    conditionalDetails: "Application sous réserve des conditions prévues à l'article 2."
  },
  {
    id: "Q08",
    categoryId: 2,
    question: "Le site et ses abords sont-ils correctement entretenus et intégrés dans leur environnement ?",
    applicability: "Tous les ateliers concernés.",
    explanation: "L'environnement immédiat de l'installation doit être maintenu dans un état satisfaisant de propreté et d'entretien.",
    verificationCriteria: [
      "Propreté générale des abords.",
      "État des façades et peintures.",
      "Entretien des espaces verts.",
      "Absence d'accumulation de déchets ou de matériaux.",
      "Bon état général des aménagements extérieurs."
    ],
    evidence: [
      "Observation visuelle.",
      "Photographies des abords.",
      "Registre ou planning d'entretien."
    ],
    correctiveActions: [
      "Nettoyer les zones concernées.",
      "Réparer les éléments dégradés.",
      "Éliminer les déchets accumulés.",
      "Mettre en place un programme d'entretien périodique."
    ],
    reference: "Article 2.2 – Tous.",
    conditionalDetails: "Tous les ateliers concernés."
  },
  {
    id: "Q09",
    categoryId: 2,
    question: "Les locaux respectent-ils les exigences réglementaires de résistance et de réaction au feu des bâtiments ?",
    applicability: "Tous les ateliers concernés par les dispositions de l'article 2.4.1.",
    explanation: "Les caractéristiques constructives des locaux doivent permettre de limiter la propagation d'un incendie et de protéger les installations environnantes.",
    verificationCriteria: [
      "Murs et planchers hauts coupe-feu 2 heures.",
      "Couverture incombustible.",
      "Portes intérieures coupe-feu 30 minutes avec fermeture automatique.",
      "Porte extérieure pare-flamme 30 minutes.",
      "Autres matériaux de classe M0, selon les prescriptions applicables."
    ],
    evidence: [
      "Plans de construction.",
      "Notices techniques des matériaux.",
      "Procès-verbaux de classement au feu.",
      "Certificats des portes coupe-feu.",
      "Observation des dispositifs de fermeture."
    ],
    correctiveActions: [
      "Identifier les éléments constructifs non conformes.",
      "Faire vérifier leurs caractéristiques.",
      "Remplacer ou adapter les éléments concernés.",
      "Conserver les justificatifs techniques."
    ],
    reference: "Article 2.4.1 – Tous.",
    conditionalDetails: "Application aux ateliers concernés par les dispositions de l'article 2.4.1."
  },
  {
    id: "Q10",
    categoryId: 2,
    question: "Les locaux disposent-ils de dispositifs adaptés permettant l'évacuation des fumées et des gaz de combustion en cas d'incendie ?",
    applicability: "Tous les ateliers concernés par les dispositions de l'article 2.4.2.",
    explanation: "En cas d'incendie, les fumées et les gaz de combustion doivent pouvoir être évacués afin de faciliter l'intervention des secours et de limiter les risques liés à leur accumulation.",
    verificationCriteria: [
      "Présence de dispositifs d'évacuation en partie haute.",
      "Accessibilité des commandes manuelles.",
      "Proximité des commandes par rapport aux accès.",
      "Adaptation des dispositifs aux risques de l'installation.",
      "Bon fonctionnement des équipements."
    ],
    evidence: [
      "Plans de désenfumage.",
      "Notices techniques.",
      "Rapports de vérification.",
      "Essais de fonctionnement.",
      "Observation des commandes."
    ],
    correctiveActions: [
      "Installer ou remettre en état les dispositifs nécessaires.",
      "Réparer les commandes défectueuses.",
      "Organiser des essais de fonctionnement.",
      "Assurer le suivi de maintenance."
    ],
    reference: "Article 2.4.2 – Tous.",
    conditionalDetails: "Application aux ateliers concernés par les dispositions de l'article 2.4.2."
  },
  {
    id: "Q11",
    categoryId: 2,
    question: "Le bâtiment permet-il l'intervention des services d'incendie et de secours et l'accès des sauveteurs à l'intérieur du local ?",
    applicability: "Tous les ateliers concernés par les dispositions de l'article 2.5.",
    explanation: "Les secours doivent pouvoir accéder au bâtiment et intervenir dans des conditions compatibles avec la configuration des locaux et les risques présents.",
    verificationCriteria: [
      "Présence d'une voie-engin ou d'une voie-échelle selon la configuration et la hauteur du bâtiment.",
      "Accessibilité des façades.",
      "Présence d'ouvrants adaptés lorsque les locaux sont fermés.",
      "Absence d'obstacles empêchant l'intervention.",
      "Accessibilité des accès pour les secours."
    ],
    evidence: [
      "Plan de masse.",
      "Plan d'accès des secours.",
      "Documents relatifs aux voies d'intervention.",
      "Observation sur site.",
      "Documents de sécurité incendie."
    ],
    correctiveActions: [
      "Libérer les accès encombrés.",
      "Adapter les voies d'intervention lorsque nécessaire.",
      "Vérifier les ouvrants et accès.",
      "Mettre à jour les plans d'intervention."
    ],
    reference: "Article 2.5 – Tous.",
    conditionalDetails: "Application aux ateliers concernés par les dispositions de l'article 2.5."
  },
  {
    id: "Q12",
    categoryId: 3,
    question: "Le système de ventilation est-il adapté pour éviter l'accumulation d'une atmosphère explosible ou nocive ?",
    applicability: "Ateliers de batteries industrielles concernés par l'article 2.6.",
    explanation: "La charge de certaines batteries peut provoquer un dégagement d'hydrogène. La ventilation doit permettre d'éviter son accumulation à une concentration dangereuse.",
    verificationCriteria: [
      "Présence d'un système de ventilation adapté.",
      "Vérification du débit minimal réglementaire.",
      "Prise en compte du type de batteries.",
      "Prise en compte du nombre d'éléments chargés simultanément.",
      "Prise en compte du courant d'électrolyse.",
      "Vérification du fonctionnement du système."
    ],
    evidence: [
      "Note de calcul du débit de ventilation.",
      "Plans de ventilation.",
      "Fiches techniques des ventilateurs.",
      "Rapports de vérification.",
      "Mesures de débit d'air."
    ],
    correctiveActions: [
      "Faire vérifier le dimensionnement du système.",
      "Adapter le débit de ventilation.",
      "Réparer les équipements défectueux.",
      "Mettre en place une maintenance périodique."
    ],
    reference: "Article 2.6 – Industriel.",
    conditionalDetails: "Application aux ateliers industriels concernés par l'article 2.6."
  },
  {
    id: "Q13",
    categoryId: 3,
    question: "Les installations électriques sont-elles conformes aux exigences réglementaires applicables ?",
    applicability: "Tous les ateliers concernés.",
    explanation: "Les installations électriques doivent être conçues et maintenues de manière à prévenir les risques d'incendie, d'électrisation et d'inflammation.",
    verificationCriteria: [
      "État général des installations électriques.",
      "Conformité des équipements aux exigences applicables.",
      "Protection des circuits électriques.",
      "Absence de détérioration visible des câbles et raccordements.",
      "Identification des éventuelles anomalies."
    ],
    evidence: [
      "Rapport de vérification électrique.",
      "Schémas électriques.",
      "Registre de maintenance.",
      "Documents de conformité des équipements.",
      "Observation sur le terrain."
    ],
    correctiveActions: [
      "Faire intervenir une personne compétente.",
      "Réparer les anomalies identifiées.",
      "Remplacer les équipements défectueux.",
      "Programmer les vérifications nécessaires."
    ],
    reference: "Article 2.7 – Tous.",
    conditionalDetails: "Tous les ateliers concernés."
  },
  {
    id: "Q14",
    categoryId: 3,
    question: "Les équipements métalliques concernés sont-ils correctement reliés à la terre ?",
    applicability: "Ateliers de batteries industrielles concernés par l'article 2.8.",
    explanation: "La mise à la terre permet de limiter les risques électriques et les différences de potentiel susceptibles de présenter un danger.",
    verificationCriteria: [
      "Identification des réservoirs, cuves et canalisations concernés.",
      "Présence des connexions de mise à la terre.",
      "État des conducteurs et raccordements.",
      "Continuité des liaisons.",
      "Vérification de leur efficacité."
    ],
    evidence: [
      "Schémas de mise à la terre.",
      "Rapports de vérification électrique.",
      "Mesures de continuité.",
      "Observation des raccordements."
    ],
    correctiveActions: [
      "Réaliser ou rétablir les liaisons manquantes.",
      "Réparer les connexions défectueuses.",
      "Faire contrôler la continuité.",
      "Actualiser les documents techniques."
    ],
    reference: "Article 2.8 – Industriel.",
    conditionalDetails: "Application aux ateliers industriels concernés par l'article 2.8."
  },
  {
    id: "Q15",
    categoryId: 3,
    question: "Les aires et locaux de stockage ou de manipulation des produits dangereux disposent-ils de sols étanches et incombustibles et de dispositifs de rétention adaptés ?",
    applicability: "Ateliers de batteries industrielles concernés par l'article 2.9.",
    explanation: "Les produits dangereux susceptibles de se répandre accidentellement doivent être maîtrisés afin d'éviter la contamination des sols, des eaux et des réseaux.",
    verificationCriteria: [
      "Sols étanches et incombustibles.",
      "Absence de fissures ou de dégradations compromettant l'étanchéité.",
      "Présence de dispositifs de rétention adaptés.",
      "Capacité de récupération des produits répandus.",
      "Gestion des eaux de lavage."
    ],
    evidence: [
      "Plans des zones de stockage.",
      "Fiches techniques des revêtements.",
      "Documentation des rétentions.",
      "Registre d'entretien.",
      "Observation sur site."
    ],
    correctiveActions: [
      "Réparer les sols dégradés.",
      "Installer ou adapter les rétentions.",
      "Supprimer les possibilités de rejet accidentel.",
      "Organiser les contrôles périodiques."
    ],
    reference: "Article 2.9 – Industriel.",
    conditionalDetails: "Application aux ateliers industriels concernés par l'article 2.9."
  }
];



// Structure d'une question :
// {
//   id: "Q01",
//   categoryId: 1,
//   question: "",
//   applicability: "Tous",
//   explanation: "",
//   verificationCriteria: [],
//   evidence: [],
//   correctiveActions: [],
//   reference: "",
//   conditionalDetails: ""
// }
