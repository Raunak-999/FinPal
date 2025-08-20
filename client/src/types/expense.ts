export interface Expense {
  id: string;
  category: string;
  description: string | null;
  amount: string;
  date: string;
  isRecurring: boolean;
  userId?: string | null;
  groupId?: string | null;
  isGroupExpense?: boolean;
  splitAmount?: string | null;
  roundUpAmount?: string | null;
}
