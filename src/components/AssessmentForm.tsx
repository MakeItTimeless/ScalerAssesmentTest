"use client";

import { useEffect, useMemo, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { submitAssessment, type FormState } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { careerGoals, questions } from "@/lib/data";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";

const initialState: FormState = {
  message: null,
  error: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending} size="lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        "Submit Assessment"
      )}
    </Button>
  );
}

export function AssessmentForm() {
  const [state, formAction] = useFormState(submitAssessment, initialState);
  const { toast } = useToast();
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  
  const totalFields = 2 + 1 + questions.length;

  const filledFields = useMemo(() => {
    return Object.values(formValues).filter(val => val && val.length > 0).length;
  }, [formValues]);

  const progress = useMemo(() => {
    if (totalFields === 0) return 0;
    return (filledFields / totalFields) * 100;
  }, [filledFields, totalFields]);

  const handleInputChange = (field: string, value: string) => {
    setFormValues(prev => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.error ? "An error occurred" : "Success",
        description: state.message,
        variant: state.error ? "destructive" : "default",
      });
    }
  }, [state, toast]);

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <div className="space-y-2">
            <Label htmlFor="progress-bar">Your Progress</Label>
            <Progress id="progress-bar" value={progress} className="w-full [&>div]:bg-accent" />
            <p className="text-sm text-muted-foreground text-right">{Math.round(progress)}% Complete</p>
        </div>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-8">
          <div className="space-y-6">
            <div className="border-l-4 border-primary pl-4">
              <CardTitle className="text-2xl">Your Information</CardTitle>
              <CardDescription>Let's start with the basics.</CardDescription>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="e.g., Jane Doe" required onChange={(e) => handleInputChange('name', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" name="email" type="email" placeholder="e.g., jane.doe@example.com" required onChange={(e) => handleInputChange('email', e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="careerGoal">Primary Career Goal</Label>
                <Select name="careerGoal" required onValueChange={(value) => handleInputChange('careerGoal', value)}>
                    <SelectTrigger id="careerGoal">
                        <SelectValue placeholder="Select your desired career path" />
                    </SelectTrigger>
                    <SelectContent>
                        {careerGoals.map((goal) => (
                        <SelectItem key={goal.value} value={goal.value}>
                            {goal.label}
                        </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
          </div>

          <div className="space-y-6">
            <div className="border-l-4 border-primary pl-4">
              <CardTitle className="text-2xl">Skill Assessment</CardTitle>
              <CardDescription>Tell us about your current skills and experience.</CardDescription>
            </div>
            {questions.map((question, index) => (
              <fieldset key={question.id} className="space-y-3">
                <legend className="font-medium text-foreground">{`${index + 1}. ${question.text}`}</legend>
                <RadioGroup name={`question-${index}`} required onValueChange={(value) => handleInputChange(`question-${index}`, value)}>
                  <div className="space-y-2">
                  {question.options.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                      <Label htmlFor={`${question.id}-${option}`} className="font-normal cursor-pointer">{option}</Label>
                    </div>
                  ))}
                  </div>
                </RadioGroup>
              </fieldset>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 pt-6">
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
