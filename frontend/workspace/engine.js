import { createStore, exportCsv } from './storage.js';
export function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
}
export function start(config, metrics, decorate) {
    const user = session();
    if (!user || user.role !== 'student' || user.id == null) {
        location.replace('../login.html');
        return;
    }
    const store = createStore(user, config.key);
    const byId = id => document.getElementById(id);
    const form = byId('record-form');
    const message = byId('message');
    const filters = byId('filters');
    let editing = null;
    function report(error) { message.textContent = error.message || String(error); }
    function safely(fn) { try { fn(); } catch (error) { report(error); } }
    for (const field of config.fields) {
        const label = element('label', field.label);
        const input = element(field.options ? 'select' : field.type === 'textarea' ? 'textarea' : 'input');
        input.name = field.key;
        if (field.options) {
            for (const value of field.options) input.append(new Option(value, value));
        } else if (field.type !== 'textarea') input.type = field.type || 'text';
        if (field.required) input.required = true;
        for (const prop of ['min', 'max', 'step', 'maxLength', 'placeholder']) {
            if (field[prop] !== undefined) input[prop] = field[prop];
        }
        label.append(input);
        byId('fields').append(label);
    }
    const status = config.fields.find(field => field.key === 'status');
    if (status) for (const value of status.options) filters.append(new Option(value, value));
    function visible(rows) {
        const query = byId('search').value.trim().toLowerCase();
        return rows.filter(row => (!filters.value || row.status === filters.value) && config.fields.some(field => String(row[field.key] ?? '').toLowerCase().includes(query))).sort((a,b) => String(b.updated).localeCompare(String(a.updated)));
    }
    function reset() {
        editing = null;
        form.reset();
        byId('save').textContent = 'Add record';
    }
    function render() {
        const rows = store.read();
        const list = byId('records');
        const stats = byId('stats');
        stats.replaceChildren();
        for (const [label, value] of Object.entries(metrics(rows))) {
            const card = element('div', undefined, 'workspace-stat');
            card.append(element('span', label), element('strong', String(value)));
            stats.append(card);
        }
        list.replaceChildren();
        const shown = visible(rows);
        byId('count').textContent = `${shown.length} of ${rows.length} records`;
        if (!shown.length) list.append(element('p', 'No matching records. Add a record or clear filters.'));
        for (const row of shown) {
            const card = element('article', undefined, 'workspace-record');
            card.append(element('h3', String(row[config.fields[0].key] || 'Untitled')));
            const details = element('dl');
            for (const field of config.fields.slice(1)) {
                details.append(element('dt', field.label), element('dd', String(row[field.key] ?? '')));
            }
            card.append(details);
            decorate(card, row, element);
            const actions = element('div', undefined, 'workspace-actions');
            const edit = element('button', 'Edit');
            edit.onclick = () => {
                editing = row.id;
                for (const field of config.fields) form.elements.namedItem(field.key).value = row[field.key] ?? '';
                byId('save').textContent = 'Save changes';
                form.scrollIntoView({ block: 'start' });
                form.elements.namedItem(config.fields[0].key).focus();
            };
            const remove = element('button', 'Delete');
            remove.onclick = () => safely(() => {
                if (!confirm('Delete this record?')) return;
                store.remove(row.id);
                if (editing === row.id) reset();
                render();
            });
            actions.append(edit, remove);
            card.append(actions);
            list.append(card);
        }
    }
    form.addEventListener('submit', event => {
        event.preventDefault();
        safely(() => {
            const record = Object.fromEntries(new FormData(form));
            for (const field of config.fields) {
                record[field.key] = String(record[field.key] ?? '').trim();
                if (field.required && !record[field.key]) throw new Error(`${field.label} is required.`);
            }
            if (typeof config.validate === 'function') config.validate(record);
            if (editing) record.id = editing;
            store.save(record);
            reset();
            render();
            message.textContent = 'Saved on this browser.';
        });
    });
    byId('reset').onclick = reset;
    byId('search').oninput = () => safely(render);
    filters.onchange = () => safely(render);
    byId('export').onclick = () => safely(() => exportCsv(visible(store.read()), config.fields, `${config.key}.csv`));
    window.addEventListener('storage', () => safely(render));
    safely(render);
}
