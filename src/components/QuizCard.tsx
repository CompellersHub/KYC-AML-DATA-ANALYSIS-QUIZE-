import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QuizCategory } from "@/data/quizData";
import { BookOpen, CheckCircle } from "lucide-react";

interface QuizCardProps {
  category: QuizCategory;
  onStart: (categoryId: string) => void;
  completedQuestions?: number;
}

export const QuizCard = ({ category, onStart, completedQuestions = 0 }: QuizCardProps) => {
  const progress = (completedQuestions / category.questions.length) * 100;

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <BookOpen className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-card-foreground">{category.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{category.description}</p>
          </div>
        </div>
        {completedQuestions > 0 && (
          <div className="flex items-center space-x-1 text-success">
            <CheckCircle className="h-5 w-5" />
            <span className="text-sm font-medium">{Math.round(progress)}%</span>
          </div>
        )}
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>Questions: {category.questions.length}</span>
          <span>Progress: {completedQuestions}/{category.questions.length}</span>
        </div>
        <div className="w-full bg-secondary rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Button 
        onClick={() => onStart(category.id)}
        className="w-full"
        variant={completedQuestions > 0 ? "secondary" : "default"}
      >
        {completedQuestions > 0 ? "Continue Quiz" : "Start Quiz"}
      </Button>
    </Card>
  );
};