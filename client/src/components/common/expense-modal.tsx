import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { expenseCategories } from "@/data/mock-data";
import { X } from "lucide-react";

interface ExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
}

interface ExpenseFormData {
  amount: string;
  category: string;
  description: string;
  isGroupExpense: boolean;
}

export default function ExpenseModal({ isOpen, onClose, userId }: ExpenseModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<ExpenseFormData>({
    amount: "",
    category: "",
    description: "",
    isGroupExpense: false,
  });
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const createExpenseMutation = useMutation({
    mutationFn: async (expense: any) => {
      const response = await apiRequest("POST", "/api/expenses", expense);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success! 🎉",
        description: "Expense added successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics"] });
      handleClose();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add expense",
        variant: "destructive",
      });
    },
  });

  const handleClose = () => {
    setFormData({
      amount: "",
      category: "",
      description: "",
      isGroupExpense: false,
    });
    setSelectedCategory("");
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.amount || !selectedCategory) {
      toast({
        title: "Missing Information",
        description: "Please fill in amount and select a category",
        variant: "destructive",
      });
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount",
        variant: "destructive",
      });
      return;
    }

    createExpenseMutation.mutate({
      userId,
      amount: formData.amount,
      category: selectedCategory,
      description: formData.description || null,
      isGroupExpense: formData.isGroupExpense,
      groupId: null,
      splitAmount: null,
    });
  };

  const selectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Add Expense</span>
            <Button variant="ghost" size="icon" onClick={handleClose}>
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Amount Input */}
          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="pl-8 finpal-input"
                required
                step="0.01"
                min="0"
              />
            </div>
          </div>

          {/* Category Selection */}
          <div className="space-y-3">
            <Label>Category</Label>
            <div className="grid grid-cols-2 gap-3">
              {expenseCategories.slice(0, 6).map((category) => (
                <Button
                  key={category.id}
                  type="button"
                  variant="outline"
                  className={`flex items-center space-x-3 p-3 h-auto ${
                    selectedCategory === category.id
                      ? "border-primary bg-primary/10"
                      : "border-gray-300 hover:border-primary hover:bg-primary/5"
                  } transition-all duration-200`}
                  onClick={() => selectCategory(category.id)}
                >
                  <span className="text-lg">{category.emoji}</span>
                  <span className="text-sm font-medium text-left">{category.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Split with Friends Toggle */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="font-medium text-gray-800">Split with friends?</p>
              <p className="text-sm text-gray-600">Divide this expense among your group</p>
            </div>
            <Switch
              checked={formData.isGroupExpense}
              onCheckedChange={(checked) => 
                setFormData({ ...formData, isGroupExpense: checked })
              }
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Input
              id="description"
              placeholder="What did you spend on?"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="finpal-input"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full finpal-button-primary"
            disabled={createExpenseMutation.isPending}
          >
            {createExpenseMutation.isPending ? "Adding..." : "Add Expense"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
