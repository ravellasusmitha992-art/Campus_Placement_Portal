import { localDay } from '../hub-data.js';
export function monthDays(year, month) {
    const first = new Date(year, month, 1);
    const offset = (first.getDay()+6)%7;
    const days = new Date(year, month+1, 0).getDate();
    return Array.from({length: Math.ceil((offset+days)/7)*7}, (_, i) => {
        const date = new Date(year, month, i-offset+1);
        return { key: localDay(date), number: date.getDate(), inMonth: date.getMonth() === month };
    });
}
export function dateKey(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
    const date = new Date(value+'T12:00:00');
    return Number.isNaN(date.getTime()) || localDay(date) !== value ? null : value;
}
