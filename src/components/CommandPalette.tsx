import { useMemo } from "react";
import { Command } from "cmdk";
import { useNavigate } from "react-router-dom";
import { useUiStore } from "@/store";

const navCommands = [
  { id: "nav-dashboard", label: "Go to Dashboard", path: "/" },
  { id: "nav-applications", label: "Go to Applications", path: "/applications" },
  { id: "nav-interviews", label: "Go to Interviews", path: "/interviews" },
  { id: "nav-networking", label: "Go to Networking", path: "/networking" },
  { id: "nav-followups", label: "Go to Follow-ups", path: "/followups" },
  { id: "nav-resumes", label: "Go to Resumes", path: "/resumes" },
  { id: "nav-cover-letters", label: "Go to Cover Letters", path: "/cover-letters" },
  { id: "nav-offers", label: "Go to Offers", path: "/offers" },
  { id: "nav-analytics", label: "Go to Analytics", path: "/analytics" },
  { id: "nav-notes", label: "Go to Notes", path: "/notes" },
  { id: "nav-weekly", label: "Go to Weekly Review", path: "/weekly-review" },
  { id: "nav-settings", label: "Go to Settings", path: "/settings" },
];

export function CommandPalette() {
  const navigate = useNavigate();
  const open = useUiStore((s) => s.commandPaletteOpen);
  const setOpen = useUiStore((s) => s.setCommandPalette);

  const commands = useMemo(() => navCommands, []);

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      className="fixed left-1/2 top-1/2 w-[90vw] max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-lg bg-surface/95 p-2 text-text shadow-soft"
    >
      <Command.Input
        placeholder="Type a command..."
        className="w-full bg-transparent px-3 py-2 text-sm text-text outline-none"
      />
      <Command.List className="max-h-72 overflow-y-auto p-2 text-sm">
        <Command.Empty className="py-6 text-center text-xs text-muted">
          No results found
        </Command.Empty>
        {commands.map((command) => (
          <Command.Item
            key={command.id}
            value={command.label}
            onSelect={() => {
              navigate(command.path);
              setOpen(false);
            }}
            className="cursor-pointer rounded-md px-3 py-2 text-sm aria-selected:bg-surface/80"
          >
            {command.label}
          </Command.Item>
        ))}
      </Command.List>
    </Command.Dialog>
  );
}
