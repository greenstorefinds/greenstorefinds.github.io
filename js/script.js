// GreenStoreFinds: Mobile menu and copyright year

document.addEventListener('DOMContentLoaded', () => {

    // Mobile navigation
    const menuButton = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');

    if (menuButton && nav) {
        menuButton.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('open');
            menuButton.setAttribute('aria-expanded', isOpen);
        });
    }

    // Automatic copyright year
    document.querySelectorAll('[data-year]').forEach(el => {
        el.textContent = new Date().getFullYear();
    });

});
