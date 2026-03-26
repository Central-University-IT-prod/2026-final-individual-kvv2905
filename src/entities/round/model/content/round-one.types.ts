export interface RoundOneQuestion {
  id: string;
  cost: 100 | 200 | 300 | 400 | 500;
  text: string;
  answer: string;
}

export interface RoundOneTopic {
  id: string;
  title: string;
  questions: RoundOneQuestion[];
}

export const ROUND_ONE_COSTS: RoundOneQuestion["cost"][] = [100, 200, 300, 400, 500];
