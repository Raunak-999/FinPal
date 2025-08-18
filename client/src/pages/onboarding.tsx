import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ChevronRight, ChevronLeft, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";

interface OnboardingData {
  name: string;
  age: number;
  collegeTier: string;
  cityType: string;
  monthlyAllowance: number;
  hasPartTimeJob: boolean;
  savingsTarget: number;
}

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<OnboardingData>({
    name: "",
    age: 20,
    collegeTier: "",
    cityType: "",
    monthlyAllowance: 5000,
    hasPartTimeJob: false,
    savingsTarget: 5000,
  });

  const totalSteps = 4;

  const collegeTiers = [
    { id: "tier_1", name: "Tier 1", description: "IIT, NIT, Top Private Colleges", icon: "🏆" },
    { id: "tier_2", name: "Tier 2", description: "State Universities, Good Private", icon: "🎓" },
    { id: "tier_3", name: "Tier 3", description: "Local Colleges, Others", icon: "📚" },
  ];

  const cityTypes = [
    { id: "metro", name: "Metro City", description: "Mumbai, Delhi, Bangalore", icon: "🏙️" },
    { id: "urban", name: "Urban", description: "State Capitals, Major Cities", icon: "🌆" },
    { id: "semi_urban", name: "Semi-Urban", description: "Smaller Cities, Towns", icon: "🏘️" },
    { id: "rural", name: "Rural", description: "Villages, Rural Areas", icon: "🌾" },
  ];

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding and redirect to dashboard
      setLocation("/dashboard");
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return formData.name.trim().length > 0;
      case 1:
        return formData.collegeTier !== "" && formData.cityType !== "";
      case 2:
        return formData.monthlyAllowance > 0;
      case 3:
        return formData.savingsTarget > 0;
      default:
        return false;
    }
  };

  const stepVariants = {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div
            key="step-0"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="w-20 h-20 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <span className="text-3xl text-white">👋</span>
              </motion.div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome to FinPal!</h2>
              <p className="text-gray-600">Your AI-powered financial companion for smart money decisions</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name">What's your name?</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="finpal-input mt-2"
                />
              </div>

              <div>
                <Label>Your age: {formData.age} years</Label>
                <Slider
                  value={[formData.age]}
                  onValueChange={(value) => setFormData({ ...formData, age: value[0] })}
                  max={30}
                  min={17}
                  step={1}
                  className="mt-3"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>17</span>
                  <span>30</span>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            key="step-1"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Tell us about your background</h2>
              <p className="text-gray-600">This helps us provide personalized financial advice</p>
            </div>

            <div className="space-y-6">
              <div>
                <Label className="text-base font-medium">College Tier</Label>
                <div className="grid gap-3 mt-3">
                  {collegeTiers.map((tier) => (
                    <Button
                      key={tier.id}
                      variant="outline"
                      className={`h-auto p-4 ${
                        formData.collegeTier === tier.id
                          ? "border-primary bg-primary/10"
                          : "border-gray-300"
                      }`}
                      onClick={() => setFormData({ ...formData, collegeTier: tier.id })}
                    >
                      <div className="flex items-center w-full">
                        <span className="text-2xl mr-3">{tier.icon}</span>
                        <div className="text-left">
                          <p className="font-medium">{tier.name}</p>
                          <p className="text-sm text-gray-600">{tier.description}</p>
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">City Type</Label>
                <div className="grid grid-cols-2 gap-3 mt-3">
                  {cityTypes.map((city) => (
                    <Button
                      key={city.id}
                      variant="outline"
                      className={`h-auto p-4 ${
                        formData.cityType === city.id
                          ? "border-primary bg-primary/10"
                          : "border-gray-300"
                      }`}
                      onClick={() => setFormData({ ...formData, cityType: city.id })}
                    >
                      <div className="text-center">
                        <span className="text-2xl block mb-1">{city.icon}</span>
                        <p className="font-medium text-sm">{city.name}</p>
                        <p className="text-xs text-gray-600">{city.description}</p>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            key="step-2"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Monthly Finances</h2>
              <p className="text-gray-600">Help us understand your financial situation</p>
            </div>

            <div className="space-y-6">
              <div>
                <Label className="text-base font-medium">
                  Monthly Allowance: ₹{formData.monthlyAllowance.toLocaleString()}
                </Label>
                <Slider
                  value={[formData.monthlyAllowance]}
                  onValueChange={(value) => setFormData({ ...formData, monthlyAllowance: value[0] })}
                  max={15000}
                  min={2000}
                  step={500}
                  className="mt-4"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>₹2,000</span>
                  <span>₹15,000+</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-800">Do you have a part-time job?</p>
                  <p className="text-sm text-gray-600">This affects your spending patterns</p>
                </div>
                <Switch
                  checked={formData.hasPartTimeJob}
                  onCheckedChange={(checked) => setFormData({ ...formData, hasPartTimeJob: checked })}
                />
              </div>

              {formData.hasPartTimeJob && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="p-4 bg-green-50 rounded-xl border border-green-200"
                >
                  <p className="text-sm text-green-800 font-medium mb-2">Great! 💪</p>
                  <p className="text-sm text-green-700">
                    Having additional income gives you more flexibility with your budget and savings goals.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            key="step-3"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Financial Goals</h2>
              <p className="text-gray-600">Let's set up your savings target</p>
            </div>

            <div className="space-y-6">
              <div>
                <Label className="text-base font-medium">
                  Emergency Fund Target: ₹{formData.savingsTarget.toLocaleString()}
                </Label>
                <p className="text-sm text-gray-600 mb-4">
                  Recommended: 3-6 months of expenses (₹{(formData.monthlyAllowance * 3).toLocaleString()} - ₹{(formData.monthlyAllowance * 6).toLocaleString()})
                </p>
                <Slider
                  value={[formData.savingsTarget]}
                  onValueChange={(value) => setFormData({ ...formData, savingsTarget: value[0] })}
                  max={50000}
                  min={1000}
                  step={1000}
                  className="mt-4"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>₹1,000</span>
                  <span>₹50,000+</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 bg-blue-50 border-blue-200">
                  <div className="text-center">
                    <span className="text-2xl block mb-2">⚡</span>
                    <p className="text-sm font-medium text-blue-800">Quick Start</p>
                    <p className="text-lg font-bold text-blue-900">₹{(formData.monthlyAllowance * 3).toLocaleString()}</p>
                  </div>
                </Card>
                <Card className="p-4 bg-green-50 border-green-200">
                  <div className="text-center">
                    <span className="text-2xl block mb-2">🛡️</span>
                    <p className="text-sm font-medium text-green-800">Secure</p>
                    <p className="text-lg font-bold text-green-900">₹{(formData.monthlyAllowance * 6).toLocaleString()}</p>
                  </div>
                </Card>
              </div>

              <div className="p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl">
                <h4 className="font-medium text-gray-800 mb-2">🚀 You're all set!</h4>
                <p className="text-sm text-gray-700">
                  FinPal will help you track expenses, avoid peer pressure spending, and reach your savings goals with smart insights and automation.
                </p>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Step {currentStep + 1} of {totalSteps}</span>
            <span>{Math.round(((currentStep + 1) / totalSteps) * 100)}%</span>
          </div>
          <Progress value={((currentStep + 1) / totalSteps) * 100} className="h-2" />
        </div>

        {/* Step Content */}
        <Card className="finpal-card">
          <CardContent className="p-6">
            <AnimatePresence mode="wait">
              {renderStep()}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
                className="flex items-center space-x-2"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>

              <Button
                onClick={nextStep}
                disabled={!canProceed()}
                className="finpal-button-primary flex items-center space-x-2"
              >
                <span>{currentStep === totalSteps - 1 ? "Complete" : "Next"}</span>
                {currentStep === totalSteps - 1 ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
