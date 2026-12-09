import { estimate } from './metrics.js';
const money = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
export default function decorate(card,row,el) {
    const result = estimate(row);
    const list = el('dl');
    for (const [label,value] of [['Monthly costs',result.monthly],['Monthly balance',result.balance],['Initial funds needed',result.startup],['Funding gap',result.gap]]) {
        list.append(el('dt',label),el('dd',money.format(value)));
    }
    card.append(list);
    if (result.balance<0) card.append(el('p','Estimated monthly expenses exceed take-home pay.','workspace-note attention'));
    if (result.gap>0) card.append(el('p','Current savings do not cover the estimated move and first month.','workspace-note attention'));
}
