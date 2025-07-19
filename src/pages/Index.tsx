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
      <div className="min-h-screen bg-background py-8 px-4">
        <div className="max-w-4xl mx-auto mb-6">
          <Button
            variant="outline"
            onClick={handleBackToCategories}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Categories</span>
          </Button>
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
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-primary/10 rounded-full">
              <GraduationCap className="h-16 w-16 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4 text-foreground">
            Compliance Training Platform
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Test your knowledge in Anti-Money Laundering, Know Your Customer, and Sanctions compliance. 
            Choose a category below to begin your assessment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quizCategories.map((category) => (
            <QuizCard
              key={category.id}
              category={category}
              onStart={handleStartQuiz}
              completedQuestions={0}
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-card p-8 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-4 text-card-foreground">About This Platform</h2>
            <p className="text-muted-foreground mb-4">
              This platform provides comprehensive training and assessment tools for financial compliance professionals. 
              Each quiz covers essential topics and regulations that are critical for maintaining compliance standards.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">15</div>
                <p className="text-sm text-muted-foreground">Total Questions (Demo)</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">3</div>
                <p className="text-sm text-muted-foreground">Categories Available</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">∞</div>
                <p className="text-sm text-muted-foreground">Retakes Allowed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
