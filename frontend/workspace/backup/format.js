import {catalog} from '../hub-data.js';
export function makeBackup(modules,selected){return {format:'campus-workspace',version:1,created:new Date().toISOString(),modules:Object.fromEntries(modules.filter(m=>selected.has(m.config.key)).map(m=>[m.config.key,m.rows]))};}
export function parseBackup(raw){
 const data=JSON.parse(raw);
 if(data?.format!=='campus-workspace'||data.version!==1||!data.modules||Array.isArray(data.modules)||typeof data.modules!=='object')throw new Error('Unsupported backup format.');
 const result=new Map();
 for(const [key,rows] of Object.entries(data.modules)){
 const module=catalog.find(m=>m.config.key===key);
 if(!module||!Array.isArray(rows)||rows.length>10000)throw new Error(`Invalid module: ${key}`);
 result.set(module,rows);
 }
 return result;
}
