document.addEventListener('DOMContentLoaded', () => {
  // Año automático en el footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menú hamburguesa en celulares
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // Cargar la carta desde data/menu.json
  const menuContainer = document.getElementById('menu-container');
  const tabButtons = document.querySelectorAll('.tab-btn');
  let menuData = null;

  fetch('data/menu.json')
    .then(res => {
      if (!res.ok) throw new Error('No se pudo cargar menu.json');
      return res.json();
    })
    .then(data => {
      menuData = data;
      renderMenu('resto');
    })
    .catch(err => {
      console.error(err);
      menuContainer.innerHTML =
        '<p class="loading-msg">No se pudo cargar la carta. Abrí el proyecto con Live Server para verla.</p>';
    });

  // Cambio de pestañas
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      if (menuData) {
        renderMenu(btn.dataset.tab);
      }
    });
  });

  // Renderizado de categorías e ítems
  function renderMenu(seccion) {
    const categorias = menuData[seccion];
    if (!categorias) return;

    const mostrarPrecios = Boolean(menuData.mostrarPrecios);

    menuContainer.innerHTML = categorias
      .map(cat => {
        const notaHTML = cat.nota ? `<p class="category-note">${cat.nota}</p>` : '';

        const itemsHTML = cat.items
          .map(item => {
            const precioHTML =
              mostrarPrecios && item.precio !== null
                ? `<span class="menu-item-price">$${Number(item.precio).toLocaleString('es-AR')}</span>`
                : '';

            const descHTML = item.descripcion
              ? `<p class="menu-item-desc">${item.descripcion}</p>`
              : '';

            return `
              <div class="menu-item">
                <div class="menu-item-header">
                  <span class="menu-item-name">${item.nombre}</span>
                  ${precioHTML}
                </div>
                ${descHTML}
              </div>
            `;
          })
          .join('');

        return `
          <div class="menu-category">
            <h3>${cat.categoria}</h3>
            ${notaHTML}
            <div class="menu-items-grid">${itemsHTML}</div>
          </div>
        `;
      })
      .join('');
  }
});