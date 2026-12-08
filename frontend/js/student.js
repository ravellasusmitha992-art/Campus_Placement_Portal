async function loadStudent(){const u=requireRole('student');if(!u)return;document.querySelectorAll('[data-user-name]').forEach(e=>e.textContent=u.name);try{const [p,apps,ints,res,notes,drives]=await Promise.all([api('/students/'+u.id),api('/students/'+u.id+'/applications'),api('/students/'+u.id+'/interviews'),api('/students/'+u.id+'/results'),api('/students/'+u.id+'/notifications'),api('/drives')]);updateUnreadNotificationCount(notes);if(document.getElementById('cgpa'))document.getElementById('cgpa').textContent=p.data.cgpa||'-';if(document.getElementById('appCount'))document.getElementById('appCount').textContent=apps.length;if(document.getElementById('interviewCount'))document.getElementById('interviewCount').textContent=ints.length;if(document.getElementById('resultCount'))document.getElementById('resultCount').textContent=res.length;renderDrives(drives,u.id);renderRows('applicationsBody',apps,a=>[a.company,a.role,a.appliedDate||'',badge(a.status),a.registrationDetails||'-',a.applicationLink?`<a href="${a.applicationLink}" target="_blank" rel="noopener noreferrer">Company Registration</a>`:'-']);renderRows('interviewsBody',ints,a=>[a.company,a.role,a.round,a.date+' '+a.time,a.venue,badge(a.status), (a.status==='SCHEDULED'?'<button class="btn secondary" onclick="markInterviewAttempted('+a.id+')">Mark Attempted</button>':'')]);renderRows('resultsBody',res,a=>[a.company,a.role,a.package+' LPA',badge(a.status,a.status==='SELECTED'),a.joiningDate||'-']);renderRows('notificationsBody',notes,n=>[n.title,n.message,n.createdDate,badge(n.read?'READ':'NEW',n.read),n.read?'':'<button class="btn secondary" onclick="markNotificationRead('+n.id+')">Mark Read</button>']);renderApplicationTimeline(apps,ints,res,u.id);}catch(e){toast(e.message)}}
function updateUnreadNotificationCount(notifications){const badgeElement=document.getElementById('unreadNotificationCount');if(!badgeElement)return;const count=notifications.filter(notification=>notification.read===false).length;badgeElement.textContent=String(count);badgeElement.hidden=count===0;badgeElement.setAttribute('aria-label',count+' unread notifications')}
function badge(v,green=false){return '<span class="badge '+(green?'green':(v==='REJECTED'?'red':''))+'">'+v+'</span>'}
function renderRows(id,rows,fn){const el=document.getElementById(id);if(!el)return;el.innerHTML=rows.length?rows.map(row=>{const cells=fn(row);if(id==='interviewsBody')cells.splice(4,0,interviewCountdown(row.date));return '<tr>'+cells.map(value=>'<td>'+value+'</td>').join('')+'</tr>'}).join(''):'<tr><td colspan="8" class="empty">No records found</td></tr>'}
function interviewCountdown(dateValue){const match=typeof dateValue==='string'&&dateValue.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!match)return '<span class="muted">Date unavailable</span>';const year=Number(match[1]);const month=Number(match[2]);const day=Number(match[3]);const interviewDay=Date.UTC(year,month-1,day);const parsedDate=new Date(interviewDay);if(parsedDate.getUTCFullYear()!==year||parsedDate.getUTCMonth()!==month-1||parsedDate.getUTCDate()!==day)return '<span class="muted">Date unavailable</span>';const now=new Date();const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());const daysRemaining=Math.round((interviewDay-today)/86400000);if(daysRemaining<0)return '<span class="muted">Past</span>';const label=daysRemaining===0?'Today':daysRemaining===1?'Tomorrow':daysRemaining+' days';return '<span class="badge green">'+label+'</span>'}
function driveDeadlineCountdown(value){const match=typeof value==='string'&&value.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!match)return '<span class="muted">Date unavailable</span>';const year=Number(match[1]);const month=Number(match[2]);const day=Number(match[3]);const deadline=Date.UTC(year,month-1,day);const parsed=new Date(deadline);if(parsed.getUTCFullYear()!==year||parsed.getUTCMonth()!==month-1||parsed.getUTCDate()!==day)return '<span class="muted">Date unavailable</span>';const now=new Date();const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());const daysRemaining=Math.round((deadline-today)/86400000);if(daysRemaining<0)return '<span class="badge red">Closed</span>';const label=daysRemaining===0?'Today':daysRemaining===1?'Tomorrow':daysRemaining+' days';return '<span class="badge green">'+label+'</span>'}
async function renderDrives(drives,studentId){const el=document.getElementById('drives');if(!el)return;el.innerHTML=drives.map(d=>`<div class="card"><div class="section-title"><h3>${d.company}</h3>${badge(d.status,d.status==='REGISTRATION_OPEN')}</div><p><b>${d.jobRole}</b> Â· ${d.jobLocation} Â· ${d.salaryPackage} LPA</p><p class="muted">Registration: ${d.regStartDate} to ${d.regEndDate}</p><p class="muted">Application deadline: ${driveDeadlineCountdown(d.regEndDate)}</p><p class="muted">CGPA ${d.minCgpa} Â· 10th ${d.minTenthPercentage}% Â· 12th ${d.minTwelfthPercentage}% Â· Max backlogs ${d.maxBacklogs}</p><p>${d.jobDescription||''}</p><div class="actions">${d.applicationLink?`<a class="btn secondary" href="${d.applicationLink}" target="_blank" rel="noopener noreferrer">Company Registration</a>`:''}<button class="btn secondary" onclick="checkEligibility(${d.id},${studentId})">Check eligibility</button></div></div>`).join('')}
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
        updateSkillsCharacterCount();

        const completionFields = ['name', 'rollNumber', 'email', 'phone', 'department', 'cgpa']
            .map(id => document.getElementById(id))
            .filter(Boolean);
        const resumeField = document.querySelector('#resumeForm input[type="file"]');
        const completionTrack = document.getElementById('profileCompletionTrack');
        const completionValue = document.getElementById('profileCompletionValue');
        const completionBar = document.getElementById('profileCompletionBar');
        let hasResume = Boolean(s.resume);
        updateResumeInformation(s.resume);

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
                const file = rf.querySelector('input[type="file"]').files[0];

                try {
                    const response = await api('/students/' + u.id + '/resume', {
                        method: 'POST',
                        body: fd
                    });
                    hasResume = true;
                    updateProfileCompletion();
                    updateResumeInformation(response.data || file.name, file.size);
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
function clearProfileForm(){if(!confirm('Clear all fields in the profile form?'))return;const form=document.getElementById('profileForm');if(!form)return;form.reset();form.querySelectorAll('input,textarea,select').forEach(field=>{field.dispatchEvent(new Event('input',{bubbles:true}));field.dispatchEvent(new Event('change',{bubbles:true}))});updateSkillsCharacterCount()}
async function markInterviewAttempted(id){try{await api('/interviews/'+id+'/status?value=ATTEMPTED',{method:'PUT'});toast('Interview marked as attempted');loadStudent()}catch(e){toast(e.message)}}

async function markNotificationRead(id){try{const u=requireRole('student');if(!u)return;await api('/students/'+u.id+'/notifications/'+id+'/read',{method:'PUT'});await loadStudent()}catch(e){toast(e.message)}}
function renderApplicationTimeline(applications,interviews,results,studentId){const timeline=document.getElementById('applicationTimeline');if(!timeline)return;timeline.replaceChildren();if(!applications.length){const empty=document.createElement('li');empty.className='timeline-empty';empty.textContent='No applications found.';timeline.append(empty);return}applications.forEach(application=>{const entry=document.createElement('li');entry.className='application-timeline-item';const heading=document.createElement('h3');heading.textContent=[application.company,application.role].filter(Boolean).join(' - ');entry.append(heading);const date=document.createElement('p');date.className='timeline-date';date.textContent=application.appliedDate?formatApplicationTimelineDate(application.appliedDate):'Submission date unavailable';entry.append(date);const statusRow=document.createElement('div');statusRow.className='timeline-status';const statusLabel=document.createElement('span');statusLabel.textContent='Current status:';const statusBadge=document.createElement('span');statusBadge.className='badge';statusBadge.textContent=application.status||'Status unavailable';statusRow.append(statusLabel,statusBadge);entry.append(statusRow);interviews.filter(interview=>timelineRecordMatchesApplication(interview,application,studentId,applications)).forEach(interview=>{const detail=document.createElement('div');detail.className='timeline-related';const title=document.createElement('h4');title.textContent=interview.round?'Interview: '+interview.round:'Interview';detail.append(title);const parts=[interview.date,interview.time,interview.type,interview.venue,interview.status?'Status: '+interview.status:''].filter(Boolean);if(parts.length){const text=document.createElement('p');text.textContent=parts.join(' | ');detail.append(text)}if(interview.meetingLink){const link=document.createElement('a');link.href=interview.meetingLink;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Interview link';detail.append(link)}entry.append(detail)});results.filter(result=>timelineRecordMatchesApplication(result,application,studentId,applications)).forEach(result=>{const detail=document.createElement('div');detail.className='timeline-related';const title=document.createElement('h4');title.textContent='Placement result';detail.append(title);const parts=[result.package!=null?'Package: '+result.package+' LPA':'',result.status?'Status: '+result.status:'',result.joiningDate?'Joining date: '+result.joiningDate:''].filter(Boolean);if(parts.length){const text=document.createElement('p');text.textContent=parts.join(' | ');detail.append(text)}entry.append(detail)});timeline.append(entry)})}
function timelineRecordMatchesApplication(record,application,studentId,applications){const relatedStudentId=record.studentId??record.student?.id;if(relatedStudentId!=null&&String(relatedStudentId)!==String(studentId))return false;const relatedApplicationId=record.applicationId??record.application?.id;if(relatedApplicationId!=null)return application.id!=null&&String(relatedApplicationId)===String(application.id);const relatedDriveId=record.driveId??record.drive?.id;if(relatedDriveId!=null)return application.driveId!=null&&String(relatedDriveId)===String(application.driveId);const normalize=value=>String(value||'').trim().toLocaleLowerCase();const candidates=applications.filter(candidate=>normalize(candidate.company)===normalize(application.company)&&normalize(candidate.role)===normalize(application.role));return candidates.length===1&&normalize(record.company)===normalize(application.company)&&normalize(record.role)===normalize(application.role)}
function formatApplicationTimelineDate(value){const date=new Date(value);return Number.isNaN(date.getTime())?String(value):date.toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'})}
function updateSkillsCharacterCount(field){const skillsField=field||document.getElementById('skills');const count=document.getElementById('skillsCharacterCount');if(!skillsField||!count)return;count.textContent=skillsField.value.length+'/'+skillsField.maxLength}
function updateResumeInformation(filename,sizeBytes){const status=document.getElementById('resumeFileStatus');const message=document.getElementById('resumeFileMessage');const filenameRow=document.getElementById('resumeFileName');const filenameValue=document.getElementById('resumeFileNameValue');const sizeRow=document.getElementById('resumeFileSize');const sizeValue=document.getElementById('resumeFileSizeValue');if(!status||!message||!filenameRow||!filenameValue||!sizeRow||!sizeValue)return;const savedFilename=typeof filename==='string'?filename.trim():'';const uploaded=Boolean(savedFilename);status.className=uploaded?'badge green':'badge';status.textContent=uploaded?'Uploaded':'Not uploaded';message.textContent=uploaded?'Your resume is uploaded.':'No resume uploaded yet. Upload a PDF resume to add it to your profile.';filenameRow.hidden=!uploaded;filenameValue.textContent=savedFilename;const hasSize=uploaded&&Number.isFinite(sizeBytes)&&sizeBytes>=0;sizeRow.hidden=!hasSize;if(hasSize)sizeValue.textContent=formatResumeFileSize(sizeBytes)}
function formatResumeFileSize(sizeBytes){return sizeBytes>=1024*1024?(sizeBytes/(1024*1024)).toFixed(1)+' MB':(sizeBytes/1024).toFixed(1)+' KB'}
