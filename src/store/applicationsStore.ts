import { create } from "zustand";
import type { Application, ApplicationStatus } from "@/types";
import {
  createApplication,
  deleteApplication,
  listApplications,
  updateApplication,
  updateApplicationStatus,
} from "@/db/repositories/applicationsRepo";

type ApplicationsState = {
  items: Application[];
  loading: boolean;
  load: () => Promise<void>;
  add: (app: Application) => Promise<void>;
  update: (app: Application) => Promise<void>;
  remove: (id: string) => Promise<void>;
  setStatus: (id: string, status: ApplicationStatus) => Promise<void>;
};

export const useApplicationsStore = create<ApplicationsState>((set, get) => ({
  items: [],
  loading: false,
  load: async () => {
    set({ loading: true });
    const items = await listApplications();
    set({ items, loading: false });
  },
  add: async (app) => {
    await createApplication(app);
    set({ items: [app, ...get().items] });
  },
  update: async (app) => {
    await updateApplication(app);
    set({ items: get().items.map((item) => (item.id === app.id ? app : item)) });
  },
  remove: async (id) => {
    await deleteApplication(id);
    set({ items: get().items.filter((item) => item.id !== id) });
  },
  setStatus: async (id, status) => {
    await updateApplicationStatus(id, status);
    set({
      items: get().items.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
    });
  },
}));
