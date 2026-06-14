import { getDb, queryAll } from "../client";

export async function exportAllTables() {
  const db = await getDb();
  return {
    applications: queryAll(db, "SELECT * FROM applications"),
    interviews: queryAll(db, "SELECT * FROM interviews"),
    contacts: queryAll(db, "SELECT * FROM contacts"),
    followups: queryAll(db, "SELECT * FROM followups"),
    offers: queryAll(db, "SELECT * FROM offers"),
    resumes: queryAll(db, "SELECT * FROM resumes"),
    cover_letters: queryAll(db, "SELECT * FROM cover_letters"),
    notes: queryAll(db, "SELECT * FROM notes"),
    weekly_reviews: queryAll(db, "SELECT * FROM weekly_reviews"),
  };
}
