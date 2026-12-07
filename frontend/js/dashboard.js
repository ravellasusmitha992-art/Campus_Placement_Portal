const currentDateElement = document.getElementById('currentDate');

if (currentDateElement) {
    currentDateElement.textContent = new Intl.DateTimeFormat('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(new Date());
}
