import { DataTable } from "@/components/DataTable";
import { useOffersStore } from "@/store/offersStore";
import { formatCurrency } from "@/utils/format";

export function OffersPage() {
  const offers = useOffersStore((s) => s.items);

  const totalComp = (offer: typeof offers[number]) =>
    offer.base_salary + offer.bonus + offer.equity + offer.joining_bonus;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold">Offer Tracker</h2>
        <p className="text-xs text-muted">Side-by-side total compensation view.</p>
      </div>
      <DataTable
        columns={[
          { header: "Company", cell: (row) => row.company },
          { header: "Base", cell: (row) => formatCurrency(row.base_salary) },
          { header: "Bonus", cell: (row) => formatCurrency(row.bonus) },
          { header: "Equity", cell: (row) => formatCurrency(row.equity) },
          { header: "Join", cell: (row) => formatCurrency(row.joining_bonus) },
          { header: "Total", cell: (row) => formatCurrency(totalComp(row)) },
          { header: "Deadline", cell: (row) => row.deadline },
        ]}
        data={offers}
      />
    </div>
  );
}
