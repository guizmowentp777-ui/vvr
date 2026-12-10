/* ==========================================================================
   LP-WIZARD.JS — Hub Ultra-Épuré, Parcours Guidé en 7 Étapes,
   Chargement 4 Secondes & Générateur de Cascade (Map Gris-Noir Pro)
   ========================================================================== */
(function () {
    'use strict';
    const LP = window.LP;
    if (!LP) { console.error('[LP.Wizard] LP.Core requis'); return; }
    const U = LP.util;
    const esc = U.esc;
    const el = U.el;
    const icon = (name, size) => LP.icon ? LP.icon(name, { size: size || 16 }) : '';

    const STEP_DEFS = [
        { id: 'objective', num: 1, short: 'Objectif' },
        { id: 'vision', num: 2, short: 'Vision' },
        { id: 'description', num: 3, short: 'Description' },
        { id: 'actions', num: 4, short: 'Actions' },
        { id: 'pillar', num: 5, short: 'Pilier' },
        { id: 'horizon', num: 6, short: 'Temps cible' },
        { id: 'risks', num: 7, short: 'Risques' }
    ];

    const HORIZON_PRESETS = [
        { days: 30, label: '30 j' },
        { days: 90, label: '90 j' },
        { days: 120, label: '120 j' },
        { days: 180, label: '180 j' },
        { days: 365, label: '1 an' }
    ];

    const RHYTHM_PRESETS = [
        { hours: 3, label: '3 h / sem' },
        { hours: 5, label: '5 h / sem' },
        { hours: 10, label: '10 h / sem' },
        { hours: 15, label: '15 h+ / sem' }
    ];

    const ACTION_IDEAS = [
        { title: 'Valider le besoin marché', durationMin: 90, priority: 'high' },
        { title: 'Construire le MVP', durationMin: 120, priority: 'critical' },
        { title: 'Tester avec 10 prospects', durationMin: 90, priority: 'high' },
        { title: 'Lancer l’offre', durationMin: 120, priority: 'critical' }
    ];

    const RISK_IDEAS = [
        { friction: 'Manque de temps', mitigation: '2 créneaux fixes / semaine', severity: 'high' },
        { friction: 'Perfectionnisme', mitigation: 'Livrer une V1 en 7 jours', severity: 'medium' },
        { friction: 'Baisse d’élan', mitigation: 'Micro-actions de 30 min', severity: 'medium' },
        { friction: 'Budget limité', mitigation: 'Valider avant d’investir', severity: 'high' }
    ];

    const LOADING_PHASES = [
        { at: 0, label: 'Structuration de l’objectif et de la vision…' },
        { at: 26, label: 'Construction du workflow en cascade…' },
        { at: 58, label: 'Liaison des étapes et des risques…' },
        { at: 84, label: 'Ouverture de la map…' }
    ];

    function defaultDraft() {
        return {
            title: '',
            objective: '',
            vision: '',
            description: '',
            actions: [],
            pillar: 'carriere',
            horizonDays: 120,
            deadline: U.addDays(U.todayISO(), 120),
            weeklyHours: 5,
            risks: [],
            skipped: {}
        };
    }

    /* ----------------------------------------------------------------------
       CONSTRUCTION DU GRAPHE EN PYRAMIDE CENTRÉE (Sommet -> Étages -> Base)
       ---------------------------------------------------------------------- */
    function buildCascadeGraph(draft) {
        const nodes = [];
        const edges = [];
        const title = (draft.title || '').trim() || 'Nouveau projet';
        const objective = (draft.objective || '').trim();
        const actions = (draft.actions || []).filter(a => a && a.title && a.title.trim());

        /* 1. Sommet de la pyramide : Déclencheur / Jalon */
        const startNode = LP.makeNode('trigger', {
            title: 'Lancement : ' + U.truncate(title, 44),
            note: draft.vision ? draft.vision : '',
            x: 0,
            y: 0,
            weight: 5,
            durationMin: 15,
            priority: 'high',
            data: { kind: 'start', milestoneLabel: 'Sommet · Départ', targetDate: U.todayISO() }
        });
        nodes.push(startNode);

        /* 2. Étages d'actions déployés en pyramide symétrique (max 3 par étage) */
        const effectiveActions = actions.length ? actions : [
            { title: 'Première étape clé', durationMin: 45, priority: 'high' },
            { title: 'Exécution principale', durationMin: 90, priority: 'normal' }
        ];
        const perWeight = Math.max(5, Math.min(25, Math.round(70 / effectiveActions.length)));
        const actionNodes = [];
        const maxPerRow = 3;

        effectiveActions.forEach(function (act, idx) {
            const n = LP.makeNode('action', {
                title: act.title.trim(),
                note: '',
                x: 0,
                y: 0,
                weight: perWeight,
                durationMin: Math.max(15, parseInt(act.durationMin, 10) || 60),
                priority: LP.PRIORITY_META[act.priority] ? act.priority : 'normal'
            });
            nodes.push(n);
            actionNodes.push(n);
            if (idx < maxPerRow) {
                /* Étage 1 : relié directement depuis le sommet en pyramide */
                edges.push(LP.makeEdge(startNode.id, 'bottom', n.id, 'top'));
            } else {
                /* Étages suivants : reliés sous leur parent de l'étage précédent */
                const parent = actionNodes[idx - maxPerRow] || startNode;
                edges.push(LP.makeEdge(parent.id, 'bottom', n.id, 'top'));
            }
        });

        /* 3. Blocages & Risques anticipés en sous-étage pyramidal */
        const risks = (draft.risks || []).filter(r => r && r.friction && r.friction.trim());
        const riskNodes = [];
        risks.forEach(function (rk, idx) {
            const parent = actionNodes[idx % actionNodes.length] || startNode;
            const bNode = LP.makeNode('blocker', {
                title: U.truncate(rk.friction.trim(), 56),
                note: rk.mitigation ? rk.mitigation.trim() : '',
                x: 0,
                y: 0,
                weight: 4,
                durationMin: 30,
                priority: rk.severity === 'critical' ? 'critical' : rk.severity === 'high' ? 'high' : 'normal',
                data: {
                    friction: rk.friction.trim(),
                    mitigation: (rk.mitigation || '').trim(),
                    severity: rk.severity || 'medium'
                }
            });
            nodes.push(bNode);
            riskNodes.push(bNode);
            edges.push(LP.makeEdge(parent.id, 'bottom', bNode.id, 'top', 'Risque'));
        });

        /* 4. Aboutissement / Résultat final centré à la base */
        const hasOut = new Set(edges.map(e => e.from));
        const leaves = nodes.filter(n => !hasOut.has(n.id) && n.id !== startNode.id);
        const outcomeNode = LP.makeNode('outcome', {
            title: U.truncate(objective || 'Objectif atteint', 58),
            note: '',
            x: 0,
            y: 0,
            weight: 25,
            durationMin: 30,
            priority: 'critical',
            dueDate: U.isISO(draft.deadline) ? draft.deadline : '',
            data: {
                deliverable: objective || title,
                kpiLabel: 'Objectif',
                kpiTarget: 100,
                kpiCurrent: 0,
                kpiUnit: '%'
            }
        });
        nodes.push(outcomeNode);
        (leaves.length ? leaves : [startNode]).forEach(function (lf) {
            edges.push(LP.makeEdge(lf.id, 'bottom', outcomeNode.id, 'top'));
        });

        /* Applique immédiatement la disposition automatique en pyramide centrée */
        const pos = LP.Graph.layout({ graph: { nodes: nodes, edges: edges } });
        nodes.forEach(function (n) {
            if (pos[n.id]) { n.x = pos[n.id].x; n.y = pos[n.id].y; }
        });

        return { nodes: nodes, edges: edges, viewport: { x: 60, y: 60, zoom: 1 } };
    }

    function createProjectFromDraft(draft) {
        const pillar = LP.pillarMeta(draft.pillar || 'carriere');
        const title = (draft.title || '').trim() || 'Nouveau projet';
        const graph = buildCascadeGraph(draft);
        const descParts = [];
        if (draft.description && draft.description.trim()) descParts.push(draft.description.trim());
        if (draft.weeklyHours) descParts.push('Rythme : ' + draft.weeklyHours + ' h / semaine');
        return LP.Store.createProject({
            title: title,
            vision: (draft.vision || '').trim(),
            objective: (draft.objective || '').trim(),
            description: descParts.join('\n\n'),
            pillar: pillar.id,
            pillarLabel: pillar.label,
            color: pillar.color,
            icon: pillar.icon,
            deadline: U.isISO(draft.deadline) ? draft.deadline : '',
            graph: graph,
            settings: {
                autoCompleteFromAgenda: true,
                showVisionReminder: true,
                snap: false,
                grid: 24,
                canvasTheme: 'dark'
            }
        });
    }

    function createBlankProject() {
        const pillar = LP.pillarMeta('carriere');
        const startNode = LP.makeNode('trigger', {
            title: 'Point de départ',
            note: '',
            x: 0,
            y: 0,
            weight: 10,
            durationMin: 15,
            data: { kind: 'start', milestoneLabel: 'Départ' }
        });
        return LP.Store.createProject({
            title: 'Nouveau projet libre',
            vision: '',
            objective: '',
            description: '',
            pillar: pillar.id,
            pillarLabel: pillar.label,
            color: pillar.color,
            icon: pillar.icon,
            graph: { nodes: [startNode], edges: [], viewport: { x: 60, y: 60, zoom: 1 } },
            settings: {
                autoCompleteFromAgenda: true,
                showVisionReminder: true,
                snap: false,
                grid: 24,
                canvasTheme: 'dark'
            }
        });
    }

    /* ----------------------------------------------------------------------
       EXPÉRIENCE COMPLÈTE (Hub -> 7 Étapes Épurées -> Chargement 4s)
       ---------------------------------------------------------------------- */
    function mountExperience(host, opts) {
        opts = opts || {};
        const closable = !!opts.closable;
        const onClose = typeof opts.onClose === 'function' ? opts.onClose : function () {};
        const onComplete = typeof opts.onComplete === 'function' ? opts.onComplete : function () {};
        const onOpenTemplates = typeof opts.onOpenTemplates === 'function' ? opts.onOpenTemplates : function () {};
        const onOpenImport = typeof opts.onOpenImport === 'function' ? opts.onOpenImport : function () {};

        const directWizard = opts.startMode === 'wizard';
        let screen = directWizard ? 'wizard' : 'hub';
        let step = 0;
        const visited = new Set([0]);
        let draft = defaultDraft();
        let rafLoading = 0;
        let destroyed = false;

        const wrap = el('div', { class: 'lp-wz' + (closable ? ' is-overlay' : ' is-inline') });
        host.innerHTML = '';
        host.appendChild(wrap);

        function destroy() {
            destroyed = true;
            if (rafLoading) { cancelAnimationFrame(rafLoading); rafLoading = 0; }
            if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        }

        /* ================= ÉCRAN 0 : HUB ULTRA-ÉPURÉ ================= */
        function renderHub() {
            let tpls = [];
            try { tpls = (LP.Templates && LP.Templates.list) ? LP.Templates.list() : []; } catch (e) { tpls = []; }
            const pref3 = ['launch', 'learning', 'health'];
            let picks = pref3.map(id => tpls.find(t => t.id === id)).filter(Boolean);
            tpls.forEach(t => { if (picks.length < 3 && picks.indexOf(t) < 0) picks.push(t); });
            picks = picks.slice(0, 3);

            const nodePills = LP.NODE_ORDER.map(key => {
                const m = LP.NODE_TYPES[key];
                return '<span class="lp-wz-npill" style="--nc:' + m.color + '"><i>' + icon(m.icon, 13) + '</i>' + esc(m.short) + '</span>';
            }).join('');

            const tplRows = picks.map(t => {
                const color = t.color || '#38bdf8';
                return '<button type="button" class="lp-wz-tpl-row" data-wz-act="tpl" data-tpl="' + esc(t.id) + '" style="--c:' + esc(color) + '">' +
                    '<span class="lp-wz-tpl-ico">' + esc(t.icon || '🎯') + '</span>' +
                    '<div class="lp-wz-tpl-info">' +
                        '<strong>' + esc(t.title) + '</strong>' +
                        '<small>' + (t.nodeCount || 18) + ' cartes</small>' +
                    '</div>' +
                    '<span class="lp-wz-tpl-go">' + icon('arrow-right', 15) + '</span>' +
                '</button>';
            }).join('');

            wrap.innerHTML =
                '<div class="lp-wz-scroll">' +
                    '<div class="lp-wz-hub">' +
                        '<div class="lp-wz-hub-head">' +
                            '<div>' +
                                '<h2>Nouveau projet</h2>' +
                                '<p>Choisissez votre point de départ.</p>' +
                            '</div>' +
                            (closable ? '<button type="button" class="lp-btn lp-btn-ghost lp-btn-sm" data-wz-act="close">' + icon('x', 15) + '<span>Fermer</span></button>' : '') +
                        '</div>' +
                        '<div class="lp-wz-hub-grid">' +
                            '<section class="lp-wz-card lp-wz-card-featured">' +
                                '<div class="lp-wz-card-head">' +
                                    '<h3>Projet sur-mesure</h3>' +
                                    '<span class="lp-wz-tag">7 étapes · Map libre</span>' +
                                '</div>' +
                                '<p class="lp-wz-card-sub">Créez votre cascade guidée, puis ajoutez et reliez librement vos cartes.</p>' +

                                '<div class="lp-wz-demo">' +
                                    '<span class="lp-wz-demo-lbl">Exemple · Produit gagnant</span>' +
                                    '<div class="lp-wz-demo-line">' +
                                        '<span class="lp-wz-dnode" style="--nc:#f5c26b">Idée</span>' +
                                        '<span class="lp-wz-darr">→</span>' +
                                        '<span class="lp-wz-dnode" style="--nc:#38bdf8">MVP</span>' +
                                        '<span class="lp-wz-darr">→</span>' +
                                        '<span class="lp-wz-dnode" style="--nc:#a78bfa">Validation</span>' +
                                        '<span class="lp-wz-darr">→</span>' +
                                        '<span class="lp-wz-dnode" style="--nc:#fb923c">100 clients</span>' +
                                    '</div>' +
                                '</div>' +

                                '<div class="lp-wz-npills">' + nodePills + '</div>' +

                                '<div class="lp-wz-card-actions">' +
                                    '<button type="button" class="lp-btn lp-btn-primary lp-wz-cta-main" data-wz-act="start-wizard">' +
                                        '<span>Créer étape par étape</span>' + icon('arrow-right', 15) +
                                    '</button>' +
                                    '<button type="button" class="lp-btn lp-btn-ghost lp-wz-cta-sub" data-wz-act="quick-blank">' +
                                        '<span>Ouvrir un canvas vierge</span>' +
                                    '</button>' +
                                '</div>' +
                            '</section>' +

                            '<section class="lp-wz-card">' +
                                '<div class="lp-wz-card-head">' +
                                    '<h3>Modèles prêts</h3>' +
                                    '<span class="lp-wz-tag">Clé en main</span>' +
                                '</div>' +
                                '<p class="lp-wz-card-sub">Partez d’une structure déjà montée.</p>' +
                                '<div class="lp-wz-tpl-list">' + tplRows + '</div>' +
                                '<div class="lp-wz-card-actions lp-wz-card-actions-row">' +
                                    '<button type="button" class="lp-btn" data-wz-act="all-templates">' + icon('template', 14) + '<span>Tous les modèles</span></button>' +
                                    '<button type="button" class="lp-btn lp-btn-ghost" data-wz-act="import">' + icon('upload', 14) + '<span>Importer</span></button>' +
                                '</div>' +
                            '</section>' +
                        '</div>' +
                    '</div>' +
                '</div>';

            wrap.querySelectorAll('[data-wz-act]').forEach(btn => {
                btn.addEventListener('click', function () {
                    const act = btn.getAttribute('data-wz-act');
                    if (act === 'close') { destroy(); onClose(); }
                    else if (act === 'start-wizard') { screen = 'wizard'; step = 0; visited.add(0); renderWizard(); }
                    else if (act === 'quick-blank') {
                        runLoadingScreen('Nouveau projet libre', '🚀', '#38bdf8', function () { return createBlankProject(); });
                    } else if (act === 'tpl') {
                        const tid = btn.getAttribute('data-tpl');
                        let meta = null;
                        try { meta = LP.Templates.list().find(x => x.id === tid); } catch (e) { /* ignore */ }
                        runLoadingScreen((meta && meta.title) || 'Modèle', (meta && meta.icon) || '🚀', (meta && meta.color) || '#38bdf8', function () {
                            const p = LP.Store.createFromTemplate(tid);
                            if (p && p.settings) { p.settings.canvasTheme = 'dark'; p.settings.snap = false; LP.Storage.save(); }
                            return p;
                        });
                    } else if (act === 'all-templates') {
                        if (closable) destroy();
                        onOpenTemplates();
                    } else if (act === 'import') {
                        if (closable) destroy();
                        onOpenImport();
                    }
                });
            });
        }

        /* ================= ÉCRANS 1 À 7 : QUESTIONNAIRE ÉPURÉ ================= */
        function renderStepperHTML() {
            return '<div class="lp-wz-stepper" role="tablist">' +
                STEP_DEFS.map((st, idx) => {
                    const active = idx === step;
                    const done = idx < step && !draft.skipped[st.id];
                    const skipped = !!draft.skipped[st.id] && idx !== step;
                    const reachable = visited.has(idx) || idx <= step;
                    const cls = 'lp-wz-step-dot' + (active ? ' is-active' : '') + (done ? ' is-done' : '') + (skipped ? ' is-skipped' : '');
                    return '<button type="button" class="' + cls + '" data-wz-goto="' + idx + '"' + (reachable ? '' : ' disabled') + '>' +
                        '<span>' + esc(st.short) + '</span>' +
                    '</button>';
                }).join('') +
            '</div>';
        }

        function renderStepContent(bodyEl) {
            const def = STEP_DEFS[step];

            if (def.id === 'objective') {
                bodyEl.innerHTML =
                    '<div class="lp-wz-qhead">' +
                        '<span class="lp-wz-qnum">01 / 07</span>' +
                        '<h3>Nom & objectif primaire</h3>' +
                    '</div>' +
                    '<div class="lp-wz-field">' +
                        '<label class="lp-wz-label" for="wzTitle">Nom du projet</label>' +
                        '<input id="wzTitle" type="text" class="lp-wz-input lp-wz-input-lg" maxlength="110" placeholder="Ex. : Produit gagnant" value="' + esc(draft.title) + '">' +
                        '<div class="lp-wz-chips">' +
                            ['Produit gagnant', 'Liberté financière', 'Maîtrise IA', 'Santé & énergie'].map(s =>
                                '<button type="button" class="lp-wz-chip" data-fill-title="' + esc(s) + '">' + esc(s) + '</button>'
                            ).join('') +
                        '</div>' +
                    '</div>' +
                    '<div class="lp-wz-field">' +
                        '<label class="lp-wz-label" for="wzObjective">Objectif mesurable</label>' +
                        '<textarea id="wzObjective" class="lp-wz-textarea" rows="2" maxlength="400" placeholder="Ex. : 100 clients payants d’ici 4 mois">' + esc(draft.objective) + '</textarea>' +
                    '</div>';
                const tIn = bodyEl.querySelector('#wzTitle');
                const oIn = bodyEl.querySelector('#wzObjective');
                tIn.addEventListener('input', () => { draft.title = tIn.value; });
                oIn.addEventListener('input', () => { draft.objective = oIn.value; });
                bodyEl.querySelectorAll('[data-fill-title]').forEach(b => {
                    b.addEventListener('click', () => {
                        draft.title = b.getAttribute('data-fill-title');
                        tIn.value = draft.title;
                        if (draft.title === 'Produit gagnant' && !draft.objective) {
                            draft.objective = 'Valider l’offre, lancer le MVP et atteindre 100 clients payants.';
                            oIn.value = draft.objective;
                        }
                        tIn.focus();
                    });
                });
                requestAnimationFrame(() => { try { tIn.focus(); } catch (e) { /* ignore */ } });
                return;
            }

            if (def.id === 'vision') {
                bodyEl.innerHTML =
                    '<div class="lp-wz-qhead">' +
                        '<span class="lp-wz-qnum">02 / 07</span>' +
                        '<h3>Vision</h3>' +
                        '<p>Le cap qui vous motive sur le long terme.</p>' +
                    '</div>' +
                    '<div class="lp-wz-field">' +
                        '<textarea id="wzVision" class="lp-wz-textarea" rows="4" maxlength="1000" placeholder="Ex. : Créer un produit rentable qui libère mon temps…">' + esc(draft.vision) + '</textarea>' +
                        '<div class="lp-wz-chips">' +
                            [
                                'Créer un produit rentable qui libère mon temps.',
                                'Devenir une référence solide dans mon domaine.',
                                'Atteindre un haut niveau d’énergie et de clarté.'
                            ].map(s => '<button type="button" class="lp-wz-chip" data-fill-vision="' + esc(s) + '">' + esc(s) + '</button>').join('') +
                        '</div>' +
                    '</div>';
                const vIn = bodyEl.querySelector('#wzVision');
                vIn.addEventListener('input', () => { draft.vision = vIn.value; });
                bodyEl.querySelectorAll('[data-fill-vision]').forEach(b => {
                    b.addEventListener('click', () => { draft.vision = b.getAttribute('data-fill-vision'); vIn.value = draft.vision; vIn.focus(); });
                });
                requestAnimationFrame(() => { try { vIn.focus(); } catch (e) { /* ignore */ } });
                return;
            }

            if (def.id === 'description') {
                bodyEl.innerHTML =
                    '<div class="lp-wz-qhead">' +
                        '<span class="lp-wz-qnum">03 / 07</span>' +
                        '<h3>Description</h3>' +
                        '<p>Contexte, moyens ou règles essentielles.</p>' +
                    '</div>' +
                    '<div class="lp-wz-field">' +
                        '<textarea id="wzDesc" class="lp-wz-textarea" rows="5" maxlength="2000" placeholder="Cible, budget, ressources, contraintes…">' + esc(draft.description) + '</textarea>' +
                    '</div>';
                const dIn = bodyEl.querySelector('#wzDesc');
                dIn.addEventListener('input', () => { draft.description = dIn.value; });
                requestAnimationFrame(() => { try { dIn.focus(); } catch (e) { /* ignore */ } });
                return;
            }

            if (def.id === 'actions') {
                bodyEl.innerHTML =
                    '<div class="lp-wz-qhead">' +
                        '<span class="lp-wz-qnum">04 / 07</span>' +
                        '<h3>Premières actions / étapes</h3>' +
                        '<p>Vous pourrez en ajouter et en relier autant que voulu ensuite.</p>' +
                    '</div>' +
                    '<div class="lp-wz-addbar">' +
                        '<input id="wzActTitle" type="text" class="lp-wz-input" maxlength="120" placeholder="Ajouter une étape…">' +
                        '<select id="wzActDur" class="lp-wz-select" aria-label="Durée">' +
                            '<option value="30">30 min</option><option value="60" selected>1 h</option><option value="90">1 h 30</option><option value="120">2 h</option>' +
                        '</select>' +
                        '<button type="button" class="lp-btn lp-btn-primary" id="wzActAdd">' + icon('plus', 14) + '<span>Ajouter</span></button>' +
                    '</div>' +
                    '<div class="lp-wz-chips">' +
                        ACTION_IDEAS.map((a, i) => '<button type="button" class="lp-wz-chip" data-idea-act="' + i + '">+ ' + esc(a.title) + '</button>').join('') +
                    '</div>' +
                    '<div class="lp-wz-items" id="wzActList"></div>';

                const tIn = bodyEl.querySelector('#wzActTitle');
                const dSel = bodyEl.querySelector('#wzActDur');
                const addBtn = bodyEl.querySelector('#wzActAdd');
                const listEl = bodyEl.querySelector('#wzActList');

                function paintActions() {
                    if (!draft.actions.length) { listEl.innerHTML = ''; return; }
                    listEl.innerHTML = draft.actions.map((a, idx) =>
                        '<div class="lp-wz-item">' +
                            '<span class="lp-wz-item-idx">' + String(idx + 1).padStart(2, '0') + '</span>' +
                            '<span class="lp-wz-item-title">' + esc(a.title) + '</span>' +
                            '<span class="lp-wz-item-meta">' + U.formatDuration(a.durationMin) + '</span>' +
                            '<button type="button" class="lp-wz-item-del" data-del-act="' + idx + '" aria-label="Retirer">' + icon('x', 13) + '</button>' +
                        '</div>'
                    ).join('');
                    listEl.querySelectorAll('[data-del-act]').forEach(b => {
                        b.addEventListener('click', () => { draft.actions.splice(parseInt(b.getAttribute('data-del-act'), 10), 1); paintActions(); });
                    });
                }
                function pushAction() {
                    const txt = tIn.value.trim();
                    if (!txt) { tIn.focus(); return; }
                    draft.actions.push({ title: txt, durationMin: parseInt(dSel.value, 10) || 60, priority: 'normal' });
                    tIn.value = '';
                    paintActions();
                    tIn.focus();
                }
                addBtn.addEventListener('click', pushAction);
                tIn.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); pushAction(); } });
                bodyEl.querySelectorAll('[data-idea-act]').forEach(b => {
                    b.addEventListener('click', () => {
                        const idea = ACTION_IDEAS[parseInt(b.getAttribute('data-idea-act'), 10)];
                        if (idea && !draft.actions.some(x => x.title === idea.title)) { draft.actions.push(Object.assign({}, idea)); paintActions(); }
                    });
                });
                paintActions();
                requestAnimationFrame(() => { try { tIn.focus(); } catch (e) { /* ignore */ } });
                return;
            }

            if (def.id === 'pillar') {
                bodyEl.innerHTML =
                    '<div class="lp-wz-qhead">' +
                        '<span class="lp-wz-qnum">05 / 07</span>' +
                        '<h3>Pilier de vie</h3>' +
                    '</div>' +
                    '<div class="lp-wz-pillars">' +
                        LP.PILLARS.map(pl => {
                            const sel = draft.pillar === pl.id;
                            return '<button type="button" class="lp-wz-pillar' + (sel ? ' is-selected' : '') + '" data-pillar="' + esc(pl.id) + '" style="--pc:' + esc(pl.color) + '">' +
                                '<span class="lp-wz-pillar-ico">' + esc(pl.icon) + '</span>' +
                                '<strong>' + esc(pl.label) + '</strong>' +
                                '<span class="lp-wz-pillar-chk">' + icon('check', 12) + '</span>' +
                            '</button>';
                        }).join('') +
                    '</div>';
                bodyEl.querySelectorAll('[data-pillar]').forEach(b => {
                    b.addEventListener('click', () => {
                        draft.pillar = b.getAttribute('data-pillar');
                        bodyEl.querySelectorAll('.lp-wz-pillar').forEach(x => x.classList.toggle('is-selected', x === b));
                    });
                });
                return;
            }

            if (def.id === 'horizon') {
                bodyEl.innerHTML =
                    '<div class="lp-wz-qhead">' +
                        '<span class="lp-wz-qnum">06 / 07</span>' +
                        '<h3>Temps cible</h3>' +
                    '</div>' +
                    '<div class="lp-wz-horizons">' +
                        HORIZON_PRESETS.map(h =>
                            '<button type="button" class="lp-wz-hcard' + (draft.horizonDays === h.days ? ' is-selected' : '') + '" data-hdays="' + h.days + '">' + esc(h.label) + '</button>'
                        ).join('') +
                    '</div>' +
                    '<div class="lp-wz-row-2">' +
                        '<div class="lp-wz-field">' +
                            '<label class="lp-wz-label" for="wzDeadline">Date cible</label>' +
                            '<input id="wzDeadline" type="date" class="lp-wz-input" value="' + esc(draft.deadline) + '">' +
                        '</div>' +
                        '<div class="lp-wz-field">' +
                            '<span class="lp-wz-label">Rythme</span>' +
                            '<div class="lp-wz-rhythms">' +
                                RHYTHM_PRESETS.map(r =>
                                    '<button type="button" class="lp-wz-rcard' + (draft.weeklyHours === r.hours ? ' is-selected' : '') + '" data-rh="' + r.hours + '">' + esc(r.label) + '</button>'
                                ).join('') +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="lp-wz-meta-line" id="wzTimeSummary"></div>';

                const dIn = bodyEl.querySelector('#wzDeadline');
                const sumEl = bodyEl.querySelector('#wzTimeSummary');
                function updateSummary() {
                    const days = U.isISO(draft.deadline) ? Math.max(1, U.diffDays(U.todayISO(), draft.deadline)) : (draft.horizonDays || 90);
                    const totalH = Math.max(1, Math.round((days / 7) * (draft.weeklyHours || 5)));
                    const dateTxt = U.isISO(draft.deadline) ? U.formatDateFR(draft.deadline) : 'Libre';
                    sumEl.textContent = 'Cap : ' + dateTxt + ' · ' + days + ' j · ~' + totalH + ' h';
                }
                bodyEl.querySelectorAll('[data-hdays]').forEach(b => {
                    b.addEventListener('click', () => {
                        const d = parseInt(b.getAttribute('data-hdays'), 10);
                        draft.horizonDays = d;
                        draft.deadline = U.addDays(U.todayISO(), d);
                        dIn.value = draft.deadline;
                        bodyEl.querySelectorAll('[data-hdays]').forEach(x => x.classList.toggle('is-selected', x === b));
                        updateSummary();
                    });
                });
                dIn.addEventListener('change', () => {
                    draft.deadline = dIn.value;
                    draft.horizonDays = 0;
                    bodyEl.querySelectorAll('[data-hdays]').forEach(x => x.classList.remove('is-selected'));
                    updateSummary();
                });
                bodyEl.querySelectorAll('[data-rh]').forEach(b => {
                    b.addEventListener('click', () => {
                        draft.weeklyHours = parseInt(b.getAttribute('data-rh'), 10) || 5;
                        bodyEl.querySelectorAll('[data-rh]').forEach(x => x.classList.toggle('is-selected', x === b));
                        updateSummary();
                    });
                });
                updateSummary();
                return;
            }

            if (def.id === 'risks') {
                bodyEl.innerHTML =
                    '<div class="lp-wz-qhead">' +
                        '<span class="lp-wz-qnum">07 / 07</span>' +
                        '<h3>Blocages & risques</h3>' +
                        '<p>Obstacles majeurs et plan B.</p>' +
                    '</div>' +
                    '<div class="lp-wz-risk-form">' +
                        '<input id="wzRiskFrict" type="text" class="lp-wz-input" maxlength="120" placeholder="Obstacle…">' +
                        '<input id="wzRiskMit" type="text" class="lp-wz-input" maxlength="160" placeholder="Plan B (optionnel)…">' +
                        '<button type="button" class="lp-btn lp-btn-primary" id="wzRiskAdd">' + icon('plus', 14) + '<span>Ajouter</span></button>' +
                    '</div>' +
                    '<div class="lp-wz-chips">' +
                        RISK_IDEAS.map((r, i) => '<button type="button" class="lp-wz-chip" data-idea-risk="' + i + '">+ ' + esc(r.friction) + '</button>').join('') +
                    '</div>' +
                    '<div class="lp-wz-items" id="wzRiskList"></div>';

                const fIn = bodyEl.querySelector('#wzRiskFrict');
                const mIn = bodyEl.querySelector('#wzRiskMit');
                const addBtn = bodyEl.querySelector('#wzRiskAdd');
                const listEl = bodyEl.querySelector('#wzRiskList');

                function paintRisks() {
                    if (!draft.risks.length) { listEl.innerHTML = ''; return; }
                    listEl.innerHTML = draft.risks.map((r, idx) =>
                        '<div class="lp-wz-item is-risk">' +
                            '<span class="lp-wz-item-idx">' + icon('shield-alert', 12) + '</span>' +
                            '<span class="lp-wz-item-title">' + esc(r.friction) + (r.mitigation ? ' <small>· ' + esc(r.mitigation) + '</small>' : '') + '</span>' +
                            '<button type="button" class="lp-wz-item-del" data-del-risk="' + idx + '" aria-label="Retirer">' + icon('x', 13) + '</button>' +
                        '</div>'
                    ).join('');
                    listEl.querySelectorAll('[data-del-risk]').forEach(b => {
                        b.addEventListener('click', () => { draft.risks.splice(parseInt(b.getAttribute('data-del-risk'), 10), 1); paintRisks(); });
                    });
                }
                function pushRisk() {
                    const fr = fIn.value.trim();
                    if (!fr) { fIn.focus(); return; }
                    draft.risks.push({ friction: fr, mitigation: mIn.value.trim(), severity: 'medium' });
                    fIn.value = '';
                    mIn.value = '';
                    paintRisks();
                    fIn.focus();
                }
                addBtn.addEventListener('click', pushRisk);
                fIn.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); pushRisk(); } });
                mIn.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); pushRisk(); } });
                bodyEl.querySelectorAll('[data-idea-risk]').forEach(b => {
                    b.addEventListener('click', () => {
                        const idea = RISK_IDEAS[parseInt(b.getAttribute('data-idea-risk'), 10)];
                        if (idea && !draft.risks.some(x => x.friction === idea.friction)) { draft.risks.push(Object.assign({}, idea)); paintRisks(); }
                    });
                });
                paintRisks();
                requestAnimationFrame(() => { try { fIn.focus(); } catch (e) { /* ignore */ } });
            }
        }

        function renderWizard() {
            const isLast = step === STEP_DEFS.length - 1;
            const pctBar = Math.round(((step + 1) / STEP_DEFS.length) * 100);
            wrap.innerHTML =
                '<div class="lp-wz-scroll">' +
                    '<div class="lp-wz-flow">' +
                        '<div class="lp-wz-flow-top">' +
                            '<button type="button" class="lp-btn lp-btn-ghost lp-btn-sm" data-wz-nav="hub">' + icon('chevron-left', 14) + '<span>Retour</span></button>' +
                            renderStepperHTML() +
                            (closable ? '<button type="button" class="lp-btn lp-btn-ghost lp-btn-sm" data-wz-nav="close">' + icon('x', 14) + '</button>' : '<span class="lp-wz-spacer"></span>') +
                        '</div>' +
                        '<div class="lp-wz-stage-card">' +
                            '<div class="lp-wz-progress"><div style="width:' + pctBar + '%"></div></div>' +
                            '<div class="lp-wz-stage-body" id="wzStepBody"></div>' +
                            '<div class="lp-wz-stage-foot">' +
                                '<button type="button" class="lp-btn lp-btn-ghost" data-wz-nav="prev">' + icon('chevron-left', 14) + '<span>Précédent</span></button>' +
                                '<div class="lp-wz-foot-right">' +
                                    '<button type="button" class="lp-btn lp-btn-ghost lp-wz-skip-btn" data-wz-nav="skip"><span>Passer</span></button>' +
                                    '<button type="button" class="lp-btn lp-btn-primary lp-wz-next-btn" data-wz-nav="next">' +
                                        (isLast ? '<span>Créer le projet</span>' : '<span>Continuer</span>' + icon('arrow-right', 14)) +
                                    '</button>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>';

            renderStepContent(wrap.querySelector('#wzStepBody'));

            wrap.querySelectorAll('[data-wz-goto]').forEach(b => {
                b.addEventListener('click', () => {
                    const idx = parseInt(b.getAttribute('data-wz-goto'), 10);
                    if (!isNaN(idx) && idx >= 0 && idx < STEP_DEFS.length) { step = idx; visited.add(idx); renderWizard(); }
                });
            });

            function finishWizard() {
                const pl = LP.pillarMeta(draft.pillar || 'carriere');
                const title = (draft.title || '').trim() || 'Nouveau projet';
                runLoadingScreen(title, pl.icon, pl.color, function () { return createProjectFromDraft(draft); });
            }

            wrap.querySelectorAll('[data-wz-nav]').forEach(b => {
                b.addEventListener('click', () => {
                    const nav = b.getAttribute('data-wz-nav');
                    const curId = STEP_DEFS[step].id;
                    if (nav === 'close') { destroy(); onClose(); }
                    else if (nav === 'hub') {
                        if (directWizard && closable) { destroy(); onClose(); }
                        else { screen = 'hub'; renderHub(); }
                    } else if (nav === 'prev') {
                        if (step === 0) {
                            if (directWizard && closable) { destroy(); onClose(); }
                            else { screen = 'hub'; renderHub(); }
                        } else { step--; renderWizard(); }
                    }
                    else if (nav === 'skip') { draft.skipped[curId] = true; if (isLast) finishWizard(); else { step++; visited.add(step); renderWizard(); } }
                    else if (nav === 'next') { delete draft.skipped[curId]; if (isLast) finishWizard(); else { step++; visited.add(step); renderWizard(); } }
                });
            });
        }

        /* ================= ÉCRAN DE CHARGEMENT ÉPURÉ (4 SECONDES) ================= */
        function runLoadingScreen(projectTitle, emoji, color, createFn) {
            screen = 'loading';
            const DURATION_MS = 4000;
            const ringR = 46;
            const ringC = 2 * Math.PI * ringR;

            wrap.innerHTML =
                '<div class="lp-wz-load" style="--lc:' + esc(color || '#38bdf8') + '">' +
                    '<div class="lp-wz-load-card">' +
                        '<div class="lp-wz-load-ring">' +
                            '<svg viewBox="0 0 104 104" width="104" height="104" aria-hidden="true">' +
                                '<circle class="lp-wz-ring-bg" cx="52" cy="52" r="' + ringR + '"></circle>' +
                                '<circle class="lp-wz-ring-fg" cx="52" cy="52" r="' + ringR + '" stroke-dasharray="' + ringC.toFixed(1) + '" stroke-dashoffset="' + ringC.toFixed(1) + '"></circle>' +
                            '</svg>' +
                            '<span class="lp-wz-load-ico">' + esc(emoji || '🚀') + '</span>' +
                        '</div>' +
                        '<h3 class="lp-wz-load-title">' + esc(projectTitle) + '</h3>' +
                        '<p class="lp-wz-load-phase" id="wzLoadPhase">' + esc(LOADING_PHASES[0].label) + '</p>' +
                        '<div class="lp-wz-load-bar"><div class="lp-wz-load-fill" id="wzLoadFill"></div></div>' +
                        '<span class="lp-wz-load-pct" id="wzLoadPct">0 %</span>' +
                    '</div>' +
                '</div>';

            const ringEl = wrap.querySelector('.lp-wz-ring-fg');
            const fillEl = wrap.querySelector('#wzLoadFill');
            const pctEl = wrap.querySelector('#wzLoadPct');
            const phaseEl = wrap.querySelector('#wzLoadPhase');
            const t0 = performance.now();

            function tick(now) {
                if (destroyed) return;
                const raw = Math.min(1, (now - t0) / DURATION_MS);
                const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
                const pct = Math.min(100, Math.round(eased * 100));

                if (ringEl) ringEl.setAttribute('stroke-dashoffset', (ringC * (1 - eased)).toFixed(1));
                if (fillEl) fillEl.style.width = pct + '%';
                if (pctEl) pctEl.textContent = pct + ' %';

                let activeIdx = 0;
                for (let i = 0; i < LOADING_PHASES.length; i++) {
                    if (pct >= LOADING_PHASES[i].at) activeIdx = i;
                }
                if (phaseEl) phaseEl.textContent = LOADING_PHASES[activeIdx].label;

                if (raw < 1) {
                    rafLoading = requestAnimationFrame(tick);
                } else {
                    wrap.classList.add('is-leaving');
                    setTimeout(function () {
                        if (destroyed) return;
                        let createdProject = null;
                        try { createdProject = createFn(); } catch (e) { console.error('[LP.Wizard] createProject', e); }
                        destroy();
                        onComplete(createdProject);
                    }, 180);
                }
            }
            rafLoading = requestAnimationFrame(tick);
        }

        if (screen === 'wizard') renderWizard();
        else renderHub();

        return { destroy: destroy };
    }

    LP.Wizard = {
        renderHub: function (container, opts) {
            return mountExperience(container, Object.assign({ closable: false }, opts || {}));
        },
        open: function (hostContainer, opts) {
            const overlay = el('div', { class: 'lp-wz-overlay-host' });
            hostContainer.appendChild(overlay);
            let ctrl = null;
            const cleanup = function () { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); };
            ctrl = mountExperience(overlay, Object.assign({}, opts || {}, {
                closable: true,
                onClose: function () { cleanup(); if (opts && opts.onClose) opts.onClose(); },
                onComplete: function (project) { cleanup(); if (opts && opts.onComplete) opts.onComplete(project); },
                onOpenTemplates: function () { cleanup(); if (opts && opts.onOpenTemplates) opts.onOpenTemplates(); },
                onOpenImport: function () { cleanup(); if (opts && opts.onOpenImport) opts.onOpenImport(); }
            }));
            return { close: function () { if (ctrl) ctrl.destroy(); cleanup(); } };
        },
        buildCascadeGraph: buildCascadeGraph
    };
})();
