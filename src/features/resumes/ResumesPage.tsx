import { DataTable } from "@/components/DataTable";
import { useResumesStore } from "@/store/resumesStore";
import { useApplicationsStore } from "@/store/applicationsStore";

export function ResumesPage() {
  const resumes = useResumesStore((s) => s.items);
  const applications = useApplicationsStore((s) => s.items);

  const usage = (version: string) =>
    applications.filter((app) => app.resume_version === version).length;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold">Resume Library</h2>
        <p className="text-xs text-muted">Track versions and performance.</p>
      </div>
      <DataTable
        columns={[
          { header: "Version", cell: (row) => row.version_name },
          { header: "Focus", cell: (row) => row.focus },
          { header: "Created", cell: (row) => row.creation_date },
          { header: "Usage", cell: (row) => usage(row.version_name) },
          { header: "File", cell: (row) => row.file_path },
        ]}
        data={resumes}
      />
    </div>
  );
}
