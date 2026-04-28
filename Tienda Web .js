// ===== SELECTORES =====
const carritoIcono  = document.getElementById('carritoIcono');
const carritoPanel  = document.getElementById('carritoPanel');
const cerrarCarrito = document.getElementById('cerrarCarrito');
const listaCarrito  = document.getElementById('listaCarrito');
const contador      = document.getElementById('contador');
const totalCarrito  = document.getElementById('totalCarrito');
const comprarBtn    = document.getElementById('comprarBtn');
const buscadorInput = document.getElementById('buscador');
const overlay       = document.getElementById('overlay');

// ===== ESTADO =====
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// ===== FORMATO DE PRECIO =====
function formatearPrecio(valor) {
  return '$' + valor.toLocaleString('es-CO');
}

// ===== RENDERIZAR CARRITO =====
// ===== MENÚ HAMBURGUESA =====
const hamburguesa = document.getElementById('hamburguesa');
const navMenu = document.getElementById('navMenu');

hamburguesa.addEventListener('click', () => {
  navMenu.classList.toggle('abierto');
});

// Cerrar menú al hacer clic en un enlace
navMenu.querySelectorAll('a').forEach(enlace => {
  enlace.addEventListener('click', () => {
    navMenu.classList.remove('abierto');
  });
});
// ===== MODO OSCURO =====
const btnModo = document.getElementById('btnModo');
const modoGuardado = localStorage.getItem('modo');

if (modoGuardado === 'oscuro') {
  document.body.classList.add('oscuro');
  btnModo.textContent = '☀️';
}

btnModo.addEventListener('click', () => {
  document.body.classList.toggle('oscuro');
  const estaOscuro = document.body.classList.contains('oscuro');
  btnModo.textContent = estaOscuro ? '☀️' : '🌙';
  localStorage.setItem('modo', estaOscuro ? 'oscuro' : 'claro');
});
function actualizarCarrito() {
  listaCarrito.innerHTML = '';
  let total = 0;

  carrito.forEach((producto, i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <img src="${producto.img}" alt="${producto.nombre}">
      <div class="item-info">
        <p class="item-nombre">${producto.nombre}</p>
        <p class="item-precio">${formatearPrecio(producto.precio)}</p>
      </div>
      <span class="eliminar" data-i="${i}" title="Eliminar">✕</span>
    `;
    listaCarrito.appendChild(li);
    total += producto.precio;
  });

// ===== FORMULARIO DE CONTACTO =====
const formulario = document.getElementById('formularioContacto');

formulario.addEventListener('submit', e => {
  e.preventDefault();

  const nombre  = document.getElementById('nombre');
  const email   = document.getElementById('email');
  const mensaje = document.getElementById('mensaje');
  const exito   = document.getElementById('exitoMensaje');

  const errorNombre  = document.getElementById('errorNombre');
  const errorEmail   = document.getElementById('errorEmail');
  const errorMensaje = document.getElementById('errorMensaje');

  let valido = true;

  // Limpiar errores
  [nombre, email, mensaje].forEach(c => c.classList.remove('invalido'));
  errorNombre.textContent = '';
  errorEmail.textContent  = '';
  errorMensaje.textContent = '';
  exito.textContent = '';

  // Validar nombre
  if (nombre.value.trim().length < 3) {
    errorNombre.textContent = 'El nombre debe tener al menos 3 caracteres.';
    nombre.classList.add('invalido');
    valido = false;
  }

  // Validar email
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email.value.trim())) {
    errorEmail.textContent = 'Ingresa un email válido.';
    email.classList.add('invalido');
    valido = false;
  }

  // Validar mensaje
  if (mensaje.value.trim().length < 10) {
    errorMensaje.textContent = 'El mensaje debe tener al menos 10 caracteres.';
    mensaje.classList.add('invalido');
    valido = false;
  }

  if (valido) {
    exito.textContent = '✅ Mensaje enviado con éxito. ¡Pronto te contactaremos!';
    formulario.reset();
  }
});

  // Actualizar contador
  contador.textContent = carrito.length;

  // Actualizar total
  totalCarrito.textContent = formatearPrecio(total);

  // Actualizar botón comprar
  comprarBtn.textContent = carrito.length
    ? `Finalizar compra (${formatearPrecio(total)})`
    : 'Finalizar compra';

  // Guardar en localStorage
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

// ===== ABRIR / CERRAR CARRITO =====
function abrirCarrito() {
  carritoPanel.classList.add('abierto');
  overlay.classList.add('activo');
  document.body.style.overflow = 'hidden';
}

function cerrarCarritoFn() {
  carritoPanel.classList.remove('abierto');
  overlay.classList.remove('activo');
  document.body.style.overflow = '';
}

carritoIcono.addEventListener('click', () => {
  carritoPanel.classList.contains('abierto') ? cerrarCarritoFn() : abrirCarrito();
});

cerrarCarrito.addEventListener('click', cerrarCarritoFn);
overlay.addEventListener('click', cerrarCarritoFn);

// ===== ANIMACIÓN IMAGEN → CARRITO =====
function animarAlCarrito(imgOrigen) {
  const clon = imgOrigen.cloneNode();
  clon.classList.add('animacion');
  document.body.appendChild(clon);

  const origen = imgOrigen.getBoundingClientRect();
  const destino = carritoIcono.getBoundingClientRect();

  // Posición inicial
  Object.assign(clon.style, {
    width:  origen.width  + 'px',
    height: origen.height + 'px',
    top:    origen.top    + 'px',
    left:   origen.left   + 'px',
    opacity: '1',
  });

  // Forzar repaint antes de animar
  clon.getBoundingClientRect();

  // Posición final
  requestAnimationFrame(() => {
    Object.assign(clon.style, {
      top:     destino.top  + window.scrollY + 'px',
      left:    destino.left + 'px',
      width:   '30px',
      height:  '30px',
      opacity: '0',
    });
  });

  setTimeout(() => clon.remove(), 800);
}

// ===== DELEGACIÓN DE EVENTOS (agregar / eliminar) =====
document.addEventListener('click', e => {

  // Agregar al carrito
  if (e.target.classList.contains('btn-agregar')) {
    const card    = e.target.closest('.card');
    const nombre  = card.querySelector('h3').textContent.trim();
    const precio  = parseInt(card.querySelector('.precio').dataset.precio);
    const imgEl   = card.querySelector('img');
    const img     = imgEl.src;

    carrito.push({ nombre, precio, img });
    actualizarCarrito();
    animarAlCarrito(imgEl);
  }

  // Eliminar del carrito
  if (e.target.classList.contains('eliminar')) {
    const idx = parseInt(e.target.dataset.i);
    carrito.splice(idx, 1);
    actualizarCarrito();
  }
});

// ===== COMPRAR =====
comprarBtn.addEventListener('click', () => {
  if (!carrito.length) {
    alert('Tu carrito está vacío.');
    return;
  }
  alert('✅ ¡Compra realizada con éxito! Gracias por comprar en VANT.');
  carrito = [];
  actualizarCarrito();
  cerrarCarritoFn();
});

// ===== BUSCADOR =====
buscadorInput.addEventListener('input', () => {
  const termino = buscadorInput.value.toLowerCase().trim();

  document.querySelectorAll('.card').forEach(card => {
    const nombre = card.querySelector('h3').textContent.toLowerCase();
    card.style.display = nombre.includes(termino) ? '' : 'none';
  });

  // Ocultar títulos de categoría si no tienen cards visibles
  document.querySelectorAll('.categoria').forEach(cat => {
    const visibles = [...cat.querySelectorAll('.card')]
      .filter(c => c.style.display !== 'none');
    cat.style.display = visibles.length === 0 && termino !== '' ? 'none' : '';
  });
});

// ===== SCROLL SUAVE CON OFFSET (compensa el header sticky) =====
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', e => {
    const id = enlace.getAttribute('href').slice(1);
    const destino = document.getElementById(id);
    if (!destino) return;

    e.preventDefault();
    const offsetTop = destino.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  });
});

// ===== INICIALIZAR =====
actualizarCarrito();