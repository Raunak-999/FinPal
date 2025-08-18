import { Expense } from "@shared/schema";

export interface PeerPressureAlert {
  triggered: boolean;
  message: string | null;
  weeklyIncrease: number;
  suggestions: string[];
}

export function detectPeerPressure(expenses: Expense[]): PeerPressureAlert {
  const socialExpenses = expenses.filter(expense => 
    expense.category === "outings_social" || expense.category === "entertainment"
  );

  if (socialExpenses.length === 0) {
    return {
      triggered: false,
      message: null,
      weeklyIncrease: 0,
      suggestions: []
    };
  }

  // Get expenses from the last week
  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const thisWeekExpenses = socialExpenses.filter(expense => 
    new Date(expense.createdAt!) >= oneWeekAgo
  );

  // Get expenses from the previous week for comparison
  const twoWeeksAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
  const lastWeekExpenses = socialExpenses.filter(expense => {
    const expenseDate = new Date(expense.createdAt!);
    return expenseDate >= twoWeeksAgo && expenseDate < oneWeekAgo;
  });

  const thisWeekTotal = thisWeekExpenses.reduce((sum, expense) => 
    sum + parseFloat(expense.amount), 0
  );

  const lastWeekTotal = lastWeekExpenses.reduce((sum, expense) => 
    sum + parseFloat(expense.amount), 0
  );

  // Calculate percentage increase
  const percentageIncrease = lastWeekTotal > 0 
    ? ((thisWeekTotal - lastWeekTotal) / lastWeekTotal) * 100 
    : thisWeekTotal > 0 ? 100 : 0;

  const triggered = percentageIncrease > 20; // Alert if 20% or more increase

  const suggestions = [
    "Try suggesting budget-friendly alternatives like home movie nights",
    "Set a weekly social spending limit and stick to it",
    "Look for student discounts and group deals",
    "Plan activities that don't require spending money",
    "Use the 'split bill' feature to track group expenses better"
  ];

  return {
    triggered,
    message: triggered 
      ? `You've spent ${Math.round(percentageIncrease)}% more on social activities this week. Consider setting a limit!`
      : null,
    weeklyIncrease: Math.round(percentageIncrease),
    suggestions: triggered ? suggestions : []
  };
}

export function generateGentleDeclineMessages(): string[] {
  return [
    "I'm trying to stick to my budget this month, but let's plan something soon!",
    "I'm saving up for something special right now, maybe we could do something free instead?",
    "I've hit my entertainment budget for this week, but I'm free for a walk or study session!",
    "I'm on a spending diet this month, but I'd love to hang out at home instead!",
    "I'm trying to be more mindful with money, could we do something that doesn't cost much?"
  ];
}

export function suggestBudgetFriendlyAlternatives(): string[] {
  return [
    "Free campus events and cultural programs",
    "Potluck dinner at someone's place",
    "Study group sessions with snacks",
    "Walking or cycling around the city",
    "Free museum days or art galleries",
    "Picnic in a nearby park",
    "Board game or movie night at hostel",
    "Volunteering together for a cause",
    "Campus sports and fitness activities",
    "Free online courses or workshops together"
  ];
}
