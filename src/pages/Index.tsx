import { useState } from "react";
import { QuizCard } from "@/components/QuizCard";
import { QuizQuestion } from "@/components/QuizQuestion";
import { QuizResults } from "@/components/QuizResults";
import { RoleSelector } from "@/components/RoleSelector";
import { FacilitatorDashboard } from "@/components/FacilitatorDashboard";
import { quizCategories, QuizCategory } from "@/data/quizData";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Target, Trophy } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";

interface QuizResult {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
}

const Index = () => {
  const [userRole, setUserRole] = useState<'student' | 'facilitator' | null>(null);
  const navigation = useNavigate()

  // Show role selector if no role is selected
  if (!userRole) {
    return <RoleSelector onSelectRole={setUserRole} />;
  }

  // Show facilitator dashboard
  if (userRole === 'facilitator') {
    return <FacilitatorDashboard />;
  }

  // Student dashboard - main categories view
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Header onClick={() => setUserRole(null)}/>

      <div className="max-w-6xl mx-auto sm:px-6 py-8">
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
                onStart={(id) => navigation(`/quiz/${id}`) }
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