import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Trophy, RefreshCw, Home, CheckCircle, XCircle } from "lucide-react";

interface QuizResult {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
}

interface QuizResultsProps {
  categoryName: string;
  results: QuizResult[];
  totalQuestions: number;
  onRestart: () => void;
  onBackToHome: () => void;
}

export const QuizResults = ({
  categoryName,
  results,
  totalQuestions,
  onRestart,
  onBackToHome
}: QuizResultsProps) => {
  const correctAnswers = results.filter(result => result.isCorrect).length;
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);
  
  const getPerformanceMessage = () => {
    if (percentage >= 90) return "Excellent! Outstanding knowledge of compliance regulations.";
    if (percentage >= 80) return "Great job! You have a solid understanding of the material.";
    if (percentage >= 70) return "Good work! Consider reviewing some areas for improvement.";
    if (percentage >= 60) return "Fair performance. Additional study recommended.";
    return "Needs improvement. Please review the material and try again.";
  };

  const getPerformanceColor = () => {
    if (percentage >= 80) return "text-success";
    if (percentage >= 60) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-primary/10 rounded-full">
              <Trophy className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2 text-card-foreground">Quiz Complete!</h1>
          <h2 className="text-xl text-muted-foreground mb-4">{categoryName}</h2>
        </div>

        <div className="mb-8">
          <div className="text-center mb-4">
            <div className={`text-6xl font-bold mb-2 ${getPerformanceColor()}`}>
              {percentage}%
            </div>
            <p className="text-lg text-muted-foreground">
              {correctAnswers} out of {totalQuestions} correct
            </p>
          </div>
          
          <Progress value={percentage} className="h-4 mb-4" />
          
          <p className={`text-center font-medium ${getPerformanceColor()}`}>
            {getPerformanceMessage()}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-8 w-8 text-success" />
                <div>
                  <p className="font-semibold text-card-foreground">Correct Answers</p>
                  <p className="text-2xl font-bold text-success">{correctAnswers}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <XCircle className="h-8 w-8 text-destructive" />
                <div>
                  <p className="font-semibold text-card-foreground">Incorrect Answers</p>
                  <p className="text-2xl font-bold text-destructive">{totalQuestions - correctAnswers}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onRestart}
            className="flex items-center space-x-2"
            size="lg"
          >
            <RefreshCw className="h-5 w-5" />
            <span>Retake Quiz</span>
          </Button>
          
          <Button
            onClick={onBackToHome}
            variant="outline"
            className="flex items-center space-x-2"
            size="lg"
          >
            <Home className="h-5 w-5" />
            <span>Back to Categories</span>
          </Button>
        </div>
      </Card>
    </div>
  );
};