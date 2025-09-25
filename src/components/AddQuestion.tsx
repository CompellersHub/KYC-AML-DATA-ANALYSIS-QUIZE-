import { useRef, useState } from "react";
import Modal from "./Modal";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import LoadingSpinner from "./ui/spinner";

interface QuestionProps {
    isOpen?: boolean,
    onClose?: () => void,
    modalSize?: any,
    disableInput?: boolean,
    question?: any | null,
    setQuestion?: React.Dispatch<any>,
    onSubmit?: () => void,
    isSubmit?: boolean,
    modalTitle?: string,
}

export const AddNewQuestion = ({
    isOpen,
    onClose,
    modalSize = "2xl",
    disableInput, question, setQuestion,
    onSubmit,
    isSubmit,
    modalTitle,
}: QuestionProps) => {
    const [option, setOption] = useState<string>(null);
    const [optionType, setOptionType] = useState<'single' | 'multiple'>('single')
    const [queAnswer, setQueAnswer] = useState<any[]>([])
    const optionInput = useRef(null);

    const handleOnChange = (event) => {
        const { value, name } = event.target;
        setQuestion({ ...question, [name]: value });
    };

    const handleChooseAnswer = (event) => {
        const { value } = event.target
        const index = queAnswer.indexOf(value.toString())
        if (optionType == 'single' && queAnswer.length > 0) {
            if (index > -1) {
                setQueAnswer(prev => [])
            } else setQueAnswer(prev => {
                prev[index] = value.toString()
                return prev
            })
            setQuestion({ ...question, correctAnswer: queAnswer })
            return
        }

        setQueAnswer(prev => {
            prev = index > -1 ? prev.filter(x => x !== value.toString()) : [...prev, value.toString()];
            setQuestion({ ...question, "correctAnswer": prev })
            return prev
        })
    }

    function handleAddOption() {
        if (option == null) return
        let arrOptions = question?.options ? [...question?.options, option] : []
        if (!question?.options) {
            arrOptions.push(option)
        }
        setQuestion({ ...question, options: arrOptions });
        optionInput.current.value = "";
        optionInput.current.focus()
        setOption(null)
    }

    return (
        <Modal title={modalTitle} isOpen={isOpen} onClose={() => {
            onClose()
            setOption(null)
            setOptionType(null)
            setQueAnswer(null)
        }} size={modalSize}>
            <>
                <div className="p-2 flex flex-col flex-1 text-wrap">
                    <label className="text-gray-500">Question</label>
                    <input
                        disabled={isSubmit}
                        name="question"
                        className="w-full text-gray-500 mt-3 min-h-10 border rounded-md px-3 focus:outline-none"
                        onChange={handleOnChange}
                    />
                </div>

                <div className="p-2 flex flex-col flex-1 text-wrap">
                    <label className="text-gray-500">Explanation</label>
                    <textarea
                        disabled={isSubmit}
                        name="explanation"
                        className="w-full text-gray-500 mt-3 py-2 border rounded-md px-3 focus:outline-none"
                        onChange={handleOnChange}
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
                    {question?.options &&
                        question?.options.map((value, index) => (
                            <input
                                className="mt-2 px-2 border rounded-md text-gray-500 focus:outline-none min-h-10"
                                key={index}
                                defaultValue={value}
                                onChange={(event) =>
                                    setQuestion((prev) => {
                                        prev.options[index] = event.target.value;
                                        return prev;
                                    })
                                }
                            />
                        ))}
                </div>

                <div className=" py-2 flex-row flex items-center gap-2">
                    <label className="text-gray-500">Choose answer type:</label>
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
                    {question?.options && <span className="text-xs text-gray-500">Select {optionType} answer for this question</span>}
                    <div className="flex flex-col gap-3">
                        {question?.options && question?.options.map((option: any, index: number) => <div key={index} className="flex flex-row items-start gap-2">
                            <div className={`relative w-[40px] h-[40px] ${queAnswer.includes(index.toString()) ? "bg-white border" : "bg-blue-950"} rounded`}>
                                <input disabled={isSubmit} checked={!queAnswer.includes(index) && false} className="absolute h-full w-full opacity-0" type="checkbox" name="correctAnswer" onChange={handleChooseAnswer} value={index} />
                            </div>
                            <label className="w-[80%]">{option}</label>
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
