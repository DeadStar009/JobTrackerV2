import { ReactNode } from "react";
import { SideNav } from "./SideNav";
import { TopBar } from "./TopBar";
import { CommandPalette } from "./CommandPalette";
import { QuickAddModal } from "./QuickAddModal";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full bg-base text-text font-sans">
      <SideNav />
      <div className="flex flex-1 flex-col gap-4 p-4">
        <TopBar />
        <main className="flex-1 overflow-y-auto rounded-2xl bg-surface/70 p-6 shadow-soft">
          {children}
        </main>
      </div>
      <CommandPalette />
      <QuickAddModal />
    </div>
  );
}
