export interface GroupMember {
  id: string;
  name: string;
  avatar: string;
}

export interface GroupExpense {
  id: string;
  description: string;
  amount: number;
  paidBy: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  totalAmount: number;
  members: GroupMember[];
  expenses: GroupExpense[];
  isSettled: boolean;
  pendingAmount: number;
  memberAvatars: string[];
  lastExpense: string;
}
