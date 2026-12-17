// =========================================================
// DATARA — Controlador Principal de Interactividad (ES)
// =========================================================

import {
  HERO_SLIDES,
  CORPORATE_VALUES,
  SERVICE_PILLARS,
  TECH_PLATFORMS,
  TECH_PRINCIPLES,
  CASE_STUDIES,
  JOURNAL_ARTICLES
} from './data.js';
import { HeroCanvasEngine } from './canvas-hero.js';
import { CoreWireframeEngine, PipelineSimEngine } from './canvas-core.js';

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  // -------------------------------------------------------
  // 1. Preloader
  // -------------------------------------------------------
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('is-done');
    body.classList.remove('is-loading');
  }, 800);

  // -------------------------------------------------------
  // 2. Cursor Ring en escritorio
  // -------------------------------------------------------
  const cursorRing = document.getElementById('cursor-ring');
  const cursorLabel = cursorRing.querySelector('.cursor-label');
  window.addEventListener('pointermove', (e) => {
    cursorRing.style.left = `${e.clientX}px`;
    cursorRing.style.top = `${e.clientY}px`;
  });

  document.addEventListener('pointerover', (e) => {
    const interactive = e.target.closest('a, button, .work-card, .spec-frame');
    if (interactive) {
      cursorRing.classList.add('is-hovering');
      cursorLabel.textContent = interactive.classList.contains('work-card') ? 'VER' : '';
    } else {
      cursorRing.classList.remove('is-hovering');
      cursorLabel.textContent = '';
    }
  });

  // -------------------------------------------------------
  // 3. Header Progress & Mega Menú
  // -------------------------------------------------------
  const header = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  const menuToggle = document.getElementById('menu-toggle');
  const megaMenu = document.getElementById('mega-menu');

  function setMenuOpen(open) {
    megaMenu.classList.toggle('is-open', open);
    megaMenu.setAttribute('aria-hidden', String(!open));
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-menu-open', open);
  }

  menuToggle.addEventListener('click', () => {
    setMenuOpen(!megaMenu.classList.contains('is-open'));
  });

  megaMenu.querySelectorAll('[data-close-menu]').forEach((el) => {
    el.addEventListener('click', () => setMenuOpen(false));
  });

  // -------------------------------------------------------
  // 4. Hero Interactivo (4 Unidades DATARA)
  // -------------------------------------------------------
  const heroCanvas = document.getElementById('hero-canvas');
  const telemetryText = document.getElementById('telemetry-text');
  const heroTitle = document.getElementById('hero-title');
  const heroDiscipline = document.getElementById('hero-discipline');
  const heroDesc = document.getElementById('hero-desc');
  const slideTabs = document.querySelectorAll('.slide-tab');

  const heroEngine = new HeroCanvasEngine(heroCanvas, (msg) => {
    telemetryText.textContent = msg;
  });

  let activeSlide = 0;

  function renderSplitTitle(el, text) {
    el.innerHTML = '';
    let charIndex = 0;
    const words = text.split(' ');
    words.forEach((word, wIdx) => {
      const wordWrap = document.createElement('span');
      wordWrap.style.display = 'inline-block';
      wordWrap.style.whiteSpace = 'nowrap';
      [...word].forEach((ch) => {
        const span = document.createElement('span');
        span.className = 'split-char is-entering';
        span.textContent = ch;
        wordWrap.appendChild(span);
        const delay = charIndex * 14;
        charIndex++;
        requestAnimationFrame(() => {
          setTimeout(() => span.classList.remove('is-entering'), delay);
        });
      });
      el.appendChild(wordWrap);
      if (wIdx < words.length - 1) {
        el.appendChild(document.createTextNode(' '));
      }
    });
  }

  function goToSlide(index) {
    activeSlide = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    const slide = HERO_SLIDES[activeSlide];

    body.classList.remove(
      'hero-mode-engineering',
      'hero-mode-analytics',
      'hero-mode-intelligence',
      'hero-mode-cloud'
    );
    body.classList.add(slide.themeClass);

    heroDiscipline.textContent = slide.discipline;
    heroDesc.textContent = slide.description;
    telemetryText.textContent = slide.telemetry;
    renderSplitTitle(heroTitle, slide.title);

    slideTabs.forEach((tab, idx) => tab.classList.toggle('is-active', idx === activeSlide));
    heroEngine.setMode(slide.mode, slide.themeClass);
  }

  slideTabs.forEach((tab) => {
    tab.addEventListener('click', () => goToSlide(Number(tab.dataset.slide)));
  });
  document.getElementById('hero-prev').addEventListener('click', () => goToSlide(activeSlide - 1));
  document.getElementById('hero-next').addEventListener('click', () => goToSlide(activeSlide + 1));
  document.getElementById('hero-case-btn').addEventListener('click', () => {
    openCaseModal(HERO_SLIDES[activeSlide].caseId);
  });

  goToSlide(0);

  // -------------------------------------------------------
  // 5. Valores Corporativos (#nosotros)
  // -------------------------------------------------------
  const valuesGrid = document.getElementById('values-grid');
  CORPORATE_VALUES.forEach((val) => {
    const card = document.createElement('div');
    card.className = 'value-item';
    card.innerHTML = `
      <h4>${val.title}</h4>
      <p>${val.desc}</p>
    `;
    valuesGrid.appendChild(card);
  });

  // -------------------------------------------------------
  // 6. Arquitectura de 4 Servicios (#servicios)
  // -------------------------------------------------------
  const servicesContainer = document.getElementById('services-pillars');
  SERVICE_PILLARS.forEach((p) => {
    const row = document.createElement('article');
    row.className = 'service-pillar';

    const nodesHtml = p.specNodes
      .map(
        (n, idx) => `
        <div class="spec-node">
          <span style="width:7px;height:7px;border-radius:50%;background:${idx % 2 === 0 ? '#20B9DC' : '#7559E8'};"></span>
          <span>${n}</span>
        </div>`
      )
      .join('');

    row.innerHTML = `
      <div>
        <span class="pillar-num">${p.number} / UNIDAD ESPECIALIZADA</span>
        <h3 class="pillar-title">${p.unit}</h3>
        <p class="pillar-sub">${p.subtitle}</p>
        <p class="pillar-desc">${p.description}</p>
        <ul class="pillar-list">
          ${p.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
        <button type="button" class="button-secondary-light open-brief-trigger">
          Solicitar arquitectura &rarr;
        </button>
      </div>
      <div class="spec-frame">
        <div class="spec-header">
          <span class="mono-xs text-cyan">${p.specTitle}</span>
          <span class="mono-xs text-muted-dark">ESPECIFICACIÓN</span>
        </div>
        <svg viewBox="0 0 360 54" style="width:100%;height:52px;margin:4px 0 14px;" fill="none" aria-hidden="true">
          <line x1="20" y1="27" x2="340" y2="27" stroke="#263B56" stroke-width="1.5" stroke-dasharray="4 4" />
          <circle cx="36" cy="27" r="8" fill="#20B9DC" />
          <rect x="112" y="15" width="44" height="24" rx="5" fill="#162A45" stroke="#20B9DC" stroke-width="1.3" />
          <rect x="202" y="15" width="44" height="24" rx="5" fill="#162A45" stroke="#7559E8" stroke-width="1.3" />
          <polygon points="318,13 334,27 318,41 302,27" fill="#162A45" stroke="#20B9DC" stroke-width="1.4" />
        </svg>
        <div class="spec-nodes">${nodesHtml}</div>
        <div class="spec-caption">
          <span>UNIDAD ${p.number}</span>
          <span>${p.specMetric}</span>
        </div>
      </div>
    `;
    servicesContainer.appendChild(row);
  });

  // -------------------------------------------------------
  // 7. Simulador de Soluciones (#soluciones)
  // -------------------------------------------------------
  const simCanvas = document.getElementById('sim-canvas');
  const simPoster = document.getElementById('sim-poster');
  const simHud = document.getElementById('sim-hud');
  const simThroughput = document.getElementById('sim-throughput');
  const simLatency = document.getElementById('sim-latency');
  const simQuality = document.getElementById('sim-quality');
  const simStatus = document.getElementById('sim-status');

  const simEngine = new PipelineSimEngine(simCanvas, (metrics) => {
    simThroughput.textContent = metrics.throughput;
    simLatency.textContent = metrics.latency;
    simQuality.textContent = metrics.quality;
    simStatus.textContent = metrics.status;
  });

  document.getElementById('sim-launch-btn').addEventListener('click', () => {
    simPoster.classList.add('is-hidden');
    simHud.removeAttribute('hidden');
    simEngine.start();
  });

  document.getElementById('sim-close-btn').addEventListener('click', () => {
    simEngine.stop();
    simHud.setAttribute('hidden', '');
    simPoster.classList.remove('is-hidden');
  });

  document.getElementById('sim-spike-btn').addEventListener('click', () => {
    simEngine.injectSpike();
  });

  document.querySelectorAll('.sim-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sim-mode-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      simEngine.setMode(btn.dataset.simMode);
    });
  });

  // -------------------------------------------------------
  // 8. Tipografía Cinética con Scroll (#nosotros)
  // -------------------------------------------------------
  const aboutSection = document.getElementById('nosotros');
  const kineticWords = document.querySelectorAll('.k-word');

  function handleScroll() {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
    scrollProgress.style.width = `${pct}%`;

    if (scrollY > 520) backToTop.removeAttribute('hidden');
    else backToTop.setAttribute('hidden', '');

    const rect = aboutSection.getBoundingClientRect();
    const vh = window.innerHeight;
    const norm = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
    const distFromCenter = Math.max(0, Math.abs(norm - 0.36) - 0.08) * 2.1;
    const factor = Math.min(1, distFromCenter);

    kineticWords.forEach((word) => {
      const [sx, sy, srot] = word.dataset.scatter.split(',').map(Number);
      const tx = sx * factor * 1.25;
      const ty = sy * factor * 1.25;
      const rot = srot * factor;
      word.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
      word.style.opacity = String(1 - factor * 0.4);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // -------------------------------------------------------
  // 9. Ecosistema Tecnológico & Núcleo 3D (#ecosistema)
  // -------------------------------------------------------
  const platformsGrid = document.getElementById('platforms-grid');
  TECH_PLATFORMS.forEach((plat) => {
    const card = document.createElement('article');
    card.className = 'platform-card';
    card.innerHTML = `
      <span class="mono-xs text-cyan">${plat.tag}</span>
      <h3>${plat.name}</h3>
      <p>${plat.desc}</p>
    `;
    platformsGrid.appendChild(card);
  });

  const principlesList = document.getElementById('principles-list');
  TECH_PRINCIPLES.forEach((pr) => {
    const pill = document.createElement('span');
    pill.className = 'principle-pill';
    pill.textContent = pr;
    principlesList.appendChild(pill);
  });

  const coreCanvas = document.getElementById('core-canvas');
  const coreEngine = new CoreWireframeEngine(coreCanvas);

  const customizeBtn = document.getElementById('customize-core-btn');
  const coreCustomizer = document.getElementById('core-customizer');

  customizeBtn.addEventListener('click', () => {
    const isHidden = coreCustomizer.hasAttribute('hidden');
    if (isHidden) coreCustomizer.removeAttribute('hidden');
    else coreCustomizer.setAttribute('hidden', '');
    customizeBtn.setAttribute('aria-expanded', String(isHidden));
  });

  coreCustomizer.querySelectorAll('[data-topology]').forEach((btn) => {
    btn.addEventListener('click', () => {
      coreCustomizer.querySelectorAll('[data-topology]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      coreEngine.updateConfig({ topology: btn.dataset.topology });
    });
  });

  const densitySlider = document.getElementById('core-density');
  const densityVal = document.getElementById('density-val');
  densitySlider.addEventListener('input', () => {
    densityVal.textContent = densitySlider.value;
    coreEngine.updateConfig({ density: Number(densitySlider.value) });
  });

  const speedSlider = document.getElementById('core-speed');
  const speedVal = document.getElementById('speed-val');
  speedSlider.addEventListener('input', () => {
    speedVal.textContent = `${Number(speedSlider.value).toFixed(1)}x`;
    coreEngine.updateConfig({ speed: Number(speedSlider.value) });
  });

  coreCustomizer.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      coreCustomizer.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      coreEngine.updateConfig({ color: btn.dataset.color });
    });
  });

  // -------------------------------------------------------
  // 10. Casos de Éxito & Publicaciones (#casos)
  // -------------------------------------------------------
  const workFilters = document.getElementById('work-filters');
  const workGrid = document.getElementById('work-grid');
  const categories = ['Todos', 'DATARA Engineering', 'DATARA Analytics', 'DATARA Intelligence', 'DATARA Cloud'];
  let activeCategory = 'Todos';

  function renderFilters() {
    workFilters.innerHTML = '';
    categories.forEach((cat) => {
      const count = cat === 'Todos'
        ? CASE_STUDIES.length
        : CASE_STUDIES.filter((c) => c.category === cat).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-tab ${cat === activeCategory ? 'is-active' : ''}`;
      btn.innerHTML = `${cat}<sup>${count}</sup>`;
      btn.addEventListener('click', () => {
        activeCategory = cat;
        renderFilters();
        renderWorkGrid();
      });
      workFilters.appendChild(btn);
    });
  }

  function renderWorkGrid() {
    workGrid.innerHTML = '';
    const items = activeCategory === 'Todos'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === activeCategory);

    items.forEach((item) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'work-card';
      card.style.background = item.color;
      card.style.color = item.textColor;

      card.innerHTML = `
        <div class="work-card-top">
          <span class="work-card-badge" style="color:#20B9DC;border-color:rgba(32,185,220,0.5);">${item.category}</span>
          <span class="mono-xs">${item.year}</span>
        </div>
        <svg class="work-card-svg" viewBox="0 0 200 200" fill="none" stroke="#20B9DC" stroke-width="1.4">
          <path d="M45 30 L110 30 C150 30 175 60 175 100 C175 140 150 170 110 170 L45 170 Z" />
          <polygon points="65,60 135,100 65,140" />
        </svg>
        <div class="work-card-bottom">
          <h3 class="work-card-title">${item.title}</h3>
          <span class="work-card-metric">${item.client} · ${item.metricBadge}</span>
        </div>
      `;
      card.addEventListener('click', () => openCaseModal(item.id));
      workGrid.appendChild(card);
    });
  }

  renderFilters();
  renderWorkGrid();

  const journalList = document.getElementById('journal-list');
  JOURNAL_ARTICLES.forEach((art) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'journal-row';
    btn.innerHTML = `
      <span class="journal-date">${art.date}</span>
      <span class="journal-title">${art.title}</span>
      <span class="journal-tag">${art.tag}</span>
    `;
    btn.addEventListener('click', () => openArticleModal(art));
    journalList.appendChild(btn);
  });

  // -------------------------------------------------------
  // 11. Modal Caso de Éxito (Odómetros)
  // -------------------------------------------------------
  const caseModal = document.getElementById('case-modal');
  const caseModalBody = document.getElementById('case-modal-body');

  function openCaseModal(caseId) {
    const c = CASE_STUDIES.find((item) => item.id === caseId) || CASE_STUDIES[0];
    caseModalBody.innerHTML = `
      <span class="eyebrow-text text-cyan">${c.category} · CASO DE ÉXITO</span>
      <h2 id="case-modal-title" class="section-title-lg" style="margin-top:8px;">${c.title}</h2>
      <div class="case-meta-bar">
        <div><span>AÑO</span><strong>${c.year}</strong></div>
        <div><span>INDUSTRIA</span><strong>${c.client}</strong></div>
        <div><span>UNIDAD</span><strong>${c.category}</strong></div>
        <div><span>ARQUITECTURA</span><strong>${c.architecture}</strong></div>
      </div>
      <div class="case-narrative">
        <div>
          <span class="eyebrow-text text-cyan" style="margin-bottom:8px;">EL RETO</span>
          <p>${c.challenge}</p>
        </div>
        <div>
          <span class="eyebrow-text text-cyan" style="margin-bottom:8px;">SOLUCIÓN DATARA</span>
          <p>${c.solution}</p>
        </div>
      </div>
      <div class="case-kpis">
        ${c.kpis
          .map(
            (k, idx) => `
          <div>
            <strong class="odometer-val" data-target="${k.value}" data-suffix="${k.suffix}" id="odo-${idx}">0${k.suffix}</strong>
            <span style="font-size:13px;color:#A9B8CC;">${k.label}</span>
          </div>`
          )
          .join('')}
      </div>
    `;
    caseModal.removeAttribute('hidden');
    animateOdometers();
  }

  function animateOdometers() {
    caseModalBody.querySelectorAll('.odometer-val').forEach((el) => {
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const duration = 680;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  document.getElementById('case-modal-close').addEventListener('click', () => {
    caseModal.setAttribute('hidden', '');
  });

  // -------------------------------------------------------
  // 12. Modal Contacto & Diagnóstico DATARA
  // -------------------------------------------------------
  const briefModal = document.getElementById('brief-modal');
  const briefForm = document.getElementById('brief-form');
  const briefResult = document.getElementById('brief-result');

  function openBriefModal() {
    setMenuOpen(false);
    briefResult.setAttribute('hidden', '');
    briefModal.removeAttribute('hidden');
  }

  document.getElementById('header-contact-btn').addEventListener('click', openBriefModal);
  document.getElementById('open-brief-from-menu').addEventListener('click', openBriefModal);
  document.getElementById('open-brief-pill').addEventListener('click', openBriefModal);
  document.getElementById('footer-brief-btn').addEventListener('click', openBriefModal);
  document.addEventListener('click', (e) => {
    if (e.target.closest('.open-brief-trigger')) openBriefModal();
  });

  document.getElementById('brief-modal-close').addEventListener('click', () => {
    briefModal.setAttribute('hidden', '');
  });

  document.querySelectorAll('#brief-disciplines .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => btn.classList.toggle('is-active'));
  });

  document.querySelectorAll('#brief-platform .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#brief-platform .chip-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  briefForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const units = [...document.querySelectorAll('#brief-disciplines .chip-btn.is-active')].map((b) => b.dataset.val);
    const platform = document.querySelector('#brief-platform .chip-btn.is-active')?.dataset.val || 'Microsoft Fabric';
    const name = document.getElementById('brief-name').value;
    const weeks = Math.max(4, (units.length || 1) * 3 + 2);

    briefResult.innerHTML = `
      <span class="eyebrow-text text-violet-accent">PROPUESTA PRELIMINAR PARA ${name.toUpperCase()}</span>
      <h3 class="section-title-sm" style="margin:8px 0 10px;color:#101D32;">Ruta estimada: ${weeks} semanas sobre ${platform}</h3>
      <p style="font-size:14px;line-height:1.6;color:#475569;margin:0 0 10px;">
        <strong>Unidades seleccionadas:</strong> ${(units.length ? units : ['DATARA Engineering']).join(' · ')}<br/>
        <strong>Fase 1:</strong> Descubrimiento de fuentes, gobierno y diseño de arquitectura desacoplada.<br/>
        <strong>Fase 2:</strong> Implementación iterativa, pruebas de calidad e integración hacia negocio e IA.
      </p>
      <p class="mono-xs text-cyan-dark" style="margin:0;">Solicitud registrada localmente. El equipo de arquitectura DATARA está listo para acompañarte.</p>
    `;
    briefResult.removeAttribute('hidden');
    briefResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // -------------------------------------------------------
  // 13. Modal Utilidades (Publicaciones, Radar, Test y Calidad)
  // -------------------------------------------------------
  const utilityModal = document.getElementById('utility-modal');
  const utilityBody = document.getElementById('utility-modal-body');

  function openUtility(html) {
    utilityBody.innerHTML = html;
    utilityModal.removeAttribute('hidden');
  }

  document.getElementById('utility-modal-close').addEventListener('click', () => {
    utilityModal.setAttribute('hidden', '');
  });

  function openArticleModal(art) {
    openUtility(`
      <span class="eyebrow-text text-cyan">${art.tag} · ${art.date} · ${art.readTime}</span>
      <h2 class="section-title-md" style="margin:12px 0 14px;">${art.title}</h2>
      <p style="color:#20B9DC;line-height:1.6;">${art.summary}</p>
      ${art.sections.map((s) => `<p style="line-height:1.7;color:#A9B8CC;">${s}</p>`).join('')}
      <pre style="background:#0B1627;border:1px solid #263B56;padding:16px;border-radius:10px;overflow-x:auto;font-family:var(--font-mono);font-size:12px;color:#20B9DC;"><code>${art.codeSnippet}</code></pre>
    `);
  }

  document.getElementById('newsletter-trigger').addEventListener('click', () => {
    setMenuOpen(false);
    openUtility(`
      <span class="eyebrow-text text-cyan">RADAR TECNOLÓGICO DATARA</span>
      <h2 class="section-title-md" style="margin:10px 0 12px;">Recibe guías de arquitectura</h2>
      <p style="color:#A9B8CC;line-height:1.6;">Casos prácticos sobre Lakehouse, Microsoft Fabric, Databricks, AWS e Inteligencia Artificial aplicada.</p>
      <form id="nl-form" style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap;">
        <input type="email" required placeholder="nombre@empresa.com" style="flex:1;min-width:220px;padding:12px 14px;border-radius:8px;border:1px solid #263B56;background:#0B1627;color:#F1F4F8;" />
        <button type="submit" class="button-primary">Suscribirme</button>
      </form>
      <p id="nl-msg" class="mono-xs text-cyan" style="margin-top:12px;"></p>
    `);
    document.getElementById('nl-form').addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('nl-msg').textContent = 'Suscripción confirmada al Radar Tecnológico de DATARA.';
    });
  });

  document.querySelectorAll('[data-egg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.egg;
      if (type === 'quiz') {
        openUtility(`
          <span class="eyebrow-text text-cyan">DIAGNÓSTICO RÁPIDO DATARA</span>
          <h2 class="section-title-md" style="margin:10px 0 16px;">Evalúa la madurez de tu ecosistema de datos</h2>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <label class="mono-xs">1. ¿Cómo integras actualmente tus fuentes de negocio?</label>
            <select id="q1" style="padding:10px;background:#0B1627;color:#F1F4F8;border:1px solid #263B56;border-radius:8px;">
              <option value="1">Reportes manuales y hojas aisladas</option>
              <option value="2">Base de datos central con procesos ETL básicos</option>
              <option value="3">Arquitectura Lakehouse gobernada en la nube</option>
            </select>
            <label class="mono-xs">2. ¿Cuál es el nivel de adopción en Analítica e IA?</label>
            <select id="q2" style="padding:10px;background:#0B1627;color:#F1F4F8;border:1px solid #263B56;border-radius:8px;">
              <option value="1">Reportes descriptivos históricos</option>
              <option value="2">Tableros BI con primeros modelos predictivos</option>
              <option value="3">Forecasting, ML y Agentes RAG en producción</option>
            </select>
            <button id="calc-quiz" type="button" class="button-primary" style="align-self:flex-start;">Ver recomendación</button>
            <div id="quiz-out" class="mono-sm text-cyan"></div>
          </div>
        `);
        document.getElementById('calc-quiz').addEventListener('click', () => {
          const score = Number(document.getElementById('q1').value) + Number(document.getElementById('q2').value);
          const msg = score <= 2
            ? 'Etapa Inicial: Recomendamos iniciar con DATARA Engineering + DATARA Cloud para unificar fuentes y gobierno.'
            : score <= 4
              ? 'Etapa de Crecimiento: Listos para DATARA Analytics con modelos predictivos y Decision Intelligence.'
              : 'Etapa Avanzada: Preparados para DATARA Intelligence con RAG, LLMs y automatización autónoma.';
          document.getElementById('quiz-out').textContent = msg;
        });
      } else if (type === 'anomaly') {
        let hits = 0;
        openUtility(`
          <span class="eyebrow-text text-cyan">SIMULADOR DE DATA QUALITY</span>
          <h2 class="section-title-md" style="margin:10px 0 8px;">Depura registros con anomalías</h2>
          <p style="font-size:13.5px;color:#A9B8CC;">Haz clic en los paquetes marcados como <code style="color:#FCA5A5;">ERR: NULL</code> para validar la calidad del flujo.</p>
          <div class="anomaly-grid" id="anomaly-grid"></div>
          <div class="mono-sm text-cyan" id="anomaly-score">Registros depurados: 0 / 5</div>
        `);
        const grid = document.getElementById('anomaly-grid');
        const scoreEl = document.getElementById('anomaly-score');
        for (let i = 0; i < 12; i++) {
          const isBad = i % 3 === 1 || i === 10;
          const cell = document.createElement('button');
          cell.type = 'button';
          cell.className = `stream-node ${isBad ? 'is-anomaly' : ''}`;
          cell.textContent = isBad ? 'ERR: NULL' : `OK #${200 + i}`;
          cell.addEventListener('click', () => {
            if (cell.classList.contains('is-anomaly')) {
              cell.classList.remove('is-anomaly');
              cell.textContent = 'VALIDADO';
              cell.style.borderColor = '#10B981';
              cell.style.color = '#10B981';
              hits++;
              scoreEl.textContent = `Registros depurados: ${hits} / 5`;
            }
          });
          grid.appendChild(cell);
        }
      }
    });
  });

  document.getElementById('legal-privacy').addEventListener('click', (e) => {
    e.preventDefault();
    openUtility(`
      <span class="eyebrow-text text-cyan">GOBIERNO Y SEGURIDAD DEL DATO</span>
      <h2 class="section-title-md" style="margin:10px 0 14px;">Seguridad y Gobierno desde el diseño</h2>
      <p style="line-height:1.7;color:#A9B8CC;">En DATARA aplicamos gobierno de datos, control de accesos por rol, trazabilidad de linaje y cumplimiento normativo en cada arquitectura cloud o de inteligencia artificial.</p>
    `);
  });

  document.getElementById('legal-ai').addEventListener('click', (e) => {
    e.preventDefault();
    openUtility(`
      <span class="eyebrow-text text-cyan">PRINCIPIOS DE IA RESPONSABLE</span>
      <h2 class="section-title-md" style="margin:10px 0 14px;">Inteligencia transparente y auditada</h2>
      <p style="line-height:1.7;color:#A9B8CC;">Nuestras soluciones con LLMs, RAG y Machine Learning incorporan trazabilidad de fuentes, evaluación continua de precisión y supervisión humana en decisiones críticas.</p>
    `);
  });

  [caseModal, briefModal, utilityModal].forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) m.setAttribute('hidden', '');
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMenuOpen(false);
      caseModal.setAttribute('hidden', '');
      briefModal.setAttribute('hidden', '');
      utilityModal.setAttribute('hidden', '');
    } else if (e.key === 'ArrowRight') {
      goToSlide(activeSlide + 1);
    } else if (e.key === 'ArrowLeft') {
      goToSlide(activeSlide - 1);
    }
  });
});
