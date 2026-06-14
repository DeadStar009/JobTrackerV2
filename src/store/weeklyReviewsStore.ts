import { create } from "zustand";
import type { WeeklyReview } from "@/types";
import {
  createWeeklyReview,
  deleteWeeklyReview,
  listWeeklyReviews,
  updateWeeklyReview,
} from "@/db/repositories/weeklyReviewsRepo";

type WeeklyReviewsState = {
  items: WeeklyReview[];
  loading: boolean;
  load: () => Promise<void>;
  add: (item: WeeklyReview) => Promise<void>;
  update: (item: WeeklyReview) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

export const useWeeklyReviewsStore = create<WeeklyReviewsState>((set, get) => ({
  items: [],
  loading: false,
  load: async () => {
    set({ loading: true });
    const items = await listWeeklyReviews();
    set({ items, loading: false });
  },
  add: async (item) => {
    await createWeeklyReview(item);
    set({ items: [item, ...get().items] });
  },
  update: async (item) => {
    await updateWeeklyReview(item);
    set({ items: get().items.map((entry) => (entry.id === item.id ? item : entry)) });
  },
  remove: async (id) => {
    await deleteWeeklyReview(id);
    set({ items: get().items.filter((entry) => entry.id !== id) });
  },
}));
