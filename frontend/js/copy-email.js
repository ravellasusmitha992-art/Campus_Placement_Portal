function createStudentEmailCopyButton(getEmail) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn secondary copy-email-button';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy student email');
    button.title = 'Copy student email';
    button.style.cssText = 'height:38px;flex:none;padding:0 10px;font-size:13px';

    button.addEventListener('click', async () => {
        const email = String(getEmail() || '').trim();
        if (!email) {
            toast('No student email available to copy');
            return;
        }

        try {
            if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
                throw new Error('Clipboard API is unavailable');
            }

            await navigator.clipboard.writeText(email);
            toast('Email copied successfully');
        } catch (error) {
            toast('Unable to copy email. Please check clipboard permissions and try again.');
        }
    });

    return button;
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
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeStudentEmailCopy, { once: true });
} else {
    initializeStudentEmailCopy();
}
