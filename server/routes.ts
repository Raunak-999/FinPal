import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertExpenseSchema, insertGroupSchema, insertSavingsGoalSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get current user (simplified - in real app would use session/auth)
  app.get("/api/user/current", async (req, res) => {
    try {
      // For demo, return the first user
      const users = await Promise.all([storage.getUserByUsername("arjun.kumar")]);
      const user = users[0];
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to get user" });
    }
  });

  // Update user
  app.patch("/api/user/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updatedUser = await storage.updateUser(id, req.body);
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(updatedUser);
    } catch (error) {
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  // Get expenses
  app.get("/api/expenses/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const expenses = await storage.getExpensesByUserId(userId);
      res.json(expenses);
    } catch (error) {
      res.status(500).json({ message: "Failed to get expenses" });
    }
  });

  // Create expense
  app.post("/api/expenses", async (req, res) => {
    try {
      const validatedData = insertExpenseSchema.parse(req.body);
      
      // Calculate round-up amount if not provided
      if (!validatedData.roundUpAmount) {
        const amount = parseFloat(validatedData.amount);
        const roundedUp = Math.ceil(amount);
        validatedData.roundUpAmount = (roundedUp - amount).toFixed(2);
      }

      const expense = await storage.createExpense(validatedData);
      
      // Update savings goal with round-up amount if applicable
      if (validatedData.roundUpAmount && parseFloat(validatedData.roundUpAmount) > 0) {
        const savingsGoals = await storage.getSavingsGoalsByUserId(validatedData.userId!);
        const roundUpGoal = savingsGoals.find(goal => goal.type === "round_up");
        if (roundUpGoal) {
          const newAmount = (parseFloat(roundUpGoal.currentAmount) + parseFloat(validatedData.roundUpAmount)).toFixed(2);
          await storage.updateSavingsGoal(roundUpGoal.id, { currentAmount: newAmount });
        }
      }

      res.json(expense);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid expense data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create expense" });
      }
    }
  });

  // Get expense analytics
  app.get("/api/analytics/expenses/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const expenses = await storage.getExpensesByUserId(userId);
      
      // Calculate category totals
      const categoryTotals = expenses.reduce((acc, expense) => {
        const category = expense.category;
        const amount = parseFloat(expense.amount);
        acc[category] = (acc[category] || 0) + amount;
        return acc;
      }, {} as Record<string, number>);

      // Calculate peer pressure metrics
      const socialExpenses = expenses.filter(e => e.category === "outings_social");
      const lastWeekExpenses = socialExpenses.filter(e => {
        const expenseDate = new Date(e.createdAt!);
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        return expenseDate >= weekAgo;
      });

      const thisWeekTotal = lastWeekExpenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
      const avgWeeklySpending = socialExpenses.length > 0 ? 
        socialExpenses.reduce((sum, e) => sum + parseFloat(e.amount), 0) / Math.max(1, Math.ceil(socialExpenses.length / 7)) : 0;
      
      const peerPressureAlert = thisWeekTotal > avgWeeklySpending * 1.2 ? {
        triggered: true,
        message: `You've spent ${Math.round(((thisWeekTotal - avgWeeklySpending) / avgWeeklySpending) * 100)}% more on outings this week.`,
        weeklyIncrease: Math.round(((thisWeekTotal - avgWeeklySpending) / avgWeeklySpending) * 100)
      } : {
        triggered: false,
        message: null,
        weeklyIncrease: 0
      };

      res.json({
        categoryTotals,
        totalSpent: expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0),
        peerPressureAlert,
        recentExpenses: expenses.slice(0, 5)
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to get analytics" });
    }
  });

  // Get groups
  app.get("/api/groups/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const groups = await storage.getGroupsByUserId(userId);
      res.json(groups);
    } catch (error) {
      res.status(500).json({ message: "Failed to get groups" });
    }
  });

  // Create group
  app.post("/api/groups", async (req, res) => {
    try {
      const validatedData = insertGroupSchema.parse(req.body);
      const group = await storage.createGroup(validatedData);
      res.json(group);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid group data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create group" });
      }
    }
  });

  // Get savings goals
  app.get("/api/savings/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const goals = await storage.getSavingsGoalsByUserId(userId);
      res.json(goals);
    } catch (error) {
      res.status(500).json({ message: "Failed to get savings goals" });
    }
  });

  // Create savings goal
  app.post("/api/savings", async (req, res) => {
    try {
      const validatedData = insertSavingsGoalSchema.parse(req.body);
      const goal = await storage.createSavingsGoal(validatedData);
      res.json(goal);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid savings goal data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create savings goal" });
      }
    }
  });

  // Get financial literacy progress
  app.get("/api/financial-literacy/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const progress = await storage.getFinancialLiteracyByUserId(userId);
      if (!progress) {
        return res.status(404).json({ message: "Financial literacy progress not found" });
      }
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to get financial literacy progress" });
    }
  });

  // Update financial literacy progress
  app.patch("/api/financial-literacy/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const updatedProgress = await storage.updateFinancialLiteracy(userId, req.body);
      if (!updatedProgress) {
        return res.status(404).json({ message: "Financial literacy progress not found" });
      }
      res.json(updatedProgress);
    } catch (error) {
      res.status(500).json({ message: "Failed to update financial literacy progress" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
