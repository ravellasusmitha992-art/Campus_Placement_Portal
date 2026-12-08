export function validateRecord(config,row){
 if(!row||typeof row!=='object'||Array.isArray(row)||typeof row.id!=='string'||!row.id||row.id.length>128)throw new Error('Invalid record identifier.');
 const clean={id:row.id,updated:typeof row.updated==='string'?row.updated.slice(0,40):new Date().toISOString()};
 for(const field of config.fields){
 const raw=row[field.key];
 if(raw!=null&&!['string','number'].includes(typeof raw))throw new Error(`Invalid ${field.label}`);
 const value=String(raw??'').trim();
 if(field.required&&!value)throw new Error(`${field.label} is required.`);
 if(value.length>(field.maxLength||2000))throw new Error(`${field.label} is too long.`);
 if(value&&field.options&&!field.options.includes(value))throw new Error(`Unknown ${field.label}`);
 if(value&&field.type==='number'){const n=Number(value);if(!Number.isFinite(n)||n<(field.min??-Infinity)||n>(field.max??Infinity))throw new Error(`Invalid ${field.label}`);}
 if(value&&field.type==='date'&&!/^\d{4}-\d{2}-\d{2}$/.test(value))throw new Error(`Invalid ${field.label}`);
 clean[field.key]=value;
 }
 if(typeof config.validate==='function')config.validate(clean);
 return clean;
}
