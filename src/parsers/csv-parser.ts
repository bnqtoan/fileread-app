import Papa from 'papaparse';

export interface CsvData {
  headers: string[];
  rows: string[][];
  rowCount: number;
  columnCount: number;
}

export interface CsvParseOptions {
  hasHeader?: boolean;
  delimiter?: string;
}

export function parseCsv(
  content: string,
  options: CsvParseOptions = {}
): CsvData {
  const { hasHeader = true, delimiter } = options;

  const result = Papa.parse<string[]>(content, {
    delimiter: delimiter || undefined,
    skipEmptyLines: true,
  });

  const data = result.data;

  // Filter out fatal errors only, ignore warnings
  const fatalErrors = result.errors.filter(e => e.type === 'FieldMismatch');
  if (fatalErrors.length > 0) {
    throw new Error(`CSV parse error: ${fatalErrors[0].message}`);
  }

  if (data.length === 0) {
    return {
      headers: [],
      rows: [],
      rowCount: 0,
      columnCount: 0,
    };
  }

  const headers = hasHeader ? data[0] : data[0].map((_, i) => `Column ${i + 1}`);
  const rows = hasHeader ? data.slice(1) : data;

  return {
    headers,
    rows,
    rowCount: rows.length,
    columnCount: headers.length,
  };
}

export function getCellValue(
  data: CsvData,
  rowIndex: number,
  colIndex: number
): string | undefined {
  if (rowIndex < 0 || rowIndex >= data.rows.length) return undefined;
  if (colIndex < 0 || colIndex >= data.columnCount) return undefined;
  return data.rows[rowIndex][colIndex];
}

export function getRow(data: CsvData, rowIndex: number): string[] | undefined {
  if (rowIndex < 0 || rowIndex >= data.rows.length) return undefined;
  return data.rows[rowIndex];
}

export function getColumn(data: CsvData, colIndex: number): string[] {
  if (colIndex < 0 || colIndex >= data.columnCount) return [];
  return data.rows.map(row => row[colIndex] || '');
}

export function rowToObject(
  data: CsvData,
  rowIndex: number
): Record<string, string> | undefined {
  const row = getRow(data, rowIndex);
  if (!row) return undefined;

  const obj: Record<string, string> = {};
  data.headers.forEach((header, i) => {
    obj[header] = row[i] || '';
  });
  return obj;
}

export function formatRowAsCsv(headers: string[], row: string[]): string {
  const escape = (val: string) => {
    if (val.includes(',') || val.includes('"') || val.includes('\n')) {
      return `"${val.replace(/"/g, '""')}"`;
    }
    return val;
  };

  const headerLine = headers.map(escape).join(',');
  const rowLine = row.map(escape).join(',');
  return `${headerLine}\n${rowLine}`;
}
