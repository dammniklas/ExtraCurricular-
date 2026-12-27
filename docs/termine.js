// Pro Eintrag ein Stichtag in deutscher Ortszeit. Bei mehrtägigen Runden den Beginn kennzeichnen.
(() => {
  const subjects = {
    sport:'Sport', deutsch:'Deutsch & Literatur',
    physik:'Physik', mathematik:'Mathematik', philosophie:'Philosophie',
    geschichte:'Geschichte', politik:'Politik & Wirtschaft', chemie:'Chemie', informatik:'Informatik',
    musik:'Musik', begabt:'Begabtenförderung', sprachen:'Sprachen', biologie:'Biologie',
    geographie:'Geographie', wissenschaften:'Wissenschaften', kunst:'Kunst'
  };
  const category = {
    mafihe:'physik',
    pssf:'physik',
    icps:'physik',
    ilc:'sprachen',
    dlo:'sprachen',
    iol:'sprachen',
    french:'sprachen',
    bigReg:'sprachen',
    big:'sprachen',
    soloPlus:'sprachen',
    beruf:'sprachen',
    dftrain:'sprachen',
    tandem:'sprachen',
    read:'deutsch',
    luebeck:'deutsch',
    berlin:'deutsch',
    jt:'sport',
    adh:'sport',
    adhMeet:'sport',

    gipe:'physik', girlsCodeKiel:'informatik',
    eco:'biologie', buw:'biologie', igem:'biologie', jamboree:'biologie',
    akbb:'mathematik',
    bwm:'mathematik',
    campSH:'mathematik',
    chemnitz:'mathematik',
    egmo:'mathematik',
    espr:'mathematik',
    freiberg:'mathematik',
    imc:'mathematik',
    imo:'mathematik',
    imoTeam:'mathematik',
    iymc:'mathematik',
    kassel:'mathematik',
    koma:'mathematik',
    mcm:'mathematik',
    mo:'mathematik',
    nacht:'mathematik',
    preis:'mathematik',
    stukon:'mathematik',
    tdmSH:'mathematik',
    zfm:'mathematik',
    leybold:'physik',
    ise:'physik',
    infineon:'physik',
    basycon:'physik',
    ml:'physik',
    theo:'physik',
    heraeus:'physik',
    lausitz:'physik',
    rossendorf:'physik',
    orpheus:'physik',
    plancks:'physik',
    school:'physik',
    julab:'physik',
    optik:'physik',
    esa:'physik',
    beam:'physik',
    mainz:'physik',
    dresden:'physik',

    gis:'geographie', dsa26:'begabt',
    boerse:'politik', akademie:'begabt', diercke:'geographie', dkg:'geographie',
    kreativ:'kunst', winter:'philosophie', bonn:'musik', team:'sprachen', historisch:'geschichte',
    dopplers:'physik', ipho:'physik', ibo:'biologie', icho:'chemie', ijso:'wissenschaften',
    forschung:'wissenschaften', advent:'mathematik', math:'mathematik', bwinf:'informatik',
    essay:'philosophie', jumu:'musik', bwfs:'sprachen', koerber:'geschichte'
  };
  const sources = {
    mafihe:'https://www.dpg-physik.de/vereinigungen/fachuebergreifend/ak/akjdpg/events/internationales',
    pssf:'https://www.dpg-physik.de/vereinigungen/fachuebergreifend/ak/akjdpg/events/internationales',
    icps:'https://iaps.info/events/icps/',
    ilc:'https://www.lingchallenge.org/en/rounds',
    dlo:'https://linguistikolympiade.de/auswahlwettbewerb/',
    iol:'https://ioling.org/upcoming/',
    french:'https://www.institutfrancais.de/de/bildung/lehrprojekte/alle-unsere-lehrprojekte/internet-teamwettbewerb',
    bigReg:'https://www.thebigchallenge.com/de/knowledgebase/der-wettbewerb/die-anmeldung',
    big:'https://www.thebigchallenge.com/de',
    soloPlus:'https://www.bundeswettbewerb-fremdsprachen.de/solo-plus',
    beruf:'https://www.bundeswettbewerb-fremdsprachen.de/team-beruf',
    dftrain:'https://www.dfjw.org/programme-aus-und-fortbildungen/fortbildung-zur-tandemkursleitung',
    tandem:'https://www.dfjw.org/programme-aus-und-fortbildungen/sprachkurs-im-tandem-grainau-bayern-und-marines-im-gruenen',
    read:'https://www.vorlesewettbewerb.de/fuer-regionalveranstalter/verwaltung/termine-meldefristen',
    luebeck:'https://buecherpiraten.de/de/jugendbuchtage',
    berlin:'https://www.berlinerfestspiele.de/treffen-junge-szene/treffen-junger-autorinnen/besuch/tickets',
    jt:'https://www.jugendtrainiert.com/bundeswettbewerb/2027/termine-bundesfinalveranstaltungen/',
    adh:'https://www.adh.de/wettkampf/national/',
    adhMeet:'https://www.adh.de/bildung',

    gipe:'https://www.dpg-physik.de/vereinigungen/fachuebergreifend/ak/akjdpg/events/internationales',
    girlsCodeKiel:'https://www.uni-kiel.de/de/tf/detailansicht/news/girls-codecau-kiel',
    eco:'https://bundespreis-ecodesign.de/de',
    buw:'https://www.scienceolympiaden.de/buw/termine/teilnahmeschluss',
    igem:'https://competition.igem.org/registration/overview',
    jamboree:'https://jamboree.igem.org/',
    akbb:'https://schulportal.brandenburg.de/angebote/schuelerwettbewerbe/schuelerakademie',
    bwm:'https://www.mathe-wettbewerbe.de/bundeswettbewerb-mathematik',
    campSH:'https://www.mathe-sh.de/fruehlingscamp-der-universitaet-zu-luebeck-2027/',
    chemnitz:'https://www.tu-chemnitz.de/mathematik/tdm/2027/',
    egmo:'https://www.egmo.org/egmos/egmo16/',
    espr:'https://espr.camp/',
    freiberg:'https://tu-freiberg.de/events/fruehjahrsakademie-mathematik-2027',
    imc:'https://www.imc-math.org.uk/?item=info&year=2027',
    imo:'https://www.imo-official.org/editions/2027/',
    imoTeam:'https://www.mathe-wettbewerbe.de/internationale-mathematik-olympiade',
    iymc:'https://iymc.info/docs/IYMC_Deadlines.pdf',
    kassel:'https://www.uni-kassel.de/fb10/institute/mathematik/studium/tag-der-mathematik.html',
    koma:'https://die-koma.org/',
    mcm:'https://www.contest.comap.com/undergraduate/contests/mcm/instructions.php',
    mo:'https://mo-by.de/olympiade/termine/',
    nacht:'https://www.reutlingen-university.de/aktuelles/veranstaltungen-und-termine/event-detail/mathenacht-januar-2027',
    preis:'https://www.mathe-im-advent.de/de/file/static/2025/doc/MiA_Preisverleihung_Info_und_Einverstaendnis.pdf/',
    stukon:'https://www.mathematik.de/stukon',
    tdmSH:'https://www.mathe-sh.de/tag-der-mathematik-2027/',
    zfm:'https://zfm.education/tdm/',
    leybold:'https://www.dpg-physik.de/aktivitaeten-und-programme/programme/laborbesichtigungsprogramm/programmtermine/laborbesichtigung-leybold-vacuum-gmbh',
    ise:'https://www.dpg-physik.de/aktivitaeten-und-programme/programme/laborbesichtigungsprogramm/programmtermine/laborbesichtigung-fraunhofer-institut-fuer-solare-energiesysteme-ise',
    infineon:'https://www.dpg-physik.de/aktivitaeten-und-programme/programme/laborbesichtigungsprogramm/programmtermine/laborbesichtigung-infineon-technologies-ag?set_language=de',
    basycon:'https://www.dpg-physik.de/aktivitaeten-und-programme/programme/laborbesichtigungsprogramm/programmtermine/laborbesichtigung-basycon-unternehmensberatung-gmbh',
    ml:'https://www.dpg-physik.de/veranstaltungen/2027/machine_learning_for_atomistic_simulations_of_materials',
    theo:'https://www.dpg-physik.de/veranstaltungen/2027/theoworkshop-2027-symmetries-in-physics-jdpg?set_language=de',
    heraeus:'https://www.dpg-physik.de/aktivitaeten-und-programme/programme/laborbesichtigungsprogramm/programmtermine/laborbesichtigung-heraeus-quarzglas-gmbh-co-kg',
    lausitz:'https://www.dpg-physik.de/aktivitaeten-und-programme/programme/laborbesichtigungsprogramm/programmtermine/laborbesichtigung-medizinische-universitaet-lausitz-carl-thiem',
    rossendorf:'https://www.dpg-physik.de/aktivitaeten-und-programme/programme/laborbesichtigungsprogramm/programmtermine/laborbesichtigung-helmholtz-zentrum-dresden-rossendorf',
    orpheus:'https://www.orpheus-verein.de/de/anmeldung/index/',
    // Austragungsdatum: https://estudiantes.rsef.es/PreliminaresPLANCKS2027/
    plancks:'https://iaps.info/events/plancks/',
    school:'https://iaps.info/outreach/iaps-school-day/',
    julab:'https://buchungjulab.fz-juelich.de/de/index/thema/supraleitung10.htm',
    optik:'https://www.dpg-physik.de/veranstaltungen/2027/optik?set_language=de',
    esa:'https://indico.esa.int/event/699/overview',
    beam:'https://beamlineforschools.cern/about/',
    mainz:'https://teilchenwelt.de/event/international-masterclass-atlas-in-mainz-2027-03-09-85105/',
    dresden:'https://teilchenwelt.de/event/international-masterclass-atlas-in-dresden-2027-03-09-84518/',

    gis:'https://www.gisday.com/en-us/overview',
    dsa26:'https://www.schuelerakademien.de/fileadmin/Akademien/DSA/Ausschreibung/DSA_Flyer_2026.pdf#page=2',
    boerse:'https://www.planspiel-boerse.de/2026-start.html',
    akademie:'https://www.schuelerakademien.de/deutsche-schuelerakademie',
    diercke:'https://diercke.de/wissen',
    dkg:'https://geographie.de/dkg27/',
    kreativ:'https://www.jugendcreativ.de/Mitmachen/',
    winter:'https://phil-essay.de/winterakademie/',
    bonn:'https://www.jugend-musiziert.org/wettbewerbe/bundeswettbewerb',
    team:'https://www.bundeswettbewerb-fremdsprachen.de/team-schule',
    historisch:'https://koerber-stiftung.de/projekte/geschichtswettbewerb/mitmachen/',
    dopplers:'https://www.dpg-physik.de/veranstaltungen/2027/dopplers-2027',
    essay:'https://phil-essay.de/',
    jumu:'https://www.jugend-musiziert.org/teilnehmen/anmelden',
    bwfs:'https://www.bundeswettbewerb-fremdsprachen.de/solo',
    koerber:'https://koerber-stiftung.de/projekte/geschichtswettbewerb/mitmachen/beitrag-einreichen/',
    advent: 'https://www.mathe-im-advent.de/de/',
    forschung: 'https://www.jugend-forscht.de/presse/pressemitteilungen/archiv/endspurt-bei-jugend-forscht-am-30-november-ist-anmeldeschluss-fuer-die-wettbewerbsrunde-2027.html',
    ipho: 'https://www.scienceolympiaden.de/ipho',
    ibo: 'https://www.scienceolympiaden.de/ibo',
    icho: 'https://www.scienceolympiaden.de/icho',
    ijso: 'https://www.scienceolympiaden.de/ijso',
    bwinf: 'https://bwinf.de/aktuelles/termine/',
    math: 'https://www.mathe-kaenguru.de/'
  };
  // Zielgruppen für den Filter: Grundschule, Mittelstufe, Oberstufe, Studium, Erwachsene.
  // Die konkrete Teilnahmebedingung steht jeweils im Feld audience.
  const events = [
    ["2026-07-09", "Deutsche SchülerAkademie", "Sommerakademie", "dsa26", "2026-07-25", "Workshop", "mu", "Klasse 10–12", "Roßleben"],
    ["2026-08-16", "QuantenAkademie", "Sommerakademie", "dsa26", "2026-08-31", "Workshop", "mu", "Klasse 10–12", "Jülich"],
    ["2026-08-18", "JGW-SchülerAkademie", "Sommerakademie 2", "dsa26", "2026-08-30", "Workshop", "mu", "Klasse 10–12", "Papenburg"],
    ["2026-09-01", "Geschichtswettbewerb des Bundespräsidenten", "Start der 30. Runde", "historisch", null, "Wettbewerb", "gmus", "Bis 21 Jahre", "Bundesweit"],
    ["2026-09-25", "BiologieOlympiade", "Ende der ersten Runde", "ibo", null, "Wettbewerb", "mu", "Schule · geboren ab 30.06.2007", "In der Schule"],
    ["2026-10-01", "jugend creativ", "Start der 57. Wettbewerbsrunde", "kreativ", null, "Wettbewerb", "gmu", "Klasse 1–13 & Jugendzentren", "Bei teilnehmenden Banken"],
    ["2026-10-01", "Planspiel Börse", "Spielstart", "boerse", null, "Wettbewerb", "mus", "Schule, Ausbildung & Studium", "Online"],
    ["2026-10-06", "Bundeswettbewerb Fremdsprachen", "Anmeldeschluss für SOLO, SOLO Plus und TEAM Schule", "bwfs", null, "Wettbewerb", "mu", "Ab Klasse 6 je nach Format", "Online"],
    ["2026-11-01", "JuniorScienceOlympiade", "Start der Aufgabenrunde", "ijso", null, "Wettbewerb", "gm", "Finale nur unter 16 am 31.12.2027", "In der Schule"],
    ["2026-11-09", "Informatik-Biber", "Start der Biberwochen", "bwinf", null, "Wettbewerb", "gmu", "Klasse 3–13", "Online"],
    ["2026-11-10", "IAPS School Day", "Physik des Wetters · internationale Schulaktion", "school", null, "Netzwerktreffen", "gmus", "Schulklassen & Studierende", "Schulen weltweit"],
    ["2026-11-10", "PhysikOlympiade", "Zweite Runde", "ipho", null, "Wettbewerb", "mu", "Schule · geboren ab 01.07.2007", "In der Schule"],
    ["2026-11-11", "Planspiel Börse", "Registrierungsschluss", "boerse", null, "Wettbewerb", "mus", "Schule, Ausbildung & Studium", "Online"],
    ["2026-11-11", "JuniorScienceOlympiade", "Beginn des Trainingsseminars", "ijso", null, "Workshop", "gm", "Unter 16 Jahren am Jahresende", "Kiel"],
    ["2026-11-15", "Jugend musiziert", "Anmeldeschluss für 2027", "jumu", null, "Wettbewerb", "gmus", "Ab Jahrgang 2006 · je nach Kategorie", "Online"],
    ["2026-11-18", "GIS Day", "Aktionstag für Geographie und Karten", "gis", null, "Netzwerktreffen", "gmuse", "Alle Altersgruppen", "Weltweit"],
    ["2026-11-19", "Philosophischer Essay", "Einsendeschluss", "essay", null, "Wettbewerb", "u", "Oberstufe", "Online"],
    ["2026-11-20", "ChemieOlympiade", "Zweite Runde", "icho", null, "Wettbewerb", "mu", "Weiterführende Schule", "In der Schule"],
    ["2026-11-23", "Jugendwettbewerb Informatik", "Abgabeschluss der dritten Runde", "bwinf", null, "Wettbewerb", "gmu", "Alle Klassenstufen", "Online"],
    ["2026-11-23", "Bundeswettbewerb Informatik", "Abgabeschluss der ersten Runde", "bwinf", null, "Wettbewerb", "mu", "Schülerinnen und Schüler", "Online"],
    ["2026-11-24", "IMO-Auswahl", "1. Auswahlklausur für das deutsche Team", "imoTeam", null, "Wettbewerb", "mu", "Qualifizierte Schülerinnen und Schüler", "In der Schule"],
    ["2026-11-25", "IMO-Auswahl", "2. Auswahlklausur für das deutsche Team", "imoTeam", null, "Wettbewerb", "mu", "Qualifizierte Schülerinnen und Schüler", "In der Schule"],
    ["2026-11-27", "BiologieOlympiade", "Ende der zweiten Runde", "ibo", null, "Wettbewerb", "mu", "Schule · geboren ab 30.06.2007", "In der Schule"],
    ["2026-11-30", "Jugend forscht", "Anmeldeschluss für die Runde 2027", "forschung", null, "Wettbewerb", "gmus", "15–21 Jahre · Junior ab Klasse 4", "Online"],
    ["2026-12-01", "Beamline for Schools", "Start der Einreichung beim CERN", "beam", null, "Wettbewerb", "mu", "Sekundarstufe · Reise ab 16", "Online"],
    ["2026-12-01", "Känguru der Mathematik", "Anmeldestart für Schulen", "math", null, "Wettbewerb", "gmu", "Klasse 3–13", "Online"],
    ["2026-12-02", "JuniorScienceOlympiade", "Auftakt der 23. internationalen Olympiade", "ijso", null, "Wettbewerb", "gm", "Unter 16 Jahren am Jahresende", "Sofia, Bulgarien"],
    ["2026-12-08", "International Youth Math Challenge", "Finalklausur", "iymc", null, "Wettbewerb", "mus", "Schule & Studium", "Online"],
    ["2026-12-15", "Vorlesewettbewerb", "Meldeschluss für Schulsiegerinnen und Schulsieger", "read", null, "Wettbewerb", "m", "Klasse 6", "In der Schule"],
    ["2026-12-17", "iGEM", "Start der Teamanmeldung für 2027", "igem", null, "Wettbewerb", "muse", "Teams · ab 13 Jahren am 31.03.2027", "Online"],
    ["2026-12-18", "PhysikOlympiade", "Ergebnisse der zweiten Runde", "ipho", null, "Wettbewerb", "mu", "Schule · geboren ab 01.07.2007", "Online"],
    ["2026-12-24", "Mathe im Advent", "Letzte Tagesaufgabe", "advent", null, "Wettbewerb", "gm", "Klasse 4–9 · regulär", "Online"],
    ["2027-01-07", "Frühlingscamp Lübeck", "Anmeldestart für das Mathe-Camp im April", "campSH", null, "Workshop", "m", "Klasse 5–10 in Schleswig-Holstein", "Online"],
    ["2027-01-07", "jDPG-Theoworkshop", "Symmetries in Physics", "theo", "2027-01-10", "Workshop", "se", "Fortgeschrittenes Studium & Promotion", "Altleiningen"],
    ["2027-01-10", "Lübecker Jugendbuchtage", "Schreibwettbewerb „neu verflechten“ · Einsendeschluss", "luebeck", null, "Wettbewerb", "gmus", "Unter 21 Jahren", "Online"],
    ["2027-01-11", "Mathenacht", "Prüfungsvorbereitung mit der Mathewerkstatt · 18–22 Uhr", "nacht", null, "Workshop", "s", "Studierende mit Mathevorlesung", "Reutlingen"],
    ["2027-01-13", "Jugendbuchtage-Crew", "Festival mitgestalten · 18–19:30 Uhr", "luebeck", null, "Netzwerktreffen", "mu", "14–19 Jahre", "Lübeck"],
    ["2027-01-14", "Bundeswettbewerb Fremdsprachen", "SOLO · Einsendeschluss", "bwfs", null, "Wettbewerb", "m", "Klasse 8–10", "Online"],
    ["2027-01-15", "JuniorScienceOlympiade", "Anmeldeschluss", "ijso", null, "Wettbewerb", "gm", "Finale nur unter 16 am 31.12.2027", "Online"],
    ["2027-01-17", "International Linguistics Challenge", "Abgabe der Qualifikation bis 23:59 Uhr UTC", "ilc", null, "Wettbewerb", "mus", "Schule & Studium · bis 26 Jahre", "Online"],
    ["2027-01-18", "Bundespreis Ecodesign", "Ausschreibungsstart für ökologische Gestaltung", "eco", null, "Wettbewerb", "se", "Studierende, Absolventen & Fachleute", "Online"],
    ["2027-01-18", "Deutsche Linguistik-Olympiade", "Erste Runde", "dlo", "2027-02-01", "Wettbewerb", "mu", "Empfohlen ab Klasse 8", "Online"],
    ["2027-01-18", "Internet-Teamwettbewerb Französisch", "Im Team Frankreich entdecken · auch ohne Vorkenntnisse", "french", "2027-01-22", "Wettbewerb", "gmu", "Ab Klasse 3", "Online"],
    ["2027-01-20", "Jugendbuchtage-Crew", "Festival mitgestalten · 18–19:30 Uhr", "luebeck", null, "Netzwerktreffen", "mu", "14–19 Jahre", "Lübeck"],
    ["2027-01-21", "Bundeswettbewerb Fremdsprachen", "SOLO · Wettbewerbstag", "bwfs", null, "Wettbewerb", "m", "Klasse 8–10", "In der Schule"],
    ["2027-01-22", "Mathe im Advent & MATH+", "Gemeinsame Preisverleihung an der FU Berlin", "preis", null, "Wettbewerb", "gmu", "Eingeladene Preisträgerinnen und Preisträger", "Berlin"],
    ["2027-01-22", "Frühjahrsakademie Mathematik", "Bewerbung mit Aufgabenlösung per E-Mail bis heute", "freiberg", null, "Workshop", "mu", "Ab Klasse 10", "Online"],
    ["2027-01-23", "Girls Code @ CAU Kiel", "Scratch, Hedy und Python · 15–19 Uhr · kostenlos mit Anmeldung", "girlsCodeKiel", null, "Workshop", "m", "Schülerinnen der Klassen 5–9", "Kiel"],
    ["2027-01-23", "DHM · Leichtathletik in der Halle", "Deutsche Hochschulmeisterschaft", "adh", null, "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Sindelfingen"],
    ["2027-01-25", "Planspiel Börse", "Spielende", "boerse", null, "Wettbewerb", "mus", "Schule, Ausbildung & Studium", "Online"],
    ["2027-01-26", "Matheakademie Brandenburg", "Bewerbungsbogen bei der Lehrkraft abgeben", "akbb", null, "Workshop", "m", "Klasse 5–8 in Brandenburg", "In der Schule"],
    ["2027-01-27", "Jugendbuchtage-Crew", "Festival mitgestalten · 18–19:30 Uhr", "luebeck", null, "Netzwerktreffen", "mu", "14–19 Jahre", "Lübeck"],
    ["2027-01-28", "COMAP · MCM & ICM", "Mathematische Modellierung in Teams bis drei Personen · Ende 2. Februar um 2 Uhr MEZ", "mcm", "2027-02-02", "Wettbewerb", "mus", "Schule & Bachelorstudium", "Online"],
    ["2027-01-29", "IMO-Auswahl", "1. Vorbereitungsseminar für die internationale Olympiade", "imoTeam", "2027-02-05", "Workshop", "mu", "Schule · nur nach Qualifikation", "Hamburg"],
    ["2027-01-31", "Känguru der Mathematik", "Anmeldeschluss für Schulen", "math", null, "Wettbewerb", "gmu", "Klasse 3–13", "Online"],
    ["2027-02-01", "PhysikOlympiade", "Start der Bundesrunde", "ipho", null, "Wettbewerb", "mu", "Schule · geboren ab 01.07.2007", "Hamburg"],
    ["2027-02-01", "Jugendwettbewerb Informatik", "Start des Probewettbewerbs", "bwinf", null, "Wettbewerb", "gmu", "Alle Klassenstufen", "Online"],
    ["2027-02-03", "Geschichtswettbewerb", "Online-Sprechstunde für Teilnehmende · 16–17 Uhr", "historisch", null, "Workshop", "gmus", "Bis 21 Jahre", "Online"],
    ["2027-02-04", "Geschichtswettbewerb", "Online-Sprechstunde für Tutorinnen und Tutoren · 16–17 Uhr", "historisch", null, "Workshop", "se", "Tutorinnen & Tutoren", "Online"],
    ["2027-02-06", "DHM · Trampolinturnen", "Deutsche Hochschulmeisterschaft", "adh", null, "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Karlsruhe"],
    ["2027-02-14", "BiologieOlympiade", "Dritte Runde am IPN", "ibo", "2027-02-19", "Wettbewerb", "mu", "Schule · geboren ab 30.06.2007", "Kiel"],
    ["2027-02-14", "Lübecker Jugendbuchtage", "Lesungen und Begegnungen rund um Jugendbücher", "luebeck", "2027-02-20", "Netzwerktreffen", "mu", "Jugendliche · je nach Veranstaltung", "Lübeck"],
    ["2027-02-15", "Bundeswettbewerb Fremdsprachen", "TEAM Schule · Einsendeschluss", "team", null, "Wettbewerb", "m", "Klasse 6–10", "Online"],
    ["2027-02-16", "Philosophische Winterakademie", "Bundesentscheid", "winter", "2027-02-19", "Wettbewerb", "u", "Oberstufe", "Münster"],
    ["2027-02-16", "JuniorScienceOlympiade", "Start des IJSOquiz", "ijso", null, "Wettbewerb", "gm", "Finale nur unter 16 am 31.12.2027", "In der Schule"],
    ["2027-02-17", "iGEM", "Ende des Frühbuchertarifs · 15 Uhr MEZ", "igem", null, "Wettbewerb", "muse", "Teams · ab 13 Jahren am 31.03.2027", "Online"],
    ["2027-02-18", "jugend creativ", "Bundesweiter Abgabeschluss", "kreativ", null, "Wettbewerb", "gmu", "Klasse 1–13 & Jugendzentren", "Bei teilnehmenden Banken"],
    ["2027-02-19", "Kasseler Tag der Mathematik", "Experimente, Vorträge und Workshops an der Universität", "kassel", null, "Workshop", "ue", "Oberstufe & Lehrkräfte", "Kassel"],
    ["2027-02-19", "Tag der Mathematik · ZFM", "Anmeldeschluss für Lehrkräfte um 18 Uhr", "zfm", null, "Wettbewerb", "u", "Ein Jahr vor dem Abitur", "Online"],
    ["2027-02-21", "ChemieOlympiade", "Bundesrunde", "icho", "2027-02-26", "Wettbewerb", "mu", "Unter 20 am 01.07.2027", "Ort offen"],
    ["2027-02-21", "Jugend trainiert für Olympia & Paralympics", "Winterfinale", "jt", "2027-02-25", "Wettbewerb", "mu", "Qualifizierte Schulteams · je nach Sportart", "Schonach"],
    ["2027-02-22", "Frühjahrsakademie Mathematik", "Eine Woche Mathematik studieren an der TU Bergakademie", "freiberg", "2027-02-26", "Workshop", "mu", "Ab Klasse 10", "Freiberg"],
    ["2027-02-22", "Jugendwettbewerb Informatik", "Start der ersten Runde", "bwinf", null, "Wettbewerb", "gmu", "Alle Klassenstufen", "Online"],
    ["2027-02-23", "International Linguistics Challenge", "Anmeldeschluss für das Halbfinale", "ilc", null, "Wettbewerb", "mus", "Schule & Studium · bis 26 Jahre", "Online"],
    ["2027-02-26", "Mathematik-Olympiade", "Zentrale Landesrunde Bayern", "mo", "2027-02-28", "Wettbewerb", "mu", "Klasse 7–13 · qualifizierte Schülerinnen und Schüler", "Würzburg"],
    ["2027-02-27", "Deutsche Linguistik-Olympiade", "Zweite Runde · nach Qualifikation", "dlo", "2027-03-07", "Wettbewerb", "mu", "Empfohlen ab Klasse 8", "Online"],
    ["2027-02-27", "DHM · Ergometerrudern", "Deutsche Hochschulmeisterschaft", "adh", null, "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Marburg"],
    ["2027-02-28", "Geschichtswettbewerb des Bundespräsidenten", "Einsendeschluss um 23:59 Uhr", "koerber", null, "Wettbewerb", "gmus", "Bis 21 Jahre", "Online"],
    ["2027-02-28", "International Linguistics Challenge", "Halbfinale · Onlineprüfung", "ilc", "2027-03-02", "Wettbewerb", "mus", "Schule & Studium · bis 26 Jahre", "Online"],
    ["2027-02-28", "Vorlesewettbewerb", "Meldeschluss der Stadt- und Kreisentscheide", "read", null, "Wettbewerb", "m", "Klasse 6 · nach Qualifikation", "Bundesweit"],
    ["2027-03-05", "IMO-Auswahl", "2. Vorbereitungsseminar für die internationale Olympiade", "imoTeam", "2027-03-08", "Workshop", "mu", "Schule · nur nach Qualifikation", "Bad Homburg"],
    ["2027-03-08", "Bundeswettbewerb Mathematik", "Einsendeschluss der ersten Runde · nur per Post", "bwm", null, "Wettbewerb", "gmu", "Alle Klassen mit Bildungsziel Abitur", "Postversand"],
    ["2027-03-09", "ATLAS-Masterclass", "Netzwerk Teilchenwelt", "dresden", null, "Workshop", "mu", "Ab Klasse 10", "Dresden"],
    ["2027-03-09", "ATLAS-Masterclass", "Netzwerk Teilchenwelt", "mainz", null, "Workshop", "mu", "Ab Klasse 10", "Mainz"],
    ["2027-03-10", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-10", "DHM · Ski Alpin", "Deutsche Hochschulmeisterschaft", "adh", "2027-03-12", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Les Crosets, Schweiz"],
    ["2027-03-11", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-12", "Beamline for Schools", "CERN · Abgabeschluss um 23:59 Uhr MEZ", "beam", null, "Wettbewerb", "mu", "Sekundarstufe · Reise ab 16", "Online"],
    ["2027-03-12", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-13", "Tag der Mathematik · ZFM", "Gruppen- und Einzelwettbewerb des Zentrums für Mathematik", "zfm", null, "Wettbewerb", "u", "Ein Jahr vor dem Abitur", ["Augsburg", "Bensheim", "Darmstadt", "Erlangen", "Frankfurt am Main", "Fulda", "Ingolstadt", "Kassel", "Münster", "Wetzlar", "Karlsruhe", "Konstanz", "Saarbrücken", "Tübingen", "Ulm"]],
    ["2027-03-15", "BundesUmweltWettbewerb", "Anmelde- und Abgabeschluss für Umweltprojekte", "buw", null, "Wettbewerb", "gmus", "10–20 Jahre am 15. März", "Online"],
    ["2027-03-15", "DFJW · Tandemkurse leiten", "Basisfortbildung für angehende Kursleitungen", "dftrain", "2027-03-21", "Workshop", "se", "Ab 18 Jahren · mindestens B2", "Frankfurt am Main"],
    ["2027-03-17", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-18", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-18", "Bundeswettbewerb Fremdsprachen", "SOLO Plus · Finale", "soloPlus", "2027-03-21", "Wettbewerb", "mu", "Klasse 10–13 · nach Qualifikation", "Hofgeismar"],
    ["2027-03-18", "Vorlesewettbewerb", "Bezirksentscheide · regional unterschiedliche Termine", "read", "2027-04-22", "Wettbewerb", "m", "Klasse 6 · nach Qualifikation", "Bundesweit"],
    ["2027-03-19", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-19", "DOPPLERS", "Physik im Team", "dopplers", "2027-03-21", "Wettbewerb", "s", "Studierende ab 18 Jahren", "Heidelberg"],
    ["2027-03-20", "PhysikOlympiade", "Start der Finalrunde", "ipho", null, "Wettbewerb", "mu", "Schule · geboren ab 01.07.2007", "Jülich"],
    ["2027-03-20", "The Big Challenge", "Anmeldeschluss für Schulen", "bigReg", null, "Wettbewerb", "gm", "Klasse 3–9", "Online"],
    ["2027-03-27", "DHM · Halbmarathon und 10-km-Straßenlauf", "Deutsche Hochschulmeisterschaft", "adh", null, "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Paderborn"],
    ["2027-03-30", "International Linguistics Challenge", "Finale · Onlineprüfung", "ilc", null, "Wettbewerb", "mus", "Schule & Studium · bis 26 Jahre", "Online"],
    ["2027-03-31", "iGEM", "Ende der regulären Teamanmeldung · 16 Uhr MESZ", "igem", null, "Wettbewerb", "muse", "Teams · ab 13 Jahren am 31.03.2027", "Online"],
    ["2027-03-31", "Bundeswettbewerb Fremdsprachen", "TEAM Beruf · Anmeldeschluss", "beruf", null, "Wettbewerb", "a", "Ausbildung oder berufliche Schule · bis 27 Jahre", "Online"],
    ["2027-04-01", "Orpheus-Seminar", "Physikseminar", "orpheus", "2027-04-04", "Workshop", "mu", "Schülerinnen und Schüler", "Heidelberg"],
    ["2027-04-02", "IMO-Auswahl", "3. Vorbereitungsseminar für die internationale Olympiade", "imoTeam", "2027-04-06", "Workshop", "mu", "Schule · nur nach Qualifikation", "Bad Homburg"],
    ["2027-04-02", "Bad Honnef Physics School", "Maschinelles Lernen für atomistische Simulationen", "ml", "2027-04-07", "Workshop", "se", "Studierende & Forschende", "Bad Honnef"],
    ["2027-04-07", "Mathematik-Olympiade", "Trainingsseminar in Bayern", "mo", "2027-04-11", "Workshop", "mu", "Klasse 7–13", "Würzburg"],
    ["2027-04-08", "DPG-Laborbesichtigung", "Leybold Vacuum", "leybold", null, "Netzwerktreffen", "s", "Studierende", "Köln"],
    ["2027-04-08", "Känguru der Mathematik", "Wettbewerbstag", "math", null, "Wettbewerb", "gmu", "Klasse 3–13", "In der Schule"],
    ["2027-04-09", "Frühlingscamp Lübeck", "Mathematische Workshops und Vorträge", "campSH", "2027-04-11", "Workshop", "m", "Klasse 5–10 in Schleswig-Holstein", "Lübeck"],
    ["2027-04-09", "DPG-Laborbesichtigung", "Fraunhofer ISE", "ise", null, "Netzwerktreffen", "s", "Studierende", "Freiburg"],
    ["2027-04-10", "Chemnitzer Tag der Mathematik", "Teamwettbewerb der TU Chemnitz in Gruppen von drei bis fünf Personen", "chemnitz", null, "Wettbewerb", "mu", "Klasse 8–13", "Chemnitz"],
    ["2027-04-11", "European Girls’ Mathematical Olympiad", "Europäische Mathematik-Olympiade für Schülerinnen · Nationalteams", "egmo", "2027-04-17", "Wettbewerb", "mu", "Schülerinnen · geboren ab 02.04.2007", "Šibenik, Kroatien"],
    ["2027-04-12", "Matheakademie Brandenburg", "Schülerakademie im Störitzland", "akbb", "2027-04-16", "Workshop", "m", "Klasse 5–8 · 9–10 auf Einladung", "Grünheide"],
    ["2027-04-12", "The Big Challenge", "Englischwettbewerb · digitale Runde", "big", "2027-04-23", "Wettbewerb", "gm", "Klasse 3–9", "Online"],
    ["2027-04-13", "DPG-Laborbesichtigung", "Infineon Technologies", "infineon", null, "Netzwerktreffen", "s", "Studierende", "Neubiberg"],
    ["2027-04-14", "DPG-Laborbesichtigung", "Basycon", "basycon", null, "Netzwerktreffen", "s", "Studierende", "Online"],
    ["2027-04-15", "Deutsche Linguistik-Olympiade", "Deutsches Finale", "dlo", "2027-04-17", "Wettbewerb", "mu", "14–19 Jahre empfohlen", "Düsseldorf"],
    ["2027-04-19", "The Big Challenge", "Englischwettbewerb auf Papier", "big", "2027-04-23", "Wettbewerb", "gm", "Klasse 3–9", "In der Schule"],
    ["2027-04-22", "DPG-Laborbesichtigung", "Helmholtz-Zentrum Dresden-Rossendorf", "rossendorf", null, "Netzwerktreffen", "s", "Studierende", "Dresden"],
    ["2027-04-23", "IMO-Auswahl", "4. Vorbereitungsseminar für die internationale Olympiade", "imoTeam", "2027-04-26", "Workshop", "mu", "Schule · nur nach Qualifikation", "Bad Homburg"],
    ["2027-04-26", "JuniorScienceOlympiade", "Start der Klausurrunde", "ijso", null, "Wettbewerb", "gm", "Finale nur unter 16 am 31.12.2027", "In der Schule"],
    ["2027-05-01", "IAPS · PLANCKS", "Internationales Finale", "plancks", "2027-05-05", "Wettbewerb", "s", "Bachelor & Master", "San Pedro Sula, Honduras"],
    ["2027-05-06", "DHM · Leichtathletik", "Deutsche Hochschulmeisterschaft", "adh", null, "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Dresden"],
    ["2027-05-07", "Vorlesewettbewerb", "Landesentscheide · regional unterschiedliche Termine", "read", "2027-05-20", "Wettbewerb", "m", "Klasse 6 · nach Qualifikation", "Bundesweit"],
    ["2027-05-10", "DPG-Laborbesichtigung", "Medizinische Universität Lausitz – Carl Thiem", "lausitz", null, "Netzwerktreffen", "s", "Studierende", "Cottbus"],
    ["2027-05-11", "Jugend trainiert für Olympia & Paralympics", "Frühjahrsfinale", "jt", "2027-05-15", "Wettbewerb", "mu", "Qualifizierte Schulteams · je nach Sportart", "Berlin"],
    ["2027-05-12", "Studium und Spitzensport", "Fachtagung des Hochschulsportverbands", "adhMeet", "2027-05-13", "Netzwerktreffen", "se", "Hochschulsport & Fachpublikum", "Mannheim"],
    ["2027-05-13", "Jugend musiziert", "Bundeswettbewerb", "bonn", "2027-05-19", "Wettbewerb", "mus", "Ab Jahrgang 2006 · je nach Kategorie", "Bonn"],
    ["2027-05-14", "KoMa 96", "Austausch der Mathematikfachschaften im Sommersemester", "koma", "2027-05-19", "Netzwerktreffen", "s", "Mathematikstudierende", "Hannover"],
    ["2027-05-14", "DHM · Tischtennis", "Deutsche Hochschulmeisterschaft", "adh", "2027-05-17", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Ulm"],
    ["2027-05-15", "IMO-Auswahl", "Abschlussseminar für das deutsche Team", "imoTeam", "2027-05-22", "Workshop", "mu", "Schule · nur nach Qualifikation", "Oberwolfach"],
    ["2027-05-15", "Bundeswettbewerb Fremdsprachen", "TEAM Beruf · Einsendeschluss", "beruf", null, "Wettbewerb", "a", "Ausbildung oder berufliche Schule · bis 27 Jahre", "Online"],
    ["2027-05-15", "DHM · Bogenschießen", "Deutsche Hochschulmeisterschaft", "adh", "2027-05-16", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Welzheim"],
    ["2027-05-17", "BiologieOlympiade", "Vierte Runde am IPN", "ibo", "2027-05-22", "Wettbewerb", "mu", "Schule · geboren ab 30.06.2007", "Kiel"],
    ["2027-05-18", "Tag der Mathematik Schleswig-Holstein", "Teamwettbewerb an der CAU Kiel", "tdmSH", null, "Wettbewerb", "mu", "Schulteams aus Schleswig-Holstein", "Kiel"],
    ["2027-05-20", "DHM · Roundnet", "Deutsche Hochschulmeisterschaft", "adh", "2027-05-22", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Marburg"],
    ["2027-05-20", "DHM · Tennis", "Deutsche Hochschulmeisterschaft", "adh", "2027-05-22", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Marburg"],
    ["2027-05-21", "DHM · 3×3-Basketball", "Deutsche Hochschulmeisterschaft", "adh", "2027-05-22", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Marburg"],
    ["2027-05-22", "DHM · Ultimate Frisbee", "Deutsche Hochschulmeisterschaft", "adh", "2027-05-23", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Marburg"],
    ["2027-05-26", "iGEM", "Letzte Anmeldefrist für Teams · 16 Uhr MESZ", "igem", null, "Wettbewerb", "muse", "Teams · ab 13 Jahren am 31.03.2027", "Online"],
    ["2027-05-28", "DPG-Laborbesichtigung", "Heraeus Quarzglas", "heraeus", null, "Netzwerktreffen", "s", "Studierende", "Kleinostheim"],
    ["2027-05-30", "Mathematik-Olympiade", "Bundesrunde der 66. Olympiade", "mo", "2027-06-02", "Wettbewerb", "mu", "Ab Klasse 8 · nur nach Qualifikation", "Kaiserslautern"],
    ["2027-05-31", "DHM · Beachvolleyball", "Deutsche Hochschulmeisterschaft", "adh", "2027-06-02", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Berlin"],
    ["2027-06-02", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-06-03", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-06-04", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-06-09", "ESA · Geant4 Space Users Workshop", "Strahlungssimulation", "esa", "2027-06-11", "Workshop", "e", "Forschende & Fachleute", "Noordwijk, Niederlande"],
    ["2027-06-09", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-06-11", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-06-11", "Diercke WISSEN", "Bundesfinale", "diercke", null, "Wettbewerb", "m", "Klasse 7–10 · bis 16 Jahre", "Ort offen"],
    ["2027-06-14", "DPG-Fortbildung Optik", "Optik im Unterricht", "optik", "2027-06-18", "Workshop", "se", "Lehramtsstudierende & Lehrkräfte", "Bad Honnef"],
    ["2027-06-25", "DHM · Schwimmen", "Deutsche Hochschulmeisterschaft", "adh", "2027-06-27", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Schwäbisch Gmünd"],
    ["2027-06-27", "SchülerAkademie", "Sommerakademie", "akademie", "2027-07-11", "Workshop", "mu", "Klasse 10–12", "Homburg/Saar"],
    ["2027-07-02", "DHM · Mountainbike-Downhill", "Deutsche Hochschulmeisterschaft", "adh", "2027-07-04", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Korb"],
    ["2027-07-04", "PhysikOlympiade", "Auftakt der 57. internationalen Olympiade", "ipho", null, "Wettbewerb", "mu", "Schule · geboren ab 01.07.2007", "Riad, Saudi-Arabien"],
    ["2027-07-15", "Deutsche SchülerAkademie", "Sommerakademie", "akademie", "2027-07-31", "Workshop", "mu", "Klasse 10–12", "Roßleben"],
    ["2027-07-16", "Internationale Mathematik-Olympiade", "68. IMO · Klausuren am 21. und 22. Juli", "imo", "2027-07-26", "Wettbewerb", "mu", "Schule · Auswahlteams unter 20 am 1. Juli", "Budapest, Ungarn"],
    ["2027-07-18", "BiologieOlympiade", "Internationales Finale", "ibo", null, "Wettbewerb", "mu", "Schule · geboren ab 30.06.2007", "Warschau, Polen"],
    ["2027-07-19", "Schülerakademie China", "Sommerakademie", "akademie", "2027-08-03", "Workshop", "mu", "Klasse 10–12", "Ort offen"],
    ["2027-07-20", "JGW-SchülerAkademie", "Sommerakademie 1", "akademie", "2027-08-01", "Workshop", "mu", "Klasse 10–12", "Papenburg"],
    ["2027-07-21", "Internationale Linguistik-Olympiade", "24. Olympiade · Nationalteams", "iol", "2027-07-28", "Wettbewerb", "mu", "Deutsche Auswahl · 14–19 Jahre empfohlen", "Bangkok, Thailand"],
    ["2027-07-22", "Deutsche SchülerAkademie", "Sommerakademie", "akademie", "2027-08-07", "Workshop", "mu", "Klasse 10–12", "Clemenswerth"],
    ["2027-07-22", "Deutsche SchülerAkademie", "Sommerakademie", "akademie", "2027-08-07", "Workshop", "mu", "Klasse 10–12", "Grovesmühle"],
    ["2027-07-22", "Deutsche SchülerAkademie", "Sommerakademie", "akademie", "2027-08-07", "Workshop", "mu", "Klasse 10–12", "Torgelow"],
    ["2027-07-29", "Deutsche SchülerAkademie", "Sommerakademie", "akademie", "2027-08-14", "Workshop", "mu", "Klasse 10–12", "Waldenburg (Sachsen)"],
    ["2027-08-02", "IMC · Mathematik für Studierende", "International Mathematics Competition for University Students", "imc", "2027-08-09", "Wettbewerb", "s", "1.–4. Studienjahr · bis 23 Jahre", "Blagoewgrad, Bulgarien"],
    ["2027-08-03", "JGW-SchülerAkademie", "Sommerakademie 2", "akademie", "2027-08-15", "Workshop", "mu", "Klasse 10–12", "Papenburg"],
    ["2027-08-07", "European Summer Program in Rationality", "Sommerprogramm zu rationalem Denken · Termin vorläufig", "espr", "2027-08-17", "Workshop", "mus", "16–19 Jahre", "Somerset, Großbritannien"],
    ["2027-08-07", "Deutsch-französischer Tandemkurs", "Sprachpraxis in Deutschland und Frankreich", "tandem", "2027-08-21", "Workshop", "mu", "14–17 Jahre · Grundkenntnisse", "Grainau & Marines (Frankreich)"],
    ["2027-08-12", "Deutsche SchülerAkademie", "Sommerakademie", "akademie", "2027-08-28", "Workshop", "mu", "Klasse 10–12", "Schwäbisch Gmünd"],
    ["2027-08-15", "QuantenAkademie", "Sommerakademie", "akademie", "2027-08-30", "Workshop", "mu", "Klasse 10–12", "Ort offen"],
    ["2027-08-17", "JGW-NachhaltigkeitsAkademie", "Sommerakademie", "akademie", "2027-08-31", "Workshop", "mu", "Klasse 10–12", "Papenburg"],
    ["2027-09-08", "DMV-Studierendenkonferenz", "Eigene Arbeiten vorstellen und andere Mathematikstudierende treffen", "stukon", "2027-09-10", "Netzwerktreffen", "s", "Studierende & Absolventen der Mathematik", "Marburg"],
    ["2027-09-13", "Deutscher Kongress für Geographie", "Mit Tag der Jungen Geographie", "dkg", "2027-09-17", "Netzwerktreffen", "se", "Studierende & Fachpublikum", "Bonn"],
    ["2027-09-19", "Jugend trainiert für Olympia & Paralympics", "Herbstfinale", "jt", "2027-09-23", "Wettbewerb", "mu", "Qualifizierte Schulteams · je nach Sportart", "Berlin"],
    ["2027-09-20", "JuniorScienceOlympiade", "Start des Bundesfinales", "ijso", null, "Wettbewerb", "gm", "Unter 16 Jahren am Jahresende", "Hannover"],
    ["2027-09-28", "GIPE · German Italian Physics Exchange", "Deutsch-italienischer Physikaustausch · Programm auf Englisch", "gipe", "2027-10-02", "Netzwerktreffen", "s", "Physikstudierende", "Perugia, Italien"],
    ["2027-10-18", "iGEM Grand Jamboree", "Projektpräsentationen und Austausch im Paris Convention Centre", "jamboree", "2027-10-21", "Netzwerktreffen", "muse", "Schulteams, Studierende & Fachpublikum", "Paris, Frankreich"],
    ["2027-10-29", "KoMa 97", "Austausch der Mathematikfachschaften im Wintersemester", "koma", "2027-11-02", "Netzwerktreffen", "s", "Mathematikstudierende", "Wien, Österreich"],
    ["2027-11-18", "Treffen junger Autor*innen", "Literaturfestival der Berliner Festspiele", "berlin", "2027-11-22", "Netzwerktreffen", "mus", "Ausgewählte Schreibende · 11–21 Jahre", "Berlin"]
  ].map(([date,title,detail,source,end,type,groups,audience,place]) =>
    ({date,title,detail,source,end,type,groups,audience,place}));
  function addChoices(li, rows, today) {
    const button = document.createElement('button');
    const count = new Set(rows.map(e => e.date)).size;
    button.textContent = count === 1 ? 'Alle Standorte (' + rows.length + ')' : 'Alle Termine (' + rows.length + ')';
    button.setAttribute('aria-haspopup','dialog');
    button.style.cssText = 'background:none;border:0;color:var(--fachfarbe,#98e4ff);font:inherit;font-size:.81rem;padding:5px 8px;cursor:pointer;text-decoration:underline;text-underline-offset:3px';
    button.onclick = () => {
      const panel = document.createElement('dialog');
      panel.style.cssText = 'background:#181128;color:#eeeaff;border:1px solid #69548c;border-radius:18px;width:min(92vw,480px);max-height:80dvh;padding:18px;box-shadow:0 0 0 100vmax #05020cba';
      panel.setAttribute('aria-label',rows[0].title);
      const close = document.createElement('button');
      close.textContent = 'Schließen';
      close.className = 'btn';
      close.style.cssText = 'float:right;cursor:pointer;padding:7px 10px';
      close.onclick = () => panel.close();
      const heading = document.createElement('h2');
      heading.textContent = rows[0].title;
      heading.style.cssText = 'font-size:1.05rem;margin:5px 0 20px;overflow-wrap:anywhere';
      panel.append(close,heading);
      for (const {date,detail,source,end,place,audience,type} of rows) {
        const link = document.createElement('a');
        link.href = sources[source];
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.style.cssText = 'clear:both;display:block;padding:12px 4px;color:#eeeaff;border-top:1px solid #453657;text-decoration:none';
        const label = document.createElement('strong');
        label.style.cssText = 'display:block;color:#86e1ff;font-size:.87rem;margin-bottom:4px';
        label.textContent = date.split('-').reverse().join('.') + ((end || date) < today ? ' · Vorbei' : date === today ? ' · Heute' : '');
        link.append(label, place + ' · ' + detail + ' · ' + type + ' · ' + audience + ' ↗');
        panel.append(link);
      }
      panel.onclose = () => panel.remove();
      document.body.append(panel);
      panel.showModal();
    };
    li.append(button);
  }
  const berlin = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Berlin'});
  const strip = document.querySelector('.subject-strip');
  const series = new Set(['Jugendbuchtage-Crew','ATLAS-Masterclass','JuLab · Supraleitung','DPG-Laborbesichtigung']);
  const icons = {Wettbewerb:'trophy', Workshop:'hammer', Netzwerktreffen:'users'};
  const levels = {g:'Grundschule',m:'Klasse 5–10',u:'Oberstufe',a:'Ausbildung',s:'Studium',e:'Beruf & Forschung'};
  // Unbestätigte Tage getrennt halten, damit keine Platzhalter im Live-Ticker landen.
  const announced = [
    ['mafihe','jDPG · Mafihe','2027 geplant','Deutsch-ungarischer Austausch','Ort offen'],
    ['icps','ICPS','Anfang August 2027','International Conference of Physics Students · genaue Tage offen','Krakau, Polen'],
    ['pssf','jDPG · PSSF','2028 geplant','2027 pausiert der Austausch wegen der ICPS in Polen.','Polen']
  ].map(([source,title,period,detail,place]) => ({
    source,title,period,detail,place,type:'Netzwerktreffen',groups:'s',audience:'Physikstudierende'
  })).filter(e => strip && category[e.source] === strip.dataset.subject);
  const local = events.filter(e => !strip || category[e.source] === strip.dataset.subject);
  const last = e => e.end || e.date;
  const format = d => d.split('-').reverse().join('.');
  function node(tag, name, text) {
    const n = document.createElement(tag);
    if (name) n.className = name;
    if (text) n.textContent = text;
    return n;
  }
  function groupedEvents(rows,today) {
    const groups = new Map(), result = [];
    for (const e of rows) {
      if (!series.has(e.title)) { result.push(e); continue; }
      const key = e.title + e.date.slice(0,4);
      if (!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(e);
    }
    for (const choices of groups.values()) {
      const next = choices.find(e => last(e) >= today) || choices.at(-1);
      result.push({...next,choices:choices.length > 1 ? choices : null});
    }
    return result.sort((a,b) => a.date.localeCompare(b.date));
  }
  function card(e,today) {
    const past = last(e) < today;
    const li = node('li',past ? 'finished' : '');
    const a = node('a');
    a.href = sources[e.source];
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    const row = node('div','date-row');
    const time = node('time');
    time.dateTime = e.date;
    const start = e.end && e.date.slice(0,7) === e.end.slice(0,7) ? e.date.slice(-2)+'.' : format(e.date);
    const state = past ? (strip ? 'Vorbei · ' : '') : e.date <= today ? (e.end ? 'Läuft · ' : 'Heute · ') : '';
    time.textContent = state + start + (e.end ? '–'+format(e.end) : '');
    row.append(time);
    const subject = category[e.source];
    if (!strip) row.append(node('span','fach fach-'+subject,subjects[subject]));
    const places = [...new Set((e.choices || [e]).map(x => x.place))];
    const place = Array.isArray(e.place) ? (strip && locationFilter.value || e.place.length+' Standorte') : places.length === 2 ? places.join(' & ') : e.place;
    const type = node('span','kind ico-'+icons[e.type],e.type);
    a.append(row);
    if (strip) a.append(type);
    a.append(node('strong','',e.title),node('span','event-detail',e.detail));
    if (strip) {
      const info = node('div','event-info');
      info.append(node('span','ico-graduation-cap',e.audience),node('span',place === 'Online' ? 'ico-monitor' : 'ico-map-pin',place));
      a.append(info);
    } else a.append(node('span','event-summary',[e.type,e.audience,place].join(' · ')));
    li.append(a);
    if (Array.isArray(e.place) && (!strip || !locationFilter.value)) {
      addChoices(li,e.place.map(place => ({...e,place})),today);
    }
    if (e.choices) {
      if (!strip) a.style.height = 'auto';
      addChoices(li,e.choices,today);
    }
    return li;
  }

  let selected = '', earlierRows = 0, laterRows = 0, current, columns = 1;
  let age, locationFilter, historyButton, futureButton, lessPast, lessFuture, count, path, types;
  function select(label,all,options,container = strip.querySelector('.filters'),change = filter) {
    const box = node('label','',label);
    const field = node('select');
    field.add(new Option(all,''));
    for (const [value,name] of options) field.add(new Option(name,value));
    field.onchange = change;
    box.append(field);
    container.append(box);
    return field;
  }
  function filter() {
    earlierRows = laterRows = 0;
    draw();
  }
  function setup() {
    strip.innerHTML = `
      <div class="board-title"><h2><span class="fach" aria-hidden="true"></span>Fachticker</h2>
      <span role="status"></span></div>
      <div class="filters"><div class="types" role="group" aria-label="Veranstaltungsart"></div></div>
      <div class="board-tools">
        <button aria-controls="termine"></button>
        <button aria-controls="termine">Frühere ausblenden</button>
        <button>Filter zurücksetzen</button>
      </div>
      <div id="termine"></div>
      <div class="more-tools">
        <button aria-controls="termine"></button>
        <button aria-controls="termine">Spätere ausblenden</button>
      </div>
      <section class="announced" hidden></section>`;
    count = strip.querySelector('[role=status]');
    types = strip.querySelector('.types');
    path = strip.querySelector('#termine');
    historyButton = strip.querySelector('.board-tools button');
    lessPast = historyButton.nextElementSibling;
    futureButton = strip.querySelector('.more-tools button');
    lessFuture = futureButton.nextElementSibling;
    historyButton.onclick = () => {earlierRows++; draw(); if (historyButton.hidden) lessPast.focus({preventScroll:true});};
    lessPast.onclick = () => {earlierRows = 0; draw(); historyButton.focus({preventScroll:true});};
    futureButton.onclick = () => {laterRows += 2; draw(); if (futureButton.hidden) lessFuture.focus({preventScroll:true});};
    lessFuture.onclick = () => {laterRows = 0; draw(); futureButton.focus();};
    lessPast.nextElementSibling.onclick = () => {selected = age.value = locationFilter.value = ''; filter();};
    for (const key of ['',...Object.keys(icons)]) {
      const btn = node('button',key ? 'ico-'+icons[key] : '',key || 'Alle');
      btn.value = key;
      btn.onclick = () => {selected = key; filter();};
      types.append(btn);
    }
    age = select('Altersgruppe','Alle Altersgruppen',Object.entries(levels).filter(([g]) => local.some(e => e.groups.includes(g))));
    const places = [...new Set([...local,...announced].flatMap(e => e.place))].sort((a,b) => a.localeCompare(b,'de'));
    if (places.includes('Online')) places.unshift(...places.splice(places.indexOf('Online'),1));
    locationFilter = select('Ort','Alle Orte',places.map(p => [p,p]));
    strip.hidden = false;
    new ResizeObserver(() => {
      const n = +getComputedStyle(strip).getPropertyValue('--cols');
      if (columns !== n) {columns = n; draw();}
    }).observe(strip);
  }
  function draw() {
    for (const btn of types.children) btn.setAttribute('aria-pressed',String(selected === btn.value));
    const matchesFilter = e => (!selected || selected === e.type) &&
      e.groups.includes(age.value) && (!locationFilter.value || [e.place].flat().includes(locationFilter.value));
    const matches = local.filter(matchesFilter);
    const plans = announced.filter(matchesFilter);
    const notices = strip.querySelector('.announced');
    notices.hidden = !plans.length;
    notices.replaceChildren();
    if (plans.length) {
      notices.append(node('h3','','Termin noch offen'));
      for (const e of plans) {
        const a = node('a');
        a.href = sources[e.source];
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.append(node('strong','',e.title+' ↗'),node('span','',e.period+' · '+e.place),
          node('span','ico-'+icons[e.type],e.type+' · '+e.audience),node('span','',e.detail));
        notices.append(a);
      }
    }
    const rows = groupedEvents(matches,current);
    const past = rows.filter(e => last(e) < current).sort((a,b) => last(a).localeCompare(last(b)));
    const upcoming = rows.filter(e => last(e) >= current);
    // Drei Startreihen. Jede Richtung lässt sich unabhängig weiter öffnen.
    const preview = Math.min(past.length,upcoming.length ? 1 : columns);
    const start = Math.max(0,past.length - preview - earlierRows * columns);
    const end = (3 + laterRows) * columns - preview;
    const more = Math.max(0,upcoming.length - end);
    historyButton.hidden = !start;
    lessPast.hidden = !earlierRows || past.length <= preview;
    futureButton.hidden = !more;
    lessFuture.hidden = !laterRows || upcoming.length <= 3 * columns - preview;
    historyButton.textContent = '+ Frühere Termine ('+Math.min(start,columns)+')';
    futureButton.textContent = '+ Spätere Termine ('+Math.min(more,2 * columns)+')';
    const shown = [...past.slice(start), ...upcoming.slice(0,end)];
    count.textContent = shown.length + ' von ' + rows.length + (rows.length === 1 ? ' Eintrag' : ' Einträgen');
    if (plans.length) count.textContent = (rows.length ? count.textContent+' · ' : '') + plans.length+' offen';
    path.replaceChildren();
    path.hidden = !rows.length && plans.length > 0;
    if (path.hidden) return;
    if (!rows.length) {
      path.append(node('p','no-results','Keine passenden Termine. Wähle eine andere Altersgruppe, Veranstaltungsart oder einen anderen Ort.'));
      return;
    }
    let row;
    const width = columns || 1;
    for (let i=0; i<shown.length; i++) {
      if (i % width === 0) {
        row = node('ol','turn');
        row.start = i+1;
        path.append(row);
      }
      const li = card(shown[i],current);
      if (shown[i] === upcoming[0]) {
        const pin = node('time','today-pin','Jetzt · '+format(current));
        pin.dateTime = current;
        pin.setAttribute('aria-current','date');
        li.prepend(pin);
      }
      row.append(li);
    }
    if (!upcoming.length) {
      const pin = node('time','today-pin','Jetzt · '+format(current));
      pin.dateTime = current;
      pin.setAttribute('aria-current','date');
      path.append(pin,node('p','no-results','Für diese Auswahl sind keine weiteren Termine angekündigt.'));
    }
  }
  const finder = document.querySelector('.finder');
  let finderAge, finderType;
  function updateFinder() {
    if (!finder) return;
    if (!finderAge) {
      const fields = finder.querySelector('.finder-fields');
      finderAge = select('Altersgruppe','Alle Altersgruppen',Object.entries(levels),fields,updateFinder);
      finderType = select('Veranstaltungsart','Alle Arten',Object.keys(icons).map(k => [k,k]),fields,updateFinder);
      finder.hidden = false;
    }
    const result = finder.querySelector('.suggestions');
    result.replaceChildren();
    const seen = new Set();
    const matches = local.filter(e => last(e) >= current && e.groups.includes(finderAge.value) &&
      (!finderType.value || finderType.value === e.type));
    for (const e of groupedEvents(matches,current)) {
      const subject = category[e.source];
      if (seen.has(subject)) continue;
      seen.add(subject);
      const link = node('a','suggestion');
      link.href = sources[e.source];
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const date = node('time','',format(e.date)+(e.end ? ' – '+format(e.end) : ''));
      date.dateTime = e.date;
      const heading = node('div','date-row');
      heading.append(node('span','fach fach-'+subject,subjects[subject]),date);
      link.append(heading,node('strong','',e.title+' ↗'),node('span','',e.detail),
        node('span','',e.audience+' · '+(Array.isArray(e.place) ? e.place.length+' Standorte' : e.place)));
      result.append(link);
      if (seen.size === 3) break;
    }
    if (!seen.size) result.append(node('p','','Zurzeit keine passenden Termine. Probiere eine andere Auswahl.'));
  }
  function refresh() {
    const today = berlin.format(new Date());
    if (current === today) return;
    current = today;
    document.getElementById('y').textContent = current.slice(0,4);
    if (strip) {draw(); return;}
    const rows = groupedEvents(local,today);
    updateFinder();
    function render(id,items) {
      const list = document.getElementById(id);
      list.replaceChildren(...items.slice(0,10).map(e => card(e,today)));
      if (!items.length) list.textContent = 'Noch keine Termine verfügbar.';
    }
    render('past',rows.filter(e => last(e)<today).sort((a,b) => last(b).localeCompare(last(a))));
    render('next',rows.filter(e => last(e)>=today));
  }
  if (strip) setup();
  refresh();
  setInterval(refresh,60000);
  document.addEventListener('visibilitychange',refresh);
})();
