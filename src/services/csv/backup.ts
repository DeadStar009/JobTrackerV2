import { getDb } from "@/db/client";
import { downloadFile } from "./csvUtils";

export async function downloadSqliteBackup() {
  const db = await getDb();
  const data = db.export();
  const blob = new Blob([data], { type: "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "jobos.sqlite";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
