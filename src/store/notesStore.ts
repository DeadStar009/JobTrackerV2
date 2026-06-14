import { create } from "zustand";
import type { Note } from "@/types";
import { createNote, deleteNote, listNotes, updateNote } from "@/db/repositories/notesRepo";

type NotesState = {
  items: Note[];
  loading: boolean;
  load: () => Promise<void>;
  add: (item: Note) => Promise<void>;
  update: (item: Note) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

export const useNotesStore = create<NotesState>((set, get) => ({
  items: [],
  loading: false,
  load: async () => {
    set({ loading: true });
    const items = await listNotes();
    set({ items, loading: false });
  },
  add: async (item) => {
    await createNote(item);
    set({ items: [item, ...get().items] });
  },
  update: async (item) => {
    await updateNote(item);
    set({ items: get().items.map((entry) => (entry.id === item.id ? item : entry)) });
  },
  remove: async (id) => {
    await deleteNote(id);
    set({ items: get().items.filter((entry) => entry.id !== id) });
  },
}));
