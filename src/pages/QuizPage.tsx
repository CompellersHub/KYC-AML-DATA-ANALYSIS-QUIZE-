import { QuizQuestion } from "@/components/QuizQuestion";
import { QuizResults } from "@/components/QuizResults";
import { Button } from "@/components/ui/button";
import { quizCategories, QuizCategory, QuizResult } from "@/data/quizData";
import MyindexedDB, { CONSTANTS } from "@/db/IndexDB";
import { ArrowLeft } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { removeKeyAsync, updateKeyAsync } from "@/redux/dbVersionReducer";
import { useFetch } from "@/api/useFetch";
import { useToast } from "@/hooks/use-toast";


const QuizPage = () => {
    const { id } = useParams();
    const quizId = localStorage.getItem(id)
    const { version, key } = useSelector((state: any) => state?.indexdb);
    const [currentCategory, setCurrentCategory] = useState<QuizCategory | null>(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
    const [showResults, setShowResults] = useState(false);
    const db = new MyindexedDB(CONSTANTS.Db_NAME, CONSTANTS.STORE_NAME, version)
    const dispatch: any = useDispatch()
    const { fetchData, loading } = useFetch()
    const { toast } = useToast()

    const navigation = useNavigate()

    const handleStartQuiz = () => {
        const category = quizCategories.find(cat => cat.id === id);
        if(quizId){
            localStorage.removeItem(id)
            dispatch(removeKeyAsync(id))
            db.deleteData(CONSTANTS.OBJECT_STORE, Number(quizId))
        }
        console.log('category --->', category)
        setCurrentCategory(category || null);
        setCurrentQuestionIndex(0);
        setQuizResults([]);
        setShowResults(false);
    };

    const getData = async () => {
        if (quizId !== null) {
            const data: any = await db.getData(CONSTANTS.OBJECT_STORE, Number(quizId))
            const categoryId = id
            if (data?.status == 200) {
                const { id, ...otherData } = data.data
                console.log('----->', otherData, id)
                if (otherData.category.id == categoryId) {
                    setCurrentCategory(otherData.category)
                    setQuizResults(otherData.results)
                    setCurrentQuestionIndex(otherData.results.length)
                    dispatch(updateKeyAsync({ key: categoryId, id }))
                }
            }
        } else handleStartQuiz()
    }

    useEffect(() => {
        if (id) {
            getData()
        }
    }, [id])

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


    const getCurrentQuestionResult = (): QuizResult | undefined => {
        if (!currentCategory) return undefined;
        const currentQuestion = currentCategory.questions[currentQuestionIndex];
        return quizResults.find(result => result.questionId === currentQuestion.id);
    };
    const currentResult = getCurrentQuestionResult();
    const currentQuestion = currentCategory !== null && currentCategory.questions[currentQuestionIndex];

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

    const handleSaveQuiz = async () => {
        const quizCategoryId = id
        if (quizId == null) {
            const res: any = await db.addData({ category: currentCategory, results: quizResults }, CONSTANTS.OBJECT_STORE)
            const { id } = res
            localStorage.setItem(quizCategoryId, id)
            dispatch(updateKeyAsync({ key: quizCategoryId, id }))
            toast({
                    title: "Quiz Saved",
                    description: "Your quiz progress has been saved",
                });
        } else {
            await db.editData(CONSTANTS.OBJECT_STORE,
                { category: currentCategory, results: quizResults },
                Number(quizId)
            )
                            toast({
                    title: "Quiz Saved",
                    description: "Your quiz progress has been saved",
                });
        }
    }

    const handleSubmit = async () => {
        
    setShowResults(true)
        // try {
        //     const res = await fetchData({method: 'POST', url: ''})
        //     if(res.status){
        //         await db.deleteData(CONSTANTS.OBJECT_STORE, Number(quizId))
        //         localStorage.remove(id)
        //         dispatch(removeKeyAsync(id))
        //     }
        // } catch (error) {


        //     if (error.response) {
        //         toast({
        //             title: "Error",
        //             description: "Error sending result",
        //         });
        //     }
        // }
    }

    // Show quiz results
    if (showResults && currentCategory) {
        return (
            <div className="min-h-screen bg-background py-8 px-4">
                <QuizResults
                    categoryName={currentCategory.name}
                    results={quizResults}
                    totalQuestions={currentCategory.questions.length}
                    onRestart={() => handleStartQuiz()}
                    onBackToHome={() => navigation(-1)}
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
                        onClick={() => navigation(-1)}
                        className="flex items-center space-x-2 px-6 py-3 hover:scale-105 transition-transform duration-200"
                        size="lg"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        <span className="max-[424px]:hidden">Back to Categories</span>
                    </Button>

                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-foreground mb-1">{currentCategory !== null && currentCategory.name}</h1>
                        <p className="text-muted-foreground">Assessment in Progress</p>
                    </div>

                    {/* <Button
                        variant="outline"
                        onClick={() => navigation('/')}
                        className="flex items-center space-x-2"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Switch Role</span>
                    </Button> */}
                </div>
            </div>

            {currentCategory !== null && <QuizQuestion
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
                onSave={handleSaveQuiz}
                onSubmit={handleSubmit}
                result={quizResults.length}
            />}
        </div>
    )
}

export default QuizPage