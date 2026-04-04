export type ScamCategory =
  | "phone"
  | "email"
  | "text"
  | "online"
  | "doorToDoor"
  | "romance"
  | "investment"
  | "government"
  | "tech_support"
  | "identity_theft";

export interface ScamEntry {
  id: string;
  title: string;
  category: ScamCategory;
  riskLevel: "high" | "medium" | "low";
  description: string;
  howItWorks: string;
  redFlags: string[];
  protectionTips: string[];
  whatToDo: string;
  exampleMessages?: string[];
  targetDemographic?: string;
  reportedInDFW: boolean;
  lastUpdated: string;
  source?: string;
}

export interface ScamReport {
  id: string;
  scamType: ScamCategory;
  description: string;
  contactMethod: "phone" | "email" | "text" | "inPerson" | "socialMedia" | "other";
  phoneNumber?: string;
  emailAddress?: string;
  websiteUrl?: string;
  dateOccurred: string;
  zipCode?: string;
  moneyLost: boolean;
  amountLost?: number;
  reportedToPolice: boolean;
  submittedAt: string;
}

export interface QuizQuestion {
  id: number;
  scenario: string;
  scenarioType: "text" | "email" | "phone" | "social" | "statement";
  options: string[];
  correctAnswer: number;
  explanation: string;
  relatedScamId?: string;
}
