/* Shared store for the OR booking list.
   تصميم وتطوير: محمد طه · جميع الحقوق محفوظة — Copyright (c) 2026 Mohamed Taha. All rights reserved. See LICENSE.
   Data lives in Firestore (project endoscopy-booking-b0297).
   Everyone can read and add a case; only the owner's Google account can edit, delete or manage rooms. */
(function () {
  var CFG = {
    apiKey: 'AIzaSyAb68KhHL0AaAPY4fGfoqEsBQtH8gg9lHI',
    authDomain: 'endoscopy-booking-b0297.firebaseapp.com',
    projectId: 'endoscopy-booking-b0297',
    appId: '1:996959193080:web:c274a25f1599c63db8f80d'
  };
  var ADMIN_EMAIL = 'mohamedtaha21292@gmail.com';
  /* Supervisor (مشرف) emails: near-owner rights in the app. Filled only by owner decision. */
  var MANAGER_EMAILS = ['emadeldin2050@gmail.com'];
  var NTFY = 'https://ntfy.sh/orbk-taha-7f3k9q2m';

  var db = null, auth = null, admin = false, manager = false, email = '';
  var rooms = null, entries = null, meta = null, tiles = {}, sugg = { op: [], dr: [], dp: [] }, onData = null, onAuth = null, started = false;

  function keys(e) {
    return {
      id: String(e.id), room: String(e.room || ''), op: String(e.op || ''), dr: String(e.dr || ''),
      date: String(e.date || ''), time: String(e.time || ''), status: String(e.status || 'booked'),
      sent: !!e.sent, why: String(e.why || ''), at: Number(e.at || Date.now()), cs: String(e.cs || '')
    };
  }
  function withFrom(e) {
    var o = keys(e);
    if (e.from) o.from = String(e.from);
    if (e.doneAt) o.doneAt = Number(e.doneAt);
    return o;
  }
  function fire() {
    if (!started || rooms === null || entries === null) return;
    onData({ rooms: rooms, entries: entries, meta: meta || {}, tiles: tiles || {}, sugg: sugg });
  }
  function init(cbData, cbAuth) {
    onData = cbData; onAuth = cbAuth;
    if (!window.firebase || !firebase.initializeApp) { rooms = []; entries = []; started = true; fire(); return; }
    try {
      firebase.initializeApp(CFG);
      db = firebase.firestore();
      auth = firebase.auth();
      try { db.enablePersistence({ synchronizeTabs: true }).catch(function () {}); } catch (e) {}
      auth.onAuthStateChanged(function (u) {
        var em = u ? String(u.email || '').toLowerCase() : '';
        admin = !!u && em === ADMIN_EMAIL;
        manager = !admin && !!u && MANAGER_EMAILS.indexOf(em) >= 0;
        email = u ? (u.email || '') : '';
        if (onAuth) onAuth(admin, email);
      });
      db.collection('or_rooms').onSnapshot(function (s) {
        rooms = s.docs.map(function (d) { return d.data(); });
        fire();
      }, function () { rooms = rooms || []; fire(); });
      /* Tile labels: the consultants tile name and icon, edited by the owner/supervisor only. */
      db.collection('or_tiles').onSnapshot(function (s) {
        tiles = {};
        s.docs.forEach(function (d) { tiles[d.id] = d.data(); });
        fire();
      }, function () { tiles = tiles || {}; fire(); });
      db.collection('or_entries').onSnapshot(function (s) {
        entries = s.docs.map(function (d) { return d.data(); });
        started = true;
        fire();
      }, function () { entries = entries || []; started = true; fire(); });
      db.collection('or_meta').onSnapshot(function (s) {
        meta = {};
        s.docs.forEach(function (d) { meta[d.id] = d.data(); });
        fire();
      }, function () { meta = meta || {}; fire(); });
      /* Remembered names for the manual entry form: every operation and consultant typed once can be picked next time. */
      db.collection('or_sugg').onSnapshot(function (s) {
        var o = { op: [], dr: [], dp: [] };
        s.docs.forEach(function (d) {
          var x = d.data() || {}, n = String(x.n || '').trim();
          if (!n) return;
          if (x.k === 'dp') {
            var dv = String(x.dr || '').replace(/\s+/g, ' ').trim();
            if (dv) o.dp.push({ n: n, dr: dv, at: Number(x.at || 0), id: d.id });
            return;
          }
          var k = x.k === 'dr' ? 'dr' : 'op';
          o[k].push({ n: n, at: Number(x.at || 0), id: d.id });
        });
        o.op.sort(function (a, b) { return b.at - a.at; });
        o.dr.sort(function (a, b) { return b.at - a.at; });
        o.dp.sort(function (a, b) { return b.at - a.at; });
        sugg = o; fire();
      }, function () { fire(); });
    } catch (e) {
      rooms = []; entries = []; started = true; fire();
    }
  }
  function signIn() {
    if (!auth) return Promise.reject(new Error('no auth'));
    var p = new firebase.auth.GoogleAuthProvider();
    return auth.signInWithPopup(p).catch(function (err) {
      if (err && (err.code === 'auth/popup-blocked' || err.code === 'auth/operation-not-supported-in-this-environment')) {
        return auth.signInWithRedirect(p);
      }
      throw err;
    });
  }
  function signOut() { return auth ? auth.signOut() : Promise.resolve(); }

  function addEntry(e) {
    if (!db) return Promise.resolve();
    return db.collection('or_entries').doc(String(e.id)).set(withFrom(e)).catch(function () {});
  }
  function updateEntry(e) {
    if (!db) return Promise.resolve();
    return db.collection('or_entries').doc(String(e.id)).set(withFrom(e)).catch(function () {});
  }
  function deleteEntry(id) {
    if (!db) return Promise.resolve();
    return db.collection('or_entries').doc(String(id)).delete().catch(function () {});
  }
  function setRoom(r) {
    if (!db || !(admin || manager)) return Promise.resolve();
    return db.collection('or_rooms').doc(String(r.id)).set({ id: String(r.id), name: String(r.name || ''), icon: String(r.icon || '') }).catch(function () {});
  }
  /* Tile name/icon (the consultants tile). Owner and supervisor only, same as rooms. */
  function setTile(t) {
    if (!db || !(admin || manager)) return Promise.resolve();
    return db.collection('or_tiles').doc(String(t.id)).set({ id: String(t.id), name: String(t.name || ''), icon: String(t.icon || '') }).catch(function () {});
  }
  function deleteRoom(id) {
    if (!db || !(admin || manager)) return Promise.resolve();
    return db.collection('or_rooms').doc(String(id)).delete().catch(function () {});
  }
  /* Active-sheet pointer: any client may advance it (an import defines the current list);
     the database rules only let it move forward, except for the owner/supervisor. */
  function setActiveBatch(b) {
    if (!db) return Promise.resolve();
    return db.collection('or_meta').doc('state').set({ active: String(b) }).catch(function () {});
  }
  function hash(s) { var x = 5381, i; for (i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) >>> 0; return x.toString(36); }
  /* Save typed names so they can be picked from a list later.
     Items: [{k:'dr', n:'name'}] a consultant, [{k:'dp', n:'procedure', dr:'name'}] a procedure that consultant does. */
  /* One key per saved name: the same doctor or the same procedure never lands twice, whatever the
     case, the spacing or a leading د. / Dr. */
  function suggNorm(s) {
    return String(s || '').replace(/^\s*(?:د\.?|dr\.?(?=\s|$)|doctor\.?(?=\s|$))\s*/i, '').replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function suggKey(k, n, dr) { return k + '|' + (dr ? suggNorm(dr) + '|' : '') + suggNorm(n); }
  function suggBad(n) { return !/[\u0600-\u06FFA-Za-z]/.test(String(n || '')) || /\(\s*[MW]\s*,\s*\d{1,3}\s*\)/i.test(String(n || '')); }
  function saveSugg(items) {
    if (!db || !items || !items.length) return;
    var done = {}, now = Date.now();
    items.forEach(function (it) {
      if (!it) return;
      var k = it.k === 'dr' ? 'dr' : (it.k === 'dp' ? 'dp' : 'op');
      var n = String(it.n || '').replace(/\s+/g, ' ').trim();
      if (!n) return;
      /* never save a number, a time or a patient name with age/sex */
      if (suggBad(n)) return;
      n = n.slice(0, 160);
      var dv = k === 'dp' ? String(it.dr || '').replace(/\s+/g, ' ').trim().slice(0, 160) : '';
      if (k === 'dp' && (!dv || suggBad(dv))) return;
      var id = k + '_' + hash(suggKey(k, n, dv));
      if (done[id]) return; done[id] = 1;
      var doc = { k: k, n: n, at: now };
      if (dv) doc.dr = dv;
      db.collection('or_sugg').doc(id).set(doc).catch(function () {});
    });
  }
  function delSugg(id) {
    if (!db || !id) return Promise.resolve();
    return db.collection('or_sugg').doc(String(id)).delete().catch(function () {});
  }
  function notify(text) {
    try {
      fetch(NTFY, { method: 'POST', body: text, headers: { 'Title': 'OR Booking', 'Tags': 'clipboard' } }).catch(function () {});
    } catch (e) {}
  }
  window.ORCloud = {
    init: init, signIn: signIn, signOut: signOut,
    isAdmin: function () { return admin; },
    isManager: function () { return manager; },
    canManage: function () { return admin || manager; },
    ntfyUrl: NTFY,
    email: function () { return email; },
    addEntry: addEntry, updateEntry: updateEntry, deleteEntry: deleteEntry,
    setRoom: setRoom, deleteRoom: deleteRoom, setTile: setTile, setActiveBatch: setActiveBatch, notify: notify, saveSugg: saveSugg, delSugg: delSugg
  };
})();
