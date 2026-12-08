function escape(value) {
    return String(value ?? '').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
}
function fold(line) {
    const encoder = new TextEncoder();
    let result = '', segment = '';
    for (const char of line) {
        if (encoder.encode(segment + char).length > 75) {
            result += segment+'\r\n';
            segment = ' ';
        }
        segment += char;
    }
    return result+segment;
}
export function calendarFile(events) {
    const stamp = new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
    const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Campus Placement//Workspace//EN','CALSCALE:GREGORIAN'];
    for (const e of events) {
        lines.push('BEGIN:VEVENT', `UID:${escape(e.id)}@campus-workspace`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${e.date.replaceAll('-','')}`, `SUMMARY:${escape(e.title)}`, `DESCRIPTION:${escape(e.module.label+' - '+e.field)}`, 'END:VEVENT');
    }
    lines.push('END:VCALENDAR');
    return lines.map(fold).join('\r\n')+'\r\n';
}
