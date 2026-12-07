const root = document.documentElement;
const themeBtns = [
    document.getElementById('theme-toggle'),
    document.getElementById('theme-toggle-mobile'),
];

function applyTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    themeBtns.forEach(btn => {
        btn.textContent = theme === 'dark' ? '☀️ Clair' : '🌙 Sombre';
    });
}

themeBtns.forEach(btn =>
    btn.addEventListener('click', () =>
        applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark')
    )
);

applyTheme(root.dataset.theme);

// menu mobile
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('mobile-menu');

function setMenu(open) {
    menu.classList.toggle('hidden', !open);
    menuBtn.textContent = open ? '✕' : '☰';
    menuBtn.setAttribute('aria-expanded', open);
}

menuBtn.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));