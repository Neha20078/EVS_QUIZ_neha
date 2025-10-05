export interface Question {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
  fact: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  answers: boolean[];
  lifelinesUsed: {
    fiftyFifty: boolean;
    hint: boolean;
    askExpert: boolean;
  };
  timeRemaining: number;
}

export type Category = 'Pollution' | 'Conservation' | 'Climate Change' | 'Recycling' | 'Sustainability' | 'Wildlife';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
}
