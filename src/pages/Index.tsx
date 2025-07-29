import { useState } from "react";
import { QuizCard } from "@/components/QuizCard";
import { QuizQuestion } from "@/components/QuizQuestion";
import { QuizResults } from "@/components/QuizResults";
import { RoleSelector } from "@/components/RoleSelector";
import { FacilitatorDashboard } from "@/components/FacilitatorDashboard";
import { quizCategories, QuizCategory } from "@/data/quizData";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Target, Trophy } from "lucide-react";

interface QuizResult {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
}

const Index = () => {
  const [userRole, setUserRole] = useState<'student' | 'facilitator' | null>(null);
  const [currentCategory, setCurrentCategory] = useState<QuizCategory | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleStartQuiz = (categoryId: string) => {
    const category = quizCategories.find(cat => cat.id === categoryId);
    setCurrentCategory(category || null);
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
    if (!currentCategory) return;
    
    if (currentQuestionIndex < currentCategory.questions.length - 1) {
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

  // Show role selector if no role is selected
  if (!userRole) {
    return <RoleSelector onSelectRole={setUserRole} />;
  }

  // Show facilitator dashboard
  if (userRole === 'facilitator') {
    return <FacilitatorDashboard />;
  }

  const getCurrentQuestionResult = (): QuizResult | undefined => {
    if (!currentCategory) return undefined;
    const currentQuestion = currentCategory.questions[currentQuestionIndex];
    return quizResults.find(result => result.questionId === currentQuestion.id);
  };

  // Show quiz results
  if (showResults && currentCategory) {
    return (
      <div className="min-h-screen bg-background py-8 px-4">
        <QuizResults
          categoryName={currentCategory.name}
          results={quizResults}
          totalQuestions={currentCategory.questions.length}
          onRestart={() => handleStartQuiz(currentCategory.id)}
          onBackToHome={handleBackToCategories}
        />
      </div>
    );
  }

  // Show quiz question
  if (currentCategory) {
    const currentQuestion = currentCategory.questions[currentQuestionIndex];
    const currentResult = getCurrentQuestionResult();

    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 py-8 px-4">
        <div className="max-w-5xl mx-auto mb-8">
          <div className="flex flex-wrap items-center justify-between mb-6">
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
              <h1 className="text-2xl font-bold text-foreground mb-1">{currentCategory.name}</h1>
              <p className="text-muted-foreground">Assessment in Progress</p>
            </div>
            
            <Button 
              variant="outline"
              onClick={() => setUserRole(null)}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Switch Role</span>
            </Button>
          </div>
        </div>
        
        <QuizQuestion
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={currentCategory.questions.length}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onPrevious={handlePrevious}
          showPrevious={currentQuestionIndex > 0}
          showNext={true}
          selectedAnswer={currentResult?.selectedAnswer}
          showResult={!!currentResult}
          onSave={() => {
            setShowResults(false);
            setCurrentCategory(null);
            setCurrentQuestionIndex(0);
            setUserRole(null);
          }}
          onSubmit={() => {
            setShowResults(true);
          }}
        />
      </div>
    );
  }

  // Student dashboard - main categories view
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold titans-gradient bg-clip-text text-transparent">
                Titans Careers
              </h1>
              <p className="text-muted-foreground">AML Training & Certification Platform</p>
            </div>
            <Button 
              variant="outline"
              onClick={() => setUserRole(null)}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Switch Role</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="text-center mb-12">
          <div className="mb-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto flex items-center justify-center mb-4 titans-shadow">
              <Target className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              AML Assessment Platform
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Master Anti-Money Laundering compliance with our comprehensive training modules
            </p>
          </div>
        </div>

        <div className="glass rounded-3xl p-8 mb-12 titans-shadow border border-border/50">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Professional AML Training</h2>
            <p className="text-lg text-muted-foreground">Choose your assessment module and begin your certification journey</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-primary/5 rounded-xl border border-primary/10">
              <div className="w-12 h-12 bg-primary/10 rounded-lg mx-auto flex items-center justify-center mb-3">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">300+ Questions</h3>
              <p className="text-muted-foreground">Comprehensive question bank</p>
            </div>
            <div className="text-center p-6 bg-secondary/5 rounded-xl border border-secondary/10">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg mx-auto flex items-center justify-center mb-3">
                <Target className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">Real-time Progress</h3>
              <p className="text-muted-foreground">Track your learning journey</p>
            </div>
            <div className="text-center p-6 bg-accent/5 rounded-xl border border-accent/10">
              <div className="w-12 h-12 bg-accent/10 rounded-lg mx-auto flex items-center justify-center mb-3">
                <Trophy className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">Certification</h3>
              <p className="text-muted-foreground">Professional recognition</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizCategories.map((category) => (
              <QuizCard
                key={category.id}
                category={category}
                onStart={handleStartQuiz}
                completedQuestions={0}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;