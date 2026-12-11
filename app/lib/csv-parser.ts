/**
 * Robust CSV parser.
 * Handles quoted fields containing commas, escaped quotes (""),
 * newlines within quoted fields, blank cells, and special characters.
 */

export function parseCSV(csvText: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = "";
  let inQuotes = false;
  let i = 0;
  const len = csvText.length;

  while (i < len) {
    const char = csvText[i];

    if (inQuotes) {
      if (char === '"') {
        // Escaped quote ("") inside a quoted field
        if (i + 1 < len && csvText[i + 1] === '"') {
          currentField += '"';
          i += 2;
        } else {
          inQuotes = false;
          i++;
        }
      } else {
        currentField += char;
        i++;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
        i++;
      } else if (char === ',') {
        currentRow.push(currentField);
        currentField = "";
        i++;
      } else if (char === '\r') {
        i++;
        if (i < len && csvText[i] === '\n') i++;
        currentRow.push(currentField);
        currentField = "";
        rows.push(currentRow);
        currentRow = [];
      } else if (char === '\n') {
        currentRow.push(currentField);
        currentField = "";
        rows.push(currentRow);
        currentRow = [];
        i++;
      } else {
        currentField += char;
        i++;
      }
    }
  }

  // Handle final field/row when there's no trailing newline
  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  return rows;
}

export function parseCSVToObjects(csvText: string): Record<string, string>[] {
  const rows = parseCSV(csvText);
  if (rows.length === 0) return [];

  const headers = rows[0];
  const objects: Record<string, string>[] = [];

  for (let i = 1; i < rows.length; i++) {
    const row: Record<string, string> = {};
    for (let j = 0; j < headers.length; j++) {
      row[headers[j]] = rows[i][j] ?? "";
    }
    objects.push(row);
  }

  return objects;
}
