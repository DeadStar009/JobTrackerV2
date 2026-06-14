import type { Application } from "@/types";
import { StatusBadge } from "./StatusBadge";

export function Timeline({ items }: { items: Application[] }) {
  const sorted = [...items].sort((a, b) => b.date_applied.localeCompare(a.date_applied));
  return (
    <div className="space-y-3">
      {sorted.map((item) => (
        <div key={item.id} className="card-surface rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text">{item.company}</p>
              <p className="text-xs text-muted">{item.role}</p>
            </div>
            <div className="text-right">
              <StatusBadge status={item.status} />
              <p className="mt-1 text-xs text-muted">{item.date_applied}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
