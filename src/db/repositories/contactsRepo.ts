import type { Contact } from "@/types";
import { getDb, persistDb, queryAll } from "../client";

export async function listContacts() {
  const db = await getDb();
  return queryAll<Contact>(db, "SELECT * FROM contacts ORDER BY last_contact DESC");
}

export async function createContact(contact: Contact) {
  const db = await getDb();
  db.run(
    `INSERT INTO contacts (
      id, name, company, role, linkedin, email, phone, last_contact,
      relationship_strength, notes, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      contact.id,
      contact.name,
      contact.company,
      contact.role,
      contact.linkedin,
      contact.email,
      contact.phone,
      contact.last_contact,
      contact.relationship_strength,
      contact.notes,
      contact.created_at,
      contact.updated_at,
    ]
  );
  await persistDb();
}

export async function updateContact(contact: Contact) {
  const db = await getDb();
  db.run(
    `UPDATE contacts SET
      name = ?, company = ?, role = ?, linkedin = ?, email = ?, phone = ?, last_contact = ?,
      relationship_strength = ?, notes = ?, updated_at = ?
    WHERE id = ?`,
    [
      contact.name,
      contact.company,
      contact.role,
      contact.linkedin,
      contact.email,
      contact.phone,
      contact.last_contact,
      contact.relationship_strength,
      contact.notes,
      contact.updated_at,
      contact.id,
    ]
  );
  await persistDb();
}

export async function deleteContact(id: string) {
  const db = await getDb();
  db.run("DELETE FROM contacts WHERE id = ?", [id]);
  await persistDb();
}
