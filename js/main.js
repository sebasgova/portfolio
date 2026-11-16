// Elementos que se repiten en las tres páginas.
const paginas = [
  ['proyectos.html', 'Proyectos'],
  ['sobre-mi.html', 'Sobre mí'],
  ['sobre-mi.html#contacto', 'Contacto']
];

const correo = 'sebasgova04@gmail.com';
const paginaActual = document.body.dataset.page;

function colocar(id, contenido) {
  const elemento = document.getElementById(id);
  if (elemento) {
    elemento.outerHTML = contenido;
  }
}

function cargarElementosComunes() {
  const enlaces = paginas.map(function (pagina) {
    const direccion = pagina[0];
    const texto = pagina[1];
    const activo = direccion === paginaActual ? ' aria-current="page"' : '';
    return `<a href="${direccion}"${activo}>${texto}</a>`;
  }).join('');

  const transparente = paginaActual === 'index.html' ? ' is-clear' : '';

  colocar('site-header', `
    <header class="site-header${transparente}">
      <a class="brand-mark" href="index.html" aria-label="GOVA, inicio">
        <img src="assets/img/logo-gova.png" alt="GOVA">
      </a>
      <nav class="nav" aria-label="Principal">${enlaces}</nav>
    </header>
  `);

  colocar('site-cta', `
    <section class="cta">
      <h2 class="grad">Tu competencia<br>lo va a notar.</h2>
      <div class="cta__actions">
        <a class="btn btn--primary" href="proyectos.html">Proyectos</a>
        <a class="btn btn--light" href="sobre-mi.html#contacto">Contacto</a>
      </div>
    </section>
  `);

  colocar('site-footer', `
    <footer class="site-footer">
      <p class="ghost ghost--footer" aria-hidden="true">SEBASGOVA</p>
      <div class="site-footer__row">
        <span>© ${new Date().getFullYear()} GOVA. Hecho a mano, también el código.</span>
        <span>
          <a href="mailto:${correo}">Email</a>
          <a href="https://www.instagram.com/sebasgovaa/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://x.com/sebasgovaa" target="_blank" rel="noreferrer">X</a>
        </span>
      </div>
    </footer>
  `);
}

// En la portada la cabecera comienza transparente.
function activarCabecera() {
  const cabecera = document.querySelector('.site-header.is-clear');
  if (!cabecera) return;

  function actualizar() {
    cabecera.classList.toggle('is-clear', window.scrollY < 40);
  }

  actualizar();
  window.addEventListener('scroll', actualizar, { passive: true });
}

// Filtros de la galería de proyectos.
function activarFiltros() {
  const botones = document.querySelectorAll('[data-filter]');
  const proyectos = document.querySelectorAll('[data-type]');

  botones.forEach(function (boton) {
    boton.addEventListener('click', function () {
      const filtro = boton.dataset.filter;

      botones.forEach(function (item) {
        item.setAttribute('aria-pressed', item === boton);
      });

      proyectos.forEach(function (proyecto) {
        proyecto.hidden = filtro !== 'todos' && proyecto.dataset.type !== filtro;
      });
    });
  });
}

// El formulario valida los campos y prepara un correo (no tiene servidor).
function activarFormulario() {
  const formulario = document.getElementById('contact-form');
  if (!formulario) return;

  const mensajes = {
    name: 'Escribe tu nombre.',
    email: 'Escribe un correo válido, por ejemplo nombre@dominio.com.',
    message: 'Cuéntame brevemente tu proyecto (mínimo 15 caracteres).'
  };

  function validar(campo) {
    const valor = campo.value.trim();
    let correcto = true;

    if (campo.name === 'name') correcto = valor.length > 1;
    if (campo.name === 'email') correcto = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(valor);
    if (campo.name === 'message') correcto = valor.length >= 15;

    campo.setAttribute('aria-invalid', !correcto);
    const error = document.getElementById('e-' + campo.name);
    if (error) error.textContent = correcto ? '' : mensajes[campo.name];
    return correcto;
  }

  formulario.querySelectorAll('.input').forEach(function (campo) {
    campo.addEventListener('blur', function () {
      validar(campo);
    });
  });

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    const campos = formulario.querySelectorAll('[name=name], [name=email], [name=message]');
    const resultados = Array.from(campos).map(validar);
    if (!resultados.every(Boolean)) {
      formulario.querySelector('[aria-invalid=true]').focus();
      return;
    }

    const datos = Object.fromEntries(new FormData(formulario));
    const asunto = 'Proyecto: ' + datos.type + ' — ' + datos.name;
    const mensaje = datos.message + '\n\nContacto: ' + datos.email;
    const enlace = 'mailto:' + correo + '?subject=' + encodeURIComponent(asunto)
      + '&body=' + encodeURIComponent(mensaje);

    window.location.href = enlace;
    document.getElementById('form-status').innerHTML =
      '<p class="form-ok" role="status">Listo. Se abrió tu correo con el mensaje; envíalo para que lo reciba GOVA.</p>';
    formulario.reset();
    campos.forEach(function (campo) {
      campo.removeAttribute('aria-invalid');
    });
  });
}

cargarElementosComunes();
activarCabecera();
activarFiltros();
activarFormulario();
