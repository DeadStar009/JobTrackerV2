import { create } from "zustand";
import type { Offer } from "@/types";
import {
  createOffer,
  deleteOffer,
  listOffers,
  updateOffer,
} from "@/db/repositories/offersRepo";

type OffersState = {
  items: Offer[];
  loading: boolean;
  load: () => Promise<void>;
  add: (item: Offer) => Promise<void>;
  update: (item: Offer) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

export const useOffersStore = create<OffersState>((set, get) => ({
  items: [],
  loading: false,
  load: async () => {
    set({ loading: true });
    const items = await listOffers();
    set({ items, loading: false });
  },
  add: async (item) => {
    await createOffer(item);
    set({ items: [item, ...get().items] });
  },
  update: async (item) => {
    await updateOffer(item);
    set({ items: get().items.map((entry) => (entry.id === item.id ? item : entry)) });
  },
  remove: async (id) => {
    await deleteOffer(id);
    set({ items: get().items.filter((entry) => entry.id !== id) });
  },
}));
