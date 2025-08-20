export const mockExpenses = [
  {
    id: "1",
    category: "food_mess",
    description: "Hostel mess fee - August",
    amount: "3500",
    date: "2025-08-01",
    isRecurring: true,
    userId: "1",
    groupId: null,
    isGroupExpense: false,
    splitAmount: null,
    roundUpAmount: null
  },
  {
    id: "2",
    category: "study_materials",
    description: "Textbooks for new semester",
    amount: "2500",
    date: "2025-08-15",
    isRecurring: false,
    userId: "1",
    groupId: null,
    isGroupExpense: false,
    splitAmount: null,
    roundUpAmount: null
  },
  {
    id: "3",
    category: "transport",
    description: "Monthly bus pass",
    amount: "800",
    date: "2025-08-01",
    isRecurring: true,
    userId: "1",
    groupId: null,
    isGroupExpense: false,
    splitAmount: null,
    roundUpAmount: null
  },
  {
    id: "4",
    category: "entertainment",
    description: "Movie with friends",
    amount: "300",
    date: "2025-08-18",
    isRecurring: false,
    userId: "1",
    groupId: null,
    isGroupExpense: false,
    splitAmount: null,
    roundUpAmount: null
  },
  {
    id: "5",
    category: "shopping",
    description: "New lab coat",
    amount: "600",
    date: "2025-08-10",
    isRecurring: false,
    userId: "1",
    groupId: null,
    isGroupExpense: false,
    splitAmount: null,
    roundUpAmount: null
  },
  {
    id: "6",
    category: "health",
    description: "Monthly medicines",
    amount: "450",
    date: "2025-08-05",
    isRecurring: true,
    userId: "1",
    groupId: null,
    isGroupExpense: false,
    splitAmount: null,
    roundUpAmount: null
  },
  {
    id: "7",
    category: "outings_social",
    description: "Birthday celebration",
    amount: "1200",
    date: "2025-08-17",
    isRecurring: false,
    userId: "1",
    groupId: null,
    isGroupExpense: false,
    splitAmount: null,
    roundUpAmount: null
  },
  {
    id: "8",
    category: "study_materials",
    description: "Project components",
    amount: "1500",
    date: "2025-08-12",
    isRecurring: false,
    userId: "1",
    groupId: null,
    isGroupExpense: false,
    splitAmount: null,
    roundUpAmount: null
  },
  {
    id: "9",
    category: "food_mess",
    description: "Canteen snacks",
    amount: "200",
    date: "2025-08-19",
    isRecurring: false,
    userId: "1",
    groupId: null,
    isGroupExpense: false,
    splitAmount: null,
    roundUpAmount: null
  },
  {
    id: "10",
    category: "others",
    description: "Laundry service",
    amount: "400",
    date: "2025-08-08",
    isRecurring: true,
    userId: "1",
    groupId: null,
    isGroupExpense: false,
    splitAmount: null,
    roundUpAmount: null
  }
];

export const mockSavingsGoals = [
  {
    id: "1",
    name: "Laptop Fund",
    targetAmount: 60000,
    currentAmount: 45000,
    deadline: "2025-12-31",
    priority: "high"
  },
  {
    id: "2",
    name: "Industrial Visit",
    targetAmount: 15000,
    currentAmount: 8000,
    deadline: "2025-10-15",
    priority: "medium"
  },
  {
    id: "3",
    name: "Certification Course",
    targetAmount: 12000,
    currentAmount: 3000,
    deadline: "2025-09-30",
    priority: "low"
  }
];

export const mockMonthlyBudget = {
  total: 12000,
  categories: {
    food_mess: 4000,
    transport: 1000,
    study_materials: 2000,
    entertainment: 1000,
    shopping: 1500,
    health: 1000,
    outings_social: 1000,
    others: 500
  },
  spent: {
    food_mess: 3700,
    transport: 800,
    study_materials: 4000,
    entertainment: 300,
    shopping: 600,
    health: 450,
    outings_social: 1200,
    others: 400
  }
};
