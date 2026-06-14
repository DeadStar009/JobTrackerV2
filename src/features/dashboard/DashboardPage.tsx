import { useMemo } from "react";
import { StatCard } from "@/components/StatCard";
import { useApplicationsStore } from "@/store/applicationsStore";
import { useInterviewsStore } from "@/store/interviewsStore";
import { useOffersStore } from "@/store/offersStore";
import { formatPercent } from "@/utils/format";
import { Timeline } from "@/components/Timeline";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";

export function DashboardPage() {
  const applications = useApplicationsStore((s) => s.items);
  const interviews = useInterviewsStore((s) => s.items);
  const offers = useOffersStore((s) => s.items);

  const stats = useMemo(() => {
    const total = applications.length;
    const active = applications.filter((app) =>
      ["Applied", "Recruiter Screen", "Technical Round", "System Design", "Manager Round", "Final Round", "OA Scheduled", "OA Completed"].includes(app.status)
    ).length;
    const rejections = applications.filter((app) => app.status === "Rejected").length;
    const responseRate = total ? (interviews.length + offers.length) / total : 0;
    const interviewRate = total ? interviews.length / total : 0;
    const offerRate = total ? offers.length / total : 0;
    return { total, active, rejections, responseRate, interviewRate, offerRate };
  }, [applications, interviews, offers]);

  const funnelStages = useMemo(() => {
    const applied = applications.filter((a) => a.status !== "Wishlist" && a.status !== "Ready To Apply").length;
    const screening = applications.filter((a) =>
      ["OA Scheduled", "OA Completed", "Recruiter Screen"].includes(a.status)
    ).length;
    const interviewing = applications.filter((a) =>
      ["Technical Round", "System Design", "Manager Round", "Final Round"].includes(a.status)
    ).length;
    const offered = applications.filter((a) => a.status === "Offer").length;

    return [
      { label: "Applied", count: applied, color: "#6882B8" },
      { label: "Screening", count: screening, color: "#B8A06A" },
      { label: "Interviewing", count: interviewing, color: "#9878B8" },
      { label: "Offer", count: offered, color: "#5E9B7A" },
    ];
  }, [applications]);

  const upcomingInterviews = interviews
    .filter((item) => item.date)
    .slice(0, 4);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Dashboard</h2>
          <p className="text-sm text-muted">Your job search control room.</p>
        </div>
        <div className="panel-muted flex items-center gap-3 px-4 py-2 text-xs text-muted">
          <span className="uppercase tracking-[0.18em]">This Week</span>
          <span className="text-text">{applications.slice(0, 7).length} apps</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Applications" value={stats.total} tone="blue" />
        <StatCard title="Active Pipeline" value={stats.active} tone="purple" />
        <StatCard title="Offers" value={offers.length} tone="green" />
        <StatCard title="Rejections" value={stats.rejections} tone="red" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card-surface p-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Pipeline Rates</h3>
            <span className="text-xs text-muted">Snapshot</span>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="panel-muted px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Response</p>
              <p className="mt-2 text-lg font-semibold text-text">{formatPercent(stats.responseRate)}</p>
            </div>
            <div className="panel-muted px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Interview</p>
              <p className="mt-2 text-lg font-semibold text-text">{formatPercent(stats.interviewRate)}</p>
            </div>
            <div className="panel-muted px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Offer</p>
              <p className="mt-2 text-lg font-semibold text-text">{formatPercent(stats.offerRate)}</p>
            </div>
          </div>
        </div>
        <div className="card-surface p-4">
          <h3 className="text-sm font-semibold">Upcoming Interviews</h3>
          <div className="mt-3 space-y-3">
            {upcomingInterviews.map((item) => (
              <div key={item.id} className="panel-muted px-3 py-2">
                <div className="text-sm text-text">{item.round_name}</div>
                <div className="text-xs text-muted">{item.date} · {item.time}</div>
                <div className="text-xs text-muted">{item.interviewer}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card-surface p-4 lg:col-span-2">
          <h3 className="text-sm font-semibold">Recent Applications</h3>
          <div className="mt-3">
            <DataTable
              columns={[
                { header: "Company", cell: (row) => row.company },
                { header: "Role", cell: (row) => row.role },
                { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
                { header: "Applied", cell: (row) => row.date_applied },
              ]}
              data={applications.slice(0, 6)}
            />
          </div>
        </div>
        <div className="card-surface p-4">
          <h3 className="text-sm font-semibold">Pipeline Funnel</h3>
          <div className="mt-4 space-y-2">
            {funnelStages.map((stage, i) => {
              const prev = i > 0 ? funnelStages[i - 1] : null;
              const convRate = prev && prev.count > 0
                ? Math.round((stage.count / prev.count) * 100)
                : null;
              const maxCount = Math.max(funnelStages[0].count, 1);
              const barPct = Math.max(Math.round((stage.count / maxCount) * 100), 3);

              return (
                <div key={stage.label}>
                  {convRate !== null && (
                    <div className="flex items-center justify-center gap-2 py-1">
                      <span className="text-[10px] text-muted">
                        {convRate}% from {prev.label.toLowerCase()}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="h-8 w-full rounded-md bg-white/[0.04]">
                        <div
                          className="h-full rounded-md transition-all"
                          style={{
                            width: `${barPct}%`,
                            backgroundColor: stage.color,
                            opacity: 0.35,
                          }}
                        />
                      </div>
                    </div>
                    <div className="flex w-24 items-center justify-between shrink-0">
                      <span className="text-xs text-text font-medium">{stage.count}</span>
                      <span className="text-[11px] text-muted">{stage.label}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card-surface p-4">
        <h3 className="text-sm font-semibold">Activity Timeline</h3>
        <div className="mt-3">
          <Timeline items={applications.slice(0, 6)} />
        </div>
      </div>
    </div>
  );
}
