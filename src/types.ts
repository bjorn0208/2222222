export type SectionType = 'p' | 'h2' | 'code' | 'note';

export interface Section {
  type: SectionType;
  text: string;
}

export interface PracticeItem {
  task: string;
  solution: string;
  starterCode?: string;
  hints?: string[];
}

export interface QuizQuestion {
  q: string;
  opts: string[];
  correct: number;
  explain: string;
  hint?: string;
}

export interface ModuleData {
  num: number;
  title: string;
  subtitle: string;
  category?: 'HTML' | 'CSS' | 'DOM' | 'JS' | 'REACT';
  sections: Section[];
  practice?: PracticeItem[];
  quiz: QuizQuestion[];
  hasExplainer?: boolean;
  isFinal?: boolean;
}

export interface CourseProgress {
  completed: Record<number, boolean>;
  scores: Record<number, string>;
  soundOn: boolean;
  userName?: string;
}
