import { Question } from '../data/questions';

export type UserAnswer = {
  questionId: number;
  selectedIndex: number;
  isCorrect: boolean;
};

export type QuizState = {
  status: 'idle' | 'active' | 'finished';
  currentQuestionIndex: number;
  answers: UserAnswer[];
};
