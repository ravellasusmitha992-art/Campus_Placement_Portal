import { currentUser, readAll, node, showError } from '../hub-data.js';
import { search } from './search.js';
import { resultCard } from './result.js';
const $ = id=>document.getElementById(id);
try {
    const user=currentUser();
    let modules=readAll(user), limit=20;
    for(const m of modules) $('module').append(new Option(m.label,m.config.key));
    function render(){
        const results=search(modules,$('query').value,$('module').value,$('order').value);
        $('count').textContent=`Showing ${Math.min(limit,results.length)} of ${results.length} records`;
        $('results').replaceChildren();
        for(const result of results.slice(0,limit)) $('results').append(resultCard(result,$('query').value));
        if(!results.length) $('results').append(node('p','No matching records.'));
        $('more').hidden=results.length<=limit;
    }
    function reset(){limit=20;render();}
    $('query').oninput=reset;
    $('module').onchange=reset;
    $('order').onchange=reset;
    $('more').onclick=()=>{limit+=20;render();};
    window.addEventListener('storage',()=>{try{modules=readAll(user);render();}catch(error){showError(error);}});
    render();
} catch(error){showError(error);}
