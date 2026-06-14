import type { Note } from "@/types";
import { getDb, persistDb, queryAll } from "../client";

export async function listNotes() {
  const db = await getDb();
  return queryAll<Note>(db, "SELECT * FROM notes ORDER BY created_at DESC");
}

export async function createNote(note: Note) {
  const db = await getDb();
  db.run(
    `INSERT INTO notes (
      id, note_type, title, content_md, related_entity_type, related_entity_id,
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      note.id,
      note.note_type,
      note.title,
      note.content_md,
      note.related_entity_type,
      note.related_entity_id,
      note.created_at,
      note.updated_at,
    ]
  );
  await persistDb();
}

export async function updateNote(note: Note) {
  const db = await getDb();
  db.run(
    `UPDATE notes SET
      note_type = ?, title = ?, content_md = ?, related_entity_type = ?, related_entity_id = ?,
      updated_at = ?
    WHERE id = ?`,
    [
      note.note_type,
      note.title,
      note.content_md,
      note.related_entity_type,
      note.related_entity_id,
      note.updated_at,
      note.id,
    ]
  );
  await persistDb();
}

export async function deleteNote(id: string) {
  const db = await getDb();
  db.run("DELETE FROM notes WHERE id = ?", [id]);
  await persistDb();
}
