const deletionForm = document.getElementById('deletion-request');
deletionForm.querySelector('button').disabled = false;
deletionForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(deletionForm);
    const email = fields.get('email').trim();
    const organisation = fields.get('organisation').trim();
    const lines = [
        'Please delete my SMART account and the personal information associated with it.',
        '',
        'SMART account email: ' + email,
    ];
    if (organisation) lines.push('Organisation: ' + organisation);
    const body = encodeURIComponent(lines.join('\r\n'));
    window.location.href = 'mailto:info@lware.com?subject=SMART%20account%20deletion%20request&body=' + body;
});
