import { downloadFile } from '../services/storage.js';
/** Export tabular rows as an RFC-4180 escaped CSV download. */
export function exportCsv(filename, headers, rows) {
    const csv = [headers, ...rows]
        .map((row) => row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
        .join('\n');
    downloadFile(filename, csv, 'text/csv;charset=utf-8');
}
