export const schemaSql = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS applications (
  id TEXT PRIMARY KEY,
  company TEXT NOT NULL,
  role TEXT NOT NULL,
  location TEXT NOT NULL,
  salary_range TEXT NOT NULL,
  job_url TEXT NOT NULL,
  source TEXT NOT NULL,
  referral TEXT NOT NULL,
  status TEXT NOT NULL,
  priority TEXT NOT NULL,
  date_saved TEXT NOT NULL,
  date_applied TEXT NOT NULL,
  resume_version TEXT NOT NULL,
  cover_letter_version TEXT NOT NULL,
  notes TEXT NOT NULL,
  tags TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS interviews (
  id TEXT PRIMARY KEY,
  application_id TEXT NOT NULL,
  round_name TEXT NOT NULL,
  round_type TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  interviewer TEXT NOT NULL,
  feedback TEXT NOT NULL,
  result TEXT NOT NULL,
  notes TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (application_id) REFERENCES applications (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS contacts (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  role TEXT NOT NULL,
  linkedin TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  last_contact TEXT NOT NULL,
  relationship_strength TEXT NOT NULL,
  notes TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS followups (
  id TEXT PRIMARY KEY,
  application_id TEXT NOT NULL,
  date_due TEXT NOT NULL,
  completed INTEGER NOT NULL,
  priority TEXT NOT NULL,
  notes TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (application_id) REFERENCES applications (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS offers (
  id TEXT PRIMARY KEY,
  company TEXT NOT NULL,
  base_salary INTEGER NOT NULL,
  bonus INTEGER NOT NULL,
  equity INTEGER NOT NULL,
  joining_bonus INTEGER NOT NULL,
  benefits TEXT NOT NULL,
  deadline TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS resumes (
  id TEXT PRIMARY KEY,
  version_name TEXT NOT NULL,
  focus TEXT NOT NULL,
  creation_date TEXT NOT NULL,
  file_path TEXT NOT NULL,
  notes TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS cover_letters (
  id TEXT PRIMARY KEY,
  version TEXT NOT NULL,
  target_role TEXT NOT NULL,
  date_created TEXT NOT NULL,
  file_path TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS notes (
  id TEXT PRIMARY KEY,
  note_type TEXT NOT NULL,
  title TEXT NOT NULL,
  content_md TEXT NOT NULL,
  related_entity_type TEXT NOT NULL,
  related_entity_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS weekly_reviews (
  id TEXT PRIMARY KEY,
  week_start TEXT NOT NULL,
  wins_md TEXT NOT NULL,
  missed_md TEXT NOT NULL,
  stalled_md TEXT NOT NULL,
  followups_md TEXT NOT NULL,
  generated_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_applications_status ON applications (status);
CREATE INDEX IF NOT EXISTS idx_applications_date_applied ON applications (date_applied);
CREATE INDEX IF NOT EXISTS idx_applications_company ON applications (company);
CREATE INDEX IF NOT EXISTS idx_interviews_date ON interviews (date);
CREATE INDEX IF NOT EXISTS idx_followups_due ON followups (date_due);
CREATE INDEX IF NOT EXISTS idx_contacts_last_contact ON contacts (last_contact);
`;
