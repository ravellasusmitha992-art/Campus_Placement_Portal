export function normalize(value) {
    return String(value ?? '').normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase();
}
export function tokens(query) {
    return [...new Set(normalize(query).trim().split(/\s+/).filter(Boolean))].slice(0,20);
}
export function score(fields, terms) {
    let total = 0;
    for (const term of terms) {
        let best = 0;
        for (const field of fields) {
            if (field.value.includes(term)) best = Math.max(best,field.weight*(field.value.startsWith(term)?2:1));
        }
        if (!best) return -1;
        total += best;
    }
    return total;
}
