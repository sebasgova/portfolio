# GOVA — Portafolio (Momento 2, Ruta B)
Sitio estático: HTML5 + CSS3 + JavaScript + **Bootstrap 5.3** (CDN; grid `row/col`). Sin build: abre `index.html` o sirve la carpeta (`python3 -m http.server`).

## Estructura (Atomic Design)
- `css/tokens.css` design tokens (colores, tipografía, espaciado) · `atoms.css` botones, chips, campos · `molecules.css` field, card, client · `organisms.css` header, hero, formulario, footer · `templates.css` contenedores y grillas.
- `js/main.js` organismos reutilizables (header/footer inyectados en las 3 páginas), filtro de proyectos y validación del formulario.
- Páginas: `index.html` (Inicio), `proyectos.html`, `sobre-mi.html` (Sobre mí, servicios y contacto).

## Publicación
Netlify/Vercel: arrastra la carpeta (sin build). Commits sugeridos: tokens → átomos → moléculas → organismos → cada página → responsive → accesibilidad → README.
