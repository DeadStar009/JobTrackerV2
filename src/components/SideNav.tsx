import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  KanbanSquare,
  CalendarClock,
  Users,
  ClipboardCheck,
  FileText,
  Mail,
  Briefcase,
  LineChart,
  StickyNote,
  CalendarRange,
  Settings,
} from "lucide-react";
import { cn } from "@/utils/cn";

const navItems = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard },
  { label: "Applications", to: "/applications", icon: KanbanSquare },
  { label: "Interviews", to: "/interviews", icon: CalendarClock },
  { label: "Networking", to: "/networking", icon: Users },
  { label: "Follow-ups", to: "/followups", icon: ClipboardCheck },
  { label: "Resumes", to: "/resumes", icon: FileText },
  { label: "Cover Letters", to: "/cover-letters", icon: Mail },
  { label: "Offers", to: "/offers", icon: Briefcase },
  { label: "Analytics", to: "/analytics", icon: LineChart },
  { label: "Notes", to: "/notes", icon: StickyNote },
  { label: "Weekly Review", to: "/weekly-review", icon: CalendarRange },
  { label: "Settings", to: "/settings", icon: Settings },
];

export function SideNav() {
  return (
    <aside className="flex h-full w-60 flex-col bg-base px-4 py-5">
      <div className="panel-muted px-3 py-2">
        <div className="text-[11px] uppercase tracking-[0.2em] text-muted">Workspace</div>
        <div className="mt-1 text-sm font-semibold text-text">JobOS</div>
      </div>
      <div className="mt-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-muted transition hover:bg-surface/60 hover:text-text",
                isActive && "bg-surface/80 text-text"
              )
            }
          >
            <item.icon size={14} />
            {item.label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
