import {localDay} from '../hub-data.js';
export function weekOf(date){const start=new Date(date.getFullYear(),date.getMonth(),date.getDate());start.setDate(start.getDate()-(start.getDay()+6)%7);const end=new Date(start);end.setDate(end.getDate()+6);return {start:localDay(start),end:localDay(end),date:start};}
export function moveWeek(date,delta){const next=new Date(date);next.setDate(next.getDate()+delta*7);return next;}
export function inWeek(value,week){return typeof value==='string'&&value>=week.start&&value<=week.end;}
