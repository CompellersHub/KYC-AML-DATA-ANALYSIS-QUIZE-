import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    BookOpen,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { QuizQuestion } from "@/components/QuizQuestion";
import { Question, quizCategories } from "@/data/quizData";
import { Dialog } from "@/components/ui/dialog";
import Modal from "@/components/Modal";

const EditCourseQuestions = () => {
    const { id } = useParams();
    const navigate = useNavigate()
    const [editQuestionIndex, setEditQuestionIndex] = useState<string>()
    const [questions, setQuestions] = useState<Question[]>(quizCategories.find(x => x.id == id).questions)
    const [modalOpen, setModalOpen] = useState(false);


    useEffect(() => {
        if (editQuestionIndex) {
            setModalOpen(true)
        }
    }, [editQuestionIndex])

    const handleOnChange = (event) => {
        const { value, name } = event.target

        setQuestions(prev => {
            prev[editQuestionIndex] = { ...prev[editQuestionIndex], [name]: value }
            return prev
        })
    }

    const handleSubmit = () => {

    }


    return (
        <div className="py-4 flex flex-col flex-1 justify-center items-center">
            <div className="border-b bg-card/80 w-full backdrop-blur-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-end">
                        <Button onClick={handleSubmit} variant="outline" size="sm" className="w-fit bg-blue-400 text-white hover:bg-blue-400 px-5">
                            Submit
                        </Button>
                    </div>
                </div>
            </div>
            <Modal
                isOpen={modalOpen}
                onClose={() => { setModalOpen(false); setEditQuestionIndex(undefined) }}
                size="2xl"
            >
                <>
                    <div className="p-2 flex flex-col flex-1 text-wrap">
                        <label className="text-gray-500">Question</label>
                        <input
                            name="question"
                            className="w-full text-gray-500 mt-3 min-h-10 border rounded-md px-3 focus:outline-none"
                            defaultValue={questions[editQuestionIndex]?.question}
                            onChange={handleOnChange}
                        />
                    </div>

                    <div className="p-2 flex flex-col flex-1 text-wrap">
                        <label className="text-gray-500">Explanation</label>
                        <textarea
                            name="explanation"
                            className="w-full text-gray-500 mt-3 py-2 border rounded-md px-3 focus:outline-none"
                            defaultValue={questions[editQuestionIndex]?.explanation}
                            onChange={handleOnChange}
                        />
                    </div>

                    <div className="p-2 flex-col flex">
                        <label className="text-gray-500">Answer</label>
                        <select
                            name="correctAnswer"
                            onChange={handleOnChange}
                            className="w-[100px] text-gray-500 mt-3 min-h-10 text-wrap border rounded-md px-3 focus:outline-none"
                            defaultValue={questions[editQuestionIndex]?.correctAnswer}
                        >
                            <option value="0">A</option>
                            <option value="1">B</option>
                            <option value="2">C</option>
                            <option value="3">D</option>
                        </select>
                    </div>

                    <div className="p-2 flex-col flex">
                        <label>Options</label>
                        {
                            questions[editQuestionIndex] &&
                            Object.entries(questions[editQuestionIndex]?.options).map(([key, value]: any, index) =>
                                <input
                                    key={index}
                                    className="w-full text-gray-500 mt-3 min-h-10 text-wrap border rounded-md px-3 focus:outline-none"
                                    defaultValue={value}
                                    onChange={(event) => setQuestions(prev => {
                                        prev[editQuestionIndex].options[index] = event.target.value
                                        return prev
                                    })}
                                />
                            )
                        }
                    </div>

                    <div className="space-y-2 flex justify-center items-center">
                        <Button onClick={handleSubmit} variant="outline" size="sm" className="lg:w-1/2 w-[200px] bg-blue-400 text-white hover:bg-blue-400 mt-5">
                            Done
                        </Button>
                    </div>
                </>
            </Modal>
            <div className="p-4">
                {questions.map((item, index) => (
                    <Card className="border-primary/20 my-3">
                        <CardHeader>
                            <CardTitle className="text-lg">{item.question}</CardTitle>
                            <div className="flex flex-col justify-start">
                                {item.options.map((ans: any, index: number) => (
                                    <div className="flex justify-start space-x-3 items-center">
                                        <p>{String.fromCharCode(65 + index)}</p>
                                        <CardDescription>{ans}</CardDescription>
                                    </div>
                                ))}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <CardDescription>{item.explanation}</CardDescription>
                        </CardContent>
                        <CardContent>
                            <div className="space-y-2">
                                <Button onClick={() => setEditQuestionIndex(index.toString())} variant="outline" size="sm" className="w-full">
                                    Edit Questions
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}

export default EditCourseQuestions