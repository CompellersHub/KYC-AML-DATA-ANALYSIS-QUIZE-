import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Question } from "@/data/quizData";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, ArrowLeft, ArrowRight, Clock, Target, Save, Send } from "lucide-react";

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
  onSave?: () => void;
  onSubmit?: () => void;
  result?: number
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
  showResult = false,
  onSave,
  onSubmit,
  result
}: QuizQuestionProps) => {
  const [localSelectedAnswer, setLocalSelectedAnswer] = useState<number | undefined>(selectedAnswer);
  const [hasAnswered, setHasAnswered] = useState(showResult);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, [question.id]);

  useEffect(() => {
    setLocalSelectedAnswer(selectedAnswer);
    setHasAnswered(showResult);
  }, [selectedAnswer, showResult]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (hasAnswered) return;
    
    setLocalSelectedAnswer(answerIndex);
    setHasAnswered(true);
    const isCorrect = answerIndex === question.correctAnswer;
    onAnswer(question.id, answerIndex, isCorrect);
  };

  const getProgress = result > 0 ? result : questionNumber
  const progress = (getProgress / totalQuestions) * 100;
  const isCorrectAnswer = hasAnswered && localSelectedAnswer === question.correctAnswer;

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      {/* Enhanced Progress Section */}
      <div className="mb-8 p-6 glass rounded-2xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Target className="h-5 w-5 text-primary" />
            </div>
            <div>
              <span className="text-lg font-bold text-foreground">
                Question {questionNumber}
              </span>
              <span className="text-muted-foreground ml-2">of {totalQuestions}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{Math.round(progress)}% Complete</span>
          </div>
        </div>
        
        {/* Enhanced Progress Bar */}
        <div className="relative">
          <div className="w-full bg-secondary/50 rounded-full h-4 overflow-hidden">
            <div 
              className="h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r from-primary via-accent to-primary"
              style={{ width: `${progress}%` }}
            >
              <div className="h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            </div>
          </div>
          {/* Progress indicator */}
          <div 
            className="absolute top-0 h-4 w-2 bg-white rounded-full shadow-lg transition-all duration-1000 ease-out"
            style={{ left: `${Math.max(progress - 1, 0)}%` }}
          />
        </div>
        
        {/* Question navigation dots */}
        <div className="flex justify-center mt-4 space-x-2">
          {Array.from({ length: totalQuestions }, (_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i + 1 === questionNumber
                  ? 'bg-primary scale-125'
                  : i + 1 < questionNumber
                  ? 'bg-success'
                  : 'bg-secondary'
              }`}
            />
          ))}
        </div>
      </div>

      <Card className={`p-8 shadow-2xl border-2 transition-all duration-500 ${isVisible ? 'animate-scale-in' : ''} ${hasAnswered ? (isCorrectAnswer ? 'border-success/30 shadow-success/10' : 'border-destructive/30 shadow-destructive/10') : 'border-border hover:border-primary/20'}`}>
        <h2 className="text-3xl font-bold mb-8 text-card-foreground leading-relaxed">
          {question.question}
        </h2>

        <div className="space-y-4 mb-8">
          {question.options.map((option, index) => {
            let buttonClasses = "w-full justify-start text-left h-auto p-6 whitespace-normal transition-all duration-300 hover:scale-[1.02] hover:shadow-lg";
            let icon = null;
            let isCorrect = false;
            let isWrong = false;

            if (hasAnswered) {
              if (index === question.correctAnswer) {
                isCorrect = true;Save
                buttonClasses += " bg-success/10 border-success/30 text-success-foreground hover:bg-success/20";
                icon = <CheckCircle className="h-6 w-6 text-success" />;
              } else if (index === localSelectedAnswer && index !== question.correctAnswer) {
                isWrong = true;
                buttonClasses += " bg-destructive/10 border-destructive/30 text-destructive-foreground hover:bg-destructive/20";
                icon = <XCircle className="h-6 w-6 text-destructive" />;
              } else {
                buttonClasses += " opacity-60";
              }
            } else {
              buttonClasses += " hover:bg-[#f9fafb] hover:border-primary/30";
              if (index === localSelectedAnswer) {
                buttonClasses += " bg-primary/10 border-primary/30";
              }
            }

            return (
              <Button
                key={index}
                variant="outline"
                className={buttonClasses}
                onClick={() => handleAnswerSelect(index)}
                disabled={hasAnswered}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      isCorrect ? 'bg-success text-success-foreground border-success' :
                      isWrong ? 'bg-destructive text-destructive-foreground border-destructive' :
                      'bg-muted border-muted-foreground text-muted-foreground'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="flex-1 text-black text-lg">{option}</span>
                  </div>
                  {icon && (
                    <div className="animate-scale-in">
                      {icon}
                    </div>
                  )}
                </div>
              </Button>
            );
          })}
        </div>

        {hasAnswered && question.explanation && (
          <div className="animate-slide-up bg-gradient-to-r from-muted/50 to-accent/5 p-6 rounded-xl mb-8 border border-border/50">
            <div className="flex items-center space-x-2 mb-3">
              <div className="p-1.5 bg-primary/10 rounded-lg">
                <CheckCircle className="h-5 w-5 text-primary" />
              </div>
              <h4 className="font-bold text-lg text-card-foreground">Explanation</h4>
            </div>
            <p className="text-muted-foreground leading-relaxed text-lg">{question.explanation}</p>
          </div>
        )}

        {/* Submit and Save buttons */}
        {(onSave || onSubmit) && (
          <div className="flex flex-col sm:flex-row justify-center sm:space-x-4 mb-6 p-4 bg-muted/20 rounded-xl border border-border/30">
            {onSave && (
              <Button
                variant="outline"
                onClick={onSave}
                className="flex mb-2 sm:mb-0 items-center space-x-2 px-6 py-3 hover:scale-105 transition-transform duration-200 hover:bg-accent/10"
                size="lg"
                disabled={result>0?false:true}
              >
                <Save className="h-5 w-5" />
                <span>Save & Exit</span>
              </Button>
            )}
            {onSubmit && (
              <Button
                onClick={onSubmit}
                className="flex mt-2 sm:mt-0 items-center space-x-2 px-6 py-3 hover:scale-105 transition-transform duration-200 shadow-lg"
                size="lg"
              >
                <Send className="h-5 w-5" />
                <span>Submit Quiz</span>
              </Button>
            )}
          </div>
        )}

        <div className="flex justify-between flex-wrap items-center">
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={!showPrevious}
            className="flex items-center space-x-2 px-6 py-3 hover:scale-105 transition-transform duration-200"
            size="lg"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Previous</span>
          </Button>

          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-1">Progress</div>
            <div className="text-lg font-bold text-primary">
              {questionNumber}/{totalQuestions}
            </div>
          </div>

          <Button
            onClick={onNext}
            disabled={!showNext || !hasAnswered}
            className="flex items-center space-x-2 px-6 py-3 hover:scale-105 transition-transform duration-200 shadow-lg"
            size="lg"
          >
            <span>Next</span>
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </Card>
    </div>
  );
};