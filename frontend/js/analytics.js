
function analyticsEscape(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function loadAnalytics(){
 const user=requireRole('admin'); if(!user)return;
 const root=document.getElementById('analyticsRoot'); if(!root)return;
 root.innerHTML='<p class="muted">Loading placement statistics…</p>';
 try{
  const stats=await api('/admin/stats');
  const entries=[['Students',stats.students],['Companies',stats.companies],['Placement drives',stats.drives],['Applications',stats.applications],['Interviews',stats.interviews],['Results',stats.results]];
  const max=Math.max(1,...entries.map(x=>Number(x[1])||0));
  root.innerHTML=entries.map(([label,value])=>`<article class="analytics-card"><div class="muted">${analyticsEscape(label)}</div><div class="metric">${Number(value)||0}</div><div class="analytics-bar"><span style="width:${Math.max(0,Math.min(100,(Number(value)||0)/max*100))}%"></span></div></article>`).join('');
  document.getElementById('analyticsUpdated').textContent='Updated '+new Date().toLocaleString();
 }catch(error){root.innerHTML=`<p class="empty">${analyticsEscape(error.message)}. Check that the backend is running.</p>`}
}
