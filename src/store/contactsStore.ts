import { create } from "zustand";
import type { Contact } from "@/types";
import {
  createContact,
  deleteContact,
  listContacts,
  updateContact,
} from "@/db/repositories/contactsRepo";

type ContactsState = {
  items: Contact[];
  loading: boolean;
  load: () => Promise<void>;
  add: (item: Contact) => Promise<void>;
  update: (item: Contact) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

export const useContactsStore = create<ContactsState>((set, get) => ({
  items: [],
  loading: false,
  load: async () => {
    set({ loading: true });
    const items = await listContacts();
    set({ items, loading: false });
  },
  add: async (item) => {
    await createContact(item);
    set({ items: [item, ...get().items] });
  },
  update: async (item) => {
    await updateContact(item);
    set({ items: get().items.map((entry) => (entry.id === item.id ? item : entry)) });
  },
  remove: async (id) => {
    await deleteContact(id);
    set({ items: get().items.filter((entry) => entry.id !== id) });
  },
}));
