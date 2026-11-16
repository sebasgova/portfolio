# GOVA — Portafolio digital

Este es mi portafolio de edición de video. Está hecho con HTML, CSS y JavaScript, utilizando Bootstrap 5.3 para parte de la cuadrícula responsive. No necesita instalar paquetes ni usar un servidor especial.

## Ver el proyecto

La página principal es `index.html`. Para abrirlo localmente, puedes abrir ese archivo o, desde la carpeta, ejecutar:

```bash
python -m http.server 8000
```

Después visita `http://localhost:8000`. Para publicar se puede subir esta misma carpeta a Netlify o Vercel.

## Páginas

- **Inicio:** presentación, clientes y una selección de trabajos.
- **Proyectos:** galería de fragmentos y videos completos, con filtros.
- **Sobre mí:** presentación personal, servicios, proceso de trabajo y formulario de contacto.

## Organización del código

```text
index.html
proyectos.html
sobre-mi.html
assets/
  img/                   Imágenes, fondos y logo
  video/                 Clips de ejemplo
css/
  tokens.css             Colores, tipografía y medidas
  atoms.css              Textos, botones y campos
  molecules.css          Tarjetas, clientes, servicios y filtros
  organisms.css          Navegación, portada, CTA y footer
  templates.css          Contenedores, cuadrículas y ajustes de página
js/
  main.js                Menú, elementos comunes, filtros y formulario
docs/
  arquitectura.md        Sitemap y objetivos de cada página
  atomic-design.md       Correspondencia entre Figma y el código
  entrega.md             Lista de evidencias pendientes
  publicacion.md         Cómo publicar sin borrar el historial
scripts/
  revisar.py             Revisión rápida de archivos y enlaces
```

Los estilos están organizados usando los niveles de Atomic Design. Por ejemplo, un botón es un átomo, una tarjeta es una molécula y el encabezado es un organismo. Los nombres en Figma no necesitan ser exactamente iguales a las clases CSS, pero están relacionados en `docs/atomic-design.md`.

## Funciones de JavaScript

`main.js` coloca el mismo encabezado, CTA y footer en las tres páginas. También cambia la cabecera al desplazarse en Inicio, filtra los proyectos y revisa el formulario antes de preparar un correo.

**Importante:** el formulario no guarda datos ni envía mensajes desde un servidor. Abre la aplicación de correo del visitante con el asunto y el mensaje listos para enviar.

## Ruta elegida

Se escogió la **Ruta B (desarrollo a medida)** de la guía UCC porque permite tener control de la estructura del HTML, estilos CSS y pequeñas funciones de JavaScript. Bootstrap se utiliza como framework CSS, sin depender de un sistema de plantillas.

## Comprobar archivos

```bash
python scripts/revisar.py
node --check js/main.js
```

## Diseño y evidencias

Figma: https://www.figma.com/design/i7EolRq98LFTDbThL4I4lu/GOVA

Consulta los archivos de `docs/` para el sitemap, la clasificación de componentes y la lista de evidencias de la entrega.
