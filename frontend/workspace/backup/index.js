import {currentUser,readAll,node,showError,download} from '../hub-data.js';
import {makeBackup,parseBackup} from './format.js';
import {preview,merge} from './merge.js';
const $=id=>document.getElementById(id);
try{
 const user=currentUser();let plan=null;
 for(const m of readAll(user)){const label=node('label',m.label);const input=node('input');input.type='checkbox';input.value=m.config.key;input.checked=true;label.prepend(input);$('modules').append(label);}
 $('export').onclick=()=>{try{const selected=new Set([...$('modules').querySelectorAll('input:checked')].map(i=>i.value));if(!selected.size)throw new Error('Select at least one module.');download(JSON.stringify(makeBackup(readAll(user),selected),null,2),'workspace-backup.json','application/json');}catch(error){showError(error);}};
 let revision=0;
 $('file').onchange=async()=>{const request=++revision;plan=null;$('apply').disabled=true;$('preview').replaceChildren();try{const file=$('file').files[0];if(!file)return;if(file.size>10*1024*1024)throw new Error('Backup exceeds 10 MB.');const parsed=parseBackup(await file.text());if(request!==revision)return;plan=preview(user,parsed);for(const item of plan)$('preview').append(node('p',`${item.module.label}: ${item.additions.length} new, ${item.skipped} existing or duplicate`));$('apply').disabled=!plan.some(i=>i.additions.length);}catch(error){if(request===revision)showError(error);}};
 $('apply').onclick=()=>{if(!plan||!confirm('Merge new records without replacing existing ones?'))return;try{const count=merge(user,plan);$('message').textContent=`Imported ${count} records.`;}catch(error){showError(new Error(`Import stopped; some records may have been saved. ${error.message}`));}finally{plan=null;$('apply').disabled=true;$('file').value='';$('preview').replaceChildren();}};
}catch(error){showError(error);}
