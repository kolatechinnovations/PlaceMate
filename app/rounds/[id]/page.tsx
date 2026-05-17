"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, UserCircle, Briefcase, CalendarDays, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function RoundDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("questions");

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 space-y-8">
      {/* Back button */}
      <div>
        <Button variant="ghost" size="sm" asChild className="-ml-3 text-muted-foreground">
          <Link href="/companies/1">
            <ChevronLeft className="mr-2 h-4 w-4" /> Back to company
          </Link>
        </Button>
      </div>

      {/* Header Info */}
      <div className="space-y-6 pb-6 border-b">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">Google</Badge>
            <Badge variant="outline">On-Campus</Badge>
            <Badge variant="secondary" className="bg-green-500/10 text-green-700 border-green-500/20">Accepted</Badge>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold font-poppins text-foreground tracking-tight">Software Engineer Interview Experience</h1>
        </div>
        
        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-2"><UserCircle className="h-4 w-4" /> Priya Singh</span>
          <span className="flex items-center gap-2"><Briefcase className="h-4 w-4" /> SDE 1</span>
          <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> August 2025</span>
        </div>
      </div>

      {/* Main Content using Tabs */}
      <Tabs defaultValue="questions" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent mb-8 overflow-x-auto">
          <TabsTrigger 
            value="questions" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent px-6 py-3 font-medium transition-all"
          >
            Questions
          </TabsTrigger>
          <TabsTrigger 
            value="sources" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent px-6 py-3 font-medium transition-all"
          >
            Preparation Sources
          </TabsTrigger>
          <TabsTrigger 
            value="advice" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent px-6 py-3 font-medium transition-all"
          >
            Tips & Advice
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="questions" className="space-y-8 animate-in fade-in-50 duration-500">
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-poppins flex items-center gap-2">
              <span className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">1</span>
              Online Assessment
            </h3>
            <Card className="shadow-sm border-l-4 border-l-primary/50">
              <CardContent className="p-6 space-y-4">
                <p className="text-sm text-foreground/80 leading-relaxed">
                  The OA was conducted on HackerEarth and had 2 coding questions to be solved in 90 minutes. 
                  <br/><br/>
                  <span className="font-semibold text-foreground">Question 1:</span> Given an array of integers, find the maximum sum of a contiguous subarray. Standard Kadane's Algorithm.<br/>
                  <span className="font-semibold text-foreground">Question 2:</span> A variation of the Minimum Spanning Tree problem involving finding the cheapest way to connect all servers in a data center.
                </p>
                <div className="flex gap-2">
                  <Badge variant="outline">Difficulty: Medium</Badge>
                  <Badge variant="outline">Time: 90 mins</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold font-poppins flex items-center gap-2">
              <span className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">2</span>
              Technical Interview (Round 1)
            </h3>
            <Card className="shadow-sm border-l-4 border-l-primary/50">
              <CardContent className="p-6 space-y-4">
                <p className="text-sm text-foreground/80 leading-relaxed">
                  This was a 45-minute round focusing heavily on Data Structures and Algorithms. The interviewer started with a brief introduction and then jumped straight into coding on a shared Google Doc.
                  <br/><br/>
                  <span className="font-semibold text-foreground">Question:</span> Given a binary tree, write a function to return its zigzag level order traversal.
                  I started with explaining a BFS approach using a double-ended queue, which they liked, and then I coded it. They asked me about time and space complexities.
                </p>
                <div className="flex gap-2">
                  <Badge variant="outline">Difficulty: Medium-Hard</Badge>
                  <Badge variant="outline">Topics: Trees, BFS</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="sources" className="space-y-6 animate-in fade-in-50 duration-500">
          <h3 className="text-xl font-bold font-poppins">Recommended Preparation Sources</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-2">LeetCode Top Google Questions</h4>
                <p className="text-sm text-muted-foreground mb-4">Highly recommend doing the top 50 frequency questions on LeetCode for Google.</p>
                <Link href="#" className="font-medium text-sm text-primary hover:underline flex items-center gap-1">
                  Visit source <ChevronLeft className="h-3 w-3 rotate-180" />
                </Link>
              </CardContent>
            </Card>
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-2">Striver's SDE Sheet</h4>
                <p className="text-sm text-muted-foreground mb-4">Great for revising standard patterns right before the interview day.</p>
                <Link href="#" className="font-medium text-sm text-primary hover:underline flex items-center gap-1">
                  Visit source <ChevronLeft className="h-3 w-3 rotate-180" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="advice" className="space-y-6 animate-in fade-in-50 duration-500">
          <Card className="bg-primary/5 border-primary/20 shadow-none">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold font-poppins mb-6">Key Advice & Tips</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground/80"><strong>Think out loud:</strong> The interviewer is interested in your thought process. Even if you don't arrive at the optimal solution immediately, explain your brute force approach.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground/80"><strong>Clarify requirements:</strong> Ask questions about edge cases, constraints, and data types before jumping into code.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground/80"><strong>Google Docs practice:</strong> Practice writing code without IDE autocomplete. It helps immensely during the actual interview.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
        
      </Tabs>
    </div>
  );
}
