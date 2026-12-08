export function noteStore(user){
 const key=`campus.workspace.weekly.v1.${user.id}`;
 function read(){const value=JSON.parse(localStorage.getItem(key)||'{}');if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Invalid saved weekly reflections.');return value;}
 return {get(week){return read()[week.start]||{};},save(week,notes){const all=read();all[week.start]=Object.fromEntries(['wins','challenges','next'].map(k=>[k,String(notes[k]||'').trim().slice(0,2000)]));localStorage.setItem(key,JSON.stringify(all));}};
}
