export interface ReviewFeedbackItem {
  issue: string;
  fix: string;
  line?: string;
}

export interface ReviewFeedback {
  syntax_errors: ReviewFeedbackItem[];
  logical_bugs: ReviewFeedbackItem[];
  performance: ReviewFeedbackItem[];
  security: ReviewFeedbackItem[];
  best_practices: ReviewFeedbackItem[];
}

export interface ReviewHistoryItem {
  id: string;
  code: string;
  language: string;
  review: ReviewFeedback;
  summary: string;
  timestamp: number;
}
