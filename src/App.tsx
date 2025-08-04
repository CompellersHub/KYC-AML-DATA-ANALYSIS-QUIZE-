import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import QuizPage from "./pages/QuizPage";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import FacilitatorDashboard from "./pages/FacilitatorDashboard";
import ListQuiz from "./pages/ListQuiz";
import EditCourseQuestions from "./pages/EditCourseQuestions";

const queryClient = new QueryClient();

const App = () => (
  <Provider store={store}>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/quiz/:id" element={< QuizPage />} />
          <Route path="/facilitator" element={<FacilitatorDashboard />}/>
          <Route path="/manage-quiz" element={<ListQuiz />}/>
          <Route path="/edit-quiz/:id" element={<EditCourseQuestions />}/>

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </Provider>
);

export default App;
