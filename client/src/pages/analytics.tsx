import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, TrendingDown, IndianRupee, PieChart } from "lucide-react";
import ExpenseChart from "@/components/dashboard/expense-chart";
import { mockMonthlyBudget, mockExpenses } from "@/data/mock-expenses";
import { expenseCategories } from "@/data/mock-data";

export default function Analytics() {
  const [timeframe, setTimeframe] = useState("month");

  // Calculate total spending
  const totalSpent = Object.values(mockMonthlyBudget.spent).reduce((a, b) => Number(a) + Number(b), 0);
  const totalBudget = Object.values(mockMonthlyBudget.categories).reduce((a, b) => Number(a) + Number(b), 0);
  const savingsRate = ((totalBudget - totalSpent) / totalBudget) * 100;

  // Get top spending categories
  const sortedCategories = Object.entries(mockMonthlyBudget.spent)
    .map(([id, amount]) => ({
      id,
      amount: Number(amount),
      name: expenseCategories.find(cat => cat.id === id)?.name || id,
      color: expenseCategories.find(cat => cat.id === id)?.color || "#6B7280"
    }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto px-4 py-8"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Spending Analytics</h1>
        <Select value={timeframe} onValueChange={setTimeframe}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              Total Spent
            </CardTitle>
            <IndianRupee className="w-4 h-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalSpent.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">
              out of ₹{totalBudget.toLocaleString()} budget
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              Savings Rate
            </CardTitle>
            {savingsRate >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-500" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.abs(savingsRate).toFixed(1)}%
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {savingsRate >= 0 ? "Saved" : "Overspent"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              Top Category
            </CardTitle>
            <PieChart className="w-4 h-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {sortedCategories[0]?.name || "N/A"}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              ₹{sortedCategories[0]?.amount.toLocaleString() || 0}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Expense Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ExpenseChart data={mockMonthlyBudget.spent} className="h-80" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Spending Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sortedCategories.slice(0, 5).map(category => (
                <div key={category.id} className="flex items-center">
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{category.name}</span>
                      <span className="text-sm text-gray-500">
                        ₹{category.amount.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${(category.amount / sortedCategories[0].amount) * 100}%`,
                          backgroundColor: category.color
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
