import type { WeeklyReview } from "@/types";
import { getDb, persistDb, queryAll } from "../client";

export async function listWeeklyReviews() {
  const db = await getDb();
  return queryAll<WeeklyReview>(db, "SELECT * FROM weekly_reviews ORDER BY week_start DESC");
}

export async function createWeeklyReview(review: WeeklyReview) {
  const db = await getDb();
  db.run(
    `INSERT INTO weekly_reviews (
      id, week_start, wins_md, missed_md, stalled_md, followups_md, generated_at,
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      review.id,
      review.week_start,
      review.wins_md,
      review.missed_md,
      review.stalled_md,
      review.followups_md,
      review.generated_at,
      review.created_at,
      review.updated_at,
    ]
  );
  await persistDb();
}

export async function updateWeeklyReview(review: WeeklyReview) {
  const db = await getDb();
  db.run(
    `UPDATE weekly_reviews SET
      week_start = ?, wins_md = ?, missed_md = ?, stalled_md = ?, followups_md = ?,
      generated_at = ?, updated_at = ?
    WHERE id = ?`,
    [
      review.week_start,
      review.wins_md,
      review.missed_md,
      review.stalled_md,
      review.followups_md,
      review.generated_at,
      review.updated_at,
      review.id,
    ]
  );
  await persistDb();
}

export async function deleteWeeklyReview(id: string) {
  const db = await getDb();
  db.run("DELETE FROM weekly_reviews WHERE id = ?", [id]);
  await persistDb();
}
