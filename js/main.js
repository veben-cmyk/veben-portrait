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

// ===================== RÉSEAUX SOCIAUX =====================

// 1. LES DONNÉES : chaque réseau a un identifiant, un nom, un lien et le tracé de son logo (SVG)
const reseaux = [
  {
    id: "github",
    nom: "GitHub",
    lien: "https://github.com/veben-cmyk",
    icone: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    id: "linkedin",
    nom: "LinkedIn",
    lien: "https://www.linkedin.com/in/isaac-veben-6ab4093a9/",
    icone: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    id: "whatsapp",
    nom: "WhatsApp",
    lien: "https://wa.me/243823440672",
    icone: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
  },
];

// 2. LE COMPOSANT : un bouton rond avec le logo
function boutonReseau(reseau) {
  return `
    <li>
      <a href="${reseau.lien}" target="_blank" rel="noopener noreferrer" aria-label="${reseau.nom}"
        class="flex size-11 items-center justify-center rounded-full border border-line bg-panel text-ink transition hover:border-accent hover:text-accent active:scale-95">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-5">
            <path d="${reseau.icone}"/>
        </svg>
      </a>
    </li>`;
}

// 3. L'AFFICHAGE : on cherche TOUS les éléments qui ont l'attribut data-reseaux
document.querySelectorAll("[data-reseaux]").forEach((conteneur) => {
  // On lit la liste demandée, par exemple "github,linkedin" -> ["github", "linkedin"]
  const choisis = conteneur.dataset.reseaux.split(",");

  // On garde seulement les réseaux demandés, puis on les transforme en boutons
  conteneur.innerHTML = reseaux
    .filter((reseau) => choisis.includes(reseau.id))
    .map(boutonReseau)
    .join("");
});


// videos
// -------------
/* ===== Une seule vidéo à la fois ===== */
document.addEventListener('play', (e) => {
    if (e.target.tagName !== 'VIDEO') return;
        document.querySelectorAll('video').forEach((video) => {
            if (video !== e.target) video.pause();
    });
}, true);

/* ===== Apparition au scroll ===== */
const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
        if (entree.isIntersecting) {
                entree.target.classList.add('visible');
                observateur.unobserve(entree.target);
        }
    });
}, { threshold: 0.15 });

function observerReveal() {
    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => observateur.observe(el));
}
observerReveal();

// progress + hero au défilement
const header = document.querySelector('header');
const progress = document.getElementById('progress');
const mobileMenu = document.getElementById('mobile-menu');
const heroContent = document.getElementById('hero-content');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastY = 0;
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

  header.classList.toggle('scrolled', y > 30);

  const menuOpen = !mobileMenu.classList.contains('hidden');
  header.classList.toggle('hide', y > lastY && y > 400 && !menuOpen);

  if (heroContent && !reduceMotion && y < window.innerHeight) {
    heroContent.style.transform = `translateY(${y * 0.15}px)`;
    heroContent.style.opacity = 1 - y / (window.innerHeight * 0.9);
  }

  lastY = y;
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(onScroll);
  }
}, { passive: true });

onScroll();

// hero : déclenche l'animation des lignes une fois la page chargée

// avant premiere logo
const preloader = document.getElementById('preloader');
let seen = false;
try { seen = sessionStorage.getItem('seen') === '1'; } catch (e) {}

function revealSite() {
  if (preloader) preloader.classList.add('done');
  root.classList.add('ready');
  try { sessionStorage.setItem('seen', '1'); } catch (e) {}
}

window.addEventListener('load', () => {
  if (!preloader || seen || reduceMotion) {
    if (preloader) preloader.remove();
    revealSite();
    return;
  }
  setTimeout(revealSite, 1000);
});

// bandeau : on duplique le contenu pour que la boucle soit continue
const marqueeTrack = document.getElementById('marquee-track');
if (marqueeTrack) marqueeTrack.innerHTML += marqueeTrack.innerHTML;

// compteur
// ----------------
// ----------------

// compteurs animés
function animateCount(el) {
  const end = Number(el.dataset.count);
  if (reduceMotion) {
    el.textContent = end;
    return;
  }

  const duration = 3000;
  const startTime = performance.now();

  function frame(now) {
    const t = Math.min((now - startTime) / duration, 1);   // 0 → 1
    const eased = 1 - Math.pow(1 - t, 4);                   // démarre vite, finit doucement
    el.textContent = Math.round(end * eased);
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    counterObserver.unobserve(entry.target);
    animateCount(entry.target);
  });
}, { threshold: 0.6 });

document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));

// carrousel de l'archive
// -----------------------
// -----------------------
const rail = document.getElementById('rail');

if (rail) {
  const railBar = document.getElementById('rail-bar');

  function scrollRail(direction) {
    const card = rail.firstElementChild;
    rail.scrollBy({ left: direction * (card.offsetWidth + 20), behavior: 'smooth' });
  }

  document.getElementById('rail-prev').addEventListener('click', () => scrollRail(-1));
  document.getElementById('rail-next').addEventListener('click', () => scrollRail(1));

  rail.addEventListener('scroll', () => {
    const max = rail.scrollWidth - rail.clientWidth;
    const ratio = max > 0 ? rail.scrollLeft / max : 0;
    railBar.style.transform = `scaleX(${0.1 + 0.9 * ratio})`;
  }, { passive: true });
}

// etapes 
// démarche : la ligne se remplit au défilement
const stepsEl = document.getElementById('steps');

if (stepsEl) {
  const stepItems = stepsEl.querySelectorAll('.step');

  function updateSteps() {
    const rect = stepsEl.getBoundingClientRect();
    const p = (window.innerHeight * 0.75 - rect.top) / (rect.height + window.innerHeight * 0.15);
    stepsEl.style.setProperty('--p', Math.min(Math.max(p, 0), 1).toFixed(3));

    stepItems.forEach((step) => {
      step.classList.toggle('active', step.getBoundingClientRect().top < window.innerHeight * 0.72);
    });
  }

  window.addEventListener('scroll', updateSteps, { passive: true });
  updateSteps();
}

// curseur

const canHover = window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches;
console.log('effets souris', { canHover, reduceMotion });
if (canHover && !reduceMotion) {

  // boutons aimantés : ils se déplacent légèrement vers la souris
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${dx * 0.22}px, ${dy * 0.3}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });

  // curseur : un cercle qui suit la souris avec un léger retard
  const cursor = document.getElementById('cursor');
  if (cursor) {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    window.addEventListener('pointermove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add('on');
    });

    document.addEventListener('pointerover', (e) => {
      cursor.classList.toggle('big', !!e.target.closest('a, button'));
    });

    function moveCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursor.style.left = ringX + 'px';
      cursor.style.top = ringY + 'px';
      requestAnimationFrame(moveCursor);
    }
    moveCursor();
  }
}