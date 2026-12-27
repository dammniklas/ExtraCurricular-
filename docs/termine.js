// Pro Eintrag ein Stichtag in deutscher Ortszeit. Bei mehrtägigen Runden den Beginn kennzeichnen.
(() => {
  const sources = {
    advent: 'https://www.mathe-im-advent.de/de/',
    forschung: 'https://www.jugend-forscht.de/presse/pressemitteilungen/archiv/endspurt-bei-jugend-forscht-am-30-november-ist-anmeldeschluss-fuer-die-wettbewerbsrunde-2027.html',
    ipho: 'https://www.scienceolympiaden.de/ipho',
    ibo: 'https://www.scienceolympiaden.de/ibo',
    icho: 'https://www.scienceolympiaden.de/icho',
    ijso: 'https://www.scienceolympiaden.de/ijso',
    bwinf: 'https://bwinf.de/aktuelles/termine/',
    math: 'https://www.mathe-kaenguru.de/'
  };
  const events = [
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
  let current;
  function refresh() {
    const today = berlin.format(new Date());
    if (current === today) return;
    current = today;
    function render(id, rows) {
      const list = document.getElementById(id);
      list.replaceChildren();
      for (const [date,title,detail,source] of rows.slice(0,10)) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = sources[source];
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        const time = document.createElement('time');
        time.dateTime = date;
        time.textContent = (date === today ? 'Heute · ' : '') + date.split('-').reverse().join('.');
        const name = document.createElement('strong');
        name.textContent = title;
        const note = document.createElement('span');
        note.textContent = detail;
        a.append(time,name,note);
        li.append(a);
        list.append(li);
      }
      if (!rows.length) list.textContent = 'Noch keine Termine verfügbar.';
    }
    render('past', events.filter(e => e[0] < today).reverse());
    render('next', events.filter(e => e[0] >= today));
  }
  refresh();
  document.getElementById('y').textContent = current.slice(0,4);
  setInterval(refresh,60000);
  document.addEventListener('visibilitychange',refresh);
})();
