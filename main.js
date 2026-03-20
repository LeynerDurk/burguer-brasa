/* ─────────────────────────────────────────
   BRASA — main.js
   ───────────────────────────────────────── */


/* ── NAV — fondo al hacer scroll ── */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });


/* ── BOLSA — contador de items ── */
let count = 0;
const bagCount = document.querySelector('.bag-count');

function addItem() {
  count++;
  bagCount.textContent = count;
  bagCount.classList.add('visible');
}


/* ── SIDEBAR — filtros y scroll al grid ── */

// Al hacer clic en un filtro:
// 1. Marca el item como activo
// 2. Hace scroll hasta el grid de productos
function setFilter(el, cat) {
  // marcar activo
  document.querySelectorAll('.sidebar-filters li').forEach(li => {
    li.classList.remove('active');
  });
  el.classList.add('active');

  // scroll suave al grid
  const grid = document.getElementById('menu-grid');
  if (grid) {
    grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // filtrar cards
  filterProducts(cat);
}

// Mostrar u ocultar cards según categoría
function filterProducts(cat) {
  const products = document.querySelectorAll('.product');

  products.forEach(product => {
    const productCat = product.getAttribute('data-cat');

    if (cat === 'todas' || productCat === cat) {
      product.style.display = 'flex';

      // pequeña animación de entrada al filtrar
      product.style.opacity = '0';
      product.style.transform = 'translateY(12px)';
      setTimeout(() => {
        product.style.transition = 'opacity .4s ease, transform .4s ease';
        product.style.opacity = '1';
        product.style.transform = 'translateY(0)';
      }, 50);

    } else {
      product.style.display = 'none';
    }
  });
}

// Botón "Hacer un pedido" — scroll al grid
function scrollToGrid() {
  const grid = document.getElementById('menu-grid');
  if (grid) {
    grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}


/* ── REVEAL — animación de entrada al hacer scroll ── */
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // pequeño delay escalonado para elementos consecutivos
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 60);
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1
});

reveals.forEach(el => observer.observe(el));