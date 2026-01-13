export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      application_events: {
        Row: {
          actor_user_id: string
          application_id: string
          created_at: string
          event_type: string
          id: string
          payload: Json
        }
        Insert: {
          actor_user_id: string
          application_id: string
          created_at?: string
          event_type: string
          id?: string
          payload?: Json
        }
        Update: {
          actor_user_id?: string
          application_id?: string
          created_at?: string
          event_type?: string
          id?: string
          payload?: Json
        }
        Relationships: [
          {
            foreignKeyName: "application_events_actor_user_id_fkey"
            columns: ["actor_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "application_events_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          cover_letter: string | null
          created_at: string
          employer_notes: string | null
          id: string
          job_id: string
          org_id: string
          resume_doc_id: string | null
          screening_answers: Json
          seeker_user_id: string
          status: Database["public"]["Enums"]["application_status"]
          updated_at: string
        }
        Insert: {
          cover_letter?: string | null
          created_at?: string
          employer_notes?: string | null
          id?: string
          job_id: string
          org_id: string
          resume_doc_id?: string | null
          screening_answers?: Json
          seeker_user_id: string
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
        }
        Update: {
          cover_letter?: string | null
          created_at?: string
          employer_notes?: string | null
          id?: string
          job_id?: string
          org_id?: string
          resume_doc_id?: string | null
          screening_answers?: Json
          seeker_user_id?: string
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_seeker_user_id_fkey"
            columns: ["seeker_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_seeker_user_id_fkey"
            columns: ["seeker_user_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      education: {
        Row: {
          created_at: string | null
          degree: string | null
          description: string | null
          end_date: string | null
          field_of_study: string | null
          id: string
          institution_name: string
          is_current: boolean | null
          job_seeker_id: string | null
          start_date: string | null
        }
        Insert: {
          created_at?: string | null
          degree?: string | null
          description?: string | null
          end_date?: string | null
          field_of_study?: string | null
          id?: string
          institution_name: string
          is_current?: boolean | null
          job_seeker_id?: string | null
          start_date?: string | null
        }
        Update: {
          created_at?: string | null
          degree?: string | null
          description?: string | null
          end_date?: string | null
          field_of_study?: string | null
          id?: string
          institution_name?: string
          is_current?: boolean | null
          job_seeker_id?: string | null
          start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "education_job_seeker_id_fkey"
            columns: ["job_seeker_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "education_job_seeker_id_fkey"
            columns: ["job_seeker_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      employer_wallets: {
        Row: {
          created_at: string | null
          earned_this_month: number | null
          id: string
          next_tier_in: number | null
          spent_this_month: number | null
          tier: string | null
          updated_at: string | null
          user_id: string
          wallet_balance: number
        }
        Insert: {
          created_at?: string | null
          earned_this_month?: number | null
          id?: string
          next_tier_in?: number | null
          spent_this_month?: number | null
          tier?: string | null
          updated_at?: string | null
          user_id: string
          wallet_balance?: number
        }
        Update: {
          created_at?: string | null
          earned_this_month?: number | null
          id?: string
          next_tier_in?: number | null
          spent_this_month?: number | null
          tier?: string | null
          updated_at?: string | null
          user_id?: string
          wallet_balance?: number
        }
        Relationships: [
          {
            foreignKeyName: "employer_wallets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employer_wallets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      job_alerts: {
        Row: {
          created_at: string | null
          frequency: string | null
          id: string
          is_active: boolean | null
          job_seeker_id: string | null
          job_type: string[] | null
          keywords: string[] | null
          location: string | null
          salary_min: number | null
        }
        Insert: {
          created_at?: string | null
          frequency?: string | null
          id?: string
          is_active?: boolean | null
          job_seeker_id?: string | null
          job_type?: string[] | null
          keywords?: string[] | null
          location?: string | null
          salary_min?: number | null
        }
        Update: {
          created_at?: string | null
          frequency?: string | null
          id?: string
          is_active?: boolean | null
          job_seeker_id?: string | null
          job_type?: string[] | null
          keywords?: string[] | null
          location?: string | null
          salary_min?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "job_alerts_job_seeker_id_fkey"
            columns: ["job_seeker_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_alerts_job_seeker_id_fkey"
            columns: ["job_seeker_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      job_saves: {
        Row: {
          id: string
          job_id: string
          saved_at: string
          user_id: string
        }
        Insert: {
          id?: string
          job_id: string
          saved_at?: string
          user_id: string
        }
        Update: {
          id?: string
          job_id?: string
          saved_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_saves_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_saves_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_saves_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      jobs: {
        Row: {
          application_deadline: string | null
          applications_count: number | null
          benefits: string | null
          created_at: string
          dental_requirements: Json
          description: string
          employment_type: Database["public"]["Enums"]["employment_type"] | null
          experience_level: Database["public"]["Enums"]["experience_level"] | null
          id: string
          is_remote: boolean | null
          location: string | null
          org_id: string
          requirements: string | null
          role_type: Database["public"]["Enums"]["role_type"]
          salary_currency: string | null
          salary_max: number | null
          salary_min: number | null
          slug: string | null
          specialty_tags: string[]
          status: string | null
          title: string
          updated_at: string
          views_count: number | null
        }
        Insert: {
          application_deadline?: string | null
          applications_count?: number | null
          benefits?: string | null
          created_at?: string
          dental_requirements?: Json
          description?: string
          employment_type?: Database["public"]["Enums"]["employment_type"] | null
          experience_level?: Database["public"]["Enums"]["experience_level"] | null
          id?: string
          is_remote?: boolean | null
          location?: string | null
          org_id: string
          requirements?: string | null
          role_type: Database["public"]["Enums"]["role_type"]
          salary_currency?: string | null
          salary_max?: number | null
          salary_min?: number | null
          slug?: string | null
          specialty_tags?: string[]
          status?: string | null
          title: string
          updated_at?: string
          views_count?: number | null
        }
        Update: {
          application_deadline?: string | null
          applications_count?: number | null
          benefits?: string | null
          created_at?: string
          dental_requirements?: Json
          description?: string
          employment_type?: Database["public"]["Enums"]["employment_type"] | null
          experience_level?: Database["public"]["Enums"]["experience_level"] | null
          id?: string
          is_remote?: boolean | null
          location?: string | null
          org_id?: string
          requirements?: string | null
          role_type?: Database["public"]["Enums"]["role_type"]
          salary_currency?: string | null
          salary_max?: number | null
          salary_min?: number | null
          slug?: string | null
          specialty_tags?: string[]
          status?: string | null
          title?: string
          updated_at?: string
          views_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "jobs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          application_id: string | null
          body: string | null
          id: string
          is_read: boolean | null
          receiver_id: string | null
          sender_id: string | null
          sent_at: string | null
          subject: string | null
        }
        Insert: {
          application_id?: string | null
          body?: string | null
          id?: string
          is_read?: boolean | null
          receiver_id?: string | null
          sender_id?: string | null
          sent_at?: string | null
          subject?: string | null
        }
        Update: {
          application_id?: string | null
          body?: string | null
          id?: string
          is_read?: boolean | null
          receiver_id?: string | null
          sender_id?: string | null
          sent_at?: string | null
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      organization_members: {
        Row: {
          added_at: string
          id: string
          member_role: Database["public"]["Enums"]["org_member_role"]
          org_id: string
          status: Database["public"]["Enums"]["member_status"]
          user_id: string
        }
        Insert: {
          added_at?: string
          id?: string
          member_role?: Database["public"]["Enums"]["org_member_role"]
          org_id: string
          status?: Database["public"]["Enums"]["member_status"]
          user_id: string
        }
        Update: {
          added_at?: string
          id?: string
          member_role?: Database["public"]["Enums"]["org_member_role"]
          org_id?: string
          status?: Database["public"]["Enums"]["member_status"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      organizations: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          created_at: string
          description: string | null
          founded_year: number | null
          id: string
          industry: string | null
          logo_url: string | null
          org_name: string
          org_type: Database["public"]["Enums"]["org_type"]
          owner_user_id: string
          size: string | null
          updated_at: string
          verified_status: Database["public"]["Enums"]["verified_status"] | null
          website: string | null
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          created_at?: string
          description?: string | null
          founded_year?: number | null
          id?: string
          industry?: string | null
          logo_url?: string | null
          org_name: string
          org_type?: Database["public"]["Enums"]["org_type"]
          owner_user_id: string
          size?: string | null
          updated_at?: string
          verified_status?: Database["public"]["Enums"]["verified_status"] | null
          website?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          created_at?: string
          description?: string | null
          founded_year?: number | null
          id?: string
          industry?: string | null
          logo_url?: string | null
          org_name?: string
          org_type?: Database["public"]["Enums"]["org_type"]
          owner_user_id?: string
          size?: string | null
          updated_at?: string
          verified_status?: Database["public"]["Enums"]["verified_status"] | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organizations_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organizations_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          city: string | null
          country: string | null
          created_at: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      seeker_documents: {
        Row: {
          created_at: string
          doc_type: Database["public"]["Enums"]["doc_type"]
          file_name: string
          file_path: string
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          doc_type: Database["public"]["Enums"]["doc_type"]
          file_name: string
          file_path: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          doc_type?: Database["public"]["Enums"]["doc_type"]
          file_name?: string
          file_path?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "seeker_documents_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seeker_documents_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      seeker_profiles: {
        Row: {
          bio: string | null
          created_at: string
          current_title: string | null
          education_level: string | null
          expected_graduation_date: string | null
          expected_salary_max: number | null
          expected_salary_min: number | null
          headline: string | null
          is_profile_public: boolean | null
          license_status: string | null
          linkedin_url: string | null
          portfolio_url: string | null
          preferred_locations: Json
          primary_role: Database["public"]["Enums"]["role_type"]
          program: string | null
          resume_url: string | null
          school_name: string | null
          seeker_type: Database["public"]["Enums"]["seeker_type"]
          updated_at: string
          user_id: string
          willing_to_relocate: boolean | null
          years_experience: number | null
        }
        Insert: {
          bio?: string | null
          created_at?: string
          current_title?: string | null
          education_level?: string | null
          expected_graduation_date?: string | null
          expected_salary_max?: number | null
          expected_salary_min?: number | null
          headline?: string | null
          is_profile_public?: boolean | null
          license_status?: string | null
          linkedin_url?: string | null
          portfolio_url?: string | null
          preferred_locations?: Json
          primary_role?: Database["public"]["Enums"]["role_type"]
          program?: string | null
          resume_url?: string | null
          school_name?: string | null
          seeker_type: Database["public"]["Enums"]["seeker_type"]
          updated_at?: string
          user_id: string
          willing_to_relocate?: boolean | null
          years_experience?: number | null
        }
        Update: {
          bio?: string | null
          created_at?: string
          current_title?: string | null
          education_level?: string | null
          expected_graduation_date?: string | null
          expected_salary_max?: number | null
          expected_salary_min?: number | null
          headline?: string | null
          is_profile_public?: boolean | null
          license_status?: string | null
          linkedin_url?: string | null
          portfolio_url?: string | null
          preferred_locations?: Json
          primary_role?: Database["public"]["Enums"]["role_type"]
          program?: string | null
          resume_url?: string | null
          school_name?: string | null
          seeker_type?: Database["public"]["Enums"]["seeker_type"]
          updated_at?: string
          user_id?: string
          willing_to_relocate?: boolean | null
          years_experience?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "seeker_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      seeker_skills: {
        Row: {
          created_at: string
          id: string
          skill_name: string
          user_id: string
          weight: number
        }
        Insert: {
          created_at?: string
          id?: string
          skill_name: string
          user_id: string
          weight?: number
        }
        Update: {
          created_at?: string
          id?: string
          skill_name?: string
          user_id?: string
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "seeker_skills_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seeker_skills_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      seeker_specialty_interests: {
        Row: {
          created_at: string
          id: string
          specialty: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          specialty: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          specialty?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "seeker_specialty_interests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seeker_specialty_interests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "seeker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      wallet_transactions: {
        Row: {
          amount: number
          balance_after: number | null
          created_at: string | null
          description: string | null
          id: string
          type: string
          wallet_id: string
        }
        Insert: {
          amount: number
          balance_after?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          type: string
          wallet_id: string
        }
        Update: {
          amount?: number
          balance_after?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          type?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_transactions_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "employer_wallets"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      application_status:
      | "applied"
      | "shortlisted"
      | "interview"
      | "offer"
      | "hired"
      | "rejected"
      | "withdrawn"
      doc_type:
      | "resume"
      | "certificate"
      | "transcript"
      | "recommendation"
      | "license"
      | "other"
      employment_type:
      | "full_time"
      | "part_time"
      | "internship"
      | "contract"
      | "temporary"
      experience_level: "entry" | "junior" | "mid" | "senior"
      job_status: "draft" | "published" | "paused" | "closed"
      member_status: "active" | "invited" | "disabled"
      org_member_role: "owner" | "hr" | "manager"
      org_type: "clinic" | "lab" | "dental_group" | "supplier" | "other"
      role_type:
      | "dentist_gp"
      | "dentist_specialist"
      | "dental_assistant"
      | "dental_nurse"
      | "dental_hygienist"
      | "dental_therapist"
      | "receptionist"
      | "treatment_coordinator"
      | "lab_technician"
      | "clinic_manager"
      | "sterilization_technician"
      | "other"
      seeker_type: "student" | "fresh_grad" | "professional"
      user_role: "seeker" | "employer" | "admin"
      verified_status: "unverified" | "pending" | "verified" | "rejected"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}


export type SchemaName = Exclude<keyof Database, "__InternalSupabase">
type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
  | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
  | { schema: SchemaName },
  TableName extends PublicTableNameOrOptions extends { schema: SchemaName }
  ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
    Database[PublicTableNameOrOptions["schema"]]["Views"])
  : never = never,
> = PublicTableNameOrOptions extends { schema: SchemaName }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
    Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
  ? R
  : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
    PublicSchema["Views"])
  ? (PublicSchema["Tables"] &
    PublicSchema["Views"])[PublicTableNameOrOptions] extends {
      Row: infer R
    }
  ? R
  : never
  : never

export type TablesInsert<
  PublicTableNameOrOptions extends
  | keyof PublicSchema["Tables"]
  | { schema: SchemaName },
  TableName extends PublicTableNameOrOptions extends { schema: SchemaName }
  ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
  : never = never,
> = PublicTableNameOrOptions extends { schema: SchemaName }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
    Insert: infer I
  }
  ? I
  : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
  ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
    Insert: infer I
  }
  ? I
  : never
  : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
  | keyof PublicSchema["Tables"]
  | { schema: SchemaName },
  TableName extends PublicTableNameOrOptions extends { schema: SchemaName }
  ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
  : never = never,
> = PublicTableNameOrOptions extends { schema: SchemaName }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
    Update: infer U
  }
  ? U
  : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
  ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
    Update: infer U
  }
  ? U
  : never
  : never

export type Enums<
  PublicEnumNameOrOptions extends
  | keyof PublicSchema["Enums"]
  | { schema: SchemaName },
  EnumName extends PublicEnumNameOrOptions extends { schema: SchemaName }
  ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
  : never = never,
> = PublicEnumNameOrOptions extends { schema: SchemaName }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
  ? PublicSchema["Enums"][PublicEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
  | keyof PublicSchema["CompositeTypes"]
  | { schema: SchemaName },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: SchemaName
  }
  ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
  : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: SchemaName }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
  ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  public: {
    Enums: {
      application_status: [
        "applied",
        "shortlisted",
        "interview",
        "offer",
        "hired",
        "rejected",
        "withdrawn",
      ],
      doc_type: [
        "resume",
        "certificate",
        "transcript",
        "recommendation",
        "license",
        "other",
      ],
      employment_type: [
        "full_time",
        "part_time",
        "internship",
        "contract",
        "temporary",
      ],
      experience_level: ["entry", "junior", "mid", "senior"],
      job_status: ["draft", "published", "paused", "closed"],
      member_status: ["active", "invited", "disabled"],
      org_member_role: ["owner", "hr", "manager"],
      org_type: ["clinic", "lab", "dental_group", "supplier", "other"],
      role_type: [
        "dentist_gp",
        "dentist_specialist",
        "dental_assistant",
        "dental_nurse",
        "dental_hygienist",
        "dental_therapist",
        "receptionist",
        "treatment_coordinator",
        "lab_technician",
        "clinic_manager",
        "sterilization_technician",
        "other",
      ],
      seeker_type: ["student", "fresh_grad", "professional"],
      user_role: ["seeker", "employer", "admin"],
      verified_status: ["unverified", "pending", "verified", "rejected"],
    },
  },
} as const