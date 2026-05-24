# Mi Estilo Web - Guía de Estilo y Boilerplate

Este repositorio contiene la configuración base, los estilos y la estructura de componentes correspondiente a la especificación **Mi Estilo Web**. Su propósito es servir de base e inspiración para futuros desarrollos web en este espacio de trabajo.

---

## 🎨 Especificaciones de Diseño

### 1. Colores
*   **Azul Primario (Institucional):** `#1F4E79` (usado para cabeceras principales, botones de acción primaria y elementos de marca).
*   **Azul Secundario:** `#2E75B6` (usado para enlaces secundarios, bordes y botones secundarios).
*   **Fondo Suave:** `#F8FAFC` (garantiza una lectura cómoda y un contraste ideal).

### 2. Tipografía y Escala
*   **Familia tipográfica:** `Inter` o `Roboto` (fuentes sans-serif modernas y legibles).
*   **Tamaño base:** `16px` (definido en el elemento raíz `html`).
*   **Interlineado base:** `1.6` para una legibilidad óptima.

### 3. Accesibilidad (WCAG 2.1 AA)
*   **Contraste:** Los textos e interactivos mantienen una relación de contraste superior a `4.5:1` sobre sus fondos correspondientes.
*   **Navegación por Teclado:** Enlace de salto rápido (`.skip-link`) y estados `:focus-visible` claramente definidos en todos los elementos interactivos.
*   **Semántica:** Uso estricto de elementos HTML5 semánticos (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`).

---

## 💻 Normas de Código

*   **Metodología BEM (Block-Element-Modifier):**
    *   Todas las clases de componentes CSS siguen el patrón BEM.
    *   Ejemplo: `.c-card` (Bloque), `.c-card__title` (Elemento), `.c-btn--primary` (Modificador).
    *   Los archivos CSS están estructurados y comentados de acuerdo a esta jerarquía.
*   **Vanilla sin Dependencias:** Código escrito exclusivamente en HTML5 y CSS3 puro. Sin frameworks CSS o dependencias de terceros.

---

## 📂 Archivos del Proyecto

*   [`index.html`](file:///home/alfredo/Descargas/Antigravity/Projects/MiProyecto/practica01/index.html): Plantilla interactiva y demostración de los componentes y la paleta de colores.
*   [`styles.css`](file:///home/alfredo/Descargas/Antigravity/Projects/MiProyecto/practica01/styles.css): Hoja de estilos principal con los tokens de diseño, reseteo, reglas de accesibilidad y clases BEM.
