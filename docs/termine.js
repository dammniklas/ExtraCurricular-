// Pro Eintrag ein Stichtag in deutscher Ortszeit. Bei mehrtägigen Runden den Beginn kennzeichnen.
(() => {
  const subjects = {
    "technik": "Technik & Robotik", "psychologie": "Psychologie & Pädagogik", "stipendien":"Stipendien", "recht": "Rechtswissenschaften",
    sport:'Sport', deutsch:'Deutsch & Literatur',
    physik:'Physik', mathematik:'Mathematik', philosophie:'Philosophie',
    geschichte:'Geschichte', politik:'Politik & Wirtschaft', chemie:'Chemie', informatik:'Informatik',
    musik:'Musik', begabt:'Begabtenförderung', sprachen:'Sprachen', biologie:'Biologie & Umwelt',
    geographie:'Geographie', wissenschaften:'Wissenschaften', kunst:'Kunst und Film'
  };
  const category = {
    "gaw": "stipendien",
  "bfirst": "stipendien",
  "masterplus": "stipendien",
  "reemtsma": "stipendien",
  "infoAC": "informatik",
  "bondAC": "wissenschaften",
  "wroAC": "technik",
  "rwthLBZ": "psychologie",
    "fll": "technik",
  "junioring": "technik",
  "fsg": "technik",
  "maker": "technik",
  "rjunior": "technik",
  "start": "stipendien",
  "hbsAbi": "stipendien",
  "studst": "stipendien",
  "sdw": "stipendien",
  "hbs": "stipendien",
  "boell": "stipendien",
  "aufstieg": "stipendien",
  "weiterbildung": "stipendien",
  "ppp": "stipendien",
  "erasmus": "stipendien",
  "fulbright": "stipendien",
  "deutschland": "stipendien",
  "avicenna-studienwerk": "stipendien",
  "cusanuswerk-ev": "stipendien",
  "ernst-ludwig-ehrlich-studienwerk": "stipendien",
  "evangelisches-studienwerk-ev-villigst": "stipendien",
  "friedrich-ebert-stiftung": "stipendien",
  "friedrich-naumann-stiftung-fuer-die-freiheit": "stipendien",
  "hanns-seidel-stiftung": "stipendien",
  "konrad-adenauer-stiftung": "stipendien",
  "rosa-luxemburg-stiftung": "stipendien",
    "roboWM": "technik", "wroDE": "technik", "didacta": "psychologie", "dgvt": "psychologie", "bein": "psychologie", "jungfilm": "kunst", "sdl": "kunst", "bfnPreis": "biologie", "meerDE": "biologie", "jessupDE": "recht", "iqbJura": "recht",
    mafihe:'physik',
    pssf:'physik',
    icps:'physik',
    ilc:'sprachen',
    dlo:'deutsch',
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
    "gaw": "https://www.gustav-adolf-werk.de/stipendien.html",
  "bfirst": "https://www.claussen-simon-stiftung.de/de/wissenschaft-hochschule/bfirst/",
  "masterplus": "https://www.claussen-simon-stiftung.de/de/wissenschaft-hochschule/masterplus/bewerbung/",
  "reemtsma": "https://reemtsma-stipendium.de/bewerbung-faq/",
  "infoAC": "https://www.infosphere.rwth-aachen.de/go/id/bphaef/",
  "bondAC": "https://firmenkontaktmesse.de/aachen/messe/die-messe",
  "wroAC": "https://www.worldrobotolympiad.de/saison-2027/wettbewerbe/640/aachen",
  "rwthLBZ": "https://www.lbz.rwth-aachen.de/cms/lbz/forschung/Forschungskooperation/Aachener-Schul-Hochschul-Fachtag/~rnvxt/Aachener-Schul-Hochschul-Fachtag-2027/",
    "fll": "https://www.first-lego-league.org/en/2026-27-season/bioglow",
  "junioring": "https://www.junioring.ingenieure.de/",
  "fsg": "https://www.formulastudent.de/",
  "maker": "https://maker-faire.de/hannover/",
  "rjunior": "https://robocup.de/events/junior-finale-2027/page/1",
  "start": "https://start-stiftung.de/fuer-schueler/fragen-antworten/",
  "hbsAbi": "https://www.boeckler.de/de/bewerbungsfristen-2669.htm",
  "studst": "https://www.studienstiftung.de/infos-fuer-studierende-und-vorschlagende/bewerbung-und-auswahl/selbstbewerbung-um-ein-stipendium-der-studienstiftung",
  "sdw": "https://www.sdw.org/studierende-und-promovierende/stipendien-fuer-studierende/",
  "hbs": "https://www.boeckler.de/de/bewerbungsfristen-2669.htm",
  "boell": "https://www.boell.de/de/stipendium-studium?dimension1=sw",
  "aufstieg": "https://www.sbb-stipendien.de/aufstiegsstipendium/bewerben/termine-und-fristen",
  "weiterbildung": "https://www.sbb-stipendien.de/weiterbildungsstipendium/bewerben",
  "ppp": "https://www.bundestag.de/europa_internationales/ppp/",
  "erasmus": "https://erasmus-plus.ec.europa.eu/de/opportunities/individuals/students/studying-abroad",
  "fulbright": "https://www.fulbright.de/stipendien/programm/studienstipendium-uni-und-haw-1",
  "deutschland": "https://www.deutschlandstipendium.de/",
  "avicenna-studienwerk": "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/avicenna-studienwerk/",
  "cusanuswerk-ev": "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/cusanuswerk-ev/",
  "ernst-ludwig-ehrlich-studienwerk": "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/ernst-ludwig-ehrlich-studienwerk/",
  "evangelisches-studienwerk-ev-villigst": "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/evangelisches-studienwerk-ev-villigst/",
  "friedrich-ebert-stiftung": "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/friedrich-ebert-stiftung/",
  "friedrich-naumann-stiftung-fuer-die-freiheit": "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/friedrich-naumann-stiftung-fuer-die-freiheit/",
  "hanns-seidel-stiftung": "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/hanns-seidel-stiftung/",
  "konrad-adenauer-stiftung": "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/konrad-adenauer-stiftung/",
  "rosa-luxemburg-stiftung": "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/rosa-luxemburg-stiftung/",
    "roboWM": "https://2027.robocup.org/de/", "wroDE": "https://www.worldrobotolympiad.de/", "didacta": "https://www.didacta-hannover.de/", "dgvt": "https://www.dgvt-kongress.de/", "bein": "https://www.bdp-verband.de/be-in", "jungfilm": "https://junger-film.de/", "sdl": "https://schul.theater/", "bfnPreis": "https://www.bfn.de/deutscher-jugend-naturschutzpreis", "meerDE": "https://www.meeresstiftung.de/meereswettbewerb", "jessupDE": "https://www.jura.fu-berlin.de/fachbereich/einrichtungen/oeffentliches-recht/lehrende/kriegerh/Jessup-2027/index.html", "iqbJura": "https://iqb.de/events/jurakarriere/",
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
    ["2027-01-04", "Aachener Schul-Hochschul-Fachtag", "Anmeldeschluss für die Workshops am 6. Januar", "rwthLBZ", null, "Workshop", "se", "Studierende und Lehrkräfte", "Online"],
    ["2027-01-06", "Aachener Schul-Hochschul-Fachtag", "Unterricht entwickeln · 10–16 Uhr · Ahornstraße 55", "rwthLBZ", null, "Workshop", "se", "Studierende und Lehrkräfte", "Aachen"],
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
    ["2027-01-30", "InfoSphere · Tag der offenen Tür", "Informatik zum Ausprobieren an der RWTH · 11–14 Uhr", "infoAC", null, "Workshop", "gmuase", "Alle Altersgruppen", "Aachen"],
    ["2027-01-31", "Känguru der Mathematik", "Anmeldeschluss für Schulen", "math", null, "Wettbewerb", "gmu", "Klasse 3–13", "Online"],
    ["2027-01-31", "Deutscher Jugend-Naturschutzpreis", "Einsendeschluss für Naturschutzprojekte", "bfnPreis", null, "Wettbewerb", "muas", "13–21 Jahre", "Bundesweit"],
    ["2027-01-31", "Reemtsma Begabtenförderungswerk", "Bewerbungsschluss für das Sommersemester 2027", "reemtsma", null, "Studium", "us", "Oberstufe oder Studium · 1.–9. Semester", "Online"],
    ["2027-01-31", "Gustav-Adolf-Werk", "Bewerbungsschluss bei der GAW-Zentrale · über die Partnerkirche bewerben", "gaw", null, "Studium", "s", "Theologie · zweite Ausbildungshälfte", "Über die Partnerkirche"],
    ["2027-02-01", "PhysikOlympiade", "Start der Bundesrunde", "ipho", null, "Wettbewerb", "mu", "Schule · geboren ab 01.07.2007", "Hamburg"],
    ["2027-02-01", "Jugendwettbewerb Informatik", "Start des Probewettbewerbs", "bwinf", null, "Wettbewerb", "gmu", "Alle Klassenstufen", "Online"],
    ["2027-02-01", "Hans-Böckler-Stiftung", "Bewerbungsschluss für die Studienförderung", "hbs", null, "Studium", "s", "Studieninteressierte und Studierende", "Online"],
    ["2027-02-01", "Hans-Böckler-Stiftung · (Fach-)Abitur", "Bewerbungsschluss für das (Fach-)Abitur", "hbsAbi", null, "Schule", "ua", "Zweiter Bildungsweg", "Online"],
    ["2027-02-01", "START-Stipendium", "Bewerbungsstart für das Schuljahr 2027/28", "start", null, "Schule", "mua", "Schule · mit Migrationsbezug", "Online"],
    ["2027-02-03", "Geschichtswettbewerb", "Online-Sprechstunde für Teilnehmende · 16–17 Uhr", "historisch", null, "Workshop", "gmus", "Bis 21 Jahre", "Online"],
    ["2027-02-04", "Geschichtswettbewerb", "Online-Sprechstunde für Tutorinnen und Tutoren · 16–17 Uhr", "historisch", null, "Workshop", "se", "Tutorinnen & Tutoren", "Online"],
    ["2027-02-06", "DHM · Trampolinturnen", "Deutsche Hochschulmeisterschaft", "adh", null, "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Karlsruhe"],
    ["2027-02-11", "Studienstiftung des deutschen Volkes", "Anmeldeschluss für den Auswahltest · ab 7. Januar", "studst", null, "Studium", "s", "Studienanfängerinnen und -anfänger", "Online"],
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
    ["2027-02-23", "didacta", "Bildungsmesse für Kita, Schule und Weiterbildung", "didacta", "2027-02-27", "Netzwerktreffen", "ase", "Ausbildung, Studium & Beruf", "Hannover"],
    ["2027-02-24", "Jessup Moot Court", "Deutscher Vorentscheid im Völkerrecht", "jessupDE", "2027-02-27", "Wettbewerb", "s", "Studierende · Hochschulteams", "Berlin"],
    ["2027-02-26", "Mathematik-Olympiade", "Zentrale Landesrunde Bayern", "mo", "2027-02-28", "Wettbewerb", "mu", "Klasse 7–13 · qualifizierte Schülerinnen und Schüler", "Würzburg"],
    ["2027-02-27", "Deutsche Linguistik-Olympiade", "Zweite Runde · nach Qualifikation", "dlo", "2027-03-07", "Wettbewerb", "mu", "Empfohlen ab Klasse 8", "Online"],
    ["2027-02-27", "DHM · Ergometerrudern", "Deutsche Hochschulmeisterschaft", "adh", null, "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Marburg"],
    ["2027-02-28", "Geschichtswettbewerb des Bundespräsidenten", "Einsendeschluss um 23:59 Uhr", "koerber", null, "Wettbewerb", "gmus", "Bis 21 Jahre", "Online"],
    ["2027-02-28", "International Linguistics Challenge", "Halbfinale · Onlineprüfung", "ilc", "2027-03-02", "Wettbewerb", "mus", "Schule & Studium · bis 26 Jahre", "Online"],
    ["2027-02-28", "Vorlesewettbewerb", "Meldeschluss der Stadt- und Kreisentscheide", "read", null, "Wettbewerb", "m", "Klasse 6 · nach Qualifikation", "Bundesweit"],
    ["2027-03-01", "Heinrich-Böll-Stiftung", "Bewerbungsschluss · Voraussetzungen der jeweiligen Runde beachten", "boell", null, "Studium", "s", "Studierende", "Online"],
    ["2027-03-02", "Studienförderwerk Klaus Murmann", "Bewerbungsschluss um 13 Uhr MEZ · ab 11. Januar", "sdw", null, "Studium", "s", "Studierende", "Online"],
    ["2027-03-03", "DGVT-Kongress", "Klinische Psychologie, Psychotherapie und Beratung", "dgvt", "2027-03-06", "Netzwerktreffen", "se", "Studierende & Fachpublikum", "Berlin"],
    ["2027-03-05", "IMO-Auswahl", "2. Vorbereitungsseminar für die internationale Olympiade", "imoTeam", "2027-03-08", "Workshop", "mu", "Schule · nur nach Qualifikation", "Bad Homburg"],
    ["2027-03-08", "Bundeswettbewerb Mathematik", "Einsendeschluss der ersten Runde · nur per Post", "bwm", null, "Wettbewerb", "gmu", "Alle Klassen mit Bildungsziel Abitur", "Postversand"],
    ["2027-03-09", "ATLAS-Masterclass", "Netzwerk Teilchenwelt", "dresden", null, "Workshop", "mu", "Ab Klasse 10", "Dresden"],
    ["2027-03-09", "ATLAS-Masterclass", "Netzwerk Teilchenwelt", "mainz", null, "Workshop", "mu", "Ab Klasse 10", "Mainz"],
    ["2027-03-09", "RoboCupJunior", "Deutsches Finale auf der Messe Nürnberg", "rjunior", "2027-03-12", "Wettbewerb", "mu", "Qualifizierte Junior-Teams", "Nürnberg"],
    ["2027-03-10", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-10", "DHM · Ski Alpin", "Deutsche Hochschulmeisterschaft", "adh", "2027-03-12", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Les Crosets, Schweiz"],
    ["2027-03-11", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-12", "Beamline for Schools", "CERN · Abgabeschluss um 23:59 Uhr MEZ", "beam", null, "Wettbewerb", "mu", "Sekundarstufe · Reise ab 16", "Online"],
    ["2027-03-12", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-12", "be-in Psychologie!", "Berufsfelder nach dem Psychologiestudium", "bein", "2027-03-20", "Netzwerktreffen", "s", "Psychologiestudierende", "Online"],
    ["2027-03-13", "Tag der Mathematik · ZFM", "Gruppen- und Einzelwettbewerb des Zentrums für Mathematik", "zfm", null, "Wettbewerb", "u", "Ein Jahr vor dem Abitur", ["Augsburg", "Bensheim", "Darmstadt", "Erlangen", "Frankfurt am Main", "Fulda", "Ingolstadt", "Kassel", "Münster", "Wetzlar", "Karlsruhe", "Konstanz", "Saarbrücken", "Tübingen", "Ulm"]],
    ["2027-03-15", "BundesUmweltWettbewerb", "Anmelde- und Abgabeschluss für Umweltprojekte", "buw", null, "Wettbewerb", "gmus", "10–20 Jahre am 15. März", "Online"],
    ["2027-03-15", "DFJW · Tandemkurse leiten", "Basisfortbildung für angehende Kursleitungen", "dftrain", "2027-03-21", "Workshop", "se", "Ab 18 Jahren · mindestens B2", "Frankfurt am Main"],
    ["2027-03-17", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-18", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-18", "Bundeswettbewerb Fremdsprachen", "SOLO Plus · Finale", "soloPlus", "2027-03-21", "Wettbewerb", "mu", "Klasse 10–13 · nach Qualifikation", "Hofgeismar"],
    ["2027-03-18", "Vorlesewettbewerb", "Bezirksentscheide · regional unterschiedliche Termine", "read", "2027-04-22", "Wettbewerb", "m", "Klasse 6 · nach Qualifikation", "Bundesweit"],
    ["2027-03-19", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-03-19", "DOPPLERS", "Physik im Team", "dopplers", "2027-03-21", "Wettbewerb", "s", "Studierende ab 18 Jahren", "Heidelberg"],
    ["2027-03-19", "World Robot Olympiad", "Anmeldeschluss für die Saison 2027 · 16 Uhr", "wroDE", null, "Wettbewerb", "gmu", "Kinder- und Jugendteams", "Online"],
    ["2027-03-20", "PhysikOlympiade", "Start der Finalrunde", "ipho", null, "Wettbewerb", "mu", "Schule · geboren ab 01.07.2007", "Jülich"],
    ["2027-03-20", "The Big Challenge", "Anmeldeschluss für Schulen", "bigReg", null, "Wettbewerb", "gm", "Klasse 3–9", "Online"],
    ["2027-03-27", "DHM · Halbmarathon und 10-km-Straßenlauf", "Deutsche Hochschulmeisterschaft", "adh", null, "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Paderborn"],
    ["2027-03-30", "International Linguistics Challenge", "Finale · Onlineprüfung", "ilc", null, "Wettbewerb", "mus", "Schule & Studium · bis 26 Jahre", "Online"],
    ["2027-03-31", "iGEM", "Ende der regulären Teamanmeldung · 16 Uhr MESZ", "igem", null, "Wettbewerb", "muse", "Teams · ab 13 Jahren am 31.03.2027", "Online"],
    ["2027-03-31", "Bundeswettbewerb Fremdsprachen", "TEAM Beruf · Anmeldeschluss", "beruf", null, "Wettbewerb", "a", "Ausbildung oder berufliche Schule · bis 27 Jahre", "Online"],
    ["2027-03-31", "Meereswettbewerb", "Bewerbungsschluss für Forschungsideen", "meerDE", null, "Wettbewerb", "mu", "Ab Klasse 9 · Teams mit 2–4 Personen", "Bundesweit"],
    ["2027-04-01", "Orpheus-Seminar", "Physikseminar", "orpheus", "2027-04-04", "Workshop", "mu", "Schülerinnen und Schüler", "Heidelberg"],
    ["2027-04-02", "IMO-Auswahl", "3. Vorbereitungsseminar für die internationale Olympiade", "imoTeam", "2027-04-06", "Workshop", "mu", "Schule · nur nach Qualifikation", "Bad Homburg"],
    ["2027-04-02", "Bad Honnef Physics School", "Maschinelles Lernen für atomistische Simulationen", "ml", "2027-04-07", "Workshop", "se", "Studierende & Forschende", "Bad Honnef"],
    ["2027-04-07", "Mathematik-Olympiade", "Trainingsseminar in Bayern", "mo", "2027-04-11", "Workshop", "mu", "Klasse 7–13", "Würzburg"],
    ["2027-04-08", "DPG-Laborbesichtigung", "Leybold Vacuum", "leybold", null, "Netzwerktreffen", "s", "Studierende", "Köln"],
    ["2027-04-08", "Känguru der Mathematik", "Wettbewerbstag", "math", null, "Wettbewerb", "gmu", "Klasse 3–13", "In der Schule"],
    ["2027-04-09", "Frühlingscamp Lübeck", "Mathematische Workshops und Vorträge", "campSH", "2027-04-11", "Workshop", "m", "Klasse 5–10 in Schleswig-Holstein", "Lübeck"],
    ["2027-04-09", "DPG-Laborbesichtigung", "Fraunhofer ISE", "ise", null, "Netzwerktreffen", "s", "Studierende", "Freiburg"],
    ["2027-04-09", "FIRST LEGO League", "Finale für Deutschland, Österreich und die Schweiz", "fll", "2027-04-10", "Wettbewerb", "gmu", "Qualifizierte Schulteams", "Paderborn"],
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
    ["2027-04-24", "World Robot Olympiad · Aachen", "Regionalwettbewerb am St. Leonhard Gymnasium · Eintritt frei", "wroAC", null, "Wettbewerb", "gmu", "Kinder- und Jugendteams · Publikum willkommen", "Aachen"],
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
    ["2027-05-26", "Fakultätskarrieretag Jura", "Juristische Berufsfelder an der Universität Hamburg", "iqbJura", null, "Netzwerktreffen", "se", "Jurastudierende & Absolventen", "Hamburg"],
    ["2027-05-28", "DPG-Laborbesichtigung", "Heraeus Quarzglas", "heraeus", null, "Netzwerktreffen", "s", "Studierende", "Kleinostheim"],
    ["2027-05-30", "Mathematik-Olympiade", "Bundesrunde der 66. Olympiade", "mo", "2027-06-02", "Wettbewerb", "mu", "Ab Klasse 8 · nur nach Qualifikation", "Kaiserslautern"],
    ["2027-05-31", "DHM · Beachvolleyball", "Deutsche Hochschulmeisterschaft", "adh", "2027-06-02", "Wettbewerb", "se", "Studierende & Hochschulbeschäftigte", "Berlin"],
    ["2027-05-31", "SBB · Aufstiegsstipendium", "Bewerbungsschluss für Stufe 1 · ab 23. März", "aufstieg", null, "Beruf", "aes", "Berufserfahrene vor oder zu Beginn des Erststudiums", "Online"],
    ["2027-06-02", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-06-03", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-06-04", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-06-09", "ESA · Geant4 Space Users Workshop", "Strahlungssimulation", "esa", "2027-06-11", "Workshop", "e", "Forschende & Fachleute", "Noordwijk, Niederlande"],
    ["2027-06-09", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-06-09", "Bundesfestival junger Film", "Kurzfilme, Musikvideos und Drehbuchideen", "jungfilm", "2027-06-13", "Wettbewerb", "muase", "Filmnachwuchs & Publikum", "St. Ingbert"],
    ["2027-06-11", "JuLab · Supraleitung", "Experimentiertag für Schulklassen", "julab", null, "Workshop", "mu", "Klasse 8–13", "Jülich"],
    ["2027-06-11", "Diercke WISSEN", "Bundesfinale", "diercke", null, "Wettbewerb", "m", "Klasse 7–10 · bis 16 Jahre", "Ort offen"],
    ["2027-06-11", "Junior.ING · Skywalk", "Bundespreisverleihung im Deutschen Technikmuseum", "junioring", null, "Wettbewerb", "gmu", "Ausgezeichnete Schulteams", "Berlin"],
    ["2027-06-14", "DPG-Fortbildung Optik", "Optik im Unterricht", "optik", "2027-06-18", "Workshop", "se", "Lehramtsstudierende & Lehrkräfte", "Bad Honnef"],
    ["2027-06-17", "RoboCup", "Robotik-WM mit RoboCupJunior", "roboWM", "2027-06-21", "Wettbewerb", "muse", "Schulteams, Studium & Forschung", "Nürnberg"],
    ["2027-06-24", "World Robot Olympiad", "Deutschlandfinale auf der automatica", "wroDE", "2027-06-25", "Wettbewerb", "gmu", "Qualifizierte Jugendteams", "München"],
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
    ["2027-07-31", "Reemtsma Begabtenförderungswerk", "Bewerbungsschluss für das Wintersemester 2027/28", "reemtsma", null, "Studium", "us", "Oberstufe oder Studium · 1.–9. Semester", "Online"],
    ["2027-08-01", "Hans-Böckler-Stiftung", "Bewerbungsschluss für die Studienförderung", "hbs", null, "Studium", "s", "Studieninteressierte und Studierende", "Online"],
    ["2027-08-01", "Hans-Böckler-Stiftung · (Fach-)Abitur", "Bewerbungsschluss für das (Fach-)Abitur", "hbsAbi", null, "Schule", "ua", "Zweiter Bildungsweg", "Online"],
    ["2027-08-02", "IMC · Mathematik für Studierende", "International Mathematics Competition for University Students", "imc", "2027-08-09", "Wettbewerb", "s", "1.–4. Studienjahr · bis 23 Jahre", "Blagoewgrad, Bulgarien"],
    ["2027-08-03", "JGW-SchülerAkademie", "Sommerakademie 2", "akademie", "2027-08-15", "Workshop", "mu", "Klasse 10–12", "Papenburg"],
    ["2027-08-07", "European Summer Program in Rationality", "Sommerprogramm zu rationalem Denken · Termin vorläufig", "espr", "2027-08-17", "Workshop", "mus", "16–19 Jahre", "Somerset, Großbritannien"],
    ["2027-08-07", "Deutsch-französischer Tandemkurs", "Sprachpraxis in Deutschland und Frankreich", "tandem", "2027-08-21", "Workshop", "mu", "14–17 Jahre · Grundkenntnisse", "Grainau & Marines (Frankreich)"],
    ["2027-08-10", "Formula Student Germany", "Hochschulteams mit selbst konstruierten Rennwagen", "fsg", "2027-08-15", "Wettbewerb", "s", "Studierende", "Hockenheim"],
    ["2027-08-12", "Deutsche SchülerAkademie", "Sommerakademie", "akademie", "2027-08-28", "Workshop", "mu", "Klasse 10–12", "Schwäbisch Gmünd"],
    ["2027-08-15", "QuantenAkademie", "Sommerakademie", "akademie", "2027-08-30", "Workshop", "mu", "Klasse 10–12", "Ort offen"],
    ["2027-08-17", "JGW-NachhaltigkeitsAkademie", "Sommerakademie", "akademie", "2027-08-31", "Workshop", "mu", "Klasse 10–12", "Papenburg"],
    ["2027-08-21", "Maker Faire Hannover", "Technikprojekte und Mitmachstationen im HCC", "maker", "2027-08-22", "Netzwerktreffen", "gmuase", "Alle Altersgruppen", "Hannover"],
    ["2027-09-01", "Heinrich-Böll-Stiftung", "Bewerbungsschluss · Voraussetzungen der jeweiligen Runde beachten", "boell", null, "Studium", "s", "Studierende", "Online"],
    ["2027-09-08", "DMV-Studierendenkonferenz", "Eigene Arbeiten vorstellen und andere Mathematikstudierende treffen", "stukon", "2027-09-10", "Netzwerktreffen", "s", "Studierende & Absolventen der Mathematik", "Marburg"],
    ["2027-09-13", "Deutscher Kongress für Geographie", "Mit Tag der Jungen Geographie", "dkg", "2027-09-17", "Netzwerktreffen", "se", "Studierende & Fachpublikum", "Bonn"],
    ["2027-09-19", "Jugend trainiert für Olympia & Paralympics", "Herbstfinale", "jt", "2027-09-23", "Wettbewerb", "mu", "Qualifizierte Schulteams · je nach Sportart", "Berlin"],
    ["2027-09-19", "Schultheater der Länder", "Bundeswettbewerb „Schultheater.Baustelle“", "sdl", "2027-09-24", "Wettbewerb", "gmu", "Schultheatergruppen", "Hamburg"],
    ["2027-09-20", "JuniorScienceOlympiade", "Start des Bundesfinales", "ijso", null, "Wettbewerb", "gm", "Unter 16 Jahren am Jahresende", "Hannover"],
    ["2027-09-28", "GIPE · German Italian Physics Exchange", "Deutsch-italienischer Physikaustausch · Programm auf Englisch", "gipe", "2027-10-02", "Netzwerktreffen", "s", "Physikstudierende", "Perugia, Italien"],
    ["2027-10-18", "iGEM Grand Jamboree", "Projektpräsentationen und Austausch im Paris Convention Centre", "jamboree", "2027-10-21", "Netzwerktreffen", "muse", "Schulteams, Studierende & Fachpublikum", "Paris, Frankreich"],
    ["2027-10-29", "KoMa 97", "Austausch der Mathematikfachschaften im Wintersemester", "koma", "2027-11-02", "Netzwerktreffen", "s", "Mathematikstudierende", "Wien, Österreich"],
    ["2027-11-02", "bonding · RWTH Aachen", "Fachübergreifende Firmenkontaktmesse", "bondAC", "2027-11-04", "Netzwerktreffen", "se", "Studierende und Absolventen", "Aachen"],
    ["2027-11-18", "Treffen junger Autor*innen", "Literaturfestival der Berliner Festspiele", "berlin", "2027-11-22", "Netzwerktreffen", "mus", "Ausgewählte Schreibende · 11–21 Jahre", "Berlin"]
  ].map(([date,title,detail,source,end,type,groups,audience,place]) =>
    ({date,title,detail,source,end,type,groups,audience,place}));
  const key26=e=>[e.source,e.date,e.title,e.place].join('|');
  function file28(e){
    const same=events.filter(x=>x.source===e.source && x.date===e.date);
    const n=same.findIndex(x=>key26(x)===key26(e));
    return e.source+'-'+e.date+(n>0?'-'+(n+1):'')+'.ics';
  }
  function isDue28(e){
    return !!e.date && /meldeschluss|registrierungsschluss|einsendeschluss|abgabeschluss|bewerbungsschluss|anmeldefrist|^Abgabe der|Bewerbung .*bis heute|Ende der regulären Teamanmeldung/i.test(e.detail);
  }
  function subscription28(e){
    const clean=x=>String(x).replace(/([\\;,])/g,'\\$1').replace(/\r?\n/g,'\\n');
    const date=d=>d.replaceAll('-','');
    const end=new Date(Date.parse((e.end||e.date))+86400000).toISOString().slice(0,10);
    const title=(isDue28(e)?'Frist · ':'')+e.title;
    const desc=e.detail+' · '+e.audience+'\n'+sources[e.source];
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ExtraCurricular//DE','X-WR-CALNAME:'+clean(e.title),'BEGIN:VEVENT','UID:'+encodeURIComponent(key26(e))+'@extra-curricular.de','DTSTAMP:'+'20261228T090000Z','DTSTART;VALUE=DATE:'+date(e.date),'DTEND;VALUE=DATE:'+date(end),'SUMMARY:'+clean(title),'DESCRIPTION:'+clean(desc),'LOCATION:'+clean(e.place),'URL:'+sources[e.source],'END:VEVENT','END:VCALENDAR'];
    const fold=line=>{
      let out='',size=0;
      for(const ch of line){
        const n=new TextEncoder().encode(ch).length;
        if(size+n>75){out+='\r\n ';size=1;}
        size+=n;out+=ch;
      }
      return out;
    };
    return lines.map(fold).join('\r\n')+'\r\n';
  }
  // Im Projektverzeichnis nach Änderungen ausführen: node docs/termine.js
  if(typeof document==='undefined' && typeof module!=='undefined'){
    const fs=require('node:fs'),path=require('node:path');
    const dir=path.join(__dirname,'kalender');
    fs.mkdirSync(dir,{recursive:true});
    const names=new Set();
    for(const e of events){
      const name=file28(e);
      if(!/^[a-zA-Z0-9_-]+\.ics$/.test(name)||names.has(name)||!sources[e.source])throw Error(name);
      names.add(name);
      const target=path.join(dir,name);
      const data=subscription28(e);
      const old=fs.existsSync(target)?fs.readFileSync(target,'utf8'):'';
      const stable=t=>t.replace(/DTSTAMP:.+\r\n/,'');
      if(stable(old)!==stable(data)){
        const now=new Date().toISOString().replace(/[-:]|\.\d{3}/g,'');
        fs.writeFileSync(target,data.replace(/DTSTAMP:.+\r\n/,'DTSTAMP:'+now+'\r\n'));
      }
    }
    return;
  }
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
  const funding = strip?.dataset.subject==='stipendien';
  const funds = {Schule:'school', Studium:'graduation-cap', Beruf:'briefcase', Ausland:'globe'};
  let offset28 = null, profile29;
  const programs29 = new Map(Array.from(document.querySelectorAll('[data-grant]'),box=>[box.dataset.grant,box]));
  function matchesGrant(box){
    return (!selected || box.dataset.kind.split(' ').includes(selected)) &&
      box.dataset.groups.includes(age.value) &&
      (!profile29.value || box.dataset.profile.split(' ').includes(profile29.value));
  }
  const icons = funding ? funds : {Wettbewerb:'trophy', Workshop:'hammer', Netzwerktreffen:'users'};
  const levels = {g:'Grundschule',m:'Klasse 5–10',u:'Oberstufe',a:'Ausbildung',s:'Studium',e:'Beruf & Forschung'};
  // Unbestätigte Tage getrennt halten, damit keine Platzhalter im Live-Ticker landen.
  const openEvents = [
    ['mafihe','jDPG · Mafihe','2027 geplant','Deutsch-ungarischer Austausch','Ort offen'],
    ['icps','ICPS','Anfang August 2027','International Conference of Physics Students · genaue Tage offen','Krakau, Polen'],
    ['pssf','jDPG · PSSF','2028 geplant','2027 pausiert der Austausch wegen der ICPS in Polen.','Polen']
  ].map(([source,title,period,detail,place]) => ({
    source,title,period,detail,place,type:'Netzwerktreffen',groups:'s',audience:'Physikstudierende'
  }));
  const announced = openEvents.filter(e => strip && category[e.source] === strip.dataset.subject);
  const local = events.filter(e => !strip || category[e.source] === strip.dataset.subject || (strip.dataset.subject==="biologie" && (e.source==="buw" || e.title.includes("Nachhaltigkeit"))));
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
    if (funding && e.source==='reemtsma')a.append(node('span','kind ico-school','Schule'));
    a.append(node('strong','',e.title),node('span','event-detail',e.detail));
    if (strip) {
      const info = node('div','event-info');
      info.append(node('span','ico-graduation-cap',e.audience),node('span',place === 'Online' ? 'ico-monitor' : 'ico-map-pin',place));
      a.append(info);
    } else a.append(node('span','event-summary',[e.type,e.audience,place].join(' · ')));
    li.append(a);
    if (!past && deadline(e)) a.append(node('span','due26',deadline(e)));
    if (!past && strip) li.append(actions(e));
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
    offset28=null;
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
    if(funding){
      strip.querySelector('h2').lastChild.textContent='Bewerbungstermine';
      strip.querySelector('.types').setAttribute('aria-label','Förderbereich');
    }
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
    lessPast.nextElementSibling.onclick = () => {selected = age.value = locationFilter.value = ''; if(funding)profile29.value=''; filter();};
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
    if(funding){
      locationFilter.parentElement.hidden=true;
      profile29=select('Ausrichtung & Kriterien','Alle Schwerpunkte',
        ['Politisch','Kirchlich','Religiös','Gewerkschaftlich','Leistung','Soziales','Engagement','Austausch'].map(t=>[t,t==='Leistung'?'Leistung & Noten':t]));
      const pages=node('div','pages28');
      pages.append(historyButton,futureButton);
      strip.querySelector('.board-tools').prepend(pages);
      historyButton.onclick=()=>{offset28=Math.max(0,offset28-columns);draw();};
      futureButton.onclick=()=>{offset28+=columns;draw();};
    }
    strip.hidden = false;
    new ResizeObserver(() => {
      const n = +getComputedStyle(strip).getPropertyValue('--cols');
      if (columns !== n) {columns = n; draw();}
    }).observe(strip);
  }
  function draw() {
    for (const btn of types.children) btn.setAttribute('aria-pressed',String(selected === btn.value));
    const matchesFilter = e => funding && programs29.has(e.source) ? matchesGrant(programs29.get(e.source)) : (!selected || selected === e.type) &&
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
    let shown = [...past.slice(start), ...upcoming.slice(0,end)];
    let first=upcoming[0];
    if(funding){
      const size=Math.max(1,columns);
      const all=[...past,...upcoming];
      if(offset28===null)offset28=upcoming.length?past.length:Math.max(0,all.length-size);
      offset28=Math.min(offset28,Math.max(0,all.length-1));
      shown=all.slice(offset28,offset28+size);
      if(offset28<past.length && offset28+size>past.length)shown=all.slice(offset28,past.length);
      first=shown.includes(upcoming[0])?upcoming[0]:null;
      historyButton.textContent='← Zurück';
      futureButton.textContent='Weiter →';
      historyButton.hidden=futureButton.hidden=false;
      historyButton.disabled=offset28===0;
      futureButton.disabled=offset28+shown.length>=all.length;
      futureButton.onclick=()=>{offset28+=shown.length;draw();};
      const programs=[...programs29.values()];
      for(const item of programs)item.hidden=!matchesGrant(item);
      document.getElementById('none28').hidden=programs.some(item=>!item.hidden);
    }
    count.textContent = shown.length + ' von ' + rows.length + (rows.length === 1 ? ' Eintrag' : ' Einträgen');
    if(funding)count.textContent=rows.length?(offset28+1)+'–'+(offset28+shown.length)+' von '+rows.length+' Terminen':'Keine festen Termine';
    if (plans.length) count.textContent = (rows.length ? count.textContent+' · ' : '') + plans.length+' offen';
    path.replaceChildren();
    path.hidden = !rows.length && plans.length > 0;
    if (path.hidden) return;
    if (!rows.length) {
      path.append(node('p','no-results',funding?'Noch keine festen Termine für diese Auswahl. Die Förderprogramme findest du unten.':'Keine passenden Termine. Wähle eine andere Altersgruppe, Veranstaltungsart oder einen anderen Ort.'));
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
      if (shown[i] === first) {
        const pin = node('time','today-pin','Jetzt · '+format(current));
        pin.dateTime = current;
        pin.setAttribute('aria-current','date');
        li.prepend(pin);
      }
      row.append(li);
    }
    if (!upcoming.length && !funding) {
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
      finderType = select('Veranstaltungsart','Alle Arten',[...Object.keys(icons),...Object.keys(funds)].map(k => [k,k]),fields,updateFinder);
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
    if (document.querySelector('#explore')) {explore();return;}
    if (strip) {draw(); return;}
    if (!document.querySelector('#past')) return;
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
  function deadline(e) {
    if (!isDue28(e)) return '';
    const n=(Date.parse(e.date)-Date.parse(current))/86400000;
    return n<0?'Frist vorbei':n===0?'Frist heute':n===1?'Frist morgen':'Noch '+n+' Tage bis zur Frist';
  }

  let saved=new Set();
  try {saved=new Set(JSON.parse(localStorage.getItem('ec-favs')||'[]'));} catch {}
  function calendar(e) {
    const clean=x=>String(x).replace(/([\\;,])/g,'\\$1').replace(/\r?\n/g,'\\n');
    const date=d=>d.replaceAll('-','');
    const end=new Date(Date.parse(last(e))+86400000).toISOString().slice(0,10);
    const title=(deadline(e)?'Frist · ':'')+e.title;
    const desc=e.detail+' · '+e.audience+'\n'+sources[e.source];
    const dates=date(e.date)+'/'+date(end);
    const dialog=node('dialog','cal26');
    const close=node('button','','Schließen');
    close.onclick=()=>dialog.close();
    dialog.onclose=()=>dialog.remove();
    dialog.append(node('h3','',title),node('p','',format(e.date)+(e.end?' – '+format(e.end):'')+' · '+e.place),node('p','',e.detail),node('p','','Ganztägiger Eintrag. Bitte prüfe die genaue Uhrzeit beim Veranstalter.'));
    const apple=node('a','apple28','Apple Kalender öffnen · Abo');
    const ics=node('a','','Einmalig importieren (.ics)');
    ics.href='kalender/'+file28(e);
    apple.href='webcal://www.extra-curricular.de/'+ics.getAttribute('href');
    dialog.append(apple,node('small','','Apple öffnet ein schreibgeschütztes Abo nur für diesen Termin. Bestätige es in der Kalender-App.'));
    const link=node('a','','Google Kalender ↗');
    link.href='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:title,dates,details:desc,location:String(e.place)});
    link.target='_blank';link.rel='noopener noreferrer';
    dialog.append(ics,link,close);document.body.append(dialog);dialog.showModal();
  }
  function actions(e){
    const row=node('div','actions26'),fav=node('button'),cal=node('button','','+ Kalender');
    const key=key26(e);
    function label(){
      const on=saved.has(key);
      fav.textContent=on?'★ Gemerkt':'☆ Merken';
      fav.setAttribute('aria-pressed',String(on));
      fav.setAttribute('aria-label',e.title+(on?' aus Favoriten entfernen':' merken'));
    }
    label();
    fav.onclick=()=>{
      if(saved.has(key)) saved.delete(key);else saved.add(key);
      try{localStorage.setItem('ec-favs',JSON.stringify([...saved]));}
      catch{row.append(node('small','','Speichern ist in diesem Browser blockiert.'));}
      label();
      if(document.querySelector('#mode26')?.value==='saved') document.querySelector('#mode26').onchange();
    };
    cal.onclick=()=>calendar(e);
    const star=node('button','','Favoriten');
    star.onclick=()=>location.href='suche.html?modus=saved';
    row.append(fav);
    if(e.date) row.append(cal);
    if(!document.querySelector('#explore'))row.append(star);
    return row;
  }
  const cities={Hockenheim:[49.32,8.55],
    Altleiningen:[49.51,8.07],Augsburg:[48.37,10.90],'Bad Homburg':[50.23,8.62],'Bad Honnef':[50.645,7.23],Bensheim:[49.68,8.62],Berlin:[52.52,13.405],Bonn:[50.737,7.10],Chemnitz:[50.83,12.92],Clemenswerth:[52.84,7.55],Cottbus:[51.76,14.33],Darmstadt:[49.87,8.65],Dresden:[51.05,13.74],Düsseldorf:[51.23,6.78],Erlangen:[49.59,11.0],'Frankfurt am Main':[50.11,8.68],Freiberg:[50.91,13.34],Freiburg:[47.997,7.85],Fulda:[50.55,9.68],'Grainau & Marines (Frankreich)':[47.48,11.025],Grovesmühle:[51.94,10.72],Grünheide:[52.425,13.82],Hamburg:[53.55,9.99],Hannover:[52.375,9.74],Heidelberg:[49.40,8.69],Hofgeismar:[51.5,9.38],'Homburg/Saar':[49.32,7.34],Ingolstadt:[48.76,11.43],Jülich:[50.92,6.36],Kaiserslautern:[49.44,7.77],Karlsruhe:[49.01,8.40],Kassel:[51.31,9.49],Kiel:[54.323,10.14],Kleinostheim:[50,9.06],Konstanz:[47.66,9.175],Korb:[48.84,9.36],Köln:[50.94,6.96],Lübeck:[53.87,10.69],Mainz:[50,8.27],Mannheim:[49.49,8.47],Marburg:[50.81,8.77],Münster:[51.96,7.63],Neubiberg:[48.077,11.66],Oberwolfach:[48.317,8.22],Paderborn:[51.72,8.75],Papenburg:[53.08,7.40],Reutlingen:[48.49,9.21],Roßleben:[51.30,11.435],Saarbrücken:[49.23,7],Schonach:[48.14,8.20],'Schwäbisch Gmünd':[48.80,9.80],Sindelfingen:[48.71,9.0],Torgelow:[53.57,12.78],Tübingen:[48.52,9.06],Ulm:[48.40,9.99],'Waldenburg (Sachsen)':[50.875,12.6],Welzheim:[48.874,9.635],Wetzlar:[50.56,8.50],Würzburg:[49.79,9.93],Nürnberg:[49.45,11.08],München:[48.137,11.575],'St. Ingbert':[49.28,7.115],Eckernförde:[54.47,9.84],Bremen:[53.08,8.80],Dortmund:[51.51,7.47],Essen:[51.46,7.01],Stuttgart:[48.78,9.18],Leipzig:[51.34,12.37],Rostock:[54.09,12.14],Oldenburg:[53.14,8.21],Osnabrück:[52.28,8.05],Magdeburg:[52.13,11.63],Erfurt:[50.98,11.03],Potsdam:[52.4,13.06],Schwerin:[53.63,11.415],Flensburg:[54.78,9.44],Bielefeld:[52.02,8.53],Göttingen:[51.53,9.94],Aachen:[50.78,6.08],Wiesbaden:[50.08,8.24],Bamberg:[49.89,10.89],Regensburg:[49.02,12.10],Passau:[48.57,13.46],Stralsund:[54.31,13.09],Halle:[51.48,11.97],Braunschweig:[52.27,10.52],Jena:[50.93,11.59]
  };
  const rad=Math.PI/180;
  function distance([a,b],[c,d]){
    return 12742*Math.asin(Math.sqrt(Math.sin((a-c)*rad/2)**2+Math.cos(a*rad)*Math.cos(c*rad)*Math.sin((b-d)*rad/2)**2));
  }
  function explore(){
    const get=id=>document.getElementById(id);
    const field=get('fach26'),query=get('query26'),mode=get('mode26'),map=get('map26'),city=get('city26'),km=get('km26'),list=get('list26'),status=document.querySelector('.results26 h2');
    if(field.options.length){field.onchange();return;}
    field.add(new Option('Alle Fächer',''));
    for(const [k,v] of Object.entries(subjects).sort((a,b)=>a[1].localeCompare(b[1],'de')))field.add(new Option(v,k));
    const subjectMatch=e=>!field.value||category[e.source]===field.value||(field.value==='biologie'&&(e.source==='buw'||e.title.includes('Nachhaltigkeit')));
    const toggle=node('button','toggle27');
    toggle.type='button';
    toggle.setAttribute('aria-controls',list.id);
    list.after(toggle);
    list.setAttribute('aria-label','Suchergebnisse');
    list.setAttribute('role','region');
    list.tabIndex=0;
    const narrow=matchMedia('(max-width: 850px)');
    let expanded=false,previous='',items=[],renderItem;
    function updateList(){
      const limit=map||narrow.matches?3:6;
      const count=expanded?items.length:Math.min(items.length,limit);
      const cards=list.querySelectorAll('.entry26');
      for(let i=cards.length-1;i>=count;i--)cards[i].remove();
      for(let i=cards.length;i<count;i++)renderItem(items[i]);
      toggle.hidden=items.length<=limit;
      toggle.textContent=expanded?'↑ Einklappen':'↓ Alle '+items.length+' Termine anzeigen';
      toggle.setAttribute('aria-expanded',String(expanded));
      list.classList.toggle('expanded27',expanded);
    }
    function preview(rows,render,selection){
      if(selection!==previous){
        expanded=false;
        list.scrollTop=0;
        previous=selection;
      }
      items=rows;
      renderItem=render;
      updateList();
    }
    toggle.onclick=()=>{
      const readTo=list.scrollTop+list.clientHeight;
      expanded=!expanded;
      updateList();
      list.scrollTop=expanded?Math.max(0,readTo-90):0;
      if(expanded)list.focus({preventScroll:true});
    };
    narrow.addEventListener('change',updateList);
    function show(e,where=e.place){
      const box=node('article','entry26 fach-'+category[e.source]);
      const link=node('a','',e.title+' ↗');link.href=sources[e.source];link.target='_blank';link.rel='noopener noreferrer';
      const tag=node('span','fach fach-'+category[e.source],subjects[category[e.source]]);
      box.append(tag,node('b','',e.date?format(e.date)+(e.end?' – '+format(e.end):''):e.period),link,node('p','',where+' · '+e.type+' · '+e.audience),node('p','',e.detail));
      if(deadline(e))box.append(node('span','due26',deadline(e)));
      box.append(actions(e));list.append(box);
    }
    if(query){
      const params=new URLSearchParams(location.search);
      query.value=params.get('q')||'';
      if(params.get('modus')==='saved') mode.value='saved';
      const normalize=x=>String(x).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ß','ss');
      function search(){
        list.replaceChildren();
        const words=normalize(query.value.trim()).split(/\s+/);
        const matches=t=>words.every(w=>normalize(t).includes(w));
        const hits=[...events,...openEvents].filter(e=>subjectMatch(e)&&(mode.value==='saved'?saved.has(key26(e)):(!e.date||last(e)>=current))&&(mode.value!=='due'||deadline(e))&&(mode.value!=='online'||e.place==='Online')&&matches([subjects[category[e.source]],e.title,e.detail,e.audience,e.place,e.type,e.period,e.date,sources[e.source]].join(' ')));
        const orgs=mode.value?[]:directory26.filter(([k,name])=>(!field.value||k===field.value)&&matches(name+' '+subjects[k]));
        status.textContent=hits.length+' '+(hits.length===1?'Termin':'Termine')+(orgs.length?' · '+orgs.length+(orgs.length===1?' Angebot':' Angebote'):'');
        if(!hits.length&&!orgs.length)list.append(node('p','',mode.value==='saved'?'Keine passenden Favoriten. Wähle bei einem Termin „Merken“.':'Keine Treffer. Probiere einen anderen Begriff oder setze die Filter zurück.'));
        if(orgs.length){
          const details=node('details');details.open=!hits.length;
          details.append(node('summary','',orgs.length+(orgs.length===1?' Angebot':' Angebote und Organisationen')));
          for(const [k,name,url] of orgs){
            const a=node('a','',name+' · '+subjects[k]+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';details.append(a);
          }
          list.append(details);
        }
        preview(hits,e=>show(e),JSON.stringify([field.value,mode.value,query.value]));
      }
      field.onchange=mode.onchange=query.oninput=search;
      get('reset26').onclick=()=>{query.value=field.value=mode.value='';search();};
      search();return;
    }
    let pin=null,zoom=1,center=[360,475];
    const project=([lat,lon])=>[(lon-5.3)*70,(55.45-lat)*111];
    const invert=([x,y])=>[55.45-y/111,x/70+5.3];
    for(const place of Object.keys(cities).sort((a,b)=>a.localeCompare(b,'de')))city.add(new Option(place,place));
    const markers=get('markers26');
    function svg(tag,props,parent=markers){
      const el=document.createElementNS(map.namespaceURI,tag);
      for(const [k,v] of Object.entries(props))el.setAttribute(k,v);
      parent.append(el);return el;
    }
    function drawMap(){
      const radius=pin?parseInt(km.value):0;
      list.replaceChildren();markers.replaceChildren();
      const sites=new Map(),hits=[];
      for(const e of events){
        if(!subjectMatch(e)||last(e)<current||deadline(e))continue;
        const places=[e.place].flat().filter(p=>Object.hasOwn(cities,p)).map(p=>({p,d:pin?distance(pin,cities[p]):0})).filter(x=>!radius||x.d<=radius).sort((a,b)=>a.d-b.d);
        if(!places.length)continue;
        hits.push({e,...places[0],places});
        for(const {p} of places){
          if(!sites.has(p))sites.set(p,[]);
          sites.get(p).push(e);
        }
      }
      const label=city.value||(pin?pin.map(n=>n.toFixed(2)+'°').join(' / '):'Deutschland');
      status.textContent=hits.length+(hits.length===1?' Event':' Events')+(radius?' im Umkreis von '+radius+' km':' deutschlandweit');
      get('info26').textContent=label+' · '+hits.length+(hits.length===1?' Event':' Events');
      if(!pin&&parseInt(km.value))get('info26').textContent='Jetzt einen Ort wählen oder antippen.';
      if(!hits.length)list.append(node('p','','Keine Treffer. Vergrößere den Umkreis oder wähle ein anderes Fach.'));
      hits.sort((a,b)=>a.d-b.d||a.e.date.localeCompare(b.e.date));
      preview(hits,({e,p,d,places})=>show(e,pin?p+' · ca. '+Math.round(d)+' km':places.map(x=>x.p).join(', ')),JSON.stringify([field.value,pin,radius]));
      const w=720/zoom,h=950/zoom;
      const x=Math.max(0,Math.min(720-w,center[0]-w/2)),y=Math.max(0,Math.min(950-h,center[1]-h/2));
      map.setAttribute('viewBox',[x,y,w,h].join(' '));
      const unit=w/Math.max(260,map.clientWidth);
      if(pin){
        const [cx,cy]=project(pin);
        svg('ellipse',{cx,cy,rx:radius*70/(111.195*Math.cos(pin[0]*rad)),ry:radius*111/111.195,fill:'#51f4c025',stroke:'#65facc','stroke-width':2*unit,'stroke-dasharray':5*unit+' '+3*unit});
      }
      const clusters=[];
      for(const [p,es] of sites){
        const [cx,cy]=project(cities[p]);
        let group=clusters.find(g=>Math.hypot(g.cx-cx,g.cy-cy)<unit*31);
        if(!group){group={cx,cy,names:[],items:new Set()};clusters.push(group);}
        group.names.push(p);es.forEach(e=>group.items.add(e));
      }
      const labels=[];
      for(const [name,point] of Object.entries(cities)){
        if(zoom<2&&!['Kiel','Hamburg','Berlin','Köln','Frankfurt am Main','München','Stuttgart','Leipzig','Dresden','Hannover','Bremen','Rostock'].includes(name))continue;
        if(zoom>=2&&!sites.has(name))continue;
        const [px,py]=project(point),txt=name.split(' am ')[0].split(' & ')[0],size=txt.length*3.4+3;
        for(const offset of [24,-24,0]){
          const tx=px,ty=py+offset*unit;
          if(tx-size*unit<x||tx+size*unit>x+w||ty<y+12*unit||ty>y+h-12*unit)continue;
          if(clusters.some(c=>Math.abs(tx-c.cx)<(size+14)*unit&&Math.abs(ty-c.cy)<21*unit)||labels.some(l=>Math.abs(l.tx-tx)<(l.size+size)*unit&&Math.abs(l.ty-ty)<15*unit))continue;
          svg('text',{x:tx,y:ty+4*unit,'text-anchor':'middle','font-size':11*unit,fill:'#fff','font-weight':600,stroke:'#211633','stroke-width':3*unit,'paint-order':'stroke','pointer-events':'none'}).textContent=txt;
          labels.push({tx,ty,size});break;
        }
      }
      for(const {cx,cy,names,items} of clusters){
        const title=names.join(', ')+' · '+items.size;
        const multi=names.length>1;
        const g=svg('g',{transform:'translate('+cx+' '+cy+') scale('+unit+')',role:'button',tabindex:'0','aria-label':title,class:'dot26'});
        svg('title',{},g).textContent=title;
        svg('circle',{r:13,fill:multi?'#d7c6ff':'#83e3ff',stroke:'#151127','stroke-width':2},g);
        svg('text',{'text-anchor':'middle',y:4,fill:'#151127','font-size':12,'font-weight':800},g).textContent=items.size;
        g.onclick=event=>{
          event.stopPropagation();
          if(multi&&zoom<12){center=[cx,cy];zoom=Math.min(12,zoom*2.5);drawMap();}
          else {city.value=names[0];setPin(cities[names[0]]);}
        };
        g.onkeydown=ev=>{ev.stopPropagation();if(['Enter',' '].includes(ev.key)){ev.preventDefault();g.onclick(ev);}};
      }
      if(pin){
        const [cx,cy]=project(pin);
        const tag=svg('g',{transform:'translate('+cx+' '+cy+') scale('+unit+')','pointer-events':'none'});
        svg('path',{d:'M0 0 Q-13 -16 -13 -24 A13 13 0 1 1 13 -24 Q13 -16 0 0Z',fill:'#ff729e',stroke:'white','stroke-width':1.7},tag);
        svg('circle',{cx:0,cy:-24,r:4.7,fill:'white'},tag);
      }
    }
    function setPin(p){
      pin=p;center=project(p);if(!parseInt(km.value))km.value='50 km';
      drawMap();
    }
    map.onclick=ev=>{
      const pt=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(map.getScreenCTM().inverse());
      city.value='';setPin(invert([pt.x,pt.y]));
    };
    map.onkeydown=ev=>{
      const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ev.key];
      if(!delta)return;
      ev.preventDefault();city.value='';
      setPin(invert((pin?project(pin):center).map((v,i)=>Math.min(i?950:720,Math.max(0,v+delta[i]*10/zoom)))));
    };
    city.onchange=()=>{if(city.value)setPin(cities[city.value]);else reset();};
    km.onchange=()=>{if(!parseInt(km.value)){reset();return;}drawMap();};
    field.onchange=drawMap;
    function reset(){pin=null;zoom=1;center=[360,475];km.value='0';city.value='';drawMap();}
    get('reset26').onclick=()=>{field.value='';reset();};
    document.querySelectorAll('.zoom26 button').forEach((btn,i)=>btn.onclick=()=>{zoom=Math.min(12,Math.max(1,zoom*(i?.5:2)));drawMap();});
    let width=map.clientWidth;
    new ResizeObserver(()=>{if(width!==map.clientWidth){width=map.clientWidth;drawMap();}}).observe(map);
    drawMap();
  }

  const directory26 = [["begabt", "DEUTSCHE SCHÜLERAKADEMIE", "https://www.schuelerakademien.de/deutsche-schuelerakademie"], ["begabt", "ENRICHMENT", "https://enrichment.schleswig-holstein.de/content/index.php"], ["begabt", "Club der Ehemaligen", "https://www.cde-ev.de/"], ["begabt", "JUGENDBILDUNG IN GESELLSCHAFT UND WISSENSCHAFT", "https://jgw-ev.de/"], ["begabt", "JUNIORSTUDIUM", "https://de.wikipedia.org/wiki/Juniorstudium"], ["begabt", "MINT-EC", "https://www.begabungslotse.de/anbieter/mint-ec-nationale-excellence-schulnetzwerk"], ["biologie", "INTERNATIONAL YOUTH NEUROSCIENCE ASSOCIATION", "https://youthneuro.org"], ["biologie", "INTERNATIONALE BIOLOGIEOLYMPIADE", "https://www.scienceolympiaden.de/ibo"], ["biologie", "BUNDESPREIS ECODESIGN", "https://bundespreis-ecodesign.de/de"], ["biologie", "BUNDESUMWELTWETTBEWERB", "https://www.scienceolympiaden.de/buw"], ["biologie", "BIO-LOGISCH!", "https://www.bio-logisch-nrw.de/"], ["biologie", "INTERNATIONAL GENETICALLY ENGINEERED MACHINE", "https://competition.igem.org/"], ["biologie", "DEUTSCHER JUGEND-NATURSCHUTZPREIS", "https://www.bfn.de/deutscher-jugend-naturschutzpreis"], ["biologie", "MEERESWETTBEWERB", "https://www.meeresstiftung.de/meereswettbewerb"], ["chemie", "INTERNATIONALE CHEMIEOLYMPIADE", "https://www.scienceolympiaden.de/icho"], ["chemie", "GESELLSCHAFT DEUTSCHER CHEMIKER", "https://www.gdch.de/"], ["chemie", "FERIENPRAKTIKUM UHH", "https://www.chemie.uni-hamburg.de/studium/ferienkurse.html"], ["deutsch", "LÜBECKER JUGENDBUCHTAGE", "https://buecherpiraten.de/de/jugendbuchtage"], ["deutsch", "VORLESEWETTBEWERB", "https://www.vorlesewettbewerb.de/"], ["deutsch", "TREFFEN JUNGER AUTOR*INNEN", "https://www.berlinerfestspiele.de/treffen-junge-szene/treffen-junger-autorinnen"], ["deutsch", "DEUTSCHE LINGUISTIK-OLYMPIADE", "https://linguistikolympiade.de"], ["geographie", "DIERCKE WISSEN", "https://diercke.de/wissen"], ["geographie", "GIS DAY", "https://www.gisday.com/en-us/overview"], ["geographie", "DEUTSCHER KONGRESS FÜR GEOGRAPHIE", "https://geographie.de/dkg27/"], ["geschichte", "GESCHICHTSWETTBEWERB DES BUNDESPRÄSIDENTEN", "https://koerber-stiftung.de/projekte/geschichtswettbewerb/"], ["informatik", "GIRLS CODE @ CAU KIEL", "https://www.uni-kiel.de/de/tf/detailansicht/news/girls-codecau-kiel"], ["informatik", "JUGENDWETTBEWERB INFORMATIK", "https://jwinf.de/"], ["informatik", "BUNDESWETTBEWERB INFORMATIK", "https://bwinf.de/bundeswettbewerb/"], ["informatik", "INTERNATIONALE INFORMATIKOLYMPIADE", "https://bwinf.de/olympiade/"], ["informatik", "BUNDESWETTBEWERB KÜNSTLICHE INTELLIGENZ", "https://www.bw-ki.de/"], ["informatik", "JUGEND HACKT", "https://jugendhackt.org/"], ["informatik", "FIRST ROBOTICS", "https://www.firstinspires.org/"], ["informatik", "GAUSS-WORKSHOPS", "https://www.gauss-centre.eu/trainingsworkshops"], ["informatik", "CODERDOJO", "https://www.coderdojo.de/"], ["informatik", "INFORMATIK-BIBER", "https://wettbewerb.informatik-biber.de/index.php?action=welcome"], ["informatik", "PAIR", "https://pair.camp/"], ["informatik", "INFOSPHERE · RWTH AACHEN", "https://www.infosphere.rwth-aachen.de/go/id/bphaef/"], ["kunst", "DEUTSCHER JUGENDFOTOPREIS", "https://www.jugendfotopreis.de/home.html"], ["kunst", "YOUNGARTS", "https://youngarts.org/programs/"], ["kunst", "YOUNG ARTISTS AND AUTHORS SHOWCASE", "https://sistercities.org/what-we-do/programs/yaas/"], ["kunst", "INTERNATIONAL YOUTH COMPETITION", "https://internationalyouthcompetition.org/"], ["kunst", "JUGEND GESTALTET", "https://jugendgestaltet.de/"], ["kunst", "PROJEKTFABRIK SUMMERCAMP", "https://www.projektfabrik.org/index.php/summercamp-2025.html"], ["kunst", "INTERNATIONAL YOUTH MEDIA SUMMIT", "https://iyms.org/"], ["kunst", "JUGEND CREATIV", "https://www.jugendcreativ.de/Mitmachen/"], ["kunst", "BUNDESFESTIVAL JUNGER FILM", "https://junger-film.de/"], ["kunst", "SCHULTHEATER DER LÄNDER", "https://schul.theater/"], ["mathematik", "BUNDESWETTBEWERB MATHEMATIK", "https://www.mathe-wettbewerbe.de/bundeswettbewerb-mathematik"], ["mathematik", "INTERNATIONALE MATHEMATIK-OLYMPIADE", "https://www.imo-official.org/?language=de"], ["mathematik", "KÄNGURU-WETTBEWERB", "https://www.mathe-kaenguru.de"], ["mathematik", "MATHECLUB BONN", "https://www.mathematics.uni-bonn.de/de/outreach/fuer-schuelerinnen-und-lehrerinnen/bonner-matheclub"], ["mathematik", "MATHE IM ADVENT", "https://www.mathe-im-advent.de/de/"], ["mathematik", "INTERNATIONAL YOUTH MATH CHALLENGE", "https://iymc.info/de/"], ["mathematik", "EUROPEAN SUMMER PROGRAM IN RATIONALITY", "https://espr.camp/"], ["mathematik", "MATHEMATIK-OLYMPIADE", "https://www.mathe-wettbewerbe.de/mathematik-olympiade"], ["mathematik", "MATHE HOCH SH", "https://www.mathe-sh.de/"], ["mathematik", "TAG DER MATHEMATIK", "https://zfm.education/tdm/"], ["mathematik", "EUROPEAN GIRLS’ MATHEMATICAL OLYMPIAD", "https://www.egmo.org/egmos/egmo16/"], ["mathematik", "COMAP · MCM & ICM", "https://www.contest.comap.com/undergraduate/contests/mcm/instructions.php"], ["mathematik", "INTERNATIONAL MATHEMATICS COMPETITION", "https://www.imc-math.org.uk/?item=info&year=2027"], ["mathematik", "KONFERENZ DER MATHEMATIKFACHSCHAFTEN", "https://die-koma.org/"], ["mathematik", "DMV-STUDIERENDENKONFERENZ", "https://www.mathematik.de/stukon"], ["musik", "JUGEND MUSIZIERT", "https://www.jugend-musiziert.org/"], ["musik", "JUGEND KOMPONIERT", "https://www.jugend-komponiert.org/jugend-komponiert/bundeswettbewerb-jugend-komponiert"], ["musik", "BUNDESWETTBEWERB GESANG", "https://www.bwgesang.de/mc/"], ["musik", "GLOBAL YOUNG MUSICIANS COMPETITION", "https://young-musicians.online/"], ["musik", "INTERNATIONAL YOUTH MUSIC COMPETITION", "https://www.internationalyouthmusiccompetitions.org/"], ["musik", "PODIUM JAZZ.POP.ROCK", "https://musikderjugend.at/podium-jazzpoprock"], ["musik", "JUGEND JAZZT", "https://www.jugendjazzt.eu/startseite"], ["musik", "ROCK UND POP SCHULE KIEL", "https://www.rockpopschule.de/"], ["philosophie", "INTERNATIONAL PHILOSOPHY OLYMPIAD", "http://www.philosophy-olympiad.org/"], ["philosophie", "ESSAYWETTBEWERB DER DGPhil", "https://phil-essay.de/"], ["physik", "jDPG · MAFIHE", "https://www.dpg-physik.de/vereinigungen/fachuebergreifend/ak/akjdpg/events/internationales"], ["physik", "jDPG · PSSF", "https://www.dpg-physik.de/vereinigungen/fachuebergreifend/ak/akjdpg/events/internationales"], ["physik", "ICPS · INTERNATIONAL CONFERENCE OF PHYSICS STUDENTS", "https://iaps.info/events/icps/"], ["physik", "GIPE · GERMAN ITALIAN PHYSICS EXCHANGE", "https://www.dpg-physik.de/vereinigungen/fachuebergreifend/ak/akjdpg/events/internationales"], ["physik", "DOPPLERS", "https://www.dpg-physik.de/veranstaltungen/2027/dopplers-2027"], ["physik", "BEAMLINE FOR SCHOOLS", "https://beamlineforschools.cern/"], ["physik", "INTERNATIONAL OLYMPIAD OF ASTRONOMY AND ASTROPHYSICS", "https://ioaa-germany.de/"], ["physik", "INTERNATIONALE PHYSIKOLYMPIADE", "https://www.scienceolympiaden.de/ipho"], ["physik", "GERMAN YOUNG PHYSICISTS TOURNAMENT", "https://www.gypt.org/wettbewerb.html"], ["physik", "PHYSICS CUP", "https://physicscup.ee/"], ["physik", "HIGHLIGHTS DER PHYSIK", "https://www.highlights-physik.de/"], ["physik", "PHYSIK-MARATHON", "https://physikmarathon.de/"], ["physik", "PHYSICS BRAWL", "https://physicsbrawl.org/"], ["physik", "DEUTSCHE PHYSIKALISCHE GESELLSCHAFT", "https://www.dpg-physik.de/"], ["physik", "SATURDAY MORNING PHYSICS", "https://www.uni-kiel.de/de/detailansicht/news/saturday-morning-physics-1"], ["physik", "VEGA", "https://vega-astro.de/"], ["physik", "INTERNATIONAL ASSOCIATION OF PHYSICS STUDENTS (IAPS)", "https://iaps.info/"], ["physik", "STUDENT SOLVAY EDUCATION PROGRAM CERN", "https://solvay-education-programme.web.cern.ch/student-camps"], ["physik", "ORPHEUS · PHYSIKSEMINARE", "https://www.orpheus-verein.de/de/anmeldung/index/"], ["physik", "JUNGE DEUTSCHE PHYSIKALISCHE GESELLSCHAFT", "https://www.dpg-physik.de/vereinigungen/fachuebergreifend/ak/akjdpg"], ["physik", "ELB-AKADEMIE", "https://www.desy.de/schule/schuelerlabore/standort_hamburg/elb_akademie"], ["physik", "JULAB · SUPRALEITUNG", "https://buchungjulab.fz-juelich.de/de/index/thema/supraleitung10.htm"], ["physik", "ESA · GEANT4 SPACE USERS WORKSHOP", "https://indico.esa.int/event/699/overview"], ["politik", "EUROPEAN YOUTH PARLIAMENT", "https://eyp.de/"], ["politik", "JUGEND DEBATTIERT", "https://www.jugend-debattiert.de/"], ["politik", "PLANSPIEL BÖRSE", "https://www.planspiel-boerse.de/"], ["politik", "SCHÜLERWETTBEWERB DER bpb", "https://www.bpb.de/lernen/angebote/schuelerwettbewerb/"], ["psychologie", "DIDACTA", "https://www.didacta-hannover.de/"], ["psychologie", "DGVT-KONGRESS", "https://www.dgvt-kongress.de/"], ["psychologie", "BE-IN PSYCHOLOGIE!", "https://www.bdp-verband.de/be-in"], ["recht", "JESSUP MOOT COURT", "https://www.jura.fu-berlin.de/fachbereich/einrichtungen/oeffentliches-recht/lehrende/kriegerh/Jessup-2027/index.html"], ["recht", "FAKULTÄTSKARRIERETAG JURA", "https://iqb.de/events/jurakarriere/"], ["sport", "JUGEND TRAINIERT FÜR OLYMPIA & PARALYMPICS", "https://www.jugendtrainiert.com/"], ["sport", "DEUTSCHE HOCHSCHULMEISTERSCHAFTEN", "https://www.adh.de/wettkampf/national/"], ["sport", "ALLGEMEINER DEUTSCHER HOCHSCHULSPORTVERBAND", "https://www.adh.de/"], ["sprachen", "THE BIG CHALLENGE", "https://www.thebigchallenge.com/de"], ["sprachen", "INTERNET-TEAMWETTBEWERB FRANZÖSISCH", "https://www.institutfrancais.de/de/bildung/lehrprojekte/alle-unsere-lehrprojekte/internet-teamwettbewerb"], ["sprachen", "DEUTSCH-FRANZÖSISCHES JUGENDWERK", "https://www.dfjw.org/"], ["sprachen", "BUNDESWETTBEWERB FREMDSPRACHEN", "https://www.bundeswettbewerb-fremdsprachen.de"], ["sprachen", "INTERNATIONAL LINGUISTICS CHALLENGE", "https://lingchallenge.org/en/index"], ["sprachen", "INTERNATIONAL LINGUISTICS OLYMPIAD", "https://ioling.org/index.html"], ["sprachen", "SPRACHZERTIFIKATE", "https://www.europaeischer-referenzrahmen.de/sprachzertifikate.php"], ["stipendien", "START-STIPENDIUM", "https://start-stiftung.de/fuer-schueler/fragen-antworten/"], ["stipendien", "HANS-BÖCKLER-STIFTUNG · (FACH-)ABITUR", "https://www.boeckler.de/de/bewerbungsfristen-2669.htm"], ["stipendien", "STUDIENSTIFTUNG DES DEUTSCHEN VOLKES", "https://www.studienstiftung.de/infos-fuer-studierende-und-vorschlagende/bewerbung-und-auswahl/selbstbewerbung-um-ein-stipendium-der-studienstiftung"], ["stipendien", "STUDIENFÖRDERWERK KLAUS MURMANN", "https://www.sdw.org/studierende-und-promovierende/stipendien-fuer-studierende/"], ["stipendien", "HANS-BÖCKLER-STIFTUNG", "https://www.boeckler.de/de/bewerbungsfristen-2669.htm"], ["stipendien", "HEINRICH-BÖLL-STIFTUNG", "https://www.boell.de/de/stipendium-studium?dimension1=sw"], ["stipendien", "SBB · AUFSTIEGSSTIPENDIUM", "https://www.sbb-stipendien.de/aufstiegsstipendium/bewerben/termine-und-fristen"], ["stipendien", "SBB · WEITERBILDUNGSSTIPENDIUM", "https://www.sbb-stipendien.de/weiterbildungsstipendium/bewerben"], ["stipendien", "PARLAMENTARISCHES PATENSCHAFTS-PROGRAMM", "https://www.bundestag.de/europa_internationales/ppp/"], ["stipendien", "ERASMUS+ · AUSLANDSSTUDIUM", "https://erasmus-plus.ec.europa.eu/de/opportunities/individuals/students/studying-abroad"], ["stipendien", "FULBRIGHT · STUDIENSTIPENDIUM USA", "https://www.fulbright.de/stipendien/programm/studienstipendium-uni-und-haw-1"], ["stipendien", "DEUTSCHLANDSTIPENDIUM", "https://www.deutschlandstipendium.de/"], ["stipendien", "AVICENNA-STUDIENWERK", "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/avicenna-studienwerk/"], ["stipendien", "CUSANUSWERK", "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/cusanuswerk-ev/"], ["stipendien", "ERNST LUDWIG EHRLICH STUDIENWERK", "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/ernst-ludwig-ehrlich-studienwerk/"], ["stipendien", "EVANGELISCHES STUDIENWERK VILLIGST", "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/evangelisches-studienwerk-ev-villigst/"], ["stipendien", "FRIEDRICH-EBERT-STIFTUNG", "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/friedrich-ebert-stiftung/"], ["stipendien", "FRIEDRICH-NAUMANN-STIFTUNG FÜR DIE FREIHEIT", "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/friedrich-naumann-stiftung-fuer-die-freiheit/"], ["stipendien", "HANNS-SEIDEL-STIFTUNG", "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/hanns-seidel-stiftung/"], ["stipendien", "KONRAD-ADENAUER-STIFTUNG", "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/konrad-adenauer-stiftung/"], ["stipendien", "ROSA-LUXEMBURG-STIFTUNG", "https://stipendiumplus.de/die-werke/die-begabtenfoerderungswerke-im-profil/rosa-luxemburg-stiftung/"], ["stipendien", "GUSTAV-ADOLF-WERK · THEOLOGIE", "https://www.gustav-adolf-werk.de/stipendien.html"], ["stipendien", "CLAUSSEN-SIMON-STIFTUNG · B-FIRST", "https://www.claussen-simon-stiftung.de/de/wissenschaft-hochschule/bfirst/"], ["stipendien", "CLAUSSEN-SIMON-STIFTUNG · MASTER PLUS", "https://www.claussen-simon-stiftung.de/de/wissenschaft-hochschule/masterplus/bewerbung/"], ["stipendien", "REEMTSMA BEGABTENFÖRDERUNGSWERK", "https://reemtsma-stipendium.de/bewerbung-faq/"], ["technik", "ROBOCUP", "https://2027.robocup.org/de/"], ["technik", "WORLD ROBOT OLYMPIAD", "https://www.worldrobotolympiad.de/"], ["technik", "FIRST LEGO LEAGUE", "https://www.first-lego-league.org/en/2026-27-season/bioglow"], ["technik", "JUNIOR.ING", "https://www.junioring.ingenieure.de/"], ["technik", "FORMULA STUDENT GERMANY", "https://www.formulastudent.de/"], ["technik", "MAKER FAIRE HANNOVER", "https://maker-faire.de/hannover/"], ["wissenschaften", "INTERNATIONALE JUNIORSCIENCEOLYMPIADE", "https://www.scienceolympiaden.de/ijso"], ["wissenschaften", "EUROPEAN OLYMPIAD OF EXPERIMENTAL SCIENCE", "https://www.scienceolympiaden.de/eoes"], ["wissenschaften", "JUGEND FORSCHT", "https://www.jugend-forscht.de"], ["wissenschaften", "EUROPEAN UNION CONTEST FOR YOUNG SCIENTISTS", "https://www.eucys2025.eu/en/"], ["wissenschaften", "DEUTSCHES JUNGFORSCHERNETZWERK", "https://www.juforum.de"], ["wissenschaften", "PINT OF SCIENCE", "https://pintofscience.de"], ["wissenschaften", "SCIENCECOLLEGE", "https://sciencecollege.de/"], ["wissenschaften", "BONDING · RWTH AACHEN", "https://firmenkontaktmesse.de/aachen/messe/die-messe"]];
  if (strip) setup();
  refresh();
  setInterval(refresh,60000);
  document.addEventListener('visibilitychange',refresh);
})();
