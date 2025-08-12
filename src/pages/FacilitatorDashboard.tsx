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
import {
  Users,
  BookOpen,
  BarChart3,
  Settings,
  Download,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  Trophy,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useFetch } from "@/api/useFetch";
import { useToast } from "@/hooks/use-toast";
import LoadingSpinner from "@/components/ui/spinner";
import Modal from "@/components/Modal";

interface StudentProgress {
  id: string;
  name: string;
  email: string;
  completedQuizzes: number;
  totalQuizzes: number;
  averageScore: number;
  lastActivity: string;
  status: "active" | "completed" | "overdue";
}

interface QuizAnalytics {
  totalStudent: number;
  totalComplete: number;
  averageScore: number;
  passRate: number;
}

const mockStudents: StudentProgress[] = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@email.com",
    completedQuizzes: 3,
    totalQuizzes: 3,
    averageScore: 85,
    lastActivity: "2 hours ago",
    status: "completed",
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@email.com",
    completedQuizzes: 2,
    totalQuizzes: 3,
    averageScore: 78,
    lastActivity: "1 day ago",
    status: "active",
  },
  {
    id: "3",
    name: "Carol Davis",
    email: "carol@email.com",
    completedQuizzes: 1,
    totalQuizzes: 3,
    averageScore: 92,
    lastActivity: "3 days ago",
    status: "overdue",
  },
];

const analytics: QuizAnalytics = {
  totalStudent: 45,
  totalComplete: 38,
  averageScore: 82,
  passRate: 87,
};

export const FacilitatorDashboard = () => {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const { fetchData } = useFetch();
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();
  const [studentStats, setStudentsStats] = useState<QuizAnalytics>();
  const [students, setStudents] = useState<any>();
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const [currentPage,setCurrentPage] = useState(1)

  const getStudentsData = async () => {
    const api = ["dashboard-stats", "student-tracker"];
    const action = [setStudentsStats, setStudents];
    for (let index = 0; index < api.length; index++) {
      const element = api[index];
      const setAction = action[index];
      try {
        const res = await fetchData({ method: "GET", url: element });
        if (res.success) {
          setAction(res.data);
        }
      } catch (error) {
        if (error.response) {
          toast({
            title: error.name,
            description: error.response.data.message,
          });
          setErrorDetails(error.response.data.message);
        } else setErrorDetails("Check your network connection");
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    getStudentsData();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-success text-success-foreground";
      case "active":
        return "bg-secondary text-secondary-foreground";
      case "inactive":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />;
      case "active":
        return <Clock className="h-4 w-4" />;
      case "overdue":
        return <XCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };

  async function handleNext(): Promise<void> {
    if (students.page == students.totalPages) return;

    if (students.page < students.totalPages) {
      setLoading(true);
      try {
        const res = await fetchData({
          method: "GET",
          url: `student-tracker?page=${students.nextPage}`,
        });
        if (res.success) {
          // console.log('quiz--->', [...currentCategory.docs, ...res.data.docs])
          setStudents({
            ...students,
            docs: [...students.docs].concat(res.data.docs),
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
          description: "Unable to load more students data at this time",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    }
  }

  function handlePrevious(): void {
        if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <div className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              {/* <h1 className="text-3xl font-bold titans-gradient bg-clip-text text-transparent">
                Facilitator Dashboard
              </h1> */}
              <p className="text-muted-foreground mt-1">
                Titans Careers AML Training Platform
              </p>
            </div>
            <div className="flex items-center space-x-3">
              {/* <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button> */}
              <Button
                onClick={() => navigate("/manage-quiz")}
                variant="outline"
                size="sm"
              >
                Manage Quiz
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="titans-shadow border-primary/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Students
              </CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {studentStats?.totalStudent}
              </div>
              <p className="text-xs text-muted-foreground">
                Enrolled in program
              </p>
            </CardContent>
          </Card>

          <Card className="titans-shadow border-secondary/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">
                {studentStats?.totalComplete}
              </div>
              <p className="text-xs text-muted-foreground">
                Assessments finished
              </p>
            </CardContent>
          </Card>

          <Card className="titans-shadow border-accent/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Average Score
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">
                {studentStats?.averageScore}%
              </div>
              <p className="text-xs text-muted-foreground">
                Across all assessments
              </p>
            </CardContent>
          </Card>

          <Card className="titans-shadow border-success/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pass Rate</CardTitle>
              <Trophy className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">
                {studentStats?.passRate.toFixed(2)}%
              </div>
              <p className="text-xs text-muted-foreground">Students passing</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="students" className="space-y-6">
          <TabsList className="grid w-full grid-cols-1 lg:w-[400px]">
            <TabsTrigger value="students">Student Progress</TabsTrigger>
            {/* <TabsTrigger value="analytics">Analytics</TabsTrigger> */}
            {/* <TabsTrigger value="content">Content</TabsTrigger> */}
          </TabsList>

          <TabsContent value="students">
            <Card className="titans-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Student Progress Overview</span>
                </CardTitle>
                <CardDescription>
                  Track individual student progress and performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {students?.docs.map((student: any) => (
                    <div
                      key={student?._id}
                      className="flex max-sm:flex-col items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() =>
                        setSelectedStudent(
                          student?._id === selectedStudent ? null : student?._id
                        )
                      }
                    >
                      <div className="flex items-center space-x-4 max-sm:w-full">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="font-semibold text-primary">
                            {student?.studentDetails?.username
                              ?.split(" ")
                              ?.map((n) => n[0])
                              ?.join("")}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold">
                            {student?.studentDetails?.username}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {student?.studentDetails?.email}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:w-1/2 sm:flex-row items-start max-sm:w-full sm:space-x-4">
                        <div className="text-right flex flex-row justify-start w-full">
                          <div className="text-sm font-medium">
                            {student?.completedQuizzes}
                          </div>
                          <div className="text-sm text-muted-foreground pl-3">
                            {student?.averageScore}% Average
                          </div>
                        </div>

                        <div className="flex flex-row w-[200px] justify-between">
                          <Badge
                            className={`${getStatusColor(
                              student?.completedQuizzes == "1/3" ||
                                student?.completedQuizzes == "2/3"
                                ? "active"
                                : student?.completedQuizzes == "0/3"
                                ? "inactive"
                                : "completed"
                            )} `}
                          >
                            {/* {student?.completedQuizzes == '1/3' || student?.completedQuizzes == '2/3' ? 'active' : student?.completedQuizzes == '0/3' ? 'inactive' : 'completed' } */}
                            <span className="ml-1 capitalize">
                              {student?.completedQuizzes == "1/3" ||
                              student?.completedQuizzes == "2/3"
                                ? "active"
                                : student?.completedQuizzes == "0/3"
                                ? "inactive"
                                : "completed"}
                            </span>
                          </Badge>

                          {/* <Button className="" variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button> */}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <div className="w-full px-10 lg:w-1/3 flex justify-between items-end pb-7">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={!students?.hasPrevPage ? true : false}
                  className="flex items-center space-x-2 px-6 py-3 hover:scale-105 transition-transform duration-200"
                  size="lg"
                >
                  <ArrowLeft className="h-5 w-5" />
                  <span>Prev</span>
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={students?.hasNextPage ? false : true}
                  className="flex items-center space-x-2 px-6 py-3 hover:scale-105 transition-transform duration-200 shadow-lg"
                  size="lg"
                >
                  <span>Next</span>
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* <TabsContent value="analytics">
            <Card className="titans-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  <span>Performance Analytics</span>
                </CardTitle>
                <CardDescription>
                  Detailed insights into assessment performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Quiz Performance</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>AML Fundamentals</span>
                        <span className="font-semibold">84%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: "84%" }}
                        ></div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>KYC Compliance</span>
                        <span className="font-semibold">78%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-secondary h-2 rounded-full"
                          style={{ width: "78%" }}
                        ></div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Sanctions Screening</span>
                        <span className="font-semibold">89%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-accent h-2 rounded-full"
                          style={{ width: "89%" }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Time Analytics</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <div className="text-sm text-muted-foreground">
                          Average Completion Time
                        </div>
                        <div className="text-lg font-semibold">24 minutes</div>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <div className="text-sm text-muted-foreground">
                          Fastest Completion
                        </div>
                        <div className="text-lg font-semibold">12 minutes</div>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <div className="text-sm text-muted-foreground">
                          Most Common Score
                        </div>
                        <div className="text-lg font-semibold">85-90%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent> */}

          <Modal isOpen={loading} onClose={() => {}} isNotModal>
            <div className="min-h-screen flex justify-center items-center">
              <LoadingSpinner isVisible={loading} color=" #60a5fa" width="40" />
            </div>
          </Modal>

          {/* <TabsContent value="content">
            <Card className="titans-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <span>Content Management</span>
                </CardTitle>
                <CardDescription>
                  Manage quiz content and assessment settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="border-primary/20">
                    <CardHeader>
                      <CardTitle className="text-lg">AML Fundamentals</CardTitle>
                      <CardDescription>100 Questions Available</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <Button variant="outline" size="sm" className="w-full">
                          Edit Questions
                        </Button>
                        <Button variant="outline" size="sm" className="w-full">
                          View Analytics
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-secondary/20">
                    <CardHeader>
                      <CardTitle className="text-lg">KYC Compliance</CardTitle>
                      <CardDescription>30 Questions Available</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <Button variant="outline" size="sm" className="w-full">
                          Edit Questions
                        </Button>
                        <Button variant="outline" size="sm" className="w-full">
                          View Analytics
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardHeader>
                      <CardTitle className="text-lg">Sanctions Screening</CardTitle>
                      <CardDescription>20 Questions Available</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <Button variant="outline" size="sm" className="w-full">
                          Edit Questions
                        </Button>
                        <Button variant="outline" size="sm" className="w-full">
                          View Analytics
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent> */}
        </Tabs>
      </div>
    </div>
  );
};

export default FacilitatorDashboard;
