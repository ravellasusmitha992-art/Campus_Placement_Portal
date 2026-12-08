function createStudentCopyButton(getValue, options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn secondary ' + options.className;
    button.textContent = 'Copy';
    button.setAttribute('aria-label', options.accessibleName);
    button.title = options.accessibleName;
    button.style.cssText = 'height:38px;flex:none;padding:0 10px;font-size:13px';

    button.addEventListener('click', async () => {
        const value = String(getValue() || '').trim();
        if (!value) {
            toast(options.emptyMessage);
            return;
        }

        try {
            if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
                throw new Error('Clipboard API is unavailable');
            }

            await navigator.clipboard.writeText(value);
            toast(options.successMessage);
        } catch (error) {
            toast(options.errorMessage);
        }
    });

    return button;
}

function createStudentEmailCopyButton(getEmail) {
    return createStudentCopyButton(getEmail, {
        className: 'copy-email-button',
        accessibleName: 'Copy student email',
        emptyMessage: 'No student email available to copy',
        successMessage: 'Email copied successfully',
        errorMessage: 'Unable to copy email. Please check clipboard permissions and try again.'
    });
}

function createStudentRollNumberCopyButton(getRollNumber) {
    return createStudentCopyButton(getRollNumber, {
        className: 'copy-roll-number-button',
        accessibleName: 'Copy student roll number',
        emptyMessage: 'No student roll number available to copy',
        successMessage: 'Roll number copied successfully',
        errorMessage: 'Unable to copy roll number. Please check clipboard permissions and try again.'
    });
}

function initializeStudentEmailCopy() {
    const studentsBody = document.getElementById('studentsBody');
    if (studentsBody && !studentsBody.dataset.copyEmailObserver) {
        studentsBody.dataset.copyEmailObserver = 'true';

        const addStudentEmailButtons = () => {
            Array.from(studentsBody.rows).forEach(row => {
                const emailCell = row.cells[2];
                if (!emailCell || emailCell.querySelector('.copy-email-button')) return;

                const email = emailCell.textContent.trim();
                if (!email || email === 'No records') return;

                const emailText = document.createElement('span');
                emailText.textContent = email;

                const emailContent = document.createElement('span');
                emailContent.style.cssText = 'display:inline-flex;align-items:center;gap:6px;white-space:nowrap';
                emailContent.append(emailText, createStudentEmailCopyButton(() => emailText.textContent));
                emailCell.replaceChildren(emailContent);
            });
        };

        new MutationObserver(addStudentEmailButtons).observe(studentsBody, { childList: true });
        addStudentEmailButtons();
    }

    const profileEmail = document.getElementById('email');
    if (profileEmail && !profileEmail.closest('.copy-email-control')) {
        const control = document.createElement('div');
        control.className = 'copy-email-control';
        control.style.cssText = 'display:flex;align-items:center;gap:8px;width:100%';
        profileEmail.before(control);
        profileEmail.style.cssText += ';flex:1;min-width:0';
        control.append(profileEmail, createStudentEmailCopyButton(() => profileEmail.value));
    }

    const profileRollNumber = document.getElementById('rollNumber');
    if (profileRollNumber && !profileRollNumber.closest('.copy-roll-number-control')) {
        const control = document.createElement('div');
        control.className = 'copy-roll-number-control';
        control.style.cssText = 'display:flex;align-items:center;gap:8px;width:100%';
        profileRollNumber.before(control);
        profileRollNumber.style.cssText += ';flex:1;min-width:0';
        control.append(profileRollNumber, createStudentRollNumberCopyButton(() => profileRollNumber.value));
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeStudentEmailCopy, { once: true });
} else {
    initializeStudentEmailCopy();
}
