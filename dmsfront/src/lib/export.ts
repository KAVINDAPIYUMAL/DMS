/**
 * Table Export Utilities
 * Shared clipboard, CSV/Excel download, and print helpers for data tables.
 */

export function copyTableToClipboard(
  headers: string[],
  rows: string[][]
): boolean {
  if (rows.length === 0) return false;
  const text = [headers.join('\t'), ...rows.map((r) => r.join('\t'))].join('\n');
  navigator.clipboard.writeText(text);
  return true;
}

function escapeCsvCell(value: string): string {
  return `"${value.replaceAll('"', '""')}"`;
}

export function downloadTableAsCsv(
  headers: string[],
  rows: string[][],
  filenamePrefix: string,
  includeBom = false
): boolean {
  if (rows.length === 0) return false;

  const headerLine = headers.map(escapeCsvCell).join(',');
  const rowLines = rows.map((row) => row.map(escapeCsvCell).join(','));
  const csvContent = (includeBom ? '\uFEFF' : '') + [headerLine, ...rowLines].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filenamePrefix}_${includeBom ? 'excel_' : ''}${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return true;
}

export function printCurrentView(): void {
  window.print();
}
