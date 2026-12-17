# Preparación para Colonoscopía — Guía Clínica Accesible para Pacientes

Aplicación web **Mobile-First**, ligera y 100 % estática (HTML5 semántico, CSS3 moderno y JavaScript Vanilla ES6+) diseñada para que pacientes que deben realizarse una colonoscopía identifiquen visualmente su medicación y sigan su preparación paso a paso sin errores.

- **Demo online (GitHub Pages):** https://davidbordalecu.github.io/preparaciones/
- **Estándar de accesibilidad:** WCAG 2.1 AA (personas ciegas, baja visión y navegación completa por teclado)
- **Dependencias externas:** Ninguna (sin frameworks ni APIs de terceros)

---

## Capturas de pantalla

### 1. Pantalla principal — Selector de medicación
Identificación visual rápida de cada envase mediante ilustraciones vectoriales SVG (sin logotipos de laboratorio ni marcas registradas), barra superior con botón **Generar QR** para el profesional y **3 tamaños ascendentes de texto (`A Normal`, `A+ Grande`, `A++ Muy grande`)**.

![Pantalla principal de Preparación para Colonoscopía con el selector de medicamentos y controles de accesibilidad](./docs/captura-inicio.png)

### 2. Guía paso a paso por medicamento (Turno Mañana / Turno Tarde)
Al elegir un medicamento, el paciente accede al selector de turno (`role="tablist"`), dieta permitida/prohibida, cronograma interactivo con barra de progreso, alertas médicas, acordeón de preguntas frecuentes y versión lista para imprimir/guardar en PDF.

![Vista de detalle de preparación con BAREX KIT, selector de Turno Mañana y Turno Tarde e ilustración del envase](./docs/captura-detalle.png)

### 3. Generador de código QR para consultorio
Vista dedicada para el médico accesible desde el botón superior **Generar QR** (`#qr`), con soporte para apuntar al listado completo o directo a un medicamento específico, descarga en **PNG (1024×1024)** / **SVG**, copiado rápido del enlace e **impresión de lámina A4** lista para sala de espera o recetarios.

![Vista dedicada del generador de código QR para consultorio con vista previa de lámina imprimible](./docs/captura-qr.png)

---

## Medicamentos incluidos

Los 6 esquemas vigentes ordenados según prioridad clínica habitual:

1. **BAREX KIT** — Polietilenglicol 3350 + Electrolitos + Bisacodilo 5 mg *(Kit 2 frascos = 2 L + 4 comprimidos)*
2. **BAREX PLUS** — Polietilenglicol 3350 + Ascorbato de Sodio + Ácido Ascórbico *(3 sobres + vaso graduado 480 ml)*
3. **NOVOPREP** — Picosulfato de Sodio + Carbonato de Magnesio + Ácido Cítrico *(2 sobres)*
4. **SULFODOM** — Sulfato de Sodio + Sulfato de Potasio + Sulfato de Magnesio *(2 frascos 177 ml + vaso 480 ml)*
5. **BAREX** — Polietilenglicol 3350 + Electrolitos *(Bidón 4 L / 280 g y referencia Barex 70)*
6. **FOSFO-DOM** — Fosfato Monosódico + Fosfato Disódico *(Solución oral, frasco 45 ml)*

---

## Características principales

- **SPA ligera con historial navegable:** navegación fluida entre inicio (`/`), fichas de medicación (`#medicamento/<id>`) y generador QR (`#qr`), compatible tanto con servidores web como abriendo `index.html` directamente.
- **Ilustraciones vectoriales fieles de los envases:** SVG accesibles con `role="img"`, `<title>`, `<desc>` y `aria-label` detallando forma, colores y contenido de cada caja sin logotipos oficiales.
- **Generador de QR ISO/IEC 18004 puro en JS (`qr.js`):** modo Byte UTF-8, corrección de errores nivel M (15 %), versiones 1 a 10, sin llamadas a servidores externos.
- **Accesibilidad total (WCAG 2.1 AA):**
  - Landmarks HTML5 estrictos (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) y un único `<h1>` visible por vista.
  - Región `aria-live="polite"` para anunciar cambios de vista, turno, progreso y acciones a NVDA, JAWS, VoiceOver y TalkBack, con gestión programática del foco (`focus()`).
  - Tipografía **Atkinson Hyperlegible** + **Inter**, contraste `>= 4.5:1` en textos normales, áreas táctiles `>= 48×48px`, anillos `:focus-visible` de alto contraste y respeto estricto de `prefers-reduced-motion`.
  - **3 niveles ascendentes de lectura:** `A Normal` (`16px`), `A+ Grande` (`~19px`) y `A++ Muy grande` (`22px`) sin desbordamiento horizontal en móvil.
- **Impresión optimizada (`@media print`):** exportación limpia a PDF tanto para la guía de preparación del paciente como para la lámina A4 del código QR.

---

## Estructura del proyecto

```text
preparaciones/
├── index.html          # Estructura semántica HTML5 y vistas accesibles (selector, detalle y QR)
├── styles.css          # Sistema visual Mobile-First, variables CSS, escala A/A+/A++ y @media print
├── data.js             # Catálogo clínico de 6 medicamentos, esquemas Mañana/Tarde y SVGs de envases
├── qr.js               # Codificador QR ISO/IEC 18004 sin dependencias externas (SVG y matriz PNG)
├── app.js              # Controlador SPA, WAI-ARIA tablist, checklist de progreso, FAQ y módulo QR
├── README.md           # Documentación del proyecto
└── docs/
    ├── captura-inicio.png
    ├── captura-detalle.png
    └── captura-qr.png
```

---

## Uso local y publicación en GitHub Pages

### Probar localmente
No requiere instalación ni compilación. Solo cloná o descargá el repositorio y abrí `index.html` en tu navegador (o servilo con cualquier servidor estático):

```bash
git clone https://github.com/DavidBordalecu/preparaciones.git
cd preparaciones
python3 -m http.server 8080
```

### Publicar en GitHub Pages
1. Subí los archivos a la rama `main` del repositorio.
2. En GitHub, abrí **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch** → rama `main` → carpeta `/ (root)` y guardá.

---

## Aviso médico legal

Esta aplicación tiene carácter estrictamente informativo y orientativo. **No reemplaza el criterio ni las indicaciones escritas del médico gastroenterólogo**, ni la lectura completa del prospecto de cada medicamento.

---

**Desarrollado por David Tapia**
