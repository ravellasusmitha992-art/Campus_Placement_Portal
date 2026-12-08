import { node, link } from '../hub-data.js';
import { normalize, tokens } from './query.js';
export function resultCard(result, query) {
    const card = node('article',null,'workspace-record');
    card.append(node('h3',result.title),node('p',result.module.label,'muted'));
    const terms = tokens(query);
    const matches = result.module.config.fields.slice(1).filter(field=>terms.some(term=>normalize(result.row[field.key]).includes(term))).slice(0,4);
    const dl = node('dl');
    for (const field of matches) dl.append(node('dt',field.label),node('dd',String(result.row[field.key]).slice(0,300)));
    card.append(dl,link(result.module));
    return card;
}
