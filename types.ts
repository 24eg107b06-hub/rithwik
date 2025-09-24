
export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface GradingFeedback {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation: string;
}

export interface GradingResult {
  score: number;
  totalQuestions: number;
  feedback: GradingFeedback[];
  overallFeedback: string;
}

export enum AppState {
  TOPIC_SELECTION,
  GENERATING_QUIZ,
  TAKING_QUIZ,
  GRADING,
  RESULTS,
}
