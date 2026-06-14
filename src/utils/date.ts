export function toISODate(value: Date) {
  return value.toISOString().slice(0, 10);
}

export function toTime(value: Date) {
  return value.toTimeString().slice(0, 5);
}

export function formatDate(value?: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString();
}
