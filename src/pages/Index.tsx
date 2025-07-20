import { useState } from "react";
import { QuizCard } from "@/components/QuizCard";
import { QuizQuestion } from "@/components/QuizQuestion";
import { QuizResults } from "@/components/QuizResults";
import { quizCategories, Question } from "@/data/quizData";
import { Button } from "@/components/ui/button";
import { ArrowLeft, GraduationCap } from "lucide-react";

interface QuizResult {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
}

const Index = () => {
  const [currentCategory, setCurrentCategory] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [showResults, setShowResults] = useState(false);

  const selectedCategory = currentCategory 
    ? quizCategories.find(cat => cat.id === currentCategory)
    : null;

  const handleStartQuiz = (categoryId: string) => {
    setCurrentCategory(categoryId);
    setCurrentQuestionIndex(0);
    setQuizResults([]);
    setShowResults(false);
  };

  const handleBackToCategories = () => {
    setCurrentCategory(null);
    setCurrentQuestionIndex(0);
    setQuizResults([]);
    setShowResults(false);
  };

  const handleAnswer = (questionId: number, selectedAnswer: number, isCorrect: boolean) => {
    const existingResultIndex = quizResults.findIndex(result => result.questionId === questionId);
    const newResult = { questionId, selectedAnswer, isCorrect };
    
    if (existingResultIndex >= 0) {
      const updatedResults = [...quizResults];
      updatedResults[existingResultIndex] = newResult;
      setQuizResults(updatedResults);
    } else {
      setQuizResults([...quizResults, newResult]);
    }
  };

  const handleNext = () => {
    if (!selectedCategory) return;
    
    if (currentQuestionIndex < selectedCategory.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const getCurrentQuestionResult = () => {
    if (!selectedCategory) return undefined;
    const currentQuestion = selectedCategory.questions[currentQuestionIndex];
    return quizResults.find(result => result.questionId === currentQuestion.id);
  };

  if (showResults && selectedCategory) {
    return (
      <div className="min-h-screen bg-background py-8 px-4">
        <QuizResults
          categoryName={selectedCategory.name}
          results={quizResults}
          totalQuestions={selectedCategory.questions.length}
          onRestart={() => handleStartQuiz(selectedCategory.id)}
          onBackToHome={handleBackToCategories}
        />
      </div>
    );
  }

  if (currentCategory && selectedCategory) {
    const currentQuestion = selectedCategory.questions[currentQuestionIndex];
    const currentResult = getCurrentQuestionResult();

    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10 py-8 px-4">
        <div className="max-w-5xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-6">
            <Button
              variant="outline"
              onClick={handleBackToCategories}
              className="flex items-center space-x-2 px-6 py-3 hover:scale-105 transition-transform duration-200"
              size="lg"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Categories</span>
            </Button>
            
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground mb-1">{selectedCategory.name}</h1>
              <p className="text-muted-foreground">Assessment in Progress</p>
            </div>
            
            <div className="w-32" />
          </div>
        </div>
        
        <QuizQuestion
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={selectedCategory.questions.length}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onPrevious={handlePrevious}
          showPrevious={currentQuestionIndex > 0}
          showNext={true}
          selectedAnswer={currentResult?.selectedAnswer}
          showResult={!!currentResult}
          onSave={() => {
            // Save progress and return to categories
            setShowResults(false);
            setCurrentCategory(null);
            setCurrentQuestionIndex(0);
          }}
          onSubmit={() => {
            // Submit quiz and show results
            setShowResults(true);
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 gradient-primary rounded-full blur-lg opacity-30 animate-pulse"></div>
              <div className="relative p-6 bg-card rounded-full shadow-xl border">
                <GraduationCap className="h-16 w-16 text-primary" />
              </div>
            </div>
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Compliance Training Platform
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Master Anti-Money Laundering, Know Your Customer, and Sanctions compliance with our comprehensive assessment platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {quizCategories.map((category, index) => (
            <div 
              key={category.id} 
              className="animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <QuizCard
                category={category}
                onStart={handleStartQuiz}
                completedQuestions={0}
              />
            </div>
          ))}
        </div>

        <div className="text-center animate-fade-in">
          <div className="glass p-8 rounded-2xl shadow-xl border">
            <h2 className="text-3xl font-bold mb-6 text-card-foreground">Platform Overview</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Enhance your compliance expertise with our interactive training modules designed for financial professionals.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group">
                <div className="relative mb-4">
                  <div className="text-4xl font-bold gradient-primary bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">300</div>
                  <div className="absolute inset-0 gradient-primary rounded-full blur-xl opacity-20 scale-150"></div>
                </div>
                <p className="text-sm font-medium text-muted-foreground">Total Questions</p>
              </div>
              <div className="group">
                <div className="relative mb-4">
                  <div className="text-4xl font-bold gradient-primary bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">3</div>
                  <div className="absolute inset-0 gradient-primary rounded-full blur-xl opacity-20 scale-150"></div>
                </div>
                <p className="text-sm font-medium text-muted-foreground">Specialized Modules</p>
              </div>
              <div className="group">
                <div className="relative mb-4">
                  <div className="text-4xl font-bold gradient-primary bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">∞</div>
                  <div className="absolute inset-0 gradient-primary rounded-full blur-xl opacity-20 scale-150"></div>
                </div>
                <p className="text-sm font-medium text-muted-foreground">Practice Attempts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
