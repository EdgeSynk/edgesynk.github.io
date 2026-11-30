// Reveal animation on scroll
const reveals = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add('active');
        }
    });
};
document.documentElement.classList.add('reveal-ready');
revealOnScroll();
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('section-menu');
const mobileMenu = window.matchMedia('(max-width: 880px)');

const closeMenu = () => navToggle.setAttribute('aria-expanded', 'false');

navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
});

navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
});

navToggle.closest('nav').addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        navToggle.focus();
    }
});

mobileMenu.addEventListener('change', closeMenu);
navToggle.hidden = false;

const languageSwitch = document.querySelector('.language-switch');
const languagePage = new URL(languageSwitch.href);
const sections = Array.from(document.querySelectorAll('main > section[id]')).reverse();
const navigation = navToggle.closest('nav');
const syncLanguageLink = () => {
    const navBottom = navigation.getBoundingClientRect().bottom;
    const readingLine = navBottom + (window.innerHeight - navBottom) * 0.25;
    const section = sections.find(item => item.getBoundingClientRect().top <= readingLine);
    languagePage.hash = section?.id || '';
    languageSwitch.href = languagePage.href;
};

window.addEventListener('pageshow', syncLanguageLink);
languageSwitch.addEventListener('focus', syncLanguageLink);
languageSwitch.addEventListener('pointerdown', syncLanguageLink);
languageSwitch.addEventListener('contextmenu', syncLanguageLink);
languageSwitch.addEventListener('click', syncLanguageLink);
