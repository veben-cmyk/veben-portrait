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

// ------------------------------------------------------
// ------------------------------------------------------

/* ===== Configurateur de commande ===== */
const orderForm = document.getElementById('order-form');

if (orderForm) {
    const WA_NUMBER = '243823440672';
    const checked = (name) => orderForm.querySelector(`input[name="${name}"]:checked`);

function updateOrder() {
    const format = checked('format');
    const faces  = checked('faces');
    const tech   = checked('tech');
    const name   = document.getElementById('client-name').value.trim();

    const total  = Math.round(
      Number(format.dataset.price) * Number(faces.dataset.mult) + Number(tech.dataset.price)
    );
    const price  = (faces.dataset.from ? 'dès ' : '') + total + ' $';

    document.getElementById('r-format').textContent = format.value;
    document.getElementById('r-faces').textContent  = faces.value;
    document.getElementById('r-tech').textContent   = tech.value;
    document.getElementById('r-price').textContent  = price;

    const message =
        `Bonjour Isaac, je souhaite commander un portrait.\n` +
        `Format : ${format.value}\n` +
        `Visages : ${faces.value}\n` +
        `Technique : ${tech.value}\n` +
        `Estimation : ${price}\n` +
        (name ? `Prénom : ${name}` : '');

        document.getElementById('wa-btn').href =
        `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    }

    orderForm.addEventListener('input', updateOrder);
    orderForm.addEventListener('submit', (e) => e.preventDefault());
    updateOrder();
}