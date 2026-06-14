import { set } from "idb-keyval";
import { resetDb } from "@/db/client";

const STORAGE_KEY = "jobos-sqlite";

export async function restoreSqliteBackup(file: File) {
  const arrayBuffer = await file.arrayBuffer();
  await set(STORAGE_KEY, new Uint8Array(arrayBuffer));
  await resetDb();
}
