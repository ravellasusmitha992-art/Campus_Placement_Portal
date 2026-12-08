const currentDateElement = document.getElementById('currentDate');

if (currentDateElement) {
    currentDateElement.textContent = new Intl.DateTimeFormat('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(new Date());
}

if (!document.getElementById('backToTopButton')) {
    const backToTopButton = document.createElement('button');
    backToTopButton.id = 'backToTopButton';
    backToTopButton.type = 'button';
    backToTopButton.className = 'btn';
    backToTopButton.textContent = '\u2191';
    backToTopButton.setAttribute('aria-label', 'Back to top');
    backToTopButton.style.cssText = 'position:fixed;right:clamp(16px,4vw,28px);bottom:clamp(16px,4vh,28px);width:48px;height:48px;padding:0;border-radius:50%;line-height:48px;text-align:center;font-size:24px;z-index:20;box-shadow:0 4px 12px rgba(0,0,0,.2)';

    const updateBackToTopVisibility = () => {
        backToTopButton.hidden = window.scrollY <= 300;
    };

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
    document.body.append(backToTopButton);
    updateBackToTopVisibility();
}
