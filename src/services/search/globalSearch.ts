import Fuse from "fuse.js";
import type { Application, Contact, Interview, Note } from "@/types";

export type SearchItem = {
  id: string;
  type: "application" | "interview" | "contact" | "note";
  title: string;
  subtitle: string;
};

export function buildSearchIndex(
  applications: Application[],
  interviews: Interview[],
  contacts: Contact[],
  notes: Note[]
) {
  const items: SearchItem[] = [
    ...applications.map((app) => ({
      id: app.id,
      type: "application" as const,
      title: `${app.company} - ${app.role}`,
      subtitle: app.status,
    })),
    ...interviews.map((interview) => ({
      id: interview.id,
      type: "interview" as const,
      title: `${interview.round_name}`,
      subtitle: interview.date,
    })),
    ...contacts.map((contact) => ({
      id: contact.id,
      type: "contact" as const,
      title: contact.name,
      subtitle: contact.company,
    })),
    ...notes.map((note) => ({
      id: note.id,
      type: "note" as const,
      title: note.title,
      subtitle: note.note_type,
    })),
  ];

  const fuse = new Fuse(items, {
    keys: ["title", "subtitle", "type"],
    threshold: 0.3,
  });

  return { items, fuse };
}
