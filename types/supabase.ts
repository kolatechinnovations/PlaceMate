export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          full_name: string
          email: string
          branch: string | null
          batch_year: string | null
          role: 'admin' | 'student'
          created_at: string
        }
        Insert: {
          id: string
          full_name: string
          email: string
          branch?: string | null
          batch_year?: string | null
          role?: 'admin' | 'student'
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          email?: string
          branch?: string | null
          batch_year?: string | null
          role?: 'admin' | 'student'
          created_at?: string
        }
        Relationships: []
      }
      companies: {
        Row: {
          id: string
          batch_id: string | null
          company_name: string
          company_logo: string | null
          company_type: string | null
          package_min: string | null
          package_max: string | null
          bond_duration: string | null
          bond_details: string | null
          penalty_if_break: string | null
          job_location: string | null
          eligibility_criteria: string | null
          cgpa_criteria: string | null
          selection_process: string | null
          created_by: string | null
          created_at: string
        }
        Insert: {
          id?: string
          batch_id?: string | null
          company_name: string
          company_logo?: string | null
          company_type?: string | null
          package_min?: string | null
          package_max?: string | null
          bond_duration?: string | null
          bond_details?: string | null
          penalty_if_break?: string | null
          job_location?: string | null
          eligibility_criteria?: string | null
          cgpa_criteria?: string | null
          selection_process?: string | null
          created_by?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          batch_id?: string | null
          company_name?: string
          company_logo?: string | null
          company_type?: string | null
          package_min?: string | null
          package_max?: string | null
          bond_duration?: string | null
          bond_details?: string | null
          penalty_if_break?: string | null
          job_location?: string | null
          eligibility_criteria?: string | null
          cgpa_criteria?: string | null
          selection_process?: string | null
          created_by?: string | null
          created_at?: string
        }
        Relationships: []
      }
      batches: {
        Row: {
          id: string
          batch_name: string
          start_year: string | null
          end_year: string | null
          created_at: string
        }
        Insert: {
          id?: string
          batch_name: string
          start_year?: string | null
          end_year?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          batch_name?: string
          start_year?: string | null
          end_year?: string | null
          created_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
