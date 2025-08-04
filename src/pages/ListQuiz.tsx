import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    BookOpen,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { quizCategories, QuizCategory } from "@/data/quizData";


const ListQuiz = () => {
    const navigate = useNavigate()

    return (
        <>
            <Card className="titans-shadow">
                <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                        <BookOpen className="h-5 w-5 text-primary" />
                        <span>Content Management</span>
                    </CardTitle>
                    <CardDescription>
                        Manage quiz content
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 gap-6">

                        {quizCategories.map((item:QuizCategory) => 
                            (
                            <Card className="border-primary/20">
                            <CardHeader>
                                <CardTitle className="text-lg">{item.name}</CardTitle>
                                <CardDescription>{item.questions.length} Questions Available</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <Button onClick={() => navigate(`/edit-quiz/${item.id}`)} variant="outline" size="sm" className="w-full">
                                        Edit Questions
                                    </Button>
                                    <Button variant="outline" size="sm" className="w-full">
                                        View Analytics
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                        ))
                        }
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

export default ListQuiz