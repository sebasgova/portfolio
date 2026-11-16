# Design System y Atomic Design de GOVA

Esta tabla sirve para relacionar el archivo de Figma con el HTML/CSS/JavaScript. **Los nombres no deben ser idénticos**, pero el componente debe poder identificarse en los dos lugares.

| Nivel | Nombre en Figma | Implementación | Uso |
|---|---|---|---|
| Átomo | `atom/colors` | `css/tokens.css`, variables `--c-*` | Paleta principal, neutros y estados |
| Átomo | `atom/typography` | `--f-*`, `--t-*`, `.statement`, `.ghost` | Tipografía |
| Átomo | `atom/spacing` | `--s-*`, `--r-*` | Espaciados y radios |
| Átomo | `atom/button` | `.btn`, `.btn--primary`, `.btn--light`, `.btn--dark` | Botones y sus estilos |
| Átomo | `atom/input` | `.input`, `.label`, `.error` | Controles del formulario |
| Molécula | `molecule/project` | `.project`, `.project__media`, `.project__cap` | Tarjeta de proyecto |
| Molécula | `molecule/client` | `.client` | Cliente y su descripción |
| Molécula | `molecule/service` | `.service` | Servicio |
| Molécula | `molecule/filters` | `.filters`, `.link` | Grupo de filtros |
| Organismo | `organism/site-header` | `.site-header`, `.nav`, `cargarElementosComunes()` | Encabezado y enlaces |
| Organismo | `organism/cta` | `.cta`, `.cta__actions`, `cargarElementosComunes()` | Invitación final |
| Organismo | `organism/site-footer` | `.site-footer`, `cargarElementosComunes()` | Pie de página |
| Organismo | `organism/contact-form` | `.contact`, `.field`, `activarFormulario()` | Formulario de contacto |
| Plantilla | Página Inicio | `.wrap`, `.section`, `.grid-2`, `.hero` | Estructura reutilizable |
| Plantilla | Página Proyectos | `.wrap`, `.page-head`, `.grid-2` | Estructura de galería |
| Plantilla | Página Sobre mí | `.wrap`, `.section`, `.grid-4` | Estructura de información |
| Página | Inicio | `index.html` | Contenido real |
| Página | Proyectos | `proyectos.html` | Contenido real |
| Página | Sobre mí | `sobre-mi.html` | Contenido real |

## Decisiones sencillas

- El color principal es `#C8403F` y se guarda como `--c-primary`.
- La fuente principal es Inter Tight (normal, medio y semibold).
- Los espacios siguen la escala `--s-1` a `--s-9`.
- Los botones tienen variaciones de color y estados `:hover`.
- Los campos muestran un borde rojo con `aria-invalid="true"`.
- Se usa el mismo menú, CTA y footer en las tres páginas mediante JavaScript.
- Los proyectos comparten el mismo HTML y la clase `.project`.

**Nota para la sustentación:** una copia o imagen de una página completa no demuestra por sí misma la reutilización. Se deben mostrar los componentes originales de Figma y sus instancias dentro de las páginas, junto con las clases equivalentes del código.

Enlace de trabajo en Figma: https://www.figma.com/design/i7EolRq98LFTDbThL4I4lu/GOVA
