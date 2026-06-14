import { useMemo } from "react";
import { useFollowupsStore } from "@/store/followupsStore";
import { useApplicationsStore } from "@/store/applicationsStore";
import { Button } from "@/components/ui/button";

export function FollowupsPage() {
  const followups = useFollowupsStore((s) => s.items);
  const update = useFollowupsStore((s) => s.update);
  const applications = useApplicationsStore((s) => s.items);

  const today = new Date().toISOString().slice(0, 10);

  const grouped = useMemo(() => {
    return {
      dueToday: followups.filter((f) => f.date_due === today && !f.completed),
      overdue: followups.filter((f) => f.date_due < today && !f.completed),
      upcoming: followups.filter((f) => f.date_due > today && !f.completed),
      completed: followups.filter((f) => f.completed),
    };
  }, [followups, today]);

  const toggleComplete = async (id: string, completed: number) => {
    const target = followups.find((item) => item.id === id);
    if (!target) return;
    await update({ ...target, completed, updated_at: new Date().toISOString() });
  };

  const renderCards = (items: typeof followups) => (
    <div className="space-y-2">
      {items.map((item) => (
        <div key={item.id} className="card-surface rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text">
                {applications.find((app) => app.id === item.application_id)?.company ?? "Application"}
              </p>
              <p className="text-xs text-muted">Due {item.date_due}</p>
            </div>
            <Button
              size="sm"
              variant={item.completed ? "outline" : "default"}
              onClick={() => toggleComplete(item.id, item.completed ? 0 : 1)}
            >
              {item.completed ? "Reopen" : "Complete"}
            </Button>
          </div>
          <p className="mt-2 text-xs text-muted">{item.notes}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Follow-up Center</h2>
        <p className="text-xs text-muted">Stay ahead on every promised touchpoint.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Due Today</h3>
          {renderCards(grouped.dueToday)}
        </div>
        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Overdue</h3>
          {renderCards(grouped.overdue)}
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Upcoming</h3>
          {renderCards(grouped.upcoming)}
        </div>
        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Completed</h3>
          {renderCards(grouped.completed)}
        </div>
      </div>
    </div>
  );
}
