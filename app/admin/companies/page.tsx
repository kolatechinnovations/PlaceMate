import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Plus } from "lucide-react";
import { deleteCompany } from "./actions";

export default async function AdminCompaniesPage() {
  const supabase = await createClient();
  const { data: companies } = await supabase.from('companies').select('*').order('created_at', { ascending: false });

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-poppins font-bold tracking-tight">Manage Companies</h1>
          <p className="text-muted-foreground mt-1">Add, edit, or remove companies from the platform.</p>
        </div>
        <Button asChild>
          <Link href="/admin/companies/add">
            <Plus className="mr-2 h-4 w-4" /> Add Company
          </Link>
        </Button>
      </div>

      <div className="grid gap-4">
        {companies?.map(company => (
          <Card key={company.id} className="shadow-sm">
            <CardHeader className="py-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-poppins">{company.company_name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{company.job_location || 'No location set'} • {company.package_min ? `${company.package_min} - ${company.package_max} LPA` : 'No package set'}</p>
                </div>
                <div className="flex gap-2">
                  <form action={async () => {
                    "use server";
                    await deleteCompany(company.id);
                  }}>
                    <Button variant="destructive" size="sm">Delete</Button>
                  </form>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
        {(!companies || companies.length === 0) && (
          <div className="p-8 text-center text-muted-foreground border rounded-lg bg-card">
            No companies added yet. Click "Add Company" to create one.
          </div>
        )}
      </div>
    </div>
  );
}
