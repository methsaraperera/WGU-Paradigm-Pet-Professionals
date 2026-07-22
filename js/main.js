document.addEventListener('DOMContentLoaded', function () {
  // Active-state highlighting for the current page
    var current = document.body.getAttribute('data-page');
    if (current) {
        var link = document.querySelector('.primary-nav [data-nav="' + current + '"]');
        if (link) link.classList.add('active');
    }

  // Prototype contact form: prevent real submission, show confirmation
    var form = document.getElementById('consult-form');
    if (form) {
        form.addEventListener('submit', function (e) {
        e.preventDefault();
        var note = document.getElementById('form-confirm');
        if (note) {
            note.hidden = false;
            note.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        });
    }
});