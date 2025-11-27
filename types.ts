export interface Option {
  text: string;
  score: number; // Simple scoring: accumulates points
  // For MBTI or category based, score could map to specific dimensions, 
  // but we will use a simple mapping strategy for this lightweight version.
  dimension?: string; 
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface ResultType {
  minScore: number;
  maxScore: number;
  title: string;
  description: string;
  imageKeyword: string; // Used to fetch a relevant placeholder image
  tagColor: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon name
  colorFrom: string; // Gradient start
  colorTo: string; // Gradient end
  questions: Question[];
  results: ResultType[];
  totalQuestions: number;
}

export enum AppView {
  HOME = 'HOME',
  QUIZ = 'QUIZ',
  RESULT = 'RESULT',
}

export interface AppState {
  view: AppView;
  currentQuizId: string | null;
  answers: Record<number, number>; // questionId -> score/value
  score: number;
}