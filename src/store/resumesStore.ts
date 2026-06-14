import { create } from "zustand";
import type { Resume } from "@/types";
import {
  createResume,
  deleteResume,
  listResumes,
  updateResume,
} from "@/db/repositories/resumesRepo";

type ResumesState = {
  items: Resume[];
  loading: boolean;
  load: () => Promise<void>;
  add: (item: Resume) => Promise<void>;
  update: (item: Resume) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

export const useResumesStore = create<ResumesState>((set, get) => ({
  items: [],
  loading: false,
  load: async () => {
    set({ loading: true });
    const items = await listResumes();
    set({ items, loading: false });
  },
  add: async (item) => {
    await createResume(item);
    set({ items: [item, ...get().items] });
  },
  update: async (item) => {
    await updateResume(item);
    set({ items: get().items.map((entry) => (entry.id === item.id ? item : entry)) });
  },
  remove: async (id) => {
    await deleteResume(id);
    set({ items: get().items.filter((entry) => entry.id !== id) });
  },
}));
