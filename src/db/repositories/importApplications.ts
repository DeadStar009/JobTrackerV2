import type { Application } from "@/types";
import { getDb, persistDb } from "../client";

export async function importApplications(apps: Application[]) {
  const db = await getDb();
  db.run("BEGIN TRANSACTION");
  for (const app of apps) {
    db.run(
      `INSERT OR REPLACE INTO applications (
        id, company, role, location, salary_range, job_url, source, referral,
        status, priority, date_saved, date_applied, resume_version,
        cover_letter_version, notes, tags, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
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
        JSON.stringify(app.tags ?? []),
        app.created_at,
        app.updated_at,
      ]
    );
  }
  db.run("COMMIT");
  await persistDb();
}
