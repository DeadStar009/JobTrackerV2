import type { Offer } from "@/types";
import { getDb, persistDb, queryAll } from "../client";

export async function listOffers() {
  const db = await getDb();
  return queryAll<Offer>(db, "SELECT * FROM offers ORDER BY deadline ASC");
}

export async function createOffer(offer: Offer) {
  const db = await getDb();
  db.run(
    `INSERT INTO offers (
      id, company, base_salary, bonus, equity, joining_bonus, benefits,
      deadline, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      offer.id,
      offer.company,
      offer.base_salary,
      offer.bonus,
      offer.equity,
      offer.joining_bonus,
      offer.benefits,
      offer.deadline,
      offer.created_at,
      offer.updated_at,
    ]
  );
  await persistDb();
}

export async function updateOffer(offer: Offer) {
  const db = await getDb();
  db.run(
    `UPDATE offers SET
      company = ?, base_salary = ?, bonus = ?, equity = ?, joining_bonus = ?, benefits = ?,
      deadline = ?, updated_at = ?
    WHERE id = ?`,
    [
      offer.company,
      offer.base_salary,
      offer.bonus,
      offer.equity,
      offer.joining_bonus,
      offer.benefits,
      offer.deadline,
      offer.updated_at,
      offer.id,
    ]
  );
  await persistDb();
}

export async function deleteOffer(id: string) {
  const db = await getDb();
  db.run("DELETE FROM offers WHERE id = ?", [id]);
  await persistDb();
}
