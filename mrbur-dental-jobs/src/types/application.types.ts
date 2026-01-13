import { Job } from './job.types';
import { JobSeeker } from './user.types';

export enum ApplicationStatus {
  PENDING = 'pending',
  REVIEWED = 'reviewed',
  SHORTLISTED = 'shortlisted',
  INTERVIEWED = 'interviewed',
  REJECTED = 'rejected',
  ACCEPTED = 'accepted',
}

export interface Application {
  id: string;
  job_id: string;
  job_seeker_id: string;
  resume_url?: string;
  cover_letter?: string;
  status: ApplicationStatus;
  applied_at: string;
  updated_at: string;
  job?: Job;
  job_seeker?: JobSeeker;
}

export interface ApplicationFormData {
  job_id: string;
  resume_url?: string;
  cover_letter?: string;
}

export interface ApplicationFilters {
  status?: ApplicationStatus[];
  job_id?: string;
  job_seeker_id?: string;
  date_from?: string;
  date_to?: string;
}

export interface ApplicationStats {
  total: number;
  pending: number;
  reviewed: number;
  shortlisted: number;
  interviewed: number;
  rejected: number;
  accepted: number;
}

export interface SavedJob {
  id: string;
  job_seeker_id: string;
  job_id: string;
  saved_at: string;
  job?: Job;
}

export enum AlertFrequency {
  DAILY = 'daily',
  WEEKLY = 'weekly',
}

export interface JobAlert {
  id: string;
  job_seeker_id: string;
  keywords?: string;
  location?: string;
  job_type?: string[];
  salary_min?: number;
  is_active: boolean;
  frequency: AlertFrequency;
  created_at: string;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  application_id?: string;
  subject?: string;
  body: string;
  is_read: boolean;
  sent_at: string;
}