import { parseApplicationsCsv } from "./applicationsCsv";
import { importApplications } from "@/db/repositories/importApplications";

export async function importApplicationsCsv(text: string) {
  const applications = parseApplicationsCsv(text);
  await importApplications(applications);
  return applications.length;
}
