export interface LearningTopic {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  iconName: string;
  colorClass: string;
  longContent: {
    overview: string;
    keyPoints: string[];
    commonMyth: string;
    mythFact: string;
    proTip: string;
  };
}

export interface DailyTip {
  id: string;
  title: string;
  category: string;
  summary: string;
}

export interface AssessmentOption {
  text: string;
  score: number;
  feedback: string;
}

export interface AssessmentQuestion {
  id: string;
  category: string;
  text: string;
  options: AssessmentOption[];
}

export interface Flashcard {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface CategoryInsight {
  categoryName: string;
  score: number;
  maxScore: number;
  status: "excellent" | "moderate" | "needs_work";
  insight: string;
}

export interface AssessmentResult {
  totalScore: number;
  categories: {
    [key: string]: CategoryInsight;
  };
  recommendations: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

export interface NewsDecodeResult {
  whatItMeans: string;
  whyItMatters: string;
  everydayImpact: string;
  actionableStep: string;
}
