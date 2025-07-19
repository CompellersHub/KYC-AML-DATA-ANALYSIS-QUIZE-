import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Question } from "@/data/quizData";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, ArrowLeft, ArrowRight } from "lucide-react";

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (questionId: number, selectedAnswer: number, isCorrect: boolean) => void;
  onNext: () => void;
  onPrevious: () => void;
  showPrevious: boolean;
  showNext: boolean;
  selectedAnswer?: number;
  showResult?: boolean;
}

export const QuizQuestion = ({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  onNext,
  onPrevious,
  showPrevious,
  showNext,
  selectedAnswer,
  showResult = false
}: QuizQuestionProps) => {
  const [localSelectedAnswer, setLocalSelectedAnswer] = useState<number | undefined>(selectedAnswer);
  const [hasAnswered, setHasAnswered] = useState(showResult);

  const handleAnswerSelect = (answerIndex: number) => {
    if (hasAnswered) return;
    
    setLocalSelectedAnswer(answerIndex);
    setHasAnswered(true);
    const isCorrect = answerIndex === question.correctAnswer;
    onAnswer(question.id, answerIndex, isCorrect);
  };

  const progress = (questionNumber / totalQuestions) * 100;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-muted-foreground">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-sm font-medium text-muted-foreground">
            {Math.round(progress)}% Complete
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="p-8">
        <h2 className="text-2xl font-semibold mb-6 text-card-foreground">
          {question.question}
        </h2>

        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => {
            let buttonVariant: "outline" | "default" | "destructive" | "secondary" = "outline";
            let icon = null;

            if (hasAnswered) {
              if (index === question.correctAnswer) {
                buttonVariant = "default";
                icon = <CheckCircle className="h-5 w-5 text-success-foreground" />;
              } else if (index === localSelectedAnswer && index !== question.correctAnswer) {
                buttonVariant = "destructive";
                icon = <XCircle className="h-5 w-5 text-destructive-foreground" />;
              }
            } else if (index === localSelectedAnswer) {
              buttonVariant = "secondary";
            }

            return (
              <Button
                key={index}
                variant={buttonVariant}
                className="w-full justify-start text-left h-auto p-4 whitespace-normal"
                onClick={() => handleAnswerSelect(index)}
                disabled={hasAnswered}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="flex-1">{option}</span>
                  {icon}
                </div>
              </Button>
            );
          })}
        </div>

        {hasAnswered && question.explanation && (
          <div className="bg-muted p-4 rounded-lg mb-6">
            <h4 className="font-medium mb-2 text-card-foreground">Explanation:</h4>
            <p className="text-muted-foreground">{question.explanation}</p>
          </div>
        )}

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={!showPrevious}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </Button>

          <Button
            onClick={onNext}
            disabled={!showNext || !hasAnswered}
            className="flex items-center space-x-2"
          >
            <span>Next</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
};