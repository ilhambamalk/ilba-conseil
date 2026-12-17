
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
  },
  
  {
    id: "Q16",
    categoryId: 4,
    question: "L'installation est-elle placée sous la surveillance d'une personne désignée et connaissant son fonctionnement ainsi que les risques associés ?",
    applicability: "Tous les ateliers concernés.",
    explanation: "Une personne doit être désignée pour assurer la surveillance de l'installation et connaître les risques liés à son fonctionnement.",
    verificationCriteria: [
      "Désignation d'une personne responsable de la surveillance.",
      "Connaissance du fonctionnement de l'installation.",
      "Connaissance des risques liés à la charge des batteries.",
      "Capacité à identifier les situations anormales.",
      "Disponibilité des consignes nécessaires."
    ],
    evidence: [
      "Document de désignation.",
      "Fiches de fonction.",
      "Justificatifs de formation ou de sensibilisation.",
      "Consignes d'exploitation."
    ],
    correctiveActions: [
      "Désigner une personne compétente.",
      "Organiser une formation ou une sensibilisation adaptée.",
      "Formaliser les responsabilités.",
      "Assurer la disponibilité des consignes."
    ],
    reference: "Article 3.1 – Tous.",
    conditionalDetails: "Tous les ateliers concernés."
  },
  {
    id: "Q17",
    categoryId: 4,
    question: "L'accès aux installations est-il contrôlé afin d'empêcher l'accès libre des personnes étrangères à l'établissement ?",
    applicability: "Ateliers de batteries industrielles concernés par l'article 3.2.",
    explanation: "L'accès aux zones de charge doit être maîtrisé afin de limiter l'exposition des personnes non autorisées aux risques présents.",
    verificationCriteria: [
      "Présence de dispositifs de contrôle des accès.",
      "Identification des zones réservées.",
      "Limitation de l'accès aux personnes autorisées.",
      "Présence éventuelle de panneaux d'interdiction.",
      "Vérification de l'état des dispositifs de fermeture."
    ],
    evidence: [
      "Observation des accès.",
      "Procédure de contrôle des accès.",
      "Registre des autorisations, si applicable.",
      "Signalisation des zones."
    ],
    correctiveActions: [
      "Installer ou réparer les dispositifs de contrôle.",
      "Définir les personnes autorisées.",
      "Mettre en place une signalisation adaptée.",
      "Sensibiliser le personnel."
    ],
    reference: "Article 3.2 – Industriel.",
    conditionalDetails: "Application aux ateliers concernés par l'article 3.2."
  },
  {
    id: "Q18",
    categoryId: 4,
    question: "Les locaux sont-ils maintenus propres et régulièrement nettoyés avec du matériel adapté aux risques présents ?",
    applicability: "Tous les ateliers concernés.",
    explanation: "L'entretien régulier des locaux permet d'éviter l'accumulation de matières dangereuses, polluantes ou de poussières susceptibles de présenter un risque.",
    verificationCriteria: [
      "Propreté générale des locaux.",
      "Absence d'accumulation de déchets.",
      "Absence de dépôts de poussières dangereux.",
      "Adaptation du matériel de nettoyage.",
      "Existence d'une organisation du nettoyage."
    ],
    evidence: [
      "Planning de nettoyage.",
      "Registre d'entretien.",
      "Procédures de nettoyage.",
      "Observation sur site."
    ],
    correctiveActions: [
      "Nettoyer les zones concernées.",
      "Éliminer les matières accumulées selon les filières adaptées.",
      "Adapter le matériel utilisé.",
      "Formaliser un programme de nettoyage."
    ],
    reference: "Article 3.4 – Tous.",
    conditionalDetails: "Tous les ateliers concernés."
  },
  {
    id: "Q19",
    categoryId: 4,
    question: "Les installations électriques sont-elles entretenues et font-elles l'objet des vérifications réglementaires après leur installation ou leur modification ?",
    applicability: "Tous les ateliers concernés.",
    explanation: "Les installations électriques doivent faire l'objet de contrôles appropriés afin de détecter les défaillances susceptibles de provoquer un accident ou un incendie.",
    verificationCriteria: [
      "Existence de vérifications après installation ou modification.",
      "Intervention d'une personne compétente.",
      "Disponibilité des rapports de contrôle.",
      "Identification et traitement des anomalies.",
      "Traçabilité des opérations d'entretien."
    ],
    evidence: [
      "Rapports de vérification électrique.",
      "Registre de maintenance.",
      "Historique des interventions.",
      "Justificatifs de qualification des intervenants.",
      "Suivi des observations."
    ],
    correctiveActions: [
      "Programmer les contrôles manquants.",
      "Traiter les anomalies identifiées.",
      "Faire intervenir une personne compétente.",
      "Mettre en place un suivi des vérifications."
    ],
    reference: "Article 3.6 – Tous.",
    conditionalDetails: "Tous les ateliers concernés."
  },
  {
    id: "Q20",
    categoryId: 5,
    question: "Les équipements de protection individuelle adaptés aux risques sont-ils disponibles, entretenus, vérifiés et leur utilisation maîtrisée par le personnel ?",
    applicability: "Ateliers de batteries industrielles concernés par l'article 4.1.",
    explanation: "Les travailleurs doivent disposer des équipements de protection adaptés aux risques liés aux opérations de charge et de manipulation des batteries.",
    verificationCriteria: [
      "Identification des EPI nécessaires.",
      "Disponibilité des équipements.",
      "Adaptation aux risques chimiques, électriques et mécaniques concernés.",
      "Bon état des équipements.",
      "Information du personnel sur leur utilisation.",
      "Vérification et entretien selon les besoins."
    ],
    evidence: [
      "Évaluation des risques.",
      "Inventaire des EPI.",
      "Registre de distribution.",
      "Fiches techniques.",
      "Consignes d'utilisation.",
      "Observation sur le terrain."
    ],
    correctiveActions: [
      "Mettre à disposition les EPI manquants.",
      "Remplacer les équipements détériorés.",
      "Organiser une sensibilisation.",
      "Mettre en place un suivi de leur entretien."
    ],
    reference: "Article 4.1 – Industriel.",
    conditionalDetails: "Application aux ateliers industriels concernés par l'article 4.1."
  },
  {
    id: "Q21",
    categoryId: 5,
    question: "L'installation dispose-t-elle de moyens de lutte contre l'incendie adaptés aux risques et régulièrement vérifiés ?",
    applicability: "Tous les ateliers concernés.",
    explanation: "L'installation doit disposer de moyens permettant de détecter, signaler et combattre un départ d'incendie, en tenant compte des risques présents.",
    verificationCriteria: [
      "Présence d'appareils d'incendie ou de points d'eau.",
      "Disponibilité des extincteurs adaptés.",
      "Présence de moyens d'alerte.",
      "Disponibilité des plans d'intervention.",
      "Accessibilité des équipements.",
      "Vérification périodique des matériels, au moins annuelle selon la prescription."
    ],
    evidence: [
      "Inventaire des moyens incendie.",
      "Rapports de vérification.",
      "Registre de maintenance.",
      "Plans d'intervention.",
      "Observation sur site."
    ],
    correctiveActions: [
      "Installer les équipements manquants.",
      "Remplacer les extincteurs défectueux ou inadaptés.",
      "Rendre les équipements accessibles.",
      "Programmer les vérifications nécessaires."
    ],
    reference: "Article 4.2 – Tous.",
    conditionalDetails: "Tous les ateliers concernés."
  },
  {
    id: "Q22",
    categoryId: 5,
    question: "Les zones présentant des risques spécifiques sont-elles identifiées et équipées des dispositifs de détection d'hydrogène requis ?",
    applicability: "Ateliers de batteries industrielles présentant les situations de risque visées par l'article 4.3.",
    explanation: "L'hydrogène dégagé pendant la charge de certaines batteries peut former une atmosphère explosive. Les zones où il existe un risque spécifique doivent être identifiées et équipées des dispositifs de détection prévus par la réglementation.",
    verificationCriteria: [
      "Identification des zones présentant un risque d'accumulation d'hydrogène.",
      "Présence des détecteurs requis dans les zones concernées.",
      "Positionnement adapté des détecteurs.",
      "Fonctionnement des dispositifs.",
      "Existence d'un suivi de maintenance et de vérification."
    ],
    evidence: [
      "Étude ou analyse des risques.",
      "Plan de localisation des détecteurs.",
      "Fiches techniques.",
      "Rapports de vérification et d'étalonnage.",
      "Registre de maintenance.",
      "Essais de fonctionnement."
    ],
    correctiveActions: [
      "Identifier les zones non couvertes.",
      "Installer les dispositifs requis.",
      "Réparer les détecteurs défectueux.",
      "Organiser des essais et vérifications périodiques."
    ],
    reference: "Article 4.3 – Industriel.",
    conditionalDetails: "Application aux ateliers industriels présentant les situations de risque visées par l'article 4.3."
  },
  {
    id: "Q23",
    categoryId: 5,
    question: "Les installations électriques situées dans les zones présentant un risque d'explosion et les canalisations associées sont-elles adaptées et protégées contre les risques d'inflammation ?",
    applicability: "Ateliers de batteries industrielles concernés par l'article 4.4.",
    explanation: "Les équipements électriques peuvent constituer une source d'inflammation. Ils doivent être adaptés aux zones présentant un risque d'explosion et les canalisations concernées doivent bénéficier des protections prévues.",
    verificationCriteria: [
      "Identification des zones présentant un risque d'explosion.",
      "Adaptation des équipements électriques aux zones concernées.",
      "Vérification des caractéristiques des matériels.",
      "Limitation des équipements électriques non nécessaires.",
      "Protection des canalisations associées.",
      "Absence de sources d'inflammation non maîtrisées."
    ],
    evidence: [
      "Plan de zonage ATEX, lorsqu'il est requis.",
      "Dossier technique des installations électriques.",
      "Certificats des matériels.",
      "Rapports de vérification.",
      "Observation des équipements et canalisations."
    ],
    correctiveActions: [
      "Faire vérifier l'adéquation des équipements aux zones concernées.",
      "Remplacer les équipements inadaptés.",
      "Protéger les canalisations concernées.",
      "Supprimer les sources d'inflammation non maîtrisées."
    ],
    reference: "Article 4.4 – Industriel.",
    conditionalDetails: "Application aux ateliers industriels concernés par l'article 4.4."
  },
  {
    id: "Q24",
    categoryId: 5,
    question: "Les zones présentant des risques d'incendie ou d'explosion disposent-elles d'une signalisation appropriée interdisant l'introduction de feu, sauf travaux autorisés ?",
    applicability: "Ateliers de batteries industrielles concernés par l'article 4.5.",
    explanation: "Les personnes présentes doivent être informées des risques d'incendie et d'explosion et des interdictions à respecter dans les zones concernées.",
    verificationCriteria: [
      "Identification des zones à risque.",
      "Présence de panneaux d'interdiction de feu.",
      "Visibilité et lisibilité de la signalisation.",
      "Signalisation maintenue en bon état.",
      "Information des intervenants."
    ],
    evidence: [
      "Plan de signalisation.",
      "Observation sur site.",
      "Consignes de sécurité.",
      "Documents d'information du personnel."
    ],
    correctiveActions: [
      "Installer les panneaux manquants.",
      "Remplacer les panneaux détériorés.",
      "Améliorer leur visibilité.",
      "Sensibiliser le personnel et les entreprises extérieures."
    ],
    reference: "Article 4.5 – Industriel.",
    conditionalDetails: "Application aux ateliers industriels concernés par l'article 4.5."
  },
  {
    id: "Q25",
    categoryId: 5,
    question: "Les travaux susceptibles d'augmenter les risques sont-ils encadrés par des permis de travail et, si nécessaire, des permis de feu ?",
    applicability: "Ateliers de batteries industrielles concernés par l'article 4.6, lorsqu'une intervention présentant les risques visés est réalisée.",
    explanation: "Certains travaux, notamment les travaux par points chauds, peuvent provoquer un incendie ou une explosion. Ils doivent être autorisés et encadrés par des mesures de prévention adaptées.",
    verificationCriteria: [
      "Existence d'une procédure de permis de travail.",
      "Délivrance d'un permis de feu lorsque nécessaire.",
      "Identification des risques avant intervention.",
      "Définition des mesures de prévention.",
      "Cosignature lorsque des entreprises extérieures sont concernées.",
      "Vérification de la zone avant reprise de l'activité."
    ],
    evidence: [
      "Permis de travail.",
      "Permis de feu.",
      "Plan de prévention, lorsqu'il est requis.",
      "Autorisations d'intervention.",
      "Comptes rendus de fin de travaux."
    ],
    correctiveActions: [
      "Formaliser une procédure d'autorisation des travaux.",
      "Mettre en place les permis nécessaires.",
      "Sensibiliser les intervenants.",
      "Renforcer les contrôles avant et après intervention."
    ],
    reference: "Article 4.6 – Industriel.",
    conditionalDetails: "Application lorsqu'une intervention présentant les risques visés par l'article 4.6 est réalisée."
  },
  
{
  id: "Q26",
  categoryId: 5,
  question: "Consignes de sécurité et procédures d'urgence",
  applicability: "Ateliers de batteries industrielles concernés par l'article 4.7.",
  explanation: "Le personnel doit disposer de consignes claires indiquant les comportements à adopter en fonctionnement normal et en situation d'urgence.",
  verificationCriteria: [
    "Existence de consignes écrites.",
    "Actualisation des consignes.",
    "Affichage dans les emplacements appropriés.",
    "Présence des interdictions applicables.",
    "Procédures d'arrêt d'urgence.",
    "Mesures de mise en sécurité.",
    "Consignes relatives aux moyens d'extinction.",
    "Procédure d'alerte."
  ],
  evidence: [
    "Consignes affichées.",
    "Procédures d'urgence.",
    "Instructions d'exploitation.",
    "Registre de mise à jour.",
    "Documents de sensibilisation du personnel."
  ],
  correctiveActions: [
    "Rédiger les consignes manquantes.",
    "Actualiser les procédures.",
    "Afficher les documents aux endroits appropriés.",
    "Informer le personnel des mesures à appliquer."
  ],
  reference: "Article 4.7 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q27",
  categoryId: 5,
  question: "Consignes d'exploitation",
  applicability: "Ateliers de batteries industrielles concernés par l'article 4.8.",
  explanation: "Les opérations de charge et les interventions sur l'installation doivent être réalisées selon des instructions définies afin de limiter les erreurs de manipulation et les situations dangereuses.",
  verificationCriteria: [
    "Existence de modes opératoires.",
    "Définition des opérations dangereuses.",
    "Fréquence de contrôle des dispositifs de sécurité.",
    "Organisation de la maintenance.",
    "Organisation du nettoyage.",
    "Définition des quantités de matières nécessaires.",
    "Disponibilité des instructions pour les opérateurs."
  ],
  evidence: [
    "Modes opératoires.",
    "Consignes d'exploitation.",
    "Procédures de maintenance.",
    "Registres de contrôle.",
    "Instructions de nettoyage."
  ],
  correctiveActions: [
    "Formaliser les procédures manquantes.",
    "Définir les fréquences de contrôle.",
    "Actualiser les modes opératoires.",
    "Informer et sensibiliser les opérateurs."
  ],
  reference: "Article 4.8 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q28",
  categoryId: 5,
  question: "Arrêt automatique de la charge et alarme",
  applicability: "Ateliers de batteries industrielles concernés par l'article 4.9.",
  explanation: "Le dispositif de sécurité doit empêcher la poursuite de la charge lorsque les conditions présentent un risque lié à une concentration dangereuse d'hydrogène ou à une défaillance de ventilation.",
  verificationCriteria: [
    "Présence des dispositifs de sécurité requis.",
    "Détection du seuil de 25 % de la LIE, soit 1 % d'hydrogène dans l'air.",
    "Arrêt automatique de la charge.",
    "Déclenchement d'une alarme.",
    "En l'absence de détecteur, vérification du dispositif de sécurité associé à l'interruption anormale de l'extraction d'air.",
    "Vérification des essais de fonctionnement."
  ],
  evidence: [
    "Documentation technique des détecteurs.",
    "Rapports d'essais.",
    "Rapports de vérification des dispositifs d'arrêt.",
    "Registre de maintenance.",
    "Consignes de sécurité."
  ],
  correctiveActions: [
    "Faire vérifier les seuils de déclenchement.",
    "Réparer les dispositifs défaillants.",
    "Vérifier le fonctionnement de l'alarme.",
    "Rétablir les automatismes de sécurité.",
    "Consigner les résultats des essais."
  ],
  reference: "Article 4.9 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q29",
  categoryId: 6,
  question: "Prélèvements et raccordements d'eau",
  applicability: "Ateliers de batteries industrielles concernés par l'article 5.1.",
  explanation: "Les prélèvements doivent être suivis afin de maîtriser les consommations. Les raccordements doivent être protégés contre les retours d'eau susceptibles de contaminer les réseaux.",
  verificationCriteria: [
    "Identification des points de prélèvement.",
    "Présence de dispositifs totalisateurs lorsque requis.",
    "Enregistrement des volumes prélevés.",
    "Présence de dispositifs anti-retour adaptés.",
    "Respect des conditions d'utilisation du réseau incendie."
  ],
  evidence: [
    "Relevés des compteurs.",
    "Registre des consommations.",
    "Plans des réseaux.",
    "Documentation des dispositifs anti-retour.",
    "Rapports de vérification."
  ],
  correctiveActions: [
    "Installer les dispositifs de mesure nécessaires.",
    "Mettre en place un suivi des consommations.",
    "Installer ou réparer les protections anti-retour.",
    "Clarifier les conditions d'utilisation des réseaux."
  ],
  reference: "Article 5.1 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q30",
  categoryId: 6,
  question: "Limitation des consommations d'eau",
  applicability: "Ateliers de batteries industrielles concernés par l'article 5.2.",
  explanation: "L'exploitant doit limiter les consommations d'eau et respecter les restrictions applicables aux circuits de refroidissement ouverts.",
  verificationCriteria: [
    "Identification des usages de l'eau.",
    "Recherche des consommations excessives.",
    "Présence éventuelle de circuits de refroidissement ouverts.",
    "Vérification du débit journalier.",
    "Respect de l'interdiction des circuits de refroidissement ouverts au-delà de 10 m³/jour, selon les conditions de l'article."
  ],
  evidence: [
    "Relevés de consommation.",
    "Schémas des circuits de refroidissement.",
    "Documentation technique.",
    "Mesures de débit.",
    "Registre de suivi de l'eau."
  ],
  correctiveActions: [
    "Identifier les consommations excessives.",
    "Réparer les fuites.",
    "Adapter les équipements de refroidissement.",
    "Mettre en place un suivi des volumes consommés."
  ],
  reference: "Article 5.2 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q31",
  categoryId: 6,
  question: "Collecte des eaux résiduaires et pluviales",
  applicability: "Ateliers de batteries industrielles concernés par l'article 5.3.",
  explanation: "La séparation des réseaux permet d'éviter le mélange des eaux polluées et des eaux pluviales propres et facilite la maîtrise des rejets.",
  verificationCriteria: [
    "Identification des différents réseaux.",
    "Séparation des eaux résiduaires et des eaux pluviales concernées.",
    "Identification des points de rejet.",
    "Accessibilité des points de prélèvement.",
    "Possibilité de mesurer les débits.",
    "Limitation des points de rejet."
  ],
  evidence: [
    "Plans des réseaux.",
    "Schémas de collecte.",
    "Observation des regards.",
    "Rapports de contrôle.",
    "Documents relatifs aux rejets."
  ],
  correctiveActions: [
    "Identifier les mauvais raccordements.",
    "Séparer les réseaux lorsque nécessaire.",
    "Aménager les points de prélèvement et de mesure.",
    "Actualiser les plans des réseaux."
  ],
  reference: "Article 5.3 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q32",
  categoryId: 6,
  question: "Protection des eaux souterraines et prévention des pollutions accidentelles",
  applicability: "Rejets dans les nappes souterraines : ateliers de batteries industrielles concernés par l'article 5.6. Prévention des déversements accidentels : tous les ateliers concernés par l'article 5.7.",
  explanation: "Les activités ne doivent pas provoquer de contamination des eaux souterraines, des égouts publics ou du milieu naturel par des substances dangereuses.",
  verificationCriteria: [
    "Identification des dispositifs susceptibles de permettre un rejet dans les nappes.",
    "Vérification de l'absence de rejet interdit.",
    "Présence de dispositifs de prévention des déversements accidentels.",
    "Protection des réseaux d'évacuation.",
    "Présence de moyens de confinement adaptés."
  ],
  evidence: [
    "Plans des réseaux.",
    "Plans des dispositifs de rétention.",
    "Procédures de gestion des déversements.",
    "Observation sur site.",
    "Rapports de contrôle."
  ],
  correctiveActions: [
    "Supprimer les possibilités de rejet interdit.",
    "Réparer les dispositifs de protection défectueux.",
    "Renforcer les moyens de confinement.",
    "Mettre en place des procédures de gestion des pollutions accidentelles."
  ],
  reference: "Articles 5.6 et 5.7 – Industriel pour l'article 5.6 ; tous pour l'article 5.7",
  conditionalDetails: "L'article 5.6 concerne les ateliers relevant du champ Industriel. L'article 5.7 s'applique à tous les ateliers concernés."
},
{
  id: "Q33",
  categoryId: 6,
  question: "Interdiction de l'épandage",
  applicability: "Ateliers de batteries industrielles concernés par l'article 5.8.",
  explanation: "Les eaux résiduaires, les boues et les déchets concernés ne doivent pas être éliminés par épandage sur les sols.",
  verificationCriteria: [
    "Absence de pratique d'épandage des eaux résiduaires.",
    "Absence d'épandage des boues.",
    "Absence d'épandage des déchets concernés.",
    "Existence de filières adaptées pour leur gestion."
  ],
  evidence: [
    "Registre de gestion des déchets.",
    "Justificatifs d'évacuation.",
    "Contrats avec les prestataires.",
    "Observation sur site."
  ],
  correctiveActions: [
    "Arrêter toute pratique d'épandage interdite.",
    "Identifier les déchets et effluents concernés.",
    "Organiser leur collecte et leur élimination par des filières adaptées.",
    "Conserver les justificatifs."
  ],
  reference: "Article 5.8 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q34",
  categoryId: 7,
  question: "Tri, stockage et élimination des déchets",
  applicability: "Ateliers de batteries industrielles concernés par les articles 7.1 et 7.2.",
  explanation: "Les déchets doivent être gérés de manière à limiter les risques de pollution, les nuisances et les risques pour la santé et l'environnement. Leur stockage doit être organisé en fonction de leur nature.",
  verificationCriteria: [
    "Identification des différents types de déchets.",
    "Tri à la source.",
    "Présence de zones de stockage adaptées.",
    "Protection contre les envols et les infiltrations.",
    "Prévention des odeurs.",
    "Limitation des quantités stockées.",
    "Orientation vers des filières de valorisation ou d'élimination appropriées."
  ],
  evidence: [
    "Registre de suivi des déchets.",
    "Inventaire des déchets.",
    "Contrats avec les prestataires.",
    "Bordereaux de suivi des déchets lorsque requis.",
    "Justificatifs de valorisation ou d'élimination.",
    "Observation des zones de stockage."
  ],
  correctiveActions: [
    "Mettre en place un tri adapté.",
    "Aménager les zones de stockage.",
    "Supprimer les conditions de stockage non conformes.",
    "Identifier les filières adaptées.",
    "Renforcer le suivi des quantités et des évacuations."
  ],
  reference: "Articles 7.1 et 7.2 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q35",
  categoryId: 7,
  question: "Gestion des déchets banals et des emballages",
  applicability: "Ateliers de batteries industrielles concernés par l'article 7.3.",
  explanation: "Les déchets banals et les emballages doivent faire l'objet d'une collecte et d'une orientation vers des filières adaptées, en privilégiant leur valorisation lorsque celle-ci est requise.",
  verificationCriteria: [
    "Identification des déchets banals.",
    "Organisation de la collecte des emballages.",
    "Vérification de leur valorisation.",
    "Identification du prestataire de collecte.",
    "Vérification de l'éventuelle exemption pour les producteurs de moins de 1 100 litres par semaine remis à la collecte communale, selon les conditions réglementaires."
  ],
  evidence: [
    "Contrats de collecte.",
    "Justificatifs de valorisation.",
    "Registre des déchets.",
    "Relevés des quantités produites.",
    "Documents du prestataire."
  ],
  correctiveActions: [
    "Organiser le tri des emballages.",
    "Identifier les filières de valorisation.",
    "Mettre en place un suivi des quantités.",
    "Régulariser les modalités de collecte."
  ],
  reference: "Article 7.3 – Industriel",
  conditionalDetails: ""
},
  
{
  id: "Q36",
  categoryId: 7,
  question: "Élimination des déchets industriels spéciaux et des accumulateurs usagés",
  applicability: "Ateliers de batteries industrielles concernés par l'article 7.4.",
  explanation: "Les déchets dangereux et les accumulateurs usagés doivent être confiés à des installations autorisées ou à des filières réglementairement adaptées. L'exploitant doit pouvoir justifier de leur devenir.",
  verificationCriteria: [
    "Identification des déchets industriels spéciaux.",
    "Identification des accumulateurs usagés.",
    "Organisation de leur collecte séparée.",
    "Vérification de la destination des déchets.",
    "Vérification des autorisations ou du statut réglementaire des installations destinataires.",
    "Conservation des justificatifs pendant trois ans, conformément à la prescription."
  ],
  evidence: [
    "Registre des déchets.",
    "Bordereaux de suivi lorsque requis.",
    "Contrats avec les prestataires.",
    "Justificatifs de réception et de traitement.",
    "Documents attestant de la destination des accumulateurs usagés."
  ],
  correctiveActions: [
    "Identifier les déchets dont la destination n'est pas justifiée.",
    "Faire appel à des filières adaptées.",
    "Régulariser les documents de suivi.",
    "Mettre en place un système d'archivage des justificatifs."
  ],
  reference: "Article 7.4 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q37",
  categoryId: 7,
  question: "Interdiction du brûlage des déchets",
  applicability: "Tous les ateliers concernés.",
  explanation: "Les déchets produits par l'installation ne doivent pas être éliminés par brûlage à l'air libre, afin d'éviter les émissions polluantes et les risques d'incendie.",
  verificationCriteria: [
    "Absence de pratique de brûlage à l'air libre.",
    "Absence de zone dédiée à cette pratique.",
    "Organisation d'une collecte adaptée des déchets.",
    "Vérification des pratiques de gestion des déchets sur site."
  ],
  evidence: [
    "Observation sur site.",
    "Registre des déchets.",
    "Contrats de collecte.",
    "Justificatifs d'évacuation."
  ],
  correctiveActions: [
    "Faire cesser toute pratique de brûlage à l'air libre.",
    "Évacuer les déchets vers des filières adaptées.",
    "Informer le personnel de l'interdiction.",
    "Mettre en place un suivi de la gestion des déchets."
  ],
  reference: "Article 7.5 – Tous",
  conditionalDetails: ""
},
{
  id: "Q38",
  categoryId: 8,
  question: "Limitation des émissions sonores",
  applicability: "Ateliers de batteries industrielles concernés par l'article 8.1.",
  explanation: "Le fonctionnement de l'installation ne doit pas provoquer de nuisances sonores dépassant les limites réglementaires applicables au voisinage.",
  verificationCriteria: [
    "Identification des sources de bruit.",
    "Vérification des niveaux sonores en limite de propriété.",
    "Vérification de l'émergence dans les zones réglementées.",
    "Prise en compte des périodes diurne et nocturne.",
    "Vérification des seuils applicables selon le bruit ambiant et le bruit résiduel.",
    "Prise en compte des limites de 70 dB(A) le jour et 60 dB(A) la nuit, sous réserve des conditions réglementaires."
  ],
  evidence: [
    "Rapports de mesures acoustiques.",
    "Études acoustiques.",
    "Identification des sources sonores.",
    "Registre des plaintes éventuelles.",
    "Plans de localisation des équipements bruyants."
  ],
  correctiveActions: [
    "Identifier les sources de dépassement.",
    "Installer des dispositifs d'atténuation acoustique.",
    "Entretenir les équipements bruyants.",
    "Réaliser de nouvelles mesures après intervention."
  ],
  reference: "Article 8.1 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q39",
  categoryId: 8,
  question: "Nuisances sonores des véhicules et appareils",
  applicability: "Ateliers de batteries industrielles concernés par l'article 8.2.",
  explanation: "Les équipements et moyens de communication utilisés sur le site doivent respecter les exigences applicables afin de limiter les nuisances sonores.",
  verificationCriteria: [
    "État général des véhicules et engins.",
    "Absence de dispositifs d'échappement anormalement bruyants.",
    "Conformité des appareils de communication acoustique.",
    "Respect des prescriptions relatives à leur utilisation."
  ],
  evidence: [
    "Registre de maintenance des véhicules et engins.",
    "Fiches techniques des équipements.",
    "Observation sur site.",
    "Registre des éventuelles plaintes."
  ],
  correctiveActions: [
    "Faire réparer les équipements bruyants.",
    "Remplacer les dispositifs non conformes.",
    "Sensibiliser les utilisateurs.",
    "Renforcer les opérations de maintenance."
  ],
  reference: "Article 8.2 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q40",
  categoryId: 8,
  question: "Prévention des vibrations",
  applicability: "Ateliers de batteries industrielles concernés par l'article 8.3.",
  explanation: "Les équipements susceptibles de produire des vibrations doivent être installés et exploités dans des conditions permettant de limiter les nuisances et les effets sur l'environnement.",
  verificationCriteria: [
    "Identification des équipements générateurs de vibrations.",
    "Vérification de leur installation.",
    "Vérification de leur fixation et de leur stabilité.",
    "Recherche de vibrations anormales.",
    "Vérification des dispositifs de limitation des vibrations lorsque nécessaires."
  ],
  evidence: [
    "Documentation technique.",
    "Rapports de contrôle.",
    "Registres de maintenance.",
    "Observation des équipements.",
    "Mesures vibratoires lorsque nécessaires."
  ],
  correctiveActions: [
    "Identifier les sources de vibrations anormales.",
    "Réparer ou remplacer les équipements défectueux.",
    "Adapter les systèmes de fixation.",
    "Mettre en place des dispositifs antivibratoires lorsque nécessaires."
  ],
  reference: "Article 8.3 – Industriel",
  conditionalDetails: ""
},
{
  id: "Q41",
  categoryId: 9,
  question: "Déclaration de cessation d'activité",
  applicability: "Tous les ateliers concernés, lorsqu'une cessation définitive d'activité est envisagée.",
  explanation: "L'arrêt définitif de l'installation doit être signalé à l'administration dans les délais prévus. L'exploitant doit également présenter les mesures envisagées pour assurer la remise en état du site.",
  verificationCriteria: [
    "Identification de la date prévue de cessation.",
    "Information du préfet au moins un mois avant l'arrêt définitif, selon la prescription.",
    "Présence des mesures prévues pour la remise en état.",
    "Identification des éventuels produits dangereux et déchets présents.",
    "Traçabilité des démarches administratives."
  ],
  evidence: [
    "Déclaration de cessation d'activité.",
    "Accusé de réception.",
    "Programme de remise en état.",
    "Inventaire des produits dangereux et déchets.",
    "Documents relatifs à la sécurisation du site."
  ],
  correctiveActions: [
    "Effectuer la déclaration manquante.",
    "Formaliser les mesures de remise en état.",
    "Organiser l'évacuation des produits et déchets.",
    "Assurer le suivi des opérations de cessation."
  ],
  reference: "Article 1.7 – Tous",
  conditionalDetails: ""
},
{
  id: "Q42",
  categoryId: 9,
  question: "Évacuation des produits dangereux et des déchets en fin d'exploitation",
  applicability: "Tous les ateliers concernés, lors de la cessation de l'exploitation.",
  explanation: "À la fin de l'exploitation, les produits dangereux et les déchets ne doivent pas être abandonnés sur le site. Ils doivent être valorisés ou évacués vers des filières adaptées.",
  verificationCriteria: [
    "Inventaire des produits dangereux restants.",
    "Inventaire des déchets présents.",
    "Organisation de leur évacuation.",
    "Vérification des destinations.",
    "Absence de produits dangereux ou de déchets abandonnés.",
    "Conservation des justificatifs."
  ],
  evidence: [
    "Inventaire de fin d'exploitation.",
    "Bordereaux de suivi des déchets lorsque requis.",
    "Justificatifs de valorisation.",
    "Certificats ou attestations de traitement.",
    "Contrats avec les prestataires."
  ],
  correctiveActions: [
    "Identifier les produits et déchets restants.",
    "Organiser leur évacuation.",
    "Faire appel à des filières adaptées.",
    "Conserver les justificatifs de traitement."
  ],
  reference: "Article 9.1 – Tous",
  conditionalDetails: ""
},
{
  id: "Q43",
  categoryId: 9,
  question: "Gestion des cuves en fin d'exploitation",
  applicability: "Ateliers de batteries industrielles concernés par l'article 9.2, lorsqu'ils disposent des cuves visées.",
  explanation: "Les cuves ayant contenu des produits susceptibles de polluer les eaux doivent être mises en sécurité et traitées de manière à éviter toute pollution résiduelle après la cessation de l'activité.",
  verificationCriteria: [
    "Identification des cuves concernées.",
    "Vidange complète.",
    "Nettoyage.",
    "Dégazage.",
    "Décontamination lorsque nécessaire.",
    "Enlèvement des cuves ou neutralisation selon les prescriptions.",
    "Traçabilité des opérations."
  ],
  evidence: [
    "Inventaire des cuves.",
    "Procédures de nettoyage et de dégazage.",
    "Attestations d'intervention.",
    "Justificatifs d'évacuation.",
    "Documents de décontamination.",
    "Photographies avant et après intervention."
  ],
  correctiveActions: [
    "Identifier les cuves non traitées.",
    "Organiser leur vidange et leur nettoyage.",
    "Faire intervenir une entreprise compétente pour les opérations nécessaires.",
    "Assurer leur enlèvement ou leur neutralisation.",
    "Conserver les justificatifs des opérations."
  ],
  reference: "Article 9.2 – Industriel",
  conditionalDetails: ""
}

];
window.CATEGORIES = CATEGORIES;
window.ANSWER_OPTIONS = ANSWER_OPTIONS;
window.QUESTIONS = QUESTIONS;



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
