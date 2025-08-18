import { useEffect, useState } from "react";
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
import { useFetch } from "@/api/useFetch";
import LoadingSpinner from "@/components/ui/spinner";
import MyindexedDB, { CONSTANTS } from "@/db/IndexDB";
import { useSelector } from "react-redux";

const Index = () => {
  const [userRole, setUserRole] = useState<"student" | "facilitator" | null>(
    null
  );
  const navigation = useNavigate();
  const [quizCategory, setQuizCategory] = useState<any[]>([]);
  const { fetchData, loading } = useFetch();
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const searchByCategory = [
    { type: "aml-fundamentals", name: "AML Fundamentals" },
    { type: "kyc-compliance", name: "KYC Compliance" },
    { type: "sanctions-screening", name: "Sanctions Screening" },
    { type: "data-analysis", name: "Data Analysis"}
  ];
  const { version } = useSelector((state: any) => state?.indexdb);
  const db = new MyindexedDB(CONSTANTS.Db_NAME, CONSTANTS.STORE_NAME, version);
  const [quizResult, setQuizResults] = useState<any[]>([]);

  const getQuizDataCategory = async (id: string) => {
    const description = searchByCategory.find((x) => x.type == id).name;
    try {
      const res = await fetchData({ method: "GET", url: `quizzes?type=${id}` });
      if (res.success) {
        setQuizCategory((prev) => [
          ...prev,
          { id, questions: res.data.totalDocs, description },
        ]);
        getQuizSavedData()
      }
    } catch (error) {
      if (error?.response) {
        setErrorDetails(error.response?.data?.message);
      } else setErrorDetails("Check your network connection");
    }
  };

  // get saved quiz
  const getQuizSavedData = () => {
    searchByCategory.forEach(async (item) => {
      const quizId = localStorage.getItem(item.type)
      if(quizId !== null ){
        const data: any = await db.getData(CONSTANTS.OBJECT_STORE, Number(quizId));
        if (data?.status == 200) {
          const { id, ...otherData } = data.data;
          setQuizResults(prev => {
            if(prev.findIndex(x => x.id == item.type) < 0) {
              prev.push({id: item.type, progress: otherData.results.length})
            }
            return prev
          });
        }
      }
    })
  };

  console.log('quizes -->', quizCategory)

  useEffect(() => {
    if (quizCategory.length < 1) {
      searchByCategory.forEach((element) => {
        getQuizDataCategory(element.type);
      });
    }
  }, [quizCategory]);

  // Show role selector if no role is selected
  if (!userRole) {
    return <RoleSelector onSelectRole={setUserRole} />;
  }

  console.log('result -->', quizResult)

  // Student dashboard - main categories view
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Header onClick={() => setUserRole(null)} />

      <div className="max-w-6xl mx-auto grow sm:px-6 py-8">
        {/* <div className="text-center mb-12">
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
        </div> */}

        <div className="glass rounded-3xl p-8 mb-12 titans-shadow border border-border/50">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Professional AML Training
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose your assessment module and begin your certification journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-primary/5 rounded-xl border border-primary/10">
              <div className="w-12 h-12 bg-primary/10 rounded-lg mx-auto flex items-center justify-center mb-3">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">
                150+ Questions
              </h3>
              <p className="text-muted-foreground">
                Comprehensive question bank
              </p>
            </div>
            <div className="text-center p-6 bg-secondary/5 rounded-xl border border-secondary/10">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg mx-auto flex items-center justify-center mb-3">
                <Target className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">
                Real-time Progress
              </h3>
              <p className="text-muted-foreground">
                Track your learning journey
              </p>
            </div>
            <div className="text-center p-6 bg-accent/5 rounded-xl border border-accent/10">
              <div className="w-12 h-12 bg-accent/10 rounded-lg mx-auto flex items-center justify-center mb-3">
                <Trophy className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">
                Certification
              </h3>
              <p className="text-muted-foreground">Professional recognition</p>
            </div>
          </div>

          {loading ? (
            <LoadingSpinner isVisible={true} className="py-14" width="80" />
          ) : errorDetails !== null && quizCategory.length < 1 ? (
            <p className="text-center font-thin">{errorDetails}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quizCategory.map((category) => (
                <QuizCard
                  key={category.id}
                  category={category}
                  onStart={(id) => navigation(`/quiz/${category.id}`)}
                  completedQuestions={quizResult.find((x:any) => x?.id === category.id)?.progress}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
