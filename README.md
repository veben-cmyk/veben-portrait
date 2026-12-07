<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=2348c4&height=180&section=header&text=Veben%20Portraits&fontSize=48&fontColor=ffffff&fontAlignY=38&desc=Donner%20vie%20aux%20visages%2C%20au%20crayon.&descSize=18&descAlignY=58" alt="Veben Portraits" width="100%" />

<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=22&pause=1200&color=7C99F7&center=true&vCenter=true&width=560&lines=Portfolio+de+portraits+au+graphite;Archive+publique%2C+un+dessin+%3D+une+histoire;Commande+directe+via+WhatsApp" alt="Typing SVG" />
</a>

<br/><br/>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-181717?style=for-the-badge&logo=github&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-2348c4?style=for-the-badge)

<br/>

**[🌐 Voir le site en ligne](https://veben-cmyk.github.io/veben-portrait/)**  ·  **[💼 Mon portfolio développeur](https://veben-cmyk.github.io/Mon_Portfolio/)**

<br/>

<img src="images/img/gouttes.webp" alt="Aperçu : portrait au graphite d'un visage aux gouttes d'eau" width="640" />

</div>

---

## 🇫🇷 À propos

Site vitrine de mes **portraits au graphite** : une galerie, une **archive publique** où chaque dessin a son histoire, et un **configurateur de commande** qui envoie la demande directement sur WhatsApp.

Conçu, maquetté et codé à la main, sans framework : HTML, Tailwind CSS (CDN) et JavaScript natif.

## ✨ Fonctionnalités

- 🌗 **Thème sombre / clair**, mémorisé dans le navigateur (`localStorage`)
- 📱 **Responsive**, avec menu hamburger sur mobile
- 🖼️ **Galerie** « Mes univers artistiques » et aperçu de l'archive
- 🗂️ **Page archive** générée à partir d'un fichier de données (`drawings.js`), classée en *Portraits*, *Personnages et mangas* et *Les débuts*
- 🔍 **Lightbox** : agrandissement, précédent / suivant, clavier (← → Échap)
- 🧮 **Configurateur de commande** : format, nombre de visages, technique, estimation en direct et message WhatsApp prérempli
- 🔗 **Boutons de réseaux** générés depuis un tableau de données (même système que mon portfolio)

## 🗂️ Structure

```
veben-portrait/
├── index.html          # Page d'accueil
├── archive.html        # Archive des dessins
├── css/
│   └── style.css       # Variables de thème et petits styles
├── js/
│   ├── main.js         # Thème, menu, configurateur, réseaux
│   ├── drawings.js     # Données : sections et dessins
│   └── archive.js      # Rendu de l'archive et lightbox
├── images/
│   ├── img/            # Dessins (webp)
│   ├── logo.svg        # Logo pour fond clair
│   └── logo-clair.svg  # Logo pour fond sombre
└── README.md
```

## 🚀 Lancer en local

```bash
git clone https://github.com/veben-cmyk/veben-portrait.git
cd veben-portrait
```

Ouvre ensuite le dossier dans VS Code et lance **Live Server** sur `index.html`
(ou : `npx serve`).

## ➕ Ajouter un dessin

1. Dépose l'image dans `images/img/` (en `.webp`, nom en minuscules, sans espace).
2. Ajoute une entrée dans `js/drawings.js` :

```js
{ section: 'portraits', img: 'nom-du-fichier', title: 'Titre', date: 'Janv. 2026',
  tech: 'Graphite sur papier', alt: 'Description de l’image', story: 'L’histoire du dessin.' },
```

L'archive et la lightbox se mettent à jour toutes seules.

## 💸 Modifier les prix

Les tarifs sont dans les attributs `data-price` et `data-mult` des options du configurateur, dans `index.html`. Le calcul : `prix du format × multiplicateur de visages + supplément de technique`.

## 🇬🇧 English

Showcase site for my **graphite portraits**: a gallery, a public **archive** where every drawing has its story, and an **order configurator** that sends the request straight to WhatsApp. Built by hand with HTML, Tailwind CSS (CDN) and vanilla JavaScript, with a dark/light theme, a lightbox, and a mobile-first layout.

## 👤 Auteur

**Isaac Veben** — portraitiste au graphite et développeur web fullstack junior, Kinshasa.

<div align="left">

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/veben-cmyk)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/isaac-veben-6ab4093a9/)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/243823440672)
[![Portfolio](https://img.shields.io/badge/Portfolio-2348c4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://veben-cmyk.github.io/Mon_Portfolio/)

</div>

---

<div align="center">

© 2026 Isaac Veben — Conçu et codé à Kinshasa.
Les dessins et images de ce dépôt sont ma propriété : ne pas les réutiliser sans mon accord.

</div>
