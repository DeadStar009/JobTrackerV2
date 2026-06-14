export function parseCsv(text: string) {
  const rows: string[][] = [];
  let current: string[] = [];
  let value = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        value += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      current.push(value.trim());
      value = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (value.length || current.length) {
        current.push(value.trim());
        rows.push(current);
      }
      value = "";
      current = [];
      if (char === "\r" && next === "\n") i += 1;
      continue;
    }

    value += char;
  }

  if (value.length || current.length) {
    current.push(value.trim());
    rows.push(current);
  }

  return rows.filter((row) => row.some((cell) => cell.length));
}

export function toCsv(headers: string[], rows: Array<Record<string, string | number>>) {
  const escape = (value: string | number) => {
    const text = String(value ?? "");
    if (text.includes(",") || text.includes("\n") || text.includes("\"")) {
      return `"${text.replace(/\"/g, '""')}"`;
    }
    return text;
  };

  const headerLine = headers.map((h) => escape(h)).join(",");
  const lines = rows.map((row) => headers.map((h) => escape(row[h] ?? "")).join(","));
  return [headerLine, ...lines].join("\n");
}

export function downloadFile(filename: string, content: string, type = "text/plain") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
