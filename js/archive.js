// Tous les dessins dans l'ordre d'affichage de la page
const ordered = sections.flatMap(s => drawings.filter(d => d.section === s.id));

const list = document.getElementById('archive-list');
const chips = document.getElementById('archive-chips');

chips.innerHTML = sections.map(s =>
  `<a href="#${s.id}" class="rounded-full border border-line px-5 py-2.5 text-sm text-ink transition hover:border-accent hover:text-accent">${s.name}</a>`
).join('');

list.innerHTML = sections.map(section => {
  const items = drawings.filter(d => d.section === section.id);

  const cards = items.map((d, i) => `
    <article class="grid items-center gap-8 border-t border-line py-12 md:grid-cols-2 md:gap-16">
            <button type="button" data-open="${ordered.indexOf(d)}" aria-label="Agrandir : ${d.title}"
              class="group cursor-zoom-in overflow-hidden rounded-xl border border-line ${i % 2 ? 'md:order-2' : ''}">
        <img src="images/img/${d.img}.webp" alt="${d.alt}" loading="lazy"
             class="block h-auto w-full transition duration-500 group-hover:scale-105">
      </button>
      <div class="flex flex-col gap-3">
        <span class="text-sm uppercase tracking-widest text-accent">${d.date}</span>
        <h3 class="font-serif text-3xl text-ink md:text-4xl">${d.title}</h3>
        <p class="text-lg leading-relaxed text-muted">${d.story}</p>
        <span class="text-sm text-muted">${d.tech} · ${d.format || '[FORMAT]'} · ${d.time || '[TEMPS DE RÉALISATION]'}</span>
      </div>
    </article>`).join('');

  return `
    <div id="${section.id}" class="scroll-mt-24 pt-16">
      <h2 class="font-serif text-4xl text-ink md:text-5xl">${section.name}</h2>
      <p class="mt-3 max-w-2xl text-muted">${section.intro}</p>
      <div class="mt-8">${cards}</div>
    </div>`;
}).join('');

/* ===== Lightbox ===== */
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lb-img');
const lbTitle  = document.getElementById('lb-title');
const lbDate   = document.getElementById('lb-date');
let current = 0;

function showLightbox(i) {
  current = (i + ordered.length) % ordered.length;
  const d = ordered[current];
  lbImg.src = `images/img/${d.img}.webp`;
  lbImg.alt = d.alt;
  lbTitle.textContent = d.title;
  lbDate.textContent = d.date;
  lightbox.classList.remove('hidden');
  lightbox.classList.add('flex');
  document.body.classList.add('overflow-hidden');
}

function closeLightbox() {
  lightbox.classList.add('hidden');
  lightbox.classList.remove('flex');
  document.body.classList.remove('overflow-hidden');
}

list.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-open]');
  if (btn) showLightbox(Number(btn.dataset.open));
});

document.getElementById('lb-prev').addEventListener('click', () => showLightbox(current - 1));
document.getElementById('lb-next').addEventListener('click', () => showLightbox(current + 1));
document.getElementById('lb-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowRight') showLightbox(current + 1);
  if (e.key === 'ArrowLeft')  showLightbox(current - 1);
});