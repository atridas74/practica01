/**
 * Mi Estilo Web - Navegación Accesible para Menú Lateral
 * Implementación de control de foco, eventos de teclado (Escape) y atributos ARIA
 * para cumplir con la normativa WCAG 2.1 AA.
 */

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.querySelector('.js-sidebar-toggle');
  const closeBtn = document.querySelector('.js-sidebar-close');
  const sidebar = document.querySelector('.js-sidebar');
  const overlay = document.querySelector('.js-sidebar-overlay');
  const body = document.body;

  if (!toggleBtn || !closeBtn || !sidebar || !overlay) return;

  // Lista de elementos enfocables dentro del sidebar para hacer trap del foco
  const focusableElementsSelector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  
  function openSidebar() {
    sidebar.classList.add('c-sidebar--open');
    overlay.classList.add('c-overlay--visible');
    body.classList.add('body-lock');
    
    // Actualizar atributos ARIA
    toggleBtn.setAttribute('aria-expanded', 'true');
    closeBtn.setAttribute('aria-expanded', 'true');

    // Mover el foco al primer elemento del sidebar (el botón de cerrar)
    setTimeout(() => {
      closeBtn.focus();
    }, 100);

    // Añadir listeners temporales para cerrar con teclado y mantener foco
    document.addEventListener('keydown', handleKeydown);
    sidebar.addEventListener('keydown', trapFocus);
  }

  function closeSidebar() {
    sidebar.classList.remove('c-sidebar--open');
    overlay.classList.remove('c-overlay--visible');
    body.classList.remove('body-lock');

    // Actualizar atributos ARIA
    toggleBtn.setAttribute('aria-expanded', 'false');
    closeBtn.setAttribute('aria-expanded', 'false');

    // Devolver el foco al botón que activó el menú
    toggleBtn.focus();

    // Eliminar los listeners temporales
    document.removeEventListener('keydown', handleKeydown);
    sidebar.removeEventListener('keydown', trapFocus);
  }

  // Cerrar presionando la tecla Escape
  function handleKeydown(e) {
    if (e.key === 'Escape') {
      closeSidebar();
    }
  }

  // Capturar el foco (Focus Trap) dentro del menú lateral mientras esté abierto
  function trapFocus(e) {
    if (e.key !== 'Tab') return;

    const focusableContent = sidebar.querySelectorAll(focusableElementsSelector);
    const firstFocusableElement = focusableContent[0];
    const lastFocusableElement = focusableContent[focusableContent.length - 1];

    if (e.shiftKey) { // Si presiona Shift + Tab
      if (document.activeElement === firstFocusableElement) {
        lastFocusableElement.focus();
        e.preventDefault();
      }
    } else { // Si presiona Tab
      if (document.activeElement === lastFocusableElement) {
        firstFocusableElement.focus();
        e.preventDefault();
      }
    }
  }

  // Listeners de Click
  toggleBtn.addEventListener('click', openSidebar);
  closeBtn.addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);

  // Asegurar que si la ventana se redimensiona por encima de 1024px, se limpien las clases de bloqueo de scroll
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      if (sidebar.classList.contains('c-sidebar--open')) {
        closeSidebar();
      }
      body.classList.remove('body-lock');
    }
  });
});
