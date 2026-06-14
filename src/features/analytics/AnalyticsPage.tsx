import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useApplicationsStore } from "@/store/applicationsStore";
import { useInterviewsStore } from "@/store/interviewsStore";
import { useOffersStore } from "@/store/offersStore";

export function AnalyticsPage() {
  const applications = useApplicationsStore((s) => s.items);
  const interviews = useInterviewsStore((s) => s.items);
  const offers = useOffersStore((s) => s.items);

  const sourceData = Object.entries(
    applications.reduce((acc, app) => {
      acc[app.source] = (acc[app.source] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([source, count]) => ({ source, count }));

  const conversionData = [
    { stage: "Applied", value: applications.length },
    { stage: "Interview", value: interviews.length },
    { stage: "Offer", value: offers.length },
  ];

  const monthlyData = applications.reduce((acc, app) => {
    const month = app.date_applied.slice(0, 7);
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const monthlyTrend = Object.entries(monthlyData)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, count]) => ({ month, count }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Analytics</h2>
        <p className="text-xs text-muted">Source effectiveness and conversion metrics.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card-surface rounded-lg p-4">
          <h3 className="text-sm font-semibold">Source Performance</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceData}>
                <XAxis dataKey="source" stroke="#8B949E" fontSize={12} />
                <YAxis stroke="#8B949E" fontSize={12} />
                <Tooltip />
                <Bar dataKey="count" fill="#4F8CFF" isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card-surface rounded-lg p-4">
          <h3 className="text-sm font-semibold">Conversion Metrics</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionData}>
                <XAxis dataKey="stage" stroke="#8B949E" fontSize={12} />
                <YAxis stroke="#8B949E" fontSize={12} />
                <Tooltip />
                <Bar dataKey="value" fill="#2EA043" isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="card-surface rounded-lg p-4">
        <h3 className="text-sm font-semibold">Monthly Applications</h3>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyTrend}>
              <XAxis dataKey="month" stroke="#8B949E" fontSize={12} />
              <YAxis stroke="#8B949E" fontSize={12} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#8957E5" strokeWidth={2} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
