import { DataTable } from "@/components/DataTable";
import { useInterviewsStore } from "@/store/interviewsStore";
import { useApplicationsStore } from "@/store/applicationsStore";

export function InterviewsPage() {
  const interviews = useInterviewsStore((s) => s.items);
  const applications = useApplicationsStore((s) => s.items);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold">Interviews</h2>
        <p className="text-xs text-muted">Track every round and interviewer feedback.</p>
      </div>
      <DataTable
        columns={[
          { header: "Company", cell: (row) => applications.find((app) => app.id === row.application_id)?.company ?? "-" },
          { header: "Round", cell: (row) => row.round_name },
          { header: "Type", cell: (row) => row.round_type },
          { header: "Date", cell: (row) => row.date },
          { header: "Time", cell: (row) => row.time },
          { header: "Interviewer", cell: (row) => row.interviewer },
          { header: "Result", cell: (row) => row.result },
        ]}
        data={interviews}
      />
    </div>
  );
}
