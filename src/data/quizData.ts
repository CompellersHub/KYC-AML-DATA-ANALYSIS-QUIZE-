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
    question: "What are economic sanctions?",
    options: ["Restrictions on trade and financial transactions", "Tax incentives", "Investment opportunities", "Customer rewards programs"],
    correctAnswer: 0,
    explanation: "Economic sanctions are restrictions imposed by governments on trade, financial transactions, or other commercial activities with specific countries, entities, or individuals."
  },
  {
    id: 2,
    question: "Which organization maintains the OFAC sanctions list in the US?",
    options: ["Office of Foreign Assets Control", "Federal Reserve", "Securities and Exchange Commission", "Internal Revenue Service"],
    correctAnswer: 0,
    explanation: "OFAC (Office of Foreign Assets Control) is the US Treasury department that administers and enforces economic sanctions."
  },
  {
    id: 3,
    question: "What should you do if you find a sanctions match?",
    options: ["Stop the transaction and report immediately", "Complete the transaction normally", "Ask the customer for more information", "Ignore it if it's a small amount"],
    correctAnswer: 0,
    explanation: "Any sanctions match should result in immediately stopping the transaction and reporting to compliance authorities."
  },
  {
    id: 4,
    question: "What is sanctions screening?",
    options: ["Checking customers against sanctions lists", "Customer service training", "Product development", "Marketing campaigns"],
    correctAnswer: 0,
    explanation: "Sanctions screening involves checking customers, transactions, and counterparties against various sanctions lists to ensure compliance."
  },
  {
    id: 5,
    question: "Which type of sanctions prohibits specific transactions?",
    options: ["Targeted sanctions", "Comprehensive sanctions", "Secondary sanctions", "All of the above"],
    correctAnswer: 3,
    explanation: "All types of sanctions can prohibit specific transactions, though they may differ in scope and application."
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