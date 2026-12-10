/* ==========================================================================
   MY REALITY CRM — EDITION CREATIO FREEDOM UI (100 % FRANÇAIS)
   Design identique à la capture de référence + 14 Métiers complets & simples :
   Vente · Véhicules · Immobilier · Artisans/Solaire · Conciergerie Airbnb
   Esthétique/Cliniques · Coachs/Thérapeutes · Sport/Studio · E-commerce D2C
   Agences · Événementiel/Mariage · Assurance/Courtage · Transport/Location
   Maintenance/Dépannage · Sync Agenda & Notes · Devis PDF · Export CSV/JSON
   ========================================================================== */
(function () {
    'use strict';

    const STORAGE_KEY = 'my_reality_creatio_crm_v1';

    let st = null;
    let activeModal = null; // null | { type, payload }
    let dragContactId = null;

    function packsApi() {
        return window.CRMPacksData || { GROUPS: [], PACKS: [], getPack: () => ({ id: 'vente', name: 'Vente', short: 'Vente', stages: ['Qualification', 'Présentation', 'Proposition', 'Négociation', 'Gagné'], needs: [], extraFields: [], playbook: [], templates: [], offerCard: {} }), buildStarterData: () => ({ contacts: [], catalog: [], quotes: [], activities: [], campaigns: [] }) };
    }

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function fmtEur(n) {
        const num = Number(n) || 0;
        return num.toLocaleString('fr-FR') + ' €';
    }

    function todayFr() {
        return new Date().toLocaleDateString('fr-FR');
    }

    function todayIso() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function ensureState() {
        if (st) return st;
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && Array.isArray(parsed.contacts) && parsed.contacts.length) {
                    st = Object.assign(packsApi().buildStarterData(), parsed);
                    return st;
                }
            }
        } catch (e) {}
        st = packsApi().buildStarterData();
        saveState();
        return st;
    }

    function saveState() {
        if (!st) return;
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

    function filteredContacts() {
        ensureState();
        const q = (st.search || '').trim().toLowerCase();
        return st.contacts.filter(c => {
            if (st.activePack !== 'all' && c.packId !== st.activePack) return false;
            if (!q) return true;
            return (c.name + ' ' + c.company + ' ' + c.role + ' ' + (c.tags || []).join(' ') + ' ' + c.email + ' ' + c.phone).toLowerCase().includes(q);
        });
    }

    function getActiveContact() {
        ensureState();
        if (!st.activeContactId) return null;
        return st.contacts.find(c => c.id === st.activeContactId) || null;
    }

    function pushToAgenda(title, desc, timeStr) {
        const liveApp = getLiveApp();
        const targetDate = (liveApp && liveApp.currentDate) || todayIso();
        const block = {
            id: Date.now() + Math.floor(Math.random() * 900),
            time: timeStr || '10h00 - 10h45',
            title: '💼 CRM · ' + title,
            desc: desc || 'Action planifiée depuis My Reality CRM',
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
            if (!liveApp.currentDate || liveApp.currentDate === targetDate) liveApp.schedule.push(block);
        }
        try { if (typeof window.saveToStorage === 'function') window.saveToStorage(); } catch (e) {}
        try { if (typeof window.renderRealityAgenda === 'function') window.renderRealityAgenda(); } catch (e) {}
        try { if (typeof window.renderCockpit === 'function') window.renderCockpit(); } catch (e) {}
        toast('📅 Ajouté dans votre Agenda My Reality !', 'success');
    }

    function pushToNotes(title, htmlContent) {
        const liveApp = getLiveApp();
        if (!liveApp) { toast('Module Notes indisponible.', 'info'); return; }
        const notes = (typeof window.getNotesData === 'function')
            ? window.getNotesData()
            : (liveApp.notes = liveApp.notes || { pages: [], folders: ['📋 Projets'], activePageId: null });
        const now = new Date();
        const page = {
            id: Date.now() + 41,
            title: '💼 ' + title,
            content: htmlContent,
            folder: '📋 Projets',
            tags: 'crm, client, suivi',
            createdAt: now.toISOString(),
            updatedAt: now.toISOString()
        };
        notes.pages.unshift(page);
        notes.activePageId = page.id;
        try { if (typeof window.saveToStorage === 'function') window.saveToStorage(); } catch (e) {}
        try { if (typeof window.renderNotesSidebar === 'function') window.renderNotesSidebar(); } catch (e) {}
        toast('📝 Dossier enregistré dans vos Notes !', 'success');
    }

    /* ======================================================================
       GRAPHIQUES SVG FLUIDES (IDENTIQUES À LA CAPTURE CREATIO)
       ====================================================================== */
    function renderEngagementCurveSvg(c) {
        const seed = (c.daysInFunnel + c.callsCount * 3) % 12;
        const pts = [
            `10,58 C 36,${26 - (seed % 8)}, 60,${24 + (seed % 6)}, 86,54`,
            `S 138,56, 166,46`,
            `S 216,58, 250,40`,
            `S 296,56, 336,42`,
            `S 384,12, 412,38`,
            `S 448,54, 466,34`
        ].join(' ');
        return `
            <div class="cr-chart-box">
                <div class="cr-chart-caption">Dynamique des visites &amp; demandes</div>
                <svg class="cr-svg-chart" viewBox="0 0 475 82" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Courbe d'engagement">
                    <line x1="8" y1="62" x2="468" y2="62" stroke="#edf0f5" stroke-width="1"/>
                    <path d="M ${pts}" stroke="#22a525" stroke-width="2" fill="none" stroke-linecap="round"/>
                    <g fill="#7c8798" font-size="9.5" font-family="Inter, Segoe UI, sans-serif">
                        <text x="10" y="76">Mars</text><text x="64" y="76">Avril</text><text x="118" y="76">Mai</text>
                        <text x="174" y="76">Juin</text><text x="228" y="76">Juil.</text><text x="282" y="76">Août</text>
                        <text x="336" y="76">Sept.</text><text x="390" y="76">Oct.</text><text x="438" y="76">Nov.</text>
                    </g>
                </svg>
            </div>
        `;
    }

    function renderNurturingCurveSvg() {
        return `
            <div class="cr-chart-box">
                <div class="cr-chart-head-row">
                    <span class="cr-chart-caption">Dynamique des emails &amp; réponses</span>
                    <div class="cr-chart-legend">
                        <span><i style="background:#199a14"></i>Emails</span>
                        <span><i style="background:#0099e5"></i>Clics</span>
                        <span><i style="background:#0052cc"></i>Ouvertures</span>
                        <span><i style="background:#f59e0b"></i>Relances</span>
                    </div>
                </div>
                <svg class="cr-svg-chart" viewBox="0 0 540 94" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Courbe de relances">
                    <line x1="8" y1="74" x2="532" y2="74" stroke="#edf0f5" stroke-width="1"/>
                    <!-- Courbe verte (Emails) -->
                    <path d="M 10,72 C 44,34 84,48 124,42 C 164,36 196,68 232,26 C 266,52 308,36 364,34 C 420,32 478,42 528,36" stroke="#199a14" stroke-width="1.9" fill="none"/>
                    <!-- Courbe bleue foncée (Ouvertures) -->
                    <path d="M 10,72 C 56,52 94,30 144,32 C 194,34 226,56 268,38 C 318,22 384,32 446,38 C 482,40 508,36 528,44" stroke="#0052cc" stroke-width="1.8" fill="none"/>
                    <!-- Courbe bleu ciel (Clics) -->
                    <path d="M 10,72 C 62,62 114,50 176,46 C 238,42 296,54 358,42 C 414,32 472,34 528,32" stroke="#0ea5e9" stroke-width="1.6" fill="none"/>
                    <!-- Courbe orange (Relances) -->
                    <path d="M 10,72 L 240,70 L 528,67" stroke="#f59e0b" stroke-width="1.5" fill="none"/>
                    <g fill="#7c8798" font-size="9.5" font-family="Inter, Segoe UI, sans-serif">
                        <text x="12" y="88">12/10/2026</text><text x="168" y="88">02/11/2026</text><text x="326" y="88">24/11/2026</text><text x="466" y="88">08/12/2026</text>
                    </g>
                </svg>
            </div>
        `;
    }

    /* ======================================================================
       OUTIL INTELLIGENT ADAPTÉ AU MÉTIER DU CONTACT (ONGLET MÉTIER & OUTILS)
       ====================================================================== */
    function renderMetierSmartTool(c, pack) {
        if (pack.id === 'immobilier') {
            const biens = st.catalog.filter(x => x.packId === 'immobilier');
            const budget = Number(c.budget) || 400000;
            return `
                <div class="cr-smart-card">
                    <div class="cr-smart-head">
                        <strong>🏡 Rapprochement automatique Bien / Budget (${fmtEur(budget)})</strong>
                        <span class="cr-pill-green">Calcul en direct</span>
                    </div>
                    <div class="cr-match-list">
                        ${biens.map(b => {
                            const diff = Math.abs(b.price - budget) / Math.max(1, budget);
                            const pct = Math.max(45, Math.min(99, Math.round((1 - diff * 1.4) * 100)));
                            return `
                                <div class="cr-match-row">
                                    <div>
                                        <strong>${esc(b.title)}</strong>
                                        <small>${esc(b.ref)} · ${esc(b.city)} · ${esc(b.metric)} · <b>${fmtEur(b.price)}</b></small>
                                    </div>
                                    <div class="cr-match-actions">
                                        <span class="cr-match-score ${pct >= 85 ? 'is-high' : ''}">${pct} % compatible</span>
                                        <button type="button" class="cr-btn-light" onclick="MyRealityCRM.scheduleForContact('${c.id}', 'Visite ${esc(b.title)}')">📅 Visite</button>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }

        if (pack.id === 'transport') {
            const vol = Number(c._calcVol || 32);
            const km = Number(c._calcKm || 145);
            const total = Math.round(vol * 28 + km * 2.1 + 90);
            const caution = Math.round(Math.max(400, total * 0.6));
            return `
                <div class="cr-smart-card">
                    <div class="cr-smart-head">
                        <strong>🚚 Calculateur Devis Volume (m³) &amp; Kilomètres</strong>
                        <span class="cr-pill-green">Total estimé : ${fmtEur(total)}</span>
                    </div>
                    <div class="cr-calc-grid">
                        <label>Volume (m³)<input type="number" class="cr-input" value="${vol}" oninput="MyRealityCRM.updateCalc('${c.id}','_calcVol',this.value)"></label>
                        <label>Distance (km)<input type="number" class="cr-input" value="${km}" oninput="MyRealityCRM.updateCalc('${c.id}','_calcKm',this.value)"></label>
                        <div class="cr-calc-res"><span>Devis estimé</span><strong>${fmtEur(total)}</strong><small>Caution conseillée : ${fmtEur(caution)}</small></div>
                    </div>
                    <div style="margin-top:10px;display:flex;gap:8px;">
                        <button type="button" class="cr-btn-blue" onclick="MyRealityCRM.createQuickQuote('${c.id}','Transport ${vol} m³ · ${km} km',${total})">+ Générer le devis (${fmtEur(total)})</button>
                    </div>
                </div>
            `;
        }

        if (pack.id === 'locatif') {
            const nuit = Number(c._calcNuit || 142);
            const occ = Number(c._calcOcc || 80);
            const comm = Number(c._calcComm || 20);
            const brut = Math.round(nuit * 30 * (occ / 100));
            const fee = Math.round(brut * (comm / 100));
            const net = brut - fee;
            return `
                <div class="cr-smart-card">
                    <div class="cr-smart-head">
                        <strong>🔑 Calculateur Rentabilité Mensuelle Airbnb / Locatif</strong>
                        <span class="cr-pill-green">Net propriétaire : ${fmtEur(net)}/mois</span>
                    </div>
                    <div class="cr-calc-grid">
                        <label>Prix nuitée (€)<input type="number" class="cr-input" value="${nuit}" oninput="MyRealityCRM.updateCalc('${c.id}','_calcNuit',this.value)"></label>
                        <label>Occupation (%)<input type="number" class="cr-input" value="${occ}" oninput="MyRealityCRM.updateCalc('${c.id}','_calcOcc',this.value)"></label>
                        <label>Commission (%)<input type="number" class="cr-input" value="${comm}" oninput="MyRealityCRM.updateCalc('${c.id}','_calcComm',this.value)"></label>
                    </div>
                    <div class="cr-calc-summary">Revenu brut : <b>${fmtEur(brut)}</b> · Conciergerie (${comm}%) : <b>${fmtEur(fee)}</b> · Reversement net : <b style="color:#158a17">${fmtEur(net)}</b></div>
                </div>
            `;
        }

        if (pack.id === 'assurance') {
            const docs = ['Pièce d’identité', 'Avis d’imposition N-1', 'RIB bancaire', 'Tableau d’amortissement', 'Contrat actuel (résiliation)'];
            c.checklist = c.checklist || { 'Pièce d’identité': true, 'Avis d’imposition N-1': true };
            const doneCount = docs.filter(d => c.checklist[d]).length;
            return `
                <div class="cr-smart-card">
                    <div class="cr-smart-head">
                        <strong>🛡️ Checklist Pièces Justificatives (${doneCount}/${docs.length})</strong>
                        <button type="button" class="cr-btn-light" onclick="MyRealityCRM.quickLog('${c.id}','Email','Relance pièces justificatives manquantes')">✉️ Relancer les pièces</button>
                    </div>
                    <div class="cr-check-grid">
                        ${docs.map(doc => `
                            <label class="cr-check-item">
                                <input type="checkbox" ${c.checklist[doc] ? 'checked' : ''} onchange="MyRealityCRM.toggleChecklist('${c.id}','${esc(doc)}')">
                                <span>${esc(doc)}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        if (pack.id === 'vehicule') {
            const prix = Number(c.budget || 38900);
            const reprise = Number(c._calcReprise || 14500);
            const mois = Number(c._calcMois || 48);
            const mens = Math.round(Math.max(0, prix - reprise) * 1.07 / Math.max(12, mois));
            return `
                <div class="cr-smart-card">
                    <div class="cr-smart-head">
                        <strong>🚗 Simulateur Reprise &amp; Mensualité</strong>
                        <span class="cr-pill-green">${fmtEur(mens)} / mois</span>
                    </div>
                    <div class="cr-calc-grid">
                        <label>Prix véhicule (€)<input type="number" class="cr-input" value="${prix}" oninput="MyRealityCRM.updateContactField('${c.id}','budget',Number(this.value))"></label>
                        <label>Reprise estimée (€)<input type="number" class="cr-input" value="${reprise}" oninput="MyRealityCRM.updateCalc('${c.id}','_calcReprise',this.value)"></label>
                        <label>Durée (mois)<input type="number" class="cr-input" value="${mois}" oninput="MyRealityCRM.updateCalc('${c.id}','_calcMois',this.value)"></label>
                    </div>
                </div>
            `;
        }

        // Outil universel Playbook + Checklist d'exécution pour tous les autres métiers
        return `
            <div class="cr-smart-card">
                <div class="cr-smart-head">
                    <strong>${pack.icon} Plan d’action guidé · ${esc(pack.name)}</strong>
                    <button type="button" class="cr-btn-light" onclick="MyRealityCRM.exportContactToNotes('${c.id}')">📝 Exporter dans Notes</button>
                </div>
                <div class="cr-check-grid">
                    ${(pack.playbook || []).map((step, i) => {
                        const key = 'pb_' + i;
                        const checked = !!(c.checklist && c.checklist[key]);
                        return `
                            <label class="cr-check-item">
                                <input type="checkbox" ${checked ? 'checked' : ''} onchange="MyRealityCRM.toggleChecklist('${c.id}','${key}')">
                                <span>${esc(step)}</span>
                            </label>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }

    /* ======================================================================
       VUE FICHE CONTACT 360° (IDENTIQUE À LA CAPTURE CREATIO)
       ====================================================================== */
    function renderContactRecord(c) {
        const pack = packsApi().getPack(c.packId);
        const stages = pack.stages || ['Qualification', 'Présentation', 'Proposition', 'Négociation', 'Gagné'];
        const curStage = Math.max(0, Math.min(stages.length - 1, Number(c.stageIdx) || 0));
        const sub = st.recordSubTab || 'overview';
        const oc = pack.offerCard || { badge: 'OFFRE', title: 'Offre conseillée', subtitle: 'Suivi personnalisé', gradient: 'linear-gradient(135deg,#c9182b,#6e0c1a)', price: fmtEur(c.budget) };
        const contactQuotes = st.quotes.filter(q => q.contactId === c.id);

        let subBodyHtml = '';
        if (sub === 'overview') {
            subBodyHtml = `
                <!-- 4 TUILES KPI COLORÉES (EXACTES COULEURS CREATIO : BLEU · BLEU · ORANGE · VERT) -->
                <div class="cr-kpi-row">
                    <div class="cr-kpi-tile is-blue" onclick="MyRealityCRM.bumpStat('${c.id}','daysInFunnel')" title="Cliquer pour ajuster">
                        <span>Jours dans le cycle</span>
                        <strong>${c.daysInFunnel}</strong>
                    </div>
                    <div class="cr-kpi-tile is-blue" onclick="MyRealityCRM.bumpStat('${c.id}','daysAtStage')" title="Cliquer pour ajuster">
                        <span>Jours à cette étape</span>
                        <strong>${c.daysAtStage}</strong>
                    </div>
                    <div class="cr-kpi-tile is-orange" onclick="MyRealityCRM.quickLog('${c.id}','Email','Email de suivi envoyé')" title="Cliquer pour enregistrer un email (+1)">
                        <span>Emails envoyés</span>
                        <strong>${c.emailsSent}</strong>
                    </div>
                    <div class="cr-kpi-tile is-green" onclick="MyRealityCRM.quickLog('${c.id}','Appel','Appel sortant effectué')" title="Cliquer pour enregistrer un appel (+1)">
                        <span>Appels sortants</span>
                        <strong>${c.callsCount}</strong>
                    </div>
                </div>

                <!-- 4 CHAMPS RÉSUMÉS EN LIGNE -->
                <div class="cr-fields-strip">
                    <div class="cr-field-col">
                        <label>Besoin client</label>
                        <select class="cr-inline-select" onchange="MyRealityCRM.updateContactField('${c.id}','need',this.value)">
                            ${(pack.needs || [c.need]).map(n => `<option value="${esc(n)}" ${c.need === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}
                        </select>
                    </div>
                    <div class="cr-field-col">
                        <label>Contact</label>
                        <span class="cr-link-val">${esc(c.name)}</span>
                    </div>
                    <div class="cr-field-col">
                        <label>Compte / Dossier</label>
                        <span class="cr-link-val">${esc(c.company)}</span>
                    </div>
                    <div class="cr-field-col">
                        <label>Créé le</label>
                        <span class="cr-plain-val">${esc(c.createdAt)}</span>
                    </div>
                </div>

                <!-- SECTION ENGAGEMENT + COURBE VERTE -->
                <div class="cr-sec-block">
                    <div class="cr-sec-title"><span class="cr-caret">^</span> Engagement</div>
                    <div class="cr-sec-split">
                        <div class="cr-mini-metrics">
                            <div class="cr-mm"><span>Demandes soumises (3 mois)</span><strong><i class="cr-dot-ico is-g">●</i> ${c.formsSubmitted}</strong></div>
                            <div class="cr-mm"><span>Durée dernière visite (sec)</span><strong><i class="cr-dot-ico is-g">◷</i> ${c.lastDuration}</strong></div>
                            <div class="cr-mm"><span>Dernière interaction</span><strong><i class="cr-dot-ico is-g">📅</i> ${esc(c.lastVisit)}</strong></div>
                            <div class="cr-mm"><span>Budget / Valeur dossier</span><strong><i class="cr-dot-ico is-b">€</i> ${fmtEur(c.budget)}</strong></div>
                        </div>
                        ${renderEngagementCurveSvg(c)}
                    </div>
                </div>

                <!-- SECTION SUIVI & RELANCES + MULTI-COURBES -->
                <div class="cr-sec-block">
                    <div class="cr-sec-title"><span class="cr-caret">^</span> Suivi &amp; Relances (Nurturing)</div>
                    <div class="cr-sec-split">
                        <div class="cr-mini-metrics is-single-col">
                            <div class="cr-mm"><span>Emails envoyés (3 mois)</span><strong><i class="cr-dot-ico is-o">@</i> ${c.emailsSent}</strong></div>
                            <div class="cr-mm"><span>Taux d’ouverture, %</span><strong><i class="cr-dot-ico is-o">↗</i> ${c.openRate}</strong></div>
                            <div class="cr-mm"><span>Taux de clics / réponses, %</span><strong><i class="cr-dot-ico is-o">✦</i> ${c.clickRate}</strong></div>
                        </div>
                        ${renderNurturingCurveSvg()}
                    </div>
                </div>

                <!-- SECTION RÔLES & INTERVENANTS (TABLE BASSE IDENTIQUE) -->
                <div class="cr-sec-block is-last">
                    <div class="cr-sec-title-bar">
                        <div class="cr-sec-title"><span class="cr-caret">^</span> Rôles &amp; Intervenants</div>
                        <div class="cr-sec-tools">
                            <button type="button" class="cr-icon-mini" onclick="MyRealityCRM.openAddRoleModal('${c.id}')" title="Ajouter un intervenant">+</button>
                            <button type="button" class="cr-icon-mini" onclick="MyRealityCRM.refresh()" title="Actualiser">↻</button>
                        </div>
                    </div>
                    <table class="cr-table">
                        <thead>
                            <tr><th>Contact</th><th>Principal</th><th>Rôle</th><th>Influence</th><th>Facteur de décision</th><th>Fidélité</th></tr>
                        </thead>
                        <tbody>
                            ${(c.roles || []).map(r => `
                                <tr>
                                    <td class="is-link">${esc(r.name)}</td>
                                    <td>${r.primary ? '✓ Oui' : 'Non'}</td>
                                    <td>${esc(r.role)}</td>
                                    <td>${esc(r.influence)}</td>
                                    <td>${esc(r.factor)}</td>
                                    <td><span class="cr-badge-soft">${esc(r.loyalty)}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } else if (sub === 'metier') {
            subBodyHtml = `
                <div class="cr-sub-panel">
                    <div class="cr-sub-head">
                        <h4>${pack.icon} Fiche Spécialisée · ${esc(pack.name)}</h4>
                        <span class="cr-muted-sm">${esc(pack.tagline)}</span>
                    </div>
                    <div class="cr-extra-grid">
                        ${(pack.extraFields || []).map(f => `
                            <label class="cr-form-field">
                                <span>${esc(f.label)}</span>
                                <input type="text" class="cr-input" value="${esc((c.extra && c.extra[f.key]) || '')}" placeholder="${esc(f.placeholder)}"
                                    oninput="MyRealityCRM.updateExtra('${c.id}','${esc(f.key)}',this.value)">
                            </label>
                        `).join('')}
                        <label class="cr-form-field">
                            <span>Budget / Montant estimé (€)</span>
                            <input type="number" class="cr-input" value="${Number(c.budget) || 0}"
                                oninput="MyRealityCRM.updateContactField('${c.id}','budget',Number(this.value))">
                        </label>
                    </div>
                    ${renderMetierSmartTool(c, pack)}
                </div>
            `;
        } else if (sub === 'processing') {
            subBodyHtml = `
                <div class="cr-sub-panel">
                    <div class="cr-sub-head">
                        <h4>▶ Traitement &amp; Playbook · ${esc(pack.name)}</h4>
                        <button type="button" class="cr-btn-blue" onclick="MyRealityCRM.scheduleForContact('${c.id}', 'Action ${esc(pack.short)} · ${esc(c.name)}')">📅 Planifier dans l’Agenda</button>
                    </div>
                    ${renderMetierSmartTool(c, pack)}
                </div>
            `;
        } else if (sub === 'sales') {
            subBodyHtml = `
                <div class="cr-sub-panel">
                    <div class="cr-sub-head">
                        <h4>📄 Devis &amp; Factures liés à ${esc(c.name)}</h4>
                        <button type="button" class="cr-btn-blue" onclick="MyRealityCRM.openQuoteModal('${c.id}')">+ Nouveau devis</button>
                    </div>
                    ${contactQuotes.length ? `
                        <table class="cr-table">
                            <thead><tr><th>N°</th><th>Objet</th><th>Montant</th><th>Statut</th><th>Date</th><th>Action</th></tr></thead>
                            <tbody>
                                ${contactQuotes.map(q => `
                                    <tr>
                                        <td><b>${esc(q.num)}</b></td>
                                        <td>${esc(q.title)}</td>
                                        <td><b>${fmtEur(q.amount)}</b></td>
                                        <td><span class="cr-badge-soft is-green">${esc(q.status)}</span></td>
                                        <td>${esc(q.date)}</td>
                                        <td><button type="button" class="cr-btn-light" onclick="MyRealityCRM.openPrintQuote('${q.id}')">🖨️ Aperçu PDF</button></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    ` : `<div class="cr-empty-box">Aucun devis encore créé pour ce contact. Cliquez sur « + Nouveau devis » ci-dessus.</div>`}
                </div>
            `;
        } else if (sub === 'history') {
            subBodyHtml = `
                <div class="cr-sub-panel">
                    <div class="cr-sub-head">
                        <h4>🕒 Historique des échanges &amp; actions</h4>
                        <div style="display:flex;gap:6px;">
                            <button type="button" class="cr-btn-light" onclick="MyRealityCRM.quickLog('${c.id}','Appel','Appel téléphonique avec le client')">+ Appel</button>
                            <button type="button" class="cr-btn-light" onclick="MyRealityCRM.quickLog('${c.id}','Email','Message envoyé au client')">+ Email</button>
                            <button type="button" class="cr-btn-blue" onclick="MyRealityCRM.openNoteLogModal('${c.id}')">+ Note de suivi</button>
                        </div>
                    </div>
                    <div class="cr-timeline">
                        ${(c.history || []).map(h => `
                            <div class="cr-tl-item">
                                <span class="cr-tl-badge">${esc(h.type)}</span>
                                <div class="cr-tl-body">
                                    <div class="cr-tl-top"><strong>${esc(h.title)}</strong><span>${esc(h.date)}</span></div>
                                    <p>${esc(h.note)}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (sub === 'docs') {
            subBodyHtml = `
                <div class="cr-sub-panel">
                    <div class="cr-sub-head">
                        <h4>📎 Pièces jointes &amp; Justificatifs</h4>
                        <button type="button" class="cr-btn-blue" onclick="MyRealityCRM.addQuickDoc('${c.id}')">+ Ajouter un document</button>
                    </div>
                    <table class="cr-table">
                        <thead><tr><th>Document</th><th>Taille</th><th>Statut</th></tr></thead>
                        <tbody>
                            ${(c.docs || []).map(d => `
                                <tr><td>📄 ${esc(d.name)}</td><td>${esc(d.size)}</td><td><span class="cr-badge-soft">${esc(d.status)}</span></td></tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } else if (sub === 'engagement') {
            subBodyHtml = `
                <div class="cr-sub-panel">
                    <div class="cr-sub-head">
                        <h4>✉️ Modèles rapides prêts à envoyer (${esc(pack.name)})</h4>
                    </div>
                    <div class="cr-tpl-list">
                        ${(pack.templates || []).map(t => {
                            const body = t.body.replace(/\{prenom\}/g, c.name.split(' ')[0]).replace(/\{entreprise\}/g, c.company);
                            return `
                                <div class="cr-tpl-card">
                                    <div class="cr-tpl-head"><strong>${esc(t.name)}</strong><span class="cr-badge-soft">${esc(t.channel)}</span></div>
                                    <p>${esc(body)}</p>
                                    <button type="button" class="cr-btn-blue" onclick="MyRealityCRM.sendTemplate('${c.id}','${esc(t.channel)}','${esc(t.name)}')">Envoyer &amp; enregistrer</button>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }

        return `
            <div class="cr-record-wrap">
                <!-- EN-TÊTE FICHE CONTACT -->
                <div class="cr-record-header">
                    <div class="cr-rh-left">
                        <div class="cr-rh-title-row">
                            <button type="button" class="cr-back-arrow" onclick="MyRealityCRM.closeRecordToList()" title="Retour à la liste">←</button>
                            <h1 class="cr-rh-title">${esc(c.name)}, ${esc(c.company)}</h1>
                        </div>
                        <div class="cr-tags-row">
                            <span class="cr-tag-pack" style="--pk:${esc(pack.color)}">${pack.icon} ${esc(pack.short)}</span>
                            ${(c.tags || []).map((t, ti) => `
                                <span class="cr-tag-chip">${esc(t)} <button type="button" onclick="MyRealityCRM.removeTag('${c.id}',${ti})">×</button></span>
                            `).join('')}
                            <button type="button" class="cr-add-tag-btn" onclick="MyRealityCRM.addTagPrompt('${c.id}')">+ Ajouter un tag</button>
                        </div>
                    </div>
                    <div class="cr-rh-right">
                        <div class="cr-rh-actions-top">
                            <button type="button" class="cr-btn-save" onclick="MyRealityCRM.saveRecord()">Enregistrer</button>
                            <button type="button" class="cr-icon-square" onclick="MyRealityCRM.exportContactToNotes('${c.id}')" title="Exporter cette fiche dans Notes">📝</button>
                            <button type="button" class="cr-icon-square" onclick="MyRealityCRM.deleteContact('${c.id}')" title="Supprimer cette fiche">🗑</button>
                        </div>
                        <div class="cr-rh-links">
                            <button type="button" onclick="MyRealityCRM.setRecordSubTab('processing')">➜ Prochaines étapes</button>
                            <button type="button" onclick="MyRealityCRM.setRecordSubTab('metier')">▶ Playbook</button>
                            <button type="button" onclick="MyRealityCRM.setRecordSubTab('history')">💬 Fil (${(c.history||[]).length})</button>
                            <button type="button" onclick="MyRealityCRM.setRecordSubTab('docs')">📎 Pièces (${(c.docs||[]).length})</button>
                        </div>
                    </div>
                </div>

                <!-- BARRE CHEVRONS VERTE → GRISE (IDENTIQUE CREATIO, 100 % CLIQUABLE) -->
                <div class="cr-chevrons-bar" role="tablist" aria-label="Étapes du dossier">
                    ${stages.map((stLabel, idx) => {
                        const cls = idx <= curStage ? 'is-done' : 'is-todo';
                        return `
                            <button type="button" class="cr-chevron ${cls}" onclick="MyRealityCRM.setStage('${c.id}', ${idx})">
                                <span>${esc(stLabel)}</span>
                            </button>
                        `;
                    }).join('')}
                </div>

                <!-- CORPS 2 COLONNES (PROFIL GAUCHE + VUE D'ENSEMBLE DROITE) -->
                <div class="cr-record-grid">
                    <!-- COLONNE GAUCHE -->
                    <div class="cr-col-left">
                        <div class="cr-white-card cr-profile-card">
                            <div class="cr-prof-top">
                                <div class="cr-avatar-sq" style="background:${esc(c.avatarBg || '#d8e4ff')}">${esc(c.initials || c.name.slice(0,2).toUpperCase())}</div>
                                <div class="cr-prof-id">
                                    <strong>${esc(c.name)}</strong>
                                    <small>${esc(c.ageLoc || 'France')}</small>
                                </div>
                            </div>
                            <div class="cr-quick-channels">
                                <button type="button" class="cr-ch-btn is-green" onclick="MyRealityCRM.quickLog('${c.id}','Appel','Appel sortant vers ${esc(c.phone)}')" title="Appeler (${esc(c.phone)})">📞</button>
                                <button type="button" class="cr-ch-btn is-blue" onclick="MyRealityCRM.setRecordSubTab('engagement')" title="SMS / WhatsApp">💬</button>
                                <button type="button" class="cr-ch-btn is-orange" onclick="MyRealityCRM.quickLog('${c.id}','Email','Email envoyé à ${esc(c.email)}')" title="Email (${esc(c.email)})">✉️</button>
                                <button type="button" class="cr-ch-btn is-indigo" onclick="MyRealityCRM.scheduleForContact('${c.id}','RDV ${esc(c.name)}')" title="Planifier RDV dans Agenda">📅</button>
                            </div>
                            <div class="cr-prof-field"><span>Compte / Dossier</span><strong class="is-link">${esc(c.company)}</strong></div>
                            <div class="cr-prof-field"><span>Fonction / Profil</span><strong>${esc(c.role)}</strong></div>
                            <div class="cr-prof-field"><span>Téléphone</span><strong>${esc(c.phone)}</strong></div>
                            <div class="cr-prof-field"><span>Email</span><strong>${esc(c.email)}</strong></div>
                            <button type="button" class="cr-comm-opt" onclick="MyRealityCRM.setRecordSubTab('metier')">⚙ Détails &amp; outils ${esc(pack.short)}</button>
                        </div>

                        <!-- CARTE NIVEAU DE CONFIANCE & SCORING PRÉDICTIF -->
                        <div class="cr-white-card cr-score-card">
                            <div class="cr-score-row">
                                <span>Niveau de confiance</span>
                                <strong class="cr-score-num">${c.confidence} <i class="cr-smile">●</i></strong>
                            </div>
                            <input type="range" min="0" max="100" value="${c.confidence}" class="cr-slider"
                                oninput="MyRealityCRM.updateConfidence('${c.id}', this.value)">
                            <div class="cr-slider-ticks"><span>0</span><span>50</span><span>100</span></div>
                            <div class="cr-pred-row">
                                <span>Scoring prédictif</span>
                                <strong>${c.predictiveScore} % ›</strong>
                            </div>
                            <div class="cr-pred-bar"><div style="width:${c.predictiveScore}%"></div></div>
                        </div>

                        <!-- CARTE MEILLEURE OFFRE / BIEN ASSOCIÉ -->
                        <div class="cr-white-card cr-offer-card">
                            <div class="cr-offer-head">Meilleure offre conseillée</div>
                            <div class="cr-offer-visual" style="background:${oc.gradient}">
                                <span class="cr-ov-badge">${esc(oc.badge)}</span>
                                <div class="cr-ov-price">${esc(oc.price)}</div>
                                <div class="cr-ov-foot">${esc(pack.name)}</div>
                            </div>
                            <div class="cr-offer-title">${esc(oc.title)}</div>
                            <p class="cr-offer-sub">${esc(oc.subtitle)}</p>
                            <button type="button" class="cr-btn-light cr-full" onclick="MyRealityCRM.createQuickQuote('${c.id}','${esc(oc.title)}',${Number(c.budget) || 1500})">+ Créer un devis rapide</button>
                        </div>
                    </div>

                    <!-- COLONNE DROITE (ONGLETS + CONTENU) -->
                    <div class="cr-col-right">
                        <div class="cr-white-card cr-main-sheet">
                            <div class="cr-subtabs-bar">
                                ${[
                                    ['overview', 'VUE D’ENSEMBLE'],
                                    ['metier', 'MÉTIER & OUTILS'],
                                    ['processing', 'TRAITEMENT'],
                                    ['sales', 'VENTES & DEVIS'],
                                    ['history', 'HISTORIQUE'],
                                    ['docs', 'PIÈCES'],
                                    ['engagement', 'MESSAGES']
                                ].map(([id, lbl]) => `
                                    <button type="button" class="cr-subtab ${sub === id ? 'is-active' : ''}" onclick="MyRealityCRM.setRecordSubTab('${id}')">${lbl}</button>
                                `).join('')}
                            </div>
                            <div class="cr-subtab-body">
                                ${subBodyHtml}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /* ======================================================================
       AUTRES VUES PRINCIPALES (ACCUEIL, LISTE CONTACTS, PIPELINE, CATALOGUE, ETC.)
       ====================================================================== */
    function renderHomeView() {
        const list = filteredContacts();
        const totalPipe = list.reduce((s, c) => s + (Number(c.budget) || 0), 0);
        const avgConf = list.length ? Math.round(list.reduce((s, c) => s + (Number(c.confidence) || 0), 0) / list.length) : 0;
        const openActs = st.activities.filter(a => !a.done).length;
        const quotesTotal = st.quotes.reduce((s, q) => s + (Number(q.amount) || 0), 0);

        return `
            <div class="cr-page-pad">
                <div class="cr-page-head">
                    <div>
                        <h1>Accueil CRM · Vue Globale</h1>
                        <p>Choisissez votre métier ci-dessous ou cliquez sur un dossier pour ouvrir la fiche 360°.</p>
                    </div>
                    <button type="button" class="cr-btn-save" onclick="MyRealityCRM.openNewContactModal()">+ Nouveau contact / dossier</button>
                </div>

                <div class="cr-kpi-row">
                    <div class="cr-kpi-tile is-blue"><span>Contacts &amp; Dossiers actifs</span><strong>${list.length}</strong></div>
                    <div class="cr-kpi-tile is-blue"><span>Volume Pipeline total</span><strong>${fmtEur(totalPipe)}</strong></div>
                    <div class="cr-kpi-tile is-orange"><span>Activités / RDV à faire</span><strong>${openActs}</strong></div>
                    <div class="cr-kpi-tile is-green"><span>Devis &amp; Contrats (${avgConf}% conf.)</span><strong>${fmtEur(quotesTotal)}</strong></div>
                </div>

                <div class="cr-white-card cr-p16">
                    <div class="cr-sec-title-bar">
                        <div class="cr-sec-title"><span class="cr-caret">^</span> Vos 14 Métiers prêts à l’emploi (1 clic pour filtrer tout le CRM)</div>
                        ${st.activePack !== 'all' ? `<button type="button" class="cr-btn-light" onclick="MyRealityCRM.selectPack('all')">Afficher tous les métiers</button>` : ''}
                    </div>
                    <div class="cr-packs-grid">
                        ${packsApi().PACKS.map(p => {
                            const cnt = st.contacts.filter(c => c.packId === p.id).length;
                            const active = st.activePack === p.id;
                            return `
                                <button type="button" class="cr-pack-tile ${active ? 'is-active' : ''}" onclick="MyRealityCRM.selectPack('${p.id}')">
                                    <span class="cr-pt-ico">${p.icon}</span>
                                    <div class="cr-pt-info">
                                        <strong>${esc(p.name)}</strong>
                                        <small>${cnt} dossier(s) · ${esc(p.stages[0])} → ${esc(p.stages[p.stages.length - 1])}</small>
                                    </div>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    function renderContactsListView(onlyLeads) {
        const list = filteredContacts();
        return `
            <div class="cr-page-pad">
                <div class="cr-page-head">
                    <div>
                        <h1>${onlyLeads ? 'Prospects & Leads entrants' : 'Contacts & Dossiers'} (${list.length})</h1>
                        <p>Cliquez sur n’importe quelle ligne pour ouvrir sa fiche 360° complète.</p>
                    </div>
                    <button type="button" class="cr-btn-save" onclick="MyRealityCRM.openNewContactModal()">+ Nouveau ${onlyLeads ? 'prospect' : 'contact'}</button>
                </div>
                <div class="cr-white-card cr-p0">
                    <table class="cr-table is-clickable">
                        <thead>
                            <tr><th>Contact</th><th>Métier</th><th>Compte / Dossier</th><th>Étape</th><th>Budget</th><th>Confiance</th><th>Action</th></tr>
                        </thead>
                        <tbody>
                            ${list.map(c => {
                                const pk = packsApi().getPack(c.packId);
                                const stName = (pk.stages && pk.stages[c.stageIdx]) || 'En cours';
                                return `
                                    <tr onclick="MyRealityCRM.openContact('${c.id}')">
                                        <td><div class="cr-cell-user"><span class="cr-mini-av" style="background:${esc(c.avatarBg)}">${esc(c.initials)}</span><div><strong>${esc(c.name)}</strong><small>${esc(c.phone)}</small></div></div></td>
                                        <td><span class="cr-tag-pack" style="--pk:${esc(pk.color)}">${pk.icon} ${esc(pk.short)}</span></td>
                                        <td>${esc(c.company)}</td>
                                        <td><span class="cr-badge-soft is-green">${esc(stName)}</span></td>
                                        <td><b>${fmtEur(c.budget)}</b></td>
                                        <td><b>${c.confidence} %</b></td>
                                        <td><button type="button" class="cr-btn-light" onclick="event.stopPropagation();MyRealityCRM.openContact('${c.id}')">Ouvrir →</button></td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function renderPipelineView() {
        const pack = st.activePack === 'all' ? packsApi().getPack('vente') : packsApi().getPack(st.activePack);
        const list = filteredContacts();
        return `
            <div class="cr-page-pad">
                <div class="cr-page-head">
                    <div>
                        <h1>Opportunités · Pipeline (${st.activePack === 'all' ? 'Tous les métiers' : esc(pack.name)})</h1>
                        <p>Glissez-déposez un dossier d’une colonne à l’autre ou cliquez pour ouvrir sa fiche 360°.</p>
                    </div>
                    <button type="button" class="cr-btn-save" onclick="MyRealityCRM.openNewContactModal()">+ Nouvelle opportunité</button>
                </div>
                <div class="cr-kanban">
                    ${pack.stages.map((stageName, sIdx) => {
                        const colItems = list.filter(c => Math.min(pack.stages.length - 1, c.stageIdx || 0) === sIdx);
                        const sum = colItems.reduce((a, b) => a + (Number(b.budget) || 0), 0);
                        return `
                            <div class="cr-kb-col" ondragover="event.preventDefault()" ondrop="MyRealityCRM.dropOnStage(${sIdx})">
                                <div class="cr-kb-head">
                                    <strong>${esc(stageName)}</strong>
                                    <span>${colItems.length} · ${fmtEur(sum)}</span>
                                </div>
                                <div class="cr-kb-cards">
                                    ${colItems.map(c => {
                                        const pk = packsApi().getPack(c.packId);
                                        return `
                                            <div class="cr-kb-card" draggable="true" ondragstart="MyRealityCRM.startDrag('${c.id}')" onclick="MyRealityCRM.openContact('${c.id}')">
                                                <div class="cr-kb-top"><span class="cr-tag-pack" style="--pk:${esc(pk.color)}">${pk.icon} ${esc(pk.short)}</span><b>${fmtEur(c.budget)}</b></div>
                                                <strong>${esc(c.name)}</strong>
                                                <small>${esc(c.company)}</small>
                                                <div class="cr-kb-foot"><span>Confiance ${c.confidence}%</span><span>${c.daysInFunnel}j</span></div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }

    function renderCatalogView() {
        const items = st.catalog.filter(x => st.activePack === 'all' || x.packId === st.activePack);
        return `
            <div class="cr-page-pad">
                <div class="cr-page-head">
                    <div>
                        <h1>Biens, Véhicules &amp; Catalogue (${items.length})</h1>
                        <p>Parc véhicules, biens immobiliers, logements Airbnb, équipements énergie, camions et prestations.</p>
                    </div>
                    <button type="button" class="cr-btn-save" onclick="MyRealityCRM.openAddCatalogModal()">+ Ajouter un élément</button>
                </div>
                <div class="cr-white-card cr-p0">
                    <table class="cr-table">
                        <thead><tr><th>Métier</th><th>Réf.</th><th>Désignation</th><th>Localisation / Info</th><th>Caractéristique</th><th>Tarif</th><th>Statut</th></tr></thead>
                        <tbody>
                            ${items.map(it => {
                                const pk = packsApi().getPack(it.packId);
                                return `
                                    <tr>
                                        <td><span class="cr-tag-pack" style="--pk:${esc(pk.color)}">${pk.icon} ${esc(pk.short)}</span></td>
                                        <td><b>${esc(it.ref)}</b></td>
                                        <td><strong>${esc(it.title)}</strong></td>
                                        <td>${esc(it.city)}</td>
                                        <td>${esc(it.metric)}</td>
                                        <td><b>${fmtEur(it.price)}</b></td>
                                        <td><span class="cr-badge-soft is-green">${esc(it.status)}</span></td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function renderActivitiesView() {
        const acts = st.activities.filter(a => st.activePack === 'all' || a.packId === st.activePack);
        return `
            <div class="cr-page-pad">
                <div class="cr-page-head">
                    <div>
                        <h1>Activités, Visites, Chantiers &amp; Tournées (${acts.length})</h1>
                        <p>Synchronisez n’importe quelle action en 1 clic avec votre Agenda My Reality.</p>
                    </div>
                    <button type="button" class="cr-btn-save" onclick="MyRealityCRM.openAddActivityModal()">+ Planifier une activité</button>
                </div>
                <div class="cr-white-card cr-p0">
                    <table class="cr-table">
                        <thead><tr><th>Fait</th><th>Type</th><th>Action / RDV</th><th>Date &amp; Heure</th><th>Agenda</th></tr></thead>
                        <tbody>
                            ${acts.map(a => `
                                <tr class="${a.done ? 'is-done-row' : ''}">
                                    <td><input type="checkbox" ${a.done ? 'checked' : ''} onchange="MyRealityCRM.toggleActivity('${a.id}')"></td>
                                    <td><span class="cr-badge-soft">${esc(a.type)}</span></td>
                                    <td><strong>${esc(a.title)}</strong></td>
                                    <td>${esc(a.date)} · ${esc(a.time)}</td>
                                    <td><button type="button" class="cr-btn-light" onclick="MyRealityCRM.syncActivityAgenda('${a.id}')">📅 Envoyer vers Agenda</button></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function renderCampaignsView() {
        const list = st.campaigns.filter(c => st.activePack === 'all' || c.packId === st.activePack);
        return `
            <div class="cr-page-pad">
                <div class="cr-page-head">
                    <div>
                        <h1>Campagnes &amp; Relances Automatiques</h1>
                        <p>Relances propriétaires, membres inactifs, paniers abandonnés, anniversaires contrats et protocoles post-soins.</p>
                    </div>
                    <button type="button" class="cr-btn-save" onclick="MyRealityCRM.addQuickCampaign()">+ Nouvelle campagne</button>
                </div>
                <div class="cr-white-card cr-p0">
                    <table class="cr-table">
                        <thead><tr><th>Métier</th><th>Campagne</th><th>Canal</th><th>Audience</th><th>Ouverture</th><th>Statut</th></tr></thead>
                        <tbody>
                            ${list.map(cm => {
                                const pk = packsApi().getPack(cm.packId);
                                return `
                                    <tr>
                                        <td><span class="cr-tag-pack" style="--pk:${esc(pk.color)}">${pk.icon} ${esc(pk.short)}</span></td>
                                        <td><strong>${esc(cm.name)}</strong></td>
                                        <td>${esc(cm.channel)}</td>
                                        <td>${cm.audience} contacts</td>
                                        <td><b>${cm.openRate} %</b></td>
                                        <td><button type="button" class="cr-badge-soft is-green" onclick="MyRealityCRM.toggleCampaign('${cm.id}')">${esc(cm.status)}</button></td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function renderContractsView() {
        const list = st.quotes.filter(q => st.activePack === 'all' || q.packId === st.activePack);
        return `
            <div class="cr-page-pad">
                <div class="cr-page-head">
                    <div>
                        <h1>Devis, Factures, Acomptes &amp; Contrats</h1>
                        <p>Créez un devis en 10 secondes et imprimez un aperçu PDF propre.</p>
                    </div>
                    <button type="button" class="cr-btn-save" onclick="MyRealityCRM.openQuoteModal('')">+ Nouveau devis / contrat</button>
                </div>
                <div class="cr-white-card cr-p0">
                    <table class="cr-table">
                        <thead><tr><th>N°</th><th>Client</th><th>Objet</th><th>Montant</th><th>Date</th><th>Statut</th><th>PDF</th></tr></thead>
                        <tbody>
                            ${list.map(q => `
                                <tr>
                                    <td><b>${esc(q.num)}</b></td>
                                    <td>${esc(q.client)}</td>
                                    <td>${esc(q.title)}</td>
                                    <td><b>${fmtEur(q.amount)}</b></td>
                                    <td>${esc(q.date)}</td>
                                    <td><span class="cr-badge-soft is-green">${esc(q.status)}</span></td>
                                    <td><button type="button" class="cr-btn-light" onclick="MyRealityCRM.openPrintQuote('${q.id}')">🖨️ PDF</button></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function renderChatView() {
        const pack = st.activePack === 'all' ? packsApi().getPack('vente') : packsApi().getPack(st.activePack);
        const c = getActiveContact() || st.contacts[0];
        return `
            <div class="cr-page-pad">
                <div class="cr-page-head">
                    <div>
                        <h1>Messagerie &amp; Relances Rapides</h1>
                        <p>Modèles Email, WhatsApp et SMS prêts à envoyer pour <b>${esc(pack.name)}</b>.</p>
                    </div>
                </div>
                <div class="cr-tpl-list">
                    ${(pack.templates || []).map(t => {
                        const txt = t.body.replace(/\{prenom\}/g, c ? c.name.split(' ')[0] : 'Client').replace(/\{entreprise\}/g, c ? c.company : 'votre projet');
                        return `
                            <div class="cr-white-card cr-p16">
                                <div class="cr-tpl-head"><strong>${esc(t.name)} · (${esc(c ? c.name : 'Modèle')})</strong><span class="cr-badge-soft">${esc(t.channel)}</span></div>
                                <p style="margin:8px 0 12px;color:#334155;">${esc(txt)}</p>
                                <button type="button" class="cr-btn-blue" onclick="MyRealityCRM.sendTemplate('${c ? c.id : ''}','${esc(t.channel)}','${esc(t.name)}')">Envoyer &amp; tracer dans l’historique</button>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }

    function renderKnowledgeView() {
        const packs = st.activePack === 'all' ? packsApi().PACKS : [packsApi().getPack(st.activePack)];
        return `
            <div class="cr-page-pad">
                <div class="cr-page-head">
                    <div>
                        <h1>Base de savoir &amp; Playbooks Métiers</h1>
                        <p>Processus simples étape par étape pour chaque activité, exportables dans vos Notes.</p>
                    </div>
                </div>
                <div class="cr-kb-know-grid">
                    ${packs.map(p => `
                        <div class="cr-white-card cr-p16">
                            <div class="cr-tpl-head"><strong>${p.icon} ${esc(p.name)}</strong><button type="button" class="cr-btn-light" onclick="MyRealityCRM.exportPackPlaybookToNotes('${p.id}')">📝 Notes</button></div>
                            <ol class="cr-play-list">${p.playbook.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    /* ======================================================================
       PORTAIL MODALES (SÉLECTEUR 14 MÉTIERS, NOUVEAU CONTACT, DEVIS PDF, IA)
       ====================================================================== */
    function renderOverlay() {
        let layer = document.getElementById('gcrmOverlayLayer');
        if (!layer) {
            layer = document.createElement('div');
            layer.id = 'gcrmOverlayLayer';
            document.body.appendChild(layer);
        }
        if (!activeModal) { layer.innerHTML = ''; return; }

        if (activeModal.type === 'packs') {
            layer.innerHTML = `
                <div class="gcrm-overlay cr-modal-bg" onclick="if(event.target===this) MyRealityCRM.closeOverlays()">
                    <div class="cr-modal is-wide">
                        <div class="cr-modal-head">
                            <h3>⊞ Choisir un Métier CRM (14 configurations prêtes)</h3>
                            <button type="button" class="cr-x-btn" onclick="MyRealityCRM.closeOverlays()">✕</button>
                        </div>
                        <div class="cr-modal-body">
                            <button type="button" class="cr-all-packs-btn ${st.activePack === 'all' ? 'is-active' : ''}" onclick="MyRealityCRM.selectPack('all');MyRealityCRM.closeOverlays()">🌐 Tous les métiers réunis (${st.contacts.length} dossiers)</button>
                            ${packsApi().GROUPS.map(g => `
                                <div class="cr-mgroup">
                                    <div class="cr-mgroup-title">${esc(g.label)}</div>
                                    <div class="cr-mgroup-grid">
                                        ${packsApi().PACKS.filter(p => p.group === g.id).map(p => `
                                            <button type="button" class="cr-pack-tile ${st.activePack === p.id ? 'is-active' : ''}" onclick="MyRealityCRM.selectPack('${p.id}');MyRealityCRM.closeOverlays()">
                                                <span class="cr-pt-ico">${p.icon}</span>
                                                <div class="cr-pt-info"><strong>${esc(p.name)}</strong><small>${esc(p.tagline)}</small></div>
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        if (activeModal.type === 'new_contact') {
            const defPack = st.activePack === 'all' ? 'vente' : st.activePack;
            layer.innerHTML = `
                <div class="gcrm-overlay cr-modal-bg" onclick="if(event.target===this) MyRealityCRM.closeOverlays()">
                    <div class="cr-modal">
                        <div class="cr-modal-head">
                            <h3>+ Nouveau Contact / Dossier</h3>
                            <button type="button" class="cr-x-btn" onclick="MyRealityCRM.closeOverlays()">✕</button>
                        </div>
                        <div class="cr-modal-body cr-form-stack">
                            <label>Métier / Secteur
                                <select id="crNewPack" class="cr-input">
                                    ${packsApi().PACKS.map(p => `<option value="${p.id}" ${p.id === defPack ? 'selected' : ''}>${p.icon} ${esc(p.name)}</option>`).join('')}
                                </select>
                            </label>
                            <label>Nom &amp; Prénom *<input id="crNewName" class="cr-input" placeholder="Ex : Marie Laurent"></label>
                            <label>Entreprise ou Dossier<input id="crNewComp" class="cr-input" placeholder="Ex : Projet Villa Lyon / Société…"></label>
                            <div class="cr-form-2">
                                <label>Téléphone<input id="crNewPhone" class="cr-input" placeholder="+33 6 …"></label>
                                <label>Email<input id="crNewEmail" class="cr-input" placeholder="nom@domaine.fr"></label>
                            </div>
                            <div class="cr-form-2">
                                <label>Budget / Montant (€)<input id="crNewBudget" type="number" class="cr-input" value="2500"></label>
                                <label>Ville<input id="crNewCity" class="cr-input" placeholder="Lyon, Paris…"></label>
                            </div>
                        </div>
                        <div class="cr-modal-foot">
                            <button type="button" class="cr-btn-light" onclick="MyRealityCRM.closeOverlays()">Annuler</button>
                            <button type="button" class="cr-btn-save" onclick="MyRealityCRM.submitNewContact()">Créer &amp; ouvrir la fiche</button>
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        if (activeModal.type === 'quote') {
            const c = st.contacts.find(x => x.id === activeModal.payload) || st.contacts[0];
            layer.innerHTML = `
                <div class="gcrm-overlay cr-modal-bg" onclick="if(event.target===this) MyRealityCRM.closeOverlays()">
                    <div class="cr-modal">
                        <div class="cr-modal-head">
                            <h3>📄 Nouveau Devis / Contrat</h3>
                            <button type="button" class="cr-x-btn" onclick="MyRealityCRM.closeOverlays()">✕</button>
                        </div>
                        <div class="cr-modal-body cr-form-stack">
                            <label>Client
                                <select id="crQContact" class="cr-input">
                                    ${st.contacts.map(x => `<option value="${x.id}" ${c && x.id === c.id ? 'selected' : ''}>${esc(x.name)} (${esc(x.company)})</option>`).join('')}
                                </select>
                            </label>
                            <label>Objet du devis<input id="crQTitle" class="cr-input" placeholder="Ex : Prestation complète / Mandat / Pose PAC…"></label>
                            <label>Montant TTC (€)<input id="crQAmount" type="number" class="cr-input" value="${c ? c.budget : 1500}"></label>
                        </div>
                        <div class="cr-modal-foot">
                            <button type="button" class="cr-btn-light" onclick="MyRealityCRM.closeOverlays()">Annuler</button>
                            <button type="button" class="cr-btn-save" onclick="MyRealityCRM.submitQuote()">Créer le devis</button>
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        if (activeModal.type === 'print_quote') {
            const q = st.quotes.find(x => x.id === activeModal.payload);
            if (!q) { layer.innerHTML = ''; return; }
            layer.innerHTML = `
                <div class="gcrm-overlay cr-modal-bg" onclick="if(event.target===this) MyRealityCRM.closeOverlays()">
                    <div class="cr-modal">
                        <div class="cr-modal-head">
                            <h3>🖨️ Aperçu Devis · ${esc(q.num)}</h3>
                            <button type="button" class="cr-x-btn" onclick="MyRealityCRM.closeOverlays()">✕</button>
                        </div>
                        <div class="cr-modal-body cr-pdf-preview">
                            <div class="cr-pdf-top"><strong>MY REALITY CRM</strong><span>${esc(q.num)} · ${esc(q.date)}</span></div>
                            <p><b>Client :</b> ${esc(q.client)}</p>
                            <p><b>Objet :</b> ${esc(q.title)}</p>
                            <div class="cr-pdf-total">TOTAL TTC : <strong>${fmtEur(q.amount)}</strong></div>
                            <p style="font-size:12px;color:#64748b;">Statut : ${esc(q.status)} · Validité 30 jours.</p>
                        </div>
                        <div class="cr-modal-foot">
                            <button type="button" class="cr-btn-light" onclick="MyRealityCRM.closeOverlays()">Fermer</button>
                            <button type="button" class="cr-btn-save" onclick="window.print()">Imprimer / Sauvegarder PDF</button>
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        if (activeModal.type === 'ai') {
            const c = getActiveContact() || st.contacts[0];
            const pk = packsApi().getPack(c.packId);
            layer.innerHTML = `
                <div class="gcrm-overlay cr-modal-bg" onclick="if(event.target===this) MyRealityCRM.closeOverlays()">
                    <div class="cr-modal">
                        <div class="cr-modal-head">
                            <h3>✨ Assistant IA CRM · Recommandation</h3>
                            <button type="button" class="cr-x-btn" onclick="MyRealityCRM.closeOverlays()">✕</button>
                        </div>
                        <div class="cr-modal-body">
                            <p><strong>Dossier analysé :</strong> ${esc(c.name)} (${pk.icon} ${esc(pk.name)}) — Confiance <b>${c.confidence} %</b></p>
                            <p style="margin-top:8px;"><strong>Prochaine meilleure action conseillée :</strong> ${(pk.playbook && pk.playbook[Math.min(c.stageIdx || 0, pk.playbook.length - 1)]) || 'Relancer le prospect.'}</p>
                            <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
                                <button type="button" class="cr-btn-save" onclick="MyRealityCRM.scheduleForContact('${c.id}','Suivi IA · ${esc(c.name)}');MyRealityCRM.closeOverlays()">📅 Planifier dans Agenda</button>
                                <button type="button" class="cr-btn-light" onclick="MyRealityCRM.exportContactToNotes('${c.id}');MyRealityCRM.closeOverlays()">📝 Résumé dans Notes</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        if (activeModal.type === 'settings') {
            layer.innerHTML = `
                <div class="gcrm-overlay cr-modal-bg" onclick="if(event.target===this) MyRealityCRM.closeOverlays()">
                    <div class="cr-modal">
                        <div class="cr-modal-head">
                            <h3>⚙ Sauvegarde &amp; Export CRM</h3>
                            <button type="button" class="cr-x-btn" onclick="MyRealityCRM.closeOverlays()">✕</button>
                        </div>
                        <div class="cr-modal-body cr-form-stack">
                            <p>Exportez vos contacts en CSV (Excel) ou sauvegardez l’intégralité du CRM en JSON.</p>
                            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                                <button type="button" class="cr-btn-save" onclick="MyRealityCRM.exportCSV()">⬇ Exporter Contacts (CSV)</button>
                                <button type="button" class="cr-btn-light" onclick="MyRealityCRM.exportJSON()">⬇ Sauvegarde complète (JSON)</button>
                                <button type="button" class="cr-btn-light" onclick="MyRealityCRM.resetDemo()">↺ Réinitialiser données démo</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    /* ======================================================================
       RENDU PRINCIPAL (COQUE CREATIO FREEDOM UI IDENTIQUE)
       ====================================================================== */
    function render() {
        ensureState();
        const mount = document.getElementById('crmMount');
        if (!mount) return;

        const curPack = st.activePack === 'all' ? null : packsApi().getPack(st.activePack);
        const activeContact = st.activeNav === 'contacts' ? getActiveContact() : null;
        const navItems = [
            { id: 'home', label: 'Accueil', icon: '🏠', bg: '#7b2cbf' },
            { id: 'contacts', label: 'Contacts', icon: '👤', bg: '#f59e0b' },
            { id: 'leads', label: 'Prospects', icon: '🎯', bg: '#e11d48' },
            { id: 'campaigns', label: 'Campagnes', icon: '📣', bg: '#ea580c' },
            { id: 'activities', label: 'Activités', icon: '📅', bg: '#6366f1' },
            { id: 'opportunities', label: 'Opportunités', icon: '💼', bg: '#0ea5e9' },
            { id: 'chat', label: 'Messagerie', icon: '💬', bg: '#0284c7' },
            { id: 'catalog', label: 'Biens & Stock', icon: '🗂️', bg: '#059669' },
            { id: 'knowledge', label: 'Base de savoir', icon: '📖', bg: '#16a34a' },
            { id: 'contracts', label: 'Devis & Contrats', icon: '📄', bg: '#0d9488' }
        ];

        let mainContent = '';
        if (st.activeNav === 'home') mainContent = renderHomeView();
        else if (st.activeNav === 'contacts') mainContent = activeContact ? renderContactRecord(activeContact) : renderContactsListView(false);
        else if (st.activeNav === 'leads') mainContent = renderContactsListView(true);
        else if (st.activeNav === 'opportunities') mainContent = renderPipelineView();
        else if (st.activeNav === 'catalog') mainContent = renderCatalogView();
        else if (st.activeNav === 'activities') mainContent = renderActivitiesView();
        else if (st.activeNav === 'campaigns') mainContent = renderCampaignsView();
        else if (st.activeNav === 'contracts') mainContent = renderContractsView();
        else if (st.activeNav === 'chat') mainContent = renderChatView();
        else if (st.activeNav === 'knowledge') mainContent = renderKnowledgeView();

        mount.innerHTML = `
            <div class="cr-shell">
                <!-- BARRE SUPÉRIEURE INDIGO CREATIO -->
                <div class="cr-topbar">
                    <div class="cr-tb-left">
                        <div class="cr-brand" onclick="MyRealityCRM.goNav('home')">
                            <span class="cr-brand-grid">⊞</span>
                            <strong>My Reality</strong>
                            <span class="cr-brand-tag">CRM</span>
                        </div>
                        <button type="button" class="cr-tb-circle" onclick="MyRealityCRM.openModal('packs')" title="Choisir un métier (14 packs)">▶</button>
                        <button type="button" class="cr-tb-circle" onclick="MyRealityCRM.openNewContactModal()" title="Nouveau contact / dossier">+</button>
                        <div class="cr-tb-search">
                            <span>🔍</span>
                            <input type="text" value="${esc(st.search)}" placeholder="Rechercher un contact, bien, véhicule, devis…" oninput="MyRealityCRM.setSearch(this.value)">
                        </div>
                    </div>
                    <div class="cr-tb-right">
                        <button type="button" class="cr-tb-ai" onclick="MyRealityCRM.openModal('ai')" title="Assistant IA CRM">AI</button>
                        <button type="button" class="cr-tb-ico" onclick="MyRealityCRM.openModal('packs')" title="Sélecteur des 14 Métiers">⊞</button>
                        <button type="button" class="cr-tb-ico" onclick="MyRealityCRM.goNav('activities')" title="Activités & Rappels">🔔<i class="cr-notif-dot">${st.activities.filter(a=>!a.done).length}</i></button>
                        <button type="button" class="cr-tb-ico" onclick="MyRealityCRM.goNav('knowledge')" title="Playbooks & Aide">?</button>
                        <button type="button" class="cr-tb-ico" onclick="MyRealityCRM.openModal('settings')" title="Export & Paramètres">⚙</button>
                        <div class="cr-tb-avatar" title="Espace My Reality">MR</div>
                    </div>
                </div>

                <!-- CORPS : SIDEBAR PLUM CREATIO + WORKSPACE BLANC -->
                <div class="cr-body">
                    <aside class="cr-sidebar">
                        <div class="cr-sb-search">
                            <span>🔍</span>
                            <input type="text" value="${esc(st.search)}" placeholder="Filtrer…" oninput="MyRealityCRM.setSearch(this.value)">
                        </div>
                        <button type="button" class="cr-sb-pack-btn" onclick="MyRealityCRM.openModal('packs')">
                            <span>${curPack ? (curPack.icon + ' ' + esc(curPack.short)) : 'Tous les métiers (14)'}</span>
                            <i>▾</i>
                        </button>
                        <nav class="cr-sb-nav">
                            ${navItems.map(item => `
                                <button type="button" class="cr-sb-item ${st.activeNav === item.id ? 'is-active' : ''}" onclick="MyRealityCRM.goNav('${item.id}')">
                                    <span class="cr-sb-ico" style="background:${item.bg}">${item.icon}</span>
                                    <span>${esc(item.label)}</span>
                                </button>
                            `).join('')}
                        </nav>
                    </aside>

                    <div class="cr-workspace">
                        <div class="cr-canvas">
                            ${mainContent}
                        </div>

                        <!-- BARRE D'ONGLETS BLANCHE EN BAS (IDENTIQUE CREATIO) -->
                        <div class="cr-bottom-tabs">
                            <button type="button" class="cr-btab ${st.activeNav === 'home' ? 'is-active' : ''}" onclick="MyRealityCRM.goNav('home')">📁 Comptes</button>
                            <button type="button" class="cr-btab ${st.activeNav === 'contacts' && !activeContact ? 'is-active' : ''}" onclick="MyRealityCRM.closeRecordToList()">🟠 Contacts</button>
                            ${(st.openTabs || []).map(cid => {
                                const tc = st.contacts.find(x => x.id === cid);
                                if (!tc) return '';
                                const isAct = st.activeNav === 'contacts' && st.activeContactId === cid;
                                return `
                                    <div class="cr-btab is-pill ${isAct ? 'is-active' : ''}" onclick="MyRealityCRM.openContact('${tc.id}')">
                                        <span>${esc(tc.name)}</span>
                                        <button type="button" onclick="event.stopPropagation();MyRealityCRM.closeTab('${tc.id}')">×</button>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        renderOverlay();
    }

    /* ======================================================================
       API PUBLIQUE
       ====================================================================== */
    window.MyRealityCRM = {
        render: render,
        refresh: render,
        closeOverlays: function () { activeModal = null; renderOverlay(); },
        openModal: function (type, payload) { activeModal = { type, payload }; renderOverlay(); },
        goNav: function (navId) {
            ensureState();
            st.activeNav = navId;
            if (navId === 'contacts' && !st.activeContactId && st.contacts.length) st.activeContactId = st.contacts[0].id;
            saveState(); render();
        },
        selectPack: function (packId) {
            ensureState();
            st.activePack = packId;
            if (packId !== 'all') {
                const match = st.contacts.find(c => c.packId === packId);
                if (match) {
                    st.activeContactId = match.id;
                    if (!st.openTabs.includes(match.id)) st.openTabs.push(match.id);
                    st.activeNav = 'contacts';
                }
            }
            saveState(); render();
        },
        setSearch: function (val) {
            ensureState();
            st.search = String(val || '');
            if (st.search.trim() && st.activeNav === 'contacts' && st.activeContactId) st.activeContactId = null;
            render();
        },
        openContact: function (cid) {
            ensureState();
            st.activeNav = 'contacts';
            st.activeContactId = cid;
            st.recordSubTab = 'overview';
            if (!st.openTabs.includes(cid)) st.openTabs.push(cid);
            saveState(); render();
        },
        closeRecordToList: function () {
            ensureState();
            st.activeNav = 'contacts';
            st.activeContactId = null;
            saveState(); render();
        },
        closeTab: function (cid) {
            ensureState();
            st.openTabs = st.openTabs.filter(x => x !== cid);
            if (st.activeContactId === cid) st.activeContactId = st.openTabs[0] || null;
            saveState(); render();
        },
        setRecordSubTab: function (tab) { ensureState(); st.recordSubTab = tab; saveState(); render(); },
        setStage: function (cid, idx) {
            ensureState();
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            const pk = packsApi().getPack(c.packId);
            c.stageIdx = idx;
            c.daysAtStage = 1;
            c.history = c.history || [];
            c.history.unshift({ date: todayFr(), type: 'Étape', title: 'Passage à : ' + (pk.stages[idx] || ''), note: 'Mis à jour depuis la barre de progression' });
            saveState(); render();
            toast('✓ Étape mise à jour : ' + (pk.stages[idx] || ''), 'success');
        },
        saveRecord: function () { saveState(); toast('✓ Fiche enregistrée avec succès.', 'success'); },
        updateContactField: function (cid, field, val) {
            ensureState();
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            c[field] = val;
            saveState();
            if (field === 'budget') render();
        },
        updateConfidence: function (cid, val) {
            ensureState();
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            c.confidence = Number(val) || 0;
            c.predictiveScore = Math.min(99, Math.round(c.confidence * 0.9 + 10));
            saveState(); render();
        },
        updateExtra: function (cid, key, val) {
            ensureState();
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            c.extra = c.extra || {};
            c.extra[key] = val;
            saveState();
        },
        updateCalc: function (cid, key, val) {
            ensureState();
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            c[key] = Number(val) || 0;
            saveState(); render();
        },
        toggleChecklist: function (cid, key) {
            ensureState();
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            c.checklist = c.checklist || {};
            c.checklist[key] = !c.checklist[key];
            saveState(); render();
        },
        bumpStat: function (cid, field) {
            ensureState();
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            c[field] = (Number(c[field]) || 0) + 1;
            saveState(); render();
        },
        quickLog: function (cid, type, title) {
            ensureState();
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            if (type === 'Email') c.emailsSent = (Number(c.emailsSent) || 0) + 1;
            if (type === 'Appel') c.callsCount = (Number(c.callsCount) || 0) + 1;
            c.lastVisit = todayFr();
            c.history = c.history || [];
            c.history.unshift({ date: todayFr(), type: type, title: title, note: 'Enregistré en 1 clic' });
            saveState(); render();
            toast('✓ ' + type + ' enregistré dans l’historique.', 'success');
        },
        addTagPrompt: function (cid) {
            const t = window.prompt('Nom du tag à ajouter :');
            if (!t || !t.trim()) return;
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            c.tags = c.tags || [];
            c.tags.push(t.trim());
            saveState(); render();
        },
        removeTag: function (cid, idx) {
            const c = st.contacts.find(x => x.id === cid);
            if (!c || !c.tags) return;
            c.tags.splice(idx, 1);
            saveState(); render();
        },
        openAddRoleModal: function (cid) {
            const name = window.prompt('Nom de l’intervenant :');
            if (!name || !name.trim()) return;
            const role = window.prompt('Rôle (ex : Décideur, Propriétaire, Conjoint, Technicien) :') || 'Intervenant';
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            c.roles = c.roles || [];
            c.roles.push({ name: name.trim(), primary: false, role: role.trim(), influence: 'Moyenne', factor: 'Suivi dossier', loyalty: 'Favorable' });
            saveState(); render();
        },
        openNoteLogModal: function (cid) {
            const txt = window.prompt('Note de suivi / évolution :');
            if (!txt || !txt.trim()) return;
            this.quickLog(cid, 'Note', txt.trim());
        },
        addQuickDoc: function (cid) {
            const name = window.prompt('Nom du document / justificatif (ex : Devis_signe.pdf) :');
            if (!name || !name.trim()) return;
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            c.docs = c.docs || [];
            c.docs.unshift({ name: name.trim(), size: 'Nouveau', status: 'Reçu' });
            saveState(); render();
        },
        sendTemplate: function (cid, channel, name) {
            if (cid) this.quickLog(cid, channel, 'Modèle envoyé : ' + name);
            else toast('✓ Modèle prêt !', 'success');
        },
        scheduleForContact: function (cid, title) {
            const c = st.contacts.find(x => x.id === cid);
            st.activities.unshift({ id: 'a_' + Date.now(), contactId: cid, packId: c ? c.packId : 'vente', date: todayFr(), time: '10h30', title: title, type: 'RDV', done: false });
            saveState();
            pushToAgenda(title, c ? (c.name + ' · ' + c.company + ' (' + c.phone + ')') : '', '10h30 - 11h15');
            render();
        },
        openNewContactModal: function () { this.openModal('new_contact'); },
        submitNewContact: function () {
            const name = (document.getElementById('crNewName')?.value || '').trim();
            if (!name) { toast('Veuillez saisir un nom.', 'info'); return; }
            const packId = document.getElementById('crNewPack')?.value || 'vente';
            const pk = packsApi().getPack(packId);
            const cid = 'c_' + Date.now();
            const initials = name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
            st.contacts.unshift({
                id: cid, packId: packId, name: name,
                company: (document.getElementById('crNewComp')?.value || '').trim() || pk.name,
                role: 'Contact principal',
                ageLoc: (document.getElementById('crNewCity')?.value || '').trim() || 'France',
                phone: (document.getElementById('crNewPhone')?.value || '').trim() || '+33 6 …',
                email: (document.getElementById('crNewEmail')?.value || '').trim() || 'contact@client.fr',
                avatarBg: '#dbeafe', initials: initials, tags: [pk.short, 'Nouveau'],
                stageIdx: 0, daysInFunnel: 1, daysAtStage: 1, emailsSent: 0, callsCount: 0,
                confidence: 70, predictiveScore: 74,
                budget: Number(document.getElementById('crNewBudget')?.value) || 0,
                need: (pk.needs && pk.needs[0]) || 'Nouveau projet',
                createdAt: todayFr(), formsSubmitted: 1, lastVisit: todayFr(), lastDuration: 120, avgDuration: 120,
                openRate: 100, clickRate: 50, extra: {},
                roles: [{ name: name, primary: true, role: 'Contact principal', influence: 'Décisive', factor: 'Qualité & clarté', loyalty: 'Nouveau' }],
                history: [{ date: todayFr(), type: 'Création', title: 'Dossier créé dans ' + pk.name, note: 'Prêt pour qualification' }],
                docs: []
            });
            activeModal = null;
            this.openContact(cid);
            toast('✓ Contact créé : ' + name, 'success');
        },
        deleteContact: function (cid) {
            if (!window.confirm('Supprimer définitivement cette fiche contact ?')) return;
            st.contacts = st.contacts.filter(x => x.id !== cid);
            st.openTabs = st.openTabs.filter(x => x !== cid);
            st.activeContactId = st.openTabs[0] || null;
            saveState(); render();
        },
        openQuoteModal: function (cid) { this.openModal('quote', cid); },
        submitQuote: function () {
            const cid = document.getElementById('crQContact')?.value || '';
            const title = (document.getElementById('crQTitle')?.value || '').trim() || 'Prestation CRM';
            const amount = Number(document.getElementById('crQAmount')?.value) || 0;
            this.createQuickQuote(cid, title, amount);
            activeModal = null;
            renderOverlay();
        },
        createQuickQuote: function (cid, title, amount) {
            const c = st.contacts.find(x => x.id === cid) || st.contacts[0];
            const num = 'DEV-2026-' + (108 + st.quotes.length);
            st.quotes.unshift({ id: 'q_' + Date.now(), num, contactId: c ? c.id : '', packId: c ? c.packId : 'vente', client: c ? c.company : 'Client', title, amount: Number(amount) || 0, status: 'Brouillon', date: todayFr() });
            saveState(); render();
            toast('📄 Devis créé : ' + num + ' (' + fmtEur(amount) + ')', 'success');
        },
        openPrintQuote: function (qid) { this.openModal('print_quote', qid); },
        startDrag: function (cid) { dragContactId = cid; },
        dropOnStage: function (sIdx) { if (dragContactId) { this.setStage(dragContactId, sIdx); dragContactId = null; } },
        openAddCatalogModal: function () {
            const title = window.prompt('Nom du bien / véhicule / matériel / prestation :');
            if (!title || !title.trim()) return;
            const price = Number(window.prompt('Tarif (€) :') || 0);
            const packId = st.activePack === 'all' ? 'vente' : st.activePack;
            st.catalog.unshift({ id: 'cat_' + Date.now(), packId, title: title.trim(), ref: 'REF-' + (st.catalog.length + 10), city: 'Actif', metric: 'Standard', price, status: 'Disponible' });
            saveState(); render();
        },
        openAddActivityModal: function () {
            const title = window.prompt('Objet du RDV / Visite / Chantier / Tournée :');
            if (!title || !title.trim()) return;
            const time = window.prompt('Heure (ex : 14h30) :') || '14h00';
            const packId = st.activePack === 'all' ? 'vente' : st.activePack;
            st.activities.unshift({ id: 'a_' + Date.now(), contactId: st.activeContactId || '', packId, date: todayFr(), time, title: title.trim(), type: 'RDV', done: false });
            saveState(); render();
        },
        toggleActivity: function (aid) {
            const a = st.activities.find(x => x.id === aid);
            if (!a) return;
            a.done = !a.done;
            saveState(); render();
        },
        syncActivityAgenda: function (aid) {
            const a = st.activities.find(x => x.id === aid);
            if (a) pushToAgenda(a.title, a.type + ' · ' + a.date, a.time);
        },
        addQuickCampaign: function () {
            const name = window.prompt('Nom de la campagne de relance :');
            if (!name || !name.trim()) return;
            st.campaigns.unshift({ id: 'cmp_' + Date.now(), packId: st.activePack === 'all' ? 'vente' : st.activePack, name: name.trim(), channel: 'Email + SMS', audience: 25, openRate: 78, status: 'Active' });
            saveState(); render();
        },
        toggleCampaign: function (id) {
            const cm = st.campaigns.find(x => x.id === id);
            if (!cm) return;
            cm.status = cm.status === 'Active' ? 'En pause' : 'Active';
            saveState(); render();
        },
        exportContactToNotes: function (cid) {
            const c = st.contacts.find(x => x.id === cid);
            if (!c) return;
            const pk = packsApi().getPack(c.packId);
            const extraHtml = Object.entries(c.extra || {}).map(([k, v]) => `<li><b>${esc(k)} :</b> ${esc(v)}</li>`).join('');
            const html = `<h1>${esc(c.name)} — ${esc(c.company)}</h1><p><b>Métier :</b> ${esc(pk.name)} · <b>Étape :</b> ${esc(pk.stages[c.stageIdx] || '')} · <b>Budget :</b> ${fmtEur(c.budget)} · <b>Confiance :</b> ${c.confidence}%</p><p><b>Tél :</b> ${esc(c.phone)} · <b>Email :</b> ${esc(c.email)}</p>${extraHtml ? '<h3>Détails métier</h3><ul>' + extraHtml + '</ul>' : ''}<h3>Historique récent</h3><ul>${(c.history || []).map(h => `<li><b>${esc(h.date)} (${esc(h.type)}) :</b> ${esc(h.title)} — ${esc(h.note)}</li>`).join('')}</ul>`;
            pushToNotes(c.name + ' (' + pk.short + ')', html);
        },
        exportPackPlaybookToNotes: function (packId) {
            const pk = packsApi().getPack(packId);
            pushToNotes('Playbook CRM · ' + pk.name, `<h1>${pk.icon} Playbook · ${esc(pk.name)}</h1><p>${esc(pk.tagline)}</p><ol>${pk.playbook.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`);
        },
        exportCSV: function () {
            const rows = [['Nom', 'Entreprise', 'Métier', 'Téléphone', 'Email', 'Budget', 'Confiance']].concat(
                st.contacts.map(c => [c.name, c.company, packsApi().getPack(c.packId).name, c.phone, c.email, c.budget, c.confidence + '%'])
            );
            const csv = rows.map(r => r.map(x => '"' + String(x || '').replace(/"/g, '""') + '"').join(';')).join('\n');
            const a = document.createElement('a');
            a.href = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' }));
            a.download = 'MyReality_CRM_Contacts.csv';
            a.click();
        },
        exportJSON: function () {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(new Blob([JSON.stringify(st, null, 2)], { type: 'application/json' }));
            a.download = 'MyReality_CRM_Backup.json';
            a.click();
        },
        resetDemo: function () {
            st = packsApi().buildStarterData();
            saveState(); activeModal = null; render();
            toast('✓ Données de démonstration réinitialisées.', 'success');
        }
    };

    window.renderCrmPage = function () {
        render();
    };
})();
