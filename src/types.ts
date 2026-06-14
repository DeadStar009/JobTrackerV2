export type ApplicationStatus =
  | "Wishlist"
  | "Ready To Apply"
  | "Applied"
  | "OA Scheduled"
  | "OA Completed"
  | "Recruiter Screen"
  | "Technical Round"
  | "System Design"
  | "Manager Round"
  | "Final Round"
  | "Offer"
  | "Rejected"
  | "Withdrawn"
  | "Ghosted";

export type InterviewRoundType =
  | "Recruiter"
  | "Technical"
  | "Coding"
  | "System Design"
  | "Behavioral"
  | "Hiring Manager"
  | "Final";

export type NoteType =
  | "general"
  | "company"
  | "interview"
  | "networking";

export type Application = {
  id: string;
  company: string;
  role: string;
  location: string;
  salary_range: string;
  job_url: string;
  source: string;
  referral: string;
  status: ApplicationStatus;
  priority: string;
  date_saved: string;
  date_applied: string;
  resume_version: string;
  cover_letter_version: string;
  notes: string;
  tags: string[];
  created_at: string;
  updated_at: string;
};

export type Interview = {
  id: string;
  application_id: string;
  round_name: string;
  round_type: InterviewRoundType;
  date: string;
  time: string;
  interviewer: string;
  feedback: string;
  result: string;
  notes: string;
  created_at: string;
  updated_at: string;
};

export type Contact = {
  id: string;
  name: string;
  company: string;
  role: string;
  linkedin: string;
  email: string;
  phone: string;
  last_contact: string;
  relationship_strength: string;
  notes: string;
  created_at: string;
  updated_at: string;
};

export type Followup = {
  id: string;
  application_id: string;
  date_due: string;
  completed: number;
  priority: string;
  notes: string;
  created_at: string;
  updated_at: string;
};

export type Offer = {
  id: string;
  company: string;
  base_salary: number;
  bonus: number;
  equity: number;
  joining_bonus: number;
  benefits: string;
  deadline: string;
  created_at: string;
  updated_at: string;
};

export type Resume = {
  id: string;
  version_name: string;
  focus: string;
  creation_date: string;
  file_path: string;
  notes: string;
  created_at: string;
  updated_at: string;
};

export type CoverLetter = {
  id: string;
  version: string;
  target_role: string;
  date_created: string;
  file_path: string;
  created_at: string;
  updated_at: string;
};

export type Note = {
  id: string;
  note_type: NoteType;
  title: string;
  content_md: string;
  related_entity_type: string;
  related_entity_id: string;
  created_at: string;
  updated_at: string;
};

export type WeeklyReview = {
  id: string;
  week_start: string;
  wins_md: string;
  missed_md: string;
  stalled_md: string;
  followups_md: string;
  generated_at: string;
  created_at: string;
  updated_at: string;
};
