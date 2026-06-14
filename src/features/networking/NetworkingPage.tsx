import { DataTable } from "@/components/DataTable";
import { useContactsStore } from "@/store/contactsStore";
import { Tag } from "@/components/Tag";

export function NetworkingPage() {
  const contacts = useContactsStore((s) => s.items);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Networking CRM</h2>
          <p className="text-xs text-muted">Recruiters, referrals, and hiring managers.</p>
        </div>
        <Tag label={`${contacts.length} contacts`} />
      </div>
      <DataTable
        columns={[
          { header: "Name", cell: (row) => row.name },
          { header: "Company", cell: (row) => row.company },
          { header: "Role", cell: (row) => row.role },
          { header: "Last Contact", cell: (row) => row.last_contact },
          { header: "Strength", cell: (row) => row.relationship_strength },
          { header: "Email", cell: (row) => row.email },
        ]}
        data={contacts}
      />
    </div>
  );
}
