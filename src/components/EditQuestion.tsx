import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import LoadingSpinner from "./ui/spinner";

interface QuestionProps {
    isOpen?: boolean,
    onClose?: () => void,
    modalSize?: any,
    disableInput?: boolean,
    questions?: any,
    setQuestions?: React.Dispatch<any>,
    onSubmit?: () => void,
    isSubmit?: boolean,
    modalTitle?: string,
    editQuestionIndex?: number | string
}

export const EditQuestion = ({
    isOpen,
    onClose,
    modalSize = "2xl",
    disableInput, questions, setQuestions,
    onSubmit,
    isSubmit,
    modalTitle,
    editQuestionIndex

}: QuestionProps) => {
    const [option, setOption] = useState<string>(null);
    const [optionType, setOptionType] = useState<'single' | 'multiple'>('single')
    const [queAnswer, setQueAnswer] = useState<any[]>([questions?.docs[editQuestionIndex]?.correctAnswer])
    const optionInput = useRef(null);

    const handleOnChange = (event) => {
        const { value, name } = event.target;
        setQuestions((prev) => {
            prev.docs[editQuestionIndex] = {
                ...prev.docs[editQuestionIndex],
                [name]: value,
            };
            return prev;
        });
    };

    const handleChooseAnswer = (event) => {
        const { value } = event.target
        const isEqual = questions?.docs[editQuestionIndex]?.correctAnswer == value
        if (optionType == 'single') {
            if (!isEqual) {
                setQuestions(prev => {
                    prev.docs[editQuestionIndex] = { ...prev.docs[editQuestionIndex], correctAnswer: value }
                    return prev
                })
                console.log('new value',questions.docs[editQuestionIndex])
                setQueAnswer([value])
                return
            }
            setQuestions(prev => {
                prev.docs[editQuestionIndex] = { ...prev.docs[editQuestionIndex], correctAnswer: '' }
                return prev
            })
            console.log('old value',questions.docs[editQuestionIndex])
            setQueAnswer([])
            return
        }
        const index = queAnswer.indexOf(value.toString())
        setQueAnswer(prev => {
            prev = index > -1 ? prev.filter(x => x !== value.toString()) : [...prev, value.toString()];
            setQuestions(prevd => {
                prevd.docs[editQuestionIndex] = { ...prevd.docs[editQuestionIndex], correctAnswer: prev }
                return prevd
            })
            return prev
        })
    }

    function handleAddOption() {
        if (option == null) return
        setQuestions((prev: any) => {
            prev.docs[editQuestionIndex].options = [...prev.docs[editQuestionIndex].options, option];
            return prev;
        })
        optionInput.current.value = "";
        optionInput.current.focus()
        setOption(null)
    }

    return (
        <Modal title={modalTitle} isOpen={isOpen} onClose={() => {
            onClose()
        }} size={modalSize}>
            <>
                <div className="p-2 flex flex-col flex-1 text-wrap">
                    <label className="text-gray-500">Question</label>
                    <input
                        disabled={isSubmit}
                        name="question"
                        className="w-full text-gray-500 mt-3 min-h-10 border rounded-md px-3 focus:outline-none"
                        onChange={handleOnChange}
                        defaultValue={questions?.docs[editQuestionIndex]?.question}
                    />
                </div>

                <div className="p-2 flex flex-col flex-1 text-wrap">
                    <label className="text-gray-500">Explanation</label>
                    <textarea
                        disabled={isSubmit}
                        name="explanation"
                        className="w-full text-gray-500 mt-3 py-2 border rounded-md px-3 focus:outline-none"
                        onChange={handleOnChange}
                        defaultValue={questions?.docs[editQuestionIndex]?.explanation}
                    />
                </div>

                <div className="p-2 flex-col flex">
                    <label>Options</label>
                    <div className="flex flex-row mt-3 justify-between items-center space-x-3">
                        <input
                            disabled={isSubmit}
                            className="w-[80%] min-[376px]:grow text-gray-500 min-h-10 text-wrap border rounded-md px-3 focus:outline-none"
                            onChange={(event) => setOption(event.target.value)}
                            ref={optionInput}
                        />
                        <Button onClick={handleAddOption} className=" mb-0">
                            <Plus />
                        </Button>
                    </div>
                    {questions?.docs[editQuestionIndex]?.options &&
                        Object.entries(questions?.docs[editQuestionIndex]?.options).map((value: any, index) => (
                            <input
                                className="mt-2 px-2 border rounded-md text-gray-500 focus:outline-none min-h-10"
                                key={index}
                                defaultValue={value.slice(1)}
                                onChange={(event) =>
                                    setQuestions((prev: any) => {
                                        prev.docs[editQuestionIndex].options[index] =
                                            event.target.value;
                                        return prev;
                                    })
                                }
                            />
                        ))}
                </div>

                <div className=" py-2 flex-row flex items-center gap-2">
                    <label className="text-gray-500">Change answer type:</label>
                    <select
                        onChange={(event: React.ChangeEvent<any>) => setOptionType(event.target.value)}
                        className="text-gray-500 min-h-10 text-wrap border rounded-md px-3 focus:outline-none"
                    >
                        <option value="single">Single</option>
                        <option value="multiple">Multiple</option>
                    </select>
                </div>

                <div className="p-2 flex-col flex">
                    <label className="text-gray-500">Answer</label>
                    <span className="text-xs text-gray-500">Select {optionType} answer for this question</span>
                    <div className="flex flex-col gap-3">
                        {questions?.docs[editQuestionIndex] && Object.entries(questions?.docs[editQuestionIndex]?.options).map((option: any, index: number) => <div key={index} className="flex flex-row items-start gap-2">
                            <div className={`relative w-[40px] h-[40px] ${questions?.docs[editQuestionIndex]?.correctAnswer == index.toString() || queAnswer.includes(index) ? "bg-white border" : "bg-blue-950"} rounded`}>
                                <input
                                    disabled={isSubmit}
                                    checked={!queAnswer.includes(index) ? false : true}
                                    className="absolute h-full w-full opacity-0"
                                    type="checkbox" name="correctAnswer"
                                    onChange={handleChooseAnswer}
                                    value={index}
                                />
                            </div>
                            <label className="w-[80%]">{option.slice(1)}</label>
                        </div>)}
                    </div>
                </div>

                <div className="space-y-2 flex justify-center items-center">
                    <Button
                        onClick={onSubmit}
                        disabled={isSubmit}
                        variant="outline"
                        size="sm"
                        className="lg:w-1/2 w-[200px] bg-blue-400 text-white hover:bg-blue-400 mt-5"
                    >
                        {isSubmit ? (
                            <LoadingSpinner width="15" isVisible={isSubmit} />
                        ) : (
                            "Submit"
                        )}
                    </Button>
                </div>
            </>
        </Modal>
    );
};
