export enum JobCategory {
  DENTIST = 'dentist',
  HYGIENIST = 'hygienist',
  DENTAL_ASSISTANT = 'dental_assistant',
  DENTAL_TECHNICIAN = 'dental_technician',
  STUDENT_INTERN = 'student_intern',
  OFFICE_MANAGER = 'office_manager',
  RECEPTIONIST = 'receptionist',
  OTHER = 'other',
}

export enum EmploymentType {
  FULL_TIME = 'full_time',
  PART_TIME = 'part_time',
  CONTRACT = 'contract',
  INTERNSHIP = 'internship',
  TEMPORARY = 'temporary',
}

export enum ExperienceLevel {
  ENTRY = 'entry',
  MID = 'mid',
  SENIOR = 'senior',
  EXECUTIVE = 'executive',
}

export enum JobStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  CLOSED = 'closed',
  EXPIRED = 'expired',
}

export interface Job {
  id: string;
  employer_id: string;
  title: string;
  slug: string;
  category: JobCategory;
  employment_type: EmploymentType;
  experience_level: ExperienceLevel;
  location: string;
  is_remote: boolean;
  salary_min?: number;
  salary_max?: number;
  salary_currency: string;
  description: string;
  requirements?: string;
  benefits?: string;
  application_deadline?: string;
  status: JobStatus;
  views_count: number;
  applications_count: number;
  created_at: string;
  updated_at: string;
  employer?: {
    id: string;
    company_name: string;
    logo_url?: string;
    location?: string;
    is_verified: boolean;
  };
  skills?: {
    skill_id: string;
    skill: {
      id: string;
      name: string;
      category: string;
    };
  }[];
}

export interface JobFilters {
  search?: string;
  category?: JobCategory[];
  employment_type?: EmploymentType[];
  experience_level?: ExperienceLevel[];
  location?: string;
  is_remote?: boolean;
  salary_min?: number;
  salary_max?: number;
  posted_within_days?: number;
}

export interface JobFormData {
  title: string;
  category: JobCategory;
  employment_type: EmploymentType;
  experience_level: ExperienceLevel;
  location: string;
  is_remote: boolean;
  salary_min?: number;
  salary_max?: number;
  salary_currency: string;
  description: string;
  requirements?: string;
  benefits?: string;
  application_deadline?: string;
  skill_ids?: string[];
}

export interface SalaryRange {
  label: string;
  min: number;
  max: number;
}

export interface JobListResponse {
  jobs: Job[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}