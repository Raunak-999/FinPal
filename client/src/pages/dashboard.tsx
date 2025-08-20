import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, TrendingUp, Users, PiggyBank, Clock, ArrowRight } from "lucide-react";
import ExpenseChart from "@/components/dashboard/expense-chart";
import PeerPressureAlert from "@/components/dashboard/peer-pressure-alert";
import SavingsProgress from "@/components/dashboard/savings-progress";
import ExpenseModal from "@/components/common/expense-modal";
import { expenseCategories } from "@/data/mock-data";
import { mockExpenses, mockMonthlyBudget, mockSavingsGoals } from "@/data/mock-expenses";

export default function Dashboard() {
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);

  // Use mock data
  const user = {
    id: "1",
    name: "Arjun",
    avatar: "/avatars/arjun.jpg",
    username: "arjun.kumar",
    monthlyAllowance: 12000 // Changed to number
  };
  
  // Calculate analytics from mock data
  const analytics = {
    totalSpent: Object.values(mockMonthlyBudget.spent).reduce((a, b) => Number(a) + Number(b), 0),
    categoryTotals: mockMonthlyBudget.spent,
    peerPressureAlert: {
      triggered: false,
      message: null,
      weeklyIncrease: 0
    },
    recentExpenses: mockExpenses.slice(0, 4)
  };

  const savingsGoals = mockSavingsGoals;

  const literacyProgress = {
    completedModules: 3,
    totalModules: 8,
    currentStreak: 5,
    moduleProgress: (3 / 8) * 100,
    badges: ["budget_master", "saver", "learner"]
  };

  const emergencyGoal = savingsGoals?.find((goal: any) => goal.name.toLowerCase().includes("emergency"));
  const emergencyFundGoal = emergencyGoal
    ? {
        id: emergencyGoal.id,
        type: "emergency_fund",
        targetAmount: emergencyGoal.targetAmount.toString(),
        currentAmount: emergencyGoal.currentAmount.toString(),
      }
    : null;
  const monthlyAllowance = user.monthlyAllowance;
  const totalSpent = analytics.totalSpent as number;
  const remainingAllowance = monthlyAllowance - totalSpent;
  const spentPercentage = monthlyAllowance > 0 ? (totalSpent / monthlyAllowance) * 100 : 0;

  const formatCurrency = (amount: number) => `₹${Math.round(amount).toLocaleString()}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 lg:pb-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="finpal-gradient-hero rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">
              Good morning, {user?.name || "Student"}! 🌅
            </h2>
            <p className="text-white/80 mb-4">Ready to make smart financial decisions today?</p>

            <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/80">This Month's Allowance</p>
                  <p className="text-3xl font-bold">{formatCurrency(monthlyAllowance)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-white/80">Remaining</p>
                  <p className="text-xl font-semibold">{formatCurrency(remainingAllowance)}</p>
                </div>
              </div>

              {/* Progress Ring */}
              <div className="mt-4 flex items-center justify-center">
                <div className="relative w-20 h-20">
                  <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="white"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * Math.min(spentPercentage, 100)) / 100}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold">{Math.round(100 - spentPercentage)}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
        </div>
      </motion.div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Expense Breakdown Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <Card className="finpal-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">Expense Breakdown</CardTitle>
                <Button variant="ghost" size="sm" className="text-primary">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/2 mb-4 md:mb-0">
                  <ExpenseChart data={analytics?.categoryTotals || {}} />
                </div>

                <div className="w-full md:w-1/2 space-y-3">
                  {Object.entries(analytics?.categoryTotals || {}).map(([categoryId, amount]) => {
                    const category = expenseCategories.find(cat => cat.id === categoryId);
                    if (!category) return null;

                    return (
                      <div
                        key={categoryId}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: category.color }}
                          ></div>
                          <span className="text-sm font-medium">
                            {category.emoji} {category.name}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-gray-700">
                          {formatCurrency(amount as number)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions & Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* Peer Pressure Alert */}
          <PeerPressureAlert alert={analytics?.peerPressureAlert || { triggered: false, message: null, weeklyIncrease: 0 }} />

          {/* Quick Action Buttons */}
          <Card className="finpal-card">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                className="w-full finpal-button-primary"
                onClick={() => setIsExpenseModalOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Expense
              </Button>
              <Button className="w-full finpal-button-secondary">
                <Users className="w-4 h-4 mr-2" />
                Split Bill
              </Button>
              <Button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white">
                <PiggyBank className="w-4 h-4 mr-2" />
                Set Budget
              </Button>
            </CardContent>
          </Card>

          {/* Savings Progress */}
          {emergencyFundGoal && (
            <SavingsProgress
              goal={emergencyFundGoal}
              roundUpSavings={127} // This would come from calculations
            />
          )}
        </motion.div>
      </div>

      {/* Recent Transactions & Financial Literacy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="finpal-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">Recent Transactions</CardTitle>
                <Button variant="ghost" size="sm" className="text-primary">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analytics?.recentExpenses?.slice(0, 4).map((expense: any, index: number) => {
                  const category = expenseCategories.find(cat => cat.id === expense.category);
                  return (
                    <div
                      key={expense.id}
                      className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <span className="text-lg">{category?.emoji || "📦"}</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">
                          {expense.description || category?.name || "Expense"}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(expense.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="font-semibold text-gray-800">
                        -{formatCurrency(parseFloat(expense.amount))}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Financial Literacy Module */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="finpal-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">Financial Learning</CardTitle>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-gray-500">
                    {literacyProgress?.currentStreak || 0}-day streak! 🔥
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Learning Progress */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Banking Basics</span>
                  <span className="text-sm text-gray-500">
                    {literacyProgress?.moduleProgress || 0}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${literacyProgress?.moduleProgress || 0}%` }}
                  ></div>
                </div>
              </div>

              {/* Today's Lesson */}
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Today's Lesson</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Understanding Credit Scores and Why They Matter for Students
                </p>
                <Button className="finpal-button-primary" size="sm">
                  <Clock className="w-4 h-4 mr-2" />
                  Start Learning (5 min)
                </Button>
              </div>

              {/* Achievement Badges */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Recent Achievements</h4>
                <div className="flex space-x-3">
                  {(literacyProgress?.badges || ["budget_master", "saver", "learner"]).slice(0, 3).map((badgeId: string, index: number) => (
                    <div key={badgeId} className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mb-1">
                        <span className="text-white text-sm">
                          {badgeId === "budget_master" ? "⭐" : badgeId === "saver" ? "🐷" : "🎓"}
                        </span>
                      </div>
                      <span className="text-xs text-gray-600 capitalize">
                        {badgeId.replace("_", " ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Expense Modal */}
      <ExpenseModal
        isOpen={isExpenseModalOpen}
        onClose={() => setIsExpenseModalOpen(false)}
        userId={user?.id || ""}
      />
    </div>
  );
}
