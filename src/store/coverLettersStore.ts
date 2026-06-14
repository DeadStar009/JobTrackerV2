import { create } from "zustand";
import type { CoverLetter } from "@/types";
import {
  createCoverLetter,
  deleteCoverLetter,
  listCoverLetters,
  updateCoverLetter,
} from "@/db/repositories/coverLettersRepo";

type CoverLettersState = {
  items: CoverLetter[];
  loading: boolean;
  load: () => Promise<void>;
  add: (item: CoverLetter) => Promise<void>;
  update: (item: CoverLetter) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

export const useCoverLettersStore = create<CoverLettersState>((set, get) => ({
  items: [],
  loading: false,
  load: async () => {
    set({ loading: true });
    const items = await listCoverLetters();
    set({ items, loading: false });
  },
  add: async (item) => {
    await createCoverLetter(item);
    set({ items: [item, ...get().items] });
  },
  update: async (item) => {
    await updateCoverLetter(item);
    set({ items: get().items.map((entry) => (entry.id === item.id ? item : entry)) });
  },
  remove: async (id) => {
    await deleteCoverLetter(id);
    set({ items: get().items.filter((entry) => entry.id !== id) });
  },
}));
