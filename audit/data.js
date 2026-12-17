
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

const QUESTIONS = [];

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
