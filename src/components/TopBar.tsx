import { Search, Command, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { useUiStore } from "@/store";
import { GlobalSearch } from "./GlobalSearch";
import { useShortcuts } from "@/services/shortcuts/shortcuts";

export function TopBar() {
  const setCommandPalette = useUiStore((s) => s.setCommandPalette);
  const setQuickAdd = useUiStore((s) => s.setQuickAdd);
  const setGlobalSearch = useUiStore((s) => s.setGlobalSearch);

  useShortcuts({
    "Meta+K": () => setCommandPalette(true),
    "Ctrl+K": () => setCommandPalette(true),
    "Meta+N": () => setQuickAdd(true),
    "Ctrl+N": () => setQuickAdd(true),
    "Meta+F": () => setGlobalSearch(true),
    "Ctrl+F": () => setGlobalSearch(true),
  });

  return (
    <header className="flex items-center justify-between rounded-2xl bg-surface/60 px-4 py-3 shadow-soft">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="pill flex items-center gap-2 px-3 py-2 text-xs text-muted hover:text-text"
          onClick={() => setGlobalSearch(true)}
        >
          <Search size={14} />
          Search
          <span className="ml-2 rounded-full px-2 py-0.5 text-[10px] text-muted">Ctrl+F</span>
        </button>
        <button
          type="button"
          className="pill flex items-center gap-2 px-3 py-2 text-xs text-muted hover:text-text"
          onClick={() => setCommandPalette(true)}
        >
          <Command size={14} />
          Command
        </button>
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={() => setQuickAdd(true)}>
          <Plus size={14} />
          <span className="ml-2 text-xs">Quick Add</span>
        </Button>
      </div>
      <GlobalSearch />
    </header>
  );
}
