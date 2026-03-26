export interface RoundTwoQuestion {
  id: string;
  cost: 200 | 400 | 600 | 800 | 1000;
  text: string;
  answer: string;
}

export interface RoundTwoTopic {
  id: string;
  title: string;
  questions: RoundTwoQuestion[];
}

export const ROUND_TWO_COSTS: RoundTwoQuestion["cost"][] = [200, 400, 600, 800, 1000];
