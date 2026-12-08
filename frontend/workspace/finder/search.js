import { titleOf } from '../hub-data.js';
import { normalize, tokens, score } from './query.js';
export function search(modules, query, moduleKey, order) {
    const terms = tokens(query);
    const results = [];
    for (const module of modules) {
        if (moduleKey && module.config.key !== moduleKey) continue;
        for (const row of module.rows) {
            const fields = module.config.fields.map((field,i)=>({value:normalize(row[field.key]),weight:i===0?5:1}));
            const rank = score(fields,terms);
            if (rank >= 0) results.push({module,row,rank,title:titleOf(module,row)});
        }
    }
    const recent = (a,b)=>String(b.row.updated||'').localeCompare(String(a.row.updated||''));
    return results.sort((a,b)=>order==='title'?a.title.localeCompare(b.title):order==='recent'?recent(a,b):b.rank-a.rank||recent(a,b));
}
