/* Demo runtime for the Bewerbungs-Cockpit.
   Inside Claude the cockpit talks to a managed database, calendar and AI through window.claude.
   Outside Claude (GitHub Pages, local file) this file provides a small stand-in with sample data,
   so the whole interface can be explored. Changes are kept in the browser (localStorage). */
(function () {
  if (window.claude && window.claude.use) return;

  var KEY = 'cockpit-demo-v1';
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var dayOff = function (n) { var d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
  var at = function (n, h, m) { var d = new Date(); d.setDate(d.getDate() + n); d.setHours(h, m || 0, 0, 0); return iso(d) + 'T' + pad(h) + ':' + pad(m || 0) + ':00'; };

  function seed() {
    var apps = {
      a1: { company: 'Northwind Foods', tab: 'Northwind', position: 'Trainee Finance & Controlling', location: 'Hamburg', category: 'Traineeprogramm', prio: 'A', phase: 'interviews', next: 'Case interview with the finance team', nextDue: dayOff(2), lastMove: dayOff(-1), appliedAt: dayOff(-21), contact: 'Sam Rivera, Talent Acquisition', link: 'https://example.com/jobs/northwind', notes: 'Case on working capital. Practice mental maths.', learnings: '', rounds: [{ name: 'Recruiter call', state: 'done' }, { name: 'Online test', state: 'done' }, { name: 'Case interview', state: 'next' }, { name: 'Final round', state: 'open' }], events: [{ date: dayOff(-1), title: 'Invitation to case interview', reply: false }] },
      a2: { company: 'Contoso Energy', tab: 'Contoso', position: 'Graduate Program Finance', location: 'Essen', category: 'Traineeprogramm', prio: 'A', phase: 'test', next: 'Online assessment (numerical, verbal)', nextDue: dayOff(1), lastMove: dayOff(-3), appliedAt: dayOff(-14), link: 'https://example.com/jobs/contoso', notes: '', learnings: '', rounds: [{ name: 'Online test', state: 'next' }, { name: 'Interview', state: 'open' }], events: [] },
      a3: { company: 'Fabrikam Retail', tab: 'Fabrikam', position: 'Strategy & Inhouse Consulting', location: 'Köln', category: 'Inhouse Consulting', prio: 'B', phase: 'beworben', next: 'Wait for reply, follow up in a week', lastMove: dayOff(-9), appliedAt: dayOff(-9), link: 'https://example.com/jobs/fabrikam', notes: '', learnings: '', rounds: [], events: [{ date: dayOff(-9), title: 'Application sent', reply: false }] },
      a4: { company: 'Adventure Works', tab: 'Adventure', position: 'Controlling Trainee', location: 'Stuttgart', category: 'Traineeprogramm', prio: 'B', phase: 'beworben', next: 'Waiting', lastMove: dayOff(-17), appliedAt: dayOff(-17), link: 'https://example.com/jobs/adventure', notes: '', learnings: '', rounds: [], events: [] },
      a5: { company: 'Tailspin Logistics', tab: 'Tailspin', position: 'Business Trainee', location: 'Bonn', category: 'Traineeprogramm', prio: 'B', phase: 'anschreiben', next: 'Finish cover letter', lastMove: dayOff(-2), link: 'https://example.com/jobs/tailspin', notes: '', learnings: '', rounds: [], events: [] },
      a6: { company: 'Wingtip Chemicals', tab: 'Wingtip', position: 'Trainee Finance & Controlling', location: 'Ludwigshafen', category: 'Traineeprogramm', prio: 'A', phase: 'merkliste', location2: '', lastMove: dayOff(-1), link: 'https://example.com/jobs/wingtip', notes: '', learnings: '', rounds: [], events: [] },
      a7: { company: 'Litware Media', tab: 'Litware', position: 'Business Trainee', location: 'Gütersloh', category: 'Traineeprogramm', prio: 'C', phase: 'merkliste', lastMove: dayOff(-4), link: 'https://example.com/jobs/litware', notes: '', learnings: '', rounds: [], events: [] },
      a8: { company: 'Proseware Insurance', tab: 'Proseware', position: 'Business Analyst (working student)', location: 'Hannover', category: 'Sonstiges', prio: 'B', phase: 'merkliste', lastMove: dayOff(-5), link: 'https://example.com/jobs/proseware', notes: '', learnings: '', rounds: [], events: [] },
      a9: { company: 'Lucerne Publishing', tab: 'Lucerne', position: 'Finance Associate', location: 'Berlin', category: 'Controlling / FP&A', prio: 'C', phase: 'absage', next: '', lastMove: dayOff(-6), appliedAt: dayOff(-30), link: '', notes: '', learnings: 'Structure the motivation more clearly.', rounds: [{ name: 'Recruiter call', state: 'done' }], events: [] }
    };
    var radar = {};
    var rows = [
      ['Trainee Finance & Controlling', 'Woodgrove Bank', 'Frankfurt', 91, 'Traineeprogramm', 'Neu', 'Strong match for accounting and controlling.'],
      ['Junior Controller Inhouse Consulting', 'Blue Yonder Air', 'Hamburg', 86, 'Inhouse Consulting', 'Neu', 'Consulting-style role, data and finance mix.'],
      ['Management Trainee Operations', 'Coho Winery', 'München', 78, 'Traineeprogramm', 'Interessant', 'Rotation through operations and finance.'],
      ['FP&A Analyst (m/w/d)', 'Margie Travel', 'Düsseldorf', 74, 'Controlling / FP&A', 'Neu', ''],
      ['Finance Graduate Programme', 'Humongous Insurance', 'Köln', 69, 'Traineeprogramm', 'Neu', ''],
      ['Business Analyst Finance Transformation', 'Fourth Coffee', 'Berlin', 63, 'Finance Consulting', 'Neu', '']
    ];
    rows.forEach(function (r, i) {
      radar['r' + i] = { stelle: r[0], firma: r[1], ort: r[2], score: r[3], kategorie: r[4], status: r[5], link: 'https://example.com/radar/' + i, einschaetzung: r[6], gefundenAm: dayOff(-(i % 3)), quelle: 'Demo', vertrag: 'Vollzeit', online: true };
    });
    return { apps: apps, radar: radar, dossiers: {}, starts: {}, suggestions: {}, meta: { radarMigration: { state: 'done', count: 0 }, radarIndex: { items: [] }, kopfrechnen: { week: {} }, assistant: { rules: [] }, done: { ids: {}, auto: {} }, chat: { msgs: [] } } };
  }

  var data;
  try { data = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { data = null; }
  if (!data) data = seed();
  var subs = [];
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { } }
  function clone(o) { return JSON.parse(JSON.stringify(o === undefined ? null : o)); }
  function notify() { subs.slice().forEach(function (f) { try { f(); } catch (e) { } }); }
  function split(p) { var i = p.indexOf('/'); return [p.slice(0, i), p.slice(i + 1)]; }

  var db = {
    collection: function (name) {
      return {
        onSnapshot: function (ok) {
          var run = function () {
            var col = data[name] || {};
            ok({ metadata: { fromCache: false }, docs: Object.keys(col).map(function (id) { return { id: id, data: function () { return clone(col[id]); } }; }) });
          };
          subs.push(run); setTimeout(run, 0);
          return function () { subs = subs.filter(function (f) { return f !== run; }); };
        }
      };
    },
    doc: function (path) {
      var pr = split(path), c = pr[0], id = pr[1];
      return {
        set: function (v) { (data[c] = data[c] || {})[id] = clone(v); persist(); notify(); return Promise.resolve(); },
        update: function (v) { var col = (data[c] = data[c] || {}); col[id] = Object.assign({}, col[id] || {}, clone(v)); persist(); notify(); return Promise.resolve(); },
        delete: function () { if (data[c]) delete data[c][id]; persist(); notify(); return Promise.resolve(); },
        get: function () { var d = (data[c] || {})[id]; return Promise.resolve({ exists: d !== undefined, data: function () { return clone(d); } }); },
        onSnapshot: function (ok) {
          var run = function () { var d = (data[c] || {})[id]; ok({ exists: d !== undefined, data: function () { return clone(d); } }); };
          subs.push(run); setTimeout(run, 0);
          return function () { subs = subs.filter(function (f) { return f !== run; }); };
        }
      };
    }
  };

  /* Demo calendar, relative to today */
  var events = JSON.parse(localStorage.getItem(KEY + '-cal') || 'null') || [
    { id: 'e1', summary: 'Case interview, Northwind Foods', start: { dateTime: at(2, 14, 0) }, end: { dateTime: at(2, 15, 0) }, attendees: [] },
    { id: 'e2', summary: 'Online assessment, Contoso Energy', start: { dateTime: at(1, 10, 0) }, end: { dateTime: at(1, 11, 0) }, attendees: [] },
    { id: 'e3', summary: 'Learning block: Power BI', start: { dateTime: at(0, 11, 0) }, end: { dateTime: at(0, 12, 30) }, attendees: [] },
    { id: 'e4', summary: 'Mental maths', start: { dateTime: at(0, 10, 0) }, end: { dateTime: at(0, 10, 20) }, attendees: [] },
    { id: 'e5', summary: 'Learning block: SAP basics', start: { dateTime: at(3, 10, 30) }, end: { dateTime: at(3, 12, 0) }, attendees: [] }
  ];
  function saveCal() { try { localStorage.setItem(KEY + '-cal', JSON.stringify(events)); } catch (e) { } }
  var watchers = [];

  var mcp = {
    watchTool: function (server, tool, input, cb) {
      var run = function () { cb({ type: 'data', result: { payload: { items: clone(events) } } }); };
      watchers.push(run); setTimeout(run, 0);
      return function () { watchers = watchers.filter(function (f) { return f !== run; }); };
    },
    callTool: function (server, tool, input) {
      input = input || {};
      if (server === 'Google Calendar') {
        if (tool === 'list_events') return Promise.resolve({ payload: { items: clone(events) } });
        if (tool === 'create_event') { var id = 'd' + Date.now(); events.push({ id: id, summary: input.summary, start: { dateTime: input.startTime || input.start }, end: { dateTime: input.endTime || input.ende }, attendees: [] }); saveCal(); watchers.forEach(function (f) { f(); }); return Promise.resolve({ payload: { id: id } }); }
        if (tool === 'update_event') { events.forEach(function (e) { if (e.id === input.eventId) { if (input.summary) e.summary = input.summary; if (input.startTime) e.start = { dateTime: input.startTime }; if (input.endTime) e.end = { dateTime: input.endTime }; } }); saveCal(); watchers.forEach(function (f) { f(); }); return Promise.resolve({ payload: {} }); }
        if (tool === 'delete_event') { events = events.filter(function (e) { return e.id !== input.eventId; }); saveCal(); watchers.forEach(function (f) { f(); }); return Promise.resolve({ payload: {} }); }
      }
      var err = new Error('Not available in the demo'); err.code = 'not_in_manifest';
      return Promise.reject(err);
    }
  };

  window.claude = {
    use: function (name) {
      if (name === 'db') return Promise.resolve(db);
      if (name === 'mcp') return Promise.resolve(mcp);
      return Promise.resolve(null); /* sample (AI), desktop: not part of the demo */
    }
  };
  window.__COCKPIT_DEMO__ = { reset: function () { try { localStorage.removeItem(KEY); localStorage.removeItem(KEY + '-cal'); } catch (e) { } location.reload(); } };
})();
