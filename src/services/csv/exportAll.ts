import { exportAllTables } from "@/db/repositories/exportAll";
import { downloadFile, toCsv } from "./csvUtils";

export async function exportAllJson() {
  const data = await exportAllTables();
  downloadFile("jobos-backup.json", JSON.stringify(data, null, 2), "application/json");
}

export async function exportAllCsv() {
  const data = await exportAllTables();
  const tables = Object.entries(data).map(([name, rows]) => {
    if (!rows.length) return { name, csv: "" };
    const headers = Object.keys(rows[0]);
    return {
      name,
      csv: toCsv(headers, rows as Array<Record<string, string | number>>),
    };
  });

  tables.forEach((table) => {
    if (!table.csv) return;
    downloadFile(`${table.name}.csv`, table.csv, "text/csv");
  });
}
