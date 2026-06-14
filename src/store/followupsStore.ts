import { create } from "zustand";
import type { Followup } from "@/types";
import {
  createFollowup,
  deleteFollowup,
  listFollowups,
  updateFollowup,
} from "@/db/repositories/followupsRepo";

type FollowupsState = {
  items: Followup[];
  loading: boolean;
  load: () => Promise<void>;
  add: (item: Followup) => Promise<void>;
  update: (item: Followup) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

export const useFollowupsStore = create<FollowupsState>((set, get) => ({
  items: [],
  loading: false,
  load: async () => {
    set({ loading: true });
    const items = await listFollowups();
    set({ items, loading: false });
  },
  add: async (item) => {
    await createFollowup(item);
    set({ items: [item, ...get().items] });
  },
  update: async (item) => {
    await updateFollowup(item);
    set({ items: get().items.map((entry) => (entry.id === item.id ? item : entry)) });
  },
  remove: async (id) => {
    await deleteFollowup(id);
    set({ items: get().items.filter((entry) => entry.id !== id) });
  },
}));
