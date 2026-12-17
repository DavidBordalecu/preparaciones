/**
 * app.js — Controlador SPA ligero y accesible (WCAG 2.1 AA)
 * Gestiona el selector de medicación, navegación con historial, selector de turno
 * (WAI-ARIA tablist), progreso del paciente, acordeón FAQ y anuncios para lectores de pantalla.
 */

(function () {
  'use strict';

  const { medications, commonFaqs, getPackagingSvg } = window.ColonPrepData;

  /* ========================================================================
     Referencias al DOM y estado de la aplicación
     ======================================================================== */
  const els = {
    announcer: document.getElementById('anunciador-sr'),
    selectorView: document.getElementById('vista-selector'),
    detailView: document.getElementById('vista-detalle'),
    qrView: document.getElementById('vista-qr'),
    selectorTitle: document.getElementById('titulo-selector'),
    qrTitle: document.getElementById('titulo-qr'),
    medGrid: document.getElementById('grilla-medicamentos'),
    detailContent: document.getElementById('detalle-contenido'),
    btnBack: document.getElementById('btn-volver'),
    btnBackQr: document.getElementById('btn-volver-qr'),
    btnOpenQr: document.getElementById('btn-open-qr'),
    btnPrint: document.getElementById('btn-imprimir'),
    btnFontNormal: document.getElementById('btn-font-normal'),
    btnFontLarge: document.getElementById('btn-font-large'),
    btnFontXLarge: document.getElementById('btn-font-xlarge')
  };

  const state = {
    activeMedId: null,
    activeView: 'selector',
    activeShift: 'manana',
    lastTriggerMedId: null,
    lastQrReturnTarget: null,
    completedSteps: loadCompletedSteps(),
    setQrTarget: null
  };

  /* ========================================================================
     Utilidades de accesibilidad y almacenamiento
     ======================================================================== */

  /**
   * Anuncia un mensaje de forma cortés a lectores de pantalla (NVDA, JAWS, VoiceOver, TalkBack).
   * Limpia brevemente el nodo para garantizar la re-lectura de textos similares.
   */
  function announce(message) {
    if (!els.announcer) return;
    if (els.announcer.textContent === message) {
      els.announcer.textContent = '';
      window.requestAnimationFrame(() => {
        els.announcer.textContent = message;
      });
    } else {
      els.announcer.textContent = message;
    }
  }

  /** Escapa cadenas de texto para inserción segura en HTML. */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadCompletedSteps() {
    try {
      const raw = window.sessionStorage.getItem('colonprep_steps_v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCompletedSteps() {
    try {
      window.sessionStorage.setItem('colonprep_steps_v1', JSON.stringify(state.completedSteps));
    } catch {
      // Silencioso si el navegador bloquea storage en modo privado
    }
  }

  /* ========================================================================
     Preferencia de tamaño de texto (3 niveles ascendentes: Normal / Grande / Muy grande)
     ======================================================================== */
  function applyFontScale(scale, shouldAnnounce = false) {
    const validScale = scale === 'xlarge' || scale === 'large' ? scale : 'normal';
    document.documentElement.classList.toggle('font-large', validScale === 'large');
    document.documentElement.classList.toggle('font-xlarge', validScale === 'xlarge');

    if (els.btnFontNormal) els.btnFontNormal.setAttribute('aria-pressed', String(validScale === 'normal'));
    if (els.btnFontLarge) els.btnFontLarge.setAttribute('aria-pressed', String(validScale === 'large'));
    if (els.btnFontXLarge) els.btnFontXLarge.setAttribute('aria-pressed', String(validScale === 'xlarge'));

    try {
      window.localStorage.setItem('colonprep_font_scale', validScale);
    } catch {
      // Ignorar si localStorage no está disponible
    }

    if (shouldAnnounce) {
      const labels = {
        normal: 'Tamaño de texto restaurado a normal.',
        large: 'Tamaño de texto cambiado a grande.',
        xlarge: 'Tamaño de texto cambiado a muy grande.'
      };
      announce(labels[validScale]);
    }
  }

  function initFontControls() {
    let savedScale = 'normal';
    try {
      const stored = window.localStorage.getItem('colonprep_font_scale');
      if (stored === 'normal' || stored === 'large' || stored === 'xlarge') {
        savedScale = stored;
      } else if (window.localStorage.getItem('colonprep_font_large') === '1') {
        savedScale = 'large';
      }
    } catch {
      savedScale = 'normal';
    }
    applyFontScale(savedScale, false);

    if (els.btnFontNormal) els.btnFontNormal.addEventListener('click', () => applyFontScale('normal', true));
    if (els.btnFontLarge) els.btnFontLarge.addEventListener('click', () => applyFontScale('large', true));
    if (els.btnFontXLarge) els.btnFontXLarge.addEventListener('click', () => applyFontScale('xlarge', true));
  }

  /* ========================================================================
     Renderizado Vista 1: Grilla de tarjetas de medicación
     ======================================================================== */
  function renderMedicationCards() {
    const cardsMarkup = medications
      .map((med) => {
        const svg = getPackagingSvg(med.id, 'card');
        return `
          <article class="med-card" aria-labelledby="card-title-${med.id}">
            <div class="med-card-visual">
              ${svg}
            </div>
            <div class="med-card-body">
              <span class="med-presentation-tag">${escapeHtml(med.presentation)}</span>
              <h2 id="card-title-${med.id}" class="med-card-title">${escapeHtml(med.name)}</h2>
              <p class="med-card-active">${escapeHtml(med.activeIngredient)}</p>
              <p class="med-card-meta">${escapeHtml(med.shortMeta)}</p>
              <div class="med-card-footer">
                <button
                  type="button"
                  class="btn btn-primary"
                  data-select-med="${med.id}"
                  aria-label="Ver guía de preparación para ${escapeHtml(med.name)}"
                >
                  <span>Ver guía de preparación</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    els.medGrid.innerHTML = cardsMarkup;

    // Delegación de clics para seleccionar un medicamento
    els.medGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-select-med]');
      if (!btn) return;
      const medId = btn.getAttribute('data-select-med');
      openMedication(medId, { pushHistory: true });
    });
  }

  /* ========================================================================
     Renderizado Vista 2: Detalle de preparación del medicamento
     ======================================================================== */
  function renderDetailView(med) {
    const svg = getPackagingSvg(med.id, 'detail');
    const currentShiftData = med.shifts[state.activeShift] || med.shifts.manana;

    const factsHtml = med.facts
      .map(
        (fact) => `
          <div class="key-fact">
            <dt>${escapeHtml(fact.label)}</dt>
            <dd>${escapeHtml(fact.value)}</dd>
          </div>
        `
      )
      .join('');

    const allowedHtml = med.diet.allowed
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const forbiddenHtml = med.diet.forbidden
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const warningsHtml = med.warnings
      .map((w) => `<li>${escapeHtml(w)}</li>`)
      .join('');

    const faqsHtml = commonFaqs
      .map(
        (faq) => `
          <div class="faq-item">
            <h3 style="margin:0;">
              <button
                type="button"
                class="faq-trigger"
                aria-expanded="false"
                aria-controls="faq-panel-${faq.id}"
                id="faq-btn-${faq.id}"
              >
                <span>${escapeHtml(faq.question)}</span>
                <svg class="faq-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </h3>
            <div id="faq-panel-${faq.id}" class="faq-panel" role="region" aria-labelledby="faq-btn-${faq.id}" hidden>
              <p>${escapeHtml(faq.answer)}</p>
            </div>
          </div>
        `
      )
      .join('');

    els.detailContent.innerHTML = `
      <!-- Cabecera del medicamento con ilustración y datos clave -->
      <header class="detail-hero">
        <div class="detail-packaging-box">
          ${svg}
          <p class="detail-packaging-caption">${escapeHtml(med.boxCaption)}</p>
        </div>

        <div>
          <span class="med-presentation-tag">${escapeHtml(med.presentation)}</span>
          <h1 id="titulo-detalle" class="detail-title" tabindex="-1">
            Preparación con ${escapeHtml(med.name)}
          </h1>
          <p class="detail-active-principle">${escapeHtml(med.activeIngredient)}</p>
          <p class="detail-summary">${escapeHtml(med.summary)}</p>
          <dl class="key-facts" aria-label="Resumen clave de la preparación">
            ${factsHtml}
          </dl>
        </div>
      </header>

      <!-- PASO 1: Selector de turno (WAI-ARIA Tablist) -->
      <section class="guide-section" aria-labelledby="sec-turno">
        <h2 id="sec-turno" class="section-heading">
          <span class="section-step-badge" aria-hidden="true">1</span>
          <span>Elegí el horario de tu estudio</span>
        </h2>
        <p class="section-lead">
          Los horarios de las comidas y las tomas cambian según si tu colonoscopía es por la mañana o por la tarde.
        </p>

        <div class="shift-panel-box">
          <p id="print-shift-indicator" class="print-shift-badge">
            Esquema seleccionado: ${escapeHtml(currentShiftData.label)} (${escapeHtml(currentShiftData.description)})
          </p>

          <div class="shift-tablist" role="tablist" aria-label="Turno del estudio de colonoscopía">
            <button
              type="button"
              role="tab"
              id="tab-manana"
              class="shift-tab"
              aria-selected="${state.activeShift === 'manana'}"
              aria-controls="panel-esquema"
              tabindex="${state.activeShift === 'manana' ? '0' : '-1'}"
              data-shift="manana"
            >
              <span class="shift-tab-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" focusable="false">
                  <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/>
                  <path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </span>
              <span class="shift-tab-text">
                <span class="shift-tab-title">Turno Mañana</span>
                <span class="shift-tab-desc">${escapeHtml(med.shifts.manana.description)}</span>
              </span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-tarde"
              class="shift-tab"
              aria-selected="${state.activeShift === 'tarde'}"
              aria-controls="panel-esquema"
              tabindex="${state.activeShift === 'tarde' ? '0' : '-1'}"
              data-shift="tarde"
            >
              <span class="shift-tab-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" focusable="false">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <span class="shift-tab-text">
                <span class="shift-tab-title">Turno Tarde</span>
                <span class="shift-tab-desc">${escapeHtml(med.shifts.tarde.description)}</span>
              </span>
            </button>
          </div>
        </div>
      </section>

      <!-- PASO 2: Dieta Previa -->
      <section class="guide-section" aria-labelledby="sec-dieta">
        <h2 id="sec-dieta" class="section-heading">
          <span class="section-step-badge" aria-hidden="true">2</span>
          <span>Dieta previa: qué comer y qué evitar</span>
        </h2>
        <p class="section-lead">
          Cumplir una dieta libre de fibras y residuos es tan importante como tomar correctamente el medicamento.
        </p>

        <div class="diet-grid">
          <article class="diet-card diet-card-allowed" aria-labelledby="dieta-si">
            <div class="diet-card-header">
              <span class="diet-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" focusable="false">
                  <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <h3 id="dieta-si" class="diet-card-title">Sí podés consumir</h3>
            </div>
            <ul class="diet-list">
              ${allowedHtml}
            </ul>
          </article>

          <article class="diet-card diet-card-forbidden" aria-labelledby="dieta-no">
            <div class="diet-card-header">
              <span class="diet-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" focusable="false">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
                </svg>
              </span>
              <h3 id="dieta-no" class="diet-card-title">Prohibido consumir</h3>
            </div>
            <ul class="diet-list">
              ${forbiddenHtml}
            </ul>
          </article>
        </div>

        <div class="diet-note" role="note">
          <strong>Importante sobre la dieta:</strong> ${escapeHtml(med.diet.note)}
        </div>
      </section>

      <!-- PASO 3: Esquema de Tomas Cronológico -->
      <section class="guide-section" aria-labelledby="sec-esquema">
        <h2 id="sec-esquema" class="section-heading">
          <span class="section-step-badge" aria-hidden="true">3</span>
          <span>Esquema de tomas paso a paso</span>
        </h2>
        <p class="section-lead">
          Podés marcar cada paso a medida que lo completás para evitar olvidos durante la preparación.
        </p>

        <div class="prep-tip-box">
          <h3>${escapeHtml(med.prepTip.title)}</h3>
          <p>${escapeHtml(med.prepTip.text)}</p>
        </div>

        <!-- Panel dinámico del turno seleccionado -->
        <div
          id="panel-esquema"
          role="tabpanel"
          aria-labelledby="tab-${state.activeShift}"
          tabindex="0"
        ></div>
      </section>

      <!-- PASO 4: Alertas Importantes y Contraindicaciones -->
      <section class="guide-section" aria-labelledby="sec-alertas">
        <h2 id="sec-alertas" class="section-heading">
          <span class="section-step-badge" aria-hidden="true">4</span>
          <span>Alertas importantes y contraindicaciones</span>
        </h2>

        <div class="alert-card" role="region" aria-labelledby="titulo-precauciones">
          <h3 id="titulo-precauciones" class="alert-card-title">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              <path d="M12 9v4M12 17h.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
            <span>Precauciones generales de ${escapeHtml(med.name)}</span>
          </h3>
          <ul class="alert-list">
            ${warningsHtml}
          </ul>
        </div>

        <div class="doctor-banner" role="note">
          <div class="doctor-banner-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" focusable="false">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              <path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div>
            <h3>Seguí siempre las indicaciones de tu gastroenterólogo</h3>
            <p>
              Los horarios aquí detallados corresponden a los esquemas orientativos estándar. Si tu médico o centro de endoscopía te entregó un instructivo con horarios o dosis adaptadas a tu caso clínico, seguí exactamente esa indicación.
            </p>
          </div>
        </div>
      </section>

      <!-- Preguntas frecuentes accesibles (acordeón con aria-expanded) -->
      <section class="guide-section" aria-labelledby="sec-faq">
        <h2 id="sec-faq" class="section-heading">
          <span>Preguntas frecuentes y consejos prácticos</span>
        </h2>
        <div class="faq-list">
          ${faqsHtml}
        </div>
      </section>
    `;

    renderSchedulePanel(med);
    bindDetailInteractions(med);
  }

  /**
   * Renderiza el cronograma del turno activo (Mañana o Tarde) y la barra de progreso.
   */
  function renderSchedulePanel(med) {
    const panel = document.getElementById('panel-esquema');
    const printBadge = document.getElementById('print-shift-indicator');
    if (!panel) return;

    const shiftData = med.shifts[state.activeShift] || med.shifts.manana;
    panel.setAttribute('aria-labelledby', `tab-${state.activeShift}`);

    if (printBadge) {
      printBadge.textContent = `Esquema seleccionado: ${shiftData.label} (${shiftData.description})`;
    }

    const allSteps = shiftData.days.flatMap((d) => d.steps);
    const completedCount = allSteps.filter((s) => Boolean(state.completedSteps[s.id])).length;
    const totalCount = allSteps.length;
    const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    const daysHtml = shiftData.days
      .map((day) => {
        const stepsHtml = day.steps
          .map((step) => {
            const isDone = Boolean(state.completedSteps[step.id]);
            const itemClasses = [
              'timeline-item',
              step.critical ? 'is-critical' : '',
              step.fasting ? 'is-fasting' : '',
              isDone ? 'is-done' : ''
            ]
              .filter(Boolean)
              .join(' ');

            const hydrationHtml = step.hydration
              ? `<p class="timeline-hydration">${escapeHtml(step.hydration)}</p>`
              : '';

            return `
              <li class="${itemClasses}" data-step-item="${step.id}">
                <div class="timeline-time">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/>
                    <path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                  <span>${escapeHtml(step.time)}</span>
                </div>

                <div class="timeline-content">
                  <h4 class="timeline-step-title">${escapeHtml(step.title)}</h4>
                  <p class="timeline-step-desc">${escapeHtml(step.desc)}</p>
                  ${hydrationHtml}
                </div>

                <label class="step-check-label">
                  <input
                    type="checkbox"
                    class="step-checkbox"
                    data-step-check="${step.id}"
                    ${isDone ? 'checked' : ''}
                    aria-label="Marcar como completado: ${escapeHtml(step.title)}"
                  >
                  <span>Listo</span>
                </label>
              </li>
            `;
          })
          .join('');

        return `
          <div class="schedule-day">
            <h3 class="schedule-day-title">${escapeHtml(day.dayTitle)}</h3>
            <ol class="timeline-list">
              ${stepsHtml}
            </ol>
          </div>
        `;
      })
      .join('');

    panel.innerHTML = `
      <div class="progress-bar-wrap">
        <div class="progress-header">
          <span>Progreso en ${escapeHtml(shiftData.label)}</span>
          <span id="progress-counter">${completedCount} de ${totalCount} pasos completados</span>
        </div>
        <div
          class="progress-track"
          role="progressbar"
          aria-label="Progreso de pasos de preparación completados"
          aria-valuemin="0"
          aria-valuemax="${totalCount}"
          aria-valuenow="${completedCount}"
        >
          <div class="progress-fill" style="width: ${pct}%;"></div>
        </div>
      </div>
      ${daysHtml}
    `;
  }

  /**
   * Vincula los eventos accesibles dentro de la vista de detalle:
   * - Pestañas de turno (clic y flechas Izquierda/Derecha/Home/End según WAI-ARIA)
   * - Casillas de seguimiento de pasos
   * - Acordeón de preguntas frecuentes (aria-expanded)
   */
  function bindDetailInteractions(med) {
    const tablist = els.detailContent.querySelector('.shift-tablist');
    const tabs = Array.from(els.detailContent.querySelectorAll('[role="tab"]'));

    function activateShift(shiftKey, moveFocus = false) {
      if (!med.shifts[shiftKey] || state.activeShift === shiftKey) return;
      state.activeShift = shiftKey;

      tabs.forEach((tab) => {
        const selected = tab.dataset.shift === shiftKey;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        if (selected && moveFocus) {
          tab.focus();
        }
      });

      renderSchedulePanel(med);
      announce(`Esquema actualizado a ${med.shifts[shiftKey].label} para ${med.name}.`);
    }

    if (tablist) {
      tablist.addEventListener('click', (event) => {
        const tab = event.target.closest('[role="tab"]');
        if (!tab) return;
        activateShift(tab.dataset.shift, false);
      });

      tablist.addEventListener('keydown', (event) => {
        const currentIndex = tabs.indexOf(document.activeElement);
        if (currentIndex === -1) return;

        let nextIndex = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextIndex = (currentIndex + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          activateShift(tabs[nextIndex].dataset.shift, true);
        }
      });
    }

    // Delegación de casillas de progreso en el panel del esquema
    const schedulePanel = document.getElementById('panel-esquema');
    if (schedulePanel) {
      schedulePanel.addEventListener('change', (event) => {
        const checkbox = event.target.closest('[data-step-check]');
        if (!checkbox) return;

        const stepId = checkbox.getAttribute('data-step-check');
        state.completedSteps[stepId] = checkbox.checked;
        saveCompletedSteps();

        const li = checkbox.closest('[data-step-item]');
        if (li) {
          li.classList.toggle('is-done', checkbox.checked);
        }

        updateProgressBar(med);
        announce(
          checkbox.checked
            ? 'Paso marcado como completado.'
            : 'Paso desmarcado.'
        );
      });
    }

    // Acordeón FAQ con aria-expanded
    const faqTriggers = els.detailContent.querySelectorAll('.faq-trigger');
    faqTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const panelId = btn.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        if (!panel) return;

        btn.setAttribute('aria-expanded', String(!expanded));
        panel.hidden = expanded;
      });
    });
  }

  function updateProgressBar(med) {
    const shiftData = med.shifts[state.activeShift] || med.shifts.manana;
    const allSteps = shiftData.days.flatMap((d) => d.steps);
    const completedCount = allSteps.filter((s) => Boolean(state.completedSteps[s.id])).length;
    const totalCount = allSteps.length;
    const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    const counter = document.getElementById('progress-counter');
    const track = els.detailContent.querySelector('.progress-track');
    const fill = els.detailContent.querySelector('.progress-fill');

    if (counter) {
      counter.textContent = `${completedCount} de ${totalCount} pasos completados`;
    }
    if (track) {
      track.setAttribute('aria-valuenow', String(completedCount));
      track.setAttribute('aria-valuemax', String(totalCount));
    }
    if (fill) {
      fill.style.width = `${pct}%`;
    }
  }

  /* ========================================================================
     Navegación SPA con historial navegable y gestión del foco
     ======================================================================== */
  function openMedication(medId, { pushHistory = true, silent = false } = {}) {
    const med = medications.find((item) => item.id === medId);
    if (!med) {
      showSelector({ pushHistory: false, silent: true });
      return;
    }

    state.activeMedId = med.id;
    state.activeView = 'detail';
    state.lastTriggerMedId = med.id;
    state.activeShift = 'manana';

    renderDetailView(med);

    els.selectorView.hidden = true;
    if (els.qrView) els.qrView.hidden = true;
    els.detailView.hidden = false;
    if (els.btnOpenQr) els.btnOpenQr.removeAttribute('aria-current');

    document.title = `Preparación con ${med.name} — Colonoscopía`;

    if (pushHistory) {
      const targetHash = `#medicamento/${med.id}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState({ view: 'detail', medId: med.id }, '', targetHash);
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });

    const detailHeading = document.getElementById('titulo-detalle');
    if (detailHeading) {
      detailHeading.focus({ preventScroll: true });
    }

    if (!silent) {
      announce(`Mostrando guía de preparación para ${med.name}. Turno Mañana seleccionado.`);
    }
  }

  function openQrView({ pushHistory = true, silent = false, presetMedId = null } = {}) {
    if (!els.qrView) return;

    const targetPreset = presetMedId !== null ? presetMedId : (state.activeView === 'detail' ? state.activeMedId : '');
    state.activeView = 'qr';
    state.lastQrReturnTarget = 'qr-btn';

    els.selectorView.hidden = true;
    els.detailView.hidden = true;
    els.qrView.hidden = false;
    if (els.btnOpenQr) els.btnOpenQr.setAttribute('aria-current', 'page');

    if (typeof state.setQrTarget === 'function' && targetPreset !== null) {
      state.setQrTarget(targetPreset);
    }

    document.title = 'Generador de código QR — Preparación para Colonoscopía';

    if (pushHistory) {
      if (window.location.hash !== '#qr') {
        window.history.pushState({ view: 'qr' }, '', '#qr');
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });

    if (els.qrTitle) {
      els.qrTitle.focus({ preventScroll: true });
    }

    if (!silent) {
      announce('Mostrando generador de código QR para consultorio.');
    }
  }

  function showSelector({ pushHistory = true, silent = false, restoreFocus = true } = {}) {
    const cameFromQr = state.activeView === 'qr';
    const previousMedId = state.lastTriggerMedId;
    state.activeMedId = null;
    state.activeView = 'selector';

    els.detailView.hidden = true;
    if (els.qrView) els.qrView.hidden = true;
    els.selectorView.hidden = false;
    if (els.btnOpenQr) els.btnOpenQr.removeAttribute('aria-current');

    document.title = 'Preparación para Colonoscopía — Guía para Pacientes';

    if (pushHistory && window.location.hash) {
      window.history.pushState({ view: 'selector', medId: null }, '', window.location.pathname + window.location.search);
    }

    if (restoreFocus) {
      if (cameFromQr && els.btnOpenQr) {
        els.btnOpenQr.focus();
      } else {
        const triggerBtn = previousMedId
          ? els.medGrid.querySelector(`[data-select-med="${previousMedId}"]`)
          : null;

        if (triggerBtn) {
          triggerBtn.focus();
        } else if (els.selectorTitle) {
          els.selectorTitle.focus();
        }
      }
    }

    if (!silent) {
      announce('Volviste al listado de medicamentos para preparación de colonoscopía.');
    }
  }

  function syncRouteFromUrl({ silent = false } = {}) {
    if (window.location.hash.toLowerCase() === '#qr') {
      openQrView({ pushHistory: false, silent, presetMedId: '' });
      return;
    }
    const match = window.location.hash.match(/^#medicamento\/([a-z0-9-]+)$/i);
    if (match) {
      const medId = match[1].toLowerCase();
      if (medications.some((m) => m.id === medId)) {
        openMedication(medId, { pushHistory: false, silent });
        return;
      }
    }
    showSelector({ pushHistory: false, silent, restoreFocus: !silent });
  }

  /* ========================================================================
     Generador de código QR para consultorio (sin dependencias externas)
     ======================================================================== */
  function initQrGenerator() {
    if (!window.ColonPrepQR) return;

    const selectTarget = document.getElementById('qr-destino');
    const urlInput = document.getElementById('qr-url-input');
    const errorEl = document.getElementById('qr-error');
    const previewEl = document.getElementById('qr-preview');
    const subtitleEl = document.getElementById('qr-poster-subtitle');
    const posterUrlEl = document.getElementById('qr-poster-url');
    const btnPrintQr = document.getElementById('btn-qr-print');
    const btnPng = document.getElementById('btn-qr-png');
    const btnSvg = document.getElementById('btn-qr-svg');
    const btnCopy = document.getElementById('btn-qr-copy');

    if (!selectTarget || !urlInput || !previewEl) return;

    // Poblar selector con el orden actualizado de los medicamentos
    medications.forEach((med) => {
      const opt = document.createElement('option');
      opt.value = med.id;
      opt.textContent = `Directo a ${med.name} (${med.presentation.split('·')[0].trim()})`;
      selectTarget.appendChild(opt);
    });

    // Detectar URL base automáticamente cuando corre en http/https
    const isWebProtocol = window.location.protocol === 'http:' || window.location.protocol === 'https:';
    const defaultBaseUrl = isWebProtocol
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://preparacion.tudominio.com.ar/';

    urlInput.value = defaultBaseUrl;

    let currentFullUrl = defaultBaseUrl;
    let currentSvgMarkup = '';

    function getNormalizedBaseUrl() {
      const raw = urlInput.value.trim();
      if (!raw) return '';
      // Quitar hash previo si el usuario pegó una URL con #medicamento/...
      const withoutHash = raw.split('#')[0];
      if (!/^https?:\/\//i.test(withoutHash)) {
        return `https://${withoutHash}`;
      }
      return withoutHash;
    }

    function updateQr(shouldAnnounce = false) {
      const base = getNormalizedBaseUrl();
      const selectedMedId = selectTarget.value;
      const selectedMed = medications.find((m) => m.id === selectedMedId);

      if (!base) {
        errorEl.textContent = 'Ingresá una dirección web válida (por ejemplo: https://preparacion.tudominio.com.ar/).';
        errorEl.hidden = false;
        return;
      }

      const fullUrl = selectedMed ? `${base}#medicamento/${selectedMed.id}` : base;

      try {
        const labelDestino = selectedMed
          ? `Acceso directo a ${selectedMed.name}`
          : 'Listado completo de medicamentos';

        const svg = window.ColonPrepQR.generateSvg(fullUrl, {
          quietZone: 4,
          darkColor: '#0A2540',
          lightColor: '#FFFFFF',
          title: `Código QR — Preparación para Colonoscopía (${labelDestino})`,
          ariaLabel: `Código QR escaneable para abrir ${labelDestino} en ${fullUrl}`
        });

        currentFullUrl = fullUrl;
        currentSvgMarkup = svg;
        errorEl.hidden = true;
        previewEl.innerHTML = svg;
        subtitleEl.textContent = labelDestino;
        posterUrlEl.textContent = fullUrl;

        if (shouldAnnounce) {
          announce(`Código QR actualizado para ${labelDestino}.`);
        }
      } catch (err) {
        errorEl.textContent = err.message || 'No se pudo generar el código QR con esa dirección.';
        errorEl.hidden = false;
      }
    }

    function getDownloadSlug() {
      return selectTarget.value
        ? `qr-colonoscopia-${selectTarget.value}`
        : 'qr-preparacion-colonoscopia';
    }

    function downloadSvg() {
      if (!currentSvgMarkup) return;
      const blob = new Blob([currentSvgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `${getDownloadSlug()}.svg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
      announce('Archivo SVG del código QR descargado.');
    }

    function downloadPng() {
      if (!currentSvgMarkup) return;
      const qr = window.ColonPrepQR.generateMatrix(currentFullUrl);
      const quietZone = 4;
      const totalModules = qr.size + quietZone * 2;
      const canvasSize = 1024;
      const scale = Math.floor(canvasSize / totalModules);
      const actualSize = scale * totalModules;

      const canvas = document.createElement('canvas');
      canvas.width = actualSize;
      canvas.height = actualSize;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, actualSize, actualSize);
      ctx.fillStyle = '#0A2540';

      for (let r = 0; r < qr.size; r++) {
        for (let c = 0; c < qr.size; c++) {
          if (qr.modules[r][c]) {
            ctx.fillRect((c + quietZone) * scale, (r + quietZone) * scale, scale, scale);
          }
        }
      }

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `${getDownloadSlug()}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      announce('Imagen PNG en alta resolución del código QR descargada.');
    }

    async function copyUrl() {
      if (!currentFullUrl) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(currentFullUrl);
        } else {
          const temp = document.createElement('textarea');
          temp.value = currentFullUrl;
          temp.setAttribute('readonly', '');
          temp.style.position = 'absolute';
          temp.style.left = '-9999px';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          temp.remove();
        }
        const labelSpan = btnCopy.querySelector('span');
        if (labelSpan) {
          const original = labelSpan.textContent;
          labelSpan.textContent = '¡Enlace copiado!';
          window.setTimeout(() => {
            labelSpan.textContent = original;
          }, 2200);
        }
        announce(`Enlace copiado al portapapeles: ${currentFullUrl}`);
      } catch {
        announce('No se pudo copiar automáticamente; podés copiar la dirección desde el campo de texto.');
      }
    }

    function printQrPoster() {
      const cleanup = () => {
        document.body.classList.remove('print-qr-only');
        window.removeEventListener('afterprint', cleanup);
      };
      document.body.classList.add('print-qr-only');
      window.addEventListener('afterprint', cleanup);
      window.print();
      window.setTimeout(cleanup, 1500);
    }

    selectTarget.addEventListener('change', () => updateQr(true));
    urlInput.addEventListener('input', () => updateQr(false));
    btnSvg.addEventListener('click', downloadSvg);
    btnPng.addEventListener('click', downloadPng);
    btnCopy.addEventListener('click', copyUrl);
    btnPrintQr.addEventListener('click', printQrPoster);

    state.setQrTarget = (medId) => {
      selectTarget.value = medId || '';
      updateQr(false);
    };

    updateQr(false);
  }

  /* ========================================================================
     Inicialización
     ======================================================================== */
  function init() {
    // Garantizar orden clínico: BAREX y FOSFO-DOM siempre al final del listado
    const DISPLAY_ORDER = ['barex-kit', 'barex-plus', 'novoprep', 'sulfodom', 'barex', 'fosfo-dom'];
    medications.sort((a, b) => {
      const ia = DISPLAY_ORDER.indexOf(a.id);
      const ib = DISPLAY_ORDER.indexOf(b.id);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });

    initFontControls();
    renderMedicationCards();
    initQrGenerator();

    els.btnBack.addEventListener('click', () => {
      showSelector({ pushHistory: true, silent: false, restoreFocus: true });
    });

    if (els.btnBackQr) {
      els.btnBackQr.addEventListener('click', () => {
        showSelector({ pushHistory: true, silent: false, restoreFocus: true });
      });
    }

    if (els.btnOpenQr) {
      els.btnOpenQr.addEventListener('click', () => {
        if (state.activeView === 'qr') {
          showSelector({ pushHistory: true, silent: false, restoreFocus: true });
        } else {
          openQrView({ pushHistory: true, silent: false });
        }
      });
    }

    els.btnPrint.addEventListener('click', () => {
      document.body.classList.remove('print-qr-only');
      window.print();
    });

    window.addEventListener('popstate', () => {
      syncRouteFromUrl({ silent: false });
    });

    window.addEventListener('hashchange', () => {
      syncRouteFromUrl({ silent: false });
    });

    // Sincronizar ruta inicial si el paciente abrió un enlace directo con hash
    syncRouteFromUrl({ silent: true });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
