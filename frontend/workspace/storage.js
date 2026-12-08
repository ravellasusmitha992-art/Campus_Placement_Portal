export function createStore(user, key) {
    const name = `campus.workspace.v1.${user.id}.${key}`;
    function read() {
        const raw = localStorage.getItem(name);
        if (!raw) return [];
        const rows = JSON.parse(raw);
        if (!Array.isArray(rows)) throw new Error('Invalid saved records.');
        return rows;
    }
    function write(rows) {
        localStorage.setItem(name, JSON.stringify(rows));
    }
    function save(record) {
        const rows = read();
        const index = rows.findIndex(row => row.id === record.id);
        const next = { ...record, id: record.id || crypto.randomUUID(), updated: new Date().toISOString() };
        if (index < 0) rows.push(next);
        else rows[index] = next;
        write(rows);
        return next;
    }
    function remove(id) {
        write(read().filter(row => row.id !== id));
    }
    return { read, save, remove };
}
export function exportCsv(rows, fields, filename) {
    const quote = value => {
        let text = String(value ?? '');
        if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
        return '"' + text.replaceAll('"', '""') + '"';
    };
    const csv = [fields.map(field => quote(field.label)).join(','), ...rows.map(row => fields.map(field => quote(row[field.key])).join(','))].join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
