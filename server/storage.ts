import { 
  type User, 
  type InsertUser, 
  type Expense, 
  type InsertExpense,
  type Group,
  type InsertGroup,
  type SavingsGoal,
  type InsertSavingsGoal,
  type FinancialLiteracy,
  type InsertFinancialLiteracy
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;

  // Expense methods
  getExpensesByUserId(userId: string): Promise<Expense[]>;
  createExpense(expense: InsertExpense): Promise<Expense>;
  getExpensesByCategory(userId: string, category: string): Promise<Expense[]>;
  getExpensesByDateRange(userId: string, startDate: Date, endDate: Date): Promise<Expense[]>;

  // Group methods
  getGroupsByUserId(userId: string): Promise<Group[]>;
  createGroup(group: InsertGroup): Promise<Group>;
  getGroup(id: string): Promise<Group | undefined>;
  updateGroup(id: string, updates: Partial<Group>): Promise<Group | undefined>;

  // Savings goals methods
  getSavingsGoalsByUserId(userId: string): Promise<SavingsGoal[]>;
  createSavingsGoal(goal: InsertSavingsGoal): Promise<SavingsGoal>;
  updateSavingsGoal(id: string, updates: Partial<SavingsGoal>): Promise<SavingsGoal | undefined>;

  // Financial literacy methods
  getFinancialLiteracyByUserId(userId: string): Promise<FinancialLiteracy | undefined>;
  createFinancialLiteracy(literacy: InsertFinancialLiteracy): Promise<FinancialLiteracy>;
  updateFinancialLiteracy(userId: string, updates: Partial<FinancialLiteracy>): Promise<FinancialLiteracy | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private expenses: Map<string, Expense> = new Map();
  private groups: Map<string, Group> = new Map();
  private savingsGoals: Map<string, SavingsGoal> = new Map();
  private financialLiteracy: Map<string, FinancialLiteracy> = new Map();

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Create a sample user
    const userId = randomUUID();
    const user: User = {
      id: userId,
      name: "Arjun Kumar",
      username: "arjun.kumar",
      password: "password123",
      age: 20,
      collegeTier: "tier_1",
      cityType: "urban",
      monthlyAllowance: "8500.00",
      hasPartTimeJob: false,
      savingsTarget: "5000.00",
      upiId: "arjun.kumar@paytm",
      onboardingCompleted: true,
      createdAt: new Date(),
    };
    this.users.set(userId, user);

    // Create sample expenses
    const expenseCategories = [
      { category: "food_mess", emoji: "🍽️", amount: "180.00" },
      { category: "outings_social", emoji: "🎉", amount: "350.00" },
      { category: "transport", emoji: "🚌", amount: "60.00" },
      { category: "study_materials", emoji: "📚", amount: "45.00" },
    ];

    expenseCategories.forEach((cat, index) => {
      const expenseId = randomUUID();
      const expense: Expense = {
        id: expenseId,
        userId: userId,
        amount: cat.amount,
        category: cat.category,
        description: `Sample ${cat.category} expense`,
        groupId: null,
        isGroupExpense: false,
        splitAmount: null,
        roundUpAmount: "2.00",
        createdAt: new Date(Date.now() - index * 24 * 60 * 60 * 1000),
      };
      this.expenses.set(expenseId, expense);
    });

    // Create sample savings goal
    const savingsGoalId = randomUUID();
    const savingsGoal: SavingsGoal = {
      id: savingsGoalId,
      userId: userId,
      type: "emergency_fund",
      targetAmount: "5000.00",
      currentAmount: "2100.00",
      isActive: true,
      createdAt: new Date(),
    };
    this.savingsGoals.set(savingsGoalId, savingsGoal);

    // Create financial literacy progress
    const literacyId = randomUUID();
    const literacy: FinancialLiteracy = {
      id: literacyId,
      userId: userId,
      currentStreak: 5,
      totalLessonsCompleted: 12,
      currentModule: "banking_basics",
      moduleProgress: 80,
      badges: ["budget_master", "saver", "learner"],
      lastActivityDate: new Date(),
    };
    this.financialLiteracy.set(userId, literacy);
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date(),
      onboardingCompleted: false 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Expense methods
  async getExpensesByUserId(userId: string): Promise<Expense[]> {
    return Array.from(this.expenses.values())
      .filter(expense => expense.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createExpense(insertExpense: InsertExpense): Promise<Expense> {
    const id = randomUUID();
    const expense: Expense = { 
      ...insertExpense, 
      id, 
      createdAt: new Date() 
    };
    this.expenses.set(id, expense);
    return expense;
  }

  async getExpensesByCategory(userId: string, category: string): Promise<Expense[]> {
    return Array.from(this.expenses.values())
      .filter(expense => expense.userId === userId && expense.category === category);
  }

  async getExpensesByDateRange(userId: string, startDate: Date, endDate: Date): Promise<Expense[]> {
    return Array.from(this.expenses.values())
      .filter(expense => 
        expense.userId === userId && 
        expense.createdAt && 
        new Date(expense.createdAt) >= startDate && 
        new Date(expense.createdAt) <= endDate
      );
  }

  // Group methods
  async getGroupsByUserId(userId: string): Promise<Group[]> {
    return Array.from(this.groups.values())
      .filter(group => 
        group.createdBy === userId || 
        (group.members && group.members.includes(userId))
      );
  }

  async createGroup(insertGroup: InsertGroup): Promise<Group> {
    const id = randomUUID();
    const group: Group = { 
      ...insertGroup, 
      id, 
      createdAt: new Date(),
      totalExpenses: "0.00",
      isSettled: false
    };
    this.groups.set(id, group);
    return group;
  }

  async getGroup(id: string): Promise<Group | undefined> {
    return this.groups.get(id);
  }

  async updateGroup(id: string, updates: Partial<Group>): Promise<Group | undefined> {
    const group = this.groups.get(id);
    if (!group) return undefined;
    
    const updatedGroup = { ...group, ...updates };
    this.groups.set(id, updatedGroup);
    return updatedGroup;
  }

  // Savings goals methods
  async getSavingsGoalsByUserId(userId: string): Promise<SavingsGoal[]> {
    return Array.from(this.savingsGoals.values())
      .filter(goal => goal.userId === userId);
  }

  async createSavingsGoal(insertGoal: InsertSavingsGoal): Promise<SavingsGoal> {
    const id = randomUUID();
    const goal: SavingsGoal = { 
      ...insertGoal, 
      id, 
      createdAt: new Date(),
      currentAmount: "0.00",
      isActive: true
    };
    this.savingsGoals.set(id, goal);
    return goal;
  }

  async updateSavingsGoal(id: string, updates: Partial<SavingsGoal>): Promise<SavingsGoal | undefined> {
    const goal = this.savingsGoals.get(id);
    if (!goal) return undefined;
    
    const updatedGoal = { ...goal, ...updates };
    this.savingsGoals.set(id, updatedGoal);
    return updatedGoal;
  }

  // Financial literacy methods
  async getFinancialLiteracyByUserId(userId: string): Promise<FinancialLiteracy | undefined> {
    return this.financialLiteracy.get(userId);
  }

  async createFinancialLiteracy(insertLiteracy: InsertFinancialLiteracy): Promise<FinancialLiteracy> {
    const id = randomUUID();
    const literacy: FinancialLiteracy = { 
      ...insertLiteracy, 
      id,
      currentStreak: 0,
      totalLessonsCompleted: 0,
      currentModule: "banking_basics",
      moduleProgress: 0,
      badges: [],
      lastActivityDate: new Date()
    };
    this.financialLiteracy.set(insertLiteracy.userId!, literacy);
    return literacy;
  }

  async updateFinancialLiteracy(userId: string, updates: Partial<FinancialLiteracy>): Promise<FinancialLiteracy | undefined> {
    const literacy = this.financialLiteracy.get(userId);
    if (!literacy) return undefined;
    
    const updatedLiteracy = { ...literacy, ...updates };
    this.financialLiteracy.set(userId, updatedLiteracy);
    return updatedLiteracy;
  }
}

export const storage = new MemStorage();
