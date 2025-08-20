import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { mockExpenses, mockMonthlyBudget, mockSavingsGoals } from "@/data/mock-expenses";
import { Expense } from "@/types/expense";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Calendar as CalendarIcon,
  TrendingUp,
  TrendingDown,
  Target,
  AlertCircle
} from "lucide-react";
import { format, subDays, startOfMonth, endOfMonth } from "date-fns";
import ExpenseModal from "@/components/common/expense-modal";
import ExpenseChart from "@/components/dashboard/expense-chart";
import { expenseCategories } from "@/data/mock-data";
import { detectPeerPressure } from "@/lib/peer-pressure-detector";
import { calculateRoundUpSavings } from "@/lib/savings-calculator";

export default function ExpenseTracker() {
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [dateRange, setDateRange] = useState({
    from: startOfMonth(new Date()),
    to: endOfMonth(new Date()),
  });

  const handleDateRangeChange = (value: any) => {
    setDateRange(value || {
      from: startOfMonth(new Date()),
      to: endOfMonth(new Date())
    });
  };

  // Use mock data instead of API calls
  const user = {
    id: "1",
    name: "Rahul",
    avatar: "/avatars/rahul.jpg",
    username: "rahul.kumar"
  };

  const expenses: Expense[] = mockExpenses;

  useEffect(() => {
    console.log("Mock Expenses:", mockExpenses);
    console.log("Mock Monthly Budget:", mockMonthlyBudget);
  }, []);

  const formatCurrency = (amount: number) => `₹${Math.round(amount).toLocaleString()}`;

  // Filter expenses based on search and filters
  const filteredExpenses = expenses.filter((expense: Expense) => {
    const matchesSearch = searchTerm === "" || 
      expense.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expenseCategories.find(cat => cat.id === expense.category)?.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || expense.category === selectedCategory;
    
    const expenseDate = new Date(expense.date);
    const matchesDate = (!dateRange.from || expenseDate >= dateRange.from) &&
                       (!dateRange.to || expenseDate <= dateRange.to);
    
    return matchesSearch && matchesCategory && matchesDate;
  });

  // Calculate statistics
  const totalExpenses = filteredExpenses.reduce((sum: number, expense: Expense) => 
    sum + parseFloat(expense.amount), 0);
  
  // Add type assertions since we know our data matches
  const roundUpSavings = calculateRoundUpSavings(filteredExpenses as any[]);
  const peerPressureAlert = detectPeerPressure(filteredExpenses as any[]);

  // Monthly comparison
  const thisMonthExpenses = expenses.filter((expense: Expense) => {
    const expenseDate = new Date(expense.date);
    const now = new Date();
    return expenseDate.getMonth() === now.getMonth() && 
           expenseDate.getFullYear() === now.getFullYear();
  });

  const lastMonthExpenses = expenses.filter((expense: Expense) => {
    const expenseDate = new Date(expense.date);
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    return expenseDate.getMonth() === lastMonth.getMonth() && 
           expenseDate.getFullYear() === lastMonth.getFullYear();
  });

  const thisMonthTotal = thisMonthExpenses.reduce((sum: number, expense: Expense) => 
    sum + parseFloat(expense.amount), 0);
  const lastMonthTotal = lastMonthExpenses.reduce((sum: number, expense: Expense) => 
    sum + parseFloat(expense.amount), 0);
  
  const monthlyChange = lastMonthTotal > 0 ? 
    ((thisMonthTotal - lastMonthTotal) / lastMonthTotal) * 100 : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 lg:pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Expense Tracker</h1>
            <p className="text-gray-600">Track and analyze your spending patterns</p>
          </div>
          <Button 
            className="finpal-button-primary"
            onClick={() => setIsExpenseModalOpen(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Expense
          </Button>
        </div>
      </motion.div>

      {/* Statistics Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        <Card className="finpal-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Spent</p>
                <p className="text-2xl font-bold text-gray-800">{formatCurrency(totalExpenses)}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-2">
              {monthlyChange >= 0 ? (
                <TrendingUp className="w-4 h-4 text-red-500 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
              )}
              <span className={`text-sm ${monthlyChange >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                {Math.abs(monthlyChange).toFixed(1)}% vs last month
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="finpal-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Round-up Savings</p>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(roundUpSavings)}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              From {filteredExpenses.length} transactions
            </p>
          </CardContent>
        </Card>

        <Card className="finpal-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-gray-800">
                  {new Set(filteredExpenses.map((e: any) => e.category)).size}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 text-xl">📊</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Active spending areas</p>
          </CardContent>
        </Card>

        <Card className={`finpal-card ${peerPressureAlert.triggered ? 'border-orange-200' : 'border-gray-200'}`}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Peer Pressure</p>
                <p className={`text-2xl font-bold ${peerPressureAlert.triggered ? 'text-orange-600' : 'text-green-600'}`}>
                  {peerPressureAlert.triggered ? 'Alert!' : 'Good'}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                peerPressureAlert.triggered ? 'bg-orange-100' : 'bg-green-100'
              }`}>
                <AlertCircle className={`w-6 h-6 ${peerPressureAlert.triggered ? 'text-orange-600' : 'text-green-600'}`} />
              </div>
            </div>
            {peerPressureAlert.triggered && (
              <p className="text-xs text-orange-600 mt-2">+{peerPressureAlert.weeklyIncrease}% this week</p>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters and Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="finpal-card">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <Filter className="w-5 h-5 mr-2" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search */}
              <div>
                <Label htmlFor="search">Search expenses</Label>
                <div className="relative mt-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="search"
                    placeholder="Search by description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 finpal-input"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <Label>Category</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="finpal-input mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {expenseCategories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.emoji} {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date Range */}
              <div>
                <Label>Date Range</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full mt-1 justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateRange.from ? (
                        dateRange.to ? (
                          <>
                            {format(dateRange.from, "LLL dd, y")} -{" "}
                            {format(dateRange.to, "LLL dd, y")}
                          </>
                        ) : (
                          format(dateRange.from, "LLL dd, y")
                        )
                      ) : (
                        <span>Pick a date range</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={dateRange.from}
                      selected={dateRange}
                      onSelect={handleDateRangeChange}
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Quick Filters */}
              <div className="space-y-2">
                <Label>Quick Filters</Label>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setDateRange({ 
                      from: new Date(), 
                      to: new Date() 
                    })}
                  >
                    Today
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setDateRange({ 
                      from: subDays(new Date(), 7), 
                      to: new Date() 
                    })}
                  >
                    Last 7 days
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setDateRange({ 
                      from: startOfMonth(new Date()), 
                      to: endOfMonth(new Date()) 
                    })}
                  >
                    This month
                  </Button>
                </div>
              </div>

              {/* Export */}
              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card className="finpal-card">
            <CardHeader>
              <CardTitle>Spending by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ExpenseChart data={mockMonthlyBudget.spent} className="h-80" />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Expense List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="finpal-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                Expense History ({filteredExpenses.length} transactions)
              </CardTitle>
              <Badge variant="outline">
                Total: {formatCurrency(totalExpenses)}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredExpenses.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-600 mb-2">No expenses found</p>
                  <p className="text-sm text-gray-500">
                    Try adjusting your search filters or add a new expense
                  </p>
                </div>
              ) : (
                filteredExpenses.map((expense: any) => {
                  const category = expenseCategories.find(cat => cat.id === expense.category);
                  return (
                    <div
                      key={expense.id}
                      className="flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-full flex items-center justify-center"
                           style={{ backgroundColor: category?.color + '20' }}>
                        <span className="text-lg">{category?.emoji || "📦"}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <p className="font-medium text-gray-800">
                            {expense.description || category?.name || "Expense"}
                          </p>
                          {expense.isGroupExpense && (
                            <Badge variant="secondary" className="text-xs">Group</Badge>
                          )}
                          {expense.roundUpAmount && parseFloat(expense.roundUpAmount) > 0 && (
                            <Badge variant="outline" className="text-xs text-green-600">
                              +₹{parseFloat(expense.roundUpAmount).toFixed(2)} saved
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-500">
                          {format(new Date(expense.createdAt), "MMM dd, yyyy 'at' HH:mm")}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-800">
                          -{formatCurrency(parseFloat(expense.amount))}
                        </p>
                        {expense.splitAmount && (
                          <p className="text-xs text-gray-500">
                            Split: ₹{parseFloat(expense.splitAmount).toFixed(2)}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Expense Modal */}
      <ExpenseModal
        isOpen={isExpenseModalOpen}
        onClose={() => setIsExpenseModalOpen(false)}
        userId={user?.id || ""}
      />
    </div>
  );
}
