export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface QuizCategory {
  id: string;
  name: string;
  description: string;
  questions: Question[];
}

export const amlQuestions: Question[] = [
  {
    id: 1,
    question: "What does AML stand for?",
    options: ["Anti-Money Laundering", "Advanced Money Lending", "Automated Money Learning", "Asset Management Law"],
    correctAnswer: 0,
    explanation: "AML stands for Anti-Money Laundering, which refers to laws, regulations, and procedures to prevent criminals from disguising illegally obtained funds as legitimate income."
  },
  {
    id: 2,
    question: "Which of the following is a red flag for money laundering?",
    options: ["Large cash deposits without clear source", "Regular salary deposits", "Online shopping transactions", "ATM withdrawals"],
    correctAnswer: 0,
    explanation: "Large cash deposits without a clear legitimate source are often considered suspicious and require further investigation."
  },
  {
    id: 3,
    question: "What are the three stages of money laundering?",
    options: ["Placement, Layering, Integration", "Detection, Prevention, Reporting", "Collection, Processing, Distribution", "Identification, Verification, Monitoring"],
    correctAnswer: 0,
    explanation: "The three stages are: Placement (introducing illegal money into financial system), Layering (complex transfers to obscure origin), Integration (clean money re-enters economy)."
  },
  {
    id: 4,
    question: "What is a Suspicious Activity Report (SAR)?",
    options: ["A report filed when suspicious activity is detected", "A customer background check", "A transaction receipt", "A compliance audit report"],
    correctAnswer: 0,
    explanation: "A SAR is filed by financial institutions to report suspected money laundering or other suspicious activities to authorities."
  },
  {
    id: 5,
    question: "What is the purpose of Customer Due Diligence (CDD)?",
    options: ["To verify customer identity and assess risk", "To sell products to customers", "To process transactions faster", "To reduce operational costs"],
    correctAnswer: 0,
    explanation: "CDD helps institutions understand their customers, verify identities, and assess the risk of illegal activities."
  }
];

export const kycQuestions: Question[] = [
  {
    id: 1,
    question: "What does KYC stand for?",
    options: ["Know Your Customer", "Keep Your Cash", "Key Yearly Compliance", "Know Your Compliance"],
    correctAnswer: 0,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 2,
    question: "Which document is typically required for KYC verification?",
    options: ["Government-issued photo ID", "Credit card statement", "Utility bill only", "Social media profile"],
    correctAnswer: 0,
    explanation: "Government-issued photo identification is a primary document required for KYC verification."
  },
  {
    id: 3,
    question: "What is Enhanced Due Diligence (EDD)?",
    options: ["Additional verification for high-risk customers", "Basic identity verification", "Customer service training", "Product marketing strategy"],
    correctAnswer: 0,
    explanation: "EDD involves additional verification measures for customers who pose higher risks, such as PEPs or those from high-risk jurisdictions."
  },
  {
    id: 4,
    question: "Who is considered a Politically Exposed Person (PEP)?",
    options: ["High-ranking government officials and their associates", "Any government employee", "Bank customers", "Insurance agents"],
    correctAnswer: 0,
    explanation: "PEPs are individuals with prominent public functions who may be at higher risk for corruption and money laundering."
  },
  {
    id: 5,
    question: "How often should KYC information be updated?",
    options: ["Regularly based on risk assessment", "Only at account opening", "Every 10 years", "Never"],
    correctAnswer: 0,
    explanation: "KYC information should be updated regularly based on the customer's risk profile and regulatory requirements."
  }
];

export const sanctionsQuestions: Question[] = [
  {
    id: 1,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Promote trade", "Punish criminals", "Support tourism", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 2,
    question: "Which authority manages the SDN list in the US?",
    options: ["OFAC", "FinCEN", "FATF", "FBI"],
    correctAnswer: 0,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 3,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Continue the transaction", "Notify the customer immediately", "Block the transaction and report to authorities", "Inform the media"],
    correctAnswer: 2,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 4,
    question: "Which of the following is a type of sanction?",
    options: ["Trade embargo", "Financial incentive", "Tax relief", "UN grant"],
    correctAnswer: 0,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 5,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Punish criminals", "Promote trade", "Support tourism", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 6,
    question: "Which authority manages the SDN list in the US?",
    options: ["FinCEN", "FATF", "FBI", "OFAC"],
    correctAnswer: 3,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 7,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Block the transaction and report to authorities", "Notify the customer immediately", "Inform the media", "Continue the transaction"],
    correctAnswer: 0,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 8,
    question: "Which of the following is a type of sanction?",
    options: ["Trade embargo", "Financial incentive", "UN grant", "Tax relief"],
    correctAnswer: 0,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 9,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Change behavior of countries/entities", "Promote trade", "Punish criminals", "Support tourism"],
    correctAnswer: 0,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 10,
    question: "Which authority manages the SDN list in the US?",
    options: ["FATF", "FBI", "OFAC", "FinCEN"],
    correctAnswer: 2,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 11,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Inform the media", "Continue the transaction", "Notify the customer immediately", "Block the transaction and report to authorities"],
    correctAnswer: 3,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 12,
    question: "Which of the following is a type of sanction?",
    options: ["Financial incentive", "UN grant", "Tax relief", "Trade embargo"],
    correctAnswer: 3,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 13,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Change behavior of countries/entities", "Support tourism", "Promote trade", "Punish criminals"],
    correctAnswer: 0,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 14,
    question: "Which authority manages the SDN list in the US?",
    options: ["FinCEN", "FBI", "OFAC", "FATF"],
    correctAnswer: 2,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 15,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Notify the customer immediately", "Continue the transaction", "Inform the media", "Block the transaction and report to authorities"],
    correctAnswer: 3,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 16,
    question: "Which of the following is a type of sanction?",
    options: ["UN grant", "Financial incentive", "Tax relief", "Trade embargo"],
    correctAnswer: 3,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 17,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Punish criminals", "Support tourism", "Promote trade", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 18,
    question: "Which authority manages the SDN list in the US?",
    options: ["FinCEN", "FATF", "OFAC", "FBI"],
    correctAnswer: 2,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 19,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Notify the customer immediately", "Block the transaction and report to authorities", "Continue the transaction", "Inform the media"],
    correctAnswer: 1,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 20,
    question: "Which of the following is a type of sanction?",
    options: ["Tax relief", "UN grant", "Financial incentive", "Trade embargo"],
    correctAnswer: 3,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 21,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Punish criminals", "Change behavior of countries/entities", "Support tourism", "Promote trade"],
    correctAnswer: 1,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 22,
    question: "Which authority manages the SDN list in the US?",
    options: ["FinCEN", "FATF", "FBI", "OFAC"],
    correctAnswer: 3,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 23,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Notify the customer immediately", "Block the transaction and report to authorities", "Inform the media", "Continue the transaction"],
    correctAnswer: 1,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 24,
    question: "Which of the following is a type of sanction?",
    options: ["Tax relief", "UN grant", "Trade embargo", "Financial incentive"],
    correctAnswer: 2,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 25,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Support tourism", "Promote trade", "Punish criminals", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 26,
    question: "Which authority manages the SDN list in the US?",
    options: ["FinCEN", "FBI", "FATF", "OFAC"],
    correctAnswer: 3,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 27,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Inform the media", "Continue the transaction", "Block the transaction and report to authorities", "Notify the customer immediately"],
    correctAnswer: 2,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 28,
    question: "Which of the following is a type of sanction?",
    options: ["Tax relief", "Trade embargo", "Financial incentive", "UN grant"],
    correctAnswer: 1,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 29,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Punish criminals", "Promote trade", "Change behavior of countries/entities", "Support tourism"],
    correctAnswer: 2,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 30,
    question: "Which authority manages the SDN list in the US?",
    options: ["FATF", "FinCEN", "FBI", "OFAC"],
    correctAnswer: 3,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 31,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Block the transaction and report to authorities", "Continue the transaction", "Notify the customer immediately", "Inform the media"],
    correctAnswer: 0,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 32,
    question: "Which of the following is a type of sanction?",
    options: ["UN grant", "Tax relief", "Trade embargo", "Financial incentive"],
    correctAnswer: 2,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 33,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Punish criminals", "Promote trade", "Support tourism", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 34,
    question: "Which authority manages the SDN list in the US?",
    options: ["OFAC", "FinCEN", "FBI", "FATF"],
    correctAnswer: 0,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 35,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Continue the transaction", "Inform the media", "Block the transaction and report to authorities", "Notify the customer immediately"],
    correctAnswer: 2,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 36,
    question: "Which of the following is a type of sanction?",
    options: ["Financial incentive", "Trade embargo", "Tax relief", "UN grant"],
    correctAnswer: 1,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 37,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Support tourism", "Promote trade", "Punish criminals", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 38,
    question: "Which authority manages the SDN list in the US?",
    options: ["FinCEN", "OFAC", "FATF", "FBI"],
    correctAnswer: 1,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 39,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Continue the transaction", "Block the transaction and report to authorities", "Notify the customer immediately", "Inform the media"],
    correctAnswer: 1,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 40,
    question: "Which of the following is a type of sanction?",
    options: ["Financial incentive", "Trade embargo", "Tax relief", "UN grant"],
    correctAnswer: 1,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 41,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Promote trade", "Punish criminals", "Support tourism", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 42,
    question: "Which authority manages the SDN list in the US?",
    options: ["FBI", "FATF", "FinCEN", "OFAC"],
    correctAnswer: 3,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 43,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Block the transaction and report to authorities", "Inform the media", "Continue the transaction", "Notify the customer immediately"],
    correctAnswer: 0,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 44,
    question: "Which of the following is a type of sanction?",
    options: ["Trade embargo", "Tax relief", "Financial incentive", "UN grant"],
    correctAnswer: 0,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 45,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Promote trade", "Support tourism", "Punish criminals", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 46,
    question: "Which authority manages the SDN list in the US?",
    options: ["OFAC", "FBI", "FATF", "FinCEN"],
    correctAnswer: 0,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 47,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Block the transaction and report to authorities", "Inform the media", "Notify the customer immediately", "Continue the transaction"],
    correctAnswer: 0,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 48,
    question: "Which of the following is a type of sanction?",
    options: ["Financial incentive", "Trade embargo", "Tax relief", "UN grant"],
    correctAnswer: 1,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 49,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Promote trade", "Support tourism", "Change behavior of countries/entities", "Punish criminals"],
    correctAnswer: 2,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 50,
    question: "Which authority manages the SDN list in the US?",
    options: ["FATF", "FinCEN", "FBI", "OFAC"],
    correctAnswer: 3,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 51,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Continue the transaction", "Notify the customer immediately", "Block the transaction and report to authorities", "Inform the media"],
    correctAnswer: 2,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 52,
    question: "Which of the following is a type of sanction?",
    options: ["Financial incentive", "UN grant", "Trade embargo", "Tax relief"],
    correctAnswer: 2,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 53,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Punish criminals", "Change behavior of countries/entities", "Support tourism", "Promote trade"],
    correctAnswer: 1,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 54,
    question: "Which authority manages the SDN list in the US?",
    options: ["OFAC", "FinCEN", "FATF", "FBI"],
    correctAnswer: 0,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 55,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Block the transaction and report to authorities", "Inform the media", "Notify the customer immediately", "Continue the transaction"],
    correctAnswer: 0,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 56,
    question: "Which of the following is a type of sanction?",
    options: ["Tax relief", "UN grant", "Financial incentive", "Trade embargo"],
    correctAnswer: 3,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 57,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Promote trade", "Support tourism", "Punish criminals", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 58,
    question: "Which authority manages the SDN list in the US?",
    options: ["FBI", "FinCEN", "OFAC", "FATF"],
    correctAnswer: 2,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 59,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Block the transaction and report to authorities", "Notify the customer immediately", "Inform the media", "Continue the transaction"],
    correctAnswer: 0,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 60,
    question: "Which of the following is a type of sanction?",
    options: ["Financial incentive", "Tax relief", "Trade embargo", "UN grant"],
    correctAnswer: 2,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 61,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Support tourism", "Promote trade", "Punish criminals", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 62,
    question: "Which authority manages the SDN list in the US?",
    options: ["OFAC", "FinCEN", "FBI", "FATF"],
    correctAnswer: 0,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 63,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Continue the transaction", "Inform the media", "Notify the customer immediately", "Block the transaction and report to authorities"],
    correctAnswer: 3,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 64,
    question: "Which of the following is a type of sanction?",
    options: ["Trade embargo", "Financial incentive", "UN grant", "Tax relief"],
    correctAnswer: 0,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 65,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Promote trade", "Punish criminals", "Support tourism", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 66,
    question: "Which authority manages the SDN list in the US?",
    options: ["FATF", "OFAC", "FBI", "FinCEN"],
    correctAnswer: 1,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 67,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Inform the media", "Notify the customer immediately", "Block the transaction and report to authorities", "Continue the transaction"],
    correctAnswer: 2,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 68,
    question: "Which of the following is a type of sanction?",
    options: ["Financial incentive", "Tax relief", "Trade embargo", "UN grant"],
    correctAnswer: 2,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 69,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Support tourism", "Promote trade", "Punish criminals", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 70,
    question: "Which authority manages the SDN list in the US?",
    options: ["FBI", "FATF", "OFAC", "FinCEN"],
    correctAnswer: 2,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 71,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Block the transaction and report to authorities", "Notify the customer immediately", "Continue the transaction", "Inform the media"],
    correctAnswer: 0,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 72,
    question: "Which of the following is a type of sanction?",
    options: ["UN grant", "Financial incentive", "Tax relief", "Trade embargo"],
    correctAnswer: 3,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 73,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Punish criminals", "Promote trade", "Support tourism", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 74,
    question: "Which authority manages the SDN list in the US?",
    options: ["FinCEN", "FBI", "FATF", "OFAC"],
    correctAnswer: 3,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 75,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Notify the customer immediately", "Inform the media", "Block the transaction and report to authorities", "Continue the transaction"],
    correctAnswer: 2,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 76,
    question: "Which of the following is a type of sanction?",
    options: ["UN grant", "Tax relief", "Financial incentive", "Trade embargo"],
    correctAnswer: 3,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 77,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Promote trade", "Punish criminals", "Change behavior of countries/entities", "Support tourism"],
    correctAnswer: 2,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 78,
    question: "Which authority manages the SDN list in the US?",
    options: ["FBI", "OFAC", "FinCEN", "FATF"],
    correctAnswer: 1,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 79,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Notify the customer immediately", "Inform the media", "Block the transaction and report to authorities", "Continue the transaction"],
    correctAnswer: 2,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 80,
    question: "Which of the following is a type of sanction?",
    options: ["Financial incentive", "UN grant", "Trade embargo", "Tax relief"],
    correctAnswer: 2,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 81,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Promote trade", "Support tourism", "Punish criminals", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 82,
    question: "Which authority manages the SDN list in the US?",
    options: ["FBI", "FinCEN", "OFAC", "FATF"],
    correctAnswer: 2,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 83,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Notify the customer immediately", "Block the transaction and report to authorities", "Continue the transaction", "Inform the media"],
    correctAnswer: 1,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 84,
    question: "Which of the following is a type of sanction?",
    options: ["UN grant", "Trade embargo", "Tax relief", "Financial incentive"],
    correctAnswer: 1,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 85,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Promote trade", "Support tourism", "Punish criminals", "Change behavior of countries/entities"],
    correctAnswer: 3,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 86,
    question: "Which authority manages the SDN list in the US?",
    options: ["FBI", "FinCEN", "FATF", "OFAC"],
    correctAnswer: 3,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 87,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Notify the customer immediately", "Continue the transaction", "Inform the media", "Block the transaction and report to authorities"],
    correctAnswer: 3,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 88,
    question: "Which of the following is a type of sanction?",
    options: ["Tax relief", "Trade embargo", "Financial incentive", "UN grant"],
    correctAnswer: 1,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 89,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Support tourism", "Change behavior of countries/entities", "Punish criminals", "Promote trade"],
    correctAnswer: 1,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 90,
    question: "Which authority manages the SDN list in the US?",
    options: ["FATF", "OFAC", "FBI", "FinCEN"],
    correctAnswer: 1,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 91,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Notify the customer immediately", "Continue the transaction", "Inform the media", "Block the transaction and report to authorities"],
    correctAnswer: 3,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 92,
    question: "Which of the following is a type of sanction?",
    options: ["Financial incentive", "Trade embargo", "Tax relief", "UN grant"],
    correctAnswer: 1,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 93,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Punish criminals", "Support tourism", "Change behavior of countries/entities", "Promote trade"],
    correctAnswer: 2,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 94,
    question: "Which authority manages the SDN list in the US?",
    options: ["FATF", "FBI", "FinCEN", "OFAC"],
    correctAnswer: 3,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 95,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Notify the customer immediately", "Continue the transaction", "Block the transaction and report to authorities", "Inform the media"],
    correctAnswer: 2,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 96,
    question: "Which of the following is a type of sanction?",
    options: ["Tax relief", "Trade embargo", "UN grant", "Financial incentive"],
    correctAnswer: 1,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  },
  {
    id: 97,
    question: "What is the primary purpose of economic sanctions?",
    options: ["Change behavior of countries/entities", "Promote trade", "Support tourism", "Punish criminals"],
    correctAnswer: 0,
    explanation: "Economic sanctions are designed to change the behavior of targeted countries, entities, or individuals through economic pressure."
  },
  {
    id: 98,
    question: "Which authority manages the SDN list in the US?",
    options: ["FBI", "FATF", "OFAC", "FinCEN"],
    correctAnswer: 2,
    explanation: "OFAC (Office of Foreign Assets Control) maintains the Specially Designated Nationals (SDN) list."
  },
  {
    id: 99,
    question: "What action must be taken when a sanctions hit is confirmed?",
    options: ["Notify the customer immediately", "Inform the media", "Block the transaction and report to authorities", "Continue the transaction"],
    correctAnswer: 2,
    explanation: "When a sanctions match is confirmed, the transaction must be blocked immediately and reported to relevant authorities."
  },
  {
    id: 100,
    question: "Which of the following is a type of sanction?",
    options: ["Trade embargo", "UN grant", "Tax relief", "Financial incentive"],
    correctAnswer: 0,
    explanation: "A trade embargo is a common type of economic sanction that restricts trade with targeted entities."
  }
];

export const quizCategories: QuizCategory[] = [
  {
    id: 'aml',
    name: 'Anti-Money Laundering (AML)',
    description: 'Test your knowledge of AML regulations, procedures, and best practices.',
    questions: amlQuestions
  },
  {
    id: 'kyc',
    name: 'Know Your Customer (KYC)',
    description: 'Assess your understanding of customer identification and verification processes.',
    questions: kycQuestions
  },
  {
    id: 'sanctions',
    name: 'Sanctions Compliance',
    description: 'Evaluate your knowledge of sanctions regulations and screening procedures.',
    questions: sanctionsQuestions
  }
];