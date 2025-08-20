import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FinancialLiteracyProgress, Module, Lesson } from "@/types/financial-literacy";
import { financialLiteracyModules, achievementBadges, mockFinancialLiteracyProgress } from "@/data/mock-data";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { User } from "@/types/user";
import { 
  GraduationCap, 
  Star, 
  Flame, 
  Trophy,
  Clock,
  BookOpen,
  Target,
  Award,
  Play,
  CheckCircle,
  Lock,
  ArrowRight,
  Crown
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface LessonModalProps {
  isOpen: boolean;
  onClose: () => void;
  lesson: any;
}

function LessonModal({ isOpen, onClose, lesson }: LessonModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  
  const lessonSteps = [
    {
      title: "What is a Credit Score?",
      content: "A credit score is a three-digit number that represents your creditworthiness. It ranges from 300 to 850, with higher scores indicating better credit health.",
      type: "content"
    },
    {
      title: "Why Credit Scores Matter",
      content: "Credit scores affect your ability to get loans, credit cards, and even rent apartments. A good credit score can save you thousands in interest over your lifetime.",
      type: "content"
    },
    {
      title: "Quick Quiz",
      content: "What is considered a good credit score range?",
      options: ["300-500", "500-650", "650-750", "750-850"],
      correct: 2,
      type: "quiz"
    },
    {
      title: "Building Credit as a Student",
      content: "Start with a student credit card, make small purchases, pay on time, and keep balances low. Consider becoming an authorized user on a parent's account.",
      type: "content"
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Understanding Credit Scores</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{Math.round(((currentStep + 1) / lessonSteps.length) * 100)}%</span>
            </div>
            <Progress value={((currentStep + 1) / lessonSteps.length) * 100} />
          </div>

          {/* Content */}
          <div className="min-h-48">
            <h3 className="text-xl font-bold mb-4">{lessonSteps[currentStep].title}</h3>
            
            {lessonSteps[currentStep].type === "content" && (
              <div className="prose">
                <p className="text-gray-700 leading-relaxed">
                  {lessonSteps[currentStep].content}
                </p>
              </div>
            )}

            {lessonSteps[currentStep].type === "quiz" && (
              <div className="space-y-4">
                <p className="text-gray-700 mb-4">{lessonSteps[currentStep].content}</p>
                <div className="grid gap-2">
                  {lessonSteps[currentStep].options?.map((option: string, index: number) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="justify-start text-left h-auto p-4"
                      onClick={() => {
                        // Handle quiz answer
                        setTimeout(() => setCurrentStep(currentStep + 1), 1000);
                      }}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            
            {currentStep < lessonSteps.length - 1 ? (
              <Button
                className="finpal-button-primary"
                onClick={() => setCurrentStep(currentStep + 1)}
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                className="finpal-button-primary"
                onClick={onClose}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Complete Lesson
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function FinancialLiteracy() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [isLessonOpen, setIsLessonOpen] = useState(false);

  // Fetch current user
  const { data: user = { id: "1", name: "Student", email: "student@example.com" } as User } = useQuery<User>({
    queryKey: ["/api/user/current"],
  });

  // Use mock data for progress
  const { data: progress = mockFinancialLiteracyProgress } = useQuery<FinancialLiteracyProgress>({
    queryKey: ["/api/financial-literacy", user?.id],
    enabled: !!user?.id,
  });

  const updateProgressMutation = useMutation<FinancialLiteracyProgress, Error, Partial<FinancialLiteracyProgress>>({
    mutationFn: async (updates) => {
      const response = await apiRequest("PATCH", `/api/financial-literacy/${user?.id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/financial-literacy"] });
    },
  });

  const startLesson = (module: Module) => {
    setSelectedModule(module);
    setIsLessonOpen(true);
  };

  const completeLesson = () => {
    updateProgressMutation.mutate({
      totalLessonsCompleted: (progress?.totalLessonsCompleted || 0) + 1,
      currentStreak: (progress?.currentStreak || 0) + 1,
      lastActivityDate: new Date().toISOString()
    });
    
    toast({
      title: "Lesson Complete! 🎉",
      description: "You've earned 10 points and maintained your streak!",
    });
  };

  const achievementBadges = [
    { id: "budget_master", name: "Budget Master", description: "Create your first budget", icon: "⭐" },
    { id: "savings_star", name: "Savings Star", description: "Save your first ₹1000", icon: "🐷" },
    { id: "quiz_champion", name: "Quiz Champion", description: "Perfect score on 3 quizzes", icon: "🎓" },
    { id: "streak_keeper", name: "Streak Keeper", description: "Maintain a 7-day streak", icon: "🔥" },
    { id: "group_organizer", name: "Group Organizer", description: "Create a group expense", icon: "👥" },
    { id: "smart_spender", name: "Smart Spender", description: "Stay under budget for a month", icon: "🧠" }
  ];

  const getBadgeIcon = (badgeId: string) => {
    const iconMap: Record<string, string> = {
      budget_master: "⭐",
      saver: "🐷", 
      learner: "🎓",
      streak_keeper: "🔥",
      group_organizer: "👥",
      smart_spender: "🧠",
      emergency_builder: "🛡️",
      bill_splitter: "🤝"
    };
    return iconMap[badgeId] || "🏆";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 lg:pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Financial Literacy</h1>
          <p className="text-gray-600 mb-6">Level up your money skills with interactive lessons</p>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
            <Card className="finpal-card">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Flame className="w-6 h-6 text-orange-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{progress?.currentStreak || 0}</p>
                <p className="text-sm text-gray-600">Day Streak</p>
              </CardContent>
            </Card>
            
            <Card className="finpal-card">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{progress?.totalLessonsCompleted || 0}</p>
                <p className="text-sm text-gray-600">Lessons Done</p>
              </CardContent>
            </Card>
            
            <Card className="finpal-card">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Trophy className="w-6 h-6 text-purple-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{progress?.badges?.length || 0}</p>
                <p className="text-sm text-gray-600">Badges</p>
              </CardContent>
            </Card>
            
            <Card className="finpal-card">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{progress?.moduleProgress || 0}%</p>
                <p className="text-sm text-gray-600">Progress</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Learning Modules */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <Card className="finpal-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <GraduationCap className="w-5 h-5 mr-2" />
                Learning Path
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {financialLiteracyModules.map((module, index) => {
                  const isUnlocked = index === 0 || (progress?.totalLessonsCompleted || 0) >= index * 5;
                  const isCurrentModule = module.id === progress?.currentModule;
                  const isCompleted = (progress?.totalLessonsCompleted || 0) > (index + 1) * 5;

                  return (
                    <Card 
                      key={module.id} 
                      className={`transition-all duration-300 cursor-pointer ${
                        isUnlocked ? 'hover:shadow-md border-gray-200' : 'opacity-60 border-gray-100'
                      } ${isCurrentModule ? 'ring-2 ring-primary' : ''}`}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start space-x-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              isCompleted ? 'bg-green-100' : 
                              isCurrentModule ? 'bg-primary/10' : 
                              isUnlocked ? 'bg-gray-100' : 'bg-gray-50'
                            }`}>
                              {isCompleted ? (
                                <CheckCircle className="w-6 h-6 text-green-600" />
                              ) : isUnlocked ? (
                                <BookOpen className={`w-6 h-6 ${
                                  isCurrentModule ? 'text-primary' : 'text-gray-600'
                                }`} />
                              ) : (
                                <Lock className="w-6 h-6 text-gray-400" />
                              )}
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-gray-800 mb-1">
                                {module.name}
                              </h3>
                              <p className="text-sm text-gray-600 mb-2">
                                {module.description}
                              </p>
                              <div className="flex items-center space-x-4 text-xs text-gray-500">
                                <span className="flex items-center">
                                  <Clock className="w-3 h-3 mr-1" />
                                  {module.duration}
                                </span>
                                <span className="flex items-center">
                                  <Target className="w-3 h-3 mr-1" />
                                  {module.difficulty}
                                </span>
                                <Badge variant="outline" className="text-xs">
                                  {module.lessons.length} lessons
                                </Badge>
                              </div>
                            </div>
                          </div>
                          
                          {isUnlocked && !isCompleted && (
                            <Button 
                              className="finpal-button-primary"
                              onClick={() => startLesson(module)}
                            >
                              <Play className="w-4 h-4 mr-2" />
                              {isCurrentModule ? 'Continue' : 'Start'}
                            </Button>
                          )}
                          
                          {isCompleted && (
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                        </div>
                        
                        {isCurrentModule && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Module Progress</span>
                              <span>{progress?.moduleProgress || 0}%</span>
                            </div>
                            <Progress value={progress?.moduleProgress || 0} className="h-2" />
                          </div>
                        )}
                        
                        {isUnlocked && (
                          <div className="mt-4">
                            <p className="text-sm font-medium text-gray-700 mb-2">Lessons:</p>
                            <div className="grid gap-1">
                              {module.lessons.slice(0, 3).map((lesson: string, lessonIndex: number) => (
                                <div key={lessonIndex} className="flex items-center text-sm text-gray-600">
                                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                                  {lesson}
                                </div>
                              ))}
                              {module.lessons.length > 3 && (
                                <div className="text-sm text-gray-500">
                                  +{module.lessons.length - 3} more lessons
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* Today's Challenge */}
          <Card className="finpal-card">
            <CardHeader>
              <CardTitle className="text-lg">Today's Challenge 🎯</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-gray-800 mb-2">Daily Finance Tip</h4>
                <p className="text-sm text-gray-700 mb-3">
                  Track every expense today, no matter how small. Awareness is the first step to better financial habits!
                </p>
                <Button size="sm" className="finpal-button-primary">
                  <Play className="w-4 h-4 mr-2" />
                  Start Challenge
                </Button>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Complete daily challenges to maintain your streak!
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Achievement Badges */}
          <Card className="finpal-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Your Badges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {achievementBadges.map((badge) => {
                  const isEarned = progress?.badges?.includes(badge.id);
                  return (
                    <div
                      key={badge.id}
                      className={`text-center p-3 rounded-lg transition-all duration-300 ${
                        isEarned 
                          ? 'bg-yellow-50 border border-yellow-200 animate-bounce-in' 
                          : 'bg-gray-50 border border-gray-200 opacity-60'
                      }`}
                    >
                      <div className={`text-2xl mb-1 ${isEarned ? '' : 'grayscale'}`}>
                        {getBadgeIcon(badge.id)}
                      </div>
                      <p className={`text-xs font-medium ${
                        isEarned ? 'text-yellow-800' : 'text-gray-500'
                      }`}>
                        {badge.name}
                      </p>
                    </div>
                  );
                })}
              </div>
              
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800 text-center">
                  <Star className="w-4 h-4 inline mr-1" />
                  {progress?.badges?.length || 0} of {achievementBadges.length} badges earned!
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card className="finpal-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Trophy className="w-5 h-5 mr-2" />
                Weekly Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-2 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white">1</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">You</p>
                    <p className="text-xs text-gray-600">1,250 points</p>
                  </div>
                  <Crown className="w-5 h-5 text-yellow-500" />
                </div>
                
                <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white">2</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">Priya</p>
                    <p className="text-xs text-gray-600">1,180 points</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">Rahul</p>
                    <p className="text-xs text-gray-600">1,120 points</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View Full Leaderboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Lesson Modal */}
      <LessonModal 
        isOpen={isLessonOpen}
        onClose={() => {
          setIsLessonOpen(false);
          completeLesson();
        }}
        lesson={selectedModule}
      />
    </div>
  );
}
