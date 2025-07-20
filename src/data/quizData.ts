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
  }
];

export const quizCategories: QuizCategory[] = [
  {
    id: "aml-fundamentals",
    name: "AML Fundamentals",
    description: "Core anti-money laundering concepts and regulations (100 questions)",
    questions: amlQuestions
  },
  {
    id: "kyc-compliance", 
    name: "KYC Compliance",
    description: "Know Your Customer procedures and requirements (30 questions)",
    questions: kycQuestions
  },
  {
    id: "sanctions-screening",
    name: "Sanctions Screening", 
    description: "International sanctions and screening processes (20 questions)",
    questions: sanctionsQuestions
  }
];


