/* Organismos reutilizables (header, CTA y footer) + interacciones */
const PAGES=[['proyectos.html','Proyectos'],['sobre-mi.html','Sobre mí'],['sobre-mi.html#contacto','Contacto']];
const MAIL='sebasgova04@gmail.com';
const here=document.body.dataset.page;
const mount=(id,html)=>{const el=document.getElementById(id);if(el)el.outerHTML=html};
mount('site-header',`<header class="site-header${here==='index.html'?' is-clear':''}">
<a class="brand-mark" href="index.html" aria-label="GOVA, inicio"><img src="assets/img/logo-gova.png" alt="GOVA"></a>
<nav class="nav" aria-label="Principal">${PAGES.map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join('')}</nav></header>`);
mount('site-cta',`<section class="cta"><h2 class="grad">Tu competencia<br>lo va a notar.</h2>
<div class="cta__actions"><a class="btn btn--primary" href="proyectos.html">Proyectos</a><a class="btn btn--light" href="sobre-mi.html#contacto">Contacto</a></div></section>`);
mount('site-footer',`<footer class="site-footer"><p class="ghost ghost--footer" aria-hidden="true">SEBASGOVA</p>
<div class="site-footer__row"><span>© ${new Date().getFullYear()} GOVA. Hecho a mano, también el código.</span>
<span><a href="mailto:${MAIL}">Email</a><a href="https://www.instagram.com/sebasgovaa/" target="_blank" rel="noreferrer">Instagram</a><a href="https://x.com/sebasgovaa" target="_blank" rel="noreferrer">X</a></span></div></footer>`);
const bar=document.querySelector('.site-header.is-clear');
if(bar){const f=()=>bar.classList.toggle('is-clear',scrollY<40);f();addEventListener('scroll',f,{passive:true})}

// Filtro de proyectos
const chips=document.querySelectorAll('[data-filter]');
chips.forEach(c=>c.addEventListener('click',()=>{
  chips.forEach(x=>x.setAttribute('aria-pressed',x===c));
  document.querySelectorAll('[data-type]').forEach(card=>{card.hidden=c.dataset.filter!=='todos'&&card.dataset.type!==c.dataset.filter});
}));

// Formulario de contacto (sin backend: valida y abre el correo)
const form=document.getElementById('contact-form');
if(form){
  const msgs={name:'Escribe tu nombre.',email:'Escribe un correo válido, por ejemplo nombre@dominio.com.',message:'Cuéntame brevemente tu proyecto (mínimo 15 caracteres).'};
  const ok={name:v=>v.trim().length>1,email:v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v),message:v=>v.trim().length>=15};
  const check=el=>{const good=ok[el.name]?ok[el.name](el.value):true;el.setAttribute('aria-invalid',!good);
    document.getElementById('e-'+el.name).textContent=good?'':msgs[el.name];return good};
  form.querySelectorAll('.input').forEach(el=>el.addEventListener('blur',()=>check(el)));
  form.addEventListener('submit',e=>{e.preventDefault();
    const valid=[...form.querySelectorAll('[name=name],[name=email],[name=message]')].map(check).every(Boolean);
    if(!valid){form.querySelector('[aria-invalid=true]').focus();return}
    const d=Object.fromEntries(new FormData(form));
    location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Proyecto: '+d.type+' — '+d.name)}&body=${encodeURIComponent(d.message+'\n\nContacto: '+d.email)}`;
    document.getElementById('form-status').innerHTML='<p class="form-ok" role="status">Listo. Se abrió tu correo con el mensaje; envíalo para que lo reciba GOVA.</p>';form.reset();
  });
}
