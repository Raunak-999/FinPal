import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  age: integer("age"),
  collegeTier: text("college_tier"),
  cityType: text("city_type"),
  monthlyAllowance: decimal("monthly_allowance", { precision: 10, scale: 2 }),
  hasPartTimeJob: boolean("has_part_time_job").default(false),
  savingsTarget: decimal("savings_target", { precision: 10, scale: 2 }),
  upiId: text("upi_id"),
  onboardingCompleted: boolean("onboarding_completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const expenses = pgTable("expenses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  category: text("category").notNull(),
  description: text("description"),
  groupId: varchar("group_id"),
  isGroupExpense: boolean("is_group_expense").default(false),
  splitAmount: decimal("split_amount", { precision: 10, scale: 2 }),
  roundUpAmount: decimal("round_up_amount", { precision: 10, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const groups = pgTable("groups", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  createdBy: varchar("created_by").references(() => users.id),
  members: json("members").$type<string[]>(),
  totalExpenses: decimal("total_expenses", { precision: 10, scale: 2 }).default("0"),
  isSettled: boolean("is_settled").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const savingsGoals = pgTable("savings_goals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  type: text("type").notNull(), // emergency_fund, round_up, custom
  targetAmount: decimal("target_amount", { precision: 10, scale: 2 }).notNull(),
  currentAmount: decimal("current_amount", { precision: 10, scale: 2 }).default("0"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const financialLiteracy = pgTable("financial_literacy", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  currentStreak: integer("current_streak").default(0),
  totalLessonsCompleted: integer("total_lessons_completed").default(0),
  currentModule: text("current_module").default("banking_basics"),
  moduleProgress: integer("module_progress").default(0),
  badges: json("badges").$type<string[]>(),
  lastActivityDate: timestamp("last_activity_date"),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertExpenseSchema = createInsertSchema(expenses).omit({
  id: true,
  createdAt: true,
});

export const insertGroupSchema = createInsertSchema(groups).omit({
  id: true,
  createdAt: true,
});

export const insertSavingsGoalSchema = createInsertSchema(savingsGoals).omit({
  id: true,
  createdAt: true,
});

export const insertFinancialLiteracySchema = createInsertSchema(financialLiteracy).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertExpense = z.infer<typeof insertExpenseSchema>;
export type Expense = typeof expenses.$inferSelect;
export type InsertGroup = z.infer<typeof insertGroupSchema>;
export type Group = typeof groups.$inferSelect;
export type InsertSavingsGoal = z.infer<typeof insertSavingsGoalSchema>;
export type SavingsGoal = typeof savingsGoals.$inferSelect;
export type InsertFinancialLiteracy = z.infer<typeof insertFinancialLiteracySchema>;
export type FinancialLiteracy = typeof financialLiteracy.$inferSelect;
