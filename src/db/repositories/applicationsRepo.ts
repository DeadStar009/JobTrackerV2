import type { Application, ApplicationStatus } from "@/types";
import { getDb, persistDb, queryAll } from "../client";

export async function listApplications() {
  const db = await getDb();
  return queryAll<Application>(
    db,
    "SELECT * FROM applications ORDER BY date_applied DESC"
  ).map((row) => ({
    ...row,
    tags: JSON.parse(String(row.tags || "[]")),
  }));
}

export async function createApplication(app: Application) {
  const db = await getDb();
  db.run(
    `INSERT INTO applications (
      id, company, role, location, salary_range, job_url, source, referral,
      status, priority, date_saved, date_applied, resume_version,
      cover_letter_version, notes, tags, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  , [
      app.id,
      app.company,
      app.role,
      app.location,
      app.salary_range,
      app.job_url,
      app.source,
      app.referral,
      app.status,
      app.priority,
      app.date_saved,
      app.date_applied,
      app.resume_version,
      app.cover_letter_version,
      app.notes,
      JSON.stringify(app.tags),
      app.created_at,
      app.updated_at,
    ]
  );
  await persistDb();
}

export async function updateApplication(app: Application) {
  const db = await getDb();
  db.run(
    `UPDATE applications SET
      company = ?, role = ?, location = ?, salary_range = ?, job_url = ?, source = ?, referral = ?,
      status = ?, priority = ?, date_saved = ?, date_applied = ?, resume_version = ?,
      cover_letter_version = ?, notes = ?, tags = ?, updated_at = ?
    WHERE id = ?`,
    [
      app.company,
      app.role,
      app.location,
      app.salary_range,
      app.job_url,
      app.source,
      app.referral,
      app.status,
      app.priority,
      app.date_saved,
      app.date_applied,
      app.resume_version,
      app.cover_letter_version,
      app.notes,
      JSON.stringify(app.tags),
      app.updated_at,
      app.id,
    ]
  );
  await persistDb();
}

export async function deleteApplication(id: string) {
  const db = await getDb();
  db.run("DELETE FROM applications WHERE id = ?", [id]);
  await persistDb();
}

export async function updateApplicationStatus(id: string, status: ApplicationStatus) {
  const db = await getDb();
  db.run("UPDATE applications SET status = ?, updated_at = ? WHERE id = ?", [status, new Date().toISOString(), id]);
  await persistDb();
}
