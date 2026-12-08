function driveDeadlineCountdown(value){const match=typeof value==='string'&&value.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!match)return '<span class="muted">Date unavailable</span>';const year=Number(match[1]);const month=Number(match[2]);const day=Number(match[3]);const deadline=Date.UTC(year,month-1,day);const parsed=new Date(deadline);if(parsed.getUTCFullYear()!==year||parsed.getUTCMonth()!==month-1||parsed.getUTCDate()!==day)return '<span class="muted">Date unavailable</span>';const now=new Date();const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());const daysRemaining=Math.round((deadline-today)/86400000);if(daysRemaining<0)return '<span class="badge red">Closed</span>';const label=daysRemaining===0?'Today':daysRemaining===1?'Tomorrow':daysRemaining+' days';return '<span class="badge green">'+label+'</span>'}
async function loadPlacements(){
    const u = requireRole('student');
    if(!u) return;

    const el = document.getElementById('placements');
    if(!el) return;

    try{
        const rows = await api('/drives');

        el.innerHTML = rows.map(d => `
            <div class="card">
                <h3>${d.company} — ${d.jobRole}</h3>

                <p>
                    ${d.jobLocation} ·
                    ${d.salaryPackage} LPA ·
                    ${d.driveDate}
                </p>

                <p class="muted">
                    Registration: ${d.regStartDate} to ${d.regEndDate}
                </p>

                <p class="muted">
                    Application deadline: ${driveDeadlineCountdown(d.regEndDate)}
                </p>

                <span class="badge">${d.status}</span>

                <div class="actions">
                    ${d.applicationLink
                        ? `<a class="btn secondary"
                             href="${d.applicationLink}"
                             target="_blank"
                             rel="noopener noreferrer">
                             Company Registration
                           </a>`
                        : ''
                    }
                </div>
            </div>
        `).join('');

    }catch(e){
        toast(e.message);
    }
}

function renderPlacementList() {
    const element = document.getElementById('placements');
    if (!element) return;
    const query = (document.getElementById('placementSearch')?.value || '').trim().toLowerCase();
    const status = (document.getElementById('placementStatusFilter')?.value || '').toUpperCase();
    const sort = document.getElementById('placementSort')?.value || 'date';
    const rows = placementDriveData.filter(drive => {
        const text = [drive.company, drive.jobRole, drive.jobLocation, drive.requiredSkills].join(' ').toLowerCase();
        return (!query || text.includes(query)) && (!status || String(drive.status).toUpperCase() === status);
    }).sort((first, second) => {
        if (sort === 'package') return Number(second.salaryPackage || 0) - Number(first.salaryPackage || 0);
        if (sort === 'company') return String(first.company || '').localeCompare(String(second.company || ''));
        return driveTimestamp(first.driveDate) - driveTimestamp(second.driveDate);
    });
    const student = session();
    element.innerHTML = rows.length
        ? rows.map(drive => driveCard(drive, student ? student.id : 0)).join('')
        : '<div class="student-empty-state"><strong>No matching opportunities</strong>Try changing your search or filters, or check back later for new placement drives.</div>';
}

function driveTimestamp(value) {
    const time = Date.parse(value || '');
    return Number.isFinite(time) ? time : Number.MAX_SAFE_INTEGER;
}
