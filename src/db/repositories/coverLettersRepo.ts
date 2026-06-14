import type { CoverLetter } from "@/types";
import { getDb, persistDb, queryAll } from "../client";

export async function listCoverLetters() {
  const db = await getDb();
  return queryAll<CoverLetter>(db, "SELECT * FROM cover_letters ORDER BY date_created DESC");
}

export async function createCoverLetter(letter: CoverLetter) {
  const db = await getDb();
  db.run(
    `INSERT INTO cover_letters (
      id, version, target_role, date_created, file_path, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      letter.id,
      letter.version,
      letter.target_role,
      letter.date_created,
      letter.file_path,
      letter.created_at,
      letter.updated_at,
    ]
  );
  await persistDb();
}

export async function updateCoverLetter(letter: CoverLetter) {
  const db = await getDb();
  db.run(
    `UPDATE cover_letters SET
      version = ?, target_role = ?, date_created = ?, file_path = ?, updated_at = ?
    WHERE id = ?`,
    [
      letter.version,
      letter.target_role,
      letter.date_created,
      letter.file_path,
      letter.updated_at,
      letter.id,
    ]
  );
  await persistDb();
}

export async function deleteCoverLetter(id: string) {
  const db = await getDb();
  db.run("DELETE FROM cover_letters WHERE id = ?", [id]);
  await persistDb();
}
