import {localDay} from '../hub-data.js';
export function number(value){const n=Number(value);return value==null||value===''||!Number.isFinite(n)?null:n;}
export function mean(values){const valid=values.filter(n=>n!==null&&Number.isFinite(n));return valid.length?valid.reduce((a,b)=>a+b,0)/valid.length:null;}
export function periodRows(rows,days){
    const today=new Date();const start=new Date(today.getFullYear(),today.getMonth(),today.getDate()-days+1);
    return rows.filter(row=>/^\d{4}-\d{2}-\d{2}$/.test(row.date||'')&&row.date<=localDay(today)&&(!days||row.date>=localDay(start)));
}
export function group(rows,key){const groups=new Map();for(const row of rows){const name=row[key]||'Unspecified';if(!groups.has(name))groups.set(name,[]);groups.get(name).push(row);}return groups;}
export function format(value,suffix=''){return value===null?'Not recorded':`${Math.round(value*10)/10}${suffix}`;}
