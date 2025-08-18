import { Expense, SavingsGoal } from "@shared/schema";

export interface SavingsCalculation {
  roundUpTotal: number;
  monthlyAverage: number;
  projectedAnnualSavings: number;
  goalProgress: number;
  timeToGoal: number; // in months
}

export function calculateRoundUpSavings(expenses: Expense[]): number {
  return expenses.reduce((total, expense) => {
    const amount = parseFloat(expense.amount);
    const roundedUp = Math.ceil(amount);
    return total + (roundedUp - amount);
  }, 0);
}

export function calculateSavingsMetrics(
  expenses: Expense[], 
  savingsGoal?: SavingsGoal
): SavingsCalculation {
  const roundUpTotal = calculateRoundUpSavings(expenses);
  
  // Calculate monthly average based on expense history
  const expensesLastMonth = expenses.filter(expense => {
    const expenseDate = new Date(expense.createdAt!);
    const oneMonthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    return expenseDate >= oneMonthAgo;
  });

  const monthlyRoundUp = calculateRoundUpSavings(expensesLastMonth);
  const projectedAnnualSavings = monthlyRoundUp * 12;

  let goalProgress = 0;
  let timeToGoal = 0;

  if (savingsGoal) {
    const currentAmount = parseFloat(savingsGoal.currentAmount);
    const targetAmount = parseFloat(savingsGoal.targetAmount);
    goalProgress = targetAmount > 0 ? (currentAmount / targetAmount) * 100 : 0;
    
    const remainingAmount = targetAmount - currentAmount;
    timeToGoal = monthlyRoundUp > 0 ? Math.ceil(remainingAmount / monthlyRoundUp) : 0;
  }

  return {
    roundUpTotal,
    monthlyAverage: monthlyRoundUp,
    projectedAnnualSavings,
    goalProgress,
    timeToGoal
  };
}

export function generateSavingsTips(): string[] {
  return [
    "Enable round-up savings on all your transactions",
    "Set up a separate emergency fund with automatic transfers",
    "Use the 50/30/20 rule: 50% needs, 30% wants, 20% savings",
    "Track your daily expenses to identify saving opportunities",
    "Take advantage of student discounts whenever possible",
    "Cook meals instead of ordering food to save significantly",
    "Use public transport or cycling instead of private vehicles",
    "Buy second-hand textbooks and sell them after the semester",
    "Share subscriptions with friends to reduce individual costs",
    "Set weekly spending limits for non-essential categories"
  ];
}

export function calculateEmergencyFundTarget(monthlyExpenses: number): number {
  // Recommend 3-6 months of expenses for students
  return monthlyExpenses * 3;
}

export function calculateCompoundInterest(
  principal: number, 
  rate: number, 
  time: number, 
  frequency: number = 12
): number {
  return principal * Math.pow((1 + rate / frequency), frequency * time);
}
