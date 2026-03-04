export type CoffeeId =
  | 'espresso'
  | 'americano'
  | 'cappuccino'
  | 'latte'
  | 'coldBrew'
  | 'mocha'
  | 'matcha'
  | 'chai';

export type ScreenType = 'welcome' | 'quiz' | 'result';

export interface Option {
  id: string;
  icon: string;
  label: string;
  description: string;
  points: Partial<Record<CoffeeId, number>>;
}

export interface Question {
  id: string;
  title: string;
  subtitle: string;
  bgColor: string;
  cardColors: string[];
  options: Option[];
}

export interface Coffee {
  id: CoffeeId;
  name: string;
  color: string;
  bg: string;
  tagline: string;
  description: string;
  funFact: string;
  tip: string;
}

export interface QuizState {
  screen: ScreenType;
  currentQuestion: number;
  answers: Record<number, string>;
  result: CoffeeId | null;
}
