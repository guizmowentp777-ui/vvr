/* ==========================================================================
   MY REALITY · PLANCHES ARCHIVES DÉCLASSIFIÉES — SCHÉMAS SPIRITUELS TECHNIQUES
   Esthétique authentique « Dossier Déclassifié CIA / Gateway Process / Bentov » :
   · Papier d’archive vieilli (#EFE7D4), tracés à l’encre noire technique (#1A1612)
   · Repères millimétriques, tampons d’archive, figures numérotées (FIG. A / B / C)
   · Format portrait plein cadre (620×820) remplissant 100 % de la moitié gauche
   · Zéro effet IA brillant : pur dessin de schéma scientifique & spirituel gravé
   ========================================================================== */
(function () {
    'use strict';

    /* ---------- 15 EMBLÈMES GRAVÉS POUR LA TABLE DES 15 LOIS ---------- */
    function lawIcon(num) {
        const icons = {
            1: `<circle cx="16" cy="16" r="3.4"/><path d="M16 3v5M16 24v5M3 16h5M24 16h5M6.8 6.8l3.5 3.5M21.7 21.7l3.5 3.5M25.2 6.8l-3.5 3.5M10.3 21.7l-3.5 3.5"/>`,
            2: `<path d="M3 16c2.5-8 5-8 7.5 0s5 8 7.5 0 5-8 7.5 0 2.5 5 3.5 0"/><circle cx="16" cy="16" r="1.4" fill="currentColor"/>`,
            3: `<circle cx="16" cy="16" r="10" stroke-dasharray="2.5 2"/><circle cx="16" cy="16" r="5.5"/><circle cx="16" cy="16" r="2" fill="currentColor"/>`,
            4: `<path d="M9 7v9a7 7 0 0 0 14 0V7"/><path d="M9 10h3.5M19.5 10H23M16 25v4M12 4l4 3 4-3"/>`,
            5: `<path d="M16 4l4 10h-3v14h-2V14h-3l4-10z"/><circle cx="16" cy="26" r="2"/>`,
            6: `<path d="M17 3L8 17h7l-2 12 11-15h-7l2-11z"/>`,
            7: `<path d="M16 5v22M7 11h18M9 11l-3 7h6l-3-7zM23 11l-3 7h6l-3-7zM12 27h8"/>`,
            8: `<path d="M16 4a12 12 0 1 0 12 12"/><path d="M22 4h6v6"/><circle cx="16" cy="16" r="4"/>`,
            9: `<path d="M4 22L16 8l12 14"/><circle cx="10" cy="19" r="2.2"/><circle cx="22" cy="19" r="3.6"/>`,
            10: `<circle cx="16" cy="16" r="11"/><path d="M16 5a5.5 5.5 0 0 1 0 11 5.5 5.5 0 0 0 0 11"/><circle cx="16" cy="10.5" r="1.6" fill="currentColor"/><circle cx="16" cy="21.5" r="1.6"/>`,
            11: `<path d="M16 4v14"/><circle cx="16" cy="22" r="4"/><path d="M7 19c2 4 5.5 6 9 6s7-2 9-6" stroke-dasharray="2 2"/>`,
            12: `<circle cx="12" cy="18" r="5.5"/><path d="M12 23.5V29M9.5 26.5h5"/><circle cx="20" cy="13" r="5.5"/><path d="M24 9l4-4M24 5h4v4"/>`,
            13: `<path d="M16 28V14M16 14c0-5-4-8-8-8 0 4 3 8 8 8zM16 18c0-5 4-8 8-8 0 4-3 8-8 8z"/>`,
            14: `<path d="M16 26S6 19.5 6 12.5A5.5 5.5 0 0 1 16 9a5.5 5.5 0 0 1 10 3.5C26 19.5 16 26 16 26z"/>`,
            15: `<path d="M16 3l3.2 8.8L28 15l-8.8 3.2L16 27l-3.2-8.8L4 15l8.8-3.2L16 3z"/><circle cx="16" cy="15" r="2" fill="currentColor"/>`
        };
        const body = icons[num] || icons[15];
        return `<svg class="mv-law-svg" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
    }

    /* ---------- GABARIT D’ARCHIVE DÉCLASSIFIÉE (620 × 820 PLEIN CADRE) ---------- */
    function dossierSheet(refCode, title, footerNote, bodySvg) {
        return `
            <figure class="mv-dossier-full" role="img" aria-label="${title}">
                <svg class="mv-dossier-svg" viewBox="0 0 620 820" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="mvArchGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#8C7B5E" stroke-opacity="0.13" stroke-width="0.6"/>
                        </pattern>
                        <radialGradient id="mvPaperAge" cx="50%" cy="48%" r="65%">
                            <stop offset="0%" stop-color="#F4EDE0" stop-opacity="0.55"/>
                            <stop offset="100%" stop-color="#DFD3BA" stop-opacity="0.45"/>
                        </radialGradient>
                    </defs>

                    <!-- Fond papier d'archive déclassifié -->
                    <rect x="0" y="0" width="620" height="820" fill="#EFE7D4"/>
                    <rect x="0" y="0" width="620" height="820" fill="url(#mvPaperAge)"/>
                    <rect x="16" y="16" width="588" height="788" fill="url(#mvArchGrid)"/>

                    <!-- Double filet technique + graduations millimétriques -->
                    <rect x="16" y="16" width="588" height="788" stroke="#241E17" stroke-width="1.4"/>
                    <rect x="21" y="21" width="578" height="778" stroke="#6E5D45" stroke-opacity="0.48" stroke-width="0.8"/>

                    <!-- Repères millimétriques latéraux (style planche Gateway / CIA) -->
                    <g stroke="#241E17" stroke-opacity="0.42" stroke-width="0.8">
                        <line x1="16" y1="160" x2="25" y2="160"/><line x1="16" y1="300" x2="25" y2="300"/>
                        <line x1="16" y1="440" x2="25" y2="440"/><line x1="16" y1="580" x2="25" y2="580"/>
                        <line x1="16" y1="720" x2="25" y2="720"/>
                        <line x1="595" y1="160" x2="604" y2="160"/><line x1="595" y1="300" x2="604" y2="300"/>
                        <line x1="595" y1="440" x2="604" y2="440"/><line x1="595" y1="580" x2="604" y2="580"/>
                        <line x1="595" y1="720" x2="604" y2="720"/>
                    </g>

                    <!-- Viseurs d'angle -->
                    <g stroke="#241E17" stroke-width="1">
                        <path d="M28 38h10M33 33v10"/>
                        <path d="M582 38h10M587 33v10"/>
                        <path d="M28 782h10M33 777v10"/>
                        <path d="M582 782h10M587 777v10"/>
                    </g>

                    <!-- En-tête de dossier déclassifié -->
                    <text x="48" y="42" fill="#3D3428" font-family="'Courier New', Consolas, monospace" font-size="10" font-weight="700" letter-spacing="1.2">ARCHIVE DÉCLASSIFIÉE · ${refCode}</text>
                    <text x="48" y="53" fill="#6E5D45" font-family="'Courier New', Consolas, monospace" font-size="8.2" letter-spacing="0.9">CLASSIFICATION : ACCÈS OUVERT · PROTOCOLE D’ÉVEIL</text>
                    <g transform="translate(454, 27) rotate(-2 60 11)">
                        <rect width="120" height="22" rx="2" stroke="#7A2A1E" stroke-width="1.35" fill="#7A2A1E" fill-opacity="0.06"/>
                        <rect x="2.5" y="2.5" width="115" height="17" rx="1" stroke="#7A2A1E" stroke-opacity="0.45" stroke-width="0.6"/>
                        <text x="60" y="14.8" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', Consolas, monospace" font-size="9.5" font-weight="700" letter-spacing="1.6">DÉCLASSIFIÉ</text>
                    </g>
                    <line x1="34" y1="60" x2="586" y2="60" stroke="#241E17" stroke-width="1.15"/>

                    <!-- Titre technique de la planche -->
                    <text x="310" y="85" text-anchor="middle" fill="#18130E" font-family="Cinzel, Georgia, serif" font-size="14" font-weight="700" letter-spacing="1.8">${title}</text>
                    <line x1="88" y1="96" x2="532" y2="96" stroke="#7D643E" stroke-opacity="0.58" stroke-width="0.9"/>

                    <!-- Contenu spécifique du schéma (zone utile y: 108 → 748) -->
                    ${bodySvg}

                    <!-- Pied de dossier technique -->
                    <line x1="34" y1="760" x2="586" y2="760" stroke="#241E17" stroke-width="1"/>
                    <text x="48" y="782" fill="#3D3428" font-family="'Courier New', Consolas, monospace" font-size="9.6">${footerNote}</text>
                    <text x="572" y="782" text-anchor="end" fill="#6E5D45" font-family="'Courier New', Consolas, monospace" font-size="9">PROJET CONSCIENCE · DOC. INTÉGRAL</text>
                </svg>
            </figure>
        `;
    }

    function renderPlate(id, opts) {
        opts = opts || {};

        /* ---------- BULLE 1 · PAGE 1 : COSMOS CONSCIENT & CHAMP QUANTIQUE ---------- */
        if (id === 'dossier_b1p1_cosmos') {
            return dossierSheet(
                'REF. MR-01A · MACRO / MICRO',
                'LE CHAMP QUANTIQUE & LE COSMOS CONSCIENT',
                'FIG. 1.1–1.2 · ANALOGIE TOILE COSMIQUE ↔ RÉSEAU NEURONAL',
                `
                <!-- FIG 1.1 : Toile cosmique / Neurones cosmiques -->
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 1.1 · ARCHITECTURE COSMIQUE (ÉCHELLE GALACTIQUE)</text>
                <circle cx="310" cy="276" r="134" stroke="#241E17" stroke-width="1.4" stroke-dasharray="4 3"/>
                <circle cx="310" cy="276" r="102" stroke="#7D643E" stroke-width="1"/>
                <circle cx="310" cy="276" r="46" stroke="#241E17" stroke-width="1.2" stroke-dasharray="2 3"/>
                <!-- Filaments synaptiques / galactiques -->
                <g stroke="#1C1712" stroke-width="1.25">
                    <line x1="310" y1="276" x2="215" y2="210"/><line x1="310" y1="276" x2="412" y2="216"/>
                    <line x1="310" y1="276" x2="226" y2="346"/><line x1="310" y1="276" x2="404" y2="342"/>
                    <line x1="310" y1="276" x2="310" y2="152"/><line x1="310" y1="276" x2="310" y2="398"/>
                    <line x1="215" y1="210" x2="310" y2="152"/><line x1="412" y1="216" x2="310" y2="152"/>
                    <line x1="215" y1="210" x2="226" y2="346"/><line x1="412" y1="216" x2="404" y2="342"/>
                    <line x1="226" y1="346" x2="310" y2="398"/><line x1="404" y1="342" x2="310" y2="398"/>
                </g>
                <g fill="#1C1712">
                    <circle cx="310" cy="276" r="9" fill="#7D5B2B" stroke="#1C1712" stroke-width="1.5"/>
                    <circle cx="215" cy="210" r="5"/><circle cx="412" cy="216" r="5"/>
                    <circle cx="226" cy="346" r="5"/><circle cx="404" cy="342" r="5"/>
                    <circle cx="310" cy="152" r="5"/><circle cx="310" cy="398" r="5"/>
                </g>
                <!-- Callouts techniques -->
                <g stroke="#241E17" stroke-width="0.9">
                    <line x1="418" y1="214" x2="486" y2="188"/>
                    <line x1="322" y1="276" x2="486" y2="276" stroke-dasharray="2 2"/>
                    <line x1="410" y1="344" x2="486" y2="366"/>
                </g>
                <g font-family="'Courier New', monospace" font-size="9.5" fill="#241E17">
                    <text x="492" y="186" font-weight="700">FILAMENTS</text><text x="492" y="199">GALACTIQUES</text>
                    <text x="492" y="274" font-weight="700" fill="#7A2A1E">LA SOURCE</text><text x="492" y="287">POINT D’ORIGINE</text>
                    <text x="492" y="364" font-weight="700">INTRICATION</text><text x="492" y="377">HORS DISTANCE</text>
                </g>

                <line x1="46" y1="436" x2="574" y2="436" stroke="#7D643E" stroke-opacity="0.45" stroke-dasharray="4 3"/>

                <!-- FIG 1.2 : Comparaison Échelle Macro ↔ Micro -->
                <text x="46" y="464" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 1.2 · ISOMORPHISME : CERVEAU HUMAIN ↔ UNIVERS VIVANT</text>
                <rect x="46" y="482" width="236" height="176" rx="3" fill="#F7F1E3" stroke="#241E17" stroke-width="1.2"/>
                <text x="164" y="505" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">ÉCHELLE NEURONALE (10⁻³ m)</text>
                <circle cx="164" cy="566" r="38" stroke="#241E17" stroke-width="1.2"/>
                <path d="M134 552l30 14 28-16M164 566l-20 28M164 566l24 24M164 566v-34" stroke="#7D5B2B" stroke-width="1.4"/>
                <circle cx="164" cy="566" r="5" fill="#18130E"/>
                <text x="164" y="636" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-size="11.5">86 milliards de neurones connectés</text>

                <g stroke="#7A2A1E" stroke-width="1.6">
                    <line x1="288" y1="570" x2="332" y2="570"/>
                    <polygon points="334,570 326,565 326,575" fill="#7A2A1E"/>
                    <polygon points="286,570 294,565 294,575" fill="#7A2A1E"/>
                </g>

                <rect x="338" y="482" width="236" height="176" rx="3" fill="#F7F1E3" stroke="#241E17" stroke-width="1.2"/>
                <text x="456" y="505" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">ÉCHELLE COSMIQUE (10²⁶ m)</text>
                <circle cx="456" cy="566" r="38" stroke="#241E17" stroke-width="1.2" stroke-dasharray="3 2"/>
                <path d="M426 552l30 14 28-16M456 566l-20 28M456 566l24 24M456 566v-34" stroke="#18130E" stroke-width="1.4"/>
                <circle cx="456" cy="566" r="5" fill="#7D5B2B"/>
                <text x="456" y="636" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-size="11.5">100 milliards de galaxies reliées</text>

                <!-- Encart conclusion technique -->
                <rect x="46" y="676" width="528" height="62" rx="2" fill="#E6DCC4" stroke="#241E17" stroke-width="1"/>
                <text x="310" y="701" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">OBSERVATION CLÉ : UN SEUL TISSU QUANTIQUE VIVANT</text>
                <text x="310" y="722" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-style="italic" font-size="12.5">« Dieu n’est pas extérieur au monde : c’est la Conscience totale qui tisse l’univers. »</text>
                `
            );
        }

        /* ---------- BULLE 1 · PAGE 2 : CERVEAU-RÉCEPTEUR & CONSCIENCE ---------- */
        if (id === 'dossier_b1p2_conscience') {
            return dossierSheet(
                'REF. MR-01B · MODÈLE RÉCEPTEUR',
                'LA CONSCIENCE : DU PRODUCTEUR AU RÉCEPTEUR',
                'FIG. 1.3–1.4 · HYPOTHÈSE DE LA CONSCIENCE NON-LOCALE',
                `
                <!-- FIG 1.3 : Ancien modèle barré vs Nouveau modèle -->
                <text x="46" y="128" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 1.3 · SCHÉMA DE DÉMODULATION DE L’ONDE DE CONSCIENCE</text>

                <!-- Champ non-local supérieur -->
                <rect x="46" y="144" width="528" height="118" rx="3" fill="#F7F1E3" stroke="#241E17" stroke-width="1.2"/>
                <text x="310" y="166" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">CHAMP DE CONSCIENCE NON-LOCAL (PERMANENT · HORS MATIÈRE)</text>
                <path d="M68 206 C 110 176, 152 236, 194 206 S 278 176, 320 206 S 404 236, 446 206 S 514 176, 552 206" stroke="#18130E" stroke-width="1.8"/>
                <path d="M68 224 C 110 194, 152 254, 194 224 S 278 194, 320 224 S 404 254, 446 224 S 514 194, 552 224" stroke="#7D5B2B" stroke-width="1.2" stroke-dasharray="4 3"/>

                <!-- Flèches de descente vers l'antenne crânienne -->
                <g stroke="#241E17" stroke-width="1.4" stroke-dasharray="3 3">
                    <line x1="220" y1="262" x2="274" y2="334"/>
                    <line x1="310" y1="262" x2="310" y2="328"/>
                    <line x1="400" y1="262" x2="346" y2="334"/>
                </g>
                <polygon points="310,334 304,322 316,322" fill="#241E17"/>

                <!-- Silhouette technique crânienne / antenne réceptrice -->
                <circle cx="310" cy="422" r="88" stroke="#241E17" stroke-width="1.6" fill="#F7F1E3"/>
                <circle cx="310" cy="422" r="64" stroke="#7D643E" stroke-width="1" stroke-dasharray="3 3"/>
                <!-- Cerveau / circuits internes stylisés -->
                <path d="M266 420 C 266 382, 304 374, 310 398 C 316 374, 354 382, 354 420 C 354 452, 330 468, 310 462 C 290 468, 266 452, 266 420 Z" stroke="#241E17" stroke-width="1.4" fill="#EFE7D4"/>
                <circle cx="310" cy="422" r="10" fill="#7D5B2B" stroke="#18130E" stroke-width="1.3"/>
                <line x1="310" y1="354" x2="310" y2="492" stroke="#241E17" stroke-opacity="0.35" stroke-dasharray="2 2"/>
                <line x1="238" y1="422" x2="382" y2="422" stroke="#241E17" stroke-opacity="0.35" stroke-dasharray="2 2"/>

                <!-- Callouts gauche / droite -->
                <g stroke="#241E17" stroke-width="1">
                    <line x1="224" y1="398" x2="156" y2="378"/>
                    <line x1="396" y1="398" x2="462" y2="378"/>
                    <line x1="392" y1="454" x2="462" y2="474"/>
                </g>
                <g font-family="'Courier New', monospace" font-size="9.5" fill="#18130E">
                    <text x="48" y="374" font-weight="700">ANTENNE</text><text x="48" y="387">NEURO-ÉLECTRIQUE</text>
                    <text x="468" y="374" font-weight="700">FILTRE CORTICAL</text><text x="468" y="387">TRADUIT EN « JE »</text>
                    <text x="468" y="472" font-weight="700">ANALOGIE RADIO</text><text x="468" y="485">CAPTE SANS CRÉER</text>
                </g>

                <line x1="46" y1="538" x2="574" y2="538" stroke="#7D643E" stroke-opacity="0.45" stroke-dasharray="4 3"/>

                <!-- FIG 1.4 : Comparaison Matérialisme vs Conscience Première -->
                <text x="46" y="564" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 1.4 · CHANGEMENT DE PARADIGME</text>
                <rect x="46" y="580" width="248" height="148" rx="3" fill="#E6DCC4" stroke="#6E5D45" stroke-width="1"/>
                <text x="170" y="604" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">MODÈLE ANCIEN (LIMITÉ)</text>
                <text x="170" y="632" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-size="12">Matière → Cerveau → Conscience</text>
                <line x1="72" y1="628" x2="268" y2="628" stroke="#7A2A1E" stroke-width="1.4"/>
                <text x="170" y="666" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="11.5">Incapable d’expliquer l’expérience</text>
                <text x="170" y="684" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="11.5">intime d’exister et de ressentir.</text>

                <rect x="326" y="580" width="248" height="148" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.5"/>
                <text x="450" y="604" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">MODÈLE RÉCEPTEUR (ACTIF)</text>
                <text x="450" y="632" text-anchor="middle" fill="#18130E" font-family="Georgia, serif" font-weight="700" font-size="12">Conscience → Cerveau → Expérience</text>
                <text x="450" y="666" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="11.5">Si la radio s’éteint, la musique</text>
                <text x="450" y="684" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="11.5">continue d’exister dans l’espace.</text>
                `
            );
        }

        /* ---------- BULLE 1 · PAGE 3 : FRÉQUENCES & RÉSONANCE DE SCHUMANN ---------- */
        if (id === 'dossier_b1p3_frequence') {
            return dossierSheet(
                'REF. MR-01C · SCHUMANN 7,83 Hz',
                'ÉNERGIE, FRÉQUENCE & RÉSONANCE PLANÉTAIRE',
                'FIG. 1.5–1.6 · CAVITÉ IONOSPHÉRIQUE & SPECTRE VIBRATOIRE',
                `
                <!-- FIG 1.5 : Cavité Terre-Ionosphère (Résonance de Schumann) -->
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 1.5 · RÉSONANCE DE SCHUMANN (TERRE ↔ SYSTÈME NERVEUX)</text>
                <circle cx="240" cy="274" r="120" stroke="#241E17" stroke-width="1.2" stroke-dasharray="5 3"/>
                <circle cx="240" cy="274" r="96" stroke="#7D5B2B" stroke-width="1.4"/>
                <circle cx="240" cy="274" r="64" fill="#E6DCC4" stroke="#241E17" stroke-width="1.6"/>
                <!-- Méridiens terrestres -->
                <ellipse cx="240" cy="274" rx="30" ry="64" stroke="#241E17" stroke-opacity="0.45"/>
                <line x1="176" y1="274" x2="304" y2="274" stroke="#241E17" stroke-opacity="0.45"/>
                <text x="240" y="278" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="11" font-weight="700">TERRE</text>
                <!-- Ondes stationnaires dans la cavité -->
                <path d="M138 220 Q 190 174, 240 166 Q 290 174, 342 220" stroke="#7A2A1E" stroke-width="1.5" stroke-dasharray="3 2"/>

                <g stroke="#241E17" stroke-width="1">
                    <line x1="354" y1="226" x2="412" y2="200"/>
                    <line x1="336" y1="274" x2="412" y2="274"/>
                    <line x1="330" y1="322" x2="412" y2="342"/>
                </g>
                <g font-family="'Courier New', monospace" font-size="9.5" fill="#18130E">
                    <text x="418" y="198" font-weight="700">IONOSPHÈRE</text><text x="418" y="211">CAVITÉ RÉSONANTE</text>
                    <text x="418" y="272" font-weight="700" fill="#7A2A1E">7,83 Hz (BASE)</text><text x="418" y="285">POULS DE LA TERRE</text>
                    <text x="418" y="340" font-weight="700">ACCORDAGE</text><text x="418" y="353">CORPS = INSTRUMENT</text>
                </g>

                <line x1="46" y1="422" x2="574" y2="422" stroke="#7D643E" stroke-opacity="0.5" stroke-dasharray="4 3"/>

                <!-- FIG 1.6 : Contraction vs Expansion -->
                <text x="46" y="450" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 1.6 · SIGNATURE ONDULATOIRE DE TON ÉTAT INTÉRIEUR</text>

                <rect x="46" y="468" width="528" height="114" rx="3" fill="#E6DCC4" stroke="#6E5D45"/>
                <text x="66" y="492" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">ÉTAT A · CONTRACTION (FRÉQUENCE BASSE)</text>
                <path d="M66 534 C 130 518, 194 550, 258 534 S 386 518, 450 534 S 522 544, 552 534" stroke="#5A4B38" stroke-width="1.8" stroke-dasharray="4 3"/>
                <text x="66" y="568" fill="#3D3428" font-family="Georgia, serif" font-size="12">Peur · manque · doute · lutte chronique → signal dispersé et faible.</text>

                <rect x="46" y="600" width="528" height="132" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.4"/>
                <text x="66" y="624" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">ÉTAT B · EXPANSION (FRÉQUENCE HAUTE &amp; COHÉRENTE)</text>
                <path d="M66 668 C 86 640, 106 640, 126 668 S 166 696, 186 668 S 226 640, 246 668 S 286 696, 306 668 S 346 640, 366 668 S 406 696, 426 668 S 466 640, 486 668 S 526 696, 552 668" stroke="#18130E" stroke-width="2"/>
                <text x="66" y="714" fill="#18130E" font-family="Georgia, serif" font-weight="700" font-size="12">Calme · clarté · gratitude · certitude sereine → champ électromagnétique puissant.</text>
                `
            );
        }

        /* ---------- BULLE 1 · PAGE 4 : ANESTHÉSIE & MICROTUBULES (HAMEROFF) ---------- */
        if (id === 'dossier_b1p4_microtubules') {
            return dossierSheet(
                'REF. MR-01D · ORCH-OR / HAMEROFF',
                'ANESTHÉSIE, MICROTUBULES & CONSCIENCE QUANTIQUE',
                'FIG. 1.7–1.9 · EFFONDREMENT RÉVERSIBLE DE LA COHÉRENCE QUANTIQUE',
                `
                <!-- FIG 1.7 : Neurone -> Zoom Microtubule -->
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 1.7 · ÉCHAFAUDAGE QUANTIQUE INTRA-NEURONAL (TUBULINE)</text>
                <rect x="46" y="142" width="528" height="190" rx="3" fill="#F7F1E3" stroke="#241E17" stroke-width="1.3"/>
                <text x="310" y="164" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">ÉTAT 1 · COHÉRENCE QUANTIQUE ACTIVE (ÉVEIL CONSCIENT)</text>
                <ellipse cx="116" cy="236" rx="18" ry="44" fill="#E6DCC4" stroke="#18130E" stroke-width="1.5"/>
                <ellipse cx="504" cy="236" rx="18" ry="44" stroke="#18130E" stroke-width="1.5" stroke-dasharray="4 3"/>
                <line x1="116" y1="192" x2="504" y2="192" stroke="#18130E" stroke-width="1.5"/>
                <line x1="116" y1="280" x2="504" y2="280" stroke="#18130E" stroke-width="1.5"/>
                <g stroke="#7D643E" stroke-opacity="0.5">
                    <line x1="175" y1="192" x2="175" y2="280"/><line x1="235" y1="192" x2="235" y2="280"/>
                    <line x1="295" y1="192" x2="295" y2="280"/><line x1="355" y1="192" x2="355" y2="280"/>
                    <line x1="415" y1="192" x2="415" y2="280"/><line x1="465" y1="192" x2="465" y2="280"/>
                </g>
                <path d="M126 236 C 166 196, 206 196, 246 236 S 326 276, 366 236 S 446 196, 496 236" stroke="#7D5B2B" stroke-width="2.4"/>
                <circle cx="186" cy="208" r="4" fill="#18130E"/><circle cx="306" cy="264" r="4" fill="#18130E"/><circle cx="426" cy="208" r="4" fill="#18130E"/>
                <text x="310" y="312" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-size="12">Calcul quantique continu sur d’innombrables états simultanés → Présence consciente.</text>

                <!-- FIG 1.8 : Anesthésie = Prise débranchée -->
                <text x="46" y="362" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 1.8 · INTERVENTION ANESTHÉSIQUE (EFFONDREMENT RÉVERSIBLE)</text>
                <rect x="46" y="378" width="528" height="190" rx="3" fill="#E6DCC4" stroke="#241E17" stroke-width="1.3"/>
                <text x="310" y="400" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">ÉTAT 2 · LIAISON MOLÉCULAIRE → LA PRISE EST DÉBRANCHÉE</text>
                <ellipse cx="116" cy="472" rx="18" ry="44" fill="#DFD3B8" stroke="#18130E" stroke-width="1.5"/>
                <ellipse cx="504" cy="472" rx="18" ry="44" stroke="#18130E" stroke-width="1.5" stroke-dasharray="4 3"/>
                <line x1="116" y1="428" x2="504" y2="428" stroke="#18130E" stroke-width="1.5"/>
                <line x1="116" y1="516" x2="504" y2="516" stroke="#18130E" stroke-width="1.5"/>
                <!-- Molécules anesthésiques -->
                <circle cx="222" cy="444" r="9" fill="#7A2A1E"/><circle cx="330" cy="498" r="9" fill="#7A2A1E"/><circle cx="418" cy="448" r="9" fill="#7A2A1E"/>
                <path d="M132 472 l26-12 22 18" stroke="#5A4B38" stroke-width="1.6" stroke-dasharray="3 3"/>
                <line x1="204" y1="472" x2="438" y2="472" stroke="#7A2A1E" stroke-dasharray="2 6" stroke-width="1.4"/>
                <text x="310" y="548" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="12">Le cerveau reste électriquement actif, mais l’état quantique est interrompu sans dommage.</text>

                <!-- FIG 1.9 : Implication philosophique -->
                <rect x="46" y="592" width="528" height="144" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.2"/>
                <text x="66" y="618" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 1.9 · CONSÉQUENCE EXPÉRIMENTALE (EMI &amp; PERSISTANCE)</text>
                <line x1="66" y1="628" x2="554" y2="628" stroke="#7D643E" stroke-opacity="0.45"/>
                <text x="66" y="654" fill="#241E17" font-family="Georgia, serif" font-size="12.5">• Anesthésie = effondrement réversible de l’interface quantique.</text>
                <text x="66" y="680" fill="#241E17" font-family="Georgia, serif" font-size="12.5">• Mort physique = transition possible vers un état quantique hors mesure.</text>
                <text x="66" y="712" fill="#7A2A1E" font-family="Georgia, serif" font-style="italic" font-size="12.5">Conclusion archive : la conscience dépasse la simple chimie neuronale.</text>
                `
            );
        }

        /* ---------- BULLE 2 · PAGE 1 : ANATOMIE SUBTILE (CORPS-VÉHICULE) ---------- */
        if (id === 'dossier_b2p1_vehicule') {
            return dossierSheet(
                'REF. MR-02A · ANATOMIE SUBTILE',
                'LE CORPS-VÉHICULE & L’ÊTRE SPIRITUEL',
                'FIG. 2.1 · STRATIFICATION DE L’INCARNATION HUMAINE',
                `
                <!-- Axe gradué vertical à gauche -->
                <line x1="56" y1="132" x2="56" y2="720" stroke="#7D643E" stroke-width="1"/>
                <g stroke="#7D643E" stroke-width="1">
                    <line x1="50" y1="180" x2="62" y2="180"/><line x1="50" y1="310" x2="62" y2="310"/>
                    <line x1="50" y1="450" x2="62" y2="450"/><line x1="50" y1="610" x2="62" y2="610"/>
                </g>

                <!-- Silhouette gravée pleine hauteur (style planche ancienne) -->
                <circle cx="218" cy="204" r="56" stroke="#7D5B2B" stroke-width="1.2" stroke-dasharray="4 3"/>
                <circle cx="218" cy="204" r="36" stroke="#241E17" stroke-width="1"/>
                <circle cx="218" cy="204" r="22" fill="#F7F1E3" stroke="#18130E" stroke-width="1.8"/>
                <circle cx="218" cy="204" r="4.5" fill="#7A2A1E"/>
                <!-- Cou & Épaules -->
                <path d="M218 226v24M162 272c14-16 32-22 56-22s42 6 56 22" stroke="#18130E" stroke-width="1.8" stroke-linecap="round"/>
                <!-- Torse -->
                <path d="M172 272l14 148h64l14-148" fill="#F7F1E3" stroke="#18130E" stroke-width="1.7" stroke-linejoin="round"/>
                <!-- Axe central éthérique -->
                <line x1="218" y1="142" x2="218" y2="680" stroke="#7D5B2B" stroke-width="1.2" stroke-dasharray="3 3"/>
                <!-- Bras -->
                <path d="M162 274l-26 124M274 274l26 124" stroke="#18130E" stroke-width="1.7" stroke-linecap="round"/>
                <!-- Centre du cœur -->
                <circle cx="218" cy="326" r="26" stroke="#7D5B2B" stroke-width="1.2" stroke-dasharray="2 2"/>
                <circle cx="218" cy="326" r="12" stroke="#18130E" stroke-width="1.4" fill="#EFE7D4"/>
                <circle cx="218" cy="326" r="4" fill="#7A2A1E"/>
                <!-- Plexus -->
                <polygon points="218,370 232,394 204,394" stroke="#18130E" stroke-width="1.2" fill="none"/>
                <!-- Bassin & Jambes -->
                <path d="M186 420l18 32h28l18-32" stroke="#18130E" stroke-width="1.6"/>
                <path d="M202 452l-16 176M234 452l16 176" stroke="#18130E" stroke-width="1.8" stroke-linecap="round"/>
                <ellipse cx="218" cy="642" rx="76" ry="18" stroke="#7D643E" stroke-dasharray="3 3"/>

                <!-- 4 Symboles alchimiques à gauche -->
                <g stroke="#241E17" stroke-width="1.3">
                    <polygon points="94,170 108,194 80,194"/><text x="94" y="210" text-anchor="middle" stroke="none" fill="#3D3428" font-family="'Courier New', monospace" font-size="9">FEU</text>
                    <polygon points="94,300 108,324 80,324"/><line x1="84" y1="310" x2="104" y2="310"/><text x="94" y="340" text-anchor="middle" stroke="none" fill="#3D3428" font-family="'Courier New', monospace" font-size="9">AIR</text>
                    <polygon points="80,440 108,440 94,464"/><text x="94" y="480" text-anchor="middle" stroke="none" fill="#3D3428" font-family="'Courier New', monospace" font-size="9">EAU</text>
                    <polygon points="80,600 108,600 94,624"/><line x1="84" y1="614" x2="104" y2="614"/><text x="94" y="640" text-anchor="middle" stroke="none" fill="#3D3428" font-family="'Courier New', monospace" font-size="9">TERRE</text>
                </g>

                <!-- Callouts techniques à droite -->
                <g stroke="#18130E" stroke-width="1">
                    <line x1="258" y1="194" x2="348" y2="194"/><circle cx="258" cy="194" r="3" fill="#7A2A1E" stroke="none"/>
                    <line x1="242" y1="242" x2="348" y2="294"/><circle cx="242" cy="242" r="2.8" fill="#18130E" stroke="none"/>
                    <line x1="244" y1="326" x2="348" y2="404"/><circle cx="244" cy="326" r="3" fill="#7A2A1E" stroke="none"/>
                    <line x1="248" y1="538" x2="348" y2="538"/><circle cx="248" cy="538" r="2.8" fill="#18130E" stroke="none"/>
                </g>
                <g font-family="Georgia, serif">
                    <text x="358" y="186" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">I · L’ÂME (LE PILOTE)</text>
                    <text x="358" y="204" fill="#241E17" font-size="12">Ce qui regarde derrière tes yeux.</text>
                    <text x="358" y="220" fill="#4A3F31" font-size="11.5">Éternelle · hors du temps.</text>

                    <text x="358" y="288" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">II · LE MENTAL (FILTRE)</text>
                    <text x="358" y="306" fill="#241E17" font-size="12">Interprète les signaux et construit</text>
                    <text x="358" y="322" fill="#4A3F31" font-size="11.5">l’image du monde extérieur.</text>

                    <text x="358" y="398" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">III · LE CŒUR (ÉMETTEUR)</text>
                    <text x="358" y="416" fill="#241E17" font-size="12">Champ électromagnétique dominant.</text>
                    <text x="358" y="432" fill="#4A3F31" font-size="11.5">Rayonne ta fréquence réelle.</text>

                    <text x="358" y="532" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">IV · LE CORPS (VÉHICULE)</text>
                    <text x="358" y="550" fill="#241E17" font-size="12">Enveloppe matérielle temporaire</text>
                    <text x="358" y="566" fill="#4A3F31" font-size="11.5">permettant d’expérimenter la Terre.</text>
                </g>

                <rect x="46" y="684" width="528" height="54" rx="2" fill="#E6DCC4" stroke="#241E17"/>
                <text x="310" y="716" text-anchor="middle" fill="#18130E" font-family="Georgia, serif" font-style="italic" font-size="13">« Ce que tu vois dehors n’est que le véhicule ; ta vraie nature est à l’intérieur. »</text>
                `
            );
        }

        /* ---------- BULLE 2 · PAGE 2 : AVATAR & MATRICE ---------- */
        if (id === 'dossier_b2p2_avatar') {
            return dossierSheet(
                'REF. MR-02B · INTERFACE AVATAR',
                'PILOTE SUPÉRIEUR ↔ AVATAR TERRESTRE',
                'FIG. 2.2 · RECONNEXION AU TOI SUPÉRIEUR & CLÉS DU JEU',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 2.2 · PROJECTION DE LA CONSCIENCE DANS LA MATRICE 3D</text>

                <!-- Dimension supérieure -->
                <rect x="76" y="146" width="468" height="140" rx="4" fill="#F7F1E3" stroke="#18130E" stroke-width="1.5"/>
                <text x="310" y="172" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="11" font-weight="700">DIMENSION SUPÉRIEURE · TON TOI SUPÉRIEUR (LE PILOTE)</text>
                <circle cx="310" cy="226" r="34" stroke="#7D5B2B" stroke-width="1.4"/>
                <polygon points="310,196 336,242 284,242" stroke="#18130E" stroke-width="1.3"/>
                <polygon points="310,256 336,210 284,210" stroke="#7D5B2B" stroke-width="1.1"/>
                <circle cx="310" cy="226" r="5" fill="#18130E"/>

                <!-- Faisceau de passerelle -->
                <polygon points="274,286 346,286 410,456 210,456" fill="#7D5B2B" fill-opacity="0.1" stroke="#7D5B2B" stroke-dasharray="4 3"/>
                <line x1="310" y1="286" x2="310" y2="456" stroke="#18130E" stroke-width="1.8"/>
                <polygon points="310,458 303,444 317,444" fill="#18130E"/>
                <rect x="206" y="352" width="208" height="36" rx="2" fill="#EFE7D4" stroke="#7A2A1E" stroke-width="1.2"/>
                <text x="310" y="374" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">LA PASSERELLE DE CONSCIENCE</text>

                <!-- Plan 3D / Avatar -->
                <rect x="76" y="458" width="468" height="172" rx="4" fill="#E6DCC4" stroke="#241E17" stroke-width="1.4"/>
                <text x="310" y="484" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">PLAN MATÉRIEL 3D · L’AVATAR DANS LE MIROIR</text>
                <circle cx="212" cy="542" r="22" stroke="#18130E" stroke-width="1.4" fill="#F7F1E3"/>
                <path d="M180 606 c 8-28, 56-28, 64 0" stroke="#18130E" stroke-width="1.5" fill="#F7F1E3"/>
                <g font-family="Georgia, serif" font-size="12" fill="#241E17">
                    <text x="268" y="528" font-weight="700">• Passerelle coupée :</text>
                    <text x="278" y="546">Jeu bloqué · confusion · vie subie.</text>
                    <text x="268" y="578" font-weight="700" fill="#7A2A1E">• Passerelle reconnectée :</text>
                    <text x="278" y="596">Don naturel révélé → Clés du jeu.</text>
                </g>

                <rect x="46" y="654" width="528" height="84" rx="3" fill="#F7F1E3" stroke="#18130E"/>
                <text x="310" y="682" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">INDICE DIRECT DE TA MISSION DE VIE</text>
                <text x="310" y="706" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="12.5">Ce qui est fluide et naturel pour toi là où les autres peinent</text>
                <text x="310" y="724" text-anchor="middle" fill="#7A2A1E" font-family="Georgia, serif" font-style="italic" font-size="12.5">est la signature exacte de ce que tu es venu apporter.</text>
                `
            );
        }

        /* ---------- BULLE 2 · PAGE 3 : INCARNATION & RETARD DU PRÉSENT ---------- */
        if (id === 'dossier_b2p3_incarnation') {
            return dossierSheet(
                'REF. MR-02C · PRISME & PRÉSENT',
                'DESCENTE DANS LA MATIÈRE & RETARD PERCEPTIF',
                'FIG. 2.3–2.4 · SPECTRE ÉMOTIONNEL & DÉCALAGE CÉRÉBRAL (+80 ms)',
                `
                <!-- FIG 2.3 : Prisme de l'incarnation -->
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 2.3 · POURQUOI LA PURE LUMIÈRE CHOISIT LA MATIÈRE</text>
                <rect x="46" y="142" width="528" height="252" rx="3" fill="#F7F1E3" stroke="#241E17" stroke-width="1.3"/>
                <!-- Rayon unique entrant -->
                <line x1="68" y1="274" x2="246" y2="274" stroke="#18130E" stroke-width="2.6"/>
                <text x="150" y="256" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">AMOUR PUR / UNITÉ</text>
                <text x="150" y="294" text-anchor="middle" fill="#5A4B38" font-family="Georgia, serif" font-style="italic" font-size="11">Sans contraste</text>
                <!-- Prisme -->
                <polygon points="296,184 364,334 228,334" fill="#EFE7D4" stroke="#18130E" stroke-width="1.8"/>
                <text x="296" y="308" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">MATIÈRE</text>
                <!-- Rayons diffractés (émotions) -->
                <g stroke="#241E17" stroke-width="1.3">
                    <line x1="330" y1="246" x2="452" y2="196"/>
                    <line x1="336" y1="264" x2="452" y2="240"/>
                    <line x1="342" y1="282" x2="452" y2="284"/>
                    <line x1="348" y1="300" x2="452" y2="328"/>
                </g>
                <g font-family="'Courier New', monospace" font-size="9.5" fill="#18130E">
                    <text x="460" y="200">JOIE &amp; CRÉATION</text>
                    <text x="460" y="244">PEUR &amp; COURAGE</text>
                    <text x="460" y="288">DOULEUR &amp; LEÇON</text>
                    <text x="460" y="332" font-weight="700" fill="#7A2A1E">SE CONNAÎTRE</text>
                </g>
                <text x="310" y="376" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-style="italic" font-size="12">Le contraste terrestre permet à l’âme de ressentir ce qu’elle ne pouvait que savoir.</text>

                <!-- FIG 2.4 : Retard perceptif du cerveau -->
                <text x="46" y="432" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 2.4 · LE CERVEAU NE VOIT JAMAIS LE PRÉSENT EXACT</text>
                <rect x="46" y="450" width="528" height="284" rx="3" fill="#E6DCC4" stroke="#241E17" stroke-width="1.3"/>
                <line x1="88" y1="576" x2="532" y2="576" stroke="#18130E" stroke-width="1.6"/>
                <polygon points="536,576 524,570 524,582" fill="#18130E"/>

                <circle cx="110" cy="576" r="22" fill="#F7F1E3" stroke="#7A2A1E" stroke-width="1.6"/>
                <text x="110" y="580" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">T₀</text>
                <text x="110" y="618" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">LUMIÈRE</text>
                <text x="110" y="633" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="11">Événement réel</text>

                <circle cx="250" cy="576" r="22" fill="#F7F1E3" stroke="#18130E" stroke-width="1.5"/>
                <text x="250" y="580" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">T₁</text>
                <text x="250" y="618" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">ŒIL</text>
                <text x="250" y="633" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="11">Trajet optique</text>

                <circle cx="390" cy="576" r="22" fill="#F7F1E3" stroke="#18130E" stroke-width="1.5"/>
                <text x="390" y="580" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">T₂</text>
                <text x="390" y="618" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">CORTEX</text>
                <text x="390" y="633" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="11">Traitement (+ms)</text>

                <circle cx="510" cy="576" r="22" fill="#18130E" stroke="#7D5B2B" stroke-width="1.6"/>
                <text x="510" y="580" text-anchor="middle" fill="#F2DFAF" font-family="'Courier New', monospace" font-size="10" font-weight="700">T₃</text>
                <text x="510" y="618" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">IMAGE</text>
                <text x="510" y="633" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="11">Passé récent</text>

                <path d="M110 546 C 230 478, 390 478, 510 546" stroke="#7A2A1E" stroke-width="1.3" stroke-dasharray="4 3"/>
                <text x="310" y="502" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">LA CONSCIENCE PRÉCÈDE L’IMAGE CONSTRUITE</text>
                <text x="310" y="704" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="12">Tu vis dans un écho de quelques millisecondes : le vrai présent se vit par présence.</text>
                `
            );
        }

        /* ---------- BULLE 2 · PAGE 4 : TORUS TEMPOREL & L'ARCHITECTE (GATEWAY) ---------- */
        if (id === 'dossier_b2p4_torus') {
            return dossierSheet(
                'REF. MR-02D · GATEWAY / BENTOV',
                'DIAGRAMME DU TORUS TEMPOREL & L’ARCHITECTE',
                'FIG. 2.5–2.6 · MODÈLE TOROÏDAL DE LA MÉMOIRE DU TEMPS',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 2.5 · L’ŒUF COSMIQUE / TORUS TEMPOREL (ARCHIVE GATEWAY)</text>

                <!-- Grand Torus style Wayne McDonnell / Itzhak Bentov -->
                <ellipse cx="310" cy="316" rx="236" ry="138" fill="#F7F1E3" stroke="#18130E" stroke-width="2"/>
                <ellipse cx="310" cy="316" rx="206" ry="112" stroke="#18130E" stroke-width="1.1" stroke-dasharray="5 3"/>
                <ellipse cx="310" cy="316" rx="168" ry="82" stroke="#7D643E" stroke-width="0.9" stroke-dasharray="2 3"/>
                <!-- Boucles toroïdales internes -->
                <path d="M78 316 C 142 238, 250 248, 310 316 C 370 248, 478 238, 542 316" stroke="#18130E" stroke-width="1.7"/>
                <path d="M78 316 C 142 394, 250 384, 310 316 C 370 384, 478 394, 542 316" stroke="#18130E" stroke-width="1.7"/>
                <!-- Axe vertical Point Zéro -->
                <line x1="310" y1="154" x2="310" y2="478" stroke="#7A2A1E" stroke-width="1.5" stroke-dasharray="4 2"/>
                <circle cx="310" cy="316" r="24" fill="#EFE7D4" stroke="#7A2A1E" stroke-width="2"/>
                <circle cx="310" cy="316" r="6" fill="#18130E"/>
                <!-- Flèches de circulation -->
                <polygon points="196,192 212,185 207,201" fill="#18130E"/>
                <polygon points="424,440 408,447 413,431" fill="#18130E"/>

                <!-- Légendes internes -->
                <text x="178" y="302" text-anchor="middle" fill="#241E17" font-family="'Courier New', monospace" font-size="10" font-weight="700">PASSÉ</text>
                <text x="178" y="317" text-anchor="middle" fill="#4A3F31" font-family="'Courier New', monospace" font-size="9">MÉMORISÉ</text>
                <text x="442" y="302" text-anchor="middle" fill="#241E17" font-family="'Courier New', monospace" font-size="10" font-weight="700">FUTUR</text>
                <text x="442" y="317" text-anchor="middle" fill="#4A3F31" font-family="'Courier New', monospace" font-size="9">PROJETÉ</text>
                <text x="310" y="362" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">POINT ZÉRO · ICI</text>
                <text x="310" y="148" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">EXPANSION DE L’ESPACE-TEMPS</text>
                <text x="310" y="494" text-anchor="middle" fill="#3D3428" font-family="'Courier New', monospace" font-size="9.5">BOUCLE DE RÉTROACTION QUANTIQUE</text>

                <line x1="46" y1="518" x2="574" y2="518" stroke="#7D643E" stroke-opacity="0.5" stroke-dasharray="4 3"/>

                <!-- FIG 2.6 : Temps linéaire subi vs Toile de l'Architecte -->
                <text x="46" y="544" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 2.6 · SORTIR DU FILM SUBI POUR DEVENIR L’ARCHITECTE</text>
                <rect x="46" y="560" width="528" height="78" rx="3" fill="#E6DCC4" stroke="#6E5D45"/>
                <text x="66" y="584" fill="#5A4B38" font-family="'Courier New', monospace" font-size="10" font-weight="700">A · RÉCIT LINÉAIRE (CONDITIONNEMENT)</text>
                <line x1="66" y1="606" x2="546" y2="606" stroke="#5A4B38" stroke-width="1.5" stroke-dasharray="4 3"/>
                <text x="66" y="624" fill="#4A3F31" font-family="Georgia, serif" font-size="11.5">Passé subi → Présent automatique → Futur identique (répétition).</text>

                <rect x="46" y="652" width="528" height="88" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.4"/>
                <text x="66" y="676" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">B · POSTURE DE L’ARCHITECTE (POINT ZÉRO)</text>
                <text x="66" y="700" fill="#18130E" font-family="Georgia, serif" font-size="12">Tu n’attends pas l’avenir et tu n’es pas prisonnier du passé : depuis</text>
                <text x="66" y="718" fill="#18130E" font-family="Georgia, serif" font-weight="700" font-size="12">ta fréquence présente, tu façonnnes la toile de ta réalité.</text>
                `
            );
        }

        /* ---------- BULLE 3 · PAGE 1 : DISSOUDRE LE VOILE ---------- */
        if (id === 'dossier_b3p1_voile') {
            return dossierSheet(
                'REF. MR-03A · DISSOLUTION DU VOILE',
                'SYSTÈMES DE CONTRÔLE VS CONSCIENCE ÉVEILLÉE',
                'FIG. 3.1–3.2 · RAMPES DE LANCEMENT ANCIENNES & AMINCISSEMENT DU VOILE',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 3.1 · POURQUOI LA LUCIDITÉ DISSOUT LE CONTRÔLE</text>
                <!-- Pyramide extérieure brisée par le faisceau intérieur -->
                <polygon points="310,162 510,418 110,418" fill="#E6DCC4" stroke="#241E17" stroke-width="1.6"/>
                <line x1="210" y1="290" x2="410" y2="290" stroke="#241E17" stroke-dasharray="4 3"/>
                <line x1="160" y1="354" x2="460" y2="354" stroke="#241E17" stroke-dasharray="4 3"/>
                <!-- Faisceau ascendant de conscience -->
                <line x1="310" y1="448" x2="310" y2="146" stroke="#7A2A1E" stroke-width="3"/>
                <polygon points="310,136 301,154 319,154" fill="#7A2A1E"/>
                <circle cx="310" cy="240" r="24" fill="#F7F1E3" stroke="#7A2A1E" stroke-width="1.8"/>
                <circle cx="310" cy="240" r="7" fill="#7A2A1E"/>
                <text x="310" y="330" text-anchor="middle" fill="#3D3428" font-family="'Courier New', monospace" font-size="10">PEUR · OUBLI · RÉCIT CONTRÔLÉ</text>
                <text x="310" y="392" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">DISSOLUTION PAR LA PRISE DE CONSCIENCE</text>

                <line x1="46" y1="462" x2="574" y2="462" stroke="#7D643E" stroke-opacity="0.5" stroke-dasharray="4 3"/>

                <!-- FIG 3.2 : Convergence des disciplines -->
                <text x="46" y="490" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 3.2 · CONVERGENCE DES SAVOIRS (AMINCISSEMENT DU VOILE)</text>
                <circle cx="242" cy="602" r="74" stroke="#18130E" stroke-width="1.3" fill="#F7F1E3" fill-opacity="0.5"/>
                <circle cx="378" cy="602" r="74" stroke="#18130E" stroke-width="1.3" fill="#F7F1E3" fill-opacity="0.5"/>
                <circle cx="310" cy="552" r="74" stroke="#7A2A1E" stroke-width="1.4" stroke-dasharray="4 3"/>
                <circle cx="310" cy="586" r="12" fill="#7A2A1E"/>
                <text x="310" y="516" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">PHYSIQUE QUANTIQUE</text>
                <text x="150" y="622" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">TEXTES</text>
                <text x="150" y="636" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">ANCIENS</text>
                <text x="470" y="622" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">PSYCHO-</text>
                <text x="470" y="636" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">LOGIE</text>

                <rect x="46" y="688" width="528" height="52" rx="2" fill="#E6DCC4" stroke="#241E17"/>
                <text x="310" y="719" text-anchor="middle" fill="#18130E" font-family="Georgia, serif" font-style="italic" font-size="12.5">« Les temples anciens étaient des rampes de lancement pour la conscience. »</text>
                `
            );
        }

        /* ---------- BULLE 3 · PAGE 2 : SORTIE ASTRALE & SILENCE ---------- */
        if (id === 'dossier_b3p2_astral') {
            return dossierSheet(
                'REF. MR-03B · PROTOCOLE OBE / SILENCE',
                'SORTIE ASTRALE, CHAMP QUANTIQUE & PAIX INTÉRIEURE',
                'FIG. 3.3–3.4 · SÉPARATION DE PHASE & ISOLATION DU BRUIT',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 3.3 · EXPÉRIENCE HORS DU CORPS (DÉCALAGE DE PHASE)</text>
                <rect x="46" y="144" width="528" height="278" rx="3" fill="#F7F1E3" stroke="#241E17" stroke-width="1.3"/>
                <!-- Corps physique horizontal en bas -->
                <line x1="92" y1="364" x2="528" y2="364" stroke="#241E17" stroke-width="1.2"/>
                <ellipse cx="182" cy="348" rx="18" ry="14" stroke="#18130E" stroke-width="1.5" fill="#EFE7D4"/>
                <rect x="204" y="338" width="212" height="22" rx="10" stroke="#18130E" stroke-width="1.5" fill="#EFE7D4"/>
                <text x="310" y="386" text-anchor="middle" fill="#4A3F31" font-family="'Courier New', monospace" font-size="9.5">CORPS PHYSIQUE AU REPOS (ONDES THÊTA · 4–7 Hz)</text>
                <!-- Champ subtil en élévation -->
                <ellipse cx="182" cy="248" rx="18" ry="14" stroke="#7A2A1E" stroke-width="1.4" stroke-dasharray="3 2"/>
                <rect x="204" y="238" width="212" height="22" rx="10" stroke="#7A2A1E" stroke-width="1.4" stroke-dasharray="4 3"/>
                <ellipse cx="310" cy="246" rx="170" ry="58" stroke="#7D5B2B" stroke-width="1" stroke-dasharray="3 4"/>
                <g stroke="#7A2A1E" stroke-width="1.2" stroke-dasharray="2 3">
                    <line x1="230" y1="334" x2="230" y2="268"/><line x1="310" y1="334" x2="310" y2="268"/><line x1="390" y1="334" x2="390" y2="268"/>
                </g>
                <text x="310" y="176" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">CHAMP DE CONSCIENCE ÉTENDU (OBSERVATION NON-LOCALE)</text>

                <text x="46" y="458" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 3.4 · BOUCLIER CONTRE LE BRUIT INFORMATIONNEL</text>
                <rect x="46" y="476" width="528" height="258" rx="3" fill="#E6DCC4" stroke="#241E17" stroke-width="1.3"/>
                <!-- Ondes parasites externes bloquées -->
                <path d="M68 544 l16-14 14 26 16-24 14 20 16-18" stroke="#7A2A1E" stroke-width="1.6"/>
                <path d="M68 624 l16-14 14 26 16-24 14 20 16-18" stroke="#7A2A1E" stroke-width="1.6"/>
                <text x="106" y="676" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">FLUX ANXIOGÈNES</text>
                <!-- Barrière -->
                <line x1="186" y1="500" x2="186" y2="704" stroke="#18130E" stroke-width="3"/>
                <!-- Sanctuaire calme à droite -->
                <circle cx="384" cy="596" r="72" fill="#F7F1E3" stroke="#18130E" stroke-width="1.5"/>
                <circle cx="384" cy="596" r="42" stroke="#7D5B2B" stroke-width="1.1" stroke-dasharray="3 2"/>
                <circle cx="384" cy="596" r="7" fill="#18130E"/>
                <text x="384" y="694" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">CLARTÉ &amp; PAIX INTÉRIEURE PRÉSERVÉES</text>
                `
            );
        }

        /* ---------- BULLE 3 · PAGE 3 : EGO VS ÂME ---------- */
        if (id === 'dossier_b3p3_ego') {
            return dossierSheet(
                'REF. MR-03C · PONT PHASE I → II',
                'ARCHITECTURE DUALE : EGO (MENTAL) VS ÂME',
                'FIG. 3.5 · PASSATION DU POSTE DE COMMANDEMENT',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 3.5 · DEUX CIRCUITS INTERNES : QUI TIENT LE VOLANT ?</text>

                <!-- Circuit A : Ego -->
                <rect x="46" y="148" width="528" height="218" rx="4" fill="#E6DCC4" stroke="#6E5D45" stroke-width="1.4"/>
                <text x="68" y="176" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="11" font-weight="700">CIRCUIT A · LE MENTAL / L’EGO (PROGRAMME DE SURVIE)</text>
                <path d="M74 236 l22-18 18 32 22-28 20 26 22-24 20 20 24-22 20 24" stroke="#7A2A1E" stroke-width="1.6"/>
                <g font-family="Georgia, serif" font-size="12.5" fill="#241E17">
                    <text x="278" y="218">• Commente et juge sans arrêt</text>
                    <text x="278" y="244">• Anticipe le pire &amp; ressasse le passé</text>
                    <text x="278" y="270">• Veut tout micro-contrôler par peur</text>
                </g>
                <rect x="68" y="308" width="484" height="38" rx="2" fill="#DFD3B8" stroke="#6E5D45"/>
                <text x="310" y="331" text-anchor="middle" fill="#4A3F31" font-family="'Courier New', monospace" font-size="10" font-weight="700">DIAGNOSTIC : EXCELLENT OUTIL · MAUVAIS MAÎTRE DE VIE</text>

                <!-- Flèche de bascule -->
                <line x1="310" y1="368" x2="310" y2="438" stroke="#18130E" stroke-width="2.2"/>
                <polygon points="310,446 301,430 319,430" fill="#18130E"/>
                <rect x="196" y="388" width="228" height="30" rx="2" fill="#18130E"/>
                <text x="310" y="407" text-anchor="middle" fill="#F2DFAF" font-family="'Courier New', monospace" font-size="10" font-weight="700">BASCULE VERS LA PHASE II</text>

                <!-- Circuit B : Âme -->
                <rect x="46" y="454" width="528" height="278" rx="4" fill="#F7F1E3" stroke="#18130E" stroke-width="1.8"/>
                <text x="68" y="484" fill="#18130E" font-family="'Courier New', monospace" font-size="11" font-weight="700">CIRCUIT B · L’ÂME / L’OBSERVATEUR (POSTE SOUVERAIN)</text>
                <circle cx="156" cy="586" r="56" stroke="#18130E" stroke-width="1.5"/>
                <circle cx="156" cy="586" r="32" stroke="#7D5B2B" stroke-width="1.2" stroke-dasharray="3 2"/>
                <circle cx="156" cy="586" r="8" fill="#7A2A1E"/>
                <g font-family="Georgia, serif" font-size="12.5" fill="#18130E">
                    <text x="242" y="544">• Présence calme, stable, reliée à la Source</text>
                    <text x="242" y="574">• Observe les pensées sans s’y identifier</text>
                    <text x="242" y="604">• Décide avec lucidité et lâche la crispation</text>
                    <text x="242" y="634" font-weight="700" fill="#7A2A1E">• Prêt pour les exercices pratiques (Bulle 4)</text>
                </g>
                <text x="310" y="704" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-style="italic" font-size="12.5">Fin des bases théoriques : ici commence ta transformation concrète.</text>
                `
            );
        }

        /* ---------- BULLE 4 · PAGE 1 : L'OBSERVATEUR ---------- */
        if (id === 'dossier_b4p1_observateur') {
            return dossierSheet(
                'REF. MR-04A · LOI I · OBSERVATEUR',
                'L’OBSERVATEUR & LES NUAGES MENTAUX',
                'FIG. 4.1 · DISSOCIATION OBSERVATEUR / PENSÉE (-80 % ANXIÉTÉ)',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 4.1 · CHAMP OPTIQUE DE LA CONSCIENCE SILENCIEUSE</text>
                <rect x="46" y="146" width="528" height="444" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.4"/>
                <!-- Couche nuages de pensées -->
                <g stroke="#4A3F31" stroke-width="1.4" fill="#E6DCC4">
                    <path d="M84 236c0-14 12-26 28-26 6-14 22-20 36-14 12-10 30-6 36 8 12 2 22 12 22 26 0 14-10 22-24 22h-74c-14 0-24-6-24-16z"/>
                    <path d="M236 218c0-14 12-26 28-26 6-14 24-20 38-14 12-10 34-6 40 8 14 2 24 12 24 26 0 14-12 22-26 22h-78c-14 0-26-6-26-16z"/>
                    <path d="M402 240c0-14 12-24 26-24 6-12 20-18 34-12 10-10 28-6 34 8 12 2 20 12 20 24 0 12-10 20-22 20h-68c-14 0-24-6-24-16z"/>
                </g>
                <g fill="#241E17" font-family="'Courier New', monospace" font-size="9.5" text-anchor="middle">
                    <text x="146" y="236">DOUTES</text>
                    <text x="302" y="218">PENSÉES PASSAGÈRES</text>
                    <text x="458" y="240">PEURS EGO</text>
                </g>
                <!-- Lignes de visée de l'Observateur -->
                <g stroke="#7D5B2B" stroke-width="1.1" stroke-dasharray="4 4">
                    <line x1="310" y1="454" x2="146" y2="262"/>
                    <line x1="310" y1="454" x2="302" y2="248"/>
                    <line x1="310" y1="454" x2="458" y2="264"/>
                </g>
                <!-- Grand Œil géométrique de l'Observateur -->
                <circle cx="310" cy="458" r="82" stroke="#7D643E" stroke-dasharray="3 3"/>
                <path d="M234 458 C 266 414, 354 414, 386 458 C 354 502, 266 502, 234 458 Z" fill="#EFE7D4" stroke="#18130E" stroke-width="2"/>
                <circle cx="310" cy="458" r="22" stroke="#7A2A1E" stroke-width="1.6"/>
                <circle cx="310" cy="458" r="7" fill="#18130E"/>
                <text x="310" y="566" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="11" font-weight="700">L’OBSERVATEUR (TON ÂME · LE CIEL IMMOBILE)</text>

                <!-- Encart réduction anxiété -->
                <rect x="46" y="612" width="528" height="122" rx="3" fill="#E6DCC4" stroke="#18130E"/>
                <text x="310" y="644" text-anchor="middle" fill="#18130E" font-family="Cinzel, Georgia, serif" font-size="16" font-weight="700">- 80 % D’EMPRISE DE L’ANXIÉTÉ</text>
                <text x="310" y="674" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="12.5">Dès que tu te demandes « Qui est en train de regarder cette pensée ? »,</text>
                <text x="310" y="696" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="12.5">tu sors instantanément de la prison du mental.</text>
                `
            );
        }

        /* ---------- BULLE 4 · PAGE 2 : MÉTACOGNITION ---------- */
        if (id === 'dossier_b4p2_metacognition') {
            return dossierSheet(
                'REF. MR-04B · NEUROSCIENCES',
                'LA MÉTACOGNITION · CORTEX PRÉFRONTAL ANTÉRIEUR',
                'FIG. 4.2–4.3 · ACTIVATION DU CIRCUIT D’OBSERVATION EN TEMPS RÉEL',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 4.2 · CARTOGRAPHIE CÉRÉBRALE DE LA PAUSE CONSCIENTE</text>
                <rect x="46" y="144" width="528" height="290" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.3"/>
                <!-- Coupe sagittale stylisée du cerveau -->
                <path d="M168 332 C 142 292, 152 212, 224 188 C 282 170, 380 184, 412 246 C 430 282, 416 332, 372 346 C 344 354, 316 346, 298 372 L 266 374 C 258 346, 222 356, 168 332 Z" fill="#EFE7D4" stroke="#18130E" stroke-width="1.8"/>
                <!-- Zone active : Cortex préfrontal antérieur -->
                <path d="M352 208 C 392 222, 416 254, 410 296 C 384 294, 356 280, 344 252 Z" fill="#7A2A1E" fill-opacity="0.22" stroke="#7A2A1E" stroke-width="1.8"/>
                <circle cx="378" cy="256" r="8" fill="#7A2A1E"/>
                <!-- Zone réactionnelle centrale (Amygdale) -->
                <circle cx="272" cy="288" r="14" stroke="#5A4B38" stroke-dasharray="3 2" fill="#E6DCC4"/>

                <g stroke="#18130E" stroke-width="1">
                    <line x1="392" y1="246" x2="454" y2="218"/>
                    <line x1="258" y1="288" x2="112" y2="260"/>
                </g>
                <g font-family="'Courier New', monospace" font-size="9.5">
                    <text x="460" y="212" fill="#7A2A1E" font-weight="700">CORTEX</text>
                    <text x="460" y="225" fill="#7A2A1E" font-weight="700">PRÉFRONTAL</text>
                    <text x="460" y="238" fill="#241E17">OBSERVATION</text>
                    <text x="58" y="256" fill="#4A3F31" font-weight="700">BOUCLE</text>
                    <text x="58" y="269" fill="#4A3F31">RÉACTIVE</text>
                </g>
                <text x="310" y="414" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-style="italic" font-size="12">Cette région n’est pas faite pour réagir : sa fonction unique est d’observer.</text>

                <!-- FIG 4.3 : Circuit 3 étapes -->
                <text x="46" y="468" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 4.3 · INTERRUPTION DU PILOTE AUTOMATIQUE</text>
                <rect x="46" y="486" width="528" height="70" rx="3" fill="#E6DCC4" stroke="#6E5D45"/>
                <text x="68" y="516" fill="#5A4B38" font-family="'Courier New', monospace" font-size="10" font-weight="700">01 · PILOTE AUTOMATIQUE</text>
                <text x="68" y="538" fill="#3D3428" font-family="Georgia, serif" font-size="12">Pensée → Réaction réflexe → Répétition sans conscience.</text>

                <rect x="46" y="572" width="528" height="72" rx="3" fill="#18130E"/>
                <text x="68" y="602" fill="#F2DFAF" font-family="'Courier New', monospace" font-size="10" font-weight="700">02 · LA PAUSE MÉTACOGNITIVE (1 SECONDE)</text>
                <text x="68" y="624" fill="#EFE7D4" font-family="Georgia, serif" font-size="12">Attention tournée vers l’intérieur → Activation du cortex préfrontal antérieur.</text>

                <rect x="46" y="660" width="528" height="74" rx="3" fill="#F7F1E3" stroke="#7A2A1E" stroke-width="1.5"/>
                <text x="68" y="690" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">03 · CHOIX SOUVERAIN</text>
                <text x="68" y="712" fill="#18130E" font-family="Georgia, serif" font-size="12">Tu repères le schéma en temps réel et tu crées une réponse entièrement libre.</text>
                `
            );
        }

        /* ---------- BULLE 4 · PAGE 5 : VAMPIRES ÉNERGÉTIQUES & RESPECT DE SOI ---------- */
        if (id === 'dossier_b4p5_vampires') {
            return dossierSheet(
                'REF. MR-04E · SOUVERAINETÉ DU CHAMP',
                'BOUCLIER ÉNERGÉTIQUE & RESPECT DE SOI',
                'FIG. 4.4–4.5 · PRÉSERVER SA LUMIÈRE POUR SERVIR JUSTE',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 4.4 · FUITE ÉNERGÉTIQUE VS CHAMP SOUVERAIN</text>

                <!-- Cas A : Champ ouvert drainé -->
                <rect x="46" y="146" width="528" height="236" rx="3" fill="#E6DCC4" stroke="#6E5D45" stroke-width="1.2"/>
                <text x="66" y="172" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">ÉTAT A · ABSORPTION SANS LIMITE (ÉPUISEMENT)</text>
                <circle cx="210" cy="272" r="56" stroke="#5A4B38" stroke-dasharray="4 4" fill="#EFE7D4"/>
                <text x="210" y="276" text-anchor="middle" fill="#241E17" font-family="'Courier New', monospace" font-size="10" font-weight="700">TON CHAMP</text>
                <g stroke="#7A2A1E" stroke-width="1.6">
                    <line x1="272" y1="244" x2="380" y2="218"/><polygon points="384,217 372,214 375,224" fill="#7A2A1E"/>
                    <line x1="272" y1="272" x2="380" y2="272"/><polygon points="384,272 373,267 373,277" fill="#7A2A1E"/>
                    <line x1="272" y1="300" x2="380" y2="326"/><polygon points="384,327 375,320 372,330" fill="#7A2A1E"/>
                </g>
                <text x="472" y="256" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">VAMPIRES</text>
                <text x="472" y="272" text-anchor="middle" fill="#4A3F31" font-family="'Courier New', monospace" font-size="9">ÉNERGÉTIQUES</text>
                <text x="472" y="290" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="11">(se nourrissent sans évoluer)</text>

                <!-- Cas B : Champ protégé -->
                <rect x="46" y="402" width="528" height="252" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.5"/>
                <text x="66" y="428" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">ÉTAT B · OBSERVER SANS ABSORBER (CHAMP FERMÉ &amp; CLAIR)</text>
                <circle cx="210" cy="534" r="74" stroke="#18130E" stroke-width="2.2"/>
                <circle cx="210" cy="534" r="52" stroke="#7D5B2B" stroke-width="1.2" fill="#EFE7D4"/>
                <circle cx="210" cy="534" r="8" fill="#18130E"/>
                <text x="210" y="564" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">PAIX INTÉRIEURE</text>
                <g font-family="Georgia, serif" font-size="12" fill="#18130E">
                    <text x="314" y="498" font-weight="700">• Limites calmes et nettes</text>
                    <text x="314" y="528">• Énergie réservée à ceux qui</text>
                    <text x="324" y="546">veulent réellement grandir</text>
                    <text x="314" y="578" font-weight="700" fill="#7A2A1E">• Sélectivité haute fréquence</text>
                </g>

                <rect x="46" y="674" width="528" height="62" rx="2" fill="#18130E"/>
                <text x="310" y="702" text-anchor="middle" fill="#F2DFAF" font-family="Cinzel, Georgia, serif" font-size="12.5" font-weight="600">TON RESPECT POUR TOI-MÊME &gt; TON BESOIN D’ÊTRE AIMÉ</text>
                <text x="310" y="722" text-anchor="middle" fill="#D4C7B0" font-family="Georgia, serif" font-style="italic" font-size="11.5">Une relation juste honore ta paix : elle ne la détruit jamais.</text>
                `
            );
        }

        /* ---------- BULLE 4 · PAGE 6 : ESPACE DE VIE ---------- */
        if (id === 'dossier_b4p6_espace') {
            return dossierSheet(
                'REF. MR-04F · TOPOGRAPHIE DE L’HABITAT',
                'PURIFIER TON CORPS & TON ESPACE DE VIE',
                'FIG. 4.6 · L’EXTÉRIEUR AGIT COMME LE MIROIR DE L’INTÉRIEUR',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 4.6 · PLAN DE CIRCULATION ÉNERGÉTIQUE D’UN LIEU</text>
                <!-- Plan A : Encombré -->
                <rect x="46" y="148" width="246" height="270" rx="3" fill="#E6DCC4" stroke="#6E5D45" stroke-width="1.3"/>
                <text x="169" y="174" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">LIEU SATURÉ / ENCOMBRÉ</text>
                <rect x="74" y="196" width="190" height="156" stroke="#241E17" stroke-width="1.4" fill="#EFE7D4"/>
                <rect x="86" y="210" width="46" height="36" fill="#B8A98E" stroke="#4A3F31"/>
                <rect x="148" y="220" width="52" height="44" fill="#B8A98E" stroke="#4A3F31"/>
                <rect x="94" y="276" width="66" height="48" fill="#B8A98E" stroke="#4A3F31"/>
                <rect x="184" y="286" width="62" height="46" fill="#B8A98E" stroke="#4A3F31"/>
                <path d="M80 344 l28-24-12-22 36-18" stroke="#7A2A1E" stroke-width="1.5" stroke-dasharray="3 3"/>
                <text x="169" y="380" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="11.5">Flux bloqué → Mental enfermé</text>
                <text x="169" y="398" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="9.5">STAGNATION</text>

                <!-- Plan B : Clair -->
                <rect x="328" y="148" width="246" height="270" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.5"/>
                <text x="451" y="174" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">SANCTUAIRE CLAIR &amp; RANGÉ</text>
                <rect x="356" y="196" width="190" height="156" stroke="#18130E" stroke-width="1.5" fill="#FAF6EC"/>
                <path d="M366 334 C 410 296, 424 236, 466 226 C 504 218, 524 256, 536 296" stroke="#7D5B2B" stroke-width="2"/>
                <polygon points="538,302 529,291 541,288" fill="#7D5B2B"/>
                <circle cx="451" cy="274" r="24" stroke="#7D5B2B" stroke-dasharray="3 2"/>
                <text x="451" y="380" text-anchor="middle" fill="#18130E" font-family="Georgia, serif" font-size="11.5">Flux libre → Clarté mentale</text>
                <text x="451" y="398" text-anchor="middle" fill="#7D5B2B" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">HAUTE CIRCULATION</text>

                <!-- 4 Sources d'énergie consommée -->
                <text x="46" y="456" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 4.7 · LES 4 ENTRÉES DE TON TAUX VIBRATOIRE</text>
                <g font-family="'Courier New', monospace" font-size="10">
                    <rect x="46" y="474" width="254" height="108" rx="3" fill="#F7F1E3" stroke="#241E17"/>
                    <text x="64" y="500" fill="#7A2A1E" font-weight="700">1 · CORPS &amp; ASSIETTE</text>
                    <text x="64" y="524" fill="#241E17" font-family="Georgia, serif" font-size="12">Alimentation vivante, eau pure,</text>
                    <text x="64" y="544" fill="#241E17" font-family="Georgia, serif" font-size="12">sommeil réparateur.</text>

                    <rect x="320" y="474" width="254" height="108" rx="3" fill="#F7F1E3" stroke="#241E17"/>
                    <text x="338" y="500" fill="#7A2A1E" font-weight="700">2 · ÉCRANS &amp; CONTENUS</text>
                    <text x="338" y="524" fill="#241E17" font-family="Georgia, serif" font-size="12">Ce que tu regardes nourrit</text>
                    <text x="338" y="544" fill="#241E17" font-family="Georgia, serif" font-size="12">directement ton subconscient.</text>

                    <rect x="46" y="600" width="254" height="108" rx="3" fill="#F7F1E3" stroke="#241E17"/>
                    <text x="64" y="626" fill="#7A2A1E" font-weight="700">3 · USAGE DU TEMPS</text>
                    <text x="64" y="650" fill="#241E17" font-family="Georgia, serif" font-size="12">Te plaindre ou bâtir tes rêves :</text>
                    <text x="64" y="670" fill="#241E17" font-family="Georgia, serif" font-size="12">chaque heure vote ta fréquence.</text>

                    <rect x="320" y="600" width="254" height="108" rx="3" fill="#F7F1E3" stroke="#241E17"/>
                    <text x="338" y="626" fill="#7A2A1E" font-weight="700">4 · LIEU DE VIE</text>
                    <text x="338" y="650" fill="#241E17" font-family="Georgia, serif" font-size="12">Trier, aérer, harmoniser libère</text>
                    <text x="338" y="670" fill="#241E17" font-family="Georgia, serif" font-size="12">immédiatement ton champ.</text>
                </g>
                `
            );
        }

        /* ---------- BULLE 5 · PAGE 1 : PAGE DE GARDE DES 15 LOIS (ASTROLABE D'ARCHIVE) ---------- */
        if (id === 'dossier_b5p1_lois_cover') {
            let spokes = '';
            for (let i = 0; i < 15; i++) {
                const a = (i * 24 - 90) * Math.PI / 180;
                const x1 = 310 + Math.cos(a) * 145;
                const y1 = 412 + Math.sin(a) * 145;
                const x2 = 310 + Math.cos(a) * 228;
                const y2 = 412 + Math.sin(a) * 228;
                const lx = 310 + Math.cos(a) * 204;
                const ly = 412 + Math.sin(a) * 204 + 4;
                spokes += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#7D643E" stroke-opacity="0.65" stroke-width="0.9"/>`;
                spokes += `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.8" fill="#18130E"/>`;
                spokes += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">${String(i + 1).padStart(2, '0')}</text>`;
            }
            return dossierSheet(
                'REF. MR-05A · CODEX DES 15 LOIS',
                'ROUE HARMONIQUE DES 15 LOIS DE L’UNIVERS',
                'PLANCHE DE GARDE · L’ORDRE INVISIBLE DU COSMOS',
                `
                <circle cx="310" cy="412" r="246" stroke="#18130E" stroke-width="1.8" fill="#F7F1E3"/>
                <circle cx="310" cy="412" r="228" stroke="#18130E" stroke-width="1.1"/>
                <circle cx="310" cy="412" r="184" stroke="#7D5B2B" stroke-width="1.2" stroke-dasharray="4 3"/>
                <circle cx="310" cy="412" r="145" stroke="#18130E" stroke-width="1.5" fill="#EFE7D4"/>
                ${spokes}
                <!-- Géométrie sacrée centrale (Fleur de Vie / Étoile) -->
                <circle cx="310" cy="368" r="44" stroke="#7D5B2B" stroke-width="1"/>
                <circle cx="310" cy="456" r="44" stroke="#7D5B2B" stroke-width="1"/>
                <circle cx="272" cy="390" r="44" stroke="#7D5B2B" stroke-width="1"/>
                <circle cx="348" cy="390" r="44" stroke="#7D5B2B" stroke-width="1"/>
                <circle cx="272" cy="434" r="44" stroke="#7D5B2B" stroke-width="1"/>
                <circle cx="348" cy="434" r="44" stroke="#7D5B2B" stroke-width="1"/>
                <circle cx="310" cy="412" r="44" stroke="#18130E" stroke-width="1.5"/>
                <circle cx="310" cy="412" r="12" fill="#7A2A1E"/>
                <text x="310" y="138" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">I · UNITÉ &amp; VIBRATION — II · ÉQUILIBRE &amp; POLARITÉ — III · CRÉATION</text>
                <text x="310" y="704" text-anchor="middle" fill="#18130E" font-family="Cinzel, Georgia, serif" font-size="13" font-weight="700" letter-spacing="2">XV PRINCIPES UNIVERSELS</text>
                <text x="310" y="728" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-style="italic" font-size="12">« Connaître les règles du jeu transforme la lutte aveugle en maîtrise sereine. »</text>
                `
            );
        }

        /* ---------- BULLE 5 · PAGE 3 : HARMONIE DES 15 LOIS ---------- */
        if (id === 'dossier_b5p3_harmonie') {
            return dossierSheet(
                'REF. MR-05C · TRIQUETRA DES LOIS',
                'ARCHITECTURE HARMONIQUE DES 3 FAMILLES',
                'FIG. 5.2 · INTERACTION DES 15 LOIS AUTOUR DE TON ÉTAT D’ÊTRE',
                `
                <circle cx="310" cy="300" r="126" fill="#F7F1E3" fill-opacity="0.7" stroke="#7A2A1E" stroke-width="1.6"/>
                <circle cx="216" cy="458" r="126" fill="#E6DCC4" fill-opacity="0.65" stroke="#18130E" stroke-width="1.6"/>
                <circle cx="404" cy="458" r="126" fill="#E6DCC4" fill-opacity="0.65" stroke="#18130E" stroke-width="1.6"/>
                <circle cx="310" cy="404" r="30" fill="#18130E"/>
                <circle cx="310" cy="404" r="9" fill="#F2DFAF"/>

                <text x="310" y="236" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="11" font-weight="700">FAMILLE I · LOIS 01 À 05</text>
                <text x="310" y="256" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="12">Unité · Vibration · Correspondance</text>
                <text x="310" y="274" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="12">Attraction · Action Inspirée</text>

                <text x="174" y="484" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FAMILLE II</text>
                <text x="174" y="502" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="9.5">LOIS 06 À 10</text>
                <text x="174" y="524" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-size="11.5">Transmutation · Karma</text>
                <text x="174" y="542" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-size="11.5">Relativité · Polarité</text>

                <text x="446" y="484" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FAMILLE III</text>
                <text x="446" y="502" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="9.5">LOIS 11 À 15</text>
                <text x="446" y="524" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-size="11.5">Rythme · Genre · Abondance</text>
                <text x="446" y="542" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-size="11.5">Moindre Effort · Évolution</text>

                <rect x="46" y="640" width="528" height="90" rx="3" fill="#F7F1E3" stroke="#18130E"/>
                <text x="310" y="672" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">AXE CENTRAL · TON ÉTAT D’ÊTRE CONSCIENT</text>
                <text x="310" y="700" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="12.5">Les 15 lois ne s’opposent jamais : elles décrivent 15 facettes d’une seule harmonie.</text>
                `
            );
        }

        /* ---------- BULLE 6 · PAGE 1 : LES 3 COHÉRENCES & LA MERKABA ---------- */
        if (id === 'dossier_b6p1_coherences') {
            return dossierSheet(
                'REF. MR-06A · GÉOMÉTRIE MERKABA',
                'LA TRIADE DE COHÉRENCE & LA MERKABA',
                'FIG. 6.1 · CHAMP ÉLECTROMAGNÉTIQUE CORPS · MENTAL · ESPRIT',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 6.1 · ÉTOILE TÉTRAÉDRIQUE &amp; CHAMP TORIQUE UNIFIÉ</text>
                <!-- Champ torique autour de la Merkaba -->
                <ellipse cx="310" cy="346" rx="214" ry="164" stroke="#7D643E" stroke-dasharray="4 3"/>
                <ellipse cx="310" cy="346" rx="164" ry="164" stroke="#18130E" stroke-width="1.3" fill="#F7F1E3"/>
                <ellipse cx="310" cy="346" rx="94" ry="164" stroke="#7D643E" stroke-opacity="0.5"/>

                <!-- Étoile tétraédrique (Merkaba) -->
                <polygon points="310,192 444,424 176,424" fill="#EFE7D4" fill-opacity="0.7" stroke="#18130E" stroke-width="2"/>
                <polygon points="310,500 444,268 176,268" fill="#7D5B2B" fill-opacity="0.08" stroke="#7A2A1E" stroke-width="1.8"/>
                <circle cx="310" cy="346" r="24" fill="#18130E"/>
                <circle cx="310" cy="346" r="7" fill="#F2DFAF"/>

                <!-- 3 Cartouches des 3 Cohérences en bas -->
                <rect x="46" y="540" width="528" height="58" rx="3" fill="#F7F1E3" stroke="#7A2A1E" stroke-width="1.3"/>
                <text x="64" y="563" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">1 · COHÉRENCE DE L’ESPRIT (TOI SUPÉRIEUR)</text>
                <text x="64" y="584" fill="#241E17" font-family="Georgia, serif" font-size="12">Hors du temps et de l’espace · te guide vers ta plus haute timeline.</text>

                <rect x="46" y="610" width="528" height="58" rx="3" fill="#F7F1E3" stroke="#18130E"/>
                <text x="64" y="633" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">2 · COHÉRENCE DU MENTAL (PERSPECTIVE)</text>
                <text x="64" y="654" fill="#241E17" font-family="Georgia, serif" font-size="12">L’univers est obligé d’être cohérent avec ta façon de voir le monde.</text>

                <rect x="46" y="680" width="528" height="58" rx="3" fill="#E6DCC4" stroke="#18130E"/>
                <text x="64" y="703" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">3 · COHÉRENCE DU CORPS (VÉHICULE PURIFIÉ)</text>
                <text x="64" y="724" fill="#241E17" font-family="Georgia, serif" font-size="12">Santé, toxines libérées, émotions digérées → champ électromagnétique clair.</text>
                `
            );
        }

        /* ---------- BULLE 6 · PAGE 2 : LE MAGNÉTISME ---------- */
        if (id === 'dossier_b6p2_magnetisme') {
            return dossierSheet(
                'REF. MR-06B · POLARITÉ MAGNÉTIQUE',
                'LE MAGNÉTISME : POURSUIVRE VS ATTIRER',
                'FIG. 6.2–6.3 · DYNAMIQUE DES LIGNES DE CHAMP',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 6.2 · POSTURE DE MANQUE (RÉPULSION DU CHAMP)</text>
                <rect x="46" y="144" width="528" height="214" rx="3" fill="#E6DCC4" stroke="#6E5D45" stroke-width="1.3"/>
                <circle cx="152" cy="252" r="36" fill="#EFE7D4" stroke="#7A2A1E" stroke-width="1.6" stroke-dasharray="4 3"/>
                <text x="152" y="256" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">MANQUE</text>
                <g stroke="#7A2A1E" stroke-width="1.6">
                    <path d="M196 230 C 260 202, 330 202, 404 226"/><polygon points="410,228 398,219 396,230" fill="#7A2A1E"/>
                    <path d="M196 274 C 260 302, 330 302, 404 278"/><polygon points="410,276 396,274 398,285" fill="#7A2A1E"/>
                </g>
                <circle cx="470" cy="252" r="36" stroke="#4A3F31" stroke-dasharray="3 3"/>
                <text x="470" y="256" text-anchor="middle" fill="#4A3F31" font-family="'Courier New', monospace" font-size="9.5">RÉSULTAT</text>
                <text x="310" y="336" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="12">Courir après et quémander signale la pénurie → tout glisse entre tes doigts.</text>

                <text x="46" y="394" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 6.3 · POSTURE MAGNÉTIQUE (CONVERGENCE RADIALE)</text>
                <rect x="46" y="412" width="528" height="324" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.6"/>
                <!-- Vortex concentrique convergent -->
                <circle cx="310" cy="566" r="124" stroke="#7D643E" stroke-dasharray="3 4"/>
                <circle cx="310" cy="566" r="88" stroke="#18130E" stroke-width="1.2"/>
                <circle cx="310" cy="566" r="52" stroke="#7A2A1E" stroke-width="1.5"/>
                <circle cx="310" cy="566" r="14" fill="#18130E"/>
                <!-- Flèches convergentes vers le centre -->
                <g stroke="#18130E" stroke-width="1.5">
                    <line x1="154" y1="566" x2="244" y2="566"/><polygon points="250,566 238,560 238,572" fill="#18130E"/>
                    <line x1="466" y1="566" x2="376" y2="566"/><polygon points="370,566 382,560 382,572" fill="#18130E"/>
                    <line x1="310" y1="432" x2="310" y2="500"/><polygon points="310,506 304,494 316,494" fill="#18130E"/>
                </g>
                <text x="310" y="714" text-anchor="middle" fill="#7A2A1E" font-family="Cinzel, Georgia, serif" font-size="13.5" font-weight="700">MOINS TU POURSUIS · PLUS TU ATTIRES</text>
                `
            );
        }

        /* ---------- BULLE 6 · PAGE 3 : ALIGNEMENT & SOURCE ---------- */
        if (id === 'dossier_b6p3_alignement') {
            return dossierSheet(
                'REF. MR-06C · PHASE & RÉSONANCE',
                'ALIGNEMENT FRÉQUENTIEL & ABANDON DU CONTRÔLE',
                'FIG. 6.4–6.5 · INVISIBILITÉ VIBRATOIRE VS RÉSONANCE CONSTRUCTIVE',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 6.4 · OPPOSITION DE PHASE (INVISIBILITÉ À L’ABONDANCE)</text>
                <rect x="46" y="144" width="528" height="230" rx="3" fill="#E6DCC4" stroke="#6E5D45" stroke-width="1.3"/>
                <path d="M72 246 C 112 192, 152 192, 192 246 S 272 300, 312 246 S 392 192, 432 246 S 512 300, 548 246" stroke="#18130E" stroke-width="1.6"/>
                <path d="M72 246 C 112 300, 152 300, 192 246 S 272 192, 312 246 S 392 300, 432 246 S 512 192, 548 246" stroke="#7A2A1E" stroke-width="1.6" stroke-dasharray="4 3"/>
                <text x="310" y="328" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">DÉSIR D’ABONDANCE + IDENTITÉ DE LUTTE = ANNULATION</text>
                <text x="310" y="352" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="11.5">La réalité reste « invisible » non parce qu’elle n’existe pas, mais par défaut d’alignement.</text>

                <text x="46" y="410" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 6.5 · RÉSONANCE EN PHASE (CHEMIN DE MOINDRE RÉSISTANCE)</text>
                <rect x="46" y="428" width="528" height="308" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.6"/>
                <path d="M72 560 C 112 486, 152 486, 192 560 S 272 634, 312 560 S 392 486, 432 560 S 512 634, 548 560" stroke="#18130E" stroke-width="2.4"/>
                <path d="M72 560 C 112 510, 152 510, 192 560 S 272 610, 312 560 S 392 510, 432 560 S 512 610, 548 560" stroke="#7D5B2B" stroke-width="1.5"/>
                <circle cx="192" cy="560" r="5" fill="#7A2A1E"/><circle cx="312" cy="560" r="5" fill="#7A2A1E"/><circle cx="432" cy="560" r="5" fill="#7A2A1E"/>
                <text x="310" y="676" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">LA 3D NE DICTE PAS TA RÉALITÉ : ELLE REFLÈTE TON ÉTAT D’ÊTRE</text>
                <text x="310" y="704" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-style="italic" font-size="12">Lâche le micro-contrôle et laisse l’intelligence universelle orchestrer les détails invisibles.</text>
                `
            );
        }

        /* ---------- BULLE 7 · PAGE 1 & 2 : SAUT QUANTIQUE ---------- */
        if (id === 'dossier_b7p1_saut') {
            return dossierSheet(
                'REF. MR-07A · SAUT DE TIMELINE',
                'MÉCANIQUE DU SAUT QUANTIQUE & RÉALITÉS PARALLÈLES',
                'FIG. 7.1 · CHANGEMENT DE PHASE ENTRE ANCIENNE ET NOUVELLE VERSION',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 7.1 · STRATES DE TIMELINES PARALLÈLES</text>
                <rect x="46" y="146" width="528" height="424" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.4"/>

                <!-- Timeline Haute (Nouvelle Version) -->
                <path d="M74 252 C 200 206, 420 206, 546 252" stroke="#18130E" stroke-width="2.4"/>
                <circle cx="310" cy="218" r="18" fill="#EFE7D4" stroke="#7A2A1E" stroke-width="2"/>
                <circle cx="310" cy="218" r="6" fill="#7A2A1E"/>
                <text x="310" y="182" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">TIMELINE B · TA NOUVELLE VERSION (DÉJÀ EXISTANTE)</text>

                <!-- Strate intermédiaire -->
                <path d="M74 360 C 200 342, 420 342, 546 360" stroke="#7D643E" stroke-opacity="0.45" stroke-dasharray="3 4"/>

                <!-- Timeline Basse (Ancienne Version) -->
                <path d="M74 484 C 200 508, 420 508, 546 484" stroke="#5A4B38" stroke-width="1.6" stroke-dasharray="6 4"/>
                <circle cx="310" cy="498" r="12" stroke="#5A4B38" stroke-width="1.5" fill="#E6DCC4"/>
                <text x="310" y="542" text-anchor="middle" fill="#4A3F31" font-family="'Courier New', monospace" font-size="10" font-weight="700">TIMELINE A · ANCIENNE VERSION (PEURS · CONDITIONNEMENTS)</text>

                <!-- Vecteur vertical de Saut Quantique -->
                <line x1="310" y1="482" x2="310" y2="244" stroke="#7A2A1E" stroke-width="2.4" stroke-dasharray="5 3"/>
                <polygon points="310,236 301,254 319,254" fill="#7A2A1E"/>

                <g font-family="'Courier New', monospace" font-size="10" fill="#18130E" font-weight="700">
                    <text x="334" y="438">1 · CONSCIENTISER L’ANCIEN</text>
                    <text x="334" y="370">2 · DÉFINIR LE NOUVEAU</text>
                    <text x="334" y="302" fill="#7A2A1E">3 · INCARNER PAR COHÉRENCE</text>
                </g>

                <rect x="46" y="594" width="528" height="140" rx="3" fill="#E6DCC4" stroke="#18130E"/>
                <text x="68" y="624" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">PROTOCOLE DES 2 FEUILLES (RITE DE PASSAGE)</text>
                <text x="68" y="654" fill="#241E17" font-family="Georgia, serif" font-size="12.5">• Feuille 1 : Mettre en lumière blocages, peurs et habitudes à déposer.</text>
                <text x="68" y="680" fill="#241E17" font-family="Georgia, serif" font-size="12.5">• Feuille 2 : Mindset, parole, corps, relations et actions du Nouveau Toi.</text>
                <text x="68" y="710" fill="#7A2A1E" font-family="Georgia, serif" font-style="italic" font-size="12">Tu es venu sur Terre apprendre une seule grande leçon : créer.</text>
                `
            );
        }

        /* ---------- BULLE 7 · PAGE 2 : APPRENDRE À CRÉER & STABILISER L'IDENTITÉ ---------- */
        if (id === 'dossier_b7p2_creer') {
            return dossierSheet(
                'REF. MR-07B · SYNTHÈSE CRÉATRICE',
                'APPRENDRE À CRÉER & STABILISER LE NOUVEAU TOI',
                'FIG. 7.1B · PROTOCOLE D’ÉMISSION QUANTIQUE SANS RÉSISTANCE DE L’EGO',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 7.1B · BOUCLE DE CRÉATION CONSCIENTE (4 ÉTAPES)</text>

                <!-- Cercle central de création consciente -->
                <circle cx="310" cy="316" r="150" fill="#F7F1E3" stroke="#18130E" stroke-width="1.5"/>
                <circle cx="310" cy="316" r="118" stroke="#7D643E" stroke-width="1" stroke-dasharray="4 3"/>
                <circle cx="310" cy="316" r="48" fill="#EFE7D4" stroke="#7A2A1E" stroke-width="1.8"/>
                <text x="310" y="312" text-anchor="middle" fill="#18130E" font-family="Cinzel, serif" font-size="11.5" font-weight="700">CRÉER</text>
                <text x="310" y="328" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="8.5" font-weight="700">ÉTAT D’ÊTRE</text>

                <!-- 4 Nœuds cardinaux -->
                <g stroke="#18130E" stroke-width="1.3">
                    <rect x="220" y="144" width="180" height="44" rx="3" fill="#EFE7D4"/>
                    <rect x="220" y="444" width="180" height="44" rx="3" fill="#EFE7D4"/>
                    <rect x="44" y="294" width="144" height="44" rx="3" fill="#E6DCC4"/>
                    <rect x="432" y="294" width="144" height="44" rx="3" fill="#F7F1E3" stroke="#7A2A1E"/>
                </g>
                <g font-family="'Courier New', monospace" font-size="9.5" text-anchor="middle" fill="#18130E" font-weight="700">
                    <text x="310" y="164">1 · INTENTION CLAIRE</text>
                    <text x="310" y="178" font-family="Georgia, serif" font-weight="400" font-size="10.5">Vision sans doute</text>
                    <text x="504" y="314" fill="#7A2A1E">2 · RESSENTI RÉEL</text>
                    <text x="504" y="328" font-family="Georgia, serif" font-weight="400" font-size="10.5">Déjà accompli</text>
                    <text x="310" y="464">3 · LÂCHER L’EGO</text>
                    <text x="310" y="478" font-family="Georgia, serif" font-weight="400" font-size="10.5">Sans forcer le « comment »</text>
                    <text x="116" y="314">4 · STABILISATION</text>
                    <text x="116" y="328" font-family="Georgia, serif" font-weight="400" font-size="10.5">Nouvelle normalité</text>
                </g>

                <!-- Flèches de cycle horaire -->
                <path d="M404 176 Q 478 214, 492 288" stroke="#7A2A1E" stroke-width="1.6" stroke-dasharray="4 2"/>
                <polygon points="493,292 486,280 497,282" fill="#7A2A1E"/>
                <path d="M492 344 Q 478 418, 404 456" stroke="#18130E" stroke-width="1.6" stroke-dasharray="4 2"/>
                <polygon points="400,458 412,459 408,448" fill="#18130E"/>
                <path d="M216 456 Q 142 418, 128 344" stroke="#18130E" stroke-width="1.6" stroke-dasharray="4 2"/>
                <polygon points="127,340 123,352 134,350" fill="#18130E"/>
                <path d="M128 288 Q 142 214, 216 176" stroke="#7D5B2B" stroke-width="1.6" stroke-dasharray="4 2"/>
                <polygon points="220,174 208,173 212,184" fill="#7D5B2B"/>

                <line x1="46" y1="516" x2="574" y2="516" stroke="#7D643E" stroke-opacity="0.45" stroke-dasharray="4 3"/>

                <!-- Tableau d'observation : Ego vs Créateur -->
                <text x="46" y="542" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 7.1C · ÉLIMINATION DES LIMITES AUTO-IMPOSÉES</text>
                <rect x="46" y="560" width="528" height="172" rx="3" fill="#E6DCC4" stroke="#18130E" stroke-width="1.3"/>
                <text x="68" y="590" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">RÈGLE D’OR DE LA STABILISATION IDENTITAIRE :</text>
                <text x="68" y="620" fill="#18130E" font-family="Georgia, serif" font-size="12.5">• Tant que l’ego surveille les preuves extérieures, l’ancienne fréquence revient.</text>
                <text x="68" y="646" fill="#18130E" font-family="Georgia, serif" font-size="12.5">• Dès que tu incarnes calmement ta nouvelle version, la matière s’ajuste.</text>
                <text x="68" y="672" fill="#18130E" font-family="Georgia, serif" font-size="12.5">• Tout est énergie : ta leçon première sur Terre est d’apprendre à créer.</text>
                <text x="310" y="712" text-anchor="middle" fill="#7A2A1E" font-family="Georgia, serif" font-style="italic" font-size="12.5">« Aucune autre limite que celles que tu continues d’accepter en silence. »</text>
                `
            );
        }

        /* ---------- BULLE 7 · PAGE 3 : LES 3 ÉTAPES (RUPTURE · SOLITUDE · GRAND BAIN) ---------- */
        if (id === 'dossier_b7p3_etapes') {
            return dossierSheet(
                'REF. MR-07C · PROTOCOLE D’ÉLÉVATION',
                'LES 3 ÉTAPES DU PASSAGE AU NIVEAU SUPÉRIEUR',
                'FIG. 7.2 · TRAJECTOIRE UNIVERSELLE : RUPTURE · SOLITUDE · GRAND BAIN',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 7.2 · COURBE D’ALTITUDE DES 3 PASSAGES SACRÉS (100 % DES ÂMES)</text>

                <!-- Axe altitude à gauche -->
                <line x1="74" y1="674" x2="74" y2="160" stroke="#18130E" stroke-width="1.5"/>
                <polygon points="74,152 68,166 80,166" fill="#18130E"/>
                <line x1="74" y1="674" x2="554" y2="674" stroke="#18130E" stroke-width="1.5"/>

                <!-- Courbe ascendante -->
                <path d="M96 634 C 170 612, 200 500, 260 442 S 370 340, 444 236 L 520 198" stroke="#7A2A1E" stroke-width="2.4" stroke-dasharray="5 3"/>

                <!-- Palier 3 : Le Grand Bain -->
                <rect x="278" y="176" width="284" height="122" rx="4" fill="#F7F1E3" stroke="#7A2A1E" stroke-width="1.8"/>
                <text x="296" y="204" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="11" font-weight="700">ÉTAPE III · LE GRAND BAIN</text>
                <text x="296" y="232" fill="#18130E" font-family="Georgia, serif" font-size="12">Tu quittes l’illusion de confort.</text>
                <text x="296" y="252" fill="#18130E" font-family="Georgia, serif" font-size="12">Les vraies portes s’ouvrent vers</text>
                <text x="296" y="272" fill="#7A2A1E" font-family="Georgia, serif" font-weight="700" font-size="12">qui tu es réellement venu devenir.</text>

                <!-- Palier 2 : La Solitude -->
                <rect x="184" y="346" width="320" height="126" rx="4" fill="#F7F1E3" stroke="#18130E" stroke-width="1.5"/>
                <text x="202" y="374" fill="#18130E" font-family="'Courier New', monospace" font-size="11" font-weight="700">ÉTAPE II · LA SOLITUDE (LE CREUSET)</text>
                <text x="202" y="402" fill="#241E17" font-family="Georgia, serif" font-size="12">Face-à-face capital avec tes pensées,</text>
                <text x="202" y="422" fill="#241E17" font-family="Georgia, serif" font-size="12">tes peurs et tes anciennes ombres.</text>
                <text x="202" y="446" fill="#4A3F31" font-family="Georgia, serif" font-style="italic" font-size="11.5">Ce n’est pas une punition : c’est ta forge.</text>

                <!-- Palier 1 : La Rupture -->
                <rect x="96" y="518" width="320" height="122" rx="4" fill="#E6DCC4" stroke="#6E5D45" stroke-width="1.4"/>
                <text x="114" y="546" fill="#5A4B38" font-family="'Courier New', monospace" font-size="11" font-weight="700">ÉTAPE I · LA RUPTURE</text>
                <text x="114" y="574" fill="#241E17" font-family="Georgia, serif" font-size="12">Détachement de l’ancien toi, des liens</text>
                <text x="114" y="594" fill="#241E17" font-family="Georgia, serif" font-size="12">et des habitudes qui te retenaient au sol.</text>
                <text x="114" y="618" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="9.5">SIGNAL : LA SOURCE T’ALLÈGE POUR MONTER</text>

                <text x="310" y="724" text-anchor="middle" fill="#18130E" font-family="Georgia, serif" font-style="italic" font-size="12.5">« Si tu traverses la rupture ou la solitude aujourd’hui, c’est que ton heure est venue. »</text>
                `
            );
        }

        /* ---------- BULLE 7 · PAGE 5 : VALEUR & RÉPÉTITION SILENCIEUSE ---------- */
        if (id === 'dossier_b7p5_valeur') {
            return dossierSheet(
                'REF. MR-07E · COURBE DE RÉPÉTITION',
                'VALEUR HUMAINE & RÉPÉTITION SILENCIEUSE',
                'FIG. 7.3 · SEUIL DE BASCULE NEURONAL & ABONDANCE NATURELLE',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 7.3 · EFFET COMPOSÉ DE LA RÉPÉTITION QUOTIDIENNE</text>
                <rect x="46" y="144" width="528" height="314" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.4"/>
                <line x1="88" y1="412" x2="542" y2="412" stroke="#18130E" stroke-width="1.5"/>
                <line x1="88" y1="412" x2="88" y2="174" stroke="#18130E" stroke-width="1.5"/>
                <!-- Courbe exponentielle -->
                <path d="M92 406 C 180 404, 280 398, 344 374 C 414 348, 466 264, 526 184" stroke="#7A2A1E" stroke-width="2.6"/>
                <!-- Ligne point de bascule -->
                <line x1="344" y1="412" x2="344" y2="196" stroke="#7D643E" stroke-dasharray="4 3"/>
                <circle cx="344" cy="374" r="7" fill="#7A2A1E"/>
                <text x="216" y="384" text-anchor="middle" fill="#4A3F31" font-family="'Courier New', monospace" font-size="9.5">ZONE SILENCIEUSE</text>
                <text x="216" y="398" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="11">(sans résultat visible)</text>
                <text x="444" y="294" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">NOUVELLE NORME</text>
                <text x="444" y="310" text-anchor="middle" fill="#18130E" font-family="Georgia, serif" font-size="11.5">Abondance naturelle</text>
                <text x="344" y="434" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">SEUIL DE COHÉRENCE</text>

                <!-- 4 Blocs Alchimie de la Valeur -->
                <text x="46" y="494" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 7.4 · FORMULE CONCRÈTE DE LA MISSION ALIGNÉE</text>
                <g font-family="'Courier New', monospace" font-size="10">
                    <rect x="46" y="512" width="254" height="96" rx="3" fill="#E6DCC4" stroke="#241E17"/>
                    <text x="64" y="538" fill="#18130E" font-weight="700">I · CRÉER DE LA VALEUR</text>
                    <text x="64" y="564" fill="#3D3428" font-family="Georgia, serif" font-size="12">Améliorer réellement la vie des</text>
                    <text x="64" y="582" fill="#3D3428" font-family="Georgia, serif" font-size="12">autres → l’argent suit.</text>

                    <rect x="320" y="512" width="254" height="96" rx="3" fill="#E6DCC4" stroke="#241E17"/>
                    <text x="338" y="538" fill="#18130E" font-weight="700">II · INCONFORT CHOISI</text>
                    <text x="338" y="564" fill="#3D3428" font-family="Georgia, serif" font-size="12">Se défier, faire des erreurs,</text>
                    <text x="338" y="582" fill="#3D3428" font-family="Georgia, serif" font-size="12">agir sans attendre le parfait.</text>

                    <rect x="46" y="624" width="528" height="106" rx="3" fill="#18130E"/>
                    <text x="310" y="658" text-anchor="middle" fill="#F2DFAF" font-family="Cinzel, Georgia, serif" font-size="13" font-weight="700">LE MOUVEMENT EST UNE PRIÈRE</text>
                    <text x="310" y="688" text-anchor="middle" fill="#EFE7D4" font-family="Georgia, serif" font-style="italic" font-size="12.5">« La question qui définit ton avenir n’est pas ce que tu peux réaliser,</text>
                    <text x="310" y="708" text-anchor="middle" fill="#F2DFAF" font-family="Georgia, serif" font-style="italic" font-size="12.5">mais ce que tu es prêt à répéter chaque jour jusqu’à ce que cela devienne réel. »</text>
                </g>
                `
            );
        }

        /* ---------- BULLE 8 · PAGE 1 : HORIZON 2045 ---------- */
        if (id === 'dossier_b8p1_2045') {
            return dossierSheet(
                'REF. MR-08A · PROSPECTIVE 2045',
                'BIFURCATION 2045 · ACCÉLÉRATIONNISME VS CONSCIENCE',
                'FIG. 8.1 · POURQUOI TA MISSION HUMAINE EST VITALE MAINTENANT',
                `
                <text x="46" y="126" fill="#241E17" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">FIG. 8.1 · TRAJECTOIRES HISTORIQUES (2024 → 2045)</text>
                <rect x="46" y="146" width="528" height="412" rx="3" fill="#F7F1E3" stroke="#18130E" stroke-width="1.4"/>

                <!-- Tronc commun -->
                <line x1="72" y1="362" x2="196" y2="362" stroke="#18130E" stroke-width="2.4"/>
                <circle cx="96" cy="362" r="7" fill="#18130E"/>
                <text x="96" y="392" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">2024–2026</text>
                <text x="96" y="407" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="10.5">Willow · IA</text>

                <!-- Point de bifurcation -->
                <circle cx="212" cy="362" r="16" fill="#EFE7D4" stroke="#7A2A1E" stroke-width="2"/>
                <circle cx="212" cy="362" r="5" fill="#7A2A1E"/>
                <text x="192" y="330" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="9.5" font-weight="700">POINT DE CHOIX</text>

                <!-- Branche Haute : Voie Souveraine -->
                <path d="M226 350 C 260 256, 286 220, 322 220" stroke="#18130E" stroke-width="2.4"/>
                <polygon points="328,220 315,213 315,227" fill="#18130E"/>
                <rect x="330" y="168" width="224" height="104" rx="3" fill="#EFE7D4" stroke="#18130E" stroke-width="1.4"/>
                <text x="344" y="192" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">VOIE A · SOUVERAINETÉ</text>
                <text x="344" y="216" fill="#18130E" font-family="Georgia, serif" font-size="12">• Conscience vivante &amp; éveillée</text>
                <text x="344" y="236" fill="#18130E" font-family="Georgia, serif" font-size="12">• Mission humaine irremplaçable</text>
                <text x="344" y="256" fill="#7A2A1E" font-family="Georgia, serif" font-weight="700" font-size="11.5">L’outil sert l’âme.</text>

                <!-- Branche Basse : Voie Accélérée -->
                <path d="M226 374 C 260 456, 286 484, 322 484" stroke="#6E5D45" stroke-width="1.8" stroke-dasharray="5 4"/>
                <polygon points="328,484 315,477 315,491" fill="#6E5D45"/>
                <rect x="330" y="432" width="224" height="104" rx="3" fill="#E6DCC4" stroke="#6E5D45"/>
                <text x="344" y="456" fill="#5A4B38" font-family="'Courier New', monospace" font-size="10" font-weight="700">VOIE B · 2045 MÉCANIQUE</text>
                <text x="344" y="480" fill="#3D3428" font-family="Georgia, serif" font-size="12">• 40 % emplois exposés (FMI)</text>
                <text x="344" y="500" fill="#3D3428" font-family="Georgia, serif" font-size="12">• Délégation totale &amp; oubli</text>
                <text x="344" y="520" fill="#5A4B38" font-family="Georgia, serif" font-style="italic" font-size="11.5">Pilote automatique subi.</text>

                <!-- Note stratégique -->
                <rect x="46" y="582" width="528" height="150" rx="3" fill="#E6DCC4" stroke="#18130E"/>
                <text x="68" y="612" fill="#18130E" font-family="'Courier New', monospace" font-size="10.5" font-weight="700">SYNTHÈSE DU RAPPORT · TON RÔLE AVANT 2045</text>
                <text x="68" y="642" fill="#241E17" font-family="Georgia, serif" font-size="12.5">Les machines peuvent calculer, optimiser et produire sans dormir.</text>
                <text x="68" y="668" fill="#241E17" font-family="Georgia, serif" font-size="12.5">Mais une machine ne possède ni conscience, ni cœur, ni mission d’âme.</text>
                <text x="68" y="702" fill="#7A2A1E" font-family="Georgia, serif" font-weight="700" font-size="12.5">C’est précisément ce que tu viens de réveiller en toi qui fera la différence.</text>
                `
            );
        }

        /* ---------- BULLE 8 · PAGE 2 : SCEAU DE L'OBSERVATEUR SOUVERAIN ---------- */
        if (id === 'dossier_b8p2_sceau') {
            return dossierSheet(
                'REF. MR-08B · SCEAU FINAL',
                'LE SCEAU DE L’OBSERVATEUR SOUVERAIN',
                'PLANCHE FINALE · OBSERVATEUR · ARCHITECTE · CRÉATEUR',
                `
                <circle cx="310" cy="396" r="224" fill="#F7F1E3" stroke="#18130E" stroke-width="2"/>
                <circle cx="310" cy="396" r="204" stroke="#7D5B2B" stroke-width="1.2" stroke-dasharray="4 3"/>
                <circle cx="310" cy="396" r="154" stroke="#18130E" stroke-width="1.6" fill="#EFE7D4"/>
                <!-- 8 Rayons cardinaux -->
                <g stroke="#7D643E" stroke-width="1">
                    <line x1="310" y1="196" x2="310" y2="596"/>
                    <line x1="110" y1="396" x2="510" y2="396"/>
                    <line x1="168" y1="254" x2="452" y2="538"/>
                    <line x1="452" y1="254" x2="168" y2="538"/>
                </g>
                <!-- Étoile souveraine centrale -->
                <polygon points="310,264 424,462 196,462" fill="#F7F1E3" fill-opacity="0.75" stroke="#18130E" stroke-width="2"/>
                <polygon points="310,528 424,330 196,330" fill="#7A2A1E" fill-opacity="0.08" stroke="#7A2A1E" stroke-width="1.8"/>
                <circle cx="310" cy="396" r="32" fill="#18130E"/>
                <circle cx="310" cy="396" r="10" fill="#F2DFAF"/>

                <text x="310" y="156" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="11" font-weight="700" letter-spacing="3">OBSERVATEUR · ARCHITECTE · CRÉATEUR</text>
                <rect x="46" y="646" width="528" height="86" rx="3" fill="#18130E"/>
                <text x="310" y="680" text-anchor="middle" fill="#F2DFAF" font-family="Cinzel, Georgia, serif" font-size="13.5" font-weight="600">« LE DIVIN EST EN MOI »</text>
                <text x="310" y="708" text-anchor="middle" fill="#EFE7D4" font-family="Georgia, serif" font-style="italic" font-size="12.5">Tu te souviens maintenant de qui tu es et de ce que tu es venu bâtir.</text>
                `
            );
        }

        /* ---------- PLANCHES INTERACTIVES SPÉCIALES CONSERVÉES ---------- */
        if (id === 'hawkins_scale_img') {
            return `
                <div class="mv-dossier-chart-sheet">
                    <div class="mv-dcs-head">
                        <span>ARCHIVE DÉCLASSIFIÉE · REF. MR-04D · VIBRATION &amp; ONDES</span>
                        <span class="mv-dcs-stamp">DÉCLASSIFIÉ</span>
                    </div>
                    <h4 class="mv-dcs-title">ÉCHELLE DES VIBRATIONS &amp; LES 5 ONDES CÉRÉBRALES</h4>
                    <figure class="mv-dcs-img-box">
                        <img src="./assets/mission/hawkins_scale.jpg" alt="Échelle des niveaux de conscience et de vibration (de Honte 20 à Illumination 700-1000)" class="mv-chart-img" loading="eager">
                        <figcaption class="mv-dcs-cap">
                            <strong>FIG. 4.4 · Niveaux de Vibration</strong> — Sous 200 : involution (peur, doute, colère) · Dès 200 : évolution (courage, confiance, amour, paix, illumination).
                        </figcaption>
                    </figure>
                    <figure class="mv-dcs-waves">
                        <svg class="mv-plate-svg" viewBox="0 0 680 144" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Les 5 fréquences cérébrales : Delta, Thêta, Alpha, Bêta et Gamma">
                            <rect x="4" y="4" width="672" height="136" rx="3" fill="#F7F1E3" stroke="#241E17" stroke-width="1.2"/>
                            <text x="340" y="25" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="11" font-weight="700" letter-spacing="1.6">FIG. 4.5 · LES 5 BANDES DE FRÉQUENCES CÉRÉBRALES (Hz)</text>
                            <g transform="translate(18, 38)"><rect width="122" height="88" rx="3" fill="#EFE7D4" stroke="#241E17" stroke-width="1"/><text x="61" y="23" text-anchor="middle" fill="#18130E" font-family="Cinzel, Georgia, serif" font-size="10.5" font-weight="700">DELTA</text><text x="61" y="40" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">0,5 – 4 Hz</text><text x="61" y="60" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="11">Sommeil profond</text><text x="61" y="75" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="10.5">&amp; régénération</text></g>
                            <g transform="translate(148, 38)"><rect width="122" height="88" rx="3" fill="#EFE7D4" stroke="#241E17" stroke-width="1"/><text x="61" y="23" text-anchor="middle" fill="#18130E" font-family="Cinzel, Georgia, serif" font-size="10.5" font-weight="700">THÊTA</text><text x="61" y="40" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">4 – 8 Hz</text><text x="61" y="60" text-anchor="middle" fill="#241E17" font-family="Georgia, serif" font-size="11">Intuition, rêve</text><text x="61" y="75" text-anchor="middle" fill="#4A3F31" font-family="Georgia, serif" font-size="10.5">&amp; subconscient</text></g>
                            <g transform="translate(278, 38)"><rect width="124" height="88" rx="3" fill="#E6DCC4" stroke="#7A2A1E" stroke-width="1.6"/><text x="62" y="23" text-anchor="middle" fill="#7A2A1E" font-family="Cinzel, Georgia, serif" font-size="10.5" font-weight="700">ALPHA ★</text><text x="62" y="40" text-anchor="middle" fill="#18130E" font-family="'Courier New', monospace" font-size="10" font-weight="700">8 – 13 Hz</text><text x="62" y="60" text-anchor="middle" fill="#18130E" font-family="Georgia, serif" font-weight="700" font-size="11">Calme, focus</text><text x="62" y="75" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-size="10.5">&amp; confiance</text></g>
                            <g transform="translate(410, 38)"><rect width="122" height="88" rx="3" fill="#EFE7D4" stroke="#6E5D45" stroke-width="1" stroke-dasharray="3 2"/><text x="61" y="23" text-anchor="middle" fill="#4A3F31" font-family="Cinzel, Georgia, serif" font-size="10.5" font-weight="700">BÊTA</text><text x="61" y="40" text-anchor="middle" fill="#5A4B38" font-family="'Courier New', monospace" font-size="10" font-weight="700">13 – 30 Hz</text><text x="61" y="60" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-size="11">Mental agité,</text><text x="61" y="75" text-anchor="middle" fill="#5A4B38" font-family="Georgia, serif" font-size="10.5">stress &amp; peur</text></g>
                            <g transform="translate(540, 38)"><rect width="122" height="88" rx="3" fill="#EFE7D4" stroke="#18130E" stroke-width="1.3"/><text x="61" y="23" text-anchor="middle" fill="#18130E" font-family="Cinzel, Georgia, serif" font-size="10.5" font-weight="700">GAMMA</text><text x="61" y="40" text-anchor="middle" fill="#7A2A1E" font-family="'Courier New', monospace" font-size="10" font-weight="700">&gt; 30 Hz</text><text x="61" y="60" text-anchor="middle" fill="#18130E" font-family="Georgia, serif" font-size="11">Haute lucidité</text><text x="61" y="75" text-anchor="middle" fill="#3D3428" font-family="Georgia, serif" font-size="10.5">&amp; unité d’esprit</text></g>
                        </svg>
                    </figure>
                    <div class="mv-dcs-foot">
                        <span>FIG. 4.4–4.5 · TAUX VIBRATOIRE &amp; FRÉQUENCES CÉRÉBRALES</span>
                        <span>PROJET CONSCIENCE · DOC. INTÉGRAL</span>
                    </div>
                </div>
            `;
        }

        if (id === 'four_zones_svg') {
            const active = opts.activeZone || 'apprentissage';
            const fillFor = z => (active === z ? '#8C6D3B' : '#EFE6D5');
            const opFor = z => (active === z ? '0.24' : '0.45');
            const strokeFor = z => (active === z ? '#7A2A1E' : '#7D6A4E');
            const swFor = z => (active === z ? '2.2' : '1.2');
            return `
                <figure class="mv-art-plate is-parchment-plate">
                    <svg class="mv-plate-svg" viewBox="0 0 680 266" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Les 4 Cercles de Transformation">
                        <rect x="8" y="8" width="664" height="250" rx="4" stroke="#9A845C" stroke-opacity="0.45"/>
                        <text x="340" y="34" text-anchor="middle" fill="#2A2218" font-family="Cinzel, Georgia, serif" font-size="12.5" letter-spacing="2.6" font-weight="600">LES 4 CERCLES DE TRANSFORMATION (CLIQUE UN CERCLE)</text>
                        <g onclick="MissionVieEngine.selectZone('croissance')" style="cursor:pointer"><circle cx="240" cy="148" r="98" fill="${fillFor('croissance')}" fill-opacity="${opFor('croissance')}" stroke="${strokeFor('croissance')}" stroke-width="${swFor('croissance')}"/></g>
                        <g onclick="MissionVieEngine.selectZone('apprentissage')" style="cursor:pointer"><circle cx="240" cy="148" r="74" fill="${fillFor('apprentissage')}" fill-opacity="${opFor('apprentissage')}" stroke="${strokeFor('apprentissage')}" stroke-width="${swFor('apprentissage')}"/></g>
                        <g onclick="MissionVieEngine.selectZone('peur')" style="cursor:pointer"><circle cx="240" cy="148" r="50" fill="${fillFor('peur')}" fill-opacity="${opFor('peur')}" stroke="${strokeFor('peur')}" stroke-width="${swFor('peur')}"/></g>
                        <g onclick="MissionVieEngine.selectZone('confort')" style="cursor:pointer"><circle cx="240" cy="148" r="26" fill="${fillFor('confort')}" fill-opacity="${opFor('confort')}" stroke="${strokeFor('confort')}" stroke-width="${swFor('confort')}"/></g>
                        <circle cx="240" cy="148" r="3" fill="#241D15"/>
                        <g stroke="#5A4B38" stroke-width="1"><line x1="258" y1="148" x2="392" y2="82"/><line x1="286" y1="138" x2="392" y2="128"/><line x1="312" y1="158" x2="392" y2="174"/><line x1="334" y1="180" x2="392" y2="220"/></g>
                        <g font-family="Cinzel, serif" font-size="11" style="cursor:pointer">
                            <text x="402" y="86" fill="${active==='confort'?'#7A2A1E':'#241D15'}" font-weight="700" onclick="MissionVieEngine.selectZone('confort')">I · ZONE DE CONFORT</text>
                            <text x="402" y="132" fill="${active==='peur'?'#7A2A1E':'#241D15'}" font-weight="700" onclick="MissionVieEngine.selectZone('peur')">II · ZONE DE PEUR</text>
                            <text x="402" y="178" fill="${active==='apprentissage'?'#7A2A1E':'#241D15'}" font-weight="700" onclick="MissionVieEngine.selectZone('apprentissage')">III · ZONE D’APPRENTISSAGE</text>
                            <text x="402" y="224" fill="${active==='croissance'?'#7A2A1E':'#241D15'}" font-weight="700" onclick="MissionVieEngine.selectZone('croissance')">IV · ZONE DE CROISSANCE</text>
                        </g>
                        <g font-family="Georgia, serif" font-size="12" fill="#5A4B38">
                            <text x="402" y="102">Sécurité familière · stagnation</text>
                            <text x="402" y="148">Doutes, excuses, regard des autres</text>
                            <text x="402" y="194">Compétences nouvelles · défi</text>
                            <text x="402" y="240">Mission incarnée · nouveaux horizons</text>
                        </g>
                    </svg>
                </figure>
            `;
        }

        return '';
    }

    window.DevPersoMissionArt = {
        lawIcon: lawIcon,
        renderPlate: renderPlate
    };
})();
