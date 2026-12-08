import {createStore} from '../storage.js';
import {validateRecord} from './validate.js';
export function preview(user,parsed){
 return [...parsed].map(([module,rows])=>{
 const seen=new Set(createStore(user,module.config.key).read().map(r=>r.id));const additions=[];let skipped=0;
 for(const row of rows){const record=validateRecord(module.config,row);if(seen.has(record.id)){skipped++;continue;}seen.add(record.id);additions.push(record);}
 return {module,additions,skipped};
 });
}
export function merge(user,plan){
 let added=0;
 for(const item of plan){const store=createStore(user,item.module.config.key);const seen=new Set(store.read().map(r=>r.id));for(const row of item.additions){if(!seen.has(row.id)){store.save(row);seen.add(row.id);added++;}}}
 return added;
}
