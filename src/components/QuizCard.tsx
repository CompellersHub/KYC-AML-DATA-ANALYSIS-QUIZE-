import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QuizCategory } from "@/data/quizData";
import { BookOpen, CheckCircle, ArrowRight, Trophy } from "lucide-react";

interface QuizCardProps {
  category: QuizCategory;
  onStart: (categoryId: string) => void;
  completedQuestions?: number;
}

export const QuizCard = ({ category, onStart, completedQuestions = 0 }: QuizCardProps) => {
  const progress = (completedQuestions / category.questions) * 100;
  const isCompleted = completedQuestions === category.questions;

  // console.log('progress -->', completedQuestions, category)

  return (
    <Card className="group relative overflow-hidden p-3 sm:p-6 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 border-2 hover:border-primary/20 hover:-translate-y-1">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start space-x-4">
            <div className="relative">
              <div className="p-3 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-7 w-7 text-primary" />
              </div>
              {isCompleted && (
                <div className="absolute -top-2 -right-2 p-1 bg-success rounded-full">
                  <Trophy className="h-4 w-4 text-success-foreground" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                {category.description}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{category.description}</p>
            </div>
          </div>
          {completedQuestions > 0 && (
            <div className="flex items-center space-x-2 px-3 py-1 bg-success/10 rounded-full">
              <CheckCircle className="h-4 w-4 text-success" />
              <span className="text-sm font-semibold text-success">{Math.round(progress)}%</span>
            </div>
          )}
        </div>
        
        <div className="mb-6">
          <div className="flex justify-between text-sm text-muted-foreground mb-3">
            <span className="font-medium">{category.questions} Questions</span>
            {/* <span className="font-medium">{completedQuestions}/{category.questions.length} Completed</span> */}
          </div>
          <div className="relative">
            <div className="w-full bg-secondary/50 rounded-full h-3 overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-700 ease-out bg-gradient-to-r from-primary to-accent"
                style={{ width: `${progress}%` }}
              />
            </div>
            {progress > 0 && (
              <div 
                className="absolute top-0 h-3 w-1 bg-white rounded-full shadow-sm transition-all duration-700 ease-out"
                style={{ left: `${Math.max(progress - 2, 0)}%` }}
              />
            )}
          </div>
        </div>

        <Button 
          onClick={() => onStart(category.id)}
          className="w-full group/button relative overflow-hidden font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
          variant={isCompleted ? "secondary" : "default"}
          size="lg"
        >
          <span className="relative z-10 flex items-center justify-center space-x-2">
            <span>
              {isCompleted ? "Retake Quiz" : completedQuestions > 0 ? "Continue Quiz" : "Start Quiz"}
            </span>
            <ArrowRight className="h-4 w-4 group-hover/button:translate-x-1 transition-transform duration-300" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 translate-x-[-100%] group-hover/button:translate-x-[100%] transition-transform duration-700"></div>
        </Button>
      </div>
    </Card>
  );
};