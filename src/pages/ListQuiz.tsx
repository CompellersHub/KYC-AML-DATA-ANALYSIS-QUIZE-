import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { quizCategories, QuizCategory } from "@/data/quizData";
import { useFetch } from "@/api/useFetch";
import { useToast } from "@/hooks/use-toast";
import LoadingSpinner from "@/components/ui/spinner";
import Modal from "@/components/Modal";

const ListQuiz = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [quizCategory, setQuizCategory] = useState<any[]>([]);
  const { fetchData } = useFetch();
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const searchByCategory = [
    { type: "aml-fundamentals", name: "AML Fundamentals" },
    { type: "kyc-compliance", name: "KYC Compliance" },
    { type: "sanctions-screening", name: "Sanctions Screening" },
  ];

  const getQuizDataCategory = async (id: string) => {
    const description = searchByCategory.find((x) => x.type == id).name;
    try {
      const res = await fetchData({ method: "GET", url: `quizzes?type=${id}` });
      if (res.success) {
        setQuizCategory((prev) => [
          ...prev,
          { id, questions: res.data.totalDocs, description },
        ]);
      }
    } catch (error) {
      if (error?.response) {
        setErrorDetails(error.response?.data?.message);
      } else setErrorDetails("Check your network connection");
    }finally{
        setLoading(false)
    }
  };

  useEffect(() => {
    if (quizCategory.length < 1) {
      for (let i = 0; i < searchByCategory.length; i++) {
        const element = searchByCategory[i];
        getQuizDataCategory(element.type);
      }
    }
  }, [quizCategory]);

  return (
    <>
      <Card className="titans-shadow">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span>Content Management</span>
          </CardTitle>
          <CardDescription>Manage quiz content</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6 min-h-screen">
            {loading ? (
            <LoadingSpinner isVisible={loading} className="py-14" width="80" />
          ) : errorDetails !== null ? (
            <p className="text-center font-thin">{errorDetails}</p>
          ) :quizCategory.map((item: QuizCategory) => (
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg">{item.description}</CardTitle>
                  <CardDescription>
                    {item.questions} Questions Available
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Button
                      onClick={() => navigate(`/edit-quiz/${item.id}`)}
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      Edit Questions
                    </Button>
                    <Button variant="outline" size="sm" className="w-full">
                      View Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default ListQuiz;
