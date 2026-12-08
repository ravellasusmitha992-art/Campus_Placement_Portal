import { currentUser, readAll, localDay, node, link, showError, download } from '../hub-data.js';
import { monthDays } from './dates.js';
import { collect, onDay } from './events.js';
import { calendarFile } from './ical.js';
const $ = id => document.getElementById(id);
try {
    const user = currentUser();
    const modules = readAll(user);
    const events = collect(modules);
    let month = new Date();
    let selected = localDay(month);
    for (const module of modules) $('module').append(new Option(module.label,module.config.key));
    function render() {
        $('month').textContent = month.toLocaleDateString(undefined,{month:'long',year:'numeric'});
        $('calendar').replaceChildren();
        for (const day of ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']) $('calendar').append(node('span',day,'weekday'));
        for (const day of monthDays(month.getFullYear(),month.getMonth())) {
            const count = onDay(events,day.key,$('module').value).length;
            const button = node('button',day.number);
            button.classList.toggle('outside',!day.inMonth);
            button.classList.toggle('selected',day.key===selected);
            button.setAttribute('aria-label',`${day.key}: ${count} events`);
            button.setAttribute('aria-pressed',String(day.key===selected));
            if(count) button.append(node('small',`${count} item${count===1?'':'s'}`));
            button.onclick = () => {selected=day.key;month=new Date(day.key+'T12:00:00');render();};
            $('calendar').append(button);
        }
        $('selected').textContent = selected;
        $('events').replaceChildren();
        const matches = onDay(events,selected,$('module').value);
        if(!matches.length) $('events').append(node('p','No dated records.'));
        for(const e of matches){const card=node('article',null,'workspace-record');card.append(node('h3',e.title),node('p',`${e.field} · ${e.status || 'No status'}`),link(e.module));$('events').append(card);}
    }
    function move(delta){month=new Date(month.getFullYear(),month.getMonth()+delta,1);selected=localDay(month);render();}
    $('prev').onclick=()=>move(-1);
    $('next').onclick=()=>move(1);
    $('today').onclick=()=>{month=new Date();selected=localDay(month);render();};
    $('module').onchange=render;
    $('export').onclick=()=>download(calendarFile(events.filter(e=>!$('module').value||e.module.config.key===$('module').value)),'placement.ics','text/calendar');
    render();
} catch(error){showError(error);}
