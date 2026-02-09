export interface Expenses {
  amount: number;
  note?: string;
  category: string;
  currency?: string;
  color?: string;
  date: Date;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

export interface User {
  name: string;
  monthlyBudget: string;
  currency: Currency;
  categoryBudgets?: {
    [category: string]: {
      limit: number;
    };
  };
}
