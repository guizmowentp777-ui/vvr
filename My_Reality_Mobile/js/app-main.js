// ==========================================================================
// MY REALITY MOBILE OS v9 — DOUBLE MODE DISTINCT (HOME PORTRAIT + PAGES PAYSAGE)
// 1. ACCUEIL HOME — FORMAT PORTRAIT STRICTEMENT VERROUILLÉ :
//    - 10 catégories principales empilées verticalement à gauche
//    - Vague pointillée verticale proche des catégories + son horloger TIC TIC TIC
//    - Impossible de basculer le Home en paysage (orientation lock + garde OLED)
// 2. PAGES INTERNES — FORMAT PAYSAGE HORIZONTAL PC ORIGINAL (ZERO RECONSTRUCTION) :
//    - Ouvre le véritable logiciel PC (../Mon_Systeme_De_Vie/00_TABLEAU_DE_BORD.html)
//    - Bascule automatiquement en paysage plein écran (verrouillage orientation
//      landscape + auto-rotation 90° immédiate si téléphone encore vertical)
//    - Rendu haute précision à 1280px de large proportionné à l'écran paysage :
//      conserve 100 % des panneaux côte à côte, sidebars, tableaux et dashboards PC
// ==========================================================================
(function (global) {
  'use strict';

  const REAL_APP_BASE_URL = '../Mon_Systeme_De_Vie/00_TABLEAU_DE_BORD.html?mobile=1&embed=1';
  const VIRTUAL_PC_WIDTH = 1280;

  const VALID_TARGETS = {
    agenda:    'agenda',
    cockpit:   'cockpit',
    projects:  'projects',
    notes:     'notes',
    devperso:  'devperso',
    todo:      'todo',
    analytics: 'analytics',
    outils:    'outils',
    logiciels: 'logiciels',
    settings:  'settings',
    habits:    'devperso',
    focus:     'outils',
    expenses:  'outils',
    sessions:  'outils',
    bot:       'logiciels'
  };

  function createAppController() {
    const store = global.MrosStore.create();

    const deviceShellEl = document.getElementById('mrosDeviceShell');
    const launcherViewEl = document.getElementById('mrosLauncherView');
    const portraitGuardEl = document.getElementById('mrosPortraitGuard');
    const desktopFpsEl = document.getElementById('mrosDesktopFps');
    const btnReturnHome = document.getElementById('mrosBtnReturnHome');

    const moduleStageEl = document.getElementById('mrosModuleStage');
    const realAppFrameEl = document.getElementById('mrosRealAppFrame');
    const homeIndicatorEl = document.getElementById('mrosHomeIndicator');
    const toastHostEl = document.getElementById('mrosToastHost');
    const sbTasksPillEl = document.getElementById('mrosSbTasksPill');
    const trackEl = document.getElementById('mrosAppListTrack');

    let launcher = null;
    let activeAppMeta = null;
    let iframeReady = false;
    let pendingNavTarget = null;
    let lastRealStats = null;
    let toastTimer = 0;
    let clockInterval = 0;
    let historyDepth = 0;

    function syncViewportMetrics() {
      const vv = global.visualViewport;
      const vw = Math.round((vv && vv.width) || global.innerWidth || 390);
      const vh = Math.round((vv && vv.height) || global.innerHeight || 844);
      if (document && document.documentElement && document.documentElement.style) {
        document.documentElement.style.setProperty('--mros-vw', `${vw}px`);
        document.documentElement.style.setProperty('--mros-vh', `${vh}px`);
      }
      return { vw, vh };
    }

    function requestImmersiveFullscreen() {
      const el = document && document.documentElement;
      if (!el || document.fullscreenElement) return;
      const fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (typeof fn === 'function') {
        try {
          const p = fn.call(el, { navigationUI: 'hide' });
          if (p && typeof p.catch === 'function') p.catch(() => { });
        } catch (e) { }
      }
    }

    function lockOrientation(mode) {
      if (global.screen && global.screen.orientation && typeof global.screen.orientation.lock === 'function') {
        try {
          const p = global.screen.orientation.lock(mode);
          if (p && typeof p.catch === 'function') p.catch(() => { });
        } catch (e) { }
      }
    }

    // ----------------------------------------------------------------------
    // PROPORTIONNEMENT PAYSAGE HAUTE PRÉCISION DU LOGICIEL PC (1280px → ÉCRAN)
    // Préserve 100 % des sidebars, colonnes et dashboards côte à côte (ZERO stacking)
    // ----------------------------------------------------------------------
    function syncRealFrameScale(stageW, stageH) {
      if (!realAppFrameEl) return;
      const w = Math.max(320, stageW || 844);
      const h = Math.max(240, stageH || 390);

      if (w >= VIRTUAL_PC_WIDTH) {
        realAppFrameEl.style.width = '100%';
        realAppFrameEl.style.height = '100%';
        realAppFrameEl.style.transform = 'none';
        return;
      }

      const scale = w / VIRTUAL_PC_WIDTH;
      const virtualH = Math.ceil(h / scale);
      realAppFrameEl.style.width = `${VIRTUAL_PC_WIDTH}px`;
      realAppFrameEl.style.height = `${virtualH}px`;
      realAppFrameEl.style.transform = `scale(${scale.toFixed(6)})`;
    }

    // ----------------------------------------------------------------------
    // GESTION DES 2 MODES : HOME PORTRAIT VERROUILLÉ vs PAGES INTERNES PAYSAGE
    // ----------------------------------------------------------------------
    function syncDisplayMode() {
      const { vw, vh } = syncViewportMetrics();
      const onHome = !activeAppMeta;

      if (onHome) {
        // MODE 1 : HOME STRICTEMENT VERROUILLÉ EN PORTRAIT
        lockOrientation('portrait-primary');
        if (deviceShellEl) deviceShellEl.classList.remove('is-real-landscape');
        if (moduleStageEl) moduleStageEl.classList.remove('is-auto-rotated');

        const isPhoneLandscapeOnHome = (vw > vh) && (vh <= 540);
        if (launcherViewEl) {
          launcherViewEl.classList.toggle('is-landscape-blocked', isPhoneLandscapeOnHome);
        }
        if (portraitGuardEl) {
          portraitGuardEl.setAttribute('aria-hidden', isPhoneLandscapeOnHome ? 'false' : 'true');
        }
        return;
      }

      // MODE 2 : PAGES INTERNES EN FORMAT PAYSAGE HORIZONTAL ORIGINAL PC
      if (launcherViewEl) launcherViewEl.classList.remove('is-landscape-blocked');
      if (portraitGuardEl) portraitGuardEl.setAttribute('aria-hidden', 'true');
      if (deviceShellEl) deviceShellEl.classList.add('is-real-landscape');

      const isMobileViewport = vw <= 767 || vh <= 540;
      const isPhoneStillPortrait = vw <= 767 && vh > vw;

      if (isMobileViewport) {
        lockOrientation('landscape');
      }

      if (moduleStageEl) {
        moduleStageEl.classList.toggle('is-auto-rotated', isPhoneStillPortrait);
      }

      // Calculer les dimensions réelles de la scène paysage pour proportionner 1280px exactement
      let stageW;
      let stageH;
      if (isPhoneStillPortrait) {
        stageW = vh;
        stageH = vw;
      } else if (vw >= 768 && vh > 540) {
        stageW = Math.min(1040, vw - 44);
        stageH = Math.min(500, vh - 76);
      } else {
        stageW = vw;
        stageH = vh;
      }

      syncRealFrameScale(stageW, stageH);
    }

    function toast(message, durationMs) {
      if (!toastHostEl || !message) return;
      clearTimeout(toastTimer);
      toastHostEl.innerHTML = '';
      const el = document.createElement('div');
      el.className = 'mros-toast';
      el.textContent = String(message);
      toastHostEl.appendChild(el);
      requestAnimationFrame(() => el.classList.add('is-visible'));
      toastTimer = setTimeout(() => {
        el.classList.remove('is-visible');
        setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 240);
      }, durationMs || 2400);
    }

    function postToRealApp(payload) {
      if (!realAppFrameEl || !realAppFrameEl.contentWindow) return false;
      try {
        realAppFrameEl.contentWindow.postMessage(payload, '*');
        return true;
      } catch (e) {
        return false;
      }
    }

    function ensureRealAppMounted(initialTarget) {
      if (!realAppFrameEl) return;
      if (realAppFrameEl.getAttribute('src')) return;
      const url = initialTarget
        ? `${REAL_APP_BASE_URL}&tab=${encodeURIComponent(initialTarget)}`
        : REAL_APP_BASE_URL;
      realAppFrameEl.setAttribute('src', url);
    }

    function dispatchNavigateToRealApp(targetId) {
      const target = VALID_TARGETS[String(targetId || 'agenda').toLowerCase()] || 'agenda';
      ensureRealAppMounted(target);
      pendingNavTarget = target;
      if (iframeReady) {
        if (postToRealApp({ type: 'mros:navigate', target })) {
          pendingNavTarget = null;
        }
      }
    }

    function applyRealStatsToHome(stats) {
      if (!stats || typeof stats !== 'object') return;
      lastRealStats = stats;

      if (sbTasksPillEl && typeof stats.openTodos === 'number') {
        sbTasksPillEl.textContent = String(stats.openTodos);
      }

      if (trackEl) {
        const todoBadge = trackEl.querySelector('[data-app-id="todo"] .mros-app-badge');
        if (todoBadge && typeof stats.openTodos === 'number') {
          todoBadge.textContent = stats.openTodos > 0 ? String(stats.openTodos) : '';
          todoBadge.style.display = stats.openTodos > 0 ? '' : 'none';
        }
        const cockpitBadge = trackEl.querySelector('[data-app-id="cockpit"] .mros-app-badge');
        if (cockpitBadge && typeof stats.victoriesDone === 'number') {
          cockpitBadge.textContent = `${stats.victoriesDone}/3`;
        }
        const notesBadge = trackEl.querySelector('[data-app-id="notes"] .mros-app-badge');
        if (notesBadge && typeof stats.notesCount === 'number') {
          notesBadge.textContent = String(stats.notesCount);
        }
      }
    }

    function openModule(appMeta, skipHistory) {
      if (!appMeta || !VALID_TARGETS[appMeta.id]) return;

      activeAppMeta = appMeta;
      const { vw, vh } = syncViewportMetrics();
      if (vw <= 767 || vh <= 540) {
        requestImmersiveFullscreen();
      }
      syncDisplayMode();
      dispatchNavigateToRealApp(appMeta.id);

      if (launcher) launcher.onHide();
      if (deviceShellEl) deviceShellEl.classList.add('is-real-module-open');
      if (moduleStageEl) {
        moduleStageEl.classList.add('is-real-host', 'is-open');
        moduleStageEl.setAttribute('aria-hidden', 'false');
      }

      if (!skipHistory && global.history && global.history.pushState) {
        try {
          global.history.pushState({ mrosModule: appMeta.id }, '', `#${appMeta.id}`);
          historyDepth += 1;
        } catch (e) { }
      }
    }

    function openModuleById(id) {
      const normalized = VALID_TARGETS[String(id || '').toLowerCase()];
      if (!normalized) return;
      const meta = global.MrosLauncherUI.APPS_CATALOG.find(a => a.id === normalized);
      if (meta) openModule(meta, false);
    }

    function closeModule(fromPopState) {
      if (!activeAppMeta) return;
      activeAppMeta = null;
      pendingNavTarget = null;

      if (deviceShellEl) deviceShellEl.classList.remove('is-real-module-open', 'is-real-landscape');
      if (moduleStageEl) {
        moduleStageEl.classList.remove('is-open', 'is-auto-rotated');
        moduleStageEl.setAttribute('aria-hidden', 'true');
      }
      if (launcher) launcher.onShow();
      if (lastRealStats) applyRealStatsToHome(lastRealStats);
      syncDisplayMode();

      if (iframeReady) {
        postToRealApp({ type: 'mros:syncStats' });
      }

      if (!fromPopState && historyDepth > 0 && global.history && global.history.replaceState) {
        try {
          global.history.replaceState({ mrosHome: true }, '', '#');
          historyDepth = 0;
        } catch (e) { }
      }
    }

    function bindEvents() {
      if (realAppFrameEl) {
        realAppFrameEl.addEventListener('load', () => {
          setTimeout(() => {
            if (!iframeReady && pendingNavTarget) {
              postToRealApp({ type: 'mros:navigate', target: pendingNavTarget });
            }
          }, 180);
        });
      }

      global.addEventListener('message', ev => {
        const msg = ev && ev.data;
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'mros:ready') {
          iframeReady = true;
          if (pendingNavTarget) {
            postToRealApp({ type: 'mros:navigate', target: pendingNavTarget });
            pendingNavTarget = null;
          }
          postToRealApp({ type: 'mros:syncStats' });
        } else if (msg.type === 'mros:returnHome') {
          closeModule(false);
        } else if (msg.type === 'mros:stats' && msg.stats) {
          applyRealStatsToHome(msg.stats);
        }
      });

      if (btnReturnHome) {
        btnReturnHome.addEventListener('click', () => {
          if (activeAppMeta) closeModule(false);
          else if (launcher) launcher.onShow();
        });
      }

      if (homeIndicatorEl) {
        let homeStartY = 0;
        homeIndicatorEl.addEventListener('pointerdown', e => { homeStartY = e.clientY; });
        homeIndicatorEl.addEventListener('pointerup', e => {
          if (homeStartY - e.clientY >= -10 && activeAppMeta) {
            closeModule(false);
          }
        });
      }

      if (launcherViewEl) {
        launcherViewEl.addEventListener('pointerdown', () => {
          if (!activeAppMeta) lockOrientation('portrait-primary');
        }, { passive: true });
      }

      global.addEventListener('popstate', () => {
        if (activeAppMeta) closeModule(true);
      });

      global.addEventListener('keydown', e => {
        if (e.key === 'Escape' && activeAppMeta) {
          closeModule(false);
        }
      });

      const onViewportChange = () => syncDisplayMode();
      global.addEventListener('resize', onViewportChange);
      global.addEventListener('orientationchange', onViewportChange);
      document.addEventListener('fullscreenchange', onViewportChange);
      if (global.visualViewport && global.visualViewport.addEventListener) {
        global.visualViewport.addEventListener('resize', onViewportChange);
      }
      if (global.screen && global.screen.orientation && typeof global.screen.orientation.addEventListener === 'function') {
        global.screen.orientation.addEventListener('change', onViewportChange);
      }
    }

    function registerServiceWorker() {
      if (!('serviceWorker' in navigator)) return;
      if (global.location && global.location.protocol === 'file:') return;
      navigator.serviceWorker.register('./sw.js').catch(() => { });
    }

    function init() {
      syncDisplayMode();

      launcher = global.MrosLauncherUI.create({
        store,
        onOpenModule: appMeta => openModule(appMeta, false),
        onFpsUpdate: fps => {
          if (desktopFpsEl) desktopFpsEl.textContent = `${Math.round(fps)} FPS`;
        }
      });
      launcher.init();

      clockInterval = setInterval(() => {
        if (launcher) launcher.updateClockAndHeader();
        if (lastRealStats) applyRealStatsToHome(lastRealStats);
      }, 15000);

      bindEvents();
      registerServiceWorker();

      const hashId = String(global.location && global.location.hash || '').replace(/^#/, '');
      const initialTarget = VALID_TARGETS[hashId.toLowerCase()] || '';
      ensureRealAppMounted(initialTarget);

      if (initialTarget) {
        openModuleById(initialTarget);
      }
    }

    return {
      init,
      store,
      openModule: openModuleById,
      closeModule,
      toast,
      syncDisplayMode,
      getActiveModuleId: () => (activeAppMeta ? activeAppMeta.id : null),
      isIframeReady: () => iframeReady,
      getLauncher: () => launcher,
      destroy: () => clearInterval(clockInterval)
    };
  }

  global.MrosApp = { create: createAppController };

  if (typeof document !== 'undefined') {
    const boot = () => {
      if (global.__mrosBooted) return;
      global.__mrosBooted = true;
      const instance = createAppController();
      global.mrosInstance = instance;
      instance.init();
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})(window);
