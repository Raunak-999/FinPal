import { AlertTriangle, X, Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { budgetFriendlyActivities, gentleDeclineMessages } from "@/data/mock-data";

interface PeerPressureAlertProps {
  alert: {
    triggered: boolean;
    message: string | null;
    weeklyIncrease: number;
  };
}

export default function PeerPressureAlert({ alert }: PeerPressureAlertProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);

  if (!alert.triggered) {
    return (
      <Card className="finpal-card border-green-200 bg-green-50">
        <CardContent className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-lg">✅</span>
            </div>
            <div>
              <h4 className="font-semibold text-green-800 mb-1">Great job! 🎉</h4>
              <p className="text-sm text-green-700">
                You're staying within your social spending budget this week.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="finpal-card border-orange-200 bg-gradient-to-r from-orange-100 to-red-100 animate-pulse-glow">
        <CardContent className="p-6">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-orange-600 animate-wiggle" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h4 className="font-semibold text-orange-800">Peer Pressure Alert! 🚨</h4>
                <Badge variant="destructive" className="text-xs">
                  +{alert.weeklyIncrease}%
                </Badge>
              </div>
              <p className="text-sm text-orange-700 mb-3">{alert.message}</p>
              <Button 
                size="sm"
                variant="outline"
                className="bg-white/50 hover:bg-white/70 border-orange-300 text-orange-800"
                onClick={() => setShowSuggestions(true)}
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                View Suggestions
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Suggestions Modal */}
      <Dialog open={showSuggestions} onOpenChange={setShowSuggestions}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              <span>Smart Spending Tips</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Gentle Decline Messages */}
            <div>
              <h4 className="font-medium text-gray-800 mb-3">Polite Ways to Decline 💬</h4>
              <div className="space-y-2">
                {gentleDeclineMessages.slice(0, 3).map((message, index) => (
                  <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-800">"{message}"</p>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="mt-2 text-blue-600 hover:text-blue-700 p-0 h-auto"
                      onClick={() => navigator.clipboard.writeText(message)}
                    >
                      Copy message
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Budget-Friendly Alternatives */}
            <div>
              <h4 className="font-medium text-gray-800 mb-3">Fun Alternatives 🎯</h4>
              <div className="grid grid-cols-1 gap-2">
                {budgetFriendlyActivities.slice(0, 5).map((activity, index) => (
                  <div key={index} className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm text-green-800">{activity}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex space-x-3">
              <Button 
                className="flex-1 finpal-button-primary"
                onClick={() => setShowSuggestions(false)}
              >
                Set Weekly Limit
              </Button>
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowSuggestions(false)}
              >
                Maybe Later
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
