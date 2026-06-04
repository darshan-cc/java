document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('mode-toggle');
    
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        if (document.body.classList.contains('dark-theme')) {
            toggleBtn.textContent = 'Lighten';
        } else {
            toggleBtn.textContent = 'Darken';
        }
    });
});