import { useMemo, useState } from "react";
import { DataTable } from "@/components/DataTable";
import { KanbanBoard } from "@/components/KanbanBoard";
import { Timeline } from "@/components/Timeline";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/Tag";
import { StatusBadge } from "@/components/StatusBadge";
import { useApplicationsStore } from "@/store/applicationsStore";
import type { ApplicationStatus } from "@/types";

const views = ["Table", "Kanban", "Timeline"] as const;
const statuses: ApplicationStatus[] = [
  "Wishlist",
  "Ready To Apply",
  "Applied",
  "OA Scheduled",
  "OA Completed",
  "Recruiter Screen",
  "Technical Round",
  "System Design",
  "Manager Round",
  "Final Round",
  "Offer",
  "Rejected",
  "Withdrawn",
  "Ghosted",
];

export function ApplicationsPage() {
  const applications = useApplicationsStore((s) => s.items);
  const [view, setView] = useState<(typeof views)[number]>("Table");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string>("");

  const filtered = useMemo(() => {
    return applications.filter((app) => {
      const matchesQuery = `${app.company} ${app.role}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status ? app.status === status : true;
      return matchesQuery && matchesStatus;
    });
  }, [applications, query, status]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Applications</h2>
          <p className="text-sm text-muted">Track every role from wishlist to offer.</p>
        </div>
        <div className="pill flex items-center gap-2 px-2 py-1">
          {views.map((item) => (
            <Button
              key={item}
              variant={view === item ? "default" : "ghost"}
              size="sm"
              className={view === item ? "rounded-full" : "rounded-full text-muted"}
              onClick={() => setView(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>

      <div className="card-surface p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[220px]">
            <Input
              placeholder="Search company, role, or location"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div className="w-56">
            <Select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">All statuses</option>
              {statuses.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </Select>
          </div>
          <Tag label={`${filtered.length} results`} />
        </div>
      </div>

      {view === "Table" ? (
        <DataTable
          columns={[
            { header: "Company", cell: (row) => row.company },
            { header: "Role", cell: (row) => row.role },
            { header: "Location", cell: (row) => row.location },
            { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
            { header: "Priority", cell: (row) => row.priority },
            { header: "Applied", cell: (row) => row.date_applied },
          ]}
          data={filtered}
        />
      ) : null}

      {view === "Kanban" ? (
        <KanbanBoard items={filtered} columns={statuses.slice(0, 8)} />
      ) : null}

      {view === "Timeline" ? <Timeline items={filtered} /> : null}
    </div>
  );
}
