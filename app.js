/* ==========================================================================
   SKAROSSERIE — Interactive Engine
   45% Warm Alabaster · 45% Deep Carbon · 5% Copper (Heritage) · 5% Deep Petrol (Prototypen)
   Draggable Split-Curtain · Horizontal Rail · Before/After · Process Stage
   YouTube Click-to-Play Facade · Persistent DE/EN · Hybrid 3-Step Form
   ========================================================================== */

const FORM_ENDPOINT = ""; // Optional: DSGVO-konformer POST-Endpunkt (z. B. WPForms/Formspree/eigener PHP-Mailer)

const TRANSLATIONS = {
  de: {
    skip_link: "Zum Inhalt springen",
    nav_start: "Start",
    nav_heritage: "Heritage",
    nav_proto: "Prototypen & Kleinserien",
    nav_contact: "Kontakt",

    home_eyebrow: "The Impossible Part · Reborn in Metal",
    home_h1: "Wir fertigen, was es nicht mehr gibt — und was es noch nicht gibt.",
    drag_hint: "← Regler ziehen →",
    h_tag: "01 · Heritage & Oldtimer",
    h_portal_title: "Originale rekonstruieren.",
    h_portal_sub: "Sammler, Museen & Concours-Restauration",
    h_portal_cta: "Zu Heritage →",
    p_tag: "02 · Prototypen & Kleinserien",
    p_portal_title: "Zukunft formen.",
    p_portal_sub: "Tier-1, Tier-2, Entwicklung & OEM (1–500 Stk.)",
    p_portal_cta: "Zu Prototypen & Kleinserien →",

    tb1: "Made in Germany · Bretzfeld",
    tb2: "Direkt vom Karosseriebaumeister",
    tb3: "GOM ATOS < 0,02 mm",
    tb4: "NDA-geschützte Entwicklung",
    tb5: "Losgröße 1 bis 500 Stück",

    proof_eyebrow: "Schäfer GmbH · Bretzfeld",
    proof_title: "Wir restaurieren nicht. Wir rekonstruieren Neuteile.",
    proof_lead: "Wir fertigen kompromisslos präzise Neuteile aus Stahl und Aluminium — mit digitaler 3D-Präzision nach historischem Vorbild oder OEM-CAD. Reproduzierbar im Hundertstel-Millimeter-Bereich, mit dem Auge des Meisters veredelt.",
    m1: "Optische Scan- & Prüfgenauigkeit (GOM ATOS)",
    m2: "Höhere Beulsteifigkeit durch Kaltverfestigung",
    m3: "Wirtschaftliche Losgröße für Einzelstück & Kleinserie",
    m4: "Spachtel unter unseren Class-A-Außenhäuten",

    ad_eyebrow: "The Impossible Part · Reborn",
    ad_title: "Vom Schadteil zum Neuteil in reinem Metall.",
    ad_lead: "Wenn Originalteile fehlen oder versagen, schließt unsere True-Metal-Method die Lücke zwischen unbezahlbarem Großserienwerkzeug und reinem Augenmaß.",
    ad_p1: "Schadteil, Gegenseite oder Clay-Modell: Wir digitalisieren berührungslos und rekonstruieren die exakte Soll-Geometrie am Computer.",
    ad_p2: "5-Achs-CNC-Ureol-Tooling & Streckziehen: Nur ein Positivwerkzeug für homogene Kaltverfestigung und hohe Beulsteifigkeit („Invisible Resilience“).",
    ad_p3: "Einbaufertiges Blankblech-Neuteil: 100 % originale Optik, Plug & Play für Restauratoren und geprüfte OEM-Toleranzen bis < 0,02 mm.",

    rail_eyebrow: "Manufaktur-Rundgang",
    rail_title: "Sechs Einblicke in echtes Blech.",
    rail_hint: "SCROLLEN / WISCHEN →",
    rs1: "Streckziehpresse · Class-A",
    rs2: "Handformung · Aufspanntisch",
    rs3: "ZEISS / GOM · 3D-Forensik",
    rs4: "KUKA · Laserschweißen",
    rs5: "Sonderbau · Frontgrill",
    rs6: "5-Achs-CNC · Ureol-Tooling",

    ms_eyebrow: "Verantwortung",
    ms_quote: "„Wir messen, wir raten nicht. Spachtel ist Verrat am Blech.“",
    ms_text: "Bei der Schäfer GmbH sprechen Sie nicht mit einer Hotline, sondern direkt mit dem Meister, der Ihr Bauteil konstruiert, umformt und abnimmt — für private Sammler ebenso wie für Tier-1-, Tier-2-Zulieferer und Entwicklungsabteilungen. Besuchen Sie unsere Manufaktur in Bretzfeld und begutachten Sie unsere Streckziehpresse und reale Werkzeuge vor Ort.",
    ms_cta: "Projekt anfragen →",
    ms_cta2: "Heritage ansehen",
    ms_cta3: "Prototypen & Kleinserien",

    /* HERITAGE */
    h_kicker: "01 · Automotive Heritage · Lost to History. Reborn in Metal.",
    h_h1: "Wir fertigen, was nicht mehr existiert.",
    h_lead: "Wir restaurieren nicht — wir rekonstruieren und fertigen kompromisslos präzise Neuteile aus Stahl und Aluminium. Großflächen bis 3,5 Meter ohne Stückelung, 0 g Spachtel, Plug & Play für Ihre Werkstatt.",
    h_cta: "Heritage-Projekt anfragen →",
    hc_eyebrow: "The Impossible Part · Reborn in Metal",
    hc_title: "Vom verlorenen Original zum perfekten Blankblech.",
    hc_lead: "Anstelle eines ungenauen Vergleichs zeigen wir unsere echte Arbeitsweise in drei klaren Stufen: verformtes Schadteil, digitaler 3D-Zwilling und kaltverfestigtes Class-A-Neuteil.",
    hc_p1: "<strong>3D-Forensik:</strong> Berührungsloser Scan von Fragmenten, beschädigten Originalen oder der intakten Gegenseite auf &lt; 0,02 mm.",
    hc_p2: "<strong>Invisible Resilience &amp; Metal Memory:</strong> Gleichmäßige Kaltverfestigung beim Streckziehen für höhere Beulsteifigkeit als das historische Originalblech.",
    hc_p3: "<strong>Plug &amp; Play für Restauratoren:</strong> Exakte Schnittstellen und Radien ersparen Ihrer Werkstatt dutzende teure Anpassungsstunden.",
    ht_hint: "SCROLLEN ODER STUFE WÄHLEN ↓",
    ht_badge_1: "01 · Schadteil-Befund",
    ht_badge_2: "02 · 3D-Scan & Flächenrückführung",
    ht_badge_3: "03 · Class-A-Blankblech",
    ht_s1_t: "01 · Original-Schadteil",
    ht_s2_t: "02 · 3D-Digitalisierungsnetz",
    ht_s3_t: "03 · Class-A-Neuteil",
    p9_eyebrow: "Prozess-Vergleich · Ausführliche Kette (Reihenfolge A)",
    p9_title: "Jeder Schritt vom Original bis zum geprüften Neuteil.",
    p9_skip: "Überspringen ↓",
    p9_t1: "Bauteil alt",
    p9_t2: "3D-Scan",
    p9_t3: "Polygon-Netz",
    p9_t4: "CNC-Ureol",
    p9_t5: "Handfinish",
    p9_t6: "3D-Messung",
    p9_t7: "Neuteil",
    p9_h1: "01 · Ausgangszustand: Bauteil alt",
    p9_d1: "Verbeulte, korrodierte oder fragmentierte Originalsubstanz — unsere Referenz für Geometrie, Charakter und historische Linienführung.",
    p9_h2: "02 · Optisches 3D-Scannen",
    p9_d2: "Berührungslose Blaulicht-Streifenlichtprojektion mit optischen Referenzmarken erfasst jede Kontur auf unter 0,02 mm.",
    p9_h3: "03 · Punktewolke → Polygonisieren",
    p9_d3: "Aus Millionen Messpunkten entsteht ein geschlossenes 3D-Dreiecksnetz als digitale Grundlage für die Class-A-Flächenrückführung.",
    p9_h4: "04 · Werkzeug 5-Achs-CNC-fräsen",
    p9_d4: "Direkt aus dem CAD entsteht der massive, formstabile Ureol-Formklotz auf unseren 5-Achs-Simultanfräszentren.",
    p9_h5: "05 · Von Hand nacharbeiten (Meisterfinish)",
    p9_d5: "Auf dem gefrästen Klopfwerkzeug vollendet die Meisterhand scharfe Lichtkanten, Radien und Bördelkanten — 0 g Spachtel.",
    p9_h6: "06 · Finale 3D-Validierung (< 0,02 mm)",
    p9_d6: "Der optische Soll/Ist-Abgleich im grünen Toleranzbereich beweist volle Maßhaltigkeit — Plug & Play und einbaufertig.",
    p9_h7: "07 · Einbaufertiges Class-A-Neuteil",
    p9_d7: "Reines, kaltverfestigtes Blankblech mit 100 % originaler Optik und überlegener Beulsteifigkeit (+35 %).",
    hf1: "Großflächen bis 3,5 m ohne Stückelung",
    hf2: "Elastisches Verdichten (Kaltverfestigung)",
    hf3: "Handformung am Ureol-Werkzeug",
    hf4: "Eckold-Kraftformer",
    h_r1_kicker: "True-Metal-Method · Invisible Resilience",
    h_r1_title: "Kaltverfestigung statt weicher Nachfertigung.",
    h_r1_text: "Unter dem Lack entscheidet die Substanz. Beim gezielten Streckziehen über ein einziges gefrästes Positivwerkzeug verdichtet sich das gesamte Blechgefüge — selbst bei vollständigen Dächern, Hauben und Kotflügeln bis 3,5 Meter Länge ohne Stückelung oder Schweißnähte.",
    h_r1_benefit: "<strong>Spürbarer Schutz im Alltag &amp; auf Ausfahrten:</strong> Kein Verformen beim unvorsichtigen Dagegenlehnen in Werkstatt oder Messehalle, geringere Steinschlaganfälligkeit und kein temperaturbedingtes „Ploppen“ („Frosch“) in der Sonne.",
    h_r2_kicker: "Handwerk & Periodenkorrekte Fügetechnik",
    h_r2_title: "Damit Türen wieder satt ins Schloss fallen.",
    h_r2_text: "Maschinen liefern Wiederholgenauigkeit — das letzte Prozent entscheidet das Auge des Meisters. Übergänge, Sicken und Radien entstehen in originalgetreuen Stahl-, Aluminium- und Edelstahlstärken auf Concours-Niveau.",
    h_r2_weld: "<strong>Originale Schweißverfahren:</strong> Periodenkorrekte Handschweißnähte per <strong>WIG, MIG &amp; MAG</strong> im Stil der 1950er und 60er Jahre — ergänzt durch Kaltfügetechnik (Clinchen, Halbhohlstanznieten) für Alu-Stahl-Verbindungen sowie industrielles Laserschweißen.",
    hi_eyebrow: "Referenzen & Substanz",
    hi_title: "Heritage-DNA trifft OEM-Prozesssicherheit.",
    hi1_tag: "Projekt-Referenz · Ikonen",
    hi1_t: "Mercedes-Benz 300 SL",
    hi1_d: "Originale Linienführung, scharfe Lichtkanten und reflexionsfreie Flächen in reinem Metall — wie am Tag der Erstauslieferung.",
    hi2_tag: "Heritage-DNA · Motorsport",
    hi2_t: "Goodwood & 1950er Rennsport",
    hi2_d: "Rekonstruktion unwiederbringlich verlorener Außenhaut- und Rennsportteile ab Losgröße 1 — optisch und gefügetechnisch authentisch.",
    hi3_tag: "Industriebeweis · OEM-Standard",
    hi3_t: "Gelebte Prozesssicherheit",
    hi3_d: "Wer strukturrelevante, lasergeschweißte Kühlböden für Automobilhersteller fertigt, sichert auch bei jedem Klassiker kompromisslose Maßhaltigkeit.",
    hp_eyebrow: "Prozess interaktiv",
    hp_title: "Vier Schritte zum Neuteil.",
    hs1_t: "3D-Forensik",
    hs1_d: "Berührungsloser Blaulicht-Scan empfindlicher Originalsubstanz auf < 0,02 mm.",
    hs2_t: "CAD-Flächenrückführung",
    hs2_d: "Spiegelung intakter Gegenseiten & digitaler Zwilling ohne Werkszeichnung.",
    hs3_t: "Ureol-Form & Streckziehen",
    hs3_d: "Kaltverfestigte Umformung für bis zu +35 % höhere Beulsteifigkeit.",
    hs4_t: "Handfinish & Übergabe",
    hs4_d: "Class-A-Oberfläche ohne Spachtel, sofort bereit für den Lackaufbau.",
    hb_eyebrow: "Erfahrung über 20 Ikonen-Marken",
    hb_title: "Unterstützte Klassiker & Marken.",
    hb_lead: "Unsere Verfahren sind nicht auf Hersteller beschränkt, sondern auf technische Höchstleistung ausgelegt. Besonders tiefe Erfahrung besteht bei:",
    hb_more: "Ihr Fahrzeug fehlt? Sprechen Sie uns an — wir rekonstruieren markenunabhängig jedes Karosserieteil.",
    hmx_eyebrow: "Ehrlicher Vergleich",
    hmx_title: "Spachtel vs. True-Metal-Method.",
    hmx_c0: "Kriterium",
    hmx_c2: "Klassisches Spachteln",
    hmx_r1: "Beulsteifigkeit",
    hmx_r1b: "Geschwächte Restsubstanz",
    hmx_r2: "Spachtelanteil",
    hmx_r2b: "Millimeterdicke Füllschicht",
    hmx_r3: "Langzeitverhalten",
    hmx_r3a: "Elastisch, alterungsfrei",
    hmx_r3b: "Spröde, Rissrisiko",
    hmx_r5: "Alltag & Steinschlag",
    hmx_r5a: "Formstabil, kein „Frosch“-Ploppen",
    hmx_r5b: "Empfindlich gegen Druck & Sonne",
    hmx_r6: "Werkstatt-Montage",
    hmx_r6a: "Plug & Play nach 3D-Scan",
    hmx_r6b: "Dutzende Anpassungsstunden",
    hmx_r4: "Marktwert",
    hmx_r4a: "Concours- & wertbeständig",
    hmx_r4b: "Wertabschlag bei Gutachten",
    hfaq_t: "Häufige Fragen von Sammlern & Restauratoren.",
    hq1: "Was benötigen Sie als Vorlage? Reicht das alte Bauteil aus — oder geht es auch ohne Muster?",
    ha1: "Ja — in den meisten Fällen ist das Originalteil selbst in beschädigtem Zustand die beste Vorlage. Defekte korrigieren wir digital am Computer. Fehlt ein Muster komplett, erstellen wir den digitalen Zwilling über die intakte Gegenseite oder den Bauraum am Fahrzeug.",
    hq2: "Mit welchen Kosten muss ich für ein Einzelteil oder eine Kleinserie rechnen?",
    ha2: "Die Kosten sind so individuell wie Ihr Bauteil und hängen von Komplexität, Größe, Werkzeugaufwand und Material ab. Nach Analyse Ihrer Vorlage erhalten Sie immer ein transparentes, festes Angebot — für eine passgenaue Lösung, die den Wert Ihres Fahrzeugs langfristig sichert.",
    hq3: "Wie lange dauert der Prozess vom Scan bis zum fertigen Bauteil?",
    ha3: "Abhängig von Komplexität und Auslastung dauert ein typisches Heritage-Projekt — vom 3D-Scan über Datenaufbereitung und Werkzeugbau bis zur finalen Fertigung — in der Regel rund 6 Wochen. Sie erhalten von Beginn an einen realistischen Zeitplan.",
    hq4: "Warum sind Ihre Blechteile oft formstabiler als die historischen Originale?",
    ha4: "In den 1950er und 60er Jahren wurden oft weiche Tiefziehbleche eingesetzt, die auf großen Flächen zum „Frosch“ (Beulen und temperaturbedingtem Ploppen) neigten. Durch gezieltes Streckziehen entsteht eine homogene Kaltverfestigung mit bis zu +35 % höherer Beulsteifigkeit — unsere Invisible Resilience bei 100 % originaler Optik.",
    hq5: "Arbeiten Sie mit Ausgleichsmassen (Spachtel)?",
    ha5: "Absolut nicht. Spachtel ist Verrat am Blech. Durch 3D-Forensik und Class-A-Surfacing liefern wir 100 % passgenaue, spachtelfreie Metalloberflächen, die den strengsten Anforderungen von Concours-d’Elegance-Judges standhalten.",
    hq6: "Was ist die Skarosserie True-Metal-Method?",
    ha6: "Unsere 4-stufige Rekonstruktionsmethode: 1. 3D-Forensik (Digitaler Zwilling auf < 0,02 mm), 2. Class-A-Surfacing am Computer, 3. Low-Volume Tooling (materialschonende Ureol-Formwerkzeuge), 4. Stretch-Forming mit Kaltverfestigung für Invisible Resilience.",
    hq7: "Welche Materialien und Schweißverfahren fertigen Sie?",
    ha7: "Tiefziehfähige Stahl-, Aluminium- und Edelstahllegierungen in historisch exakten Blechstärken. Gefügt wird periodenkorrekt per WIG, MIG und MAG im Stil der 1950er/60er Jahre sowie per Clinchen, Halbhohlstanznieten oder Laserschweißen.",
    hq8: "Wie stellen Sie die Passgenauigkeit des nachgefertigten Teils sicher?",
    ha8: "Der hochpräzise 3D-Scan erfasst Originalteil oder Bauraum auf < 0,02 mm genau. Diese Daten steuern Werkzeugbau und Fertigung direkt — so arbeitet Ihre Werkstatt Plug & Play ohne dutzende teure Anpassungsstunden.",
    hq9: "Arbeiten Sie mit Restaurationsbetrieben, Sammlern und Museen zusammen?",
    ha9: "Ja — im direkten Schulterschluss mit Fachbetrieben, Privatsammlungen, Gutachtern und Kuratoren. Auf Wunsch begutachten Sie laufende Werkzeuge und Referenzteile direkt in unserer Manufaktur in Bretzfeld.",
    sw_p_k: "Anderer Bereich",
    sw_p_t: "Prototyp, Erprobungsträger oder Kleinserie geplant?",
    sw_p_btn: "Zu Prototypen & Kleinserien →",

    /* PROTOTYPEN */
    p_kicker: "02 · Prototypen & Kleinserien · Tier-1 / Tier-2 / OEM",
    p_pause: "❚❚ Pause",
    p_play: "▶ Play",
    p_h1: "Wir fertigen, was es noch nicht gibt.",
    p_lead: "Das gesamte Blechteilespektrum vom kleinen Halter bis zur Großflächen-Außenhaut — schnell in Tagen oder Wochen statt Monaten für Losgrößen von 1 bis 500 Stück.",
    p_cta: "Entwicklungsprojekt anfragen →",
    pc_eyebrow: "Referenzprojekt · Blechteile-Kleinstserie",
    pc_title: "Mercedes G-Klasse — gegenläufige Türen.",
    pc_lead: "Vollständig umgebauter Türeinstieg und streckgezogene hintere Fondtüren als einbaufertige Blechteile-Kleinstserie — von den Strukturblechen für die Scharnierkinematik bis zur Class-A-Außenhaut.",
    slider_hint: "← REGLER ZIEHEN →",
    pc_right: "Fertige Integration",
    pc_video_btn: "Einsatzvideo laden (YouTube)",
    pc_visit_k: "Live in unserer Manufaktur",
    pc_visit_t: "Werkzeuge & Säulenumbau vor Ort begutachten.",
    pc_visit_d: "Die Werkzeugformen für die G-Klasse-Türen sowie der zugehörige Einstiegs-Säulenumbau stehen direkt in unserer Manufaktur in Bretzfeld zur Besichtigung bereit. Sprechen Sie mit uns von Ingenieur zu Karosseriebaumeister.",
    pc_visit_cta: "Besichtigung vereinbaren →",
    pf0a: "Halter & Strukturbleche",
    pf0b: "Kühlböden & Baugruppen",
    pr0_k: "Vollständiges Blechteilespektrum",
    pr0_t: "Vom kleinen Halter bis zur großflächigen Außenhaut.",
    pr0_d: "Wir fertigen für Konzept- und Prototypenfahrzeuge sowie Sonderbauten das gesamte Spektrum aus einer Hand: Halter, Konsolen, Strukturbleche, Kühlböden, Einpressteile sowie Dächer, Hauben, Türen und Kotflügel im Streckzug.",
    pf1: "KUKA · Laserschweißen",
    pf2: "Verzugsarme Nähte",
    pf3: "Sonderbau · Sichtteil",
    pf4: "Messlabor · GOM ATOS",
    pr1_k: "Fügetechnik & Baugruppen",
    pr1_t: "Vom Einzelblech zur geprüften Baugruppe.",
    pr1_d: "KUKA-Laserschweißen, WIG/MIG/MAG, Böllhoff-Halbhohlstanznieten, Clinchen, strukturelles Kleben und komplette Montage — reproduzierbar für Erprobungsträger, Vorserien-Module und Kleinserien von Tier-1-/Tier-2-Partnern.",
    pr2_k: "Rapid Tooling & Qualitätssicherung",
    pr2_t: "Werkzeuge in Tagen oder Wochen statt Monaten.",
    pr2_d: "Direkte Übernahme nativer CATIA- und NX-Daten. Formstabile Ureol-Werkzeuge ermöglichen schnelle Entwicklungsschleifen ohne Millionen-Investition. Verifiziert im klimatisierten Messlabor mit normgerechtem VDA-Prüfbericht und Falschfarbenvergleich.",
    spec_k: "Technische Spezifikation",
    spec_t: "Werkstoffe, Verfahren & Freigabe.",
    sp1_l: "Werkstoffe",
    sp1_v: "Aluminium EN AW-5xxx & 6xxx (inkl. Wärmebehandlung / Warmauslagerung & KTL-Fähigkeit), anspruchsvolle Tiefziehstähle, Edelstahl.",
    sp2_l: "Umformung & Tooling",
    sp2_v: "Hydraulisches Streckziehen (nur ein Positivwerkzeug), Pressen & Tiefziehen, 5-Achs-CNC-Ureol-Werkzeuge, Einpressen von Normteilen, Bördeln.",
    sp3_l: "Fügen & Montage",
    sp3_v: "KUKA-Laserschweißen, WIG/MIG/MAG, Böllhoff-Halbhohlstanznieten, Clinchen (Alu/Stahl), strukturelles Kleben, einbaufertige Baugruppenmontage.",
    sp4_l: "Messtechnik & CAD",
    sp4_v: "CATIA, Siemens NX, STEP, IGES · GOM ATOS Triple Scan (< 0,02 mm), mobile Fotogrammetrie, VDA-Prüfbericht & Falschfarbenvergleich.",
    sk_eyebrow: "Prozesskette · Strukturteil",
    sk_title: "Vom 5-Achs-Ziehwerkzeug zum maßhaltigen Strukturteil.",
    sk1_t: "5-Achs CNC-Ziehwerkzeug",
    sk1_d: "Präzisionsgefräster Ureol-Formklotz mit 100 % CAD-Flächentreue sowie gefrästen Sicken- und Referenzbohrungen.",
    sk2_t: "Handgeführtes Umformen",
    sk2_d: "Gezieltes Einformen, Abkanten und Anpassen der Kantenradien unter präziser Schraubzwingen-Fixierung.",
    sk3_t: "Konturiertes Strukturteil",
    sk3_d: "Laserbeschnittenes, maßhaltiges Strukturbauteil mit reproduzierbarer Passung auf dem Prüf- und Ziehwerkzeug.",
    re_eyebrow: "Feasibility · Wenn noch keine CAD-Daten vorliegen",
    re_title: "Vom Clay-Modell oder Muster zum Digitalen Zwilling.",
    re1_t: "Referenzpunktierung",
    re1_d: "Optische Marken auf 1:1 Clay-, Design- oder Erprobungsmodellen sichern die hochgenaue 360°-Geometrieerfassung.",
    re2_t: "Spielfreie Ausrichtung",
    re2_d: "Präzises Fixieren des Musters zur maßhaltigen Erfassung aller Schnittstellen, Radien und Anschlussmaße.",
    re3_t: "ZEISS GOM Digitaler Zwilling",
    re3_d: "Rückführung der Punktwolke in einen sauberen CAD-Datensatz — die direkte Basis für Werkzeugbau und Serien-Prototyp.",
    pp_eyebrow: "Prozesskette",
    pp_title: "Vier Stufen unter einem Dach.",
    ps1_t: "Daten & 3D-Scan",
    ps1_d: "CATIA/NX/STEP-Übernahme oder GOM-ATOS-Vermessung vom Muster bzw. Clay-Modell.",
    ps2_t: "5-Achs-CNC-Tooling",
    ps2_d: "Präzise Ureol-Werkzeuge und Prüfvorrichtungen in Tagen oder Wochen.",
    ps3_t: "Streckziehen & Umformen",
    ps3_d: "Spannungsarme, kaltverfestigte Class-A-Außenhäute und maßhaltige Strukturbleche.",
    ps4_t: "Fügen & VDA-Prüfbericht",
    ps4_d: "Laserschweißen, Stanznieten & Soll-Ist-Prüfung < 0,02 mm mit Falschfarbenvergleich.",
    pmx_k: "Wirtschaftlichkeit",
    pmx_t: "Auf einen Blick: Warum SKAROSSERIE.",
    pmx_c0: "Parameter",
    pmx_c2: "Presswerk",
    pmx_c3: "Handwerk",
    pmx_r1: "Losgröße",
    pmx_r2: "Werkzeug-Vorlauf",
    pmx_r2a: "Tage bis Wochen (Ureol)",
    pmx_r2b: "6–12 Monate",
    pmx_r2c: "Keine Lehre",
    pmx_r3: "Toleranzprotokoll",
    pmx_r3b: "Serienfenster",
    pmx_r3c: "Nicht digital",
    pmx_r4: "Änderungsflexibilität",
    pmx_r4a: "Sofort im CAD",
    pmx_r4b: "Sehr teuer",
    pmx_r4c: "Unkalibriert",
    pfaq_t: "Zusammenarbeit mit Tier-1, Tier-2 & Entwicklung.",
    pq1: "Wie läuft ein Prototypen- oder Kleinserienprojekt ab?",
    pa1: "1. Technische Absprache & Datenübergabe — 2. Machbarkeitsanalyse & Werkzeugkonzept — 3. Umformung, Fügen & Finish — 4. Qualitätssicherung & Übergabe mit VDA-Prüfbericht.",
    pq2: "Welche Bauteile und Losgrößen fertigen Sie?",
    pa2: "Das gesamte Blechteilespektrum: von kleinen Haltern, Konsolen und Strukturblechen über lasergeschweißte Baugruppen (z. B. Kühlböden) bis hin zu großflächigen Außenhautteilen (Dächer, Hauben, Türen, Kotflügel) für Losgrößen von 1 bis 500 Stück.",
    pq3: "Welche Werkstoffe verarbeiten Sie?",
    pa3: "Aluminium EN AW-5xxx & 6xxx inklusive Wärmebehandlung / Warmauslagerung und KTL-Beschichtungsfähigkeit sowie anspruchsvolle Tiefziehstähle und Edelstahl.",
    pq4: "Welche Datenformate sind möglich — und was wenn keine CAD-Daten vorliegen?",
    pa4: "Native CATIA- und Siemens-NX-Daten sowie STEP und IGES. Liegen im frühen Konzeptstadium noch keine CAD-Flächen vor, digitalisieren wir 1:1 Clay-Modelle, Bauraummuster oder Erprobungsteile per GOM ATOS 3D-Scan.",
    pq5: "Wie schnell sind die Werkzeuge einsatzbereit?",
    pa5: "Dank 5-Achs-Simultanfräsen formstabiler Ureol- und Verbundwerkzeuge erfolgt die Bereitstellung in Tagen oder Wochen statt Monaten — inklusive flexibler Geometrieänderungen während der Prototypenphase.",
    pq6: "Sind NDAs für Entwicklungsprojekte üblich?",
    pa6: "Selbstverständlich. Alle Entwicklungsdaten und Bauteile von Tier-1-/Tier-2-Zulieferern und OEMs bleiben streng vertraulich unter NDA.",
    pq7: "Liefern Sie ein Messprotokoll?",
    pa7: "Auf Wunsch mit normgerechtem VDA-Prüfbericht und Falschfarbenvergleich aus unserem klimatisierten GOM-ATOS-Triple-Scan-Messlabor (< 0,02 mm).",
    sw_h_k: "Anderer Bereich",
    sw_h_t: "Restauration eines historischen Klassikers?",
    sw_h_btn: "Zu Automotive Heritage →",

    /* KONTAKT */
    c_kicker: "Projektanfrage · Bretzfeld · Made in Germany",
    c_h1: "Sprechen wir über Ihr Bauteil.",
    c_lead: "Drei kurze Schritte für eine gezielte Ersteinschätzung — direkt von Ingenieur zu Karosseriebaumeister Marco Schäfer.",
    ct1: "01 Bereich",
    ct2: "02 Bauteil",
    ct3: "03 Kontakt",
    ch_sub: "Sammler, Restauration, Losgröße 1",
    cp_sub: "Tier-1, Tier-2, Entwicklung & Kleinserie (1–500 Stk.)",
    c_no_upload: "Hinweis: Über diese Website werden keine Dateien hochgeladen. Fotos, CAD- oder STEP-Daten tauschen wir nach dem Erstkontakt sicher und NDA-geschützt direkt aus.",
    c_next: "Weiter →",
    c_back: "← Zurück",
    c_part: "Fahrzeug / Projekt & Bauteil *",
    c_qty: "Stückzahl",
    c_data: "Vorhandene Unterlagen",
    c_notes: "Beschreibung",
    c_name: "Ihr Name *",
    c_email: "E-Mail-Adresse *",
    c_phone: "Telefon (optional)",
    c_submit: "Projektanfrage senden →",
    c_done_t: "Ihre Projektanfrage ist bereit.",
    c_done_d: "Wählen Sie den bequemsten Versandweg an kontakt@skarosserie.de — oder kopieren Sie den Text direkt für Ihr Webmail.",
    c_copy: "Anfrage kopieren",
    c_copied: "Kopiert ✓",
    c_mailto: "Im E-Mail-Programm öffnen →",
    c_wa: "Per WhatsApp senden",
    c_visit: "<strong>Besuch nach Vereinbarung:</strong> Begutachten Sie unsere Streckziehpresse, Ureol-Werkzeuge und Referenzbauteile direkt vor Ort in Bretzfeld.",

    ft_eyebrow: "Erstgespräch",
    ft_title: "Präzision in Blech.",
    ft_lead: "Senden Sie uns Fahrzeug, Bauteil oder Projektrahmen — für eine ehrliche, schnelle Machbarkeitseinschätzung direkt vom Meister.",
    ft_cta: "Anfrage starten →",
    ft_legal: "Impressum & Datenschutz",
    ds_company: "Firmierung",
    ds_address: "Adresse",
    ds_phone: "Telefon"
  },
  en: {
    skip_link: "Skip to content",
    nav_start: "Home",
    nav_heritage: "Heritage",
    nav_proto: "Prototypes & Small Series",
    nav_contact: "Contact",

    home_eyebrow: "The Impossible Part · Reborn in Metal",
    home_h1: "We make what no longer exists — and what does not yet exist.",
    drag_hint: "← Drag divider →",
    h_tag: "01 · Heritage & Classics",
    h_portal_title: "Reconstruct originals.",
    h_portal_sub: "Collectors, museums & concours restoration",
    h_portal_cta: "Explore Heritage →",
    p_tag: "02 · Prototypes & Small Series",
    p_portal_title: "Shape the future.",
    p_portal_sub: "Tier-1, Tier-2, R&D & OEM (1–500 pcs)",
    p_portal_cta: "Explore Prototypes →",

    tb1: "Made in Germany · Bretzfeld",
    tb2: "Direct from the master coachbuilder",
    tb3: "GOM ATOS < 0.02 mm",
    tb4: "NDA-protected R&D",
    tb5: "Batch size 1 to 500 units",

    proof_eyebrow: "Schäfer GmbH · Bretzfeld",
    proof_title: "We don’t restore. We reconstruct new panels.",
    proof_lead: "We manufacture uncompromisingly precise new panels in steel and aluminum — guided by digital 3D precision from historical originals or OEM CAD. Repeatable to hundredths of a millimeter, finished by the master’s eye.",
    m1: "Optical scan & inspection accuracy (GOM ATOS)",
    m2: "Higher dent resistance through work hardening",
    m3: "Economical batch size for one-offs & small series",
    m4: "Body filler beneath our Class-A outer skins",

    ad_eyebrow: "The Impossible Part · Reborn",
    ad_title: "From damaged remnant to pure new metal.",
    ad_lead: "When original panels are missing or ruined, our True-Metal Method closes the gap between unaffordable mass-production dies and pure guesswork.",
    ad_p1: "Damaged panel, opposite side, or clay model: non-contact digitization and exact CAD reconstruction of the target geometry.",
    ad_p2: "5-axis CNC tooling & stretch forming: a single positive die delivers homogeneous work hardening and superior dent resistance (“Invisible Resilience”).",
    ad_p3: "Ready-to-fit bare-metal panel: 100% original look, Plug & Play for restorers, and verified OEM tolerances down to < 0.02 mm.",

    rail_eyebrow: "Manufactory Tour",
    rail_title: "Six insights into real sheet metal.",
    rail_hint: "SCROLL / SWIPE →",
    rs1: "Stretch Forming · Class-A",
    rs2: "Hand Forming · Fixture Table",
    rs3: "ZEISS / GOM · 3D Forensics",
    rs4: "KUKA · Laser Welding",
    rs5: "Bespoke Build · Front Grille",
    rs6: "5-Axis CNC · Tooling Board",

    ms_eyebrow: "Accountability",
    ms_quote: "“We measure, we don’t guess. Body filler is betrayal of the metal.”",
    ms_text: "At Schäfer GmbH you never talk to a hotline — you speak directly with the master coachbuilder engineering, forming, and signing off your part, whether for private collectors, Tier-1/Tier-2 suppliers, or R&D teams. Visit our manufactory in Bretzfeld to inspect our stretch-forming press and live tooling.",
    ms_cta: "Start inquiry →",
    ms_cta2: "View Heritage",
    ms_cta3: "Prototypes & Small Series",

    /* HERITAGE */
    h_kicker: "01 · Automotive Heritage · Lost to History. Reborn in Metal.",
    h_h1: "We recreate what no longer exists.",
    h_lead: "We don’t restore — we reconstruct and manufacture uncompromisingly precise new panels in steel and aluminum. Seamless large panels up to 3.5 meters, 0 g filler, Plug & Play for your workshop.",
    h_cta: "Start Heritage inquiry →",
    hc_eyebrow: "The Impossible Part · Reborn in Metal",
    hc_title: "From lost original to flawless bare metal.",
    hc_lead: "Instead of a mismatched slider, we show our real process in three unmistakable stages: damaged remnant, digital 3D twin, and work-hardened Class-A new panel.",
    hc_p1: "<strong>3D Forensics:</strong> Non-contact blue-light scanning of fragments, damaged originals, or intact opposite sides down to &lt; 0.02 mm.",
    hc_p2: "<strong>Invisible Resilience &amp; Metal Memory:</strong> Homogeneous work hardening via stretch forming delivers higher dent resistance than historical factory sheet metal.",
    hc_p3: "<strong>Plug &amp; Play for Restorers:</strong> Exact interfaces and radii save your workshop dozens of expensive fitting hours.",
    ht_hint: "SCROLL OR SELECT STAGE ↓",
    ht_badge_1: "01 · Original Damage",
    ht_badge_2: "02 · 3D Scan & Surfacing",
    ht_badge_3: "03 · Class-A Bare Metal",
    ht_s1_t: "01 · Damaged Original",
    ht_s2_t: "02 · 3D Scan Wireframe",
    ht_s3_t: "03 · Class-A New Panel",
    p9_eyebrow: "Process Comparison · Full Studio Chain (Order A)",
    p9_title: "Every step from original remnant to verified new panel.",
    p9_skip: "Skip ↓",
    p9_t1: "Old Part",
    p9_t2: "3D Scan",
    p9_t3: "Polygon Mesh",
    p9_t4: "CNC Tooling",
    p9_t5: "Hand Finish",
    p9_t6: "3D Inspection",
    p9_t7: "New Panel",
    p9_h1: "01 · Initial State: Original Damaged Part",
    p9_d1: "Dented, corroded, or fragmented original substance — our exact reference for geometry and historic lines.",
    p9_h2: "02 · Optical 3D Scanning",
    p9_d2: "Non-contact blue-light fringe projection with optical tracking markers captures every contour down to < 0.02 mm.",
    p9_h3: "03 · Point Cloud → Polygon Mesh",
    p9_d3: "Millions of measured points form a watertight 3D triangulation mesh as the foundation for Class-A surfacing.",
    p9_h4: "04 · 5-Axis CNC Tooling Board",
    p9_d4: "Milled directly from CAD, the solid, stable tooling board captures exact surfaces, radii, and datum features.",
    p9_h5: "05 · Master Hand Finishing",
    p9_d5: "On the CNC buck, the master coachbuilder sharpens light edges, creases, and flanges — 0 g body filler.",
    p9_h6: "06 · Final 3D Validation (< 0.02 mm)",
    p9_d6: "Optical nominal-to-actual comparison in solid tolerance green proves zero-deviation fitment — Plug & Play ready.",
    p9_h7: "07 · Ready-to-Install Class-A Panel",
    p9_d7: "Pure work-hardened bare metal with 100% original look and superior dent resistance (+35%).",
    hf1: "Large panels up to 3.5 m seamless",
    hf2: "Elastic work hardening",
    hf3: "Hand forming on tooling board",
    hf4: "Eckold kraftformer",
    h_r1_kicker: "True-Metal Method · Invisible Resilience",
    h_r1_title: "Work hardening instead of soft reproductions.",
    h_r1_text: "Beneath the paint, substance decides. Controlled stretch forming over a single CNC-milled positive die tightens the entire grain structure — even on full roofs, hoods, and fenders up to 3.5 meters without splicing or weld seams.",
    h_r1_benefit: "<strong>Tangible everyday protection:</strong> No denting from leaning against the panel in the workshop or showroom, reduced stone-chip vulnerability, and zero thermal “oil-canning” in the sun.",
    h_r2_kicker: "Craft & Period-Correct Joining",
    h_r2_title: "So doors close with that unmistakable weight.",
    h_r2_text: "Machines deliver repeatability — the final percent comes from the master’s eye. Lines, creases, and radii meet concours standards in original-gauge steel, aluminum, and stainless steel.",
    h_r2_weld: "<strong>Authentic welding methods:</strong> Period-correct hand welds using <strong>TIG, MIG &amp; MAG</strong> in 1950s/60s style — complemented by cold joining (clinching, self-piercing rivets) for mixed alloys and industrial laser welding.",
    hi_eyebrow: "References & Substance",
    hi_title: "Heritage DNA meets OEM process reliability.",
    hi1_tag: "Project Reference · Icons",
    hi1_t: "Mercedes-Benz 300 SL",
    hi1_d: "Original lines, crisp light edges, and reflection-free bare metal — just like the day it left the factory.",
    hi2_tag: "Heritage DNA · Motorsport",
    hi2_t: "Goodwood & 1950s Racing",
    hi2_d: "Reconstruction of irreplaceably lost outer skins and racing panels from batch size 1 — visually and structurally authentic.",
    hi3_tag: "Industrial Proof · OEM Standard",
    hi3_t: "Proven Process Security",
    hi3_d: "A shop that builds laser-welded cooling plates and structural assemblies for automotive OEMs guarantees zero-compromise accuracy on every classic car.",
    hp_eyebrow: "Interactive Process",
    hp_title: "Four steps to the new panel.",
    hs1_t: "3D Forensics",
    hs1_d: "Non-contact blue-light scanning of delicate original substance down to < 0.02 mm.",
    hs2_t: "CAD Surface Reconstruction",
    hs2_d: "Mirroring intact opposite sides & building a digital twin without factory drawings.",
    hs3_t: "Tooling & Stretch Forming",
    hs3_d: "Work-hardened forming for up to +35% higher dent resistance.",
    hs4_t: "Hand Finish & Handover",
    hs4_d: "Class-A bare metal without filler, ready for paint preparation.",
    hb_eyebrow: "Experience across 20 iconic marques",
    hb_title: "Supported Classics & Marques.",
    hb_lead: "Our processes are built around engineering challenge rather than brand limits. We have deep experience with:",
    hb_more: "Your vehicle isn’t listed? Reach out — we reconstruct any body panel regardless of marque.",
    hmx_eyebrow: "Honest Comparison",
    hmx_title: "Body Filler vs. True-Metal Method.",
    hmx_c0: "Criterion",
    hmx_c2: "Conventional Filler",
    hmx_r1: "Dent resistance",
    hmx_r1b: "Weakened base metal",
    hmx_r2: "Filler content",
    hmx_r2b: "Millimeters of putty",
    hmx_r3: "Long-term behavior",
    hmx_r3a: "Elastic, age-stable",
    hmx_r3b: "Brittle, crack risk",
    hmx_r5: "Everyday & stone chips",
    hmx_r5a: "Rigid, zero oil-canning",
    hmx_r5b: "Sensitive to pressure & heat",
    hmx_r6: "Workshop installation",
    hmx_r6a: "Plug & Play via 3D scan",
    hmx_r6b: "Dozens of fitting hours",
    hmx_r4: "Market value",
    hmx_r4a: "Concours-grade value",
    hmx_r4b: "Valuation penalty",
    hfaq_t: "Frequently asked questions from collectors & restorers.",
    hq1: "What do you need as a reference? Is the old panel enough — or can you work without a sample?",
    ha1: "In most cases the original panel — even damaged — is the best reference. We digitally repair defects in CAD. Without a sample, we build the digital twin from the intact opposite side or the vehicle’s mounting space.",
    hq2: "What costs should I expect for a one-off or small series?",
    ha2: "Costs depend on complexity, size, tooling, and material. After analyzing your reference you always receive a transparent fixed quote for a precision solution that protects your vehicle’s value.",
    hq3: "How long does the process take from scan to finished panel?",
    ha3: "Depending on complexity and capacity, a typical heritage project takes around 6 weeks from 3D scan and tooling to final panel.",
    hq4: "Why are your panels often more rigid than the historical originals?",
    ha4: "1950s and 60s deep-drawing sheet metal was often soft and prone to oil-canning on large surfaces. Stretch forming induces homogeneous work hardening with up to +35% higher dent resistance — our Invisible Resilience with 100% original appearance.",
    hq5: "Do you use body filler?",
    ha5: "Never. Body filler is betrayal of the metal. Through 3D forensics and Class-A surfacing we deliver 100% filler-free bare metal ready for concours judges.",
    hq6: "What is the Skarosserie True-Metal Method?",
    ha6: "Our 4-step reconstruction process: 1. 3D forensics (digital twin < 0.02 mm), 2. Class-A surfacing in CAD, 3. Low-volume tooling (machined tooling boards), 4. Stretch forming with work hardening for Invisible Resilience.",
    hq7: "Which materials and welding processes do you offer?",
    ha7: "Deep-drawing steel, aluminum, and stainless alloys in historically accurate gauges. Joined via period-correct TIG, MIG, and MAG, plus clinching, self-piercing rivets, or laser welding.",
    hq8: "How do you guarantee exact fitment?",
    ha8: "Our optical 3D scan captures original geometry down to < 0.02 mm and drives tooling directly — giving your workshop Plug & Play fitment.",
    hq9: "Do you work with restoration shops, collectors, and museums?",
    ha9: "Yes — directly alongside specialist restorers, private collections, appraisers, and curators. Live tooling visits in Bretzfeld are available by appointment.",
    sw_p_k: "Other Division",
    sw_p_t: "Planning a prototype, test mule, or small series?",
    sw_p_btn: "Go to Prototypes & Small Series →",

    /* PROTOTYPEN */
    p_kicker: "02 · Prototypes & Small Series · Tier-1 / Tier-2 / OEM",
    p_pause: "❚❚ Pause",
    p_play: "▶ Play",
    p_h1: "We manufacture what does not yet exist.",
    p_lead: "The complete sheet-metal spectrum from small brackets to large outer skins — delivered in days or weeks instead of months for batch sizes from 1 to 500 units.",
    p_cta: "Start engineering inquiry →",
    pc_eyebrow: "Reference Project · Small-Series Body Panels",
    pc_title: "Mercedes G-Class — reverse coach doors.",
    pc_lead: "Fully redesigned door entry and stretch-formed rear doors as ready-to-install sheet-metal assemblies — from hinge-kinematics structure panels to Class-A outer skins.",
    slider_hint: "← DRAG SLIDER →",
    pc_right: "Final Integration",
    pc_video_btn: "Load action video (YouTube)",
    pc_visit_k: "Live at our manufactory",
    pc_visit_t: "Inspect tooling & pillar conversion on site.",
    pc_visit_d: "The G-Class door tooling and matching entry-pillar conversion are available for inspection in Bretzfeld. Talk engineer to master coachbuilder.",
    pc_visit_cta: "Schedule visit →",
    pf0a: "Brackets & structural panels",
    pf0b: "Cooling plates & assemblies",
    pr0_k: "Complete Sheet-Metal Spectrum",
    pr0_t: "From small brackets to large outer skins.",
    pr0_d: "For concept vehicles, prototypes, and special builds we supply the full spectrum from one roof: brackets, consoles, structural panels, cooling plates, press-fit parts, plus roofs, hoods, doors, and fenders via stretch forming.",
    pf1: "KUKA · Laser Welding",
    pf2: "Low-distortion seams",
    pf3: "Bespoke · Visual Part",
    pf4: "Metrology Lab · GOM ATOS",
    pr1_k: "Joining & Assemblies",
    pr1_t: "From single panel to verified assembly.",
    pr1_d: "KUKA laser welding, TIG/MIG/MAG, Böllhoff self-piercing rivets, clinching, structural bonding, and complete assembly — repeatable for test mules, pre-series modules, and small series.",
    pr2_k: "Rapid Tooling & Quality Assurance",
    pr2_t: "Tooling in days or weeks, not months.",
    pr2_d: "Direct native CATIA and NX intake. Stable tooling boards allow rapid design loops without million-euro investments. Verified in our climate-controlled metrology lab with VDA inspection reports and false-color plots.",
    spec_k: "Technical Specification",
    spec_t: "Materials, processes & release.",
    sp1_l: "Materials",
    sp1_v: "Aluminum EN AW-5xxx & 6xxx (incl. heat treatment / aging & e-coat / KTL readiness), demanding deep-drawing steels, stainless steel.",
    sp2_l: "Forming & Tooling",
    sp2_v: "Hydraulic stretch forming (single positive die), pressing & deep drawing, 5-axis CNC tooling boards, fastener insertion, hemming.",
    sp3_l: "Joining & Assembly",
    sp3_v: "KUKA laser welding, TIG/MIG/MAG, Böllhoff self-piercing rivets, clinching (Al/steel), structural bonding, ready-to-install assemblies.",
    sp4_l: "Metrology & CAD",
    sp4_v: "CATIA, Siemens NX, STEP, IGES · GOM ATOS Triple Scan (< 0.02 mm), mobile photogrammetry, VDA inspection report & false-color comparison.",
    sk_eyebrow: "Process Chain · Structural Part",
    sk_title: "From 5-axis die to precision structural panel.",
    sk1_t: "5-Axis CNC Forming Die",
    sk1_d: "Precision-milled tooling board with 100% CAD fidelity, machined beads, and reference bores.",
    sk2_t: "Hand-Guided Forming",
    sk2_d: "Controlled forming, flanging, and radius shaping clamped accurately onto the die.",
    sk3_t: "Contoured Structural Part",
    sk3_d: "Laser-trimmed, dimensionally accurate structural part with repeatable fit on the inspection fixture.",
    re_eyebrow: "Feasibility · When no CAD data exists yet",
    re_title: "From clay model or sample to digital twin.",
    re1_t: "Reference Markers",
    re1_d: "Optical markers on 1:1 clay, design, or test models guarantee high-precision 360° geometry capture.",
    re2_t: "Play-Free Alignment",
    re2_d: "Exact clamping and alignment of the sample to capture every interface, radius, and datum.",
    re3_t: "ZEISS GOM Digital Twin",
    re3_d: "Surfacing the point cloud into a clean CAD dataset — the direct foundation for tooling and prototype build.",
    pp_eyebrow: "Process Chain",
    pp_title: "Four stages under one roof.",
    ps1_t: "Data & 3D Scan",
    ps1_d: "CATIA/NX/STEP intake or GOM ATOS scanning of sample or clay model.",
    ps2_t: "5-Axis CNC Tooling",
    ps2_d: "Precision tooling boards and inspection fixtures in days or weeks.",
    ps3_t: "Stretch & Press Forming",
    ps3_d: "Low-stress, work-hardened Class-A outer skins and structural sheet metal.",
    ps4_t: "Joining & VDA Report",
    ps4_d: "Laser welding, riveting & verification down to < 0.02 mm with false-color plots.",
    pmx_k: "Economics",
    pmx_t: "At a glance: Why SKAROSSERIE.",
    pmx_c0: "Parameter",
    pmx_c2: "Press Shop",
    pmx_c3: "Handwork",
    pmx_r1: "Batch size",
    pmx_r2: "Tooling lead time",
    pmx_r2a: "Days to weeks (board)",
    pmx_r2b: "6–12 months",
    pmx_r2c: "No fixture",
    pmx_r3: "Tolerance report",
    pmx_r3b: "Series window",
    pmx_r3c: "Not digital",
    pmx_r4: "Change flexibility",
    pmx_r4a: "Immediate in CAD",
    pmx_r4b: "Very expensive",
    pmx_r4c: "Uncalibrated",
    pfaq_t: "Working with Tier-1, Tier-2 & R&D.",
    pq1: "How does a prototype or small-series project run?",
    pa1: "1. Technical alignment & data handover — 2. Feasibility & tooling concept — 3. Forming, joining & finish — 4. Quality assurance & handover with VDA report.",
    pq2: "Which part types and batch sizes do you produce?",
    pa2: "The full sheet-metal spectrum from small brackets, consoles, and structural parts to laser-welded assemblies and large outer skins (1 to 500 units).",
    pq3: "Which materials do you process?",
    pa3: "Aluminum EN AW-5xxx & 6xxx including heat treatment/aging and e-coat (KTL) readiness, plus deep-drawing steels and stainless steel.",
    pq4: "Which data formats are accepted — and what if no CAD exists?",
    pa4: "Native CATIA and Siemens NX plus STEP and IGES. If CAD surfaces don’t exist yet, we digitize 1:1 clay models or samples via GOM ATOS 3D scan.",
    pq5: "How fast is tooling ready?",
    pa5: "5-axis CNC milling of stable tooling boards delivers ready tooling in days or weeks instead of months — including agile CAD iterations.",
    pq6: "Are NDAs standard for development projects?",
    pa6: "Yes. All engineering data and parts from Tier-1/Tier-2 suppliers and OEMs remain strictly confidential under NDA.",
    pq7: "Do you supply inspection reports?",
    pa7: "On request with VDA inspection report and false-color comparison from our climate-controlled GOM ATOS lab (< 0.02 mm).",
    sw_h_k: "Other Division",
    sw_h_t: "Restoring a historic automotive icon?",
    sw_h_btn: "Go to Automotive Heritage →",

    /* KONTAKT */
    c_kicker: "Project Inquiry · Bretzfeld · Made in Germany",
    c_h1: "Let’s talk about your part.",
    c_lead: "Three quick steps for a focused initial assessment — direct from engineer to master coachbuilder Marco Schäfer.",
    ct1: "01 Division",
    ct2: "02 Part",
    ct3: "03 Contact",
    ch_sub: "Collectors, restoration, batch size 1",
    cp_sub: "Tier-1, Tier-2, R&D & small series (1–500 pcs)",
    c_no_upload: "Note: No files are uploaded through this website. Photos, CAD, or STEP data are exchanged securely under NDA after initial contact.",
    c_next: "Next →",
    c_back: "← Back",
    c_part: "Vehicle / Project & Part *",
    c_qty: "Quantity",
    c_data: "Available documentation",
    c_notes: "Description",
    c_name: "Your Name *",
    c_email: "Email Address *",
    c_phone: "Phone (optional)",
    c_submit: "Send Inquiry →",
    c_done_t: "Your project inquiry is ready.",
    c_done_d: "Choose your preferred way to send to kontakt@skarosserie.de — or copy the text for your webmail.",
    c_copy: "Copy inquiry",
    c_copied: "Copied ✓",
    c_mailto: "Open email client →",
    c_wa: "Send via WhatsApp",
    c_visit: "<strong>Visit by appointment:</strong> Inspect our stretch-forming press, CNC tooling, and reference panels on site in Bretzfeld.",

    ft_eyebrow: "Consultation",
    ft_title: "Precision in metal.",
    ft_lead: "Send us vehicle, panel, or project scope — for an honest, fast feasibility assessment direct from the master.",
    ft_cta: "Start inquiry →",
    ft_legal: "Imprint & Privacy Policy",
    ds_company: "Legal Entity",
    ds_address: "Address",
    ds_phone: "Phone"
  }
};

const RICH_HTML_KEYS = new Set(["hc_p1", "hc_p2", "hc_p3", "h_r1_benefit", "h_r2_weld", "c_visit"]);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobileViewport = window.innerWidth < 768;

// Persistent DE/EN Toggle
let currentLang = localStorage.getItem("skarosserie_lang") === "en" ? "en" : "de";
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("skarosserie_lang", lang);
  document.documentElement.lang = lang;
  const dict = TRANSLATIONS[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (!dict[k]) return;
    if (RICH_HTML_KEYS.has(k)) {
      el.innerHTML = dict[k];
    } else {
      el.textContent = dict[k];
    }
  });
  document.querySelectorAll(".lang-option").forEach((o) => {
    o.classList.toggle("is-active", o.dataset.lang === lang);
  });
}
applyLanguage(currentLang);
document.getElementById("langSwitch")?.addEventListener("click", () => {
  applyLanguage(currentLang === "de" ? "en" : "de");
});

// Pause background videos on mobile or reduced motion to save bandwidth
if (isMobileViewport || prefersReducedMotion) {
  document.querySelectorAll(".curtain-video-desktop").forEach((v) => {
    if (v.tagName === "VIDEO") {
      v.removeAttribute("autoplay");
      try { v.pause(); } catch (_) {}
    }
  });
}

// Mobile Drawer
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener("click", () => {
    const open = mobileDrawer.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  mobileDrawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileDrawer.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Caliper Scroll Progress Bar
const progress = document.getElementById("caliperProgress");
if (progress) {
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
      ticking = false;
    });
  }, { passive: true });
}

// Draggable Split-Curtain Hero (desktop >= 768px)
const curtainHero = document.getElementById("curtainHero");
const curtainTop = document.getElementById("curtainTop");
const curtainDivider = document.getElementById("curtainDivider");
const curtainHandle = document.getElementById("curtainHandle");

if (curtainHero && curtainTop && curtainDivider && curtainHandle) {
  let pct = 50;
  let dragging = false;

  const setCurtain = (val) => {
    if (window.innerWidth < 768) return;
    pct = Math.max(12, Math.min(88, val));
    curtainTop.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    curtainDivider.style.insetInlineStart = `${pct}%`;
  };

  const fromEvent = (clientX) => {
    const rect = curtainHero.getBoundingClientRect();
    setCurtain(((clientX - rect.left) / rect.width) * 100);
  };

  curtainHandle.addEventListener("pointerdown", (e) => {
    dragging = true;
    curtainHandle.setPointerCapture(e.pointerId);
  });
  window.addEventListener("pointermove", (e) => {
    if (dragging) fromEvent(e.clientX);
  });
  window.addEventListener("pointerup", () => {
    dragging = false;
  });
  curtainHero.addEventListener("click", (e) => {
    if (!e.target.closest("a") && !e.target.closest("button")) fromEvent(e.clientX);
  });
  curtainHandle.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") setCurtain(pct - 5);
    if (e.key === "ArrowRight") setCurtain(pct + 5);
  });
}

// Prototypen Subpage Video Toggle
const protoPageVideo = document.getElementById("protoPageVideo");
const protoVideoToggle = document.getElementById("protoVideoToggle");
if (protoPageVideo && protoVideoToggle) {
  if (prefersReducedMotion || isMobileViewport) {
    protoVideoToggle.textContent = TRANSLATIONS[currentLang].p_play;
  }
  protoVideoToggle.addEventListener("click", () => {
    if (protoPageVideo.paused) {
      protoPageVideo.play().catch(() => {});
      protoVideoToggle.textContent = TRANSLATIONS[currentLang].p_pause;
    } else {
      protoPageVideo.pause();
      protoVideoToggle.textContent = TRANSLATIONS[currentLang].p_play;
    }
  });
}

// Privacy-friendly YouTube Click-to-Play Facade
document.querySelectorAll("[data-youtube-id]").forEach((wrap) => {
  const btn = wrap.querySelector(".video-facade__btn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const id = wrap.getAttribute("data-youtube-id");
    const title = wrap.getAttribute("data-youtube-title") || "YouTube Video";
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
    iframe.title = title;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    wrap.innerHTML = "";
    wrap.appendChild(iframe);
  });
});

// Interactive Before/After Comparison Sliders
document.querySelectorAll("[data-compare]").forEach((slider) => {
  const before = slider.querySelector(".compare-slider__before");
  const line = slider.querySelector(".compare-slider__line");
  const range = slider.querySelector(".compare-slider__range");
  if (!before || !line || !range) return;

  const update = (val) => {
    before.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
    line.style.insetInlineStart = `${val}%`;
  };
  update(Number(range.value));
  range.addEventListener("input", () => update(Number(range.value)));
});

// Interactive 4-Phase Crossfade Stage
document.querySelectorAll("[data-stage-process]").forEach((container) => {
  const tabs = container.querySelectorAll(".stage-tab");
  const imgs = container.querySelectorAll("[data-stage-img]");
  const activate = (idx) => {
    tabs.forEach((t) => t.classList.toggle("is-active", t.dataset.stage === idx));
    imgs.forEach((img) => img.classList.toggle("is-active", img.dataset.stageImg === idx));
  };
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activate(tab.dataset.stage));
    tab.addEventListener("mouseenter", () => activate(tab.dataset.stage));
  });
});

// 3-Stage Scroll-Linked Heritage Transformation (Rust -> 3D Scan Mesh -> Bare Metal)
const heritageSection = document.getElementById("heritageTransform");
const heritageStage = document.getElementById("heritageScrollStage");
if (heritageSection && heritageStage) {
  const laserCyan = document.getElementById("laserCyan");
  const laserWhite = document.getElementById("laserWhite");
  const phaseBadge = document.getElementById("scrollPhaseBadge");
  const pctBadge = document.getElementById("scrollPctBadge");
  const scrubber = document.getElementById("heritageScrubber");
  const stepBtns = heritageSection.querySelectorAll(".scroll-step");

  let stInstance = null;

  const renderProgress = (rawP, syncScrubber = true) => {
    const p = Math.max(0, Math.min(1, rawP));
    const scanPct = Math.max(0, Math.min(1, p / 0.5)) * 100;
    const metalPct = Math.max(0, Math.min(1, (p - 0.5) / 0.5)) * 100;

    heritageStage.style.setProperty("--scan", `${scanPct.toFixed(2)}%`);
    heritageStage.style.setProperty("--metal", `${metalPct.toFixed(2)}%`);

    if (laserCyan) laserCyan.classList.toggle("is-visible", scanPct > 1 && scanPct < 99);
    if (laserWhite) laserWhite.classList.toggle("is-visible", metalPct > 1 && metalPct < 99);

    const dict = TRANSLATIONS[currentLang];
    let activeIdx = 0;
    if (p < 0.28) {
      activeIdx = 0;
      if (phaseBadge) {
        phaseBadge.textContent = dict.ht_badge_1;
        phaseBadge.classList.remove("scroll-hud__badge--cyan");
      }
    } else if (p < 0.78) {
      activeIdx = 1;
      if (phaseBadge) {
        phaseBadge.textContent = dict.ht_badge_2;
        phaseBadge.classList.add("scroll-hud__badge--cyan");
      }
    } else {
      activeIdx = 2;
      if (phaseBadge) {
        phaseBadge.textContent = dict.ht_badge_3;
        phaseBadge.classList.remove("scroll-hud__badge--cyan");
      }
    }

    if (pctBadge) pctBadge.textContent = `${Math.round(p * 100)} %`;
    if (syncScrubber && scrubber) scrubber.value = String(Math.round(p * 100));
    stepBtns.forEach((b, i) => b.classList.toggle("is-active", i === activeIdx));
  };

  renderProgress(0);

  if (scrubber) {
    scrubber.addEventListener("input", () => {
      const p = Number(scrubber.value) / 100;
      renderProgress(p, false);
      if (stInstance && window.innerWidth >= 960) {
        const y = stInstance.start + (stInstance.end - stInstance.start) * p;
        window.scrollTo({ top: y, behavior: "auto" });
      }
    });
  }

  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = Number(btn.dataset.target || 0) / 100;
      if (stInstance && window.innerWidth >= 960) {
        const y = stInstance.start + (stInstance.end - stInstance.start) * p;
        window.scrollTo({ top: y, behavior: prefersReducedMotion ? "auto" : "smooth" });
      } else {
        renderProgress(p);
      }
    });
  });

  if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.innerWidth >= 960) {
      stInstance = ScrollTrigger.create({
        trigger: heritageSection,
        start: "top top+=72",
        end: "+=170%",
        pin: true,
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) => renderProgress(self.progress)
      });
    } else {
      stInstance = ScrollTrigger.create({
        trigger: heritageStage,
        start: "top 80%",
        end: "bottom 30%",
        scrub: true,
        onUpdate: (self) => renderProgress(self.progress)
      });
    }
  }
}

// 7-Stage Studio Process Chain (Order A — comparison block directly below 3-stage transform)
const p9Section = document.getElementById("heritageProcess9");
const p9Stage = document.getElementById("p9Stage");
if (p9Section && p9Stage) {
  const p9Cyan = document.getElementById("p9LaserCyan");
  const p9Horiz = document.getElementById("p9LaserHoriz");
  const p9Copper = document.getElementById("p9LaserCopper");
  const p9Green = document.getElementById("p9LaserGreen");
  const p9White = document.getElementById("p9LaserWhite");
  const p9Badge = document.getElementById("p9Badge");
  const p9Pct = document.getElementById("p9Pct");
  const p9Scrubber = document.getElementById("p9Scrubber");
  const p9Ticks = p9Section.querySelectorAll(".p9-tick");
  const p9CapTitle = document.getElementById("p9CaptionTitle");
  const p9CapDesc = document.getElementById("p9CaptionDesc");

  const STEPS_META = [
    { h: "p9_h1", d: "p9_d1", b: "01", t: "p9_t1", badgeCls: "scroll-hud__badge--copper" },
    { h: "p9_h2", d: "p9_d2", b: "02", t: "p9_t2", badgeCls: "scroll-hud__badge--cyan" },
    { h: "p9_h3", d: "p9_d3", b: "03", t: "p9_t3", badgeCls: "scroll-hud__badge--cyan" },
    { h: "p9_h4", d: "p9_d4", b: "04", t: "p9_t4", badgeCls: "scroll-hud__badge--cyan" },
    { h: "p9_h5", d: "p9_d5", b: "05", t: "p9_t5", badgeCls: "scroll-hud__badge--copper" },
    { h: "p9_h6", d: "p9_d6", b: "06", t: "p9_t6", badgeCls: "scroll-hud__badge--green" },
    { h: "p9_h7", d: "p9_d7", b: "07", t: "p9_t7", badgeCls: "" }
  ];

  let p9St = null;
  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  const hideLasers = () => {
    [p9Cyan, p9Horiz, p9Copper, p9Green, p9White].forEach((el) => el?.classList.remove("is-visible"));
  };

  const renderP9 = (rawP, syncScrubber = true) => {
    const p = clamp01(rawP);
    const seg = p * 6; // 6 transitions between 7 stages

    const w2 = clamp01(seg - 0) * 100;
    const w3 = clamp01(seg - 1) * 100;
    const w4 = clamp01(seg - 2) * 100;
    const w5 = clamp01(seg - 3) * 100;
    const w6 = clamp01(seg - 4) * 100;
    const w7 = clamp01(seg - 5) * 100;

    p9Stage.style.setProperty("--w2", `${w2.toFixed(2)}%`);
    p9Stage.style.setProperty("--w3", `${w3.toFixed(2)}%`);
    p9Stage.style.setProperty("--w4", `${w4.toFixed(2)}%`);
    p9Stage.style.setProperty("--w5", `${w5.toFixed(2)}%`);
    p9Stage.style.setProperty("--w6", `${w6.toFixed(2)}%`);
    p9Stage.style.setProperty("--w7", `${w7.toFixed(2)}%`);

    hideLasers();
    if (w2 > 1 && w2 < 99 && p9Cyan) {
      p9Cyan.style.left = `${w2.toFixed(2)}%`;
      p9Cyan.classList.add("is-visible");
    } else if (w3 > 1 && w3 < 99 && p9Cyan) {
      p9Cyan.style.left = `${w3.toFixed(2)}%`;
      p9Cyan.classList.add("is-visible");
    } else if (w4 > 1 && w4 < 99 && p9Horiz) {
      p9Horiz.style.top = `${(100 - w4).toFixed(2)}%`;
      p9Horiz.classList.add("is-visible");
    } else if (w5 > 1 && w5 < 99 && p9Copper) {
      p9Copper.style.left = `${w5.toFixed(2)}%`;
      p9Copper.classList.add("is-visible");
    } else if (w6 > 1 && w6 < 99 && p9Green) {
      p9Green.style.left = `${w6.toFixed(2)}%`;
      p9Green.classList.add("is-visible");
    } else if (w7 > 1 && w7 < 99 && p9White) {
      p9White.style.left = `${w7.toFixed(2)}%`;
      p9White.classList.add("is-visible");
    }

    const activeIdx = Math.min(6, Math.round(seg));
    const meta = STEPS_META[activeIdx];
    const dict = TRANSLATIONS[currentLang];

    if (p9Badge) {
      p9Badge.textContent = `${meta.b} · ${dict[meta.t]}`;
      p9Badge.className = "scroll-hud__badge" + (meta.badgeCls ? ` ${meta.badgeCls}` : "");
    }
    if (p9Pct) p9Pct.textContent = `${Math.round(p * 100)} %`;
    if (p9CapTitle) p9CapTitle.textContent = dict[meta.h];
    if (p9CapDesc) p9CapDesc.textContent = dict[meta.d];
    if (syncScrubber && p9Scrubber) p9Scrubber.value = String(Math.round(p * 100));
    p9Ticks.forEach((btn, i) => btn.classList.toggle("is-active", i === activeIdx));
  };

  renderP9(0);

  if (p9Scrubber) {
    p9Scrubber.addEventListener("input", () => {
      const p = Number(p9Scrubber.value) / 100;
      renderP9(p, false);
      if (p9St && window.innerWidth >= 960) {
        const y = p9St.start + (p9St.end - p9St.start) * p;
        window.scrollTo({ top: y, behavior: "auto" });
      }
    });
  }

  p9Ticks.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.p9Step || 0);
      const p = idx / 6;
      if (p9St && window.innerWidth >= 960) {
        const y = p9St.start + (p9St.end - p9St.start) * p;
        window.scrollTo({ top: y, behavior: prefersReducedMotion ? "auto" : "smooth" });
      } else {
        renderP9(p);
      }
    });
  });

  if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.innerWidth >= 960) {
      p9St = ScrollTrigger.create({
        trigger: p9Section,
        start: "top top+=72",
        end: "+=260%",
        pin: true,
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) => renderP9(self.progress)
      });
    } else {
      p9St = ScrollTrigger.create({
        trigger: p9Stage,
        start: "top 80%",
        end: "bottom 25%",
        scrub: true,
        onUpdate: (self) => renderP9(self.progress)
      });
    }
  }
}

// GSAP Scroll-Pinned Horizontal Manufactory Filmstrip (desktop)
const railSection = document.getElementById("railSection");
const railTrack = document.getElementById("railTrack");
if (railSection && railTrack && window.gsap && window.ScrollTrigger && !prefersReducedMotion && window.innerWidth >= 960) {
  gsap.registerPlugin(ScrollTrigger);
  const getScrollAmount = () => -(railTrack.scrollWidth - window.innerWidth + 96);
  gsap.to(railTrack, {
    x: getScrollAmount,
    ease: "none",
    scrollTrigger: {
      trigger: railSection,
      start: "top top+=40",
      end: () => `+=${Math.abs(getScrollAmount())}`,
      pin: true,
      scrub: 0.7,
      invalidateOnRefresh: true
    }
  });
}

// Hybrid 3-Step Contact Form (kontakt.html)
const inquiryForm = document.getElementById("inquiryForm");
if (inquiryForm) {
  const tabs = document.querySelectorAll("[data-step-tab]");
  const steps = inquiryForm.querySelectorAll(".form-step");
  const choiceBtns = inquiryForm.querySelectorAll(".choice-btn");
  const divInput = document.getElementById("divisionInput");
  const statusBox = document.getElementById("formStatus");
  const summaryPre = document.getElementById("formSummaryPre");
  const btnCopy = document.getElementById("btnCopyInquiry");
  const btnMailto = document.getElementById("btnMailtoInquiry");
  const btnWa = document.getElementById("btnWhatsappInquiry");
  const fallbackActions = document.getElementById("formFallbackActions");

  const setDiv = (val, world) => {
    divInput.value = val;
    document.body.classList.toggle("is-prototypen", world === "prototypen");
    choiceBtns.forEach((b) => b.classList.toggle("is-selected", b.dataset.division === val));
  };

  const w = new URLSearchParams(window.location.search).get("world");
  if (w === "prototypen" || w === "oem") {
    setDiv("Prototypen & Kleinserien (Tier-1 / Tier-2 / OEM)", "prototypen");
  } else {
    setDiv("Automotive Heritage / Oldtimer", "heritage");
  }

  choiceBtns.forEach((b) => {
    b.addEventListener("click", () => setDiv(b.dataset.division, b.dataset.world));
  });

  const showStep = (n) => {
    steps.forEach((s) => s.classList.toggle("is-active", s.dataset.step === String(n)));
    tabs.forEach((t) => t.classList.toggle("is-active", t.dataset.stepTab === String(n)));
  };
  tabs.forEach((t) => t.addEventListener("click", () => showStep(t.dataset.stepTab)));
  inquiryForm.querySelectorAll("[data-prev]").forEach((b) => b.addEventListener("click", () => showStep(b.dataset.prev)));
  inquiryForm.querySelectorAll("[data-next]").forEach((b) => {
    b.addEventListener("click", () => {
      if (b.dataset.next === "3") {
        const part = document.getElementById("partField");
        if (!part.value.trim()) {
          document.getElementById("errPart").textContent = currentLang === "en" ? "Please specify the vehicle, project, or part." : "Bitte Fahrzeug, Projekt oder Bauteil angeben.";
          part.focus();
          return;
        }
        document.getElementById("errPart").textContent = "";
      }
      showStep(b.dataset.next);
    });
  });

  inquiryForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const part = document.getElementById("partField");
    const name = document.getElementById("nameField");
    const email = document.getElementById("emailField");
    if (!part.value.trim()) {
      showStep(2);
      part.focus();
      return;
    }
    let ok = true;
    document.getElementById("errName").textContent = "";
    document.getElementById("errEmail").textContent = "";
    if (!name.value.trim()) {
      document.getElementById("errName").textContent = currentLang === "en" ? "Required." : "Pflichtfeld.";
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      document.getElementById("errEmail").textContent = currentLang === "en" ? "Valid email required." : "Bitte gültige E-Mail eingeben.";
      ok = false;
    }
    if (!ok) return;

    const payload = {
      division: divInput.value,
      part: part.value.trim(),
      quantity: document.getElementById("qtyField").value,
      docs: document.getElementById("dataField").value,
      notes: document.getElementById("notesField").value.trim() || "-",
      name: name.value.trim(),
      email: email.value.trim(),
      phone: document.getElementById("phoneField").value.trim() || "-"
    };

    const summaryText =
      `Bereich: ${payload.division}\nBauteil/Projekt: ${payload.part}\nStückzahl: ${payload.quantity}\nUnterlagen: ${payload.docs}\nBeschreibung: ${payload.notes}\n\nName: ${payload.name}\nE-Mail: ${payload.email}\nTelefon: ${payload.phone}`;

    if (summaryPre) summaryPre.textContent = summaryText;

    const subject = encodeURIComponent(`Projektanfrage [${payload.division}] — ${payload.part}`);
    const body = encodeURIComponent(summaryText);
    if (btnMailto) btnMailto.href = `mailto:kontakt@skarosserie.de?subject=${subject}&body=${body}`;
    if (btnWa) btnWa.href = `https://wa.me/491728807046?text=${body}`;

    if (btnCopy) {
      btnCopy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(summaryText);
          btnCopy.textContent = TRANSLATIONS[currentLang].c_copied;
        } catch (_) {
          btnCopy.textContent = currentLang === "en" ? "Please copy text above" : "Bitte Text oben markieren";
        }
      };
    }

    // Optional server-side POST when FORM_ENDPOINT is configured
    if (FORM_ENDPOINT) {
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok && fallbackActions) {
          document.getElementById("statusTitle").textContent = currentLang === "en" ? "Inquiry sent." : "Anfrage erfolgreich gesendet.";
          document.getElementById("statusDesc").textContent = currentLang === "en" ? "We will get back to you shortly." : "Wir melden uns zeitnah persönlich bei Ihnen.";
          fallbackActions.style.display = "none";
        }
      } catch (_) {}
    }

    statusBox.classList.add("is-visible");
    statusBox.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
  });
}
