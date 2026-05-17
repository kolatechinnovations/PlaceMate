"use server"

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function addCompany(formData: FormData) {
  const supabase = await createClient()

  // extract data
  const company_name = formData.get('company_name') as string
  const company_type = formData.get('company_type') as string
  const package_min = formData.get('package_min') as string
  const package_max = formData.get('package_max') as string
  const job_location = formData.get('job_location') as string
  const eligibility_criteria = formData.get('eligibility_criteria') as string
  const cgpa_criteria = formData.get('cgpa_criteria') as string
  const bond_duration = formData.get('bond_duration') as string
  const bond_details = formData.get('bond_details') as string
  const penalty_if_break = formData.get('penalty_if_break') as string
  const selection_process = formData.get('selection_process') as string

  const { error } = await supabase.from('companies').insert({
    company_name,
    company_type,
    package_min,
    package_max,
    job_location,
    eligibility_criteria,
    cgpa_criteria,
    bond_duration,
    bond_details,
    penalty_if_break,
    selection_process
  })

  if (error) {
    console.error("Error inserting company:", error)
    throw new Error('Failed to create company')
  }

  revalidatePath('/admin/companies')
  revalidatePath('/companies')
  redirect('/admin/companies')
}

export async function deleteCompany(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('companies').delete().eq('id', id)
  
  if (error) {
    console.error("Error deleting company:", error)
    throw new Error('Failed to delete company')
  }

  revalidatePath('/admin/companies')
  revalidatePath('/companies')
}
