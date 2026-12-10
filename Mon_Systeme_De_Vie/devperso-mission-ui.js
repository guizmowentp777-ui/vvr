/* ==========================================================================
   MY REALITY · MOTEUR INTERACTIF HORIZONTAL FIXE — MISSION DE VIE (3 PHASES · 8 BULLES)
   · Portail d’Accueil immersif (pourquoi ce parcours, 3 phases, promesse d’éveil)
   · Phase I (Bulles 1–3) : Bases 100 % informatives (zéro question)
   · Phase II (Bulles 4–7) : Mode d’Emploi (30s + Visualisation), Page de Garde &
     15 Lois de l’Univers, 3 Cohérences & Magnétisme, Saut Quantique & Mission
   · Phase III (Bulle 8) : Horizon 2045, Éveil Final, Affirmations & Manifeste
   · Barre compacte 46px fixe en haut · Barre My Reality fixe en bas · Clavier ← / →
   ========================================================================== */
(function () {
    'use strict';

    const STORAGE_KEY = 'my_reality_mission_vie_v1';
    const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

    let st = null;
    let activeOverlay = null; // { type: 'explorer'|'law'|'keys24', payload }
    let obsSec = 30;
    let obsRunning = false;
    let obsTimerId = null;
    let hostRef = null;

    function getData() {
        return window.DevPersoMissionData || { id: 'mission-vie-souveraine', levels: [], laws: [], zones: [], valueKeys: [], reminders: [], defaultAffirmations: [] };
    }

    function getArt() {
        return window.DevPersoMissionArt || { lawIcon: () => '', renderPlate: () => '' };
    }

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function todayIso() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function tomorrowIso() {
        const d = new Date();
        d.setDate(d.getDate() + 1);
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function defaultState() {
        return {
            showWelcome: true,
            hasStarted: false,
            currentLevelIdx: 0,
            currentPageIdx: 0,
            completedLevels: {},
            visitedPages: {},
            answers: {},
            quantumOld: { blocages: '', peurs: '', conditionnements: '' },
            quantumNew: { mindset: '', parole: '', alimentation: '', relations: '', perception: '', actions: '' },
            selectedZone: '',
            selectedValueKeys: [],
            customAffirmations: [],
            lastVisit: new Date().toISOString()
        };
    }

    function ensureState() {
        if (st) return st;
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') {
                    st = Object.assign(defaultState(), parsed);
                    if (typeof parsed.showWelcome !== 'boolean') st.showWelcome = true;
                    st.currentPageIdx = Math.max(0, Number(st.currentPageIdx) || 0);
                    st.completedLevels = st.completedLevels || {};
                    st.visitedPages = st.visitedPages || {};
                    st.answers = st.answers || {};
                    st.quantumOld = Object.assign({ blocages: '', peurs: '', conditionnements: '' }, st.quantumOld || {});
                    st.quantumNew = Object.assign({ mindset: '', parole: '', alimentation: '', relations: '', perception: '', actions: '' }, st.quantumNew || {});
                    st.selectedValueKeys = Array.isArray(st.selectedValueKeys) ? st.selectedValueKeys : [];
                    st.customAffirmations = Array.isArray(st.customAffirmations) ? st.customAffirmations : [];
                    return st;
                }
            }
        } catch (e) {}
        st = defaultState();
        return st;
    }

    function saveState() {
        ensureState();
        st.lastVisit = new Date().toISOString();
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (e) {}
    }

    function toast(msg, type) {
        if (typeof window.showToast === 'function') window.showToast(msg, type || 'success');
    }

    function getLiveApp() {
        let live = null;
        try { if (typeof appData !== 'undefined' && appData) live = appData; } catch (e) {}
        if (!live && window.appData) live = window.appData;
        return live;
    }

    function countStats() {
        ensureState();
        const d = getData();
        let totalQ = 0;
        let filledQ = 0;
        d.levels.forEach(lvl => {
            (lvl.questions || []).forEach(q => {
                totalQ++;
                if ((st.answers[q.id] || '').trim()) filledQ++;
            });
        });
        const oldFilled = Object.values(st.quantumOld).filter(v => (v || '').trim()).length;
        const newFilled = Object.values(st.quantumNew).filter(v => (v || '').trim()).length;
        const completedCount = d.levels.filter(l => st.completedLevels[l.id]).length;
        return {
            totalQ,
            filledQ,
            quantumFilled: oldFilled + newFilled,
            completedCount,
            totalLevels: d.levels.length
        };
    }

    function pushAgendaBlock(title, desc, dateIso, timeStr) {
        const liveApp = getLiveApp();
        const targetDate = dateIso || (liveApp && liveApp.currentDate) || todayIso();
        const block = {
            id: Date.now() + Math.floor(Math.random() * 900),
            time: timeStr || '09h00 - 09h30',
            title: title,
            desc: desc || 'Parcours Mission de Vie · My Reality',
            done: false
        };
        if (typeof window.getDayData === 'function') {
            const dayData = window.getDayData(targetDate);
            if (dayData) {
                if (!Array.isArray(dayData.schedule)) dayData.schedule = [];
                dayData.schedule.push(block);
            }
        }
        if (liveApp) {
            if (!Array.isArray(liveApp.schedule)) liveApp.schedule = [];
            if (!liveApp.currentDate || liveApp.currentDate === targetDate) {
                liveApp.schedule.push(block);
            }
        }
        try { if (typeof window.saveToStorage === 'function') window.saveToStorage(); } catch (e) {}
        try { if (typeof window.renderRealityAgenda === 'function') window.renderRealityAgenda(); } catch (e) {}
        try { if (typeof window.renderCockpit === 'function') window.renderCockpit(); } catch (e) {}
        try { if (typeof window.renderExecutionSchedule === 'function') window.renderExecutionSchedule(); } catch (e) {}
        toast(`📅 Ajouté dans ton Agenda (${targetDate}) : ${title}`, 'success');
    }

    function stopObsTimer() {
        obsRunning = false;
        if (obsTimerId) { clearInterval(obsTimerId); obsTimerId = null; }
    }

    function findExplorer(expId) {
        const d = getData();
        for (const lvl of d.levels) {
            const found = (lvl.explorers || []).find(x => x.id === expId);
            if (found) return found;
        }
        return null;
    }

    function resetPageScrolls() {
        document.querySelectorAll('.mv-pane-scroll').forEach(el => { el.scrollTop = 0; });
    }

    /* ======================================================================
       DÉCOUPAGE HORIZONTAL EN PAGES — NOUVEL ORDRE EN 3 PHASES (8 BULLES)
       ====================================================================== */
    function buildFoliosForLevel(lvl) {
        const blocks = lvl.blocks || [];
        const explorers = lvl.explorers || [];
        const questions = lvl.questions || [];

        // BULLE 1 · L'Univers Quantique, Dieu & La Conscience (4 pages — 100 % informatif)
        if (lvl.id === 'lvl1') {
            return [
                { id: 'f1', layout: 'dual', fullBleedDossier: true, label: 'Champ Quantique & Dieu', subtitle: 'Le Cosmos comme un cerveau conscient de lui-même', showHero: true, leftPlate: 'dossier_b1p1_cosmos', blocks: blocks.slice(0, 1), explorers: explorers },
                { id: 'f2', layout: 'dual', fullBleedDossier: true, label: 'La Conscience', subtitle: 'Du cerveau-producteur au cerveau-récepteur', leftPlate: 'dossier_b1p2_conscience', blocks: blocks.slice(1, 2) },
                { id: 'f3', layout: 'dual', fullBleedDossier: true, label: 'Énergie & Fréquence', subtitle: 'Le langage simple de l’univers sans jargon', leftPlate: 'dossier_b1p3_frequence', blocks: blocks.slice(2, 3) },
                { id: 'f4', layout: 'dual', fullBleedDossier: true, label: 'Anesthésie & Microtubules', subtitle: 'Travaux de Stuart Hameroff (texte intégral)', leftPlate: 'dossier_b1p4_microtubules', blocks: blocks.slice(3, 4) }
            ];
        }

        // BULLE 2 · L'Humain, L'Avatar & Le Temps (4 pages — 100 % informatif)
        if (lvl.id === 'lvl2') {
            return [
                { id: 'f1', layout: 'dual', fullBleedDossier: true, label: 'Corps-Véhicule', subtitle: 'Un être spirituel qui vit une expérience humaine', showHero: true, leftPlate: 'dossier_b2p1_vehicule', blocks: blocks.slice(0, 1) },
                { id: 'f2', layout: 'dual', fullBleedDossier: true, label: 'Avatar & Matrice', subtitle: 'Prendre les clés du jeu en reconnectant ton Toi Supérieur', leftPlate: 'dossier_b2p2_avatar', blocks: blocks.slice(1, 2) },
                { id: 'f3', layout: 'dual', fullBleedDossier: true, label: 'Pourquoi sur Terre', subtitle: 'Ressentir les émotions & se découvrir sous une autre forme', leftPlate: 'dossier_b2p3_incarnation', blocks: blocks.slice(2, 3) },
                { id: 'f4', layout: 'dual', fullBleedDossier: true, label: 'Temps & Architecte', subtitle: 'Le retard du présent & Devenir l’Architecte de sa réalité', leftPlate: 'dossier_b2p4_torus', blocks: blocks.slice(3, 4) }
            ];
        }

        // BULLE 3 · Ce Qui Nous a Été Caché & Le Pont Vers la Pratique (3 pages — 100 % informatif)
        if (lvl.id === 'lvl3') {
            return [
                { id: 'f1', layout: 'dual', fullBleedDossier: true, label: 'Dissoudre le Voile', subtitle: 'Pourquoi la prise de conscience dissout le contrôle extérieur', showHero: true, leftPlate: 'dossier_b3p1_voile', blocks: blocks.slice(0, 1) },
                { id: 'f2', layout: 'dual', fullBleedDossier: true, label: 'Dans l’Ombre', subtitle: 'Sortie astrale, champ quantique & paix loin du bruit', leftPlate: 'dossier_b3p2_astral', blocks: blocks.slice(1, 2), explorers: explorers },
                { id: 'f3', layout: 'dual', fullBleedDossier: true, label: 'Ego vs Âme', subtitle: 'Fin des bases & entrée en Phase II (Pratique)', leftPlate: 'dossier_b3p3_ego', blocks: blocks.slice(2, 3) }
            ];
        }

        // BULLE 4 · Mode d'Emploi de l'Âme, Vibrations & Hygiène Énergétique (7 pages — 1re bulle avec exercices + questions !)
        if (lvl.id === 'lvl4') {
            return [
                { id: 'f1', layout: 'dual', fullBleedDossier: true, label: 'L’Observateur', subtitle: 'Loi 1 · Tu n’es pas tes pensées (-80 % d’anxiété)', showHero: true, leftPlate: 'dossier_b4p1_observateur', blocks: blocks.slice(0, 1) },
                { id: 'f2', layout: 'dual', fullBleedDossier: true, label: 'La Métacognition', subtitle: 'Neurosciences : le cortex préfrontal antérieur', leftPlate: 'dossier_b4p2_metacognition', blocks: blocks.slice(1, 2) },
                { id: 'f3', layout: 'dual', label: 'Pratique 30s', subtitle: 'Expérience directe du calme derrière les pensées', leftWidget: 'observer', blocks: blocks.slice(2, 3), explorers: explorers.slice(0, 1) },
                { id: 'f4', layout: 'dual', fullBleedDossier: true, label: 'Loi 2 · Vibrations & 5 Ondes', subtitle: 'Échelle des Vibrations, Taux Vibratoire & Delta · Thêta · Alpha · Bêta · Gamma', leftPlate: 'hawkins_scale_img', blocks: blocks.slice(3, 4) },
                { id: 'f5', layout: 'dual', fullBleedDossier: true, label: 'Vampires & Respect de Soi', subtitle: 'Observer sans absorber & protéger sa paix intérieure', leftPlate: 'dossier_b4p5_vampires', blocks: blocks.slice(4, 5), explorers: explorers.slice(1) },
                { id: 'f6', layout: 'dual', fullBleedDossier: true, label: 'Espace de Vie', subtitle: 'Purifier son énergie · l’extérieur reflète l’intérieur', leftPlate: 'dossier_b4p6_espace', blocks: blocks.slice(5, 6) },
                { id: 'f7', layout: 'wide', label: '1ʳᵉ Introspection', subtitle: 'Tes premières réponses vers ton éveil & ta mission', questions: questions }
            ];
        }

        // BULLE 5 · Les 15 Lois de l'Univers (4 pages — Page de garde dédiée + Table gravée + Harmonie + Introspection)
        if (lvl.id === 'lvl5') {
            return [
                { id: 'f1', layout: 'dual', fullBleedDossier: true, label: 'Page de Garde · 15 Lois', subtitle: 'L’ordre invisible qui gouverne l’univers', showHero: true, isLawsCover: true, leftPlate: 'dossier_b5p1_lois_cover', blocks: blocks.slice(0, 1) },
                { id: 'f2', layout: 'wide', label: 'Table des 15 Lois', subtitle: 'Codex gravé à ouvrir loi par loi', widgets: ['laws'] },
                { id: 'f3', layout: 'dual', fullBleedDossier: true, label: 'Harmonie des Lois', subtitle: 'Les 3 familles cosmiques en résonance', leftPlate: 'dossier_b5p3_harmonie', blocks: blocks.slice(1, 2), rightWidgets: ['laws_families'] },
                { id: 'f4', layout: 'wide', label: 'Introspection · 15 Lois', subtitle: 'Tes lois prioritaires & récupérer ton pouvoir du passé', questions: questions }
            ];
        }

        // BULLE 6 · Les 3 Cohérences, Le Magnétisme & L'Alignement (4 pages — APRÈS les 15 Lois !)
        if (lvl.id === 'lvl6') {
            return [
                { id: 'f1', layout: 'dual', fullBleedDossier: true, label: '3 Cohérences & Merkaba', subtitle: 'Corps · Mental · Esprit (Toi Supérieur)', showHero: true, leftPlate: 'dossier_b6p1_coherences', blocks: blocks.slice(0, 1) },
                { id: 'f2', layout: 'dual', fullBleedDossier: true, label: 'Le Magnétisme', subtitle: 'Cesser de quémander pour attirer naturellement', leftPlate: 'dossier_b6p2_magnetisme', blocks: blocks.slice(1, 2) },
                { id: 'f3', layout: 'dual', fullBleedDossier: true, label: 'Alignement & Source', subtitle: 'Sortir de l’invisibilité & lâcher le micro-contrôle', leftPlate: 'dossier_b6p3_alignement', blocks: blocks.slice(2, 3), explorers: explorers },
                { id: 'f4', layout: 'wide', label: 'Introspection · Cohérences', subtitle: 'Aligner ton champ électromagnétique au quotidien', questions: questions }
            ];
        }

        // BULLE 7 · Saut Quantique, 3 Étapes, Mission de Vie & Action (7 pages)
        if (lvl.id === 'lvl7') {
            return [
                { id: 'f1', layout: 'dual', fullBleedDossier: true, label: 'Mécanique du Saut', subtitle: 'Entrer en phase avec ta nouvelle version', showHero: true, leftPlate: 'dossier_b7p1_saut', blocks: blocks.slice(0, 1) },
                { id: 'f2', layout: 'dual', fullBleedDossier: true, label: 'Apprendre à Créer', subtitle: 'Lâcher l’ego & stabiliser ta nouvelle identité', leftPlate: 'dossier_b7p2_creer', blocks: blocks.slice(1, 2) },
                { id: 'f3', layout: 'dual', fullBleedDossier: true, label: 'Les 3 Étapes', subtitle: 'Rupture · Solitude · Le Grand Bain', leftPlate: 'dossier_b7p3_etapes', blocks: blocks.slice(2, 3) },
                { id: 'f4', layout: 'wide', label: 'Les 2 Feuilles Sacrées', subtitle: 'Atelier du Saut Quantique + Question du Portail', widgets: ['quantum'], questions: questions.slice(0, 1) },
                { id: 'f5', layout: 'dual', fullBleedDossier: true, label: 'Valeur & Répétition', subtitle: 'Création de valeur, inconfort choisi & répétition silencieuse', leftPlate: 'dossier_b7p5_valeur', blocks: blocks.slice(3, 4) },
                { id: 'f6', layout: 'dual', label: '4 Zones & 24 Clés', subtitle: 'Cartographier ta croissance et la valeur humaine de ta mission', leftPlate: 'four_zones_svg', leftWidget: 'keys24', rightWidgets: ['zones'] },
                { id: 'f7', layout: 'wide', label: 'Ta Mission & Agenda', subtitle: 'Formuler ta mission, ton projet prioritaire et ton rituel quotidien', questions: questions.slice(1) }
            ];
        }

        // BULLE 8 · Horizon 2045, Éveil Final & Ton Manifeste (4 pages — Phase III Grand Final !)
        if (lvl.id === 'lvl8') {
            return [
                { id: 'f1', layout: 'dual', fullBleedDossier: true, label: 'L’Horizon 2045', subtitle: 'Accélérationnisme, IA & pourquoi ta mission humaine est vitale', showHero: true, leftPlate: 'dossier_b8p1_2045', blocks: blocks.slice(0, 1), rightQuestions: questions.slice(0, 1) },
                { id: 'f2', layout: 'dual', fullBleedDossier: true, label: 'Éveil Final & Sceau', subtitle: 'Tout ramène à ton propre pouvoir créateur', leftPlate: 'dossier_b8p2_sceau', blocks: blocks.slice(1, 2), rightQuestions: questions.slice(1) },
                { id: 'f3', layout: 'dual', label: 'Affirmations & Mémoire', subtitle: 'Ancrage quotidien & rappels clés en une ligne', leftWidget: 'reminders', rightWidgets: ['affirmations'] },
                { id: 'f4', layout: 'wide', label: 'Ton Manifeste', subtitle: 'Exporter ta Mission de Vie vers Notes & Agenda', widgets: ['export'] }
            ];
        }

        const fallback = [];
        blocks.forEach((b, i) => fallback.push({ id: 'fb' + i, layout: 'dual', label: b.heading, showHero: i === 0, blocks: [b] }));
        if (explorers.length) fallback.push({ id: 'fexp', layout: 'wide', label: 'Approfondir', explorers: explorers });
        if (questions.length) fallback.push({ id: 'fq', layout: 'wide', label: 'Introspection', questions: questions });
        return fallback.length ? fallback : [{ id: 'f0', layout: 'wide', label: lvl.short, showHero: true }];
    }

    // ---------- PORTAIL D'ACCUEIL DU PROGRAMME ----------
    function renderWelcomePortal(stats) {
        const d = getData();
        const curLvl = d.levels[st.currentLevelIdx] || d.levels[0];
        const hasProgress = st.hasStarted || stats.completedCount > 0 || stats.filledQ > 0 || st.currentLevelIdx > 0 || st.currentPageIdx > 0;

        return `
            <div class="mv-spread is-dual is-welcome-spread">
                <!-- GAUCHE : PORTAIL VISUEL & PROMESSE D'ÉVEIL -->
                <div class="mv-pane mv-pane-left mv-pane-scroll">
                    <figure class="mv-welcome-portal-card">
                        <div class="mv-welcome-img-wrap">
                            <img src="./assets/mission/welcome_portal.jpg" alt="Portail d'initiation spirituelle" class="mv-welcome-img" loading="eager">
                            <div class="mv-welcome-vignette"></div>
                            <span class="mv-welcome-kicker">PARCOURS INITIATIQUE · 3 PHASES · 8 BULLES</span>
                        </div>
                        <div class="mv-welcome-hero-body">
                            <h1 class="mv-welcome-title">Comprendre la Spiritualité &amp; Vivre Ton Éveil</h1>
                            <p class="mv-welcome-lead">Un chemin clair, progressif et structuré — conçu pour partir de zéro, comprendre réellement comment fonctionnent l’univers et ta conscience, vivre un véritable éveil spirituel et révéler ta mission de vie.</p>
                            <div class="mv-welcome-cta-row">
                                ${hasProgress ? `
                                    <button type="button" class="mv-btn mv-btn-gold mv-btn-lg" onclick="MissionVieEngine.resumeJourney()">✦ Reprendre · Bulle ${curLvl.num} (${esc(curLvl.short)}) →</button>
                                    <button type="button" class="mv-btn" onclick="MissionVieEngine.startFreshFromBubble1()">Relire depuis la Bulle 1</button>
                                ` : `
                                    <button type="button" class="mv-btn mv-btn-gold mv-btn-lg" onclick="MissionVieEngine.startFreshFromBubble1()">✦ Commencer l’Initiation (Bulle 1) →</button>
                                `}
                            </div>
                        </div>
                    </figure>
                </div>

                <!-- DROITE : FEUILLET PARCHEMIN — POURQUOI & PROGRAMME COMPLET -->
                <div class="mv-pane mv-pane-right mv-pane-scroll">
                    <section class="mv-parchment-folio is-welcome-folio">
                        <div class="mv-folio-corner-orn">✦</div>
                        <span class="mv-reading-eyebrow">BIENVENUE DANS TON SANCTUAIRE D’APPRENTISSAGE</span>
                        <h3 class="mv-reading-heading">Pourquoi tu es ici — et ce que tu vas traverser</h3>
                        <div class="mv-reading-rule"></div>
                        <p class="mv-reading-p is-dropcap">La plupart des gens cherchent leur mission de vie ou la paix intérieure dans le désordre, en sautant des étapes. Ici, chaque page a été ordonnée pour qu’un débutant complet comprenne d’abord les fondations réelles de l’univers, avant de pratiquer, d’intégrer les 15 Lois et de transformer concrètement sa vie.</p>

                        <div class="mv-welcome-phases">
                            <button type="button" class="mv-phase-card" onclick="MissionVieEngine.goToLevel(0)">
                                <span class="mv-phase-roman">PHASE I</span>
                                <div class="mv-phase-body">
                                    <strong>Les Bases (Bulles 1 à 3 · 100 % lecture, zéro question)</strong>
                                    <p>Univers Quantique &amp; Dieu · Conscience &amp; Fréquences · Anesthésie (Stuart Hameroff) · Corps-Véhicule · Le Temps &amp; L’Architecte · Le Voile &amp; Ego vs Âme.</p>
                                </div>
                                <span class="mv-phase-go">→</span>
                            </button>

                            <button type="button" class="mv-phase-card" onclick="MissionVieEngine.goToLevel(3)">
                                <span class="mv-phase-roman">PHASE II</span>
                                <div class="mv-phase-body">
                                    <strong>Pratique, 15 Lois &amp; Mission (Bulles 4 à 7 · Exercices &amp; Questions)</strong>
                                    <p>Mode d’Emploi de l’Âme (30s + Visualisation) · Page de Garde &amp; 15 Lois de l’Univers · 3 Cohérences &amp; Magnétisme · Saut Quantique (2 Feuilles) · Valeur, 4 Zones &amp; Agenda.</p>
                                </div>
                                <span class="mv-phase-go">→</span>
                            </button>

                            <button type="button" class="mv-phase-card" onclick="MissionVieEngine.goToLevel(7)">
                                <span class="mv-phase-roman">PHASE III</span>
                                <div class="mv-phase-body">
                                    <strong>Horizon 2045, Éveil Final &amp; Manifeste (Bulle 8 · Grand Final)</strong>
                                    <p>Basculement 2045 &amp; IA · Sceau de l’Observateur Souverain · Affirmations gravées · Export complet de tes réponses dans Notes &amp; rituel quotidien dans ton Agenda.</p>
                                </div>
                                <span class="mv-phase-go">→</span>
                            </button>
                        </div>

                        <div class="mv-welcome-pillars">
                            <span>✦ Progression pas à pas sans prérequis</span>
                            <span>✦ Reprise multi-jours automatique</span>
                            <span>✦ Schémas sacrés sur chaque étape</span>
                            <span>✦ Export propre vers Notes &amp; Agenda</span>
                        </div>
                    </section>
                </div>
            </div>
        `;
    }

    // ---------- OVERLAY PORTAL (EXPLORATEURS, CODEX 15 LOIS, 24 CLÉS) ----------
    function renderOverlay() {
        let layer = document.getElementById('mvOverlayPortal');
        if (!layer) {
            layer = document.createElement('div');
            layer.id = 'mvOverlayPortal';
            layer.className = 'mv-portal';
            document.body.appendChild(layer);
        }

        if (!activeOverlay) {
            layer.innerHTML = '';
            return;
        }

        const d = getData();
        const art = getArt();

        if (activeOverlay.type === 'explorer') {
            const exp = findExplorer(activeOverlay.payload);
            if (!exp) { layer.innerHTML = ''; return; }
            layer.innerHTML = `
                <div class="mv-modal-backdrop" onclick="if(event.target===this) MissionVieEngine.closeOverlay()">
                    <article class="mv-modal-sheet is-parchment-modal" role="dialog" aria-modal="true">
                        <div class="mv-modal-head">
                            <div>
                                <span class="mv-modal-badge">${esc(exp.badge)}</span>
                                <h3 class="mv-modal-title">${esc(exp.title)}</h3>
                            </div>
                            <button type="button" class="mv-close-btn" onclick="MissionVieEngine.closeOverlay()" aria-label="Fermer">✕</button>
                        </div>
                        <div class="mv-modal-body">
                            ${(exp.sections || []).map(sec => `
                                <section class="mv-exp-sec">
                                    <h4>${esc(sec.h)}</h4>
                                    <p>${esc(sec.p)}</p>
                                </section>
                            `).join('')}
                        </div>
                        <div class="mv-modal-foot">
                            <button type="button" class="mv-btn mv-btn-gold" onclick="MissionVieEngine.closeOverlay()">J’ai intégré · Retour à la page</button>
                        </div>
                    </article>
                </div>
            `;
            return;
        }

        if (activeOverlay.type === 'law') {
            const lawNum = Number(activeOverlay.payload) || 1;
            const law = d.laws.find(l => l.num === lawNum) || d.laws[0];
            if (!law) { layer.innerHTML = ''; return; }
            const prevNum = law.num > 1 ? law.num - 1 : null;
            const nextNum = law.num < d.laws.length ? law.num + 1 : null;
            layer.innerHTML = `
                <div class="mv-modal-backdrop" onclick="if(event.target===this) MissionVieEngine.closeOverlay()">
                    <article class="mv-modal-sheet is-parchment-modal is-law" role="dialog" aria-modal="true">
                        <div class="mv-modal-head">
                            <div class="mv-law-modal-id">
                                <span class="mv-law-modal-emblem">${art.lawIcon(law.num)}</span>
                                <div>
                                    <span class="mv-modal-badge">CODEX UNIVERSEL · LOI ${String(law.num).padStart(2, '0')} / 15</span>
                                    <h3 class="mv-modal-title">${esc(law.title)}</h3>
                                </div>
                            </div>
                            <button type="button" class="mv-close-btn" onclick="MissionVieEngine.closeOverlay()" aria-label="Fermer">✕</button>
                        </div>
                        <div class="mv-modal-body">
                            <div class="mv-law-essence">${esc(law.core)}</div>
                            <section class="mv-exp-sec">
                                <h4>Compréhension approfondie</h4>
                                <p>${esc(law.deep)}</p>
                            </section>
                            <section class="mv-exp-sec is-mission">
                                <h4>Résonance avec ta Mission de Vie</h4>
                                <p>${esc(law.mission)}</p>
                            </section>
                        </div>
                        <div class="mv-modal-foot is-split">
                            <div>
                                ${prevNum ? `<button type="button" class="mv-btn mv-btn-parchment" onclick="MissionVieEngine.openLaw(${prevNum})">← Loi ${String(prevNum).padStart(2, '0')}</button>` : ''}
                            </div>
                            <div style="display:flex;gap:8px;">
                                ${nextNum ? `<button type="button" class="mv-btn mv-btn-gold" onclick="MissionVieEngine.openLaw(${nextNum})">Loi ${String(nextNum).padStart(2, '0')} →</button>`
                                    : `<button type="button" class="mv-btn mv-btn-gold" onclick="MissionVieEngine.closeOverlay()">Fermer le Codex</button>`}
                            </div>
                        </div>
                    </article>
                </div>
            `;
            return;
        }

        if (activeOverlay.type === 'keys24') {
            layer.innerHTML = `
                <div class="mv-modal-backdrop" onclick="if(event.target===this) MissionVieEngine.closeOverlay()">
                    <article class="mv-modal-sheet is-parchment-modal is-wide" role="dialog" aria-modal="true">
                        <div class="mv-modal-head">
                            <div>
                                <span class="mv-modal-badge">PSYCHOLOGIE DE LA VALEUR · 24 LEVIERS</span>
                                <h3 class="mv-modal-title">Les 24 Clés de la Valeur Humaine</h3>
                            </div>
                            <button type="button" class="mv-close-btn" onclick="MissionVieEngine.closeOverlay()" aria-label="Fermer">✕</button>
                        </div>
                        <div class="mv-modal-body">
                            <p class="mv-modal-intro">Clique sur les <strong>1 à 3 clés</strong> qui correspondent le mieux à la valeur que tu souhaites apporter au monde à travers ta mission et tes projets. Tes choix seront automatiquement sauvegardés et inclus dans ta page Notes.</p>
                            <div class="mv-keys24-grid">
                                ${d.valueKeys.map(k => {
                                    const active = st.selectedValueKeys.includes(k.num);
                                    return `
                                        <button type="button" class="mv-key24-chip ${active ? 'is-selected' : ''}" onclick="MissionVieEngine.toggleValueKey(${k.num})">
                                            <span class="mv-key24-num">${String(k.num).padStart(2, '0')}</span>
                                            <span class="mv-key24-text"><strong>${esc(k.offer)}</strong><em>${esc(k.target)}</em></span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                        <div class="mv-modal-foot is-split">
                            <span class="mv-foot-meta">${st.selectedValueKeys.length} clé(s) sélectionnée(s)</span>
                            <button type="button" class="mv-btn mv-btn-gold" onclick="MissionVieEngine.closeOverlay()">Valider ma sélection</button>
                        </div>
                    </article>
                </div>
            `;
        }
    }

    // ---------- INTERACTIVE WIDGETS ----------
    function renderObserverTimerWidget() {
        const pct = Math.round(((30 - obsSec) / 30) * 100);
        return `
            <section class="mv-widget-card is-obsidian-sanctuary">
                <div class="mv-widget-head">
                    <div>
                        <span class="mv-widget-eyebrow">PRATIQUE GUIDÉE EN DIRECT · 30 SECONDES</span>
                        <h4>Expérimenter l’Observateur maintenant</h4>
                    </div>
                    <div class="mv-obs-clock" id="mvObsClock">${obsSec}s</div>
                </div>
                <p class="mv-widget-desc">Pendant 30 secondes, respire calmement et observe chaque pensée qui traverse ton esprit comme un nuage passant dans le ciel. Ne la juge pas, ne la suis pas. Demande-toi silencieusement : <em>« Qui est en train de regarder ? »</em></p>
                <div class="mv-obs-bar-track"><div class="mv-obs-bar-fill" id="mvObsBar" style="width:${pct}%"></div></div>
                <div class="mv-widget-actions">
                    <button type="button" class="mv-btn mv-btn-gold" onclick="MissionVieEngine.toggleObserverTimer()">${obsRunning ? '⏸ Pause' : (obsSec === 0 ? '↺ Recommencer (30s)' : '▶ Lancer les 30 secondes')}</button>
                    <button type="button" class="mv-btn" onclick="MissionVieEngine.resetObserverTimer()">Réinitialiser</button>
                </div>
            </section>
        `;
    }

    function renderFifteenLawsWidget() {
        const d = getData();
        const art = getArt();
        return `
            <section class="mv-parchment-tablet">
                <div class="mv-tablet-header">
                    <span class="mv-tablet-ornament">✦</span>
                    <h2 class="mv-tablet-title">LES 15 LOIS SPIRITUELLES</h2>
                    <p class="mv-tablet-sub">Clique sur n’importe quelle loi gravée pour ouvrir son feuillet complet</p>
                </div>
                <div class="mv-codex-grid is-horizontal-3">
                    ${d.laws.map(law => `
                        <button type="button" class="mv-law-card" onclick="MissionVieEngine.openLaw(${law.num})">
                            <div class="mv-law-icon-box">${art.lawIcon(law.num)}</div>
                            <div class="mv-law-body">
                                <div class="mv-law-top">
                                    <span class="mv-law-num">${String(law.num).padStart(2, '0')}.</span>
                                    <h4 class="mv-law-title">${esc(law.title)}</h4>
                                </div>
                                <p class="mv-law-core">${esc(law.core)}</p>
                            </div>
                        </button>
                    `).join('')}
                </div>
            </section>
        `;
    }

    function renderLawsFamiliesWidget() {
        const d = getData();
        const groups = [
            { roman: 'I', name: 'Origine, Vibration & Attraction', range: [1, 5], desc: 'Comment l’invisible s’accorde à ton énergie intérieure.' },
            { roman: 'II', name: 'Alchimie, Équilibre & Polarité', range: [6, 10], desc: 'Comment transformer chaque contraste en force.' },
            { roman: 'III', name: 'Rythme, Croissance & Intention', range: [11, 15], desc: 'Comment accompagner les cycles et manifester ta destinée.' }
        ];
        return `
            <div class="mv-families-stack">
                ${groups.map(g => {
                    const subset = d.laws.filter(l => l.num >= g.range[0] && l.num <= g.range[1]);
                    return `
                        <div class="mv-family-block">
                            <div class="mv-family-head">
                                <span class="mv-family-roman">${g.roman}</span>
                                <div>
                                    <h4>${esc(g.name)}</h4>
                                    <p>${esc(g.desc)}</p>
                                </div>
                            </div>
                            <div class="mv-family-chips">
                                ${subset.map(l => `<button type="button" class="mv-family-chip" onclick="MissionVieEngine.openLaw(${l.num})"><span>${String(l.num).padStart(2, '0')}</span> ${esc(l.title)}</button>`).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    function renderQuantumSheetsWidget() {
        const o = st.quantumOld;
        const n = st.quantumNew;
        return `
            <div class="mv-quantum-horizontal-grid">
                <div class="mv-sheet is-old">
                    <div class="mv-sheet-head">
                        <span class="mv-sheet-tag">FEUILLE I · À DÉPOSER</span>
                        <h5>L’Ancienne Version de Toi-Même</h5>
                        <p>Blocages, peurs et conditionnements dont tu te libères.</p>
                    </div>
                    <div class="mv-q-field">
                        <label>Mes blocages & schémas répétitifs</label>
                        <textarea rows="2" class="mv-textarea" oninput="MissionVieEngine.setQuantum('old','blocages',this.value)" placeholder="Procrastination, dispersion, doute chronique…">${esc(o.blocages)}</textarea>
                    </div>
                    <div class="mv-q-field">
                        <label>Mes peurs principales</label>
                        <textarea rows="2" class="mv-textarea" oninput="MissionVieEngine.setQuantum('old','peurs',this.value)" placeholder="Peur du regard des autres, peur d’échouer, peur du manque…">${esc(o.peurs)}</textarea>
                    </div>
                    <div class="mv-q-field">
                        <label>Mes conditionnements & habitudes à stopper</label>
                        <textarea rows="2" class="mv-textarea" oninput="MissionVieEngine.setQuantum('old','conditionnements',this.value)" placeholder="Scroler le matin, chercher la validation, repousser…">${esc(o.conditionnements)}</textarea>
                    </div>
                </div>

                <div class="mv-sheet is-new">
                    <div class="mv-sheet-head">
                        <span class="mv-sheet-tag is-gold">FEUILLE II · À INCARNER</span>
                        <h5>La Nouvelle Version de Toi-Même</h5>
                        <p>L’identité claire qui vit déjà dans ta plus haute timeline.</p>
                    </div>
                    <div class="mv-q-field">
                        <label>Ses pensées & son mindset</label>
                        <textarea rows="2" class="mv-textarea is-parchment-input" oninput="MissionVieEngine.setQuantum('new','mindset',this.value)" placeholder="Calme, certitude, clarté, foi active…">${esc(n.mindset)}</textarea>
                    </div>
                    <div class="mv-q-field">
                        <label>Sa façon de parler & sa posture</label>
                        <textarea rows="2" class="mv-textarea is-parchment-input" oninput="MissionVieEngine.setQuantum('new','parole',this.value)" placeholder="Parole posée, sincère, sans besoin de convaincre…">${esc(n.parole)}</textarea>
                    </div>
                    <div class="mv-q-field">
                        <label>Son corps, alimentation & relations</label>
                        <textarea rows="2" class="mv-textarea is-parchment-input" oninput="MissionVieEngine.setQuantum('new','alimentation',this.value)" placeholder="Alimentation vivante, sport, entourage sain…">${esc(n.alimentation)}</textarea>
                    </div>
                    <div class="mv-q-field">
                        <label>Sa perception & ses actions quotidiennes</label>
                        <textarea rows="2" class="mv-textarea is-parchment-input" oninput="MissionVieEngine.setQuantum('new','actions',this.value)" placeholder="Voit des opportunités, agit avec constance silencieuse…">${esc(n.actions)}</textarea>
                    </div>
                </div>
            </div>
        `;
    }

    function renderGrowthZonesWidget() {
        const d = getData();
        const activeId = st.selectedZone || 'apprentissage';
        const cur = d.zones.find(z => z.id === activeId) || d.zones[0];
        return `
            <section class="mv-parchment-folio">
                <span class="mv-reading-eyebrow">CARTE INTERACTIVE · LES 4 ZONES DE CROISSANCE</span>
                <h3 class="mv-reading-heading">La croissance n’est pas confortable — et c’est le but</h3>
                <div class="mv-zones-tabs">
                    ${d.zones.map(z => `
                        <button type="button" class="mv-zone-pill ${activeId === z.id ? 'is-active' : ''}" onclick="MissionVieEngine.selectZone('${z.id}')">
                            <span>${z.num}</span><strong>${esc(z.title)}</strong>
                        </button>
                    `).join('')}
                </div>
                <div class="mv-zone-panel">
                    <div class="mv-zone-panel-top">
                        <h5>${esc(cur.title)}</h5>
                        <span class="mv-zone-badge">${esc(cur.badge)}</span>
                    </div>
                    <p class="mv-zone-sum">${esc(cur.summary)}</p>
                    <ul class="mv-zone-list">
                        ${cur.points.map(pt => `<li>${esc(pt)}</li>`).join('')}
                    </ul>
                    <div class="mv-zone-next"><strong>Clé de passage :</strong> ${esc(cur.nextStep)}</div>
                </div>
            </section>
        `;
    }

    function renderValueKeysLauncher() {
        const d = getData();
        const chosen = d.valueKeys.filter(k => st.selectedValueKeys.includes(k.num));
        return `
            <section class="mv-explorer-card is-accent" onclick="MissionVieEngine.openKeys24()">
                <div class="mv-explorer-main">
                    <span class="mv-explorer-badge">OUTIL PROJET · 24 LEVIERS</span>
                    <h4>Explorateur des 24 Clés de la Valeur Humaine</h4>
                    <p>Sélectionne les 1 à 3 besoins humains que ta mission sert concrètement.</p>
                    ${chosen.length ? `
                        <div class="mv-chosen-keys">
                            ${chosen.map(k => `<span class="mv-chosen-pill">#${k.num} ${esc(k.offer)} ${esc(k.target)}</span>`).join('')}
                        </div>
                    ` : ''}
                </div>
                <span class="mv-explorer-cta">Ouvrir (${chosen.length}/24) →</span>
            </section>
        `;
    }

    function renderAffirmationsWidget() {
        const d = getData();
        const allAffs = d.defaultAffirmations.concat(st.customAffirmations || []);
        return `
            <section class="mv-parchment-folio">
                <span class="mv-reading-eyebrow">ANCRAGE QUOTIDIEN · NOUVELLE NORMALITÉ</span>
                <h3 class="mv-reading-heading">Tes Affirmations Gravées</h3>
                <div class="mv-aff-list">
                    ${allAffs.map((txt, idx) => `
                        <div class="mv-aff-item">
                            <span>« ${esc(txt)} »</span>
                            ${idx >= d.defaultAffirmations.length ? `<button type="button" class="mv-aff-del" onclick="MissionVieEngine.removeAffirmation(${idx - d.defaultAffirmations.length})" title="Retirer">✕</button>` : ''}
                        </div>
                    `).join('')}
                </div>
                <div class="mv-aff-add">
                    <input id="mvNewAffInput" type="text" class="mv-input" placeholder="Ajouter ton affirmation personnelle…" onkeydown="if(event.key==='Enter') MissionVieEngine.addAffirmation()">
                    <button type="button" class="mv-btn mv-btn-parchment" onclick="MissionVieEngine.addAffirmation()">+ Ajouter</button>
                </div>
            </section>
        `;
    }

    function renderRemindersWidget() {
        const d = getData();
        return `
            <section class="mv-widget-card is-obsidian-sanctuary">
                <span class="mv-widget-eyebrow">AIDE-MÉMOIRE INSTANTANÉ · EN UNE LIGNE</span>
                <h4 style="margin:4px 0 12px;">Ce que tu as appris — à relire dès que le doute arrive</h4>
                <ol class="mv-reminders-list">
                    ${d.reminders.map(r => `<li>${esc(r)}</li>`).join('')}
                </ol>
            </section>
        `;
    }

    function renderExportSanctuaryWidget() {
        const stats = countStats();
        return `
            <section class="mv-export-sanctuary">
                <div class="mv-export-seal">✦</div>
                <div class="mv-export-info">
                    <span class="mv-widget-eyebrow">TON MANIFESTE PERSONNEL</span>
                    <h4>Enregistrer ton Parcours &amp; ta Mission de Vie dans Notes</h4>
                    <p>Seules <strong>tes réponses complétées</strong> (${stats.filledQ}/${stats.totalQ} questions), tes <strong>Feuilles du Saut Quantique</strong> (${stats.quantumFilled} champs remplis), ta zone actuelle et tes clés de valeur choisies seront rassemblées dans une page structurée dans <strong>Notes</strong>, prête à guider tes projets et ton Agenda.</p>
                </div>
                <div class="mv-export-actions">
                    <button type="button" class="mv-btn mv-btn-gold mv-btn-lg" onclick="MissionVieEngine.exportToNotes()">✨ Enregistrer ma Mission de Vie dans Notes</button>
                    <button type="button" class="mv-btn" onclick="MissionVieEngine.scheduleDailyMission()">📅 Ajouter mon rituel quotidien dans l’Agenda</button>
                </div>
            </section>
        `;
    }

    function renderWidgetByKey(key) {
        if (key === 'observer') return renderObserverTimerWidget();
        if (key === 'laws') return renderFifteenLawsWidget();
        if (key === 'laws_families') return renderLawsFamiliesWidget();
        if (key === 'quantum') return renderQuantumSheetsWidget();
        if (key === 'zones') return renderGrowthZonesWidget();
        if (key === 'keys24') return renderValueKeysLauncher();
        if (key === 'affirmations') return renderAffirmationsWidget();
        if (key === 'reminders') return renderRemindersWidget();
        if (key === 'export') return renderExportSanctuaryWidget();
        return '';
    }

    function renderQuestionsBlock(questions, compact) {
        if (!questions || !questions.length) return '';
        const gridClass = compact ? 'mv-qa-list' : (questions.length >= 2 ? 'mv-qa-horizontal-grid' : 'mv-qa-list');
        return `
            <section class="mv-qa-section ${compact ? 'is-compact' : ''}">
                <div class="mv-qa-head">
                    <span class="mv-widget-eyebrow">INTROSPECTION · SAUVEGARDE AUTO &amp; EXPORT NOTES</span>
                    <h3>Approprie-toi cette bulle</h3>
                    <p>Écris avec sincérité : seules tes réponses complétées rejoindront ton manifeste dans Notes.</p>
                </div>
                <div class="${gridClass}">
                    ${questions.map(q => `
                        <div class="mv-qa-card">
                            <span class="mv-qa-label">${esc(q.label)}</span>
                            <label class="mv-qa-prompt" for="mvQ_${esc(q.id)}">${esc(q.prompt)}</label>
                            <textarea id="mvQ_${esc(q.id)}" rows="${compact ? 3 : 3}" class="mv-textarea is-parchment-input"
                                placeholder="${esc(q.placeholder || 'Écris ta réponse ici…')}"
                                oninput="MissionVieEngine.setAnswer('${esc(q.id)}', this.value)">${esc(st.answers[q.id] || '')}</textarea>
                            ${q.canScheduleAgenda ? `
                                <div class="mv-qa-foot">
                                    <button type="button" class="mv-btn mv-btn-parchment mv-btn-sm" onclick="MissionVieEngine.scheduleDailyMission()">📅 Inscrire ce rituel dans mon Agenda</button>
                                </div>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    }

    function renderReadingBlocks(blocks, isLawsCover) {
        if (!blocks || !blocks.length) return '';
        return blocks.map(b => `
            <section class="mv-parchment-folio ${isLawsCover ? 'is-laws-cover-folio' : ''}">
                <div class="mv-folio-corner-orn">✦</div>
                <span class="mv-reading-eyebrow">${esc(b.eyebrow)}</span>
                <h3 class="mv-reading-heading">${esc(b.heading)}</h3>
                <div class="mv-reading-rule"></div>
                ${(b.paragraphs || []).map((p, pi) => `<p class="mv-reading-p ${pi === 0 ? 'is-dropcap' : ''}">${esc(p)}</p>`).join('')}
                ${isLawsCover ? `
                    <div class="mv-cover-cta-box">
                        <div class="mv-cover-mini-stats">
                            <span>✦ 15 Lois Gravées</span>
                            <span>✦ 3 Familles Cosmiques</span>
                            <span>✦ Résonance Mission de Vie</span>
                        </div>
                        <button type="button" class="mv-btn mv-btn-gold" onclick="MissionVieEngine.nextFolio()">✦ Ouvrir la Table Gravée des 15 Lois →</button>
                    </div>
                ` : ''}
            </section>
        `).join('');
    }

    function renderExplorers(explorers) {
        if (!explorers || !explorers.length) return '';
        return `
            <div class="mv-explorers-group">
                <div class="mv-group-label">Feuillets d’approfondissement (ouvre au clic)</div>
                ${explorers.map(exp => `
                    <button type="button" class="mv-explorer-card" onclick="MissionVieEngine.openExplorer('${esc(exp.id)}')">
                        <div class="mv-explorer-main">
                            <span class="mv-explorer-badge">${esc(exp.badge)}</span>
                            <h4>${esc(exp.title)}</h4>
                            <p>${esc(exp.preview)}</p>
                        </div>
                        <span class="mv-explorer-cta">Ouvrir →</span>
                    </button>
                `).join('')}
            </div>
        `;
    }

    // ---------- MAIN FIXED HORIZONTAL RENDERER ----------
    function render(host) {
        ensureState();
        if (host) hostRef = host;
        const mount = hostRef || document.getElementById('devPersoProgramsMount');
        if (!mount) return;

        const d = getData();
        const art = getArt();
        const levels = d.levels || [];
        const lvlIdx = Math.max(0, Math.min(levels.length - 1, Number(st.currentLevelIdx) || 0));
        const lvl = levels[lvlIdx];
        const folios = buildFoliosForLevel(lvl);
        const pageIdx = Math.max(0, Math.min(folios.length - 1, Number(st.currentPageIdx) || 0));
        st.currentLevelIdx = lvlIdx;
        st.currentPageIdx = pageIdx;
        const onWelcome = !!st.showWelcome;
        if (!onWelcome) st.visitedPages[lvl.id + ':' + pageIdx] = true;

        const folio = folios[pageIdx];
        const stats = countStats();
        const isDone = !!st.completedLevels[lvl.id];
        const isLastFolioInBubble = pageIdx === folios.length - 1;
        const nextLvl = lvlIdx < levels.length - 1 ? levels[lvlIdx + 1] : null;
        const prevLvl = lvlIdx > 0 ? levels[lvlIdx - 1] : null;
        const hasPrev = !onWelcome && (pageIdx > 0 || lvlIdx > 0);
        const hasNext = onWelcome || !isLastFolioInBubble || !!nextLvl;
        const progressPct = Math.round((stats.completedCount / Math.max(1, stats.totalLevels)) * 100);
        const activeZone = st.selectedZone || 'apprentissage';
        const isFullDossier = !onWelcome && folio.layout === 'dual' && !!folio.fullBleedDossier;

        let stageHtml = '';
        if (onWelcome) {
            stageHtml = renderWelcomePortal(stats);
        } else if (isFullDossier) {
            stageHtml = `
                <div class="mv-spread is-dual is-full-dossier">
                    <div class="mv-pane mv-pane-left is-dossier-only">
                        ${folio.leftPlate ? art.renderPlate(folio.leftPlate, { activeZone: activeZone }) : ''}
                    </div>

                    <div class="mv-pane mv-pane-right mv-pane-scroll is-edge-parchment">
                        ${folio.showHero ? `
                            <div class="mv-inline-chapter-head">
                                <div class="mv-ich-meta">
                                    <span>${esc(lvl.phase || ('BULLE ' + (ROMAN[lvlIdx] || lvl.num)))} · ${esc(lvl.duration)}</span>
                                    ${isDone ? '<span class="mv-ich-done">✓ Intégrée</span>' : ''}
                                </div>
                                <h1 class="mv-ich-title">${esc(lvl.title)}</h1>
                                <p class="mv-ich-epigraph">${esc(lvl.epigraph)}</p>
                            </div>
                        ` : ''}
                        ${renderReadingBlocks(folio.blocks, !!folio.isLawsCover)}
                        ${(folio.rightWidgets || []).length ? `<div class="mv-edge-extra">${(folio.rightWidgets || []).map(w => renderWidgetByKey(w)).join('')}</div>` : ''}
                        ${(folio.explorers || []).length ? `<div class="mv-edge-extra">${renderExplorers(folio.explorers)}</div>` : ''}
                        ${(folio.rightQuestions || []).length ? `<div class="mv-edge-extra">${renderQuestionsBlock(folio.rightQuestions, true)}</div>` : ''}
                    </div>
                </div>
            `;
        } else if (folio.layout === 'dual') {
            stageHtml = `
                <div class="mv-spread is-dual">
                    <div class="mv-pane mv-pane-left mv-pane-scroll">
                        ${folio.showHero ? `
                            <div class="mv-hero is-compact">
                                <div class="mv-hero-top">
                                    <span class="mv-hero-kicker">${esc(lvl.phase || ('BULLE ' + (ROMAN[lvlIdx] || lvl.num)))} · ${esc(lvl.duration)}</span>
                                    ${isDone ? '<span class="mv-done-badge">✓ Intégrée</span>' : ''}
                                </div>
                                <h1 class="mv-hero-title">${esc(lvl.title)}</h1>
                                <blockquote class="mv-epigraph">${esc(lvl.epigraph)}</blockquote>
                            </div>
                        ` : `
                            <div class="mv-folio-minihead">
                                <span class="mv-minihead-kicker">BULLE ${ROMAN[lvlIdx] || lvl.num} · ${esc(lvl.short)} · PAGE ${pageIdx + 1}/${folios.length}</span>
                                <h2 class="mv-minihead-title">${esc(folio.label)}</h2>
                                ${folio.subtitle ? `<p class="mv-minihead-sub">${esc(folio.subtitle)}</p>` : ''}
                            </div>
                        `}
                        ${folio.leftPlate ? art.renderPlate(folio.leftPlate, { activeZone: activeZone }) : ''}
                        ${folio.leftPlate2 ? art.renderPlate(folio.leftPlate2, { activeZone: activeZone }) : ''}
                        ${folio.leftWidget ? renderWidgetByKey(folio.leftWidget) : ''}
                        ${folio.leftVerse ? `<div class="mv-verse-band"><span class="mv-verse-star">✦</span><p>${esc(folio.leftVerse)}</p></div>` : ''}
                    </div>

                    <div class="mv-pane mv-pane-right mv-pane-scroll">
                        ${renderReadingBlocks(folio.blocks, !!folio.isLawsCover)}
                        ${(folio.rightWidgets || []).map(w => renderWidgetByKey(w)).join('')}
                        ${folio.rightVerse ? `<div class="mv-verse-band"><span class="mv-verse-star">✦</span><p>${esc(folio.rightVerse)}</p></div>` : ''}
                        ${renderExplorers(folio.explorers)}
                        ${renderQuestionsBlock(folio.rightQuestions, true)}
                    </div>
                </div>
            `;
        } else {
            stageHtml = `
                <div class="mv-spread is-wide">
                    <div class="mv-pane mv-pane-full mv-pane-scroll">
                        ${folio.showHero ? `
                            <div class="mv-hero is-compact">
                                <span class="mv-hero-kicker">${esc(lvl.phase || '')} · ${esc(lvl.duration)}</span>
                                <h1 class="mv-hero-title">${esc(lvl.title)}</h1>
                                <blockquote class="mv-epigraph">${esc(lvl.epigraph)}</blockquote>
                            </div>
                        ` : ''}
                        ${(folio.widgets || []).map(w => renderWidgetByKey(w)).join('')}
                        ${renderReadingBlocks(folio.blocks, false)}
                        ${renderExplorers(folio.explorers)}
                        ${renderQuestionsBlock(folio.questions, false)}
                    </div>
                </div>
            `;
        }

        mount.innerHTML = `
            <div class="mv-shell is-fixed-horizontal">
                <!-- SCÈNE CENTRALE HORIZONTALE FIXE (PLEINE HAUTEUR) + FLÈCHES ‹ / › -->
                <div class="mv-stage-viewport ${isFullDossier ? 'is-full-dossier' : ''}">
                    <button type="button" class="mv-side-arrow is-prev" onclick="MissionVieEngine.prevFolio()" ${hasPrev ? '' : 'disabled'} title="Page précédente (←)" aria-label="Page précédente">‹</button>
                    <div class="mv-stage-book">
                        ${stageHtml}
                    </div>
                    <button type="button" class="mv-side-arrow is-next" onclick="MissionVieEngine.nextFolio()" ${hasNext ? '' : 'disabled'} title="${onWelcome ? 'Commencer le parcours' : 'Page suivante (→)'}" aria-label="Page suivante">›</button>
                </div>

                <!-- BARRE UNIQUE COMPACTE FIXE EN HAUT (46PX — TOUT COMPACTÉ SUR UNE SEULE LIGNE) -->
                <div class="mv-fixed-bottom" role="navigation" aria-label="Navigation du parcours Mission de Vie">
                    <div class="mv-dock-progress"><div class="mv-dock-progress-fill" style="width:${progressPct}%"></div></div>

                    <!-- GAUCHE : RETOUR PROGRAMMES + ACCUEIL PORTAIL + PAGE PRÉCÉDENTE -->
                    <div class="mv-dock-left">
                        <button type="button" class="mv-dock-pill mv-tip" data-tip="Retour à la bibliothèque des Programmes" onclick="MissionVieEngine.exitToHub()">← Prog.</button>
                        <button type="button" class="mv-dock-ico ${onWelcome ? 'is-welcome-active' : ''} mv-tip" data-tip="Page d’accueil & présentation du parcours" onclick="MissionVieEngine.openWelcome()">✦</button>
                        <button type="button" class="mv-dock-ico mv-tip" data-tip="${pageIdx > 0 ? 'Page précédente' : (prevLvl ? 'Bulle ' + prevLvl.num + ' · ' + esc(prevLvl.short) : 'Début')}" onclick="MissionVieEngine.prevFolio()" ${hasPrev ? '' : 'disabled'}>‹</button>
                    </div>

                    <!-- CENTRE : LES 8 BULLES (1→8) + LES PAGES DE LA BULLE ACTIVE -->
                    <div class="mv-dock-center">
                        <div class="mv-dock-bubbles" role="tablist" aria-label="Les 8 bulles">
                            ${levels.map((l, i) => {
                                const done = !!st.completedLevels[l.id];
                                const active = !onWelcome && i === lvlIdx;
                                const lFolios = buildFoliosForLevel(l);
                                return `
                                    <button type="button"
                                        class="mv-dbubble ${active ? 'is-active' : ''} ${done ? 'is-done' : ''} mv-tip"
                                        data-tip="Bulle ${l.num} · ${esc(l.short)} (${lFolios.length} pages · ${esc(l.phase || '')})"
                                        onclick="MissionVieEngine.goToLevel(${i})">
                                        <span class="mv-dbubble-num">${done ? '✓' : l.num}</span>
                                        ${active ? `<span class="mv-dbubble-name">${esc(l.short)}</span>` : ''}
                                    </button>
                                `;
                            }).join('')}
                        </div>

                        <span class="mv-dock-sep" aria-hidden="true"></span>

                        ${onWelcome ? `
                            <div class="mv-dock-pages">
                                <span class="mv-dock-curpage is-welcome-tag">Portail d’Initiation · 3 Phases · 8 Bulles</span>
                            </div>
                        ` : `
                            <div class="mv-dock-pages" aria-label="Pages de cette bulle">
                                ${folios.map((f, fi) => {
                                    const fActive = fi === pageIdx;
                                    const fVisited = !!st.visitedPages[lvl.id + ':' + fi];
                                    return `
                                        <button type="button"
                                            class="mv-dpage ${fActive ? 'is-active' : ''} ${fVisited ? 'is-visited' : ''} mv-tip"
                                            data-tip="Page ${fi + 1}/${folios.length} · ${esc(f.label)}"
                                            onclick="MissionVieEngine.goToFolio(${lvlIdx}, ${fi})">${fi + 1}</button>
                                    `;
                                }).join('')}
                                <span class="mv-dock-curpage" title="${esc(folio.label)}">${esc(folio.label)}</span>
                            </div>
                        `}
                    </div>

                    <!-- DROITE : STATS + AGENDA + NOTES + SUIVANT / BULLE SUIVANTE -->
                    <div class="mv-dock-right">
                        <span class="mv-dock-stat mv-tip" data-tip="${stats.completedCount}/${stats.totalLevels} bulles intégrées · ${stats.filledQ}/${stats.totalQ} réponses">${stats.completedCount}/${stats.totalLevels} · ${stats.filledQ}/${stats.totalQ}</span>
                        <button type="button" class="mv-dock-pill mv-tip" data-tip="Planifier la suite demain dans ton Agenda" onclick="MissionVieEngine.scheduleNextSession()">📅 Demain</button>
                        <button type="button" class="mv-dock-pill is-gold-soft mv-tip" data-tip="Exporter tes réponses dans Notes" onclick="MissionVieEngine.exportToNotes()">📝 Notes</button>
                        ${onWelcome ? `
                            <button type="button" class="mv-dock-pill is-gold mv-tip" data-tip="Entrer dans le parcours" onclick="MissionVieEngine.resumeJourney()">Commencer →</button>
                        ` : (!isLastFolioInBubble ? `
                            <button type="button" class="mv-dock-pill is-gold mv-tip" data-tip="Page suivante · ${esc(folios[pageIdx + 1].label)}" onclick="MissionVieEngine.nextFolio()">Suivant →</button>
                        ` : (nextLvl ? `
                            <button type="button" class="mv-dock-ico ${isDone ? 'is-done' : ''} mv-tip" data-tip="${isDone ? 'Bulle intégrée' : 'Marquer cette bulle intégrée'}" onclick="MissionVieEngine.toggleComplete('${lvl.id}')">✓</button>
                            <button type="button" class="mv-dock-pill is-gold mv-btn-next-bubble mv-tip" data-tip="Valider et passer à la Bulle ${nextLvl.num} · ${esc(nextLvl.short)}" onclick="MissionVieEngine.completeAndNext(${lvlIdx})">✦ Bulle ${nextLvl.num} →</button>
                        ` : `
                            <button type="button" class="mv-dock-ico ${isDone ? 'is-done' : ''} mv-tip" data-tip="${isDone ? 'Parcours accompli' : 'Sceller le parcours'}" onclick="MissionVieEngine.toggleComplete('${lvl.id}')">✓</button>
                            <button type="button" class="mv-dock-pill is-gold mv-tip" data-tip="Enregistrer toute ta Mission de Vie dans Notes" onclick="MissionVieEngine.exportToNotes()">✨ Enregistrer</button>
                        `))}
                    </div>
                </div>
            </div>
        `;
        renderOverlay();
    }

    // ---------- PUBLIC API ----------
    window.MissionVieEngine = {
        getSummaryStats: countStats,
        render: render,
        exitToHub: function () {
            stopObsTimer();
            activeOverlay = null;
            renderOverlay();
            if (window.DevPerso && typeof window.DevPerso.closeProgram === 'function') {
                window.DevPerso.closeProgram();
            }
        },
        openWelcome: function () {
            ensureState();
            stopObsTimer();
            st.showWelcome = true;
            saveState();
            render();
            resetPageScrolls();
        },
        startFreshFromBubble1: function () {
            ensureState();
            stopObsTimer();
            st.showWelcome = false;
            st.hasStarted = true;
            st.currentLevelIdx = 0;
            st.currentPageIdx = 0;
            saveState();
            render();
            resetPageScrolls();
        },
        resumeJourney: function () {
            ensureState();
            stopObsTimer();
            st.showWelcome = false;
            st.hasStarted = true;
            saveState();
            render();
            resetPageScrolls();
        },
        goToLevel: function (i) {
            ensureState();
            stopObsTimer();
            st.showWelcome = false;
            st.hasStarted = true;
            st.currentLevelIdx = Math.max(0, Number(i) || 0);
            st.currentPageIdx = 0;
            saveState();
            render();
            resetPageScrolls();
        },
        goToFolio: function (lvlIdx, pageIdx) {
            ensureState();
            stopObsTimer();
            st.showWelcome = false;
            st.hasStarted = true;
            st.currentLevelIdx = Math.max(0, Number(lvlIdx) || 0);
            st.currentPageIdx = Math.max(0, Number(pageIdx) || 0);
            saveState();
            render();
            resetPageScrolls();
        },
        nextFolio: function () {
            ensureState();
            if (st.showWelcome) {
                this.resumeJourney();
                return;
            }
            const d = getData();
            const lvl = d.levels[st.currentLevelIdx];
            if (!lvl) return;
            const folios = buildFoliosForLevel(lvl);
            if (st.currentPageIdx < folios.length - 1) {
                st.currentPageIdx++;
                saveState();
                render();
                resetPageScrolls();
            } else if (st.currentLevelIdx < d.levels.length - 1) {
                this.completeAndNext(st.currentLevelIdx);
            }
        },
        prevFolio: function () {
            ensureState();
            if (st.showWelcome) return;
            if (st.currentPageIdx > 0) {
                st.currentPageIdx--;
                saveState();
                render();
                resetPageScrolls();
            } else if (st.currentLevelIdx > 0) {
                const d = getData();
                st.currentLevelIdx--;
                const prevFolios = buildFoliosForLevel(d.levels[st.currentLevelIdx]);
                st.currentPageIdx = Math.max(0, prevFolios.length - 1);
                saveState();
                render();
                resetPageScrolls();
            }
        },
        toggleComplete: function (lvlId) {
            ensureState();
            st.completedLevels[lvlId] = !st.completedLevels[lvlId];
            saveState();
            render();
            if (st.completedLevels[lvlId]) toast('✨ Bulle marquée comme intégrée !', 'success');
        },
        completeAndNext: function (idx) {
            ensureState();
            stopObsTimer();
            const d = getData();
            const cur = d.levels[idx];
            if (cur) st.completedLevels[cur.id] = true;
            st.showWelcome = false;
            st.hasStarted = true;
            st.currentLevelIdx = Math.min(d.levels.length - 1, idx + 1);
            st.currentPageIdx = 0;
            saveState();
            render();
            resetPageScrolls();
        },
        setAnswer: function (qId, val) {
            ensureState();
            st.answers[qId] = String(val || '');
            saveState();
        },
        setQuantum: function (side, field, val) {
            ensureState();
            if (side === 'old') st.quantumOld[field] = String(val || '');
            else st.quantumNew[field] = String(val || '');
            saveState();
        },
        selectZone: function (zoneId) {
            ensureState();
            st.selectedZone = zoneId;
            saveState();
            render();
        },
        openExplorer: function (expId) {
            activeOverlay = { type: 'explorer', payload: expId };
            renderOverlay();
        },
        openLaw: function (num) {
            activeOverlay = { type: 'law', payload: num };
            renderOverlay();
        },
        openKeys24: function () {
            activeOverlay = { type: 'keys24', payload: null };
            renderOverlay();
        },
        toggleValueKey: function (num) {
            ensureState();
            const idx = st.selectedValueKeys.indexOf(num);
            if (idx >= 0) st.selectedValueKeys.splice(idx, 1);
            else st.selectedValueKeys.push(num);
            st.selectedValueKeys.sort((a, b) => a - b);
            saveState();
            render();
        },
        closeOverlay: function () {
            activeOverlay = null;
            renderOverlay();
        },
        toggleObserverTimer: function () {
            if (obsRunning) {
                stopObsTimer();
                render();
                return;
            }
            if (obsSec <= 0) obsSec = 30;
            obsRunning = true;
            render();
            obsTimerId = setInterval(() => {
                obsSec = Math.max(0, obsSec - 1);
                const c = document.getElementById('mvObsClock');
                const b = document.getElementById('mvObsBar');
                if (c) c.textContent = obsSec + 's';
                if (b) b.style.width = Math.round(((30 - obsSec) / 30) * 100) + '%';
                if (obsSec === 0) {
                    stopObsTimer();
                    render();
                    toast('✨ 30 secondes d’observation accomplies. Tu es l’Observateur.', 'success');
                }
            }, 1000);
        },
        resetObserverTimer: function () {
            stopObsTimer();
            obsSec = 30;
            render();
        },
        addAffirmation: function () {
            ensureState();
            const inp = document.getElementById('mvNewAffInput');
            const val = (inp && inp.value || '').trim();
            if (!val) return;
            st.customAffirmations.push(val);
            saveState();
            render();
            toast('✨ Affirmation ajoutée.', 'success');
        },
        removeAffirmation: function (idx) {
            ensureState();
            st.customAffirmations.splice(idx, 1);
            saveState();
            render();
        },
        scheduleNextSession: function () {
            ensureState();
            const d = getData();
            const cur = d.levels[st.currentLevelIdx] || d.levels[0];
            const folios = buildFoliosForLevel(cur);
            const isEnd = st.currentPageIdx >= folios.length - 1;
            const nextLvl = isEnd && st.currentLevelIdx < d.levels.length - 1 ? d.levels[st.currentLevelIdx + 1] : cur;
            const nextPageLabel = isEnd ? 'Page 1' : `Page ${st.currentPageIdx + 2}/${folios.length}`;
            pushAgendaBlock(
                `✨ Mission de Vie · Bulle ${nextLvl.num} (${nextLvl.short} · ${nextPageLabel})`,
                `Poursuivre le parcours : ${nextLvl.title}`,
                tomorrowIso(),
                '09h00 - 09h30'
            );
        },
        scheduleDailyMission: function () {
            ensureState();
            const daily = (st.answers.q7_repetition || '').trim();
            const proj = (st.answers.q7_projet || '').trim();
            const title = daily
                ? '🔥 Rituel Mission : ' + (daily.length > 58 ? daily.slice(0, 55) + '…' : daily)
                : '🔥 Rituel Quotidien · Ma Mission de Vie';
            pushAgendaBlock(
                title,
                proj || 'Répétition silencieuse issue du parcours Mission de Vie',
                todayIso(),
                '08h30 - 09h15'
            );
        },
        exportToNotes: function () {
            ensureState();
            const d = getData();
            const liveApp = getLiveApp();
            if (!liveApp) {
                toast('Module Notes indisponible.', 'info');
                return;
            }

            const parts = [];
            parts.push(`<h1>✨ Ma Mission de Vie & Parcours d’Éveil</h1>`);
            parts.push(`<p><em>Enregistré le ${new Date().toLocaleDateString('fr-FR')} depuis Programmes & Protocoles Guidés.</em></p>`);

            let answeredCount = 0;
            d.levels.forEach(lvl => {
                const answeredInLevel = (lvl.questions || []).filter(q => (st.answers[q.id] || '').trim());
                if (!answeredInLevel.length) return;
                parts.push(`<h2>Bulle ${lvl.num} · ${esc(lvl.title)}</h2>`);
                answeredInLevel.forEach(q => {
                    answeredCount++;
                    parts.push(`<p><strong>${esc(q.label)} :</strong> ${esc(q.prompt)}</p>`);
                    parts.push(`<blockquote style="margin:6px 0 14px;padding:10px 14px;border-left:3px solid #c8a055;background:rgba(200,160,85,0.08);border-radius:6px;">${esc(st.answers[q.id].trim()).replace(/\n/g, '<br>')}</blockquote>`);
                });
            });

            const oldEntries = [
                ['Blocages & schémas', st.quantumOld.blocages],
                ['Peurs principales', st.quantumOld.peurs],
                ['Conditionnements à stopper', st.quantumOld.conditionnements]
            ].filter(x => (x[1] || '').trim());
            const newEntries = [
                ['Pensées & mindset', st.quantumNew.mindset],
                ['Parole & posture', st.quantumNew.parole],
                ['Corps, alimentation & relations', st.quantumNew.alimentation],
                ['Perception & actions', st.quantumNew.actions]
            ].filter(x => (x[1] || '').trim());

            if (oldEntries.length || newEntries.length) {
                parts.push(`<h2>🌌 Mes 2 Feuilles du Saut Quantique</h2>`);
                if (oldEntries.length) {
                    parts.push(`<h3>Feuille 1 · L’Ancienne Version à Lâcher</h3><ul>${oldEntries.map(e => `<li><strong>${esc(e[0])} :</strong> ${esc(e[1].trim()).replace(/\n/g, '<br>')}</li>`).join('')}</ul>`);
                }
                if (newEntries.length) {
                    parts.push(`<h3>Feuille 2 · La Nouvelle Version à Incarner</h3><ul>${newEntries.map(e => `<li><strong>${esc(e[0])} :</strong> ${esc(e[1].trim()).replace(/\n/g, '<br>')}</li>`).join('')}</ul>`);
                }
            }

            if (st.selectedZone) {
                const z = d.zones.find(x => x.id === st.selectedZone);
                if (z) parts.push(`<p><strong>Zone de croissance identifiée :</strong> ${esc(z.title)} — ${esc(z.nextStep)}</p>`);
            }
            if (st.selectedValueKeys.length) {
                const chosen = d.valueKeys.filter(k => st.selectedValueKeys.includes(k.num));
                parts.push(`<h2>💎 Mes Clés de Valeur Humaine</h2><ul>${chosen.map(k => `<li><strong>#${k.num}</strong> ${esc(k.offer)} ${esc(k.target)}</li>`).join('')}</ul>`);
            }

            if (!answeredCount && !oldEntries.length && !newEntries.length && !st.selectedValueKeys.length) {
                toast('Réponds d’abord à au moins une question ou remplis une feuille avant d’enregistrer dans Notes.', 'info');
                return;
            }

            const allAffs = d.defaultAffirmations.concat(st.customAffirmations || []);
            parts.push(`<h2>🕯️ Mes Affirmations d’Ancrage</h2><ul>${allAffs.map(a => `<li>« ${esc(a)} »</li>`).join('')}</ul>`);

            const notes = (typeof window.getNotesData === 'function')
                ? window.getNotesData()
                : (liveApp.notes = liveApp.notes || { pages: [], folders: ['📋 Projets'], activePageId: null });
            const now = new Date();
            const title = `✨ Ma Mission de Vie (${now.toLocaleDateString('fr-FR')})`;
            const page = {
                id: Date.now() + 27,
                title: title,
                content: parts.join('\n'),
                folder: '📋 Projets',
                tags: 'mission de vie, éveil, saut quantique, projets',
                createdAt: now.toISOString(),
                updatedAt: now.toISOString()
            };
            notes.pages.unshift(page);
            notes.activePageId = page.id;

            try { if (typeof window.logActivity === 'function') window.logActivity('Mission de Vie', `Synthèse enregistrée dans Notes : ${title}`); } catch (e) {}
            try { if (typeof window.saveToStorage === 'function') window.saveToStorage(); } catch (e) {}
            try { if (typeof window.renderNotesSidebar === 'function') window.renderNotesSidebar(); } catch (e) {}
            try { if (typeof window.openNotePage === 'function') window.openNotePage(page.id); } catch (e) {}
            try { if (typeof window.switchTab === 'function') window.switchTab('tab-notes'); } catch (e) {}
            if (document.body.classList.contains('mr-app-fullscreen') && typeof window.exitModuleFullscreen === 'function') {
                document.body.classList.remove('mr-app-fullscreen');
                const bar = document.getElementById('mrFullscreenBar');
                if (bar) bar.setAttribute('aria-hidden', 'true');
            }
            toast(`✨ Ta Mission de Vie (${answeredCount} réponses) est enregistrée dans Notes !`, 'success');
        }
    };

    document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && activeOverlay) {
            ev.stopPropagation();
            activeOverlay = null;
            renderOverlay();
            return;
        }
        if (activeOverlay) return;
        const tag = (ev.target && ev.target.tagName || '').toLowerCase();
        if (tag === 'textarea' || tag === 'input' || (ev.target && ev.target.isContentEditable)) return;
        if (!document.querySelector('.mv-shell.is-fixed-horizontal')) return;
        if (ev.key === 'ArrowRight') {
            ev.preventDefault();
            window.MissionVieEngine.nextFolio();
        } else if (ev.key === 'ArrowLeft') {
            ev.preventDefault();
            window.MissionVieEngine.prevFolio();
        }
    });
})();
