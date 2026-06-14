import type { Interview } from "@/types";
import { getDb, persistDb, queryAll } from "../client";

export async function listInterviews() {
  const db = await getDb();
  return queryAll<Interview>(db, "SELECT * FROM interviews ORDER BY date DESC");
}

export async function createInterview(interview: Interview) {
  const db = await getDb();
  db.run(
    `INSERT INTO interviews (
      id, application_id, round_name, round_type, date, time, interviewer,
      feedback, result, notes, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      interview.id,
      interview.application_id,
      interview.round_name,
      interview.round_type,
      interview.date,
      interview.time,
      interview.interviewer,
      interview.feedback,
      interview.result,
      interview.notes,
      interview.created_at,
      interview.updated_at,
    ]
  );
  await persistDb();
}

export async function updateInterview(interview: Interview) {
  const db = await getDb();
  db.run(
    `UPDATE interviews SET
      application_id = ?, round_name = ?, round_type = ?, date = ?, time = ?, interviewer = ?,
      feedback = ?, result = ?, notes = ?, updated_at = ?
    WHERE id = ?`,
    [
      interview.application_id,
      interview.round_name,
      interview.round_type,
      interview.date,
      interview.time,
      interview.interviewer,
      interview.feedback,
      interview.result,
      interview.notes,
      interview.updated_at,
      interview.id,
    ]
  );
  await persistDb();
}

export async function deleteInterview(id: string) {
  const db = await getDb();
  db.run("DELETE FROM interviews WHERE id = ?", [id]);
  await persistDb();
}
