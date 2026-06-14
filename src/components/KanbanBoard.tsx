import type { Application, ApplicationStatus } from "@/types";
import { StatusBadge } from "./StatusBadge";

export function KanbanBoard({
  items,
  columns,
}: {
  items: Application[];
  columns: ApplicationStatus[];
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-4">
      {columns.map((status) => (
        <div key={status} className="card-surface rounded-lg p-3">
          <div className="flex items-center justify-between">
            <StatusBadge status={status} />
            <span className="text-xs text-muted">
              {items.filter((item) => item.status === status).length}
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {items
              .filter((item) => item.status === status)
              .map((item) => (
                <div key={item.id} className="rounded-md bg-base/70 p-2">
                  <div className="text-xs text-text">{item.company}</div>
                  <div className="text-xs text-muted">{item.role}</div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
