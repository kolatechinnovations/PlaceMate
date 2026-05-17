import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, ChevronLeft, MapPin, ExternalLink, CalendarDays } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

export default async function CompanyDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { id } = await params;

  const { data: company } = await supabase.from('companies').select('*').eq('id', id).single();

  if (!company) {
    notFound();
  }

  const name = company.company_name;

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 space-y-8">
      <div>
        <Button variant="ghost" size="sm" asChild className="-ml-3 text-muted-foreground">
          <Link href="/companies">
            <ChevronLeft className="mr-2 h-4 w-4" /> Back to companies
          </Link>
        </Button>
      </div>

      <div className="relative rounded-3xl overflow-hidden bg-primary/5 border border-primary/10">
        <div className="absolute top-0 right-0 p-8 opacity-10 blur-xl">
          <Building2 className="h-64 w-64 text-primary" />
        </div>
        <div className="relative p-8 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="h-24 w-24 md:h-32 md:w-32 bg-background shadow-md rounded-2xl flex items-center justify-center border font-bold text-5xl text-primary shrink-0">
              {name[0]}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-5xl font-bold font-poppins">{name}</h1>
                <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/20">{company.company_type || 'Visiting'}</Badge>
              </div>
              <p className="text-muted-foreground flex items-center gap-4 text-base">
                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {company.job_location || 'Multiple Locations'}</span>
                <span className="flex items-center gap-1.5"><ExternalLink className="h-4 w-4" /> {name.toLowerCase()}.com/careers</span>
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button className="rounded-full shadow-md">Follow Company</Button>
            <Button variant="outline" className="rounded-full bg-background/50 backdrop-blur-md" asChild>
              <Link href="/experience/add">Add Experience</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <Card className="shadow-sm">
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-base font-semibold font-poppins">Overview</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4 text-sm">
              <div className="flex flex-col">
                <span className="text-muted-foreground mb-1 text-xs uppercase tracking-wider">Base Package</span>
                <span className="font-semibold text-base">{company.package_min ? `${company.package_min} - ${company.package_max} LPA` : 'TBA'}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground mb-1 text-xs uppercase tracking-wider">Bond Details</span>
                <span className="font-medium text-foreground">{company.bond_details || 'No bond constraint.'}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground mb-1 text-xs uppercase tracking-wider">Eligibility Criteria</span>
                <span className="font-medium text-foreground">{company.eligibility_criteria || 'TBA'}</span>
              </div>
            </CardContent>
          </Card>

          {company.selection_process && (
            <Card className="shadow-sm overflow-hidden border-primary/20">
              <div className="bg-primary/5 p-4 flex items-start gap-4">
                <div className="bg-primary/20 p-2 rounded-lg shrink-0">
                  <CalendarDays className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium font-poppins text-sm mb-1">Process Timeline</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{company.selection_process}</p>
                </div>
              </div>
            </Card>
          )}
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-poppins">Interview Experiences</h2>
          </div>
          
          <div className="p-8 text-center text-muted-foreground border rounded-xl bg-card">
            No experiences shared yet.
          </div>
        </div>
      </div>
    </div>
  );
}
