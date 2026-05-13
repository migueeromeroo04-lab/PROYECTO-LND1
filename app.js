// JavaScript externo del proyecto - Fase 5
// Autores: MIGUEL ROMERO López y José Ávila

document.addEventListener('DOMContentLoaded', function () {
  iniciarCarrusel();
  iniciarModoOscuro();
  iniciarFechaActual();
  iniciarValidacionContacto();
});

// Funcionalidad 1: carrusel de imágenes en la página de inicio
function iniciarCarrusel() {
  const track = document.getElementById('track');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const dots = document.getElementById('dots');

  if (!track || !prev || !next || !dots) return;

  const slides = Array.from(track.querySelectorAll('.slide'));
  let indice = 0;

  slides.forEach((_, i) => {
    const punto = document.createElement('button');
    punto.className = 'dot';
    punto.type = 'button';
    punto.setAttribute('aria-label', 'Ir a la diapositiva ' + (i + 1));
    punto.addEventListener('click', () => {
      indice = i;
      actualizarCarrusel();
    });
    dots.appendChild(punto);
  });

  function actualizarCarrusel() {
    track.style.transform = 'translateX(' + (-indice * 100) + '%)';
    dots.querySelectorAll('.dot').forEach((punto, i) => {
      punto.classList.toggle('active', i === indice);
    });
  }

  prev.addEventListener('click', () => {
    indice = indice === 0 ? slides.length - 1 : indice - 1;
    actualizarCarrusel();
  });

  next.addEventListener('click', () => {
    indice = indice === slides.length - 1 ? 0 : indice + 1;
    actualizarCarrusel();
  });

  actualizarCarrusel();
}

// Funcionalidad 2: botón para activar/desactivar modo oscuro
function iniciarModoOscuro() {
  const boton = document.getElementById('btnModoOscuro');
  if (!boton) return;

  boton.addEventListener('click', () => {
    document.body.classList.toggle('modo-oscuro');
    boton.textContent = document.body.classList.contains('modo-oscuro')
      ? 'Quitar modo oscuro'
      : 'Activar modo oscuro';
  });
}

// Funcionalidad 3: mostrar fecha actual
function iniciarFechaActual() {
  const fecha = document.getElementById('fechaActual');
  if (!fecha) return;

  const hoy = new Date();
  fecha.textContent = hoy.toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Funcionalidad 4: validar el formulario de contacto con JavaScript
function iniciarValidacionContacto() {
  const formulario = document.getElementById('formContacto');
  const aviso = document.getElementById('avisoFormulario');

  if (!formulario || !aviso) return;

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const motivo = document.getElementById('motivo').value;
    const privacidad = document.getElementById('privacidad').checked;

    if (nombre.length < 2) {
      aviso.textContent = 'Por favor, escribe un nombre válido.';
      aviso.className = 'aviso error';
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      aviso.textContent = 'Por favor, escribe un correo electrónico válido.';
      aviso.className = 'aviso error';
      return;
    }

    if (motivo === '') {
      aviso.textContent = 'Selecciona un motivo de contacto.';
      aviso.className = 'aviso error';
      return;
    }

    if (!privacidad) {
      aviso.textContent = 'Debes aceptar la política de privacidad.';
      aviso.className = 'aviso error';
      return;
    }

    aviso.textContent = 'Formulario validado correctamente. Gracias por contactar con nosotros.';
    aviso.className = 'aviso correcto';
    formulario.reset();
  });
}
