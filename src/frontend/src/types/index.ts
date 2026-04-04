export interface DashboardStats {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  recurringCostShare: number;
  savingsShare: number;
  topCategories: string[];
}

export type TransactionType = 'income' | 'expense';
export type TransactionFrequency = 'one-time' | 'recurring' | 'range';

export interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  type: TransactionType;
  frequency: TransactionFrequency;
  month: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  yearlyTarget: number;
  contributed: number;
}
