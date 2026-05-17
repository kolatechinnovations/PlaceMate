"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function AddExperiencePage() {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const nextStep = () => setStep(s => Math.min(totalSteps, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-poppins text-foreground tracking-tight">Share Your Experience</h1>
        <p className="text-muted-foreground mt-2">Help the community by sharing your interview rounds and tips.</p>
        
        {/* Progress Bar */}
        <div className="mt-8 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border -z-10" />
          <div 
            className="absolute top-1/2 left-0 h-0.5 bg-primary transition-all duration-300 -z-10" 
            style={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }} 
          />
          <div className="flex justify-between">
            {[1, 2, 3, 4].map(i => (
              <div 
                key={i} 
                className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold border-2 bg-background transition-colors
                  ${step >= i ? 'border-primary text-primary' : 'border-border text-muted-foreground'}
                  ${step > i ? 'bg-primary text-primary-foreground' : ''}
                `}
              >
                {step > i ? <CheckCircle2 className="h-4 w-4" /> : i}
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-between mt-2 text-xs font-medium text-muted-foreground">
          <span>Basic Info</span>
          <span className="ml-4">Rounds</span>
          <span>Resources</span>
          <span>Advice</span>
        </div>
      </div>

      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="font-poppins">
            {step === 1 && "Basic Information"}
            {step === 2 && "Interview Rounds"}
            {step === 3 && "Resources"}
            {step === 4 && "Final Advice"}
          </CardTitle>
          <CardDescription>
            {step === 1 && "Start by providing the company and role details."}
            {step === 2 && "Describe the different rounds and questions asked."}
            {step === 3 && "Any specific links or materials that helped you prepare?"}
            {step === 4 && "What would you tell someone appearing for this role?"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {step === 1 && (
              <div className="space-y-4 animate-in fade-in-50 duration-300">
                <div className="space-y-2">
                  <Label htmlFor="company">Company Name</Label>
                  <Input id="company" placeholder="e.g. Google, Microsoft" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role / Position</Label>
                  <Input id="role" placeholder="e.g. Software Engineer, APM" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date of Interview</Label>
                    <Input id="date" type="month" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Final Decision</Label>
                    <Input id="status" placeholder="Accepted / Rejected" />
                  </div>
                </div>
              </div>
            )}
            
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in-50 duration-300">
                <div className="space-y-4 p-4 border rounded-lg bg-muted/30">
                  <div className="space-y-2">
                    <Label>Round 1 Name</Label>
                    <Input placeholder="e.g. Online Assessment" />
                  </div>
                  <div className="space-y-2">
                    <Label>Description / Questions</Label>
                    <textarea 
                      className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      placeholder="What was asked? Any coding questions?"
                    />
                  </div>
                </div>
                <Button variant="outline" className="w-full border-dashed">
                  + Add Another Round
                </Button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 animate-in fade-in-50 duration-300">
                <div className="space-y-2">
                  <Label>Preparation Links</Label>
                  <Input placeholder="e.g. Leetcode link, YouTube video" />
                </div>
                <div className="space-y-2">
                  <Label>Additional Context</Label>
                  <Input placeholder="Why did this resource help?" />
                </div>
                <Button variant="outline" className="w-full border-dashed mt-2">
                  + Add Another Resource
                </Button>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4 animate-in fade-in-50 duration-300">
                <div className="space-y-2">
                  <Label>Your Top Tips</Label>
                  <textarea 
                    className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    placeholder="Share any advice for your peers..."
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center mt-8 pt-6 border-t">
            <Button variant="ghost" onClick={prevStep} disabled={step === 1}>
              <ChevronLeft className="mr-2 h-4 w-4" /> Previous
            </Button>
            {step < totalSteps ? (
              <Button onClick={nextStep}>
                Next <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button asChild>
                <Link href="/dashboard">Publish Experience</Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
