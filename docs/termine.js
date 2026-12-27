// Pro Eintrag ein Stichtag in deutscher Ortszeit. Bei mehrtägigen Runden den Beginn kennzeichnen.
(() => {
  const subjects = {
    physik:'Physik', mathematik:'Mathematik', philosophie:'Philosophie',
    geschichte:'Geschichte', politik:'Politik', chemie:'Chemie', informatik:'Informatik',
    musik:'Musik', begabt:'Begabtenförderung', sprachen:'Sprachen', biologie:'Biologie',
    geographie:'Geographie', wissenschaften:'Wissenschaften', kunst:'Kunst'
  };
  const category = {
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
  // Start, Titel, Kurztext, Quelle, optional letzter Veranstaltungstag (inklusive).
  // Die Startseite zeigt je fünf, jede Fachseite alle hinterlegten Termine.
  const events = [
    ['2026-11-10', 'IAPS School Day', 'Physik des Wetters · internationale Schulaktion', 'school'],
    ['2026-12-01', 'Beamline for Schools', 'Start der Einreichung beim CERN', 'beam'],
    ['2027-01-07', 'jDPG-Theoworkshop', 'Symmetries in Physics · Altleiningen', 'theo', '2027-01-10'],
    ['2027-03-09', 'ATLAS-Masterclass', 'Netzwerk Teilchenwelt · Dresden', 'dresden'],
    ['2027-03-09', 'ATLAS-Masterclass', 'Netzwerk Teilchenwelt · Mainz', 'mainz'],
    ['2027-03-10', 'JuLab · Supraleitung', 'Experimentiertag für Schulklassen · Jülich', 'julab'],
    ['2027-03-11', 'JuLab · Supraleitung', 'Experimentiertag für Schulklassen · Jülich', 'julab'],
    ['2027-03-12', 'Beamline for Schools', 'CERN · Abgabeschluss um 23:59 Uhr MEZ', 'beam'],
    ['2027-03-12', 'JuLab · Supraleitung', 'Experimentiertag für Schulklassen · Jülich', 'julab'],
    ['2027-03-17', 'JuLab · Supraleitung', 'Experimentiertag für Schulklassen · Jülich', 'julab'],
    ['2027-03-18', 'JuLab · Supraleitung', 'Experimentiertag für Schulklassen · Jülich', 'julab'],
    ['2027-03-19', 'JuLab · Supraleitung', 'Experimentiertag für Schulklassen · Jülich', 'julab'],
    ['2027-04-01', 'Orpheus-Seminar', 'Heidelberg · für Schülerinnen und Schüler', 'orpheus', '2027-04-04'],
    ['2027-04-02', 'Bad Honnef Physics School', 'Maschinelles Lernen für atomistische Simulationen', 'ml', '2027-04-07'],
    ['2027-04-08', 'DPG-Laborbesichtigung', 'Leybold Vacuum · Köln', 'leybold'],
    ['2027-04-09', 'DPG-Laborbesichtigung', 'Fraunhofer ISE · Freiburg', 'ise'],
    ['2027-04-13', 'DPG-Laborbesichtigung', 'Infineon Technologies · Neubiberg', 'infineon'],
    ['2027-04-14', 'DPG-Laborbesichtigung', 'Basycon · online', 'basycon'],
    ['2027-04-22', 'DPG-Laborbesichtigung', 'Helmholtz-Zentrum Dresden-Rossendorf', 'rossendorf'],
    ['2027-05-01', 'IAPS · PLANCKS', 'Internationales Finale · San Pedro Sula, Honduras', 'plancks', '2027-05-05'],
    ['2027-05-10', 'DPG-Laborbesichtigung', 'Medizinische Universität Lausitz – Carl Thiem', 'lausitz'],
    ['2027-05-28', 'DPG-Laborbesichtigung', 'Heraeus Quarzglas · Kleinostheim', 'heraeus'],
    ['2027-06-02', 'JuLab · Supraleitung', 'Experimentiertag für Schulklassen · Jülich', 'julab'],
    ['2027-06-03', 'JuLab · Supraleitung', 'Experimentiertag für Schulklassen · Jülich', 'julab'],
    ['2027-06-04', 'JuLab · Supraleitung', 'Experimentiertag für Schulklassen · Jülich', 'julab'],
    ['2027-06-09', 'ESA · Geant4 Space Users Workshop', 'Strahlungssimulation · Noordwijk, Niederlande', 'esa', '2027-06-11'],
    ['2027-06-09', 'JuLab · Supraleitung', 'Experimentiertag für Schulklassen · Jülich', 'julab'],
    ['2027-06-11', 'JuLab · Supraleitung', 'Experimentiertag für Schulklassen · Jülich', 'julab'],
    ['2027-06-14', 'DPG-Fortbildung Optik', 'Bad Honnef · auch für Lehramtsstudierende', 'optik', '2027-06-18'],

    ['2026-07-09','Deutsche SchülerAkademie','Roßleben','dsa26','2026-07-25'],
    ['2026-08-16','QuantenAkademie','Jülich','dsa26','2026-08-31'],
    ['2026-08-18','JGW-SchülerAkademie','Papenburg 2','dsa26','2026-08-30'],
    ['2026-10-06','Bundeswettbewerb Fremdsprachen','Anmeldeschluss für SOLO, SOLO Plus und TEAM Schule','bwfs'],
    ['2026-11-18','GIS Day','Aktionstag für Geographie und Karten','gis'],
    ['2027-01-14','Bundeswettbewerb Fremdsprachen','SOLO · Einsendeschluss','bwfs'],
    ['2026-09-01','Geschichtswettbewerb des Bundespräsidenten','Start der 30. Runde','historisch'],
    ['2026-10-01','jugend creativ','Start der 57. Wettbewerbsrunde','kreativ'],
    ['2026-10-01','Planspiel Börse','Spielstart','boerse'],
    ['2026-11-11','Planspiel Börse','Registrierungsschluss','boerse'],
    ['2027-01-25','Planspiel Börse','Spielende','boerse'],
    ['2027-02-03','Geschichtswettbewerb','Online-Sprechstunde für Teilnehmende · 16–17 Uhr','historisch'],
    ['2027-02-04','Geschichtswettbewerb','Online-Sprechstunde für Tutorinnen und Tutoren · 16–17 Uhr','historisch'],
    ['2027-02-15','Bundeswettbewerb Fremdsprachen','TEAM Schule · Einsendeschluss','team'],
    ['2027-02-16','Philosophische Winterakademie','Bundesentscheid in Münster','winter','2027-02-19'],
    ['2027-02-18','jugend creativ','Bundesweiter Abgabeschluss','kreativ'],
    ['2027-05-13','Jugend musiziert','Bundeswettbewerb in Bonn','bonn','2027-05-19'],
    ['2027-06-11','Diercke WISSEN','Bundesfinale','diercke'],
    ['2027-09-13','Deutscher Kongress für Geographie','Bonn · mit Tag der Jungen Geographie','dkg','2027-09-17'],
    ['2027-06-27','SchülerAkademie','Homburg/Saar','akademie','2027-07-11'],
    ['2027-07-15','Deutsche SchülerAkademie','Roßleben','akademie','2027-07-31'],
    ['2027-07-19','Schülerakademie China','Sommerakademie','akademie','2027-08-03'],
    ['2027-07-20','JGW-SchülerAkademie','Papenburg 1','akademie','2027-08-01'],
    ['2027-07-22','Deutsche SchülerAkademie','Clemenswerth','akademie','2027-08-07'],
    ['2027-07-22','Deutsche SchülerAkademie','Grovesmühle','akademie','2027-08-07'],
    ['2027-07-22','Deutsche SchülerAkademie','Torgelow','akademie','2027-08-07'],
    ['2027-07-29','Deutsche SchülerAkademie','Waldenburg (Sachsen)','akademie','2027-08-14'],
    ['2027-08-03','JGW-SchülerAkademie','Papenburg 2','akademie','2027-08-15'],
    ['2027-08-12','Deutsche SchülerAkademie','Schwäbisch Gmünd','akademie','2027-08-28'],
    ['2027-08-15','QuantenAkademie','Sommerakademie','akademie','2027-08-30'],
    ['2027-08-17','JGW-NachhaltigkeitsAkademie','Sommerakademie','akademie','2027-08-31'],
    ['2026-11-15','Jugend musiziert','Anmeldeschluss für 2027','jumu'],
    ['2026-11-19','Philosophischer Essay','Einsendeschluss','essay'],
    ['2026-11-23','Jugendwettbewerb Informatik','Abgabeschluss der dritten Runde','bwinf'],
    ['2027-01-21','Bundeswettbewerb Fremdsprachen','SOLO · Wettbewerbstag','bwfs'],
    ['2027-02-28','Geschichtswettbewerb des Bundespräsidenten','Einsendeschluss um 23:59 Uhr','koerber'],
    ['2027-03-19','DOPPLERS','Physik-Teamwettbewerb für Studierende · Heidelberg','dopplers','2027-03-21'],
    ['2026-09-25','BiologieOlympiade','Ende der ersten Runde','ibo'],
    ['2026-11-01','JuniorScienceOlympiade','Start der Aufgabenrunde','ijso'],
    ['2026-11-09','Informatik-Biber','Start der Biberwochen','bwinf'],
    ['2026-11-10','PhysikOlympiade','Zweite Runde','ipho'],
    ['2026-11-11','JuniorScienceOlympiade','Beginn des Trainingsseminars','ijso'],
    ['2026-11-20','ChemieOlympiade','Zweite Runde','icho'],
    ['2026-11-23','Bundeswettbewerb Informatik','Abgabeschluss der ersten Runde','bwinf'],
    ['2026-11-27','BiologieOlympiade','Ende der zweiten Runde','ibo'],
    ['2026-11-30','Jugend forscht','Anmeldeschluss für die Runde 2027','forschung'],
    ['2026-12-01','Känguru der Mathematik','Anmeldestart für Schulen','math'],
    ['2026-12-02','JuniorScienceOlympiade','Auftakt der 23. internationalen Olympiade','ijso'],
    ['2026-12-18','PhysikOlympiade','Ergebnisse der zweiten Runde','ipho'],
    ['2026-12-24','Mathe im Advent','Letzte Tagesaufgabe','advent'],
    ['2027-01-15','JuniorScienceOlympiade','Anmeldeschluss','ijso'],
    ['2027-01-31','Känguru der Mathematik','Anmeldeschluss für Schulen','math'],
    ['2027-02-01','PhysikOlympiade','Start der Bundesrunde','ipho'],
    ['2027-02-01','Jugendwettbewerb Informatik','Start des Probewettbewerbs','bwinf'],
    ['2027-02-14','BiologieOlympiade','Start der dritten Runde','ibo'],
    ['2027-02-16','JuniorScienceOlympiade','Start des IJSOquiz','ijso'],
    ['2027-02-21','ChemieOlympiade','Start der Bundesrunde','icho'],
    ['2027-02-22','Jugendwettbewerb Informatik','Start der ersten Runde','bwinf'],
    ['2027-03-20','PhysikOlympiade','Start der Finalrunde','ipho'],
    ['2027-04-08','Känguru der Mathematik','Wettbewerbstag','math'],
    ['2027-04-26','JuniorScienceOlympiade','Start der Klausurrunde','ijso'],
    ['2027-05-17','BiologieOlympiade','Start der vierten Runde','ibo'],
    ['2027-07-04','PhysikOlympiade','Auftakt der 57. internationalen Olympiade','ipho'],
    ['2027-07-18','BiologieOlympiade','Auftakt in Warschau','ibo'],
    ['2027-09-20','JuniorScienceOlympiade','Start des Bundesfinales','ijso']
  ].sort((a,b) => a[0].localeCompare(b[0]));
  const berlin = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Berlin'});
  const strip = document.querySelector('.subject-strip');
  function showNow() {
    const list = strip.querySelector('ol');
    const marker = list.querySelector('.now-edge');
    if (!marker) return;
    const step = list.children[1]?.offsetLeft - list.children[0].offsetLeft || 0;
    const position = marker.offsetLeft - list.firstElementChild.offsetLeft;
    const slots = step ? Math.round(list.clientWidth / step) : 1;
    list.scrollTo({left:Math.max(0,position - Math.floor(slots/2)*step),behavior:'instant'});
  }
  function setUpStrip() {
    const list = strip.querySelector('ol');
    const [back, forward] = strip.querySelectorAll('button');
    const reset = document.createElement('button');
    reset.className = 'jump-now';
    reset.type = 'button';
    reset.textContent = '↺ Jetzt';
    reset.setAttribute('aria-label','Zur Gegenwart springen');
    reset.onclick = showNow;
    strip.querySelector('.strip-head h2').after(reset);
    function sync() {
      back.disabled = list.scrollLeft <= 2;
      forward.disabled = list.scrollWidth - list.clientWidth - list.scrollLeft <= 2;
      reset.hidden = strip.querySelector('.strip-nav').hidden = list.scrollWidth <= list.clientWidth + 2;
    }
    function slide(direction) {
      const step = list.children[1].offsetLeft - list.children[0].offsetLeft;
      list.scrollBy({left:step * direction});
    }
    back.onclick = () => slide(-1);
    forward.onclick = () => slide(1);
    list.addEventListener('scroll',sync,{passive:true});
    new ResizeObserver(() => { showNow(); sync(); }).observe(list);
    strip.hidden = false;
  }
  if (strip) setUpStrip();
  // Nur Wiederholungen bündeln. Runden und Fristen bleiben eigene Einträge.
  const series = new Set(['ATLAS-Masterclass', 'JuLab · Supraleitung', 'DPG-Laborbesichtigung']);
  function groupedEvents(today) {
    const groups = new Map(), result = [];
    for (const event of events) {
      const [date, title, , source] = event;
      if (category[source] !== 'physik' || !series.has(title)) {
        result.push(event);
        continue;
      }
      const key = title + date.slice(0,4);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(event);
    }
    for (const rows of groups.values()) {
      const next = rows.find(e => (e[4] || e[0]) >= today) || rows[rows.length-1];
      const entry = next.slice();
      if (rows.length > 1) entry[5] = rows;
      result.push(entry);
    }
    return result.sort((a,b) => a[0].localeCompare(b[0]));
  }

  function addChoices(li, rows, today) {
    const button = document.createElement('button');
    const count = new Set(rows.map(e => e[0])).size;
    button.textContent = count === 1 ? 'Alle Standorte (' + rows.length + ')' : 'Alle Termine (' + rows.length + ')';
    button.setAttribute('aria-haspopup','dialog');
    button.style.cssText = 'background:none;border:0;color:var(--fachfarbe,#98e4ff);font:inherit;font-size:.81rem;padding:5px 8px;cursor:pointer;text-decoration:underline;text-underline-offset:3px';
    button.onclick = () => {
      const panel = document.createElement('dialog');
      panel.style.cssText = 'background:#181128;color:#eeeaff;border:1px solid #69548c;border-radius:18px;width:min(92vw,480px);max-height:80dvh;padding:18px;box-shadow:0 0 0 100vmax #05020cba';
      panel.setAttribute('aria-label',rows[0][1]);
      const close = document.createElement('button');
      close.textContent = 'Schließen';
      close.className = 'btn';
      close.style.cssText = 'float:right;cursor:pointer;padding:7px 10px';
      close.onclick = () => panel.close();
      const heading = document.createElement('h2');
      heading.textContent = rows[0][1];
      heading.style.cssText = 'font-size:1.05rem;margin:5px 0 20px;overflow-wrap:anywhere';
      panel.append(close,heading);
      for (const [date,,detail,source,end] of rows) {
        const link = document.createElement('a');
        link.href = sources[source];
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.style.cssText = 'clear:both;display:block;padding:12px 4px;color:#eeeaff;border-top:1px solid #453657;text-decoration:none';
        const label = document.createElement('strong');
        label.style.cssText = 'display:block;color:#86e1ff;font-size:.87rem;margin-bottom:4px';
        label.textContent = date.split('-').reverse().join('.') + ((end || date) < today ? ' · Vorbei' : date === today ? ' · Heute' : '');
        link.append(label, detail + ' ↗');
        panel.append(link);
      }
      panel.onclose = () => panel.remove();
      document.body.append(panel);
      panel.showModal();
    };
    li.append(button);
  }
  let current;
  function refresh() {
    const today = berlin.format(new Date());
    if (current === today) return;
    current = today;
    const visible = groupedEvents(today);
    function render(id, rows) {
      const list = document.getElementById(id);
      list.replaceChildren();
      for (const [date,title,detail,source,end,choices] of (strip ? rows : rows.slice(0,5))) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = sources[source];
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        const time = document.createElement('time');
        time.dateTime = date;
        time.textContent = (date === today ? 'Heute · ' : '') + date.split('-').reverse().join('.');
        if (end) {
          const first = date.slice(0,7) === end.slice(0,7) ? date.slice(-2)+'.' : date.split('-').reverse().join('.');
          time.textContent = first + '–' + end.split('-').reverse().join('.');
          if (date <= today && today <= end) time.textContent = 'Läuft · ' + time.textContent;
        }
        const badge = document.createElement('span');
        badge.className = 'fach fach-' + category[source];
        badge.textContent = subjects[category[source]];
        const row = document.createElement('div');
        row.className = 'date-row';
        if (strip) {
          const past = (end || date) < today;
          li.classList.toggle('finished', past);
          if (past) time.textContent += ' · Vorbei';
          row.append(time);
        } else row.append(time,badge);
        const name = document.createElement('strong');
        name.textContent = title;
        const note = document.createElement('span');
        note.textContent = detail;
        a.append(row,name,note);
        li.append(a);
        if (choices) {
          a.style.height = 'auto';
          if (title === 'ATLAS-Masterclass') note.textContent = 'Dresden und Mainz';
          addChoices(li, choices, today);
        }
        list.append(li);
      }
      if (!rows.length) list.textContent = 'Noch keine Termine verfügbar.';
    }
    if (strip) {
      const local = visible.filter(e => category[e[3]] === strip.dataset.subject);
      const isPast = e => (e[4] || e[0]) < today;
      render('termine', [...local.filter(isPast), ...local.filter(e => !isPast(e))]);
      const list = strip.querySelector('ol');
      let first = list.querySelector('li:not(.finished)');
      if (!first && local.length) {
        first = document.createElement('li');
        first.className = 'empty-next';
        first.textContent = 'Noch keine weiteren Termine angekündigt.';
        list.append(first);
      }
      if (first) {
        first.classList.add('now-edge');
        const pin = document.createElement('time');
        pin.dateTime = today;
        pin.className = 'today-pin';
        pin.setAttribute('aria-current','date');
        pin.textContent = 'Jetzt · ' + today.split('-').reverse().join('.');
        first.prepend(pin);
        showNow();
      }
      list.dispatchEvent(new Event('scroll'));
      return;
    }
    render('past', visible.filter(e => (e[4] || e[0]) < today).sort((a,b) => (b[4] || b[0]).localeCompare(a[4] || a[0])));
    render('next', visible.filter(e => (e[4] || e[0]) >= today));
  }
  refresh();
  document.getElementById('y').textContent = current.slice(0,4);
  setInterval(refresh,60000);
  document.addEventListener('visibilitychange',refresh);
})();
