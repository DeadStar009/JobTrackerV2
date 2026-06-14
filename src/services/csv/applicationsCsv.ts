import type { Application, ApplicationStatus } from "@/types";
import { createId } from "@/utils/ids";
import { parseCsv, toCsv } from "./csvUtils";

const headers = [
  "id",
  "company",
  "role",
  "location",
  "salary_range",
  "job_url",
  "source",
  "referral",
  "status",
  "priority",
  "date_saved",
  "date_applied",
  "resume_version",
  "cover_letter_version",
  "notes",
  "tags",
];

export function parseApplicationsCsv(text: string) {
  const rows = parseCsv(text);
  if (!rows.length) return [] as Application[];
  const [headerRow, ...data] = rows;
  const indexMap = new Map<string, number>();
  headerRow.forEach((key, idx) => indexMap.set(key.trim(), idx));

  return data.map((row) => {
    const get = (key: string) => row[indexMap.get(key) ?? -1] ?? "";
    const tags = get("tags")
      .split("|")
      .map((item) => item.trim())
      .filter(Boolean);
    const now = new Date().toISOString();
    return {
      id: get("id") || createId(),
      company: get("company"),
      role: get("role"),
      location: get("location"),
      salary_range: get("salary_range"),
      job_url: get("job_url"),
      source: get("source"),
      referral: get("referral"),
      status: (get("status") || "Applied") as ApplicationStatus,
      priority: get("priority") || "Medium",
      date_saved: get("date_saved"),
      date_applied: get("date_applied"),
      resume_version: get("resume_version"),
      cover_letter_version: get("cover_letter_version"),
      notes: get("notes"),
      tags,
      created_at: now,
      updated_at: now,
    } satisfies Application;
  });
}

export function exportApplicationsCsv(items: Application[]) {
  return toCsv(
    headers,
    items.map((item) => ({
      ...item,
      tags: item.tags.join("|"),
    }))
  );
}
