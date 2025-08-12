import { useEffect, useRef, useState } from "react";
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
import { ArrowLeft, ArrowRight, BookOpen, Plus, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Modal from "@/components/Modal";
import { useFetch } from "@/api/useFetch";
import LoadingSpinner from "@/components/ui/spinner";

const EditCourseQuestions = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchData } = useFetch();
  const { toast } = useToast();
  const [editQuestionIndex, setEditQuestionIndex] = useState<string | number>();
  const [questions, setQuestions] = useState<any | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isAddQuestion, setIsAddQuestion] = useState(false);
  const [isfetchingNextPage, setisFetchingNextPage] = useState(false);
  const [isSubmit, setIsSubmit] = useState(false);
  const [newQuestion, setNewQuestion] = useState<any|null>(null);
  const [isAddingQuestion,setIsAddingQuestion] = useState(false)
  const [option, setOption] = useState<string>(null);
  const [deleteOpen,setDeleteOpen] = useState(false)
  const optionInput = useRef(null);
  const [isChangeSuccess,setIsChangeSuccessful] = useState<boolean|null>(null)

  const fetchQuizQuestions = async () => {
    try {
      const res = await fetchData({ method: "GET", url: `quizzes?type=${id}` });
      if (res.success) {
        setQuestions(res.data);
      }
    } catch (error) {
      if (error?.response) {
        setErrorDetails(error.response?.data?.message);
      } else setErrorDetails("Check your network connection");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if(isChangeSuccess == null || isChangeSuccess){
    fetchQuizQuestions();}
  }, [isChangeSuccess]);

  useEffect(() => {
    if (editQuestionIndex) {
      setModalOpen(true);
    }
  }, [editQuestionIndex]);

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

  const handleAddNewQuestion = (event) => {
    const { value, name } = event.target;
    setNewQuestion({ ...newQuestion, [name]: value });
  };

  const handleNext = async () => {
    if (questions.page == questions.totalPages) return;

    if (questions.page < questions.totalPages) {
      setisFetchingNextPage(true);
      try {
        const res = await fetchData({
          method: "GET",
          url: `quizzes?type=${id}&page=${questions.nextPage}`,
        });
        if (res.success) {
          // console.log('quiz--->', [...currentCategory.docs, ...res.data.docs])
          setQuestions({
            ...questions,
            docs: [...questions.docs].concat(res.data.docs),
            page: res.data.page,
            hasPrevPage: res.data.hasPrevPage,
            hasNextPage: res.data.hasNextPage,
            prevPage: res.data.prevPage,
            nextPage: res.data.nextPage,
          });
          setCurrentPage(res.data.page);
        }
      } catch (error) {
        console.log(JSON.stringify(error, null, 2));
        toast({
          title: "Error",
          description: "Unable to load more questions at this time",
          variant: "destructive",
        });
      } finally {
        setisFetchingNextPage(false);
      }
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmit(true);
    const { id, _id, createdAt, updatedAt, quizId, __v, ...data } =
      questions?.docs[editQuestionIndex];
    try {
      const res = await fetchData({ method: "PATCH", url: `quiz/${id}`, data });
      if (res.success) {
        setModalOpen(false);
        setEditQuestionIndex(undefined)
      }
    } catch (error) {
      toast({
        title: error?.name,
        description: error?.response?.data?.message || error?.message,
      });
    } finally {
      setIsSubmit(false);
    }
  };

  const addQuestion = () => {
    // add question here
    setIsAddQuestion(true);
  };

  console.log(
    "new question--->",
    newQuestion
  );

  function handleAddOption(): void {
    if(newQuestion?.options?.length == 4 || option == null)return
    let arrOptions = newQuestion?.options ? [...newQuestion?.options, option] : []
    if(!newQuestion?.options){
      arrOptions.push(option)
    }
    setNewQuestion({...newQuestion, options: arrOptions});
    optionInput.current.value = "";
    setOption(null)
  }

  async function handSubmitNewQuestion(): Promise<void> {
    let errors = []
    Object.entries(newQuestion).forEach(([key,value],index) => {
      if(Array.isArray(value)){
        if(value.includes('') || value.length < 4){
          errors.push({
        title: `Incomplete Options`,
        description: "Please make sure options provided are up to 4.",
      })
        }
      }else {
        if(value  == ''){
      errors.push({
        title: `"Missing Field"`,
        description: "All fields are required.",
      })
    }}
    })

    if(errors.length>0){
      errors.map(x => (toast({title: x.title, description: x.description, variant: 'destructive'})))
      return
    }
    setIsAddingQuestion(true)
    setIsChangeSuccessful(false)
    try {
      const res = await fetchData({method: "POST",url: 'quiz', data: {...newQuestion, type: id}})
      if(res.success){
        toast({title: "Success", description: "Question added successfuly"})
        setIsAddQuestion(false)
        setIsChangeSuccessful(true)
      }
    } catch (error) {
     toast({
        title: "Error creating question",
        description: error?.response?.data?.message || error?.message,
      });
    } finally {
      setIsAddingQuestion(false);
    }
  }

  const [isDeleting,setIsDeleting] = useState(false)
  const [deleteIdx,setDeleteIdx] = useState(null)
  const handleDeleteQuestion = async() => {
    setIsChangeSuccessful(false)
    setIsDeleting(true)

      try {
      const res = await fetchData({method: "DELETE",url: `quiz/${questions?.docs[deleteIdx]?.id}`, data: {...newQuestion, type: id}})
      if(res.success){
        toast({title: "Success", description: "Question deleted successfuly"})
        setDeleteOpen(false)
        setIsChangeSuccessful(true)
      }
    } catch (error) {
     toast({
        title: "Error deleting question",
        description: error?.response?.data?.message || error?.message,
      });
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="py-4 flex flex-col flex-1 justify-center items-center">
      <div className="border-b bg-card/80 w-full backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-end">
            <Button
              onClick={addQuestion}
              variant="outline"
              size="sm"
              className="w-fit bg-blue-400 text-white hover:bg-blue-400 px-5"
            >
              Add Question
            </Button>
          </div>
        </div>
      </div>


      <div className="p-4 ">
        {loading ? (
          <LoadingSpinner isVisible={loading} width="40" />
        ) : errorDetails !== null ? (
          <p className="text-center">{errorDetails}</p>
        ) : (
          questions?.docs
            .slice((currentPage - 1) * 10)
            .map((item: any, index) => (
              <Card className="border-primary/20 my-3">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">{item?.question}</CardTitle>
                    <Button onClick={() => {setDeleteIdx(index);setDeleteOpen(true)}} className="p-2 h-fit"><X /></Button>
                  </div>
                  <div className="flex flex-col justify-start">
                    {item?.options.map((ans: any, index: number) => (
                      <div className="flex justify-start space-x-3 items-center">
                        <p>{String.fromCharCode(65 + index)}</p>
                        <CardDescription>{ans}</CardDescription>
                      </div>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item?.explanation}</CardDescription>
                </CardContent>
                <CardContent>
                  <div className="space-y-2">
                    <Button
                      onClick={() =>
                        setEditQuestionIndex(
                          (
                            (currentPage - 1) * questions?.limit +
                            index
                          ).toString()
                        )
                      }
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      Edit Questions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
        )}
      </div>

      <div className="w-full absolute bottom-0 px-10 md:h-1/2 lg:w-1/3 flex justify-between items-end pb-12">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={!questions?.hasPrevPage ? true : false}
          className="flex items-center space-x-2 px-6 py-3 hover:scale-105 transition-transform duration-200"
          size="lg"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Prev</span>
        </Button>
        <Button
          onClick={handleNext}
          disabled={questions?.hasNextPage ? false : true}
          className="flex items-center space-x-2 px-6 py-3 hover:scale-105 transition-transform duration-200 shadow-lg"
          size="lg"
        >
          <span>Next</span>
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>

      {/* delete question */}
      <Modal isNotModal={isDeleting} title="Are you sure you want to delete this question?" size="sm" isOpen={deleteOpen} onClose={() => setDeleteOpen(false)}>
        <>
        <div className="py-10 justify-center items-center flex-1">
          {!isDeleting && <div >
            <p className="text-center text-gray-500">{questions?.docs[deleteIdx]?.question}</p>
            <div className="flex justify-center items-center mt-5">
            <Button onClick={() => setDeleteOpen(false)} className="bg-red-500 mx-2">No</Button>
            <Button onClick={handleDeleteQuestion} className="mx-2">Yes</Button></div>
          </div>}
        </div>
        {isDeleting && <div className="min-h-screen flex justify-center items-center"><LoadingSpinner color="#fff" isVisible={isDeleting} /></div>}</>
      </Modal>

            {/* modal to add new question */}
      <Modal
        isOpen={isAddQuestion}
        onClose={() => {
          setIsAddQuestion(false);
          setNewQuestion(null);
        }}
        size="2xl"
      >
        <>
          <div className="p-2 flex flex-col flex-1 text-wrap">
            <label className="text-gray-500">Question</label>
            <input
              disabled={isAddingQuestion}
              name="question"
              className="w-full text-gray-500 mt-3 min-h-10 border rounded-md px-3 focus:outline-none"
              onChange={handleAddNewQuestion}
            />
          </div>

          <div className="p-2 flex flex-col flex-1 text-wrap">
            <label className="text-gray-500">Explanation</label>
            <textarea
              disabled={isAddingQuestion}
              name="explanation"
              className="w-full text-gray-500 mt-3 py-2 border rounded-md px-3 focus:outline-none"
              onChange={handleAddNewQuestion}
            />
          </div>

          <div className="p-2 flex-col flex">
            <label className="text-gray-500">Answer</label>
            <select
              disabled={isAddingQuestion}
              name="correctAnswer"
              onChange={handleAddNewQuestion}
              className="w-[100px] text-gray-500 mt-3 min-h-10 text-wrap border rounded-md px-3 focus:outline-none"
            >
              <option value="0">A</option>
              <option value="1">B</option>
              <option value="2">C</option>
              <option value="3">D</option>
            </select>
          </div>

          <div className="p-2 flex-col flex">
            <label>Options</label>
            <div className="flex flex-row mt-3 justify-between items-center space-x-3">
              <input
                disabled={isAddingQuestion}
                className="w-[80%] min-[376px]:grow text-gray-500 min-h-10 text-wrap border rounded-md px-3 focus:outline-none"
                onChange={(event) => setOption(event.target.value)}
                ref={optionInput}
              />
              <Button onClick={handleAddOption} className=" mb-0">
                <Plus />
              </Button>
            </div>
            {newQuestion?.options &&
              newQuestion?.options.map((value, index) => (<input className="mt-2 px-2 border rounded-md text-gray-500 focus:outline-none min-h-10" key={index} defaultValue={value} onChange={(event) => setNewQuestion(prev => {
                prev.options[index] = event.target.value
                return prev
              })}/>))}
          </div>

          <div className="space-y-2 flex justify-center items-center">
            <Button
              onClick={handSubmitNewQuestion}
              disabled={isSubmit}
              variant="outline"
              size="sm"
              className="lg:w-1/2 w-[200px] bg-blue-400 text-white hover:bg-blue-400 mt-5"
            >
              {isAddingQuestion ? (
                <LoadingSpinner width="15" isVisible={isAddingQuestion} />
              ) : (
                "Submit"
              )}
            </Button>
          </div>
        </>
      </Modal>

      {/* modal to edit question */}
      {!loading && errorDetails == null && (
        <Modal
          isOpen={modalOpen}
          onClose={() => {
            setModalOpen(false);
            setEditQuestionIndex(undefined);
          }}
          size="2xl"
        >
          <>
            <div className="p-2 flex flex-col flex-1 text-wrap">
              <label className="text-gray-500">Question</label>
              <input
                disabled={isSubmit}
                name="question"
                className="w-full text-gray-500 mt-3 min-h-10 border rounded-md px-3 focus:outline-none"
                defaultValue={questions?.docs[editQuestionIndex]?.question}
                onChange={handleOnChange}
              />
            </div>

            <div className="p-2 flex flex-col flex-1 text-wrap">
              <label className="text-gray-500">Explanation</label>
              <textarea
                disabled={isSubmit}
                name="explanation"
                className="w-full text-gray-500 mt-3 py-2 border rounded-md px-3 focus:outline-none"
                defaultValue={questions?.docs[editQuestionIndex]?.explanation}
                onChange={handleOnChange}
              />
            </div>

            <div className="p-2 flex-col flex">
              <label className="text-gray-500">Answer</label>
              <select
                disabled={isSubmit}
                name="correctAnswer"
                onChange={handleOnChange}
                className="w-[100px] text-gray-500 mt-3 min-h-10 text-wrap border rounded-md px-3 focus:outline-none"
                defaultValue={questions?.docs[editQuestionIndex]?.correctAnswer}
              >
                <option value="0">A</option>
                <option value="1">B</option>
                <option value="2">C</option>
                <option value="3">D</option>
              </select>
            </div>

            <div className="p-2 flex-col flex">
              <label>Options</label>
              {questions?.docs[editQuestionIndex] &&
                Object.entries(questions?.docs[editQuestionIndex]?.options).map(
                  ([key, value]: any, index) => (
                    <input
                      disabled={isSubmit}
                      key={index}
                      className="w-full text-gray-500 mt-3 min-h-10 text-wrap border rounded-md px-3 focus:outline-none"
                      defaultValue={value}
                      onChange={(event) =>
                        setQuestions((prev: any) => {
                          prev.docs[editQuestionIndex].options[index] =
                            event.target.value;
                          return prev;
                        })
                      }
                    />
                  )
                )}
            </div>

            <div className="space-y-2 flex justify-center items-center">
              <Button
                onClick={handleSubmit}
                disabled={isSubmit}
                variant="outline"
                size="sm"
                className="lg:w-1/2 w-[200px] bg-blue-400 text-white hover:bg-blue-400 mt-5"
              >
                {isSubmit ? (
                  <LoadingSpinner width="15" isVisible={isSubmit} />
                ) : (
                  "Done"
                )}
              </Button>
            </div>
          </>
        </Modal>
      )}

      {/* modal display when fetching next page */}
      {isfetchingNextPage && (
        <Modal isNotModal={true} onClose={() => {}} isOpen={isfetchingNextPage}>
          <LoadingSpinner
            color=" #60a5fa"
            width="40"
            isVisible={isfetchingNextPage}
          />
        </Modal>
      )}
    </div>
  );
};

export default EditCourseQuestions;
