# Arquitectura del sitio

El portafolio tiene tres páginas, todas conectadas desde el menú principal.

```text
GOVA
├── Inicio (index.html)
│   ├── Presentación
│   ├── Clientes
│   └── Selección de proyectos
├── Proyectos (proyectos.html)
│   ├── Filtros: todos, fragmentos y videos completos
│   └── Galería de proyectos con enlaces a YouTube
└── Sobre mí (sobre-mi.html)
    ├── Perfil y servicios
    ├── Proceso de trabajo
    └── Contacto (#contacto)
```

## Objetivo

Mostrar mi trabajo como editor de videos, enseñar algunos ejemplos y facilitar el contacto con posibles clientes.

## Público

Creadores de contenido, YouTubers y personas que necesiten edición audiovisual.

## Navegación

- Los enlaces del encabezado llevan a proyectos, sobre mí y contacto.
- Los botones finales repiten los dos destinos principales.
- El logo del encabezado vuelve a Inicio.
- El formulario prepara un mensaje en la aplicación de correo del visitante; no almacena datos.

## Adaptación a pantallas

Se usan contenedores flexibles, las cuadrículas de CSS y el grid de Bootstrap 5.3 para acomodar el contenido en celular y escritorio. No se requieren rutas de servidor: son archivos HTML normales.
