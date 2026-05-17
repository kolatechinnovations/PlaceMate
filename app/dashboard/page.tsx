import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Building2, TrendingUp, Users, Clock } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header section with search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-poppins font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, John! Here&apos;s what&apos;s happening in the placement season.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Search companies, roles..." 
            className="w-full pl-9 bg-background shadow-sm"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Following Companies</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-poppins font-bold">12</div>
            <p className="text-xs text-muted-foreground mt-1">+2 from last week</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Drives</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-poppins font-bold">4</div>
            <p className="text-xs text-muted-foreground mt-1">In the next 14 days</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Saved Posts</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-poppins font-bold">34</div>
            <p className="text-xs text-muted-foreground mt-1">Interview experiences</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">My Contributions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-poppins font-bold">2</div>
            <p className="text-xs text-muted-foreground mt-1">Helping the community</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Companies side by side */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 shadow-sm border">
          <CardHeader>
            <CardTitle className="font-poppins">Recent Interview Experiences</CardTitle>
            <CardDescription>
              Recently shared interview rounds by your seniors.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { name: "Google", role: "Software Engineer", author: "Jane Smith", date: "2 days ago", badge: "Accepted" },
                { name: "Microsoft", role: "SDE 1", author: "Rahul K", date: "3 days ago", badge: "Rejected" },
                { name: "Amazon", role: "AWS SDE", author: "Priya S", date: "1 week ago", badge: "Accepted" }
              ].map((exp, i) => (
                <div key={i} className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">
                      {exp.name[0]}
                    </div>
                    <div>
                      <p className="font-medium text-sm leading-none">{exp.role} at <span className="font-semibold">{exp.name}</span></p>
                      <p className="text-sm text-muted-foreground mt-1.5 flex items-center gap-2">
                        {exp.author} • {exp.date}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/rounds/1`}>Read</Link>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-3 shadow-sm border">
          <CardHeader>
            <CardTitle className="font-poppins">Trending Companies</CardTitle>
            <CardDescription>
              Companies currently visiting the campus.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {['Google', 'Atlassian', 'Uber', 'Sprinklr'].map((company, i) => (
                <div key={i} className="flex items-center">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{company}</p>
                    <p className="text-sm text-muted-foreground">{Math.floor(Math.random() * 20) + 10} new posts</p>
                  </div>
                  <div className="ml-auto font-medium">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/companies/1`}>View</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
