import { QuizQuestion } from "@/components/QuizQuestion";
import { QuizResults } from "@/components/QuizResults";
import { Button } from "@/components/ui/button";
import { quizCategories, QuizCategory, QuizResult } from "@/data/quizData";
import MyindexedDB, { CONSTANTS } from "@/db/IndexDB";
import { ArrowLeft } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeKeyAsync, updateStoreKey } from "@/redux/dbVersionReducer";
import { useFetch } from "@/api/useFetch";
import { useToast } from "@/hooks/use-toast";
import LoadingSpinner from "@/components/ui/spinner";
import Modal from "@/components/Modal";

const QuizPage = () => {
  const { id } = useParams();
  const quizId = localStorage.getItem(id);
  let startAt = new Date();
  const { version, key } = useSelector((state: any) => state?.indexdb);
  const [currentCategory, setCurrentCategory] = useState<
    QuizCategory | null | any
  >(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const db = new MyindexedDB(CONSTANTS.Db_NAME, CONSTANTS.STORE_NAME, version);
  const dispatch: any = useDispatch();
  const { fetchData } = useFetch();
  const [loading,setLoading] = useState(true)
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isNextPageFetched, setNextPageFetched] = useState(false);

  const fetchQuizQuestions = async () => {
    // for restart purpose clear saved quiz data
    if (quizId) {
      localStorage.removeItem(id);
      dispatch(removeKeyAsync(id));
      db.deleteData(CONSTANTS.OBJECT_STORE, Number(quizId));
    }
    if (quizResults.length > 0) {
      setCurrentQuestionIndex(0);
      setQuizResults([]);
      setShowResults(false);
      return;
    }

    try {
      const res = await fetchData({ method: "GET", url: `quizzes?type=${id}` });
      if (res.success) {
        setCurrentCategory(res.data);
      }
    } catch (error) {
      if (error?.response) {
        setErrorDetails(error.response?.data?.message);
      } else setErrorDetails("Check your network connection");
    }finally{
        setLoading(false)
    }
  };

  // get saved quiz
  const getQuizSavedData = async () => {
    if (quizId !== null) {
      const data: any = await db.getData(
        CONSTANTS.OBJECT_STORE,
        Number(quizId)
      );
      const categoryId = id;
      if (data?.status == 200) {
        const { id, ...otherData } = data.data;
        setLoading(false)
        // if (otherData.category.id == categoryId) {
        startAt = otherData.startAt
        setCurrentCategory(otherData.category);
        setQuizResults(otherData.results);
        setCurrentQuestionIndex(otherData.results.length);
        dispatch(updateStoreKey({ key: categoryId, id }));
        // }
        return
      }
      localStorage.removeItem(categoryId)
      fetchQuizQuestions()
    } else fetchQuizQuestions();
  };
  let count = 0
  useEffect(() => {
    if (id) {
      count =+1
      getQuizSavedData();
    }
  }, [id]);
  console.log('rerendring, count --->', count)

  const handleNext = async () => {
    if (!currentCategory) return;

    if (currentQuestionIndex < currentCategory.totalDocs) {
      console.log(
        "difference -->",
        currentCategory.docs.length - 1 - currentQuestionIndex == 2,
        currentCategory.docs.length - 1 - currentQuestionIndex
      );

      if (
        currentCategory.docs.length - 1 - currentQuestionIndex <= 2 &&
        !isNextPageFetched
      ) {
        try {
          const res = await fetchData({
            method: "GET",
            url: `quizzes?type=${id}&page=${currentCategory.nextPage}`,
          });
          if (res.success) {
            // console.log('quiz--->', [...currentCategory.docs, ...res.data.docs])
            setCurrentCategory({
              ...currentCategory,
              docs: [...currentCategory.docs].concat(res.data.docs),
              page: res.data.page,
              hasPrevPage: res.data.hasPrevPage,
              hasNextPage: res.data.hasNextPage,
              prevPage: res.data.prevPage,
              nextPage: res.data.nextPage,
            });
            setNextPageFetched(true);
          }
        } catch (error) {
          console.log(JSON.stringify(error, null, 2));
          setNextPageFetched(false);
          toast({
            title: "Error",
            description: "Unable to load more questions at this time",
            variant: "destructive",
          });
        }

        return;
      }
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      // by setting to false makes consistent request for next page
      setNextPageFetched(false);
    } else {
      setShowResults(true);
    }
  };

  console.log("current question length -->", currentCategory);

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const getCurrentQuestionResult = (): QuizResult | undefined => {
    if (!currentCategory) return undefined;
    const currentQuestion = currentCategory.docs[currentQuestionIndex];
    return quizResults.find(
      (result) => result.questionId === currentQuestion.id
    );
  };
  const currentResult = getCurrentQuestionResult();
  const currentQuestion =
    currentCategory !== null && currentCategory.docs[currentQuestionIndex];

  const handleAnswer = (
    questionId: number,
    selectedAnswer: number,
    isCorrect: boolean
  ) => {
    const existingResultIndex = quizResults.findIndex(
      (result) => result.questionId === questionId
    );
    const newResult = { questionId, selectedAnswer, isCorrect };

    if (existingResultIndex >= 0) {
      const updatedResults = [...quizResults];
      updatedResults[existingResultIndex] = newResult;
      setQuizResults(updatedResults);
    } else {
      setQuizResults([...quizResults, newResult]);
    }
  };

  const handleSaveQuiz = async () => {
    const quizCategoryId = id;
    if (quizId == null) {
      const res: any = await db.addData(
        { category: currentCategory, results: quizResults, startAt },
        CONSTANTS.OBJECT_STORE
      );
      const { id } = res;
      localStorage.setItem(quizCategoryId, id);
      dispatch(updateStoreKey({ key: quizCategoryId, id }));
      toast({
        title: "Quiz Saved",
        description: "Your quiz progress has been saved",
      });
    } else {
      await db.editData(
        CONSTANTS.OBJECT_STORE,
        { category: currentCategory, results: quizResults },
        Number(quizId)
      );
      toast({
        title: "Quiz Saved",
        description: "Your quiz progress has been saved",
      });
    }
    navigate(-1);
  };

  //   console.log('results --->', currentCategory)

  const [isSubmit, setIsSubmit] = useState(false);
  const handleSubmit = async () => {
    if(quizResults.length<1)return
    setIsSubmit(true);
    const scorePerQuestion = 100 / currentCategory.totalDocs;
    const score =
      quizResults.filter((x) => x.isCorrect).length * scorePerQuestion;
    const completedAt = new Date();
    const requestObject = {
      completedAt,
      score: Math.min(Math.round(score), 100),
      student: "688cae37da6c33438d146ace",
      startAt,
      questionType: id,
    };

    try {
      const res = await fetchData({
        method: "POST",
        url: "enrollment",
        data: requestObject,
      });
      if (res.success) {
        if(quizId !== null){
          const delReq = await db.deleteData(CONSTANTS.OBJECT_STORE, Number(quizId));
          console.log('response -->', delReq)
          localStorage.remove(id);
          dispatch(removeKeyAsync(id));
        }
        setShowResults(true);
      }
      toast({
        title: "Success",
        description: "Test submitted successfull",
      });
    } catch (error) {
      if (error.response) {
        const isErrors = error.response?.errors;
        if (isErrors) {
          isErrors.map((err) => {
            return toast({
              title: error.response?.message,
              description: err.message[0],
              variant: "destructive",
            });
          });
          return
        }
        toast({
              title: "Error",
              description: error.response?.data?.message,
              variant: "destructive",
            });
      } else
        toast({
          title: "Network Error",
          description: "Check your network connection",
          variant: "destructive",
        });
    } finally {
      setIsSubmit(false);
    }
  };

  // Show quiz results
  if (showResults && currentCategory) {
    return (
      <div className="min-h-screen bg-background py-8 px-4">
        <QuizResults
          categoryName={currentCategory.name}
          results={quizResults}
          totalQuestions={currentCategory.docs.length}
          onRestart={() => fetchQuizQuestions()}
          onBackToHome={() => navigate(-1)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 py-8 px-4">
      <div className="max-w-5xl mx-auto mb-8">
        <div className="flex flex-wrap items-center justify-between mb-6">
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 px-6 py-3 hover:scale-105 transition-transform duration-200"
            size="lg"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="max-[424px]:hidden">Back to Categories</span>
          </Button>

          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-1">
              {currentCategory !== null && currentCategory.name}
            </h1>
            <p className="text-muted-foreground">Assessment in Progress</p>
          </div>

          {/* <Button
                        variant="outline"
                        onClick={() => navigate('/')}
                        className="flex items-center space-x-2"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Switch Role</span>
                    </Button> */}
        </div>
      </div>

      {loading ? (
        <LoadingSpinner isVisible={loading} width="40" />
      ) : errorDetails !== null ? (
        <p className="text-center">{errorDetails}</p>
      ) : (
        currentCategory !== null && (
          <QuizQuestion
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={currentCategory.totalDocs}
            onAnswer={handleAnswer}
            onNext={handleNext}
            onPrevious={handlePrevious}
            showPrevious={currentQuestionIndex > 0}
            showNext={true}
            selectedAnswer={currentResult?.selectedAnswer}
            showResult={!!currentResult}
            onSave={handleSaveQuiz}
            onSubmit={handleSubmit}
            result={quizResults.length}
          />
        )
      )}

      <Modal isOpen={isSubmit} isNotModal={true} onClose={() => {}}>
        <div className="flex flex-1 h-screen justify-center items-center border">
            <LoadingSpinner color="#00bad6" isVisible={isSubmit}/>
        </div>
      </Modal>
    </div>
  );
};

export default QuizPage;
