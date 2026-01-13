export enum UserRole {
  JOB_SEEKER = 'job_seeker',
  EMPLOYER = 'employer',
  ADMIN = 'admin',
}

export interface Profile {
  id: string;
  role: UserRole;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface JobSeeker extends Profile {
  resume_url?: string;
  linkedin_url?: string;
  portfolio_url?: string;
  current_title?: string;
  years_experience?: number;
  location?: string;
  willing_to_relocate: boolean;
  preferred_job_type?: string[];
  expected_salary_min?: number;
  expected_salary_max?: number;
  about_me?: string;
  is_profile_public: boolean;
}

export interface Education {
  id: string;
  job_seeker_id: string;
  institution_name: string;
  degree: string;
  field_of_study: string;
  start_date: string;
  end_date?: string;
  is_current: boolean;
  description?: string;
}

export interface WorkExperience {
  id: string;
  job_seeker_id: string;
  company_name: string;
  job_title: string;
  location?: string;
  start_date: string;
  end_date?: string;
  is_current: boolean;
  description?: string;
}

export enum SkillCategory {
  CLINICAL = 'clinical',
  TECHNICAL = 'technical',
  SOFT = 'soft',
}

export enum ProficiencyLevel {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
  EXPERT = 'expert',
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
}

export interface JobSeekerSkill {
  job_seeker_id: string;
  skill_id: string;
  skill?: Skill;
  proficiency_level: ProficiencyLevel;
}

export interface Certification {
  id: string;
  job_seeker_id: string;
  name: string;
  issuing_organization: string;
  issue_date: string;
  expiry_date?: string;
  credential_id?: string;
  credential_url?: string;
}

export interface Employer extends Profile {
  company_name: string;
  company_size?: string;
  industry?: string;
  website?: string;
  logo_url?: string;
  description?: string;
  location?: string;
  is_verified: boolean;
  verification_date?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  profile?: Profile | JobSeeker | Employer;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData extends LoginCredentials {
  first_name: string;
  last_name: string;
  role: UserRole;
  company_name?: string;
}