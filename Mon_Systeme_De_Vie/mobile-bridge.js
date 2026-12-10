// ==========================================================================
// MY REALITY · PONT MOBILE PAYSAGE (ARCHITECTURE HORIZONTALE PC ORIGINALE)
// - S'exécute directement dans le logiciel PC réel (00_TABLEAU_DE_BORD.html)
// - Sur PC (> 960px sans ?mobile=1) : 100 % INACTIF, zéro modification
// - En mode mobile (?mobile=1 ou smartphone) :
//     * Conserve 100 % de la disposition horizontale PC (sidebar gauche +
//       barre corporate + panneaux/tableaux/colonnes côte à côte)
//     * Injecte des contrôles compacts (← HOME · ☰) directement dans la barre
//       corporate PC (zéro perte de hauteur verticale)
//     * Relie le lanceur OLED Home aux vraies fonctions PC (switchTab,
//       openCalendarGeneralTodo, openAiServicesPage, openCrmPage, etc.)
// ==========================================================================
(function (global) {
  'use strict';

  const params = new URLSearchParams(global.location ? global.location.search : '');
  const forceMobile = params.get('mobile') === '1';
  const isEmbedded = params.get('embed') === '1' || (global.parent && global.parent !== global);
  const initialTab = params.get('tab') || '';

  let inlineControlsEl = null;
  let sbToggleBtnEl = null;

  function syncViewportHeight() {
    const vv = global.visualViewport;
    const vh = Math.round((vv && vv.height) || global.innerHeight || 390);
    document.documentElement.style.setProperty('--mr-mob-vh', `${vh}px`);
  }

  function isMobileActive() {
    const w = global.innerWidth || 1280;
    const h = global.innerHeight || 800;
    return forceMobile || w <= 960 || h <= 520;
  }

  function syncMobileModeClass() {
    const active = isMobileActive();
    document.documentElement.classList.toggle('mr-mobile-mode', active);
    document.documentElement.classList.toggle('mr-mobile-embedded', active && isEmbedded);
    if (active) syncViewportHeight();
  }

  function setSidebarCollapsed(collapsed) {
    document.documentElement.classList.toggle('mr-mob-sb-collapsed', !!collapsed);
    if (sbToggleBtnEl) {
      sbToggleBtnEl.classList.toggle('is-collapsed', !!collapsed);
      sbToggleBtnEl.setAttribute('aria-pressed', collapsed ? 'true' : 'false');
    }
  }

  function toggleSidebarCollapse() {
    const next = !document.documentElement.classList.contains('mr-mob-sb-collapsed');
    setSidebarCollapsed(next);
  }

  function readRealStats() {
    try {
      const raw = global.localStorage && global.localStorage.getItem('LifeOS_Chiron_Database');
      if (!raw) return null;
      const d = JSON.parse(raw);
      const todos = Array.isArray(d.generalTodos)
        ? d.generalTodos.filter(t => !t.trashed && !t.done && t.status !== 'done').length
        : 0;
      const vics = Array.isArray(d.ruleOfThree)
        ? d.ruleOfThree.filter(v => v && v.done).length
        : 0;
      const notesCount = Array.isArray(d.notes) ? d.notes.length : 0;
      return { openTodos: todos, victoriesDone: vics, notesCount };
    } catch (e) {
      return null;
    }
  }

  function pushStatsToParent() {
    const stats = readRealStats();
    if (stats && isEmbedded && global.parent && global.parent !== global) {
      try {
        global.parent.postMessage({ type: 'mros:stats', stats }, '*');
      } catch (e) { }
    }
  }

  function navigateToTarget(target) {
    const t = String(target || 'agenda').toLowerCase();

    // Refermer d'abord les tiroirs ouverts si on change de destination
    if (t !== 'todo' && document.body.classList.contains('general-todo-open') && typeof global.closeCalendarGeneralTodo === 'function') {
      global.closeCalendarGeneralTodo();
    }
    const outilsEl = document.getElementById('tab-ai-services');
    if (t !== 'outils' && outilsEl && outilsEl.classList.contains('is-open') && typeof global.closeAiServicesDrawer === 'function') {
      global.closeAiServicesDrawer();
    }

    if (t === 'agenda') {
      if (typeof global.switchTab === 'function') global.switchTab('tab-agenda', true);
    } else if (t === 'cockpit') {
      if (typeof global.switchTab === 'function') global.switchTab('tab-cockpit', true);
    } else if (t === 'projects') {
      if (typeof global.switchTab === 'function') global.switchTab('tab-projects', true);
    } else if (t === 'notes') {
      if (typeof global.switchTab === 'function') global.switchTab('tab-notes', true);
    } else if (t === 'devperso' || t === 'habits') {
      if (typeof global.switchTab === 'function') global.switchTab('tab-devperso', true);
    } else if (t === 'todo') {
      if (typeof global.switchTab === 'function') global.switchTab('tab-agenda', false);
      setTimeout(() => {
        if (typeof global.openCalendarGeneralTodo === 'function') {
          global.openCalendarGeneralTodo(false);
        } else if (typeof global.toggleCalendarGeneralTodo === 'function' && !document.body.classList.contains('general-todo-open')) {
          global.toggleCalendarGeneralTodo();
        }
        pushStatsToParent();
      }, 30);
    } else if (t === 'analytics') {
      if (typeof global.switchTab === 'function') global.switchTab('tab-analytics', true);
    } else if (t === 'outils') {
      if (typeof global.switchTab === 'function') global.switchTab('tab-agenda', false);
      setTimeout(() => {
        if (typeof global.openAiServicesPage === 'function') {
          global.openAiServicesPage('software');
        } else if (typeof global.toggleAiServicesDrawer === 'function') {
          global.toggleAiServicesDrawer('software');
        }
      }, 30);
    } else if (t === 'logiciels') {
      if (typeof global.openCrmPage === 'function') {
        global.openCrmPage();
      } else if (typeof global.switchTab === 'function') {
        global.switchTab('tab-chatbot', true);
      }
    } else if (t === 'settings') {
      if (typeof global.openProjectSettingsPage === 'function') {
        global.openProjectSettingsPage('general');
      } else if (typeof global.switchTab === 'function') {
        global.switchTab('tab-settings', true);
      }
    }

    setTimeout(pushStatsToParent, 90);
  }

  function injectInlineLandscapeControls() {
    const corpNav = document.querySelector('.tabs-nav.corp-agenda-nav');
    if (!corpNav || document.getElementById('mrMobInlineControls')) return;

    inlineControlsEl = document.createElement('div');
    inlineControlsEl.id = 'mrMobInlineControls';
    inlineControlsEl.className = 'mr-mob-inline-controls';
    inlineControlsEl.innerHTML = `
      <button type="button" id="mrMobHomeBtn" class="mr-mob-home-btn" title="Retour à l'accueil Home portrait">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="12.5 4.5 7 10 12.5 15.5"/>
        </svg>
        <span>HOME</span>
      </button>
      <button type="button" id="mrMobSbBtn" class="mr-mob-sb-btn" title="Afficher / Masquer la colonne latérale" aria-label="Afficher ou masquer la colonne latérale">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
          <rect x="3" y="4" width="18" height="16" rx="2"/>
          <line x1="9" y1="4" x2="9" y2="20"/>
        </svg>
      </button>
    `;

    corpNav.insertBefore(inlineControlsEl, corpNav.firstChild);

    const homeBtn = document.getElementById('mrMobHomeBtn');
    if (homeBtn) {
      homeBtn.addEventListener('click', () => {
        if (global.parent && global.parent !== global) {
          try { global.parent.postMessage({ type: 'mros:returnHome' }, '*'); } catch (e) { }
        }
      });
    }

    sbToggleBtnEl = document.getElementById('mrMobSbBtn');
    if (sbToggleBtnEl) {
      sbToggleBtnEl.addEventListener('click', toggleSidebarCollapse);
    }
  }

  function setupMessagingAndObservers() {
    global.addEventListener('message', ev => {
      const msg = ev && ev.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'mros:navigate') {
        navigateToTarget(msg.target);
      } else if (msg.type === 'mros:syncStats') {
        pushStatsToParent();
      }
    });

    if (typeof MutationObserver === 'function') {
      const mo = new MutationObserver(() => pushStatsToParent());
      mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }

    global.addEventListener('resize', syncMobileModeClass);
    if (global.visualViewport && global.visualViewport.addEventListener) {
      global.visualViewport.addEventListener('resize', syncViewportHeight);
    }
  }

  function boot() {
    syncMobileModeClass();
    injectInlineLandscapeControls();
    setupMessagingAndObservers();

    if (initialTab) {
      setTimeout(() => navigateToTarget(initialTab), 160);
    } else {
      setTimeout(pushStatsToParent, 160);
    }

    if (isEmbedded && global.parent && global.parent !== global) {
      try { global.parent.postMessage({ type: 'mros:ready' }, '*'); } catch (e) { }
    }
  }

  global.MyRealityMobileBridge = {
    navigateToTarget,
    setSidebarCollapsed,
    toggleSidebarCollapse,
    pushStatsToParent,
    isMobileActive
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
