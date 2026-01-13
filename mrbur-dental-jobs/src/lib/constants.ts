import { UserRole, JobCategory, EmploymentType, ExperienceLevel, ApplicationStatus, JobStatus, SkillCategory, ProficiencyLevel, AlertFrequency } from '@/types';

// User Roles
export const USER_ROLES = UserRole;

// Job Categories
export const JOB_CATEGORIES = JobCategory;

export const JOB_CATEGORY_LABELS: Record<JobCategory, string> = {
  [JobCategory.DENTIST]: 'Dentist',
  [JobCategory.HYGIENIST]: 'Dental Hygienist',
  [JobCategory.DENTAL_ASSISTANT]: 'Dental Assistant',
  [JobCategory.DENTAL_TECHNICIAN]: 'Dental Technician',
  [JobCategory.STUDENT_INTERN]: 'Student/Intern',
  [JobCategory.OFFICE_MANAGER]: 'Office Manager',
  [JobCategory.RECEPTIONIST]: 'Receptionist',
  [JobCategory.OTHER]: 'Other',
};

// Employment Types
export const EMPLOYMENT_TYPES = EmploymentType;

export const EMPLOYMENT_TYPE_LABELS: Record<EmploymentType, string> = {
  [EmploymentType.FULL_TIME]: 'Full Time',
  [EmploymentType.PART_TIME]: 'Part Time',
  [EmploymentType.CONTRACT]: 'Contract',
  [EmploymentType.INTERNSHIP]: 'Internship',
  [EmploymentType.TEMPORARY]: 'Temporary',
};

// Experience Levels
export const EXPERIENCE_LEVELS = ExperienceLevel;

export const EXPERIENCE_LEVEL_LABELS: Record<ExperienceLevel, string> = {
  [ExperienceLevel.ENTRY]: 'Entry Level (0-2 years)',
  [ExperienceLevel.MID]: 'Mid Level (3-5 years)',
  [ExperienceLevel.SENIOR]: 'Senior Level (6-10 years)',
  [ExperienceLevel.EXECUTIVE]: 'Executive (10+ years)',
};

// Application Status
export const APPLICATION_STATUS = ApplicationStatus;

export const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  [ApplicationStatus.PENDING]: 'Pending Review',
  [ApplicationStatus.REVIEWED]: 'Reviewed',
  [ApplicationStatus.SHORTLISTED]: 'Shortlisted',
  [ApplicationStatus.INTERVIEWED]: 'Interviewed',
  [ApplicationStatus.REJECTED]: 'Not Selected',
  [ApplicationStatus.ACCEPTED]: 'Accepted',
};

export const APPLICATION_STATUS_COLORS: Record<ApplicationStatus, string> = {
  [ApplicationStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
  [ApplicationStatus.REVIEWED]: 'bg-blue-100 text-blue-800',
  [ApplicationStatus.SHORTLISTED]: 'bg-purple-100 text-purple-800',
  [ApplicationStatus.INTERVIEWED]: 'bg-indigo-100 text-indigo-800',
  [ApplicationStatus.REJECTED]: 'bg-red-100 text-red-800',
  [ApplicationStatus.ACCEPTED]: 'bg-green-100 text-green-800',
};

// Job Status
export const JOB_STATUS = JobStatus;

// Skill Categories
export const SKILL_CATEGORIES = SkillCategory;

// Proficiency Levels
export const PROFICIENCY_LEVELS = ProficiencyLevel;

// Salary Ranges (in USD annually)
export const SALARY_RANGES = [
  { label: 'Under $30,000', min: 0, max: 30000 },
  { label: '$30,000 - $50,000', min: 30000, max: 50000 },
  { label: '$50,000 - $70,000', min: 50000, max: 70000 },
  { label: '$70,000 - $90,000', min: 70000, max: 90000 },
  { label: '$90,000 - $120,000', min: 90000, max: 120000 },
  { label: '$120,000 - $150,000', min: 120000, max: 150000 },
  { label: 'Above $150,000', min: 150000, max: 999999 },
];

// Company Sizes
export const COMPANY_SIZES = {
  SMALL: '1-10',
  MEDIUM: '11-50',
  LARGE: '51-200',
  ENTERPRISE: '200+',
};

// Alert Frequencies
export const ALERT_FREQUENCIES = AlertFrequency;

// File Upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_RESUME_TYPES: ['.pdf', '.doc', '.docx'],
  ALLOWED_IMAGE_TYPES: ['.jpg', '.jpeg', '.png', '.webp'],
};

// Pagination
export const ITEMS_PER_PAGE = 12;
export const JOBS_PER_PAGE = 15;

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  FULL: 'MMMM dd, yyyy',
  SHORT: 'MM/dd/yyyy',
};

// Routes
export const ROUTES = {
  HOME: '/',
  JOBS: '/jobs',
  JOB_DETAIL: '/jobs/:id',
  ABOUT: '/about',
  CONTACT: '/contact',
  
  // Auth
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  
  // Job Seeker
  JOB_SEEKER_DASHBOARD: '/dashboard',
  JOB_SEEKER_PROFILE: '/dashboard/profile',
  MY_APPLICATIONS: '/dashboard/applications',
  SAVED_JOBS: '/dashboard/saved-jobs',
  JOB_ALERTS: '/dashboard/alerts',
  RESUME_BUILDER: '/dashboard/resume-builder',
  
  // Employer
  EMPLOYER_DASHBOARD: '/employer/dashboard',
  COMPANY_PROFILE: '/employer/profile',
  POST_JOB: '/employer/post-job',
  MANAGE_JOBS: '/employer/jobs',
  VIEW_APPLICATIONS: '/employer/applications',
  SEARCH_CANDIDATES: '/employer/candidates',
  
  // Admin
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_USERS: '/admin/users',
  ADMIN_JOBS: '/admin/jobs',
  ADMIN_ANALYTICS: '/admin/analytics',
} as const;