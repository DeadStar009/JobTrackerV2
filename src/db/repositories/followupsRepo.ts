import type { Followup } from "@/types";
import { getDb, persistDb, queryAll } from "../client";

export async function listFollowups() {
  const db = await getDb();
  return queryAll<Followup>(db, "SELECT * FROM followups ORDER BY date_due ASC");
}

export async function createFollowup(followup: Followup) {
  const db = await getDb();
  db.run(
    `INSERT INTO followups (
      id, application_id, date_due, completed, priority, notes, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      followup.id,
      followup.application_id,
      followup.date_due,
      followup.completed,
      followup.priority,
      followup.notes,
      followup.created_at,
      followup.updated_at,
    ]
  );
  await persistDb();
}

export async function updateFollowup(followup: Followup) {
  const db = await getDb();
  db.run(
    `UPDATE followups SET
      application_id = ?, date_due = ?, completed = ?, priority = ?, notes = ?, updated_at = ?
    WHERE id = ?`,
    [
      followup.application_id,
      followup.date_due,
      followup.completed,
      followup.priority,
      followup.notes,
      followup.updated_at,
      followup.id,
    ]
  );
  await persistDb();
}

export async function deleteFollowup(id: string) {
  const db = await getDb();
  db.run("DELETE FROM followups WHERE id = ?", [id]);
  await persistDb();
}
