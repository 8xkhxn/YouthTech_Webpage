const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const mobileMenu = document.getElementById('mobile-menu');
const menuBtn = document.getElementById('menu-btn');
function showPage(pageId) {
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    navLinks.forEach(l => {
        l.classList.remove('active');
        if (l.getAttribute('onclick') === `showPage('${pageId}')` || (l.parentElement.id === 'mobile-menu' && l.getAttribute('onclick') === `showPage('${pageId}')`)) {
            l.classList.add('active');
        }
    });
    mobileMenu.classList.add('hidden');
    window.scrollTo(0, 0);
}
menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});