import {node} from '../hub-data.js';
import {format} from './numbers.js';
export function stat(label,value){const card=node('div',null,'workspace-stat');card.append(node('span',label),node('strong',String(value)));return card;}
export function bars(target,items,describe,value){
    target.replaceChildren();
    if(!items.length)target.append(node('p','No matching records.'));
    for(const item of items){const card=node('article',null,'workspace-record');card.append(node('h3',item.label||item.title),node('p',describe(item)));const n=value(item);if(n!==null){const bar=node('progress');bar.max=100;bar.value=n;bar.setAttribute('aria-label',`${item.label||item.title}: ${format(n,'%')}`);card.append(bar);}target.append(card);}
}
