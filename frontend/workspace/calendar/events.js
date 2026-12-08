import { titleOf } from '../hub-data.js';
import { dateKey } from './dates.js';
export function collect(modules) {
    return modules.flatMap(module => module.rows.flatMap(row => module.config.fields.filter(field => field.type === 'date').flatMap(field => {
        const date = dateKey(row[field.key]);
        return date ? [{date, title: titleOf(module,row), module, field: field.label, id: `${module.config.key}-${row.id}-${field.key}`, status: row.status}] : [];
    }))).sort((a,b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));
}
export function onDay(events, day, moduleKey) {
    return events.filter(e => e.date === day && (!moduleKey || e.module.config.key === moduleKey));
}
