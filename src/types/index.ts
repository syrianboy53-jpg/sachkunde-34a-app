export interface Question {
  id: number;
  questionDe: string;
  questionAr: string;
  options: { de: string; ar: string }[];
  correctAnswers: number[];
  explanationAr: string;
}

export interface Category {
  id: string;
  titleDe: string;
  titleAr: string;
  icon: string;
  descriptionAr: string;
  color: string;
  questions: Question[];
  learningContentAr: string[];
}

export interface QuizResult {
  categoryId: string;
  score: number;
  total: number;
  date: string;
}

export interface UserProgress {
  completedCategories: string[];
  quizResults: QuizResult[];
  bookmarkedQuestions: string[];
  lastStudiedCategory: string | null;
}
