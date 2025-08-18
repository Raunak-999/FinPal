import { Target, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

interface SavingsProgressProps {
  goal: {
    id: string;
    type: string;
    targetAmount: string;
    currentAmount: string;
  };
  roundUpSavings?: number;
}

export default function SavingsProgress({ goal, roundUpSavings = 0 }: SavingsProgressProps) {
  const targetAmount = parseFloat(goal.targetAmount);
  const currentAmount = parseFloat(goal.currentAmount);
  const progress = targetAmount > 0 ? (currentAmount / targetAmount) * 100 : 0;
  const remainingAmount = targetAmount - currentAmount;

  const getProgressColor = (progress: number) => {
    if (progress >= 75) return "bg-green-500";
    if (progress >= 50) return "bg-blue-500";
    if (progress >= 25) return "bg-yellow-500";
    return "bg-orange-500";
  };

  const getEncouragementMessage = (progress: number) => {
    if (progress >= 100) return "🎉 Goal achieved! Time to set a new target!";
    if (progress >= 75) return "🔥 Almost there! You're doing amazing!";
    if (progress >= 50) return "💪 Halfway done! Keep up the great work!";
    if (progress >= 25) return "🌱 Great start! You're building momentum!";
    return "🚀 Every rupee counts! Start your savings journey!";
  };

  return (
    <Card className="finpal-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-lg">
          <div className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-primary" />
            <span>Emergency Fund</span>
          </div>
          <span className="text-sm text-gray-500">
            ₹{currentAmount.toLocaleString()} / ₹{targetAmount.toLocaleString()}
          </span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <Progress 
            value={Math.min(progress, 100)} 
            className="h-3 bg-gray-200"
          />
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">{Math.round(progress)}% complete</span>
            <span className="text-gray-600">₹{remainingAmount.toLocaleString()} remaining</span>
          </div>
        </div>

        {/* Encouragement Message */}
        <div className="p-3 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg">
          <p className="text-sm font-medium text-gray-800">
            {getEncouragementMessage(progress)}
          </p>
        </div>

        {/* Round-up Savings Display */}
        {roundUpSavings > 0 && (
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">Round-up Savings Ready</span>
            </div>
            <span className="text-lg font-bold text-green-600">₹{roundUpSavings}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button className="flex-1 finpal-button-primary" size="sm">
            Add Money
          </Button>
          <Button variant="outline" className="flex-1" size="sm">
            View Details
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-100">
          <div className="text-center">
            <p className="text-xs text-gray-500">Monthly Target</p>
            <p className="text-sm font-semibold text-gray-800">
              ₹{Math.round(targetAmount / 12).toLocaleString()}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">Time to Goal</p>
            <p className="text-sm font-semibold text-gray-800">
              {remainingAmount > 0 ? `${Math.ceil(remainingAmount / 500)} months` : "Achieved!"}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
