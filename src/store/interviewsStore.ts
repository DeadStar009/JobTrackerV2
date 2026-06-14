import { create } from "zustand";
import type { Interview } from "@/types";
import {
  createInterview,
  deleteInterview,
  listInterviews,
  updateInterview,
} from "@/db/repositories/interviewsRepo";

type InterviewsState = {
  items: Interview[];
  loading: boolean;
  load: () => Promise<void>;
  add: (item: Interview) => Promise<void>;
  update: (item: Interview) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

export const useInterviewsStore = create<InterviewsState>((set, get) => ({
  items: [],
  loading: false,
  load: async () => {
    set({ loading: true });
    const items = await listInterviews();
    set({ items, loading: false });
  },
  add: async (item) => {
    await createInterview(item);
    set({ items: [item, ...get().items] });
  },
  update: async (item) => {
    await updateInterview(item);
    set({ items: get().items.map((entry) => (entry.id === item.id ? item : entry)) });
  },
  remove: async (id) => {
    await deleteInterview(id);
    set({ items: get().items.filter((entry) => entry.id !== id) });
  },
}));
