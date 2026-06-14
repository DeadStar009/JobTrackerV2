import { DataTable } from "@/components/DataTable";
import { useCoverLettersStore } from "@/store/coverLettersStore";

export function CoverLettersPage() {
  const letters = useCoverLettersStore((s) => s.items);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold">Cover Letter Library</h2>
        <p className="text-xs text-muted">Keep versions aligned to target roles.</p>
      </div>
      <DataTable
        columns={[
          { header: "Version", cell: (row) => row.version },
          { header: "Target Role", cell: (row) => row.target_role },
          { header: "Created", cell: (row) => row.date_created },
          { header: "File", cell: (row) => row.file_path },
        ]}
        data={letters}
      />
    </div>
  );
}
