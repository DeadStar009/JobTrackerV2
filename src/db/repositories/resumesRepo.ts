import type { Resume } from "@/types";
import { getDb, persistDb, queryAll } from "../client";

export async function listResumes() {
  const db = await getDb();
  return queryAll<Resume>(db, "SELECT * FROM resumes ORDER BY creation_date DESC");
}

export async function createResume(resume: Resume) {
  const db = await getDb();
  db.run(
    `INSERT INTO resumes (
      id, version_name, focus, creation_date, file_path, notes, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      resume.id,
      resume.version_name,
      resume.focus,
      resume.creation_date,
      resume.file_path,
      resume.notes,
      resume.created_at,
      resume.updated_at,
    ]
  );
  await persistDb();
}

export async function updateResume(resume: Resume) {
  const db = await getDb();
  db.run(
    `UPDATE resumes SET
      version_name = ?, focus = ?, creation_date = ?, file_path = ?, notes = ?, updated_at = ?
    WHERE id = ?`,
    [
      resume.version_name,
      resume.focus,
      resume.creation_date,
      resume.file_path,
      resume.notes,
      resume.updated_at,
      resume.id,
    ]
  );
  await persistDb();
}

export async function deleteResume(id: string) {
  const db = await getDb();
  db.run("DELETE FROM resumes WHERE id = ?", [id]);
  await persistDb();
}
