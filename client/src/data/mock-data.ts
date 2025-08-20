import { FinancialLiteracyProgress, Module, Lesson, AchievementBadge } from "@/types/financial-literacy";

export const expenseCategories = [
  { id: "food_mess", name: "Food & Mess", emoji: "🍽️", color: "#FB923C" },
  { id: "outings_social", name: "Outings & Social", emoji: "🎉", color: "#3B82F6" },
  { id: "transport", name: "Transport", emoji: "🚌", color: "#10B981" },
  { id: "study_materials", name: "Study Materials", emoji: "📚", color: "#8B5CF6" },
  { id: "shopping", name: "Shopping", emoji: "👕", color: "#EC4899" },
  { id: "entertainment", name: "Entertainment", emoji: "🎬", color: "#F59E0B" },
  { id: "health", name: "Health & Medical", emoji: "💊", color: "#EF4444" },
  { id: "others", name: "Others", emoji: "📦", color: "#6B7280" }
];

export const mockFinancialLiteracyProgress: FinancialLiteracyProgress = {
  id: "1",
  totalLessonsCompleted: 12,
  currentStreak: 5,
  currentModule: "banking_basics",
  moduleProgress: 75,
  badges: ["budget_master", "savings_star", "quiz_champion"]
};

export const achievementBadges: AchievementBadge[] = [
  { id: "budget_master", name: "Budget Master", description: "Create your first budget", icon: "⭐" },
  { id: "savings_star", name: "Savings Star", description: "Save your first ₹1000", icon: "🐷" },
  { id: "quiz_champion", name: "Quiz Champion", description: "Perfect score on 3 quizzes", icon: "🎓" },
  { id: "streak_keeper", name: "Streak Keeper", description: "Maintain a 7-day streak", icon: "🔥" },
  { id: "group_organizer", name: "Group Organizer", description: "Create a group expense", icon: "👥" },
  { id: "smart_spender", name: "Smart Spender", description: "Stay under budget for a month", icon: "🧠" }
];

export const financialLiteracyModules: Module[] = [
  {
    id: "banking_basics",
    name: "Banking Basics",
    description: "Understanding bank accounts, transactions, and digital payments",
    duration: "2 hours",
    difficulty: "Beginner",
    completed: false,
    progress: 75,
    lessons: [
      "How to open a bank account",
      "Understanding UPI and digital payments",
      "Reading bank statements",
      "ATM safety and usage",
      "Online banking security"
    ]
  },
  {
    id: "budgeting_essentials",
    name: "Budgeting Essentials",
    description: "Learn to create and manage budgets effectively",
    duration: "3 hours",
    difficulty: "Beginner",
    completed: false,
    progress: 0,
    lessons: [
      "Creating your first budget",
      "50/30/20 rule explained",
      "Tracking expenses",
      "Budget adjustments",
      "Emergency fund planning"
    ]
  },
  {
    id: "credit_basics",
    name: "Credit & Loans",
    description: "Understanding credit scores, loans, and responsible borrowing",
    duration: "2.5 hours",
    difficulty: "Intermediate",
    completed: false,
    progress: 0,
    lessons: [
      "What is a credit score?",
      "Building credit as a student",
      "Types of loans",
      "Interest rates explained",
      "Avoiding debt traps"
    ]
  },
  {
    id: "investment_intro",
    name: "Investment Basics",
    description: "Introduction to investing and growing your money",
    duration: "4 hours",
    difficulty: "Intermediate",
    completed: false,
    progress: 0,
    lessons: [
      "Why should you invest?",
      "Types of investments",
      "Risk and return",
      "SIP and mutual funds",
      "Tax-saving investments"
    ]
  }
];



export const savingsTips = [
  "Use the round-up feature to save spare change automatically",
  "Set a weekly entertainment budget and stick to it",
  "Cook meals at your hostel instead of ordering food",
  "Take advantage of student discounts everywhere",
  "Use public transport or cycle to save on commute costs",
  "Buy second-hand textbooks and sell them after use",
  "Share streaming subscriptions with friends",
  "Participate in free campus events for entertainment",
  "Set up automatic transfers to your savings account",
  "Track your expenses daily to stay aware of spending patterns"
];

export const gentleDeclineMessages = [
  "I'm trying to stick to my budget this month, but let's plan something soon!",
  "I'm saving up for something special right now, maybe we could do something free instead?",
  "I've hit my entertainment budget for this week, but I'm free for a walk or study session!",
  "I'm on a spending diet this month, but I'd love to hang out at home instead!",
  "I'm trying to be more mindful with money, could we do something that doesn't cost much?"
];

export const budgetFriendlyActivities = [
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
