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
  },
  {
    id: 6,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To mitigate risks from high-risk customers", "For standard retail customers", "To improve customer service", "To satisfy marketing regulations"],
    correctAnswer: 0,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 7,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Senior management approval", "Additional documentation", "Identifying source of wealth", "Lower frequency of monitoring"],
    correctAnswer: 3,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 8,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Rely only on third-party reports", "Send gifts to build relationship", "Obtain senior management approval", "Ignore additional checks"],
    correctAnswer: 2,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 9,
    question: "EDD is most likely required in which scenario?",
    options: ["Local grocery store account", "High-value transaction from high-risk country", "Utility bill registration", "Student bank account"],
    correctAnswer: 1,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 10,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["For standard retail customers", "To improve customer service", "To mitigate risks from high-risk customers", "To satisfy marketing regulations"],
    correctAnswer: 2,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 11,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Senior management approval", "Identifying source of wealth", "Lower frequency of monitoring", "Additional documentation"],
    correctAnswer: 2,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 12,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Rely only on third-party reports", "Obtain senior management approval", "Send gifts to build relationship", "Ignore additional checks"],
    correctAnswer: 1,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 13,
    question: "EDD is most likely required in which scenario?",
    options: ["Utility bill registration", "High-value transaction from high-risk country", "Local grocery store account", "Student bank account"],
    correctAnswer: 1,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 14,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To improve customer service", "To mitigate risks from high-risk customers", "For standard retail customers", "To satisfy marketing regulations"],
    correctAnswer: 1,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 15,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Lower frequency of monitoring", "Identifying source of wealth", "Senior management approval", "Additional documentation"],
    correctAnswer: 0,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 16,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Rely only on third-party reports", "Send gifts to build relationship", "Obtain senior management approval", "Ignore additional checks"],
    correctAnswer: 2,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 17,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "Local grocery store account", "Utility bill registration", "High-value transaction from high-risk country"],
    correctAnswer: 3,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 18,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To satisfy marketing regulations", "To improve customer service", "For standard retail customers", "To mitigate risks from high-risk customers"],
    correctAnswer: 3,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 19,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Additional documentation", "Identifying source of wealth", "Lower frequency of monitoring", "Senior management approval"],
    correctAnswer: 2,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 20,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Obtain senior management approval", "Ignore additional checks", "Rely only on third-party reports", "Send gifts to build relationship"],
    correctAnswer: 0,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 21,
    question: "EDD is most likely required in which scenario?",
    options: ["Local grocery store account", "Student bank account", "Utility bill registration", "High-value transaction from high-risk country"],
    correctAnswer: 3,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 22,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["For standard retail customers", "To mitigate risks from high-risk customers", "To satisfy marketing regulations", "To improve customer service"],
    correctAnswer: 1,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 23,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Additional documentation", "Identifying source of wealth", "Senior management approval", "Lower frequency of monitoring"],
    correctAnswer: 3,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 24,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Ignore additional checks", "Rely only on third-party reports", "Send gifts to build relationship", "Obtain senior management approval"],
    correctAnswer: 3,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 25,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "Local grocery store account", "Utility bill registration", "High-value transaction from high-risk country"],
    correctAnswer: 3,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 26,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To mitigate risks from high-risk customers", "To improve customer service", "To satisfy marketing regulations", "For standard retail customers"],
    correctAnswer: 0,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 27,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Additional documentation", "Senior management approval", "Identifying source of wealth", "Lower frequency of monitoring"],
    correctAnswer: 3,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 28,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Rely only on third-party reports", "Ignore additional checks", "Obtain senior management approval", "Send gifts to build relationship"],
    correctAnswer: 2,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 29,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "Local grocery store account", "Utility bill registration", "High-value transaction from high-risk country"],
    correctAnswer: 3,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 30,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["For standard retail customers", "To mitigate risks from high-risk customers", "To improve customer service", "To satisfy marketing regulations"],
    correctAnswer: 1,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 31,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Senior management approval", "Identifying source of wealth", "Additional documentation", "Lower frequency of monitoring"],
    correctAnswer: 3,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 32,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Obtain senior management approval", "Ignore additional checks", "Send gifts to build relationship", "Rely only on third-party reports"],
    correctAnswer: 0,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 33,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "Local grocery store account", "High-value transaction from high-risk country", "Utility bill registration"],
    correctAnswer: 2,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 34,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To improve customer service", "To mitigate risks from high-risk customers", "To satisfy marketing regulations", "For standard retail customers"],
    correctAnswer: 1,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 35,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Identifying source of wealth", "Senior management approval", "Lower frequency of monitoring", "Additional documentation"],
    correctAnswer: 2,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 36,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Send gifts to build relationship", "Ignore additional checks", "Rely only on third-party reports", "Obtain senior management approval"],
    correctAnswer: 3,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 37,
    question: "EDD is most likely required in which scenario?",
    options: ["Local grocery store account", "Utility bill registration", "High-value transaction from high-risk country", "Student bank account"],
    correctAnswer: 2,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 38,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To mitigate risks from high-risk customers", "To satisfy marketing regulations", "To improve customer service", "For standard retail customers"],
    correctAnswer: 0,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 39,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Senior management approval", "Identifying source of wealth", "Lower frequency of monitoring", "Additional documentation"],
    correctAnswer: 2,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 40,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Ignore additional checks", "Obtain senior management approval", "Rely only on third-party reports", "Send gifts to build relationship"],
    correctAnswer: 1,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 41,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "High-value transaction from high-risk country", "Utility bill registration", "Local grocery store account"],
    correctAnswer: 1,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 42,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To satisfy marketing regulations", "For standard retail customers", "To improve customer service", "To mitigate risks from high-risk customers"],
    correctAnswer: 3,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 43,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Senior management approval", "Identifying source of wealth", "Additional documentation", "Lower frequency of monitoring"],
    correctAnswer: 3,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 44,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Ignore additional checks", "Send gifts to build relationship", "Rely only on third-party reports", "Obtain senior management approval"],
    correctAnswer: 3,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 45,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "High-value transaction from high-risk country", "Local grocery store account", "Utility bill registration"],
    correctAnswer: 1,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 46,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["For standard retail customers", "To mitigate risks from high-risk customers", "To improve customer service", "To satisfy marketing regulations"],
    correctAnswer: 1,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 47,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Identifying source of wealth", "Senior management approval", "Additional documentation", "Lower frequency of monitoring"],
    correctAnswer: 3,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 48,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Rely only on third-party reports", "Send gifts to build relationship", "Obtain senior management approval", "Ignore additional checks"],
    correctAnswer: 2,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 49,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "Utility bill registration", "Local grocery store account", "High-value transaction from high-risk country"],
    correctAnswer: 3,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 50,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To satisfy marketing regulations", "For standard retail customers", "To improve customer service", "To mitigate risks from high-risk customers"],
    correctAnswer: 3,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 51,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Identifying source of wealth", "Senior management approval", "Additional documentation", "Lower frequency of monitoring"],
    correctAnswer: 3,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 52,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Send gifts to build relationship", "Ignore additional checks", "Rely only on third-party reports", "Obtain senior management approval"],
    correctAnswer: 3,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 53,
    question: "EDD is most likely required in which scenario?",
    options: ["Utility bill registration", "Student bank account", "Local grocery store account", "High-value transaction from high-risk country"],
    correctAnswer: 3,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 54,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To satisfy marketing regulations", "For standard retail customers", "To improve customer service", "To mitigate risks from high-risk customers"],
    correctAnswer: 3,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 55,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Additional documentation", "Lower frequency of monitoring", "Identifying source of wealth", "Senior management approval"],
    correctAnswer: 1,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 56,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Rely only on third-party reports", "Obtain senior management approval", "Ignore additional checks", "Send gifts to build relationship"],
    correctAnswer: 1,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 57,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "Utility bill registration", "High-value transaction from high-risk country", "Local grocery store account"],
    correctAnswer: 2,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 58,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["For standard retail customers", "To mitigate risks from high-risk customers", "To satisfy marketing regulations", "To improve customer service"],
    correctAnswer: 1,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 59,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Senior management approval", "Lower frequency of monitoring", "Additional documentation", "Identifying source of wealth"],
    correctAnswer: 1,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 60,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Send gifts to build relationship", "Rely only on third-party reports", "Obtain senior management approval", "Ignore additional checks"],
    correctAnswer: 2,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 61,
    question: "EDD is most likely required in which scenario?",
    options: ["Utility bill registration", "Local grocery store account", "High-value transaction from high-risk country", "Student bank account"],
    correctAnswer: 2,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 62,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To satisfy marketing regulations", "To mitigate risks from high-risk customers", "For standard retail customers", "To improve customer service"],
    correctAnswer: 1,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 63,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Senior management approval", "Identifying source of wealth", "Additional documentation", "Lower frequency of monitoring"],
    correctAnswer: 3,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 64,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Ignore additional checks", "Send gifts to build relationship", "Rely only on third-party reports", "Obtain senior management approval"],
    correctAnswer: 3,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 65,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "Utility bill registration", "Local grocery store account", "High-value transaction from high-risk country"],
    correctAnswer: 3,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 66,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["For standard retail customers", "To mitigate risks from high-risk customers", "To satisfy marketing regulations", "To improve customer service"],
    correctAnswer: 1,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 67,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Lower frequency of monitoring", "Additional documentation", "Senior management approval", "Identifying source of wealth"],
    correctAnswer: 0,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 68,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Send gifts to build relationship", "Obtain senior management approval", "Ignore additional checks", "Rely only on third-party reports"],
    correctAnswer: 1,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 69,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "High-value transaction from high-risk country", "Local grocery store account", "Utility bill registration"],
    correctAnswer: 1,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 70,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["For standard retail customers", "To improve customer service", "To mitigate risks from high-risk customers", "To satisfy marketing regulations"],
    correctAnswer: 2,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 71,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Identifying source of wealth", "Lower frequency of monitoring", "Senior management approval", "Additional documentation"],
    correctAnswer: 1,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 72,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Ignore additional checks", "Send gifts to build relationship", "Obtain senior management approval", "Rely only on third-party reports"],
    correctAnswer: 2,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 73,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "High-value transaction from high-risk country", "Local grocery store account", "Utility bill registration"],
    correctAnswer: 1,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 74,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["For standard retail customers", "To satisfy marketing regulations", "To improve customer service", "To mitigate risks from high-risk customers"],
    correctAnswer: 3,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 75,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Senior management approval", "Additional documentation", "Lower frequency of monitoring", "Identifying source of wealth"],
    correctAnswer: 2,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 76,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Send gifts to build relationship", "Rely only on third-party reports", "Ignore additional checks", "Obtain senior management approval"],
    correctAnswer: 3,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 77,
    question: "EDD is most likely required in which scenario?",
    options: ["High-value transaction from high-risk country", "Student bank account", "Utility bill registration", "Local grocery store account"],
    correctAnswer: 0,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 78,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["For standard retail customers", "To satisfy marketing regulations", "To improve customer service", "To mitigate risks from high-risk customers"],
    correctAnswer: 3,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 79,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Identifying source of wealth", "Additional documentation", "Lower frequency of monitoring", "Senior management approval"],
    correctAnswer: 2,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 80,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Send gifts to build relationship", "Obtain senior management approval", "Ignore additional checks", "Rely only on third-party reports"],
    correctAnswer: 1,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 81,
    question: "EDD is most likely required in which scenario?",
    options: ["High-value transaction from high-risk country", "Local grocery store account", "Student bank account", "Utility bill registration"],
    correctAnswer: 0,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 82,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["For standard retail customers", "To satisfy marketing regulations", "To improve customer service", "To mitigate risks from high-risk customers"],
    correctAnswer: 3,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 83,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Senior management approval", "Additional documentation", "Identifying source of wealth", "Lower frequency of monitoring"],
    correctAnswer: 3,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 84,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Rely only on third-party reports", "Ignore additional checks", "Send gifts to build relationship", "Obtain senior management approval"],
    correctAnswer: 3,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 85,
    question: "EDD is most likely required in which scenario?",
    options: ["High-value transaction from high-risk country", "Student bank account", "Local grocery store account", "Utility bill registration"],
    correctAnswer: 0,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 86,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To mitigate risks from high-risk customers", "For standard retail customers", "To improve customer service", "To satisfy marketing regulations"],
    correctAnswer: 0,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 87,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Additional documentation", "Senior management approval", "Lower frequency of monitoring", "Identifying source of wealth"],
    correctAnswer: 2,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 88,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Obtain senior management approval", "Ignore additional checks", "Send gifts to build relationship", "Rely only on third-party reports"],
    correctAnswer: 0,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 89,
    question: "EDD is most likely required in which scenario?",
    options: ["High-value transaction from high-risk country", "Student bank account", "Local grocery store account", "Utility bill registration"],
    correctAnswer: 0,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 90,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To mitigate risks from high-risk customers", "To satisfy marketing regulations", "For standard retail customers", "To improve customer service"],
    correctAnswer: 0,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 91,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Identifying source of wealth", "Senior management approval", "Additional documentation", "Lower frequency of monitoring"],
    correctAnswer: 3,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 92,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Ignore additional checks", "Obtain senior management approval", "Send gifts to build relationship", "Rely only on third-party reports"],
    correctAnswer: 1,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 93,
    question: "EDD is most likely required in which scenario?",
    options: ["Utility bill registration", "Student bank account", "Local grocery store account", "High-value transaction from high-risk country"],
    correctAnswer: 3,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 94,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To satisfy marketing regulations", "For standard retail customers", "To improve customer service", "To mitigate risks from high-risk customers"],
    correctAnswer: 3,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 95,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Identifying source of wealth", "Lower frequency of monitoring", "Additional documentation", "Senior management approval"],
    correctAnswer: 1,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 96,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Obtain senior management approval", "Send gifts to build relationship", "Ignore additional checks", "Rely only on third-party reports"],
    correctAnswer: 0,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 97,
    question: "EDD is most likely required in which scenario?",
    options: ["Utility bill registration", "Student bank account", "High-value transaction from high-risk country", "Local grocery store account"],
    correctAnswer: 2,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 98,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["For standard retail customers", "To mitigate risks from high-risk customers", "To satisfy marketing regulations", "To improve customer service"],
    correctAnswer: 1,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 99,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Lower frequency of monitoring", "Senior management approval", "Identifying source of wealth", "Additional documentation"],
    correctAnswer: 0,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 100,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Send gifts to build relationship", "Rely only on third-party reports", "Ignore additional checks", "Obtain senior management approval"],
    correctAnswer: 3,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 101,
    question: "EDD is most likely required in which scenario?",
    options: ["Utility bill registration", "Student bank account", "Local grocery store account", "High-value transaction from high-risk country"],
    correctAnswer: 3,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  },
  {
    id: 102,
    question: "What is the main reason Enhanced Due Diligence (EDD) is applied?",
    options: ["To satisfy marketing regulations", "For standard retail customers", "To improve customer service", "To mitigate risks from high-risk customers"],
    correctAnswer: 3,
    explanation: "EDD is applied to mitigate risks from high-risk customers who pose greater potential for money laundering or terrorist financing."
  },
  {
    id: 103,
    question: "Which of the following is NOT typically part of EDD?",
    options: ["Additional documentation", "Lower frequency of monitoring", "Identifying source of wealth", "Senior management approval"],
    correctAnswer: 1,
    explanation: "EDD requires MORE frequent monitoring, not lower frequency. It includes senior management approval, additional documentation, and identifying source of wealth."
  },
  {
    id: 104,
    question: "When dealing with a PEP, what step is mandatory under EDD?",
    options: ["Rely only on third-party reports", "Obtain senior management approval", "Ignore additional checks", "Send gifts to build relationship"],
    correctAnswer: 1,
    explanation: "Senior management approval is mandatory when establishing or continuing business relationships with Politically Exposed Persons (PEPs)."
  },
  {
    id: 105,
    question: "EDD is most likely required in which scenario?",
    options: ["Student bank account", "Utility bill registration", "High-value transaction from high-risk country", "Local grocery store account"],
    correctAnswer: 2,
    explanation: "High-value transactions from high-risk countries typically trigger EDD requirements due to increased risk of money laundering."
  }
];

export const kycQuestions: Question[] = [
  {
    id: 1,
    question: "What does KYC stand for?",
    options: ["Know Your Company", "Keep Your Cash", "Keep Your Customer", "Know Your Customer"],
    correctAnswer: 3,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 2,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Passport", "Bank statement", "Utility bill", "Insurance policy"],
    correctAnswer: 0,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 3,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Bank teller", "Compliance Officer", "Auditor", "Anyone owning 25% or more of a company"],
    correctAnswer: 3,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 4,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To increase fees", "To generate reports", "To boost sales", "To detect changes in risk profile"],
    correctAnswer: 3,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 5,
    question: "What does KYC stand for?",
    options: ["Know Your Customer", "Keep Your Customer", "Keep Your Cash", "Know Your Company"],
    correctAnswer: 0,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 6,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Bank statement", "Passport", "Utility bill", "Insurance policy"],
    correctAnswer: 1,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 7,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Compliance Officer", "Bank teller", "Auditor", "Anyone owning 25% or more of a company"],
    correctAnswer: 3,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 8,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To boost sales", "To generate reports", "To increase fees", "To detect changes in risk profile"],
    correctAnswer: 3,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 9,
    question: "What does KYC stand for?",
    options: ["Know Your Company", "Keep Your Cash", "Keep Your Customer", "Know Your Customer"],
    correctAnswer: 3,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 10,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Bank statement", "Utility bill", "Insurance policy", "Passport"],
    correctAnswer: 3,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 11,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Bank teller", "Anyone owning 25% or more of a company", "Compliance Officer", "Auditor"],
    correctAnswer: 1,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 12,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To increase fees", "To boost sales", "To detect changes in risk profile", "To generate reports"],
    correctAnswer: 2,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 13,
    question: "What does KYC stand for?",
    options: ["Know Your Company", "Know Your Customer", "Keep Your Customer", "Keep Your Cash"],
    correctAnswer: 1,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 14,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Passport", "Utility bill", "Insurance policy", "Bank statement"],
    correctAnswer: 0,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 15,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Compliance Officer", "Anyone owning 25% or more of a company", "Bank teller", "Auditor"],
    correctAnswer: 1,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 16,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To boost sales", "To increase fees", "To detect changes in risk profile", "To generate reports"],
    correctAnswer: 2,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 17,
    question: "What does KYC stand for?",
    options: ["Know Your Company", "Know Your Customer", "Keep Your Cash", "Keep Your Customer"],
    correctAnswer: 1,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 18,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Bank statement", "Passport", "Utility bill", "Insurance policy"],
    correctAnswer: 1,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 19,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Auditor", "Bank teller", "Anyone owning 25% or more of a company", "Compliance Officer"],
    correctAnswer: 2,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 20,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To detect changes in risk profile", "To boost sales", "To increase fees", "To generate reports"],
    correctAnswer: 0,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 21,
    question: "What does KYC stand for?",
    options: ["Keep Your Customer", "Know Your Customer", "Know Your Company", "Keep Your Cash"],
    correctAnswer: 1,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 22,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Bank statement", "Utility bill", "Passport", "Insurance policy"],
    correctAnswer: 2,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 23,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Auditor", "Bank teller", "Anyone owning 25% or more of a company", "Compliance Officer"],
    correctAnswer: 2,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 24,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To boost sales", "To generate reports", "To increase fees", "To detect changes in risk profile"],
    correctAnswer: 3,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 25,
    question: "What does KYC stand for?",
    options: ["Keep Your Customer", "Know Your Company", "Keep Your Cash", "Know Your Customer"],
    correctAnswer: 3,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 26,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Insurance policy", "Utility bill", "Bank statement", "Passport"],
    correctAnswer: 3,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 27,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Anyone owning 25% or more of a company", "Bank teller", "Auditor", "Compliance Officer"],
    correctAnswer: 0,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 28,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To detect changes in risk profile", "To boost sales", "To increase fees", "To generate reports"],
    correctAnswer: 0,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 29,
    question: "What does KYC stand for?",
    options: ["Know Your Company", "Keep Your Customer", "Keep Your Cash", "Know Your Customer"],
    correctAnswer: 3,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 30,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Utility bill", "Bank statement", "Passport", "Insurance policy"],
    correctAnswer: 2,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 31,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Anyone owning 25% or more of a company", "Auditor", "Compliance Officer", "Bank teller"],
    correctAnswer: 0,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 32,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To increase fees", "To detect changes in risk profile", "To boost sales", "To generate reports"],
    correctAnswer: 1,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 33,
    question: "What does KYC stand for?",
    options: ["Know Your Customer", "Keep Your Cash", "Know Your Company", "Keep Your Customer"],
    correctAnswer: 0,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 34,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Passport", "Utility bill", "Bank statement", "Insurance policy"],
    correctAnswer: 0,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 35,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Compliance Officer", "Auditor", "Bank teller", "Anyone owning 25% or more of a company"],
    correctAnswer: 3,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 36,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To increase fees", "To detect changes in risk profile", "To boost sales", "To generate reports"],
    correctAnswer: 1,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 37,
    question: "What does KYC stand for?",
    options: ["Keep Your Cash", "Know Your Customer", "Know Your Company", "Keep Your Customer"],
    correctAnswer: 1,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 38,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Bank statement", "Utility bill", "Passport", "Insurance policy"],
    correctAnswer: 2,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 39,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Compliance Officer", "Auditor", "Anyone owning 25% or more of a company", "Bank teller"],
    correctAnswer: 2,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 40,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To increase fees", "To boost sales", "To detect changes in risk profile", "To generate reports"],
    correctAnswer: 2,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 41,
    question: "What does KYC stand for?",
    options: ["Keep Your Customer", "Know Your Company", "Keep Your Cash", "Know Your Customer"],
    correctAnswer: 3,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 42,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Bank statement", "Passport", "Utility bill", "Insurance policy"],
    correctAnswer: 1,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 43,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Auditor", "Bank teller", "Compliance Officer", "Anyone owning 25% or more of a company"],
    correctAnswer: 3,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 44,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To generate reports", "To increase fees", "To boost sales", "To detect changes in risk profile"],
    correctAnswer: 3,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 45,
    question: "What does KYC stand for?",
    options: ["Keep Your Customer", "Know Your Company", "Know Your Customer", "Keep Your Cash"],
    correctAnswer: 2,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 46,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Insurance policy", "Passport", "Utility bill", "Bank statement"],
    correctAnswer: 1,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 47,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Anyone owning 25% or more of a company", "Bank teller", "Auditor", "Compliance Officer"],
    correctAnswer: 0,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 48,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To boost sales", "To increase fees", "To detect changes in risk profile", "To generate reports"],
    correctAnswer: 2,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 49,
    question: "What does KYC stand for?",
    options: ["Keep Your Customer", "Know Your Customer", "Know Your Company", "Keep Your Cash"],
    correctAnswer: 1,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 50,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Passport", "Utility bill", "Bank statement", "Insurance policy"],
    correctAnswer: 0,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 51,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Bank teller", "Compliance Officer", "Anyone owning 25% or more of a company", "Auditor"],
    correctAnswer: 2,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 52,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To increase fees", "To generate reports", "To detect changes in risk profile", "To boost sales"],
    correctAnswer: 2,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 53,
    question: "What does KYC stand for?",
    options: ["Keep Your Cash", "Keep Your Customer", "Know Your Customer", "Know Your Company"],
    correctAnswer: 2,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 54,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Passport", "Insurance policy", "Utility bill", "Bank statement"],
    correctAnswer: 0,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 55,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Bank teller", "Compliance Officer", "Auditor", "Anyone owning 25% or more of a company"],
    correctAnswer: 3,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 56,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To increase fees", "To generate reports", "To boost sales", "To detect changes in risk profile"],
    correctAnswer: 3,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 57,
    question: "What does KYC stand for?",
    options: ["Know Your Company", "Keep Your Customer", "Know Your Customer", "Keep Your Cash"],
    correctAnswer: 2,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 58,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Bank statement", "Insurance policy", "Passport", "Utility bill"],
    correctAnswer: 2,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 59,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Auditor", "Compliance Officer", "Bank teller", "Anyone owning 25% or more of a company"],
    correctAnswer: 3,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 60,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To detect changes in risk profile", "To generate reports", "To boost sales", "To increase fees"],
    correctAnswer: 0,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 61,
    question: "What does KYC stand for?",
    options: ["Know Your Customer", "Know Your Company", "Keep Your Cash", "Keep Your Customer"],
    correctAnswer: 0,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 62,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Passport", "Utility bill", "Bank statement", "Insurance policy"],
    correctAnswer: 0,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 63,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Compliance Officer", "Bank teller", "Auditor", "Anyone owning 25% or more of a company"],
    correctAnswer: 3,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 64,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To generate reports", "To detect changes in risk profile", "To boost sales", "To increase fees"],
    correctAnswer: 1,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 65,
    question: "What does KYC stand for?",
    options: ["Know Your Company", "Know Your Customer", "Keep Your Customer", "Keep Your Cash"],
    correctAnswer: 1,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 66,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Bank statement", "Insurance policy", "Passport", "Utility bill"],
    correctAnswer: 2,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 67,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Compliance Officer", "Anyone owning 25% or more of a company", "Bank teller", "Auditor"],
    correctAnswer: 1,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 68,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To generate reports", "To boost sales", "To detect changes in risk profile", "To increase fees"],
    correctAnswer: 2,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 69,
    question: "What does KYC stand for?",
    options: ["Keep Your Customer", "Know Your Customer", "Know Your Company", "Keep Your Cash"],
    correctAnswer: 1,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 70,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Insurance policy", "Bank statement", "Passport", "Utility bill"],
    correctAnswer: 2,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 71,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Compliance Officer", "Anyone owning 25% or more of a company", "Bank teller", "Auditor"],
    correctAnswer: 1,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 72,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To detect changes in risk profile", "To boost sales", "To increase fees", "To generate reports"],
    correctAnswer: 0,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 73,
    question: "What does KYC stand for?",
    options: ["Know Your Customer", "Know Your Company", "Keep Your Customer", "Keep Your Cash"],
    correctAnswer: 0,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 74,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Insurance policy", "Utility bill", "Bank statement", "Passport"],
    correctAnswer: 3,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 75,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Bank teller", "Compliance Officer", "Anyone owning 25% or more of a company", "Auditor"],
    correctAnswer: 2,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 76,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To detect changes in risk profile", "To increase fees", "To generate reports", "To boost sales"],
    correctAnswer: 0,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 77,
    question: "What does KYC stand for?",
    options: ["Know Your Customer", "Keep Your Customer", "Keep Your Cash", "Know Your Company"],
    correctAnswer: 0,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 78,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Passport", "Insurance policy", "Utility bill", "Bank statement"],
    correctAnswer: 0,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 79,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Anyone owning 25% or more of a company", "Compliance Officer", "Auditor", "Bank teller"],
    correctAnswer: 0,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 80,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To boost sales", "To generate reports", "To increase fees", "To detect changes in risk profile"],
    correctAnswer: 3,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 81,
    question: "What does KYC stand for?",
    options: ["Know Your Customer", "Keep Your Customer", "Keep Your Cash", "Know Your Company"],
    correctAnswer: 0,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 82,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Insurance policy", "Passport", "Bank statement", "Utility bill"],
    correctAnswer: 1,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 83,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Auditor", "Compliance Officer", "Bank teller", "Anyone owning 25% or more of a company"],
    correctAnswer: 3,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 84,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To boost sales", "To detect changes in risk profile", "To increase fees", "To generate reports"],
    correctAnswer: 1,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 85,
    question: "What does KYC stand for?",
    options: ["Keep Your Cash", "Know Your Company", "Keep Your Customer", "Know Your Customer"],
    correctAnswer: 3,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 86,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Insurance policy", "Utility bill", "Passport", "Bank statement"],
    correctAnswer: 2,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 87,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Auditor", "Anyone owning 25% or more of a company", "Compliance Officer", "Bank teller"],
    correctAnswer: 1,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 88,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To boost sales", "To detect changes in risk profile", "To generate reports", "To increase fees"],
    correctAnswer: 1,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 89,
    question: "What does KYC stand for?",
    options: ["Keep Your Customer", "Keep Your Cash", "Know Your Customer", "Know Your Company"],
    correctAnswer: 2,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 90,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Insurance policy", "Bank statement", "Passport", "Utility bill"],
    correctAnswer: 2,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 91,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Compliance Officer", "Bank teller", "Auditor", "Anyone owning 25% or more of a company"],
    correctAnswer: 3,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 92,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To boost sales", "To detect changes in risk profile", "To generate reports", "To increase fees"],
    correctAnswer: 1,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 93,
    question: "What does KYC stand for?",
    options: ["Know Your Customer", "Know Your Company", "Keep Your Cash", "Keep Your Customer"],
    correctAnswer: 0,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 94,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Passport", "Insurance policy", "Utility bill", "Bank statement"],
    correctAnswer: 0,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 95,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Anyone owning 25% or more of a company", "Bank teller", "Auditor", "Compliance Officer"],
    correctAnswer: 0,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 96,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To boost sales", "To increase fees", "To generate reports", "To detect changes in risk profile"],
    correctAnswer: 3,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
  },
  {
    id: 97,
    question: "What does KYC stand for?",
    options: ["Know Your Customer", "Know Your Company", "Keep Your Customer", "Keep Your Cash"],
    correctAnswer: 0,
    explanation: "KYC stands for Know Your Customer, a process used by businesses to verify the identity of their clients."
  },
  {
    id: 98,
    question: "Which document is typically used to verify a customer's identity?",
    options: ["Insurance policy", "Utility bill", "Passport", "Bank statement"],
    correctAnswer: 2,
    explanation: "A passport is a primary government-issued document typically used for identity verification in KYC processes."
  },
  {
    id: 99,
    question: "Who qualifies as a UBO in KYC context?",
    options: ["Auditor", "Compliance Officer", "Anyone owning 25% or more of a company", "Bank teller"],
    correctAnswer: 2,
    explanation: "Ultimate Beneficial Owner (UBO) typically refers to natural persons who ultimately own or control 25% or more of a legal entity."
  },
  {
    id: 100,
    question: "Why is ongoing KYC monitoring important?",
    options: ["To boost sales", "To generate reports", "To increase fees", "To detect changes in risk profile"],
    correctAnswer: 3,
    explanation: "Ongoing monitoring helps detect changes in customer risk profiles and ensures compliance with regulatory requirements."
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