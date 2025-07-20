import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, BookOpen, Shield } from "lucide-react";

interface RoleSelectorProps {
  onSelectRole: (role: 'student' | 'facilitator') => void;
}

export const RoleSelector = ({ onSelectRole }: RoleSelectorProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/20 p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="mb-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto flex items-center justify-center mb-4">
              <Shield className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold titans-gradient bg-clip-text text-transparent mb-4">
              Titans Careers
            </h1>
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              AML Training Platform
            </h2>
            <p className="text-muted-foreground text-lg">
              Professional anti-money laundering certification and training
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="titans-shadow border-primary/20 hover:border-primary/40 transition-all duration-300 group cursor-pointer">
            <CardHeader className="text-center pb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Student Portal</CardTitle>
              <CardDescription className="text-base">
                Access training modules and take assessments
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Interactive learning modules</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Progress tracking</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Save and resume functionality</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Certification upon completion</span>
                </div>
              </div>
              <Button 
                className="w-full titans-shadow hover:scale-105 transition-transform duration-200"
                size="lg"
                onClick={() => onSelectRole('student')}
              >
                Enter as Student
              </Button>
            </CardContent>
          </Card>

          <Card className="titans-shadow border-secondary/20 hover:border-secondary/40 transition-all duration-300 group cursor-pointer">
            <CardHeader className="text-center pb-6">
              <div className="w-16 h-16 bg-secondary/10 rounded-full mx-auto flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                <Users className="h-8 w-8 text-secondary" />
              </div>
              <CardTitle className="text-2xl">Facilitator Dashboard</CardTitle>
              <CardDescription className="text-base">
                Monitor student progress and manage content
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>Student progress monitoring</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>Performance analytics</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>Content management</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>Export and reporting</span>
                </div>
              </div>
              <Button 
                variant="secondary"
                className="w-full titans-shadow hover:scale-105 transition-transform duration-200"
                size="lg"
                onClick={() => onSelectRole('facilitator')}
              >
                Enter as Facilitator
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            Professional AML training compliant with international standards
          </p>
        </div>
      </div>
    </div>
  );
};