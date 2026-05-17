import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Building2, MapPin, Briefcase } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function CompaniesPage() {
  const supabase = await createClient();
  const { data: companies } = await supabase.from('companies').select('*').order('created_at', { ascending: false });

  return (
    <div className="space-y-8 max-w-6xl mx-auto p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-3xl font-poppins font-bold tracking-tight">Companies</h1>
          <p className="text-muted-foreground mt-1">Explore top companies visiting the campus and their recruitment processes.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Search for companies..." 
            className="w-full pl-9 bg-background shadow-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="sm" className="rounded-full">All</Button>
        <Button variant="outline" size="sm" className="rounded-full">Tech Giants</Button>
        <Button variant="outline" size="sm" className="rounded-full">Startups</Button>
        <Button variant="outline" size="sm" className="rounded-full">Fintech</Button>
        <Button variant="outline" size="sm" className="rounded-full">Remote</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {companies?.map(company => (
          <Link href={`/companies/${company.id}`} key={company.id} className="block group">
            <Card className="h-full border hover:border-primary/50 transition-colors shadow-sm hover:shadow-md">
              <CardHeader className="flex flex-row items-center gap-4 pb-2 text-left">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-xl text-primary shrink-0 group-hover:scale-105 transition-transform">
                  {company.company_name[0]}
                </div>
                <div>
                  <CardTitle className="font-poppins text-lg">{company.company_name}</CardTitle>
                  <CardDescription className="flex items-center gap-1 mt-1 text-xs">
                    <MapPin className="h-3 w-3" /> {company.job_location || 'Not Specified'}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <p className="text-muted-foreground text-xs flex items-center gap-1"><Briefcase className="h-3 w-3"/> Package</p>
                    <p className="font-medium">{company.package_min ? `${company.package_min} - ${company.package_max} LPA` : 'TBD'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground text-xs flex items-center gap-1"><Building2 className="h-3 w-3"/> Type</p>
                    <p className="font-medium">{company.company_type || 'Tech'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
        {(!companies || companies.length === 0) && (
          <div className="col-span-full border rounded p-8 flex items-center justify-center text-muted-foreground">No companies found</div>
        )}
      </div>
    </div>
  );
}
