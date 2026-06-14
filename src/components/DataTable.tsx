import { ReactNode } from "react";
import { cn } from "@/utils/cn";

export type Column<T> = {
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
};

export function DataTable<T>({ columns, data }: { columns: Column<T>[]; data: T[] }) {
  return (
    <div className="overflow-hidden rounded-xl">
      <table className="min-w-full border-collapse text-left text-sm">
        <thead className="bg-surface/70 text-muted">
          <tr>
            {columns.map((col, index) => (
              <th key={index} className={cn("px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em]", col.className)}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="bg-base/50 hover:bg-surface/60">
              {columns.map((col, colIndex) => (
                <td key={colIndex} className={cn("px-4 py-3 text-text", col.className)}>
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
