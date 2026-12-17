import { Row } from '../models/resource.model';
import { Column } from '../models/resource.model';
import { statuses } from '../config/form-fields.config';

export function formatValue(row: Row, c: Column): string {
    const value = row[c.key];
    if (value === null || value === undefined)
        return '—';
    if (c.kind === 'money')
        return Number(value).toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₽';
    if (c.kind === 'date') {
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' });
    }
    if (c.kind === 'status')
        return statuses.find(s => s.value === value)?.label || String(value);
    return String(value);
}
export function rowTitle(row: Row) {
    return row['serviceName'] || row['clientName'] || row['client'] || [row['firstName'], row['lastName']].filter(Boolean).join(' ') || `Запись #${row['id']}`;
}
