import { create } from "zustand";

type UiState = {
  commandPaletteOpen: boolean;
  quickAddOpen: boolean;
  globalSearchOpen: boolean;
  setCommandPalette: (open: boolean) => void;
  setQuickAdd: (open: boolean) => void;
  setGlobalSearch: (open: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  commandPaletteOpen: false,
  quickAddOpen: false,
  globalSearchOpen: false,
  setCommandPalette: (open) => set({ commandPaletteOpen: open }),
  setQuickAdd: (open) => set({ quickAddOpen: open }),
  setGlobalSearch: (open) => set({ globalSearchOpen: open }),
}));
