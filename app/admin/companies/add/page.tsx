import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addCompany } from "../actions";

export default function AddCompanyPage() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-poppins font-bold tracking-tight">Add New Company</h1>
        <p className="text-muted-foreground mt-1">Fill in the company details and insights.</p>
      </div>

      <form action={addCompany} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="company_name">Company Name*</Label>
            <Input id="company_name" name="company_name" required placeholder="e.g. Google" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company_type">Company Type</Label>
            <Input id="company_type" name="company_type" placeholder="e.g. PBC, Service" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="package_min">Package Min (LPA)</Label>
            <Input id="package_min" name="package_min" placeholder="e.g. 10" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="package_max">Package Max (LPA)</Label>
            <Input id="package_max" name="package_max" placeholder="e.g. 20" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="job_location">Job Location</Label>
            <Input id="job_location" name="job_location" placeholder="e.g. Remote, Bangalore" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cgpa_criteria">CGPA Criteria</Label>
            <Input id="cgpa_criteria" name="cgpa_criteria" placeholder="e.g. > 8.0" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="eligibility_criteria">Eligibility Criteria</Label>
            <Input id="eligibility_criteria" name="eligibility_criteria" placeholder="e.g. No active backlogs, B.Tech CS" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="selection_process">Selection Process Summary</Label>
            <Input id="selection_process" name="selection_process" placeholder="e.g. PPT -> OA -> Technical -> HR" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="bond_duration">Bond Duration</Label>
            <Input id="bond_duration" name="bond_duration" placeholder="e.g. 2 Years" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="penalty_if_break">Bond Penalty amount</Label>
            <Input id="penalty_if_break" name="penalty_if_break" placeholder="e.g. 2,00,000 INR" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="bond_details">Additional Bond Details</Label>
            <Input id="bond_details" name="bond_details" placeholder="Any extra terms." />
          </div>
        </div>
        <Button type="submit">Save Company</Button>
      </form>
    </div>
  );
}
