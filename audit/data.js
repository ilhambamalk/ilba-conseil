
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
