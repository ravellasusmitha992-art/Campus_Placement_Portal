async function loadStudent(){const u=requireRole('student');if(!u)return;document.querySelectorAll('[data-user-name]').forEach(e=>e.textContent=u.name);try{const [p,apps,ints,res,notes,drives]=await Promise.all([api('/students/'+u.id),api('/students/'+u.id+'/applications'),api('/students/'+u.id+'/interviews'),api('/students/'+u.id+'/results'),api('/students/'+u.id+'/notifications'),api('/drives')]);updateUnreadNotificationCount(notes);if(document.getElementById('cgpa'))document.getElementById('cgpa').textContent=p.data.cgpa||'-';if(document.getElementById('appCount'))document.getElementById('appCount').textContent=apps.length;if(document.getElementById('interviewCount'))document.getElementById('interviewCount').textContent=ints.length;if(document.getElementById('resultCount'))document.getElementById('resultCount').textContent=res.length;renderDrives(drives,u.id);renderRows('applicationsBody',apps,a=>[a.company,a.role,a.appliedDate||'',badge(a.status),a.registrationDetails||'-',a.applicationLink?`<a href="${a.applicationLink}" target="_blank" rel="noopener noreferrer">Company Registration</a>`:'-']);renderRows('interviewsBody',ints,a=>[a.company,a.role,a.round,a.date+' '+a.time,a.venue,badge(a.status), (a.status==='SCHEDULED'?'<button class="btn secondary" onclick="markInterviewAttempted('+a.id+')">Mark Attempted</button>':'')]);renderRows('resultsBody',res,a=>[a.company,a.role,a.package+' LPA',badge(a.status,a.status==='SELECTED'),a.joiningDate||'-']);renderRows('notificationsBody',notes,n=>[n.title,n.message,n.createdDate,badge(n.read?'READ':'NEW',n.read),n.read?'':'<button class="btn secondary" onclick="markNotificationRead('+n.id+')">Mark Read</button>']);}catch(e){toast(e.message)}}
function updateUnreadNotificationCount(notifications){const badgeElement=document.getElementById('unreadNotificationCount');if(!badgeElement)return;const count=notifications.filter(notification=>notification.read===false).length;badgeElement.textContent=String(count);badgeElement.hidden=count===0;badgeElement.setAttribute('aria-label',count+' unread notifications')}
function badge(v,green=false){return '<span class="badge '+(green?'green':(v==='REJECTED'?'red':''))+'">'+v+'</span>'}
function renderRows(id,rows,fn){const el=document.getElementById(id);if(!el)return;el.innerHTML=rows.length?rows.map(r=>'<tr>'+fn(r).map(x=>'<td>'+x+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="8" class="empty">No records found</td></tr>'}
async function renderDrives(drives,studentId){const el=document.getElementById('drives');if(!el)return;el.innerHTML=drives.map(d=>`<div class="card"><div class="section-title"><h3>${d.company}</h3>${badge(d.status,d.status==='REGISTRATION_OPEN')}</div><p><b>${d.jobRole}</b> Â· ${d.jobLocation} Â· ${d.salaryPackage} LPA</p><p class="muted">Registration: ${d.regStartDate} to ${d.regEndDate}</p><p class="muted">CGPA ${d.minCgpa} Â· 10th ${d.minTenthPercentage}% Â· 12th ${d.minTwelfthPercentage}% Â· Max backlogs ${d.maxBacklogs}</p><p>${d.jobDescription||''}</p><div class="actions">${d.applicationLink?`<a class="btn secondary" href="${d.applicationLink}" target="_blank" rel="noopener noreferrer">Company Registration</a>`:''}<button class="btn secondary" onclick="checkEligibility(${d.id},${studentId})">Check eligibility</button></div></div>`).join('')}
function openPlacementRegistration(driveId){location.href='placement-registration.html?driveId='+encodeURIComponent(driveId)}
async function checkEligibility(d,s){try{const r=await api('/drives/'+d+'/eligibility/'+s);toast(r.message||r.data?.message||'Checked')}catch(e){toast(e.message)}}
async function loadProfile() {
    const u = requireRole('student');
    if (!u) return;

    try {
        const r = await api('/students/' + u.id);
        const s = r.data;

        const fields = [
            'rollNumber', 'name', 'email', 'phone', 'department',
            'course', 'graduationYear', 'tenthPercentage',
            'twelfthPercentage', 'cgpa', 'backlogs', 'skills'
        ];

        fields.forEach(k => {
            const el = document.getElementById(k);
            if (el) el.value = s[k] ?? '';
        });

        const completionFields = ['name', 'rollNumber', 'email', 'phone', 'department', 'cgpa']
            .map(id => document.getElementById(id))
            .filter(Boolean);
        const resumeField = document.querySelector('#resumeForm input[type="file"]');
        const completionTrack = document.getElementById('profileCompletionTrack');
        const completionValue = document.getElementById('profileCompletionValue');
        const completionBar = document.getElementById('profileCompletionBar');
        let hasResume = Boolean(s.resume);

        const updateProfileCompletion = () => {
            if (!completionTrack || !completionValue || !completionBar) return;

            const totalFields = completionFields.length + (resumeField ? 1 : 0);
            const completedFields = completionFields.filter(field => field.value.trim()).length
                + (resumeField && hasResume ? 1 : 0);
            const percentage = totalFields ? Math.round(completedFields / totalFields * 100) : 0;

            completionValue.textContent = percentage + '%';
            completionBar.style.width = percentage + '%';
            completionTrack.setAttribute('aria-valuenow', percentage);
        };

        completionFields.forEach(field => {
            field.addEventListener('input', updateProfileCompletion);
            field.addEventListener('change', updateProfileCompletion);
        });
        updateProfileCompletion();

        const f = document.getElementById('profileForm');

        if (f) {
            f.addEventListener('submit', async e => {
                e.preventDefault();

                if (!f.reportValidity()) return;

                const d = Object.fromEntries(new FormData(f).entries());

                const numericFields = [
                    'graduationYear', 'tenthPercentage',
                    'twelfthPercentage', 'cgpa', 'backlogs'
                ];

                for (const field of numericFields) {
                    d[field] = d[field] === '' ? null : Number(d[field]);
                }

                if (!/^\+?[0-9]{10,15}$/.test(d.phone.trim())) {
                    toast('Enter a valid phone number');
                    return;
                }

                try {
                    await api('/students/' + u.id, {
                        method: 'PUT',
                        body: d
                    });
                    toast('Profile updated successfully');
                } catch (err) {
                    toast(err.message);
                }
            });
        }

        const rf = document.getElementById('resumeForm');

        if (rf) {
            rf.addEventListener('submit', async e => {
                e.preventDefault();

                const fd = new FormData(rf);

                try {
                    await api('/students/' + u.id + '/resume', {
                        method: 'POST',
                        body: fd
                    });
                    hasResume = true;
                    updateProfileCompletion();
                    toast('Resume uploaded');
                } catch (err) {
                    toast(err.message);
                }
            });
        }
    } catch (err) {
        toast(err.message);
    }
}
async function markInterviewAttempted(id){try{await api('/interviews/'+id+'/status?value=ATTEMPTED',{method:'PUT'});toast('Interview marked as attempted');loadStudent()}catch(e){toast(e.message)}}

async function markNotificationRead(id){try{const u=requireRole('student');if(!u)return;await api('/students/'+u.id+'/notifications/'+id+'/read',{method:'PUT'});await loadStudent()}catch(e){toast(e.message)}}
