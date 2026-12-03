/* OR Booking list — تصميم وتطوير: محمد طه · جميع الحقوق محفوظة
   Designed and developed by Mohamed Taha. Copyright (c) 2026 Mohamed Taha. All rights reserved.
   See LICENSE. */
(function () {
  'use strict';
  var KEY = 'orbooking-v1';
  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var ICONS = {
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
    clip: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h6"/>',
    door: '<path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/>',
    plus: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/>',
    dots: '<circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    cplus: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M12 13v6M9 16h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    back: '<path d="m9 6 6 6-6 6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>'
  };
  var ROOM_ICONS = ['heart', 'activity', 'bed', 'clip', 'door', 'heart'];
  var ROOM_ICON_PICK = ['heart', 'activity', 'bed', 'clip', 'door', 'cal', 'clock'];
  function svg(name, size, color) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', size || 22); s.setAttribute('height', size || 22);
    s.setAttribute('fill', 'none'); s.setAttribute('stroke', color || 'currentColor'); s.setAttribute('stroke-width', '2');
    s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
    s.innerHTML = ICONS[name]; return s;
  }
  function h(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'class') e.className = attrs[k];
      else if (k.indexOf('on') === 0) e.addEventListener(k.slice(2), attrs[k]);
      else if (k === 'value') e.value = attrs[k];
      else if (attrs[k] != null && attrs[k] !== false) e.setAttribute(k, attrs[k]);
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i]; if (c == null || c === false) continue;
      if (Array.isArray(c)) { c.forEach(function (x) { if (x) e.appendChild(x); }); continue; }
      e.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    }
    return e;
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayStr() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function nowTime() { var d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function parseD(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function dmy(s) { var p = s.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function dayName(s) { return DAYS[parseD(s).getDay()]; }
  function longDate(s) { var d = parseD(s); return DAYS[d.getDay()] + '، ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }

  var state;
  var synced = { rooms: {}, entries: {} };
  var cloudReady = false;
  var activeBatch = ''; /* current imported sheet marker, stored in or_meta/state so clearing rows never revives an older sheet */
  function defaultRooms() { var r = []; for (var i = 1; i <= 6; i++) r.push({ id: 'r' + i, name: 'OR ' + i }); return r; }
  function load() {
    try { state = JSON.parse(localStorage.getItem(KEY)); } catch (e) { state = null; }
    if (!state || !state.rooms || !state.rooms.length) state = { rooms: defaultRooms(), entries: (state && state.entries) || [] };
    if (!state.entries) state.entries = [];
    if (!state.sugg) state.sugg = { op: [], dr: [], dp: [] };
    if (!state.tiles) state.tiles = {};
  }
  function mirror() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function snapOf(s) {
    var o = { rooms: {}, entries: {} };
    (s.rooms || []).forEach(function (r) { o.rooms[r.id] = JSON.stringify(r); });
    (s.entries || []).forEach(function (e) { o.entries[e.id] = JSON.stringify(e); });
    return o;
  }
  /* basics: rooms, room menus, icons, backup/restore — owner and supervisor only */
  function canEdit() { return !!(window.ORCloud && (ORCloud.canManage ? ORCloud.canManage() : ORCloud.isAdmin())); }
  function isManagerOnly() { return !!(window.ORCloud && ORCloud.isManager && ORCloud.isManager()); }
  /* work options: anyone with the link, no login — add, details, edit, state, delete, consultants, import, send, clear all */
  function canOperate() { return true; }
  function save() {
    mirror();
    if (!window.ORCloud || !cloudReady) return;
    var now = snapOf(state), adm = canEdit(), added = 0, upd = 0, del = 0;
    state.entries.forEach(function (e) {
      if (synced.entries[e.id]) return;
      ORCloud.addEntry(e);
      if (!adm) added++;
    });
    /* Off-app alert: count only. No room name, doctor or case text leaves the app. */
    if (!adm && added) ORCloud.notify(added === 1 ? 'حجز جديد' : added + ' حجوزات جديدة');
    /* كل من معه اللينك بيعدّل أو يمسح حالة، والتغيير بيتزامن من أي جهاز */
    state.entries.forEach(function (e) { if (synced.entries[e.id] && synced.entries[e.id] !== now.entries[e.id]) { ORCloud.updateEntry(e); upd++; } });
    Object.keys(synced.entries).forEach(function (id) { if (!now.entries[id]) { ORCloud.deleteEntry(id); del++; } });
    /* الأساسيات: الغرف والأيقونات للمسؤول والمشرف بس */
    if (adm) {
      state.rooms.forEach(function (r) { if (synced.rooms[r.id] !== now.rooms[r.id]) ORCloud.setRoom(r); });
      Object.keys(synced.rooms).forEach(function (id) { if (!now.rooms[id]) ORCloud.deleteRoom(id); });
    }
    /* Supervision: supervisor actions ping the owner with actor + counts only. */
    if (isManagerOnly()) {
      var add2 = 0; state.entries.forEach(function (e) { if (!synced.entries[e.id]) add2++; });
      var parts = [];
      if (add2) parts.push('أضاف ' + add2);
      if (upd) parts.push('عدّل ' + upd);
      if (del) parts.push('مسح ' + del);
      if (parts.length) ORCloud.notify('المشرف: ' + parts.join(' · '));
    }
    synced = now;
  }
  function clearAll() {
    var vis = state.entries.filter(orVisible);
    if (!vis.length) { toast('مفيش حالات'); return; }
    confirmBox('مسح كل الحالات المعروضة في الغرف (' + vis.length + ' حالة)؟', 'نعم، امسح الكل', function () {
      var ids = {}; vis.forEach(function (e) { ids[e.id] = 1; });
      state.entries = state.entries.filter(function (e) { return !ids[e.id]; });
      Object.keys(pSel).forEach(function (k) { if (ids[k]) delete pSel[k]; });
      save(); render(); toast('اتمسحت كل الحالات');
    });
  }
  function roomOf(id) { return state.rooms.filter(function (r) { return r.id === id; })[0]; }
  /* مربع الاستشاريين: اسمه وأيقونته بيتعدلوا من التلات نقط (للمسؤول والمشرف بس) */
  function tileOf(id) { return (state.tiles && state.tiles[id]) || {}; }
  function tileName() { return String(tileOf('drs').name || 'اسماء الاستشاريين'); }
  function tileIcon() { var ic = String(tileOf('drs').icon || ''); return ICONS[ic] ? ic : 'activity'; }
  function tileMenu() {
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, tileName()));
      sh.appendChild(h('button', { class: 'menuitem', onclick: function () { close(); tileForm(); } }, svg('edit', 22), 'تعديل الاسم والأيقونة'));
      sh.appendChild(h('button', { class: 'menuitem', onclick: close }, svg('back', 22), 'رجوع'));
    });
  }
  function tileForm() {
    sheet(function (sh, close) {
      var t = tileOf('drs');
      var inp = h('input', { value: tileName(), placeholder: 'اسم المربع', maxlength: 40 });
      sh.appendChild(h('h2', null, 'تعديل مربع الاستشاريين'));
      sh.appendChild(inp);
      var cur = String(t.icon || '');
      var icRow = h('div', { class: 'icrow' });
      ROOM_ICON_PICK.forEach(function (ic) {
        var b = h('button', { class: 'icpick' + (ic === cur ? ' on' : ''), 'aria-label': ic, onclick: function () {
          cur = cur === ic ? '' : ic;
          Array.prototype.forEach.call(icRow.children, function (c) { c.classList.toggle('on', c === b && cur === ic); });
        } }, svg(ic, 22));
        icRow.appendChild(b);
      });
      sh.appendChild(icRow);
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        var v = inp.value.trim(); if (!v) { toast('اكتب الاسم'); return; }
        state.tiles = state.tiles || {};
        state.tiles.drs = { id: 'drs', name: v, icon: cur || '' };
        if (window.ORCloud && ORCloud.setTile) ORCloud.setTile(state.tiles.drs);
        mirror(); close(); render();
      } }, 'حفظ'));
      setTimeout(function () { inp.focus(); }, 80);
    });
  }
  function entriesOf(id) { return state.entries.filter(function (e) { return e.room === id; }); }
  function unsent(id) { return state.entries.filter(function (e) { return !e.sent && (!id || e.room === id); }).length; }
  var ST = { booked: { l: 'حجز', c: '#2a6f97', bg: '#dcebf7' }, done: { l: 'تمت', c: '#1f9d55', bg: '#d9ecd6' }, cancelled: { l: 'ملغية', c: '#c0392b', bg: '#f8dcd8' }, postponed: { l: 'مؤجلة', c: '#c58a00', bg: '#fff0c2' } };
  var ST_KEYS = ['booked', 'done', 'cancelled', 'postponed'];
  function stOf(e) { return ST[e.status] ? e.status : 'booked'; }
  /* Operation name as shown: Arabic ones are shown in English (same on-device dictionary), unknown words kept as typed. */
  function opDisp(e) { var s = opDisp(e); return window.OrOcr ? window.OrOcr.shortOp(s) : s; }
  function opDisp(e) { var s = String((e && e.op) || ''); if (window.ArTrans && ArTrans.hasAr(s)) { var t = ArTrans.toEn(s); if (t) return t; } return s; }
  function stCounts(list) { var c = { booked: 0, done: 0, cancelled: 0, postponed: 0 }; list.forEach(function (e) { c[stOf(e)]++; }); return c; }
  function stLine(list) { var c = stCounts(list); return ST_KEYS.filter(function (k) { return c[k]; }).map(function (k) { return ST[k].l + ' ' + c[k]; }).join(' · '); }
  /* النص الأصلي للعملية زي ما اتسجل (سطر أو أكتر) */
  function opText(e) { return String((e && e.op) || ''); }
  function matches(e, q) { q = q.trim().toLowerCase(); if (!q) return true; return (e.op + ' ' + opText(e) + ' ' + e.dr + ' ' + ST[stOf(e)].l).toLowerCase().indexOf(q) >= 0; }
  function sortE(a, b) { if (a.date !== b.date) return a.date < b.date ? -1 : 1; return (a.at || 0) - (b.at || 0); }
  function grpDr(list) { var first = {}; list.forEach(function (e) { var k = e.date + '|' + (e.dr || ''); if (first[k] === undefined) first[k] = e.at || 0; }); return list.slice().sort(function (a, b) { if (a.date !== b.date) return a.date < b.date ? -1 : 1; var fa = first[a.date + '|' + (a.dr || '')], fb = first[b.date + '|' + (b.dr || '')]; if (fa !== fb) return fa - fb; return (a.at || 0) - (b.at || 0); }); }

  var root = document.getElementById('root');
  var app = h('div', { class: 'app' });
  root.appendChild(app);
  var toastT;
  function toast(msg) {
    var old = document.querySelectorAll('.toast'); for (var i = 0; i < old.length; i++) old[i].remove();
    var t = h('div', { class: 'toast' }, msg); document.body.appendChild(t);
    clearTimeout(toastT); toastT = setTimeout(function () { t.remove(); }, 2400);
  }
  function sheet(build) {
    var scrim = h('div', { class: 'scrim', onclick: function (e) { if (e.target === scrim) scrim.remove(); } });
    var sh = h('div', { class: 'sheet' }); scrim.appendChild(sh);
    build(sh, function () { scrim.remove(); });
    document.body.appendChild(scrim); return scrim;
  }
  function confirmBox(title, okLabel, fn) {
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, title));
      sh.appendChild(h('button', { class: 'btn red', onclick: function () { close(); fn(); } }, okLabel));
      sh.appendChild(h('button', { class: 'btn light', onclick: close }, 'إلغاء'));
    });
  }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  window.addEventListener('hashchange', render);

  var refreshing = false;
  function softRefresh() {
    if (refreshing) return;
    if (document.querySelector('.scrim')) return;
    var ae = document.activeElement;
    if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.isContentEditable)) return;
    refreshing = true;
    var sx = window.scrollX || 0, sy = window.scrollY || 0;
    var si = document.querySelector('input.search'), q = si ? si.value : '';
    try { render(); } finally { refreshing = false; }
    var ni = document.querySelector('input.search');
    if (ni && q) { ni.value = q; ni.dispatchEvent(new Event('input')); }
    window.scrollTo(sx, sy);
  }
  setInterval(softRefresh, 60000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') softRefresh(); });
  window.addEventListener('focus', softRefresh);
  window.addEventListener('pageshow', function (ev) { if (ev.persisted) softRefresh(); });

  /* Home button: if we came from the welcome screen, step back in history so the phone's back gesture stays in sync; otherwise replace the entry. */
  function goHome() {
    if (window.__fromWelcome && history.length > 1) { window.__fromWelcome = false; history.back(); return; }
    location.replace(location.pathname + location.search + '#/home');
  }
  function top(title, sub, backHash, iconName) {
    return h('div', { class: 'top' },
      backHash ? h('button', { class: 'back', onclick: function () { if (backHash === '#/home') goHome(); else go(backHash); }, 'aria-label': backHash === '#/home' ? 'الرئيسية' : 'رجوع' }, svg('back', 24)) : h('span', { class: 'ico' }, svg(iconName || 'door', 30)),
      h('h1', null, title), sub ? (typeof sub === 'string' ? h('small', null, sub) : sub) : null);
  }

  function welcome() {
    app.appendChild(h('div', { class: 'welcome' },
      h('img', { src: './photos/hospital.jpg', alt: 'مستشفى العربي' }),
      h('h1', null, 'OR Booking list'),
      h('div', { class: 'wcard' },
        h('b', null, longDate(todayStr())),
        h('span', null, 'سجل العمليات'),
        h('button', { class: 'wbtn', onclick: function () { sessionStorage.setItem('or-in', '1'); window.__fromWelcome = true; go('#/rooms'); } }, 'دخول')),
      h('div', { class: 'wnote' }, 'القائمة مشتركة بين كل الأجهزة — سجّل عمليتك وكل الفريق يشوفها.'),
      h('div', { class: 'wsig' },
        h('small', { class: 'wl' }, 'DESIGNED BY'),
        h('div', { class: 'wcols' },
          h('div', { class: 'wcol' }, h('b', null, 'Mr.Emad Eldin'), h('b', null, 'OR Supervisor')),
          h('div', { class: 'wcol' }, h('b', null, 'Mr. Mohamed Taha'), h('b', null, 'H.N. Endoscopy'))))));
  }

  function roomForm(room) {
    sheet(function (sh, close) {
      var inp = h('input', { value: room ? room.name : '', placeholder: 'اسم الغرفة', maxlength: 40 });
      sh.appendChild(h('h2', null, room ? 'تعديل الغرفة' : 'إضافة غرفة'));
      sh.appendChild(inp);
      var cur = room && room.icon ? room.icon : '';
      var icRow = h('div', { class: 'icrow' });
      ROOM_ICON_PICK.forEach(function (ic) {
        var b = h('button', { class: 'icpick' + (ic === cur ? ' on' : ''), 'aria-label': ic, onclick: function () {
          cur = cur === ic ? '' : ic;
          Array.prototype.forEach.call(icRow.children, function (c) { c.classList.toggle('on', c === b && cur === ic); });
        } }, svg(ic, 22));
        icRow.appendChild(b);
      });
      sh.appendChild(icRow);
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        var v = inp.value.trim(); if (!v) { toast('اكتب اسم الغرفة'); return; }
        if (room) { room.name = v; if (cur) room.icon = cur; else delete room.icon; }
        else { var nr = { id: 'r' + uid(), name: v }; if (cur) nr.icon = cur; state.rooms.push(nr); }
        save(); close(); render();
      } }, 'حفظ'));
      setTimeout(function () { inp.focus(); }, 80);
    });
  }
  function roomMenu(room) {
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, room.name));
      sh.appendChild(h('button', { class: 'menuitem', onclick: function () { close(); roomForm(room); } }, svg('edit', 22), 'تعديل الاسم'));
      sh.appendChild(h('button', { class: 'menuitem red', onclick: function () {
        close();
        var n = entriesOf(room.id).length;
        confirmBox(n ? 'حذف «' + room.name + '» مع ' + n + ' عملية مسجلة؟' : 'حذف «' + room.name + '»؟', 'حذف الغرفة', function () {
          state.rooms = state.rooms.filter(function (r) { return r.id !== room.id; });
          state.entries = state.entries.filter(function (e) { return e.room !== room.id; });
          save(); render();
        });
      } }, svg('trash', 22), 'حذف الغرفة'));
    });
  }

  function statusRow(list) {
    var c = stCounts(list), ic = { booked: 'cal', done: 'check', cancelled: 'x', postponed: 'clock' };
    var row = h('div', { class: 'strow' });
    ST_KEYS.forEach(function (k) {
      row.appendChild(h('span', { class: 'sti' + (c[k] ? '' : ' z'), style: c[k] ? 'background:' + ST[k].bg + ';color:' + ST[k].c : '', title: ST[k].l }, svg(ic[k], 14), String(c[k])));
    });
    return row;
  }

  function rooms() {
    var n = unsent();
    var npost = state.entries.filter(function (e) { return stOf(e) === 'postponed' && roomOf(e.room); }).length;
    var tdAll = state.entries.filter(function (e) { return e.date === todayStr() && roomOf(e.room); });
    app.appendChild(top('الغرف', 'دوس على غرفة وسجّل العمليات', '#/home', 'door'));
    var td0 = todayStr();
    var ndone = state.entries.filter(function (e) { return stOf(e) === 'done' && roomOf(e.room); }).length;
    /* ليسته اليوم: حالات تاريخها النهارده بس (بتتحدث لوحدها بعد 12 بالليل) */
    var ntoday = state.entries.filter(function (e) { return roomOf(e.room) && e.date === td0; }).length;
    var ncan = state.entries.filter(function (e) { return stOf(e) === 'cancelled' && roomOf(e.room); }).length;
    var npend = state.entries.filter(function (e) { return stOf(e) === 'booked' && roomOf(e.room) && e.date <= td0; }).length;
    var tm1 = new Date(); tm1.setDate(tm1.getDate() + 1);
    var td1 = tm1.getFullYear() + '-' + pad(tm1.getMonth() + 1) + '-' + pad(tm1.getDate());
    var ntom = state.entries.filter(function (e) { return stOf(e) === 'booked' && roomOf(e.room) && e.date === td1; }).length;
    function mt(cls, style, icon, label, count, onclick) {
      return h('button', { class: 'mtile ' + cls, style: style, onclick: onclick },
        h('span', { class: 'ml' }, svg(icon, 22)), h('span', { class: 'mn' }, String(count)), h('span', { class: 'mt' }, label));
    }
    /* الأربع مربعات فوق: ألوان قوية وواضحة في النور */
    app.appendChild(h('div', { class: 'mrow' },
      mt('', 'background:#0d6e63;color:#fff', 'cal', 'ليسته اليوم', ntoday, function () { go('#/pending'); }),
      mt(ntom ? 'new' : '', 'background:#4b459e;color:#fff', 'cplus', 'ليسته غدا', ntom, function () { go('#/upcoming'); }),
      mt('', 'background:#b8781a;color:#fff', 'clock', 'المؤجلات', npost, function () { go('#/postponed'); }),
      mt('', 'background:#b23a3a;color:#fff', 'x', 'الملغية', ncan, function () { go('#/cancelled'); })));
    var res = h('div'), rest = h('div');
    var g = h('div', { class: 'grid' });
    app.appendChild(searchBox(function (q) {
      q = q.trim(); res.innerHTML = '';
      rest.style.display = q ? 'none' : '';
      if (!q) return;
      var found = state.entries.filter(function (e) { return matches(e, q) && roomOf(e.room); }).sort(sortE).reverse();
      if (!found.length) res.appendChild(h('div', { class: 'empty' }, 'لا توجد نتائج'));
      found.forEach(function (e) { res.appendChild(entryRow(roomOf(e.room), e, true)); });
    }));
    app.appendChild(res);
    app.appendChild(rest);
    state.rooms.forEach(function (r, i) {
      var all = entriesOf(r.id), nu = all.filter(orVisible).length;
      g.appendChild(h('div', { class: 'card', role: 'button', tabindex: 0, onclick: function () { go('#/room/' + r.id); } },
        canEdit() ? h('button', { class: 'dots', 'aria-label': 'خيارات', onclick: function (e) { e.stopPropagation(); roomMenu(r); } }, svg('dots', 22)) : null,
        nu ? h('span', { class: 'badge' }, nu) : null,
        h('span', { class: 'ci' }, svg((r.icon && ICONS[r.icon]) ? r.icon : ROOM_ICONS[i % ROOM_ICONS.length], 28)),
        h('b', null, r.name),
        h('small', null, 'الليسته: ' + nu)));
    });
    if (canEdit()) g.appendChild(h('button', { class: 'card add', onclick: function () { roomForm(null); } },
      h('span', { class: 'ci' }, svg('plus', 28)), h('b', null, 'إضافة غرفة')));
    g.appendChild(h('div', { class: 'card add', role: 'button', tabindex: 0, onclick: function () { go('#/drs'); } },
      canEdit() ? h('button', { class: 'dots', 'aria-label': 'خيارات', onclick: function (e) { e.stopPropagation(); tileMenu(); } }, svg('dots', 22)) : null,
      h('span', { class: 'ci' }, svg(tileIcon(), 28)), h('b', null, tileName()),
      h('small', null, suggList('dr').length + ' اسم')));
    rest.appendChild(h('div', { class: 'row2' },
      h('button', { class: 'btn light', onclick: importList }, svg('copy', 20), 'استيراد ليستة (Excel)'),
      h('button', { class: 'btn light', onclick: importPhoto }, svg('copy', 20), 'استيراد من صورة')));
    rest.appendChild(g);
    if (canEdit()) app.appendChild(h('div', { class: 'row2' },
      h('button', { class: 'btn light', onclick: backup }, svg('save', 20), 'نسخة احتياطية'),
      h('button', { class: 'btn light', onclick: restore }, svg('copy', 20), 'استرجاع')));
    app.appendChild(h('div', { class: 'row2' },
      h('button', { class: 'btn red', onclick: clearAll }, svg('trash', 20), 'مسح كل الحالات')));
    app.appendChild(authRow());
    app.appendChild(h('div', { class: 'hint' }, 'القائمة مشتركة بين كل الأجهزة · كل من معه اللينك يسجّل ويعدّل · الأساسيات للمسؤول والمشرف'));
  }

  /* كل الأسماء المحفوظة: قايمة بسيطة تتحط جوه فورم التسجيل نفسه */
  function namesList(parent, redraw) {
    parent.innerHTML = '';
    var drs = suggList('dr');
    parent.appendChild(h('div', { class: 'nmh' }, 'الاستشاريين · ' + drs.length));
    if (!drs.length) parent.appendChild(h('div', { class: 'pkempty' }, 'مفيش أسماء محفوظة لسه'));
    var w = h('div', { class: 'sugc' });
    drs.forEach(function (it) { w.appendChild(h('button', { type: 'button', class: 'sugbtn', onclick: function () { delSugg('dr', it, redraw); } }, it.n, h('span', { class: 'sx' }, '\u2715'))); });
    parent.appendChild(w);
    var dps = suggList('dp'), ops = suggList('op');
    parent.appendChild(h('div', { class: 'nmh' }, 'العمليات · ' + (dps.length + ops.length)));
    if (!dps.length && !ops.length) parent.appendChild(h('div', { class: 'pkempty' }, 'مفيش عمليات محفوظة لسه'));
    var by = {}, order = [];
    dps.forEach(function (it) { var k = drK(it.dr); if (!by[k]) { by[k] = { dr: it.dr, items: [] }; order.push(k); } by[k].items.push(it); });
    order.forEach(function (k) {
      var nm = String(by[k].dr || '').trim();
      parent.appendChild(h('div', { class: 'nmsub' }, /^\s*(?:\u062F\.?|dr\.?|doctor\.?|prof\.?)/i.test(nm) ? nm : '\u062F. ' + nm));
      var box = h('div', { class: 'sugc' });
      by[k].items.forEach(function (it) { box.appendChild(h('button', { type: 'button', class: 'sugbtn', onclick: function () { delSugg('dp', it, redraw); } }, it.n, h('span', { class: 'sx' }, '\u2715'))); });
      parent.appendChild(box);
    });
    if (ops.length) {
      parent.appendChild(h('div', { class: 'nmsub' }, 'عمليات عامة'));
      var box2 = h('div', { class: 'sugc' });
      ops.forEach(function (it) { box2.appendChild(h('button', { type: 'button', class: 'sugbtn', onclick: function () { delSugg('op', it, redraw); } }, it.n, h('span', { class: 'sx' }, '\u2715'))); });
      parent.appendChild(box2);
    }
  }

  /* الاستشاريين: كل اسم لوحده، وجواه عملياته */
  function drsPage() {
    app.appendChild(top(tileName(), 'كل استشاري وعملياته', '#/rooms', tileIcon()));
    var drs = suggList('dr');
    if (!drs.length) app.appendChild(h('div', { class: 'empty' }, 'مفيش استشاريين مسجلين لسه — دوس «استشاري جديد»'));
    drs.forEach(function (it) {
      var n = dpOf(it.n).length;
      app.appendChild(h('div', { class: 'drrow', role: 'button', tabindex: 0, onclick: function () { drSheet(it.n); } },
        h('b', null, it.n),
        h('small', null, n ? n + ' عملية' : 'مفيش عمليات لسه')));
    });
    app.appendChild(h('button', { class: 'btn', onclick: drNew }, svg('plus', 22), 'استشاري جديد'));
  }
  function drNew() {
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, 'استشاري جديد'));
      var inp = h('input', { placeholder: 'اسم الاستشاري', maxlength: 60 });
      sh.appendChild(inp);
      sh.appendChild(h('p', { class: 'hint' }, 'اكتب الاسم زي ما تحب يظهر في اللستة. العربي بيتحول إنجليزي لوحده.'));
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        var v = inp.value.replace(/\s+/g, ' ').trim();
        if (v.length < 3) { toast('اكتب الاسم'); return; }
        if (window.ArTrans && ArTrans.hasAr(v)) { var en = ArTrans.toEn(v); if (en) v = en; }
        if (window.ORCloud && ORCloud.saveSugg) ORCloud.saveSugg([{ k: 'dr', n: v }]);
        close(); toast('اتحفظ'); setTimeout(function () { drSheet(v); }, 600);
      } }, svg('check', 22), 'حفظ'));
      sh.appendChild(h('button', { class: 'btn light', onclick: close }, 'إلغاء'));
      setTimeout(function () { inp.focus(); }, 80);
    });
  }
  /* تعديل اسم استشاري: بيتبدل في عملياته وفي الحالات المسجلة */
  function renameDr(oldName) {
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, 'تعديل اسم الاستشاري'));
      var inp = h('input', { value: oldName, maxlength: 60 });
      sh.appendChild(inp);
      sh.appendChild(h('p', { class: 'hint' }, 'الاسم الجديد هيتبدل في عملياته وفي الحالات المسجلة كمان. العربي بيتحول إنجليزي لوحده.'));
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        var v = inp.value.replace(/\s+/g, ' ').trim();
        if (v.length < 3) { toast('اكتب الاسم'); return; }
        if (v === oldName) { close(); return; }
        if (window.ArTrans && ArTrans.hasAr(v)) { var en = ArTrans.toEn(v); if (en) v = en; }
        v = flipDr(v);
        var oldHit = drSaved(oldName);
        if (window.ORCloud && ORCloud.saveSugg) ORCloud.saveSugg([{ k: 'dr', n: v }]);
        dpOf(oldName).forEach(function (it) {
          if (window.ORCloud && ORCloud.saveSugg) ORCloud.saveSugg([{ k: 'dp', n: it.n, dr: v }]);
          dropSugg('dp', it, null);
        });
        var hit = oldHit ? suggList('dr').filter(function (x) { return x.n === oldHit; })[0] : null;
        if (hit) dropSugg('dr', hit, null);
        var k = drK(oldName), sk = latSkel(oldName);
        state.entries.forEach(function (e) {
          if (drK(e.dr) === k || (!!sk && latSkel(e.dr) === sk)) { e.dr = v; e.sent = false; }
        });
        save(); close(); render(); toast('اتعدل الاسم');
      } }, svg('check', 22), 'حفظ الاسم'));
      sh.appendChild(h('button', { class: 'btn light', onclick: close }, 'إلغاء'));
      setTimeout(function () { inp.focus(); inp.select(); }, 80);
    });
  }
  function drSheet(name) {
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, name));
      var box = h('div');
      function draw() {
        box.innerHTML = '';
        var list = dpOf(name);
        box.appendChild(h('div', { class: 'nmh' }, 'عملياته · ' + list.length));
        if (!list.length) box.appendChild(h('div', { class: 'pkempty' }, 'مفيش عمليات لسه — اكتب أول عملية تحت'));
        var w = h('div', { class: 'sugc' });
        list.forEach(function (it) {
          w.appendChild(h('button', { type: 'button', class: 'sugbtn', onclick: function () { delSugg('dp', it, draw); } }, it.n, h('span', { class: 'sx' }, '\u2715')));
        });
        box.appendChild(w);
      }
      draw();
      sh.appendChild(box);
      var inp = h('input', { placeholder: 'اسم العملية', maxlength: 160 });
      sh.appendChild(h('div', null, h('label', null, 'إضافة عملية'), inp));
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        var v = inp.value.replace(/\s+/g, ' ').trim();
        if (v.length < 2) { toast('اكتب اسم العملية'); return; }
        if (window.ArTrans && ArTrans.hasAr(v)) { var en = ArTrans.toEn(v); if (en) v = en; }
        if (window.OrOcr) v = window.OrOcr.shortOp(v);
        if (window.ORCloud && ORCloud.saveSugg) ORCloud.saveSugg([{ k: 'dp', n: v, dr: name }]);
        inp.value = ''; toast('اتحفظت'); setTimeout(draw, 500);
      } }, svg('plus', 22), 'إضافة العملية'));
      sh.appendChild(h('button', { class: 'btn light', onclick: function () { renameDr(name); } }, svg('edit', 20), 'تعديل الاسم'));
      sh.appendChild(h('button', { class: 'btn light', onclick: function () { close(); render(); } }, 'رجوع'));
      sh.appendChild(h('button', { class: 'btn red', onclick: function () {
        confirmBox('حذف «' + name + '» وكل عملياته؟', 'نعم، احذف', function () {
          dpOf(name).forEach(function (it) { dropSugg('dp', it, null); });
          var dr = drSaved(name);
          if (dr) { var hit = suggList('dr').filter(function (x) { return x.n === dr; })[0]; if (hit) dropSugg('dr', hit, null); }
          close(); render(); toast('اتمسح');
        });
      } }, svg('trash', 20), 'حذف الاستشاري'));
      setTimeout(function () { inp.focus(); }, 80);
    });
  }

  function backup() {
    var blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
    var a = h('a', { href: URL.createObjectURL(blob), download: 'or-booking-backup-' + todayStr() + '.json' });
    document.body.appendChild(a); a.click(); a.remove(); toast('تم حفظ النسخة الاحتياطية');
  }
  function restore() {
    var f = h('input', { type: 'file', accept: 'application/json,.json' });
    f.addEventListener('change', function () {
      var file = f.files[0]; if (!file) return;
      var rd = new FileReader();
      rd.onload = function () {
        try { var d = JSON.parse(rd.result); if (!d.rooms || !d.entries) throw 0; state = d; save(); render(); toast('تم الاسترجاع'); }
        catch (e) { toast('الملف غير صالح'); }
      };
      rd.readAsText(file);
    });
    f.click();
  }

  /* ---- Excel list import ------------------------------------------------
     Reads the hospital OR sheet in the browser and files each case under its
     room, in file order. Privacy: only room, procedure, surgeon and date are
     kept. Patient name, patient number, sex and age are never stored or sent. */
  function zipRead(buf) {
    var dv = new DataView(buf), u8 = new Uint8Array(buf), eocd = -1;
    for (var i = u8.length - 22; i >= 0 && i >= u8.length - 65558; i--) { if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; } }
    if (eocd < 0) return null;
    var count = dv.getUint16(eocd + 10, true), off = dv.getUint32(eocd + 16, true), map = {};
    for (var n = 0; n < count; n++) {
      if (off + 46 > u8.length || dv.getUint32(off, true) !== 0x02014b50) break;
      var method = dv.getUint16(off + 10, true), csize = dv.getUint32(off + 20, true);
      var nlen = dv.getUint16(off + 28, true), elen = dv.getUint16(off + 30, true), clen = dv.getUint16(off + 32, true);
      var lho = dv.getUint32(off + 42, true);
      var name = new TextDecoder('utf-8').decode(u8.subarray(off + 46, off + 46 + nlen));
      map[name] = { method: method, size: csize, off: lho };
      off += 46 + nlen + elen + clen;
    }
    return {
      get: function (name) {
        var f = map[name]; if (!f) return Promise.resolve('');
        var q = f.off, ln = dv.getUint16(q + 26, true), le = dv.getUint16(q + 28, true);
        var start = q + 30 + ln + le, data = u8.subarray(start, start + f.size);
        var done = f.method === 0 ? Promise.resolve(data)
          : (typeof DecompressionStream === 'undefined' ? Promise.reject(new Error('no inflate'))
            : new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer().then(function (ab) { return new Uint8Array(ab); }));
        return done.then(function (bytes) { return new TextDecoder('utf-8').decode(bytes); });
      }
    };
  }
  function colIndex(ref) { var s = String(ref || '').replace(/[0-9]/g, ''), n = 0; for (var i = 0; i < s.length; i++) n = n * 26 + (s.charCodeAt(i) - 64); return n - 1; }
  function sharedStrings(xml) {
    var doc = new DOMParser().parseFromString(xml, 'application/xml'), out = [];
    Array.prototype.forEach.call(doc.getElementsByTagName('si'), function (si) {
      var t = ''; Array.prototype.forEach.call(si.getElementsByTagName('t'), function (x) { t += x.textContent; }); out.push(t);
    });
    return out;
  }
  function sheetRows(xml) {
    var doc = new DOMParser().parseFromString(xml, 'application/xml'), out = [];
    Array.prototype.forEach.call(doc.getElementsByTagName('row'), function (r) {
      var arr = [];
      Array.prototype.forEach.call(r.getElementsByTagName('c'), function (c) {
        var t = c.getAttribute('t'), v = c.getElementsByTagName('v')[0], val = '';
        if (t === 'inlineStr') { var is = c.getElementsByTagName('t')[0]; val = is ? is.textContent : ''; }
        else if (v) val = v.textContent;
        arr[colIndex(c.getAttribute('r'))] = { t: t, v: val };
      });
      out.push(arr);
    });
    return out;
  }
  function serialDate(n) { var d = new Date(Date.UTC(1899, 11, 30) + Math.floor(n) * 86400000); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  /* A real date cell only: an Excel date serial in the 2000-2100 window, or a date written with a year
     between 2000 and 2100. Times, plain numbers and 2-digit years such as 01/01/53 are refused, so a
     time column can never turn into 01/01/1953. */
  function okYear(y) { return y >= 2000 && y <= 2100; }
  function hasLetters(s) { return /[\u0600-\u06FFA-Za-z]/.test(String(s || '')); }
  function toDateStr(cell) {
    if (!cell || cell.v === '' || cell.v == null) return '';
    if (cell.t !== 's' && cell.t !== 'inlineStr' && !isNaN(+cell.v)) {
      var n = +cell.v;
      if (n > 36526 && n < 73051) return serialDate(n);
      return '';
    }
    var s = String(cell.v).trim();
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return okYear(+m[1]) ? m[1] + '-' + pad(+m[2]) + '-' + pad(+m[3]) : '';
    m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})(?!\d)/);
    if (m) { var y = +m[3]; return okYear(y) ? y + '-' + pad(+m[2]) + '-' + pad(+m[1]) : ''; }
    return '';
  }
  /* an Excel time is a fraction of a day: 0.3333 -> 08:00, 0.4166 -> 10:00 */
  function excelTime(n) {
    if (n == null || !isFinite(n) || n < 0 || n >= 1) return '';
    var mins = Math.round(n * 1440) % 1440;
    return pad(Math.floor(mins / 60)) + ':' + pad(mins % 60);
  }
  function timeCell(cell) {
    if (!cell || cell.v === '' || cell.v == null) return '';
    if (cell.t !== 's' && cell.t !== 'inlineStr' && !isNaN(+cell.v)) return excelTime(+cell.v);
    var s = String(cell.v).trim(), m = s.match(/^(\d{1,2})\s*[:.]\s*(\d{2})$/);
    if (m) { var hh = +m[1], mm = +m[2]; if (hh < 24 && mm < 60) return pad(hh) + ':' + pad(mm); }
    return '';
  }
  /* a person's name, never a number or a unit code such as ARUROLOP or ULTRA MAJ */
  function looksLikeName(v) {
    v = String(v || '').trim();
    if (!v || !hasLetters(v)) return false;
    /* a unit code is one all-caps token (ARUROLOP) or a short code pair (ULTRA MAJ);
       a consultant written in capitals has a real name's worth of words (PROF AMR MAHER) */
    if (/^[A-Z0-9][A-Z0-9.\-]*$/.test(v)) return false;
    if (/^[A-Z0-9 .\-]+$/.test(v)) { var ws = v.split(/\s+/).filter(Boolean); if (ws.length < 3 && v.length <= 16) return false; }
    if (/^[\d.\s]+$/.test(v)) return false;
    return true;
  }
  /* ---- any-layout sheet reader -----------------------------------------
     Works out the columns from the header words when there is a header row, and from
     what the cells actually contain when there is not: a procedure column, a consultant
     column, a time column (Excel time fractions become HH:MM), a date column. Patient
     columns, serial numbers, specialty and unit codes are left out. */
  /* Header words, checked in this order. Patient / name / age / sex and the second team column
     are recognised first so a patient name column can never be taken as the consultant. */
  var HDR = [
    ['skip', /(team\s*[2-9]|مريض|المريض|patient|اسم|name|sex|age|عمر|سن|رقم|number|hospital|code|تخصص|special|unit|قسم|diagnos|ward|bed)/i],
    ['dr', /(team\s*1|team|استشاري|الإستشاري|الطبيب|طبيب|دكتور|doctor|surgeon|consultant)/i],
    ['op', /(عملي|عملية|العمليات|operation|procedure|surgery|proc\b)/i],
    ['time', /(وقت|الوقت|الساعة|الساعه|time|start)/i],
    ['date', /(تاريخ|التاريخ|date)/i],
    ['room', /(غرفة|غرف|room|theatre)/i]
  ];
  /* A patient cell: a name followed by age and sex, like "AHMED NASR (M, 40)" or "(W, 63)". */
  function patientCell(t) { return /\(\s*[MW]\s*,\s*\d{1,3}\s*\)/i.test(String(t || '')); }
  /* Arabic letters -> Latin, so an Arabic name can be compared with an English one. */
  var AR2L = { 'ا': 'a', 'أ': 'a', 'إ': 'a', 'آ': 'a', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'g', 'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd', 'ط': 't', 'ظ': 'z', 'ع': 'a', 'غ': 'gh', 'ف': 'f', 'ق': 'k', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ى': 'a', 'ة': 'a', 'ء': '', 'ئ': 'y', 'ؤ': 'w' };
  function latToks(s) {
    s = String(s || '').toLowerCase();
    var out = '';
    for (var i = 0; i < s.length; i++) { var ch = s.charAt(i); out += (AR2L[ch] !== undefined ? AR2L[ch] : ch); }
    return out.replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean)
      .map(function (w) { return w.replace(/[aeiouwy]/g, '').replace(/(.)\1+/g, '$1'); })
      .filter(function (w) { return w.length > 1; });
  }
  function latSkel(s) { return latToks(s).slice().sort().join(' '); }
  /* a consultant name reduced to one form for comparing: no د. prefix, single spaces, lower case */
  function drK(s) { return String(s || '').replace(/^\u062F\.?\s*/, '').replace(/\s+/g, ' ').trim().toLowerCase(); }
  /* عمليات الاستشاري المحفوظة، والاسم المحفوظ اللي بيساوي اللي مكتوب */
  function dpOf(name) {
    var k = drK(name), sk = latSkel(name);
    if (!k) return [];
    return ((state.sugg && state.sugg.dp) || []).filter(function (x) {
      return drK(x.dr) === k || (!!sk && latSkel(x.dr) === sk);
    });
  }
  function drSaved(name) {
    var k = drK(name), sk = latSkel(name);
    if (!k) return null;
    var hits = suggList('dr').filter(function (it) { return drK(it.n) === k || (!!sk && latSkel(it.n) === sk); });
    return hits.length ? hits[0].n : null;
  }
  function hasAr(s) { return /[\u0600-\u06FF]/.test(String(s || '')); }
  function tokMatch(a, b) {
    if (!a || !b) return false;
    return a === b || (Math.min(a.length, b.length) >= 2 && Math.abs(a.length - b.length) <= 1 && (a.indexOf(b) === 0 || b.indexOf(a) === 0));
  }
  /* Common first names: enough to tell "MEGREYA AHMED" (family first) from "DONYA MAHMOUD". */
  var FIRST_SK = {};
  ('mohamed mohammed mahmoud ahmed ahmad mostafa mustafa ali hassan hussein ibrahim youssef yusuf omar amr khaled tarek tarik hany sherif wael walid sameh ashraf ayman gamal magdy samir nabil adel emad rafat salah saad fady nader ramy rami tamer hossam husam islam marwan karim kareem hazem shadi aly abdallah abdullah mohsen reda safwat shawky sobhy talaat yasser zakaria fouad fares moataz mokhtar nour hala donya dina mona sara sarah rania dalia heba aya marwa nada salma yasmin yasmine fatma faten amani enas manal doaa asmaa shimaa eman nesma reham ghada hoda sahar sanaa abeer amal wafaa hana hanaa hanan mai mariam maryam naglaa nabila soha somaya sabreen walaa wessam basma menna alaa esraa rana shahd shorouk tasneem yara yomna diana demiana kamal gaber').split(' ').forEach(function (n) { FIRST_SK[latSkel(n)] = 1; });
  function isFirstName(w) {
    var s = String(w || '').toLowerCase().replace(/[^a-z]/g, '');
    if (/^abd/.test(s)) return true;   /* Abdullah, Abdulhadi, Abdelrahman */
    var k = latSkel(w); return !!k && !!FIRST_SK[k];
  }
  /* The hospital sheet writes the family name first ("MEGREYA AHMED"); we keep doctor names
     first name first ("Ahmed Megreya"). Arabic names are already in that order, and a name that
     already starts with a first name is left alone. */
  function flipDr(s) {
    var v = String(s || '').replace(/\s+/g, ' ').trim();
    if (!v || hasAr(v)) return v;
    var parts = v.split(' '), i = 0;
    if (parts.length >= 3 && /^(prof\.?|dr\.?|doctor)$/i.test(parts[0])) i = 1;
    if (parts.length - i < 2) return v;
    if (isFirstName(parts[i])) return v;          /* already first name first */
    if (!isFirstName(parts[i + 1])) return v;     /* no clear sign it is reversed */
    var t = parts[i]; parts[i] = parts[i + 1]; parts[i + 1] = t;
    return parts.join(' ');
  }
  /* the saved English name written in the order the Arabic was typed */
  function nameInOrder(typed, saved) {
    var words = String(saved || '').split(/\s+/).filter(Boolean), title = '', used = {}, out = [];
    if (words.length > 1 && /^(prof\.?|dr\.?|doctor)$/i.test(words[0])) { title = words.shift(); }
    latToks(typed).forEach(function (t) {
      for (var i = 0; i < words.length; i++) {
        if (used[i]) continue;
        var u = latToks(words[i])[0] || '';
        if (tokMatch(u, t)) { used[i] = 1; out.push(words[i]); return; }
      }
    });
    words.forEach(function (w, i) { if (!used[i]) out.push(w); });
    return (title ? title + ' ' : '') + out.join(' ');
  }
  function cellInfo(c, ss) {
    if (!c) return { txt: '', num: null, isNum: false };
    var raw = c.v == null ? '' : String(c.v);
    if (c.t === 's') raw = String(ss[+c.v] || '');
    var isStr = (c.t === 's' || c.t === 'inlineStr');
    var num = (!isStr && raw.trim() !== '' && !isNaN(+raw)) ? +raw : null;
    return { txt: String(raw).trim(), num: num, isNum: num !== null };
  }
  function hdrKind(t) {
    if (!t) return '';
    for (var i = 0; i < HDR.length; i++) { if (HDR[i][1].test(t)) return HDR[i][0]; }
    return '';
  }
  function parseAnySheet(rows, ss) {
    var info = rows.map(function (r) { return (r || []).map(function (c) { return cellInfo(c, ss); }); });
    /* 1) a header row anywhere near the top: the words tell us the columns */
    var map = {}, hdr = -1;
    for (var ri = 0; ri < Math.min(info.length, 25); ri++) {
      var m = {}, hits = 0;
      info[ri].forEach(function (c, ci) {
        var k = hdrKind(c.txt);
        if (!k) return;
        if (k === 'skip') { if (!(ci in m)) m[ci] = 'skip'; return; }
        if (!(ci in m)) { m[ci] = k; hits++; }
      });
      if (m && (Object.keys(m).indexOf('0') >= 0 || true) && hits >= 2 && (Object.keys(m).some(function (k) { return m[k] === 'op'; }) || Object.keys(m).some(function (k) { return m[k] === 'dr'; }))) { map = m; hdr = ri; break; }
    }
    var colOf = {}, hdrCols = {};
    Object.keys(map).forEach(function (ci) { var k = map[ci]; if (!colOf[k]) { colOf[k] = +ci; hdrCols[+ci] = 1; } });
    var body = hdr >= 0 ? info.slice(hdr + 1) : info;
    /* 2) no header (or a missing column): profile what the cells contain */
    var width = 0; body.forEach(function (r) { width = Math.max(width, r.length); });
    var prof = [];
    for (var i = 0; i < width; i++) prof.push({ i: i, count: 0, letters: 0, names: 0, frac: 0, serial: 0, dates: 0, lenSum: 0, rooms: 0, pat: 0 });
    body.forEach(function (r) {
      r.forEach(function (c, ci) {
        if (!c || (!c.txt && !c.isNum)) return;
        var p = prof[ci]; if (!p) return;
        p.count++;
        if (c.isNum) {
          if (c.num >= 0 && c.num < 1) p.frac++;
          if (c.num > 36526 && c.num < 73051) p.serial++;
          return;
        }
        if (patientCell(c.txt)) p.pat++;
        if (hasLetters(c.txt)) { p.letters++; p.lenSum += c.txt.length; }
        if (looksLikeName(c.txt) && !patientCell(c.txt)) p.names++;
        if (/^\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{4}$/.test(c.txt)) p.dates++;
        if (/^OR\s*[-–]?\s*\d{1,2}$/i.test(c.txt)) p.rooms++;
      });
    });
    function pick(test, exclude) {
      var best = -1, bestScore = 0;
      prof.forEach(function (p) {
        if (exclude && exclude.indexOf(p.i) >= 0) return;
        var s = test(p);
        if (s > bestScore) { bestScore = s; best = p.i; }
      });
      return bestScore > 0 ? best : -1;
    }
    var used = [];
    /* a column holding patient names / ages is never a consultant, procedure or room column */
    prof.forEach(function (p) { if (p.pat >= Math.max(1, p.count * 0.3)) used.push(p.i); });
    /* a labelled column we decided to skip (patient, name, age, sex, number, unit...) is never reused */
    Object.keys(map).forEach(function (ci) { if (map[ci] === 'skip') used.push(+ci); });
    if (colOf.date == null) { var dc = pick(function (p) { return p.serial * 3 + p.dates; }); if (dc >= 0) { colOf.date = dc; used.push(dc); } }
    if (colOf.time == null) { var tc = pick(function (p) { return p.frac; }, used); if (tc >= 0) { colOf.time = tc; used.push(tc); } }
    if (colOf.op == null) { var oc = pick(function (p) { return p.letters ? p.letters * (p.lenSum / p.letters) : 0; }, used); if (oc >= 0) { colOf.op = oc; used.push(oc); } }
    /* the consultant comes only from a column the sheet labels Team 1 / consultant / doctor.
       Guessing one from the content could take a patient name, so a sheet without that column
       imports its cases with no consultant and the preview asks for it. */
    if (colOf.room == null) { var rm = pick(function (p) { return p.rooms; }, []); if (rm >= 0) colOf.room = rm; }
    if (colOf.op == null) return [];
    /* 3) read the rows */
    var cases = [], roomName = '';
    body.forEach(function (r) {
      function at(ci) { return ci == null || !r[ci] ? { txt: '', num: null, isNum: false } : r[ci]; }
      var first = '', firstI = -1;
      for (var k = 0; k < r.length; k++) { if (r[k] && (r[k].txt || r[k].isNum)) { first = r[k].txt; firstI = k; break; } }
      var head = first.match(/^OR\s*[-–]?\s*(\d{1,2})$/i);
      if (head && firstI !== colOf.op) { roomName = 'OR ' + (+head[1]); return; }
      if (colOf.room != null) { var rv = at(colOf.room).txt, rm2 = rv.match(/^OR\s*[-–]?\s*(\d{1,2})$/i) || rv.match(/^(\d{1,2})$/); if (rm2) roomName = 'OR ' + (+rm2[1]); }
      var op = at(colOf.op).txt;
      if (!op || !hasLetters(op) || hdrKind(op) === 'op' || hdrKind(op) === 'skip') return;
      var dr = '';
      if (colOf.dr != null) {
        var dv = at(colOf.dr).txt;
        if (dv && hasLetters(dv) && !patientCell(dv) && (hdrCols[colOf.dr] || looksLikeName(dv))) dr = dv;
      }
      var time = '';
      if (colOf.time != null) { var tv = at(colOf.time); time = tv.isNum ? excelTime(tv.num) : timeCell({ t: 'inlineStr', v: tv.txt }); }
      if (!time) { for (var ti = 0; ti < r.length; ti++) { if (ti === colOf.date) continue; if (r[ti] && r[ti].isNum && r[ti].num >= 0 && r[ti].num < 1) { time = excelTime(r[ti].num); break; } } }
      var d = '';
      if (colOf.date != null) {
        var cd = at(colOf.date);
        d = toDateStr({ t: cd.isNum ? null : 'inlineStr', v: cd.isNum ? cd.num : cd.txt });
        if (!time && cd.isNum && cd.num >= 1 && cd.num < 73051) { var fr = cd.num - Math.floor(cd.num); if (fr > 0.0001) time = excelTime(fr); }
      }
      if (!d) { for (var di = 0; di < r.length; di++) { if (di === colOf.time) continue; var c2 = r[di]; if (!c2) continue; var dd = toDateStr({ t: c2.isNum ? null : 'inlineStr', v: c2.isNum ? c2.num : c2.txt }); if (dd) { d = dd; break; } } }
      cases.push({ room: roomName || 'OR 1', op: window.OrOcr.shortOp(op), dr: flipDr(dr), sp: '', time: time, date: d });
    });
    /* one-day sheet (a merged date cell repeats down the column): fill the blanks from it.
       A sheet with several dates leaves the blank rows empty so the preview asks for their date. */
    var dset = {}; cases.forEach(function (c) { if (c.date) dset[c.date] = 1; });
    var dkeys = Object.keys(dset);
    if (dkeys.length === 1) cases.forEach(function (c) { if (!c.date) c.date = dkeys[0]; });
    return cases;
  }
  function parseOrSheet(rows, ss) { return parseAnySheet(rows, ss); }
  function roomForName(name) {
    var want = String(name).replace(/\s+/g, '').toUpperCase();
    var hit = state.rooms.filter(function (r) { return String(r.name).replace(/\s+/g, '').toUpperCase() === want; })[0];
    if (hit) return hit;
    var m = want.match(/(\d+)$/);
    if (m) hit = state.rooms.filter(function (r) { return String(r.name).replace(/\s+/g, '').toUpperCase() === 'OR' + (+m[1]); })[0];
    return hit || null;
  }
  /* quick time entry: "10" -> 10:00, "1030" -> 10:30, "930" -> 09:30. 1 to 6 means afternoon, same as the الساعة text rule. */
  function normTime(s) {
    var t = String(s || '').replace(/[\u0660-\u0669]/g, function (c) { return c.charCodeAt(0) - 1632; }).trim();
    if (!t) return '';
    var hh, mm, m = t.match(/^(\d{1,2})\s*[:.]\s*(\d{2})$/);
    if (m) { hh = +m[1]; mm = +m[2]; }
    else if (/^\d{1,2}$/.test(t)) { hh = +t; mm = 0; }
    else if (/^\d{3,4}$/.test(t)) { hh = +t.slice(0, t.length - 2); mm = +t.slice(-2); }
    else return null;
    if (hh >= 1 && hh <= 6) hh += 12;
    if (hh > 23 || mm > 59) return null;
    return pad(hh) + ':' + pad(mm);
  }
  function timeBox(init, onset) {
    var inp = h('input', { class: 'tmin', type: 'text', inputmode: 'numeric', placeholder: 'الوقت', maxlength: 5, value: init || '' });
    inp.addEventListener('blur', function () { if (inp.value === (init || '')) return; var v = normTime(inp.value); if (v === null) { inp.classList.add('bad'); onset(null); } else { inp.classList.remove('bad'); inp.value = v; onset(v); } });
    inp.addEventListener('input', function () { inp.classList.remove('bad'); });
    return inp;
  }
  function importSheet(cases) {
    var full = function (c) { return String(c.dr || ''); };
    var drKey = function (s) { return String(s || '').split(' · ')[0].replace(/\s+/g, ' ').trim().toLowerCase(); };
    var drMatch = function (a, b) { a = drKey(a); b = drKey(b); return a === b || (a.length > 1 && b.length > 1 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); }; // full name also matches an older cut name
    var pool = state.entries.slice();
    var added = 0, skipped = 0, missing = [], base = Date.now(), batch = 'b' + base;
    cases.forEach(function (c) {
      var r = roomForName(c.room);
      if (!r) { if (missing.indexOf(c.room) < 0) missing.push(c.room); return; }
      var sop = window.OrOcr.shortOp(c.op), idx = -1;
      for (var i = 0; i < pool.length; i++) { var e = pool[i]; if (e.room === r.id && e.date === c.date && opDisp(e) === sop && drMatch(full(c), e.dr)) { idx = i; break; } }
      if (idx >= 0) { var ex = pool.splice(idx, 1)[0]; ex.op = c.op.slice(0, 600); ex.dr = full(c).slice(0, 60); if (c.time) ex.time = c.time; ex.cs = batch; ex.sent = false; skipped++; return; } // existing row: refresh it into the new sheet
      state.entries.push({ id: uid(), room: r.id, op: c.op.slice(0, 600), dr: full(c).slice(0, 60), date: c.date, time: c.time || '', status: 'booked', sent: false, why: '', cs: batch, at: base + added });
      added++;
    });
    /* every consultant in the file, and each consultant's own procedures, go into the saved lists
       so they can be picked next time. saveSugg keeps one entry per name, so re-uploading the same
       sheet or a sheet that repeats a procedure adds nothing. */
    var sg = [], sgSeen = {};
    var sgAdd = function (k, n, dr) {
      n = String(n || '').replace(/\s+/g, ' ').trim(); if (!n || !hasLetters(n)) return;
      var key = k + '|' + String(dr || '').toLowerCase() + '|' + n.toLowerCase();
      if (sgSeen[key]) return; sgSeen[key] = 1;
      sg.push(dr ? { k: k, n: n, dr: dr } : { k: k, n: n });
    };
    cases.forEach(function (c) {
      if (!roomForName(c.room)) return;
      var d = String(c.dr || '').trim();
      if (!d) return;
      sgAdd('dr', d);
      var sop = window.OrOcr.shortOp(c.op);
      if (sop && hasLetters(sop)) sgAdd('dp', sop, d);
    });
    if (window.ORCloud && ORCloud.saveSugg) ORCloud.saveSugg(sg);
    if (added || skipped) { activeBatch = batch; save(); if (window.ORCloud && ORCloud.setActiveBatch) ORCloud.setActiveBatch(batch); }
    render();
    var msg = added ? ('اتضاف ' + added + ' حالة') : 'مفيش حالات جديدة';
    if (skipped) msg += ' · ' + skipped + ' موجودة بالفعل';
    if (missing.length) msg += ' · غرف مش موجودة: ' + missing.join('، ');
    toast(msg);
  }
  function importPreview(cases) {
    var dates = {}, noDate = 0;
    cases.forEach(function (c) { if (c.date) dates[c.date] = 1; else noDate++; });
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, 'استيراد ليستة · ' + cases.length + ' حالة'));
      var ds = Object.keys(dates).sort();
      if (ds.length) sh.appendChild(h('p', { class: 'hint' }, ds.length === 1 ? ('يوم ' + dmy(ds[0])) : ('أيام: ' + ds.map(dmy).join(' · '))));
      var dtFix = null;
      if (noDate) {
        dtFix = h('input', { type: 'date', value: ds[0] || todayStr() });
        sh.appendChild(h('div', null, h('label', null, 'تاريخ الحالات اللي من غير تاريخ (' + noDate + ')'), dtFix));
      }
      sh.appendChild(h('p', { class: 'hint' }, 'اكتب الوقت لو عايز (مثلا 10 أو 1030) أو سيبه فاضي.'));
      var lastRoom = null, bad = false;
      cases.forEach(function (c) {
        var r = roomForName(c.room), rn = r ? r.name : (c.room + ' (مش موجودة)');
        if (rn !== lastRoom) { sh.appendChild(h('div', { class: 'gh' }, rn)); lastRoom = rn; }
        var tb = timeBox(c.time || '', function (v) { if (v === null) { bad = true; } else { c.time = v; } });
        tb.addEventListener('input', function () { bad = false; });
        sh.appendChild(h('div', { class: 'ocrrow improw' }, h('div', { class: 'imptx' }, h('b', null, c.op), h('small', null, [c.dr, c.sp].filter(Boolean).join(' · '))), tb));
      });
      sh.appendChild(h('p', { class: 'hint' }, 'هيتسجل الغرفة والعملية والاستشاري والتخصص والتاريخ والوقت بس — من غير أسماء المرضى.'));
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        document.activeElement && document.activeElement.blur && document.activeElement.blur();
        if (sh.querySelector('.tmin.bad')) { toast('في وقت مش مظبوط'); return; }
        if (dtFix) cases.forEach(function (c) { if (!c.date) c.date = dtFix.value || todayStr(); });
        close(); importSheet(cases);
      } }, 'استيراد'));
      sh.appendChild(h('button', { class: 'btn light', onclick: close }, 'إلغاء'));
    });
  }
  function importList() {
    var f = h('input', { type: 'file', accept: '.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    f.addEventListener('change', function () {
      var file = f.files[0]; if (!file) return;
      toast('جاري قراءة الملف...');
      file.arrayBuffer().then(function (buf) {
        var zip = zipRead(buf); if (!zip) throw new Error('zip');
        var jobs = [zip.get('xl/sharedStrings.xml')];
        for (var si = 1; si <= 8; si++) jobs.push(zip.get('xl/worksheets/sheet' + si + '.xml'));
        return Promise.all(jobs);
      }).then(function (parts) {
        var ss = parts[0] ? sharedStrings(parts[0]) : [];
        var cases = [];
        parts.slice(1).forEach(function (xml) { if (xml) cases = cases.concat(parseAnySheet(sheetRows(xml), ss)); });
        if (!cases.length) { toast('مفيش حالات في الملف'); return; }
        importPreview(cases);
      }).catch(function () { toast('مش عارف أقرا الملف'); });
    });
    f.click();
  }

  /* ---- Photo list import (free, on-device OCR) ---------------------------
     The photo is read in this browser only (Tesseract, files served from this
     site). It is never uploaded or stored. Only room, procedure, surgeon (two
     names) and date are kept, and the user fixes them in a preview first. */
  var tessLoad = null;
  function loadTess() {
    if (window.Tesseract) return Promise.resolve();
    if (!tessLoad) tessLoad = new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = './tess/tesseract.min.js';
      s.onload = ok; s.onerror = function () { tessLoad = null; no(new Error('load')); }; document.head.appendChild(s);
    });
    return tessLoad;
  }
  function prepCanvas(bmp, bin) {
    var w = bmp.width, hh = bmp.height, k = 1;
    if (w < 2200) k = 2200 / w; else if (w > 3000) k = 3000 / w;
    var cv = document.createElement('canvas'); cv.width = Math.round(w * k); cv.height = Math.round(hh * k);
    var cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(bmp, 0, 0, cv.width, cv.height);
    var im = cx.getImageData(0, 0, cv.width, cv.height), d = im.data, hist = new Array(256).fill(0), n = cv.width * cv.height, i;
    for (i = 0; i < d.length; i += 4) { var g = Math.round(d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114); d[i] = g; hist[g]++; }
    var lo = 0, hi = 255, acc = 0;
    for (i = 0; i < 256; i++) { acc += hist[i]; if (acc > n * 0.01) { lo = i; break; } }
    acc = 0; for (i = 255; i >= 0; i--) { acc += hist[i]; if (acc > n * 0.01) { hi = i; break; } }
    var span = Math.max(1, hi - lo);
    for (i = 0; i < d.length; i += 4) {
      var v = Math.max(0, Math.min(255, (d[i] - lo) * 255 / span));
      if (bin) v = v > 150 ? 255 : 0;
      d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
    }
    cx.putImageData(im, 0, 0); return cv;
  }
  function ocrWords(res) {
    var out = [];
    (res.data.blocks || []).forEach(function (b) { b.paragraphs.forEach(function (p) { p.lines.forEach(function (l) { l.words.forEach(function (x) {
      out.push({ text: x.text, x0: x.bbox.x0, x1: x.bbox.x1, y0: x.bbox.y0, y1: x.bbox.y1 });
    }); }); }); });
    return out;
  }
  function importPhoto() {
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, 'استيراد من صورة'));
      sh.appendChild(h('button', { class: 'btn', onclick: function () { close(); pickPhoto(true); } }, svg('plus', 20), 'الكاميرا'));
      sh.appendChild(h('button', { class: 'btn light', onclick: function () { close(); pickPhoto(false); } }, svg('copy', 20), 'من المعرض'));
      sh.appendChild(h('p', { class: 'hint' }, 'صوّر الشاشة مستقيمة وقريبة وواضحة من غير انعكاس. الصورة بتتقري على جهازك وبتتمسح.'));
      sh.appendChild(h('button', { class: 'btn light', onclick: close }, 'إلغاء'));
    });
  }
  function pickPhoto(cam) {
    var f = h('input', { type: 'file', accept: 'image/*' });
    if (cam) f.setAttribute('capture', 'environment');
    f.addEventListener('change', function () {
      var file = f.files[0]; if (!file) return;
      var url = URL.createObjectURL(file), worker = null;
      var done = function () { if (worker) { try { worker.terminate(); } catch (e) {} } };
      var bar = h('div', { class: 'toast' }, 'جاري قراءة الصورة... (ممكن تاخد دقيقة)'); document.body.appendChild(bar);
      var say = function (m) { bar.textContent = m; };
      loadTess().then(function () {
        var abs = function (p) { return new URL(p, location.href).href; };
        return window.Tesseract.createWorker('eng', 1, { workerPath: abs('./tess/worker.min.js'), corePath: abs('./tess/'), langPath: abs('./tess/'), gzip: true });
      }).then(function (w) {
        worker = w;
        return w.setParameters({ tessedit_pageseg_mode: '11' }).then(function () { return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return createImageBitmap(file); }); });
      }).then(function (bmp) {
        var best = null;
        function pass(bin, msg) {
          say(msg);
          return worker.recognize(prepCanvas(bmp, bin), {}, { blocks: true }).then(function (res) {
            var o = window.OrOcr.parseWords(ocrWords(res)); o.score = o.cases.length + 3 * o.headings;
            if (!best || o.score > best.score) best = o;
          });
        }
        return pass(false, 'قراءة الصورة (1/2)...').then(function () { return pass(true, 'قراءة الصورة (2/2)...'); }).then(function () { bar.remove(); done(); photoPreview(best, url); });
      }).catch(function () { bar.remove(); done(); URL.revokeObjectURL(url); toast('مش عارف أقرا الصورة — جرّب ملف الـ Excel'); });
    });
    f.click();
  }
  function photoPreview(o, url) {
    var rows = o.cases.map(function (c) { return { room: c.room, op: c.op, dr: c.dr, sp: c.sp || '', time: '' }; });
    var roomNames = state.rooms.map(function (r) { return r.name; });
    var date = o.date || todayStr();
    sheet(function (sh, close) {
      var end = function () { URL.revokeObjectURL(url); close(); };
      sh.appendChild(h('h2', null, 'استيراد من صورة'));
      var img = h('img', { class: 'ocrimg', alt: 'الصورة', src: url }); sh.appendChild(img);
      sh.appendChild(h('p', { class: 'ocrwarn' }, 'القراءة من الصورة مش مضمونة: ممكن تغلط في حرف أو تفوّت صف. قارن بالصورة وصحّح أو ضيف الناقص قبل ما تحفظ.'));
      var dt = h('input', { type: 'date', value: date });
      sh.appendChild(h('div', null, h('label', null, 'التاريخ'), dt));
      var count = h('p', { class: 'hint' }), list = h('div');
      sh.appendChild(count); sh.appendChild(list);
      function draw() {
        var nodr = rows.filter(function (r) { return !r.dr; }).length;
        count.textContent = 'عدد الحالات: ' + rows.length + (o.headings ? '' : ' · مقدرتش أقرا عناوين الغرف، راجع الغرفة في كل صف') + (rows.length && nodr > rows.length / 2 ? ' · أغلب الصفوف من غير استشاري: الصورة مش واضحة، صوّرها أقرب وأحدّ' : '');
        list.innerHTML = '';
        rows.forEach(function (r, i) {
          var sel = h('select', { onchange: function () { r.room = sel.value; } });
          roomNames.forEach(function (n) { var op = h('option', { value: n }, n); if (n === r.room) op.selected = true; sel.appendChild(op); });
          if (roomNames.indexOf(r.room) < 0) { r.room = roomNames[0] || r.room; sel.value = r.room; }
          var op = h('textarea', { class: 'ocrop', placeholder: 'العملية', oninput: function () { r.op = op.value; } }); op.value = r.op;
          var dr = h('input', { placeholder: 'الاستشاري (اسمين)', value: r.dr, oninput: function () { r.dr = dr.value; } });
          var tb = timeBox(r.time, function (v) { r.time = v === null ? '' : v; });
          list.appendChild(h('div', { class: 'ocrrow' }, h('div', { class: 'ocrtop' }, sel, tb,
            h('button', { type: 'button', class: 'ocrdel', 'aria-label': 'حذف', onclick: function () { rows.splice(i, 1); draw(); } }, '✕')), op, dr, r.sp ? h('small', { class: 'hint' }, r.sp) : null));
        });
      }
      draw();
      sh.appendChild(h('button', { class: 'btn light', onclick: function () { rows.push({ room: rows.length ? rows[rows.length - 1].room : roomNames[0], op: '', dr: '', sp: '', time: '' }); draw(); } }, '+ إضافة حالة'));
      sh.appendChild(h('p', { class: 'hint' }, 'هيتسجل الغرفة والعملية والاستشاري والتاريخ بس. الصورة بتتقري على جهازك وبتتمسح، ومبتترفعش على أي مكان. ما تكتبش أسماء مرضى.'));
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        document.activeElement && document.activeElement.blur && document.activeElement.blur();
        if (list.querySelector('.tmin.bad')) { toast('في وقت مش مظبوط'); return; }
        var cases = rows.filter(function (r) { return r.op.trim(); }).map(function (r) { return { room: r.room, op: r.op.trim(), dr: r.dr.trim(), sp: r.sp, time: r.time || '', date: dt.value || todayStr() }; });
        if (!cases.length) { toast('مفيش حالات'); return; }
        end(); importSheet(cases);
      } }, 'حفظ'));
      sh.appendChild(h('button', { class: 'btn light', onclick: end }, 'إلغاء'));
    });
  }

  /* ---- saved names: a box with an arrow; pick one from the list, or type a new name ---- */
  function suggKeyOf(kind, it) {
    var nm = function (s) { return String(s || '').replace(/^\s*(?:د\.?|dr\.?(?=\s|$)|doctor\.?(?=\s|$))\s*/i, '').replace(/\s+/g, ' ').trim().toLowerCase(); };
    return kind === 'dp' ? (nm(it.dr) + '|' + nm(it.n)) : nm(it.n);
  }
  /* Newest first, and one row per name: the same doctor or procedure saved twice (by an import,
     in a different case or with a د. prefix) shows once. */
  function suggList(kind) {
    var src = (state.sugg && state.sugg[kind]) || [], out = src.slice();
    out.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
    var seen = {}, uniq = [];
    out.forEach(function (it) { var k = suggKeyOf(kind, it); if (seen[k]) return; seen[k] = 1; uniq.push(it); });
    return uniq;
  }
  function dropSugg(kind, item, after) {
    if (window.ORCloud && ORCloud.delSugg && item.id) ORCloud.delSugg(item.id);
    state.sugg = state.sugg || { op: [], dr: [], dp: [] };
    state.sugg[kind] = (state.sugg[kind] || []).filter(function (x) { return x.id !== item.id; });
    if (after) after();
    toast('اتمسح من المحفوظة');
  }
  function delSugg(kind, item, after) {
    confirmBox('حذف «' + item.n + '» من الأسماء المحفوظة؟', 'نعم، احذف', function () { dropSugg(kind, item, after); });
  }


  function lineAt(ta) {
    var v = ta.value, pos = ta.selectionStart == null ? v.length : ta.selectionStart;
    var s = v.lastIndexOf('\n', pos - 1) + 1, e = v.indexOf('\n', pos);
    if (e < 0) e = v.length;
    return { s: s, e: e, t: v.slice(s, e) };
  }

  function entryForm(room, entry) {
    sheet(function (sh, close) {
      var op = h('textarea', { class: 'opbox', placeholder: 'اكتب كل عملية في سطر\nمثال:\nاستئصال المرارة\nفتق إربي', maxlength: 600 }); op.value = entry ? opText(entry) : '';
      var dr = h('input', { value: entry ? entry.dr : '', placeholder: 'اسم الاستشاري (اختياري)', maxlength: 60 });
      var dt = h('input', { type: 'date', value: entry ? entry.date : (sessionStorage.getItem('or-lastdate') || todayStr()) });
      var tmv = entry ? (entry.time || '') : '', tmb = timeBox(tmv, function (v) { tmv = v; });
      var curSt = entry ? stOf(entry) : 'booked';
      var stRow = h('div', { class: 'stchips' });
      var why = h('input', { value: entry && entry.why || '', placeholder: 'السبب (اختياري)', maxlength: 120 });
      var whyBox = h('div', null, h('label', null, 'السبب'), why);
      function drawSt() { whyBox.style.display = (curSt === 'cancelled' || curSt === 'postponed') ? '' : 'none'; stRow.innerHTML = ''; (entry ? ST_KEYS : ['booked', 'postponed']).forEach(function (k) { var on = curSt === k; var b = h('button', { type: 'button', class: 'stchip' + (on ? ' on' : ''), style: on ? 'background:' + ST[k].c + ';color:#fff;border-color:' + ST[k].c : '', onclick: function () { curSt = k; drawSt(); } }, ST[k].l); stRow.appendChild(b); }); }
      drawSt();
      sh.appendChild(h('h2', null, (entry ? 'تعديل عملية' : 'تسجيل عملية') + ' · ' + room.name));
      /* one clear line under the box: what will actually be saved in English */
      /* الإنجليزي تحت الصندوق: دوس عليه يتحط مكان العربي اللي كتبته */
      var opPrev = h('button', { type: 'button', class: 'opuse', onclick: function () {
        var en = opPrev.getAttribute('data-en') || '';
        if (!en) return;
        putLine(en); opPrev.style.display = 'none'; drawOps();
      } });
      opPrev.style.display = 'none';
      function drawPrev() {
        var line = lineAt(op).t.trim();
        var en = (window.ArTrans && line && ArTrans.hasAr(line)) ? ArTrans.toEn(line) : '';
        if (!en) { opPrev.textContent = ''; opPrev.setAttribute('data-en', ''); opPrev.style.display = 'none'; return; }
        if (window.OrOcr) en = window.OrOcr.shortOp(en);
        opPrev.style.display = '';
        opPrev.setAttribute('data-en', en);
        opPrev.innerHTML = '';
        opPrev.appendChild(h('span', { class: 'ar' }, '\u2190'));
        opPrev.appendChild(h('span', null, en));
        opPrev.appendChild(h('span', { class: 'usehint' }, 'دوس لتحويلها'));
      }
      ['input', 'keyup', 'click', 'focus'].forEach(function (ev) { op.addEventListener(ev, drawPrev); });
      /* every word of the typed name is in the saved name (احمد فؤاد -> Ahmed Fouad AHMED) */
      function nameMatch(a, b) {
        var ta = latToks(a), tb = latToks(b);
        if (ta.length < 2 || !tb.length) return false;
        return ta.every(function (t) { return tb.some(function (u) { return tokMatch(u, t); }); });
      }
      /* the saved name that an Arabic name points at: the English spelling when there is one */
      function drMatchSaved(v) {
        var hits = suggList('dr').filter(function (it) { return nameMatch(v, it.n); });
        if (!hits.length) return '';
        var latin = hits.filter(function (it) { return !hasAr(it.n); });
        var pick = latin.length ? latin : hits;
        return pick.length === 1 ? String(pick[0].n) : '';
      }
      function putLine(n) {
        var c = lineAt(op), before = op.value.slice(0, c.s), after = op.value.slice(c.e);
        op.value = before + n + after;
        var p = (before + n).length;
        try { op.setSelectionRange(p, p); } catch (err) {}
        op.focus(); drawPrev();
      }
      function delBtn(kind, item, rebuild) {
        return h('button', { type: 'button', class: 'pkdel', 'aria-label': 'حذف', onclick: function (ev) { ev.preventDefault(); ev.stopPropagation(); delSugg(kind, item, rebuild); } }, '\u2715');
      }
      /* Saved names show up only while typing: a short row of taps under the field.
         Nothing opens on a tap or a focus, so the form stays one screen and two fields. */
      var drPanel = h('div', { class: 'pklist' }); drPanel.style.display = 'none';
      var opPanel = h('div', { class: 'sugc' }); opPanel.style.display = 'none';
      function chips(box, items, onPick) {
        box.innerHTML = '';
        items.slice(0, 6).forEach(function (n) {
          box.appendChild(h('button', { type: 'button', class: 'sugbtn', onclick: function () { onPick(n); box.style.display = 'none'; } }, n));
        });
        box.style.display = box.childNodes.length ? '' : 'none';
      }
      function fillDr(n) { dr.value = String(n).slice(0, 60); drPanel.style.display = 'none'; drawOwn(); drawOps(); op.focus(); }
      /* كل الاستشاريين في قايمة واضحة تحت الخانة: تفتح بالسهم أو بالدوس على الخانة، والكتابة بتفلتر */
      function buildDr() {
        var raw = String(dr.value || '').trim();
        var q = raw.toLowerCase(), k = drK(raw), seen = {}, list = [];
        suggList('dr').forEach(function (it) {
          var n = String(it.n || '');
          if (raw && (n.toLowerCase().indexOf(q) >= 0 || drK(n).indexOf(k) >= 0 || (hasAr(raw) && nameMatch(raw, n)))) {
            var key = drK(n); if (seen[key]) return; seen[key] = 1;
            list.push(n);
          } else if (!raw) {
            var key2 = drK(n); if (seen[key2]) return; seen[key2] = 1;
            list.push(n);
          }
        });
        drPanel.innerHTML = '';
        if (!list.length) {
          drPanel.appendChild(h('div', { class: 'pkempty' }, raw ? 'مفيش اسم مطابق — تقدر تحفظه' : 'مفيش أسماء محفوظة لسه'));
        } else {
          list.forEach(function (n) { drPanel.appendChild(h('button', { type: 'button', class: 'pkname prow', onclick: function () { fillDr(n); } }, n)); });
        }
        var clean = raw.replace(/\s+/g, ' ');
        var saved = clean && suggList('dr').some(function (it) { return drK(it.n) === drK(clean); });
        if (clean.length >= 3 && !saved) {
          drPanel.appendChild(h('button', { type: 'button', class: 'pkname prow add', onclick: function () {
            if (window.ORCloud && ORCloud.saveSugg) ORCloud.saveSugg([{ k: 'dr', n: clean }]);
            toast('اتحفظ في الاستشاريين');
            drPanel.style.display = 'none';
          } }, '\uFF0B احفظ «' + clean + '» كاستشاري'));
        }
        drPanel.style.display = '';
      }
      function drawOps() {
        var cur = lineAt(op).t.trim();
        if (!cur) { opPanel.style.display = 'none'; return; }
        var q = cur.toLowerCase();
        if (hasAr(cur) && window.ArTrans) { var en = ArTrans.toEn(cur); if (en) q = en.toLowerCase(); }
        var name = dr.value.trim(), own = name ? dpOf(name) : [];
        var all = own.length ? own : suggList('op');
        var names = all.map(function (it) { return String(it.n || ''); });
        var items = names.filter(function (n) { var l = n.toLowerCase(); return l !== q && l.indexOf(q) >= 0; });
        if (!items.length && q.length >= 3) items = names.filter(function (n) { return n.toLowerCase().split(/\s+/).some(function (w) { return w.indexOf(q) >= 0; }); });
        if (!items.length) items = names.filter(function (n) { return q.indexOf(n.toLowerCase()) >= 0; });
        chips(opPanel, items, function (n) { putLine(n); });
      }
      dr.addEventListener('blur', function () {
        var raw = dr.value.trim();
        if (!hasAr(raw)) return;
        var hit = drMatchSaved(raw);
        if (hit) { dr.value = nameInOrder(raw, hit).slice(0, 60); drPanel.style.display = 'none'; drawOwn(); drawOps(); }
      });
      dr.addEventListener('input', function () { buildDr(); drawOwn(); });
      dr.addEventListener('focus', buildDr);
      dr.addEventListener('click', buildDr);
      op.addEventListener('input', drawOps);
      function outsideTap(ev) {
        if (!document.body.contains(sh)) { document.removeEventListener('click', outsideTap, true); return; }
        if (drPanel.contains(ev.target) || ev.target === dr || opPanel.contains(ev.target) || ev.target === op) return;
        drPanel.style.display = 'none'; opPanel.style.display = 'none';
      }
      document.addEventListener('click', outsideTap, true);
      var drArrow = h('button', { type: 'button', class: 'pkarrow', 'aria-label': 'اختر من الاستشاريين', onclick: function () { buildDr(); } }, '\u25BE');
      sh.appendChild(h('div', null, h('label', null, 'الاستشاري'), h('div', { class: 'pickwrap' }, dr, drArrow), drPanel));
      /* اختار الاستشاري: كل عملياته تحت إيده */
      var opOwnBox = h('div', { class: 'ownops' });
      opOwnBox.style.display = 'none';
      function drawOwn() {
        opOwnBox.innerHTML = '';
        var name = dr.value.trim(), saved = name ? drSaved(name) : null, list = saved ? dpOf(saved) : [];
        if (!list.length) { opOwnBox.style.display = 'none'; return; }
        opOwnBox.style.display = '';
        opOwnBox.appendChild(h('div', { class: 'nmh' }, 'عمليات ' + saved + ' · دوس على العملية'));
        var w = h('div', { class: 'pklist pick' });
        list.forEach(function (it) { w.appendChild(h('button', { type: 'button', class: 'pkname prow', onclick: function () { putLine(it.n); op.focus(); } }, it.n)); });
        opOwnBox.appendChild(w);
      }
      sh.appendChild(h('div', null, h('label', null, entry ? 'اسم العملية' : 'العمليات (كل عملية في سطر)'), op, opPrev, opPanel, opOwnBox));
      sh.appendChild(h('div', null, h('label', null, 'التاريخ'), dt));
      sh.appendChild(h('div', null, h('label', null, 'الوقت (اختياري)'), tmb));
      sh.appendChild(h('div', null, h('label', null, 'الحالة'), stRow));
      sh.appendChild(whyBox);
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        if (!op.value.trim()) { toast('اكتب اسم العملية'); return; }
        if (!dt.value) { toast('حدد التاريخ'); return; }
        tmb.blur(); if (tmb.classList.contains('bad')) { toast('الوقت مش مظبوط'); return; }
        if (hasAr(dr.value)) { var hit = drMatchSaved(dr.value.trim()); if (hit) dr.value = nameInOrder(dr.value.trim(), hit).slice(0, 60); }
        if (patientCell(dr.value)) { dr.value = ''; toast('ده شكله اسم مريض — مش هيتسجل'); }
        var lines = op.value.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
        if (window.ArTrans) lines = lines.map(function (l) { var e = ArTrans.hasAr(l) ? ArTrans.toEn(l) : ''; return e || l; });
        if (window.OrOcr) lines = lines.map(function (l) { return window.OrOcr.shortOp(l); });
        lines.forEach(function (line, i) {
          var o = { op: line, dr: dr.value.trim(), date: dt.value, time: (i === 0) ? (tmv || '') : '', status: curSt, why: (curSt === 'cancelled' || curSt === 'postponed') ? why.value.trim() : '' };
          if (entry && i === 0) { for (var k in o) entry[k] = o[k]; entry.sent = false; }
          else { o.cs = ''; o.id = uid(); o.room = room.id; o.sent = false; o.at = Date.now() + i; state.entries.push(o); }
        });
        var sg = [];
        var dv = dr.value.trim();
        if (dv) { sg.push({ k: 'dr', n: dv }); lines.forEach(function (l) { sg.push({ k: 'dp', n: l, dr: dv }); }); }
        if (sg.length && window.ORCloud && ORCloud.saveSugg) ORCloud.saveSugg(sg);
        sessionStorage.setItem('or-lastdate', dt.value);
        save(); close(); render(); toast('تم الحفظ · ' + dmy(dt.value));
      } }, svg('check', 22), 'حفظ الحالة'));
      if (entry) sh.appendChild(h('button', { class: 'btn red', onclick: function () {
        close(); confirmBox('حذف هذه العملية؟', 'حذف', function () { state.entries = state.entries.filter(function (e) { return e.id !== entry.id; }); save(); render(); });
      } }, svg('trash', 20), 'حذف'));
      drawPrev(); drawOwn();
    });
  }

  function setStatus(e, s, after) {
    if (s === 'cancelled' || s === 'postponed') {
      sheet(function (sh, close) {
        var inp = h('input', { value: e.why || '', placeholder: 'السبب (اختياري)', maxlength: 120 });
        sh.appendChild(h('h2', null, (s === 'cancelled' ? 'سبب الإلغاء' : 'سبب التأجيل') + ' · ' + opDisp(e)));
        sh.appendChild(inp);
        function fin(why) { e.status = s; e.why = why; e.sent = false; save(); close(); after(); toast(ST[s].l); }
        sh.appendChild(h('button', { class: 'btn', style: 'background:' + ST[s].c, onclick: function () { fin(inp.value.trim()); } }, 'حفظ'));
        sh.appendChild(h('button', { class: 'btn light', onclick: function () { fin(''); } }, 'بدون سبب'));
        inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') fin(inp.value.trim()); });
        setTimeout(function () { inp.focus(); }, 80);
      });
    } else { e.status = s; e.why = ''; e.sent = false; if (s === 'done') e.doneAt = Date.now(); save(); after(); toast(ST[s].l); }
  }
  function delEntry(e) { confirmBox('حذف «' + opDisp(e) + '»؟', 'نعم، احذف', function () { state.entries = state.entries.filter(function (x) { return x.id !== e.id; }); delete pSel[e.id]; save(); render(); toast('تم الحذف'); }); }
  function delIcon(e) { return h('button', { class: 'delx', 'aria-label': 'حذف', onclick: function (ev) { ev.stopPropagation(); delEntry(e); } }, svg('trash', 18)); }
  function whyEl(e) { var k = stOf(e); return (e.why && (k === 'cancelled' || k === 'postponed')) ? h('span', { class: 'why', style: 'color:' + ST[k].c }, 'السبب: ' + e.why) : null; }
  function listData(st) {
    if (st === 'active') { // the sheet currently shown, whatever its date
      var out = [], tot = 0, dset = {};
      state.rooms.forEach(function (r) {
        var l = state.entries.filter(function (e) { return e.room === r.id && todayVisible(e); }).sort(sortE); l = grpDr(l);
        if (l.length) { out.push({ room: r, list: l }); tot += l.length; l.forEach(function (e) { dset[e.date] = 1; }); }
      });
      var dlist = Object.keys(dset).sort(), one = dlist.length === 1 ? dlist[0] : null;
      return { data: out, total: tot, date: one, title: one ? 'ليسته العمليات يوم ' + dayName(one) : 'ليسته العمليات', sub: one ? 'الموافق ' + dmy(one) : (dlist.length ? 'من ' + dmy(dlist[0]) + ' إلى ' + dmy(dlist[dlist.length - 1]) : '') };
    }
    if (st === 'today' || st.indexOf('day:') === 0) { var tdy = st === 'today' ? todayStr() : st.slice(4), dd = dayData(tdy, st === 'today'), tt = dd.reduce(function (n, g) { return n + g.list.length; }, 0); return { data: dd, total: tt, compact: st !== 'today', title: 'ليسته العمليات يوم ' + dayName(tdy), sub: 'الموافق ' + dmy(tdy) }; }
    var l = state.entries.filter(function (e) { return stOf(e) === st && roomOf(e.room); }).sort(sortE), out = [], m = {};
    l = grpDr(l);
    l.forEach(function (e) { if (!m[e.date]) { m[e.date] = { room: { name: dayName(e.date) + ' ' + dmy(e.date) }, small: 'التاريخ', byDate: true, list: [] }; out.push(m[e.date]); } m[e.date].list.push(e); });
    return { data: out, total: l.length, title: st === 'cancelled' ? 'العمليات الملغية' : st === 'done' ? 'العمليات التي تمت' : 'العمليات المؤجلة', sub: l.length ? (l[0].date === l[l.length - 1].date ? dmy(l[0].date) : 'من ' + dmy(l[0].date) + ' إلى ' + dmy(l[l.length - 1].date)) : '' };
  }
  function listShare(st) {
    var L = listData(st);
    if (!L.total) { toast('مفيش حالات'); return; }
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, (st === 'today' || st.indexOf('day:') === 0) ? (st === 'today' ? 'OR list' : L.title) : L.title));
      var holder = h('div', null, h('div', { class: 'empty' }, 'جاري التجهيز...'));
      sh.appendChild(holder);
      var go3 = function () { drawSummary(null, function (canvases, data, total) {
        holder.innerHTML = '';
        canvases.forEach(function (cv) { var img = h('img', { class: 'preview', alt: L.title }); img.src = cv.toDataURL('image/png'); holder.appendChild(img); });
        var txt = summaryText(null, data, total, L);
        holder.appendChild(h('button', { class: 'btn green', onclick: function () {
          var files = [], n = 0;
          canvases.forEach(function (cv, i) { cv.toBlob(function (b) {
            files[i] = new File([b], 'OR-' + (st === 'today' ? 'list-' + todayStr() : (st === 'active' ? 'list-' + (L.date || todayStr()) : st.replace('day:', 'list-'))) + (canvases.length > 1 ? '-' + (i + 1) : '') + '.png', { type: 'image/png' });
            if (++n === canvases.length) {
              if (navigator.canShare && navigator.canShare({ files: files })) navigator.share({ files: files }).catch(function () {});
              else { files.forEach(function (f) { var a2 = h('a', { href: URL.createObjectURL(f), download: f.name }); document.body.appendChild(a2); a2.click(); a2.remove(); }); toast('تم حفظ الصور، ابعتها من الواتس'); }
            }
          }, 'image/png'); });
        } }, svg('send', 22), 'إرسال الصورة واتساب'));
        holder.appendChild(h('button', { class: 'btn light', onclick: function () { window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank'); } }, svg('send', 20), 'واتساب نص'));
      }, L); };
      if (document.fonts && document.fonts.load) document.fonts.load('700 30px Cairo').then(go3, go3); else go3();
    });
  }
  function shareBtns(st) {
    return h('div', { class: 'row2', style: 'margin:0 0 10px' }, h('button', { class: 'btn green', onclick: function () { listShare(st); } }, svg('send', 20), 'ابعت القائمة واتساب'));
  }
  function statusListPage(st, title, hint, empty) {
    app.appendChild(top(title, hint, '#/rooms'));
    var list = grpDr(state.entries.filter(function (e) { return stOf(e) === st && roomOf(e.room); }).sort(sortE));
    if (!list.length) { app.appendChild(h('div', { class: 'empty' }, empty)); return; }
    app.appendChild(shareBtns(st));
    if (st === 'done') list.reverse();
    var cur = '';
    list.forEach(function (e) {
      if (e.date !== cur) { cur = e.date; app.appendChild(h('div', { class: 'dayh' }, dayName(cur) + ' ' + dmy(cur))); }
      var room = roomOf(e.room);
      app.appendChild(h('div', { class: 'entry dn', style: 'border-inline-start:6px solid ' + ST[st].c, role: 'button', tabindex: 0, onclick: function () { entryForm(room, e); } },
        e.time ? h('span', { class: 'tm' }, e.time) : null,
        h('span', { class: 'tx' }, h('b', null, opDisp(e)), h('span', null, [room.name, e.dr ? 'د. ' + drName(e) : ''].filter(Boolean).join(' · ')), whyEl(e)), delIcon(e)));
    });
  }
  function cancelledPage() { statusListPage('cancelled', 'الملغية', 'كل العمليات الملغية', 'لا توجد عمليات ملغية'); }
  function donePage() { statusListPage('done', 'تمت', 'كل العمليات اللي تمت', 'لا توجد عمليات تمت'); }

  function quickStatus(e) {
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, opDisp(e)));
      ST_KEYS.forEach(function (k) {
        sh.appendChild(h('button', { class: 'btn', style: 'background:' + ST[k].c, onclick: function () { close(); setStatus(e, k, render); } }, ST[k].l));
      });
    });
  }
  var SI = { booked: 'cal', done: 'check', cancelled: 'x', postponed: 'clock' };
  function entryRow(room, e, showRoom) {
    var k = stOf(e), sub = [e.dr ? 'د. ' + e.dr.replace(/^د\.?\s*/, '') : ''].filter(Boolean).join(' · ');
    if (showRoom) sub = [room.name, dmy(e.date), sub].filter(Boolean).join(' · ');
    return h('div', { class: 'entry', role: 'button', tabindex: 0, onclick: function () { entryDetails(room, e); } },
      e.time ? h('span', { class: 'tm' }, e.time) : null,
      h('span', { class: 'tx' }, h('b', null, opDisp(e)), sub ? h('span', null, sub) : null, whyEl(e)),
      (k !== 'booked') ? h('span', { class: 'rs', style: 'background:' + ST[k].bg + ';color:' + ST[k].c }, PL[k]) : null,
      e.sent ? null : h('span', { class: 'new' }));
  }
  function searchBox(onInput) {
    var inp = h('input', { class: 'search', type: 'search', placeholder: 'بحث بالعملية أو الاستشاري أو الحالة', 'aria-label': 'بحث' });
    inp.addEventListener('input', function () { onInput(inp.value); });
    return inp;
  }

  function drGroups(parent, list, showRoom, dayHead) {
    var curD = null, curG = null, card = null;
    list.forEach(function (e) {
      if (e.date !== curD) { curD = e.date; curG = null; parent.appendChild(dayHead(e.date)); }
      var g = e.dr || '';
      if (curG === null || g !== curG) {
        curG = g;
        card = h('div', { class: 'gcard' }, h('div', { class: 'gh' }, g ? 'د. ' + drName(e) : 'بدون استشاري'));
        parent.appendChild(card);
      }
      var k = stOf(e), room = roomOf(e.room);
      card.appendChild(h('div', { class: 'gr', role: 'button', tabindex: 0, onclick: function () { entryDetails(room, e); } },
        e.time ? h('span', { class: 'tm' }, e.time) : null,
        h('span', { class: 'tx' }, h('b', null, opDisp(e)), showRoom ? h('span', null, room.name) : null, whyEl(e)),
        k !== 'booked' ? h('span', { class: 'rs', style: 'background:' + ST[k].bg + ';color:' + ST[k].c }, PL[k]) : null,
        e.sent ? null : h('span', { class: 'new' })));
    });
  }
  function roomPage(id) {
    var room = roomOf(id); if (!room) { go('#/rooms'); return; }
    app.appendChild(top(room.name, 'العمليات المسجلة بالتاريخ', '#/rooms'));
    var all = grpDr(entriesOf(id).filter(orVisible).sort(sortE)).sort(function (x, y) { return x.date === y.date ? 0 : (x.date < y.date ? 1 : -1); });
    var holder = h('div');
    function draw(q) {
      holder.innerHTML = '';
      var list = all.filter(function (e) { return matches(e, q || ''); });
      if (!list.length) holder.appendChild(h('div', { class: 'empty' }, q ? 'لا توجد نتائج' : 'لا توجد عمليات مسجلة'));
      drGroups(holder, list, false, function (d) {
        var day = list.filter(function (x) { return x.date === d; });
        return h('div', { class: 'dayh' }, dayName(d) + ' ' + dmy(d), h('small', null, day.length + ' عملية' + (stLine(day) ? ' · ' + stLine(day) : '')));
      });
    }
    if (all.length) app.appendChild(searchBox(draw));
    app.appendChild(holder); draw('');
    app.appendChild(h('div', { class: 'fab' }, h('button', { class: 'btn', onclick: function () { entryForm(room, null); } }, svg('plus', 22), 'تسجيل عملية')));
  }

  var touched = {};
  var PL = { done: 'تمت', cancelled: 'اتلغت', postponed: 'اتأجلت' };
  function upcomingPage() { pendingPage(true); }
  function pendingPage(future) {
    app.appendChild(top(future ? 'ليسته غدا' : 'ليسته اليوم', future ? 'عمليات محجوزة لأيام جاية' : 'كل العمليات ونتيجتها', '#/rooms'));
    if (!future) app.appendChild(shareBtns('active'));
    var td = todayStr();
    /* اليوم = تاريخ النهارده بالظبط. غدا = الحجوزات لأيام جاية (بتبدأ من بكرة). التواريخ اللي فاتت مش بتظهر في الاتنين. */
    var list = state.entries.filter(function (e) { return roomOf(e.room) && (future ? (e.date > td && stOf(e) === 'booked') : e.date === td); }).sort(sortE); list = grpDr(list);
    if (!list.length) { app.appendChild(h('div', { class: 'empty' }, 'مفيش عمليات في الانتظار')); return; }
    if (future) { drGroups(app, list, true, function (d) { return h('div', { class: 'dayh dsend' }, h('span', null, dayName(d) + ' ' + dmy(d)), h('button', { class: 'dsb', onclick: function () { listShare('day:' + d); } }, svg('send', 17), 'ابعت واتساب')); }); return; }
    var cur = '';
    list.forEach(function (e) {
      if (e.date !== cur) {
        cur = e.date;
        var tag = e.date < td ? ' · فاتت' : (e.date === td ? ' · النهارده' : '');
        app.appendChild(h('div', { class: 'dayh' }, dayName(cur) + ' ' + dmy(cur) + tag));
      }
      var k = stOf(e), room = roomOf(e.room), sub = [room.name, e.dr ? 'د. ' + drName(e) : ''].filter(Boolean).join(' · ');
      function setS(s2) { return function (ev) { ev.stopPropagation(); touched[e.id] = 1; setStatus(e, s2 === k ? 'booked' : s2, render); }; }
      app.appendChild(h('div', { class: 'entry' + (k !== 'booked' ? ' dn' : ''), style: k !== 'booked' ? 'border-inline-start:6px solid ' + ST[k].c : '', role: 'button', tabindex: 0, onclick: function () { entryDetails(room, e); } },
        e.time ? h('span', { class: 'tm' }, e.time) : null,
        h('span', { class: 'tx' }, h('b', null, opDisp(e)), h('span', null, sub), whyEl(e)),
        k !== 'booked' ? h('span', { class: 'rs', style: 'background:' + ST[k].bg + ';color:' + ST[k].c }, PL[k]) : null,
        canOperate() ? h('div', { class: 'sts four' }, ['done', 'cancelled', 'postponed'].map(function (s2) {
          var on = s2 === k;
          return h('button', { class: 'stb' + (on ? ' on' : ''), style: on ? 'background:' + ST[s2].c + ';border-color:' + ST[s2].c + ';color:#fff' : 'color:' + ST[s2].c, onclick: setS(s2) }, svg(SI[s2], 17), ST[s2].l);
        }).concat([h('button', { class: 'stb delb', onclick: function (ev) { ev.stopPropagation(); delEntry(e); } }, svg('trash', 17), 'حذف')])) : null));
    });
  }

  var pSel = {}, pDate = null;
  function postponedPage() {
    app.appendChild(top('المؤجلات', 'كل العمليات المؤجلة', '#/rooms'));
    var list = state.entries.filter(function (e) { return stOf(e) === 'postponed' && roomOf(e.room); }).sort(sortE);
    var ids = list.map(function (e) { return e.id; });
    Object.keys(pSel).forEach(function (k) { if (ids.indexOf(k) < 0) delete pSel[k]; });
    if (!list.length) { app.appendChild(h('div', { class: 'empty' }, 'لا توجد عمليات مؤجلة')); return; }
    app.appendChild(shareBtns('postponed'));
    var bar = h('div', { class: 'pbar' });
    var holder = h('div');
    function nsel() { return Object.keys(pSel).length; }
    function move(date) {
      var n = 0;
      state.entries.forEach(function (e) { if (pSel[e.id]) { e.from = e.date; e.date = date; e.status = 'booked'; e.why = ''; e.sent = false; n++; } });
      pSel = {}; save(); toast('تم نقل ' + n + ' إلى ' + dayName(date) + ' ' + dmy(date)); render();
    }
    function tomorrow() { var d = new Date(); d.setDate(d.getDate() + 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
    function drawBar() {
      bar.innerHTML = '';
      if (!canOperate()) return;
      var n = nsel();
      bar.appendChild(h('button', { class: 'chip', onclick: function () { if (n === list.length) pSel = {}; else list.forEach(function (e) { pSel[e.id] = 1; }); draw(); } }, n === list.length ? 'إلغاء التحديد' : 'تحديد الكل'));
      bar.appendChild(h('button', { class: 'btn', disabled: n ? null : 'disabled', style: n ? '' : 'opacity:.45', onclick: function () { if (nsel()) move(tomorrow()); } }, svg('cal', 20), n ? 'نقل ' + n + ' للغد' : 'اختار العمليات'));
      bar.appendChild(h('button', { class: 'btn light', style: n ? '' : 'opacity:.45', onclick: function () {
        if (!nsel()) return;
        sheet(function (sh, close) {
          var di = h('input', { type: 'date', value: tomorrow() });
          sh.appendChild(h('h2', null, 'نقل ' + nsel() + ' عملية إلى تاريخ'));
          sh.appendChild(di);
          sh.appendChild(h('button', { class: 'btn', onclick: function () { if (!di.value) return; close(); move(di.value); } }, 'نقل'));
        });
      } }, 'تاريخ تاني'));
    }
    function draw() {
      holder.innerHTML = '';
      var cur = '';
      list.forEach(function (e) {
        if (e.date !== cur) { cur = e.date; holder.appendChild(h('div', { class: 'dayh' }, 'اتأجلت من ' + dayName(cur) + ' ' + dmy(cur))); }
        var on = !!pSel[e.id], room = roomOf(e.room);
        holder.appendChild(h('div', { class: 'entry sel' + (on ? ' on' : ''), role: 'button', tabindex: 0, onclick: function () { if (pSel[e.id]) delete pSel[e.id]; else pSel[e.id] = 1; draw(); } },
          h('span', { class: 'ck' }, on ? svg('check', 20, '#fff') : null),
          h('span', { class: 'tx' }, h('b', null, opDisp(e)), h('span', null, [room.name, e.time, e.dr].filter(Boolean).join(' · ')), whyEl(e)), delIcon(e)));
      });
      drawBar();
    }
    app.appendChild(holder); draw();
    app.appendChild(h('div', { class: 'fab' }, bar));
  }

  // ---- summary image ----
  function sched(e) {
    var m = /الساع[ةه]\s*([0-9\u0660-\u0669]{1,2})(?:\s*[:.]\s*([0-9\u0660-\u0669]{2}))?/.exec(e.op || '');
    var dg = function (s) { return parseInt(String(s).replace(/[\u0660-\u0669]/g, function (c) { return c.charCodeAt(0) - 1632; }), 10); };
    if (m) { var hh = dg(m[1]), mm = m[2] ? dg(m[2]) : 0; if (hh >= 1 && hh <= 6) hh += 12; if (hh === 24) hh = 0; if (hh <= 23 && mm <= 59) return hh * 60 + mm; }
    var t = /^(\d{1,2}):(\d{2})$/.exec(e.time || '');
    return t ? (+t[1]) * 60 + (+t[2]) : null;
  }
  function nCases(n) { return n + (n === 1 ? ' حالة' : n <= 10 ? ' حالات' : ' حالة'); }
  function earliest(list) {
    var mn = null; list.forEach(function (e) { var s = sched(e); if (s !== null && (mn === null || s < mn)) mn = s; });
    return mn === null ? '' : pad(Math.floor(mn / 60)) + ':' + pad(mn % 60);
  }
  function roomHidden(e) {
    if (stOf(e) !== 'done') return false;
    var m = sched(e), t = null;
    if (m !== null) { var p = e.date.split('-'); t = new Date(+p[0], +p[1] - 1, +p[2], Math.floor(m / 60), m % 60).getTime(); }
    else if (e.doneAt) t = e.doneAt;
    if (t === null) return e.date < todayStr();
    return Date.now() > t + 3 * 3600000;
  }
  function legacyBatch() { var b = ''; state.entries.forEach(function (e) { if (e.cs && e.cs > b) b = e.cs; }); return b; }
  function curBatch() { var l = legacyBatch(); return activeBatch >= l ? activeBatch : l; }
  function orVisible(e) {
    var b = curBatch();
    if (b) { // a sheet was imported: it alone defines the list, plus manual cases added after it
      if (e.cs !== b && !(!e.cs && Number(e.at || 0) >= +b.slice(1))) return false;
    } else if (e.date !== todayStr()) return false; // no import yet: today only
    if (stOf(e) !== 'done') return true;
    return !roomHidden(e); // done fades 3h after its time
  }
  /* ليسته اليوم ما بتعرضش عمليات تاريخها بعد النهارده: دي بتظهر في ليسته غدا بس */
  function todayVisible(e) { return orVisible(e) && !(e.date > todayStr()); }
  /* تفاصيل العملية: كل البيانات في مكان واحد، ومنها تعديل أو تغيير الحالة */
  function entryDetails(room, e) {
    var r = room || roomOf(e.room);
    sheet(function (sh, close) {
      var k = stOf(e);
      sh.appendChild(h('h2', null, 'تفاصيل العملية · ' + (r ? r.name : '')));
      var box = h('div', { class: 'dbox' });
      function row(lbl, val) { box.appendChild(h('div', { class: 'drow' }, h('span', { class: 'dl' }, lbl), h('span', { class: 'dv' }, val || '—'))); }
      row('الاستشاري', e.dr ? 'د. ' + drName(e) : 'بدون استشاري');
      row('العملية', opDisp(e));
      row('الغرفة', r ? r.name : '');
      row('التاريخ', dayName(e.date) + ' ' + dmy(e.date));
      row('الوقت', e.time || 'غير محدد');
      var stl = h('div', { class: 'drow' }, h('span', { class: 'dl' }, 'الحالة'));
      stl.appendChild(h('span', { style: 'background:' + ST[k].bg + ';color:' + ST[k].c + ';border-radius:10px;padding:4px 14px;font-size:15px;font-weight:700' }, ST[k].l));
      box.appendChild(stl);
      if (e.why && (k === 'cancelled' || k === 'postponed')) row('السبب', e.why);
      sh.appendChild(box);
      if (canOperate()) {
        var stRow = h('div', { class: 'stchips' });
        ['done', 'cancelled', 'postponed'].forEach(function (s2) {
          var on = s2 === k;
          stRow.appendChild(h('button', { type: 'button', class: 'stchip' + (on ? ' on' : ''), style: on ? 'background:' + ST[s2].c + ';color:#fff;border-color:' + ST[s2].c : 'color:' + ST[s2].c, onclick: function () { close(); setStatus(e, (s2 === k ? 'booked' : s2), render); } }, svg(SI[s2], 17), ST[s2].l));
        });
        sh.appendChild(stRow);
        sh.appendChild(h('button', { class: 'btn', onclick: function () { close(); entryForm(r, e); } }, svg('edit', 20), 'تعديل العملية'));
      }
      sh.appendChild(h('button', { class: 'btn light', onclick: close }, 'إغلاق'));
    });
  }
  function dayData(date, vis) {
    var out = [];
    state.rooms.forEach(function (r) {
      var l = state.entries.filter(function (e) { return e.room === r.id && e.date === date && (!vis || orVisible(e)); }).sort(sortE); l = grpDr(l);
      if (l.length) out.push({ room: r, list: l });
    });
    return out;
  }
  function wrap(ctx, text, maxW, maxLines) {
    var words = text.split(/\s+/), lines = [], cur = '';
    words.forEach(function (w) {
      var t = cur ? cur + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    if (lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] += '…'; }
    return lines;
  }
  function rr(ctx, x, y, w, hh, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + hh, r); ctx.arcTo(x + w, y + hh, x, y + hh, r);
    ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function drName(e) { return (e.dr || '').replace(/^\s*(?:د\.?|dr\.?(?=\s|$)|doctor\.?(?=\s|$))\s*/i, '').trim(); }
  function byDoctor(list) {
    var map = {}, order = [];
    list.forEach(function (e) { var k = drName(e); if (!map[k]) { map[k] = { name: k, list: [] }; order.push(map[k]); } map[k].list.push(e); });
    return order;
  }
  var MAXH = 2500;
  function drawSummary(date, cb, opt) {
    var data = opt ? opt.data : dayData(date), W = 1000, M = 28, GAP = 24, CW = (W - 2 * M - GAP) / 2, HEADH = 96, TITH = 92, FOOTH = 170;
    var logo = new Image();
    function go2() {
      var m = document.createElement('canvas').getContext('2d');
      m.direction = 'rtl';
      var F = function (s) { return '700 ' + s + 'px Cairo, "Noto Sans Arabic", sans-serif'; };
      var allList = data.reduce(function (a, g) { return a.concat(g.list); }, []);
      var total = allList.length, tline = stLine(allList), BARH = 70;
      var compact = !!(opt && opt.compact);
      // build room cards with measured rows
      var cards = data.map(function (g) {
        var rows = [], hh = 62;
        byDoctor(g.list).forEach(function (d) {
          if (compact) { rows.push({ t: 'c', d: d, tm: earliest(d.list), hh: 58 }); hh += 58; return; }
          rows.push({ t: 'h', d: d, hh: 44 }); hh += 44;
          d.list.forEach(function (e) {
            var sk = stOf(e), chip = g.byDate ? roomOf(e.room).name : (sk !== 'booked' ? ST[sk].l : ''), hasTm = !!e.time;
            var maxW = CW - 28 - (chip ? 104 : 0) - (hasTm ? 92 : 0);
            m.font = F(27);
            var l1 = wrap(m, opDisp(e), maxW, 3);
            m.font = F(22);
            var wy = (e.why && sk !== 'booked' && sk !== 'done') ? wrap(m, 'السبب: ' + e.why, CW - 28, 2) : [];
            var rh = Math.max(50, 16 + l1.length * 34 + wy.length * 28);
            rows.push({ t: 'r', e: e, sk: sk, chip: chip, hasTm: hasTm, l1: l1, wy: wy, hh: rh }); hh += rh;
          });
        });
        return { g: g, rows: rows, ch: hh + 10 };
      });
      // pages: place each card in the shorter column
      var LIM = MAXH - HEADH - TITH - FOOTH - BARH - 40;
      var pages = [], pg = null;
      function newPage() { pg = { cards: [], cy: [0, 0] }; pages.push(pg); }
      newPage();
      cards.forEach(function (cd) {
        var c = pg.cy[0] <= pg.cy[1] ? 0 : 1;
        if (pg.cy[c] + cd.ch > LIM && pg.cards.length) { newPage(); c = 0; }
        cd.col = c; cd.y = pg.cy[c]; pg.cards.push(cd); pg.cy[c] += cd.ch + 14;
      });
      var outs = [];
      pages.forEach(function (p, pi) {
        var isLast = pi === pages.length - 1;
        var body = Math.max(p.cy[0], p.cy[1]);
        var H = HEADH + TITH + 20 + Math.max(body, 120) + (isLast ? BARH + 16 : 0) + 30 + FOOTH;
        var c = document.createElement('canvas'), ctx = c.getContext('2d'); c.width = W; c.height = H;
        ctx.direction = 'rtl'; ctx.textBaseline = 'alphabetic';
        var gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#14606a'); gr.addColorStop(1, '#2a8a8c');
        ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(8,60,66,.55)'; ctx.fillRect(0, 0, W, HEADH);
        if (logo.complete && logo.naturalWidth) ctx.drawImage(logo, 34, 17, 98, 63);
        ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.font = F(38); ctx.fillText('مستشفى العربى', W - 40, 50);
        ctx.fillStyle = '#bfe3df'; ctx.font = F(20); ctx.fillText('قسم العمليات · Operating Department', W - 40, 80);
        var gg = ctx.createLinearGradient(0, 0, W, 0); gg.addColorStop(0, '#c9a227'); gg.addColorStop(1, '#ecc94b');
        ctx.fillStyle = gg; ctx.fillRect(0, HEADH, W, TITH);
        ctx.textAlign = 'center'; ctx.fillStyle = '#2f2500'; ctx.font = F(30);
        var subl = (opt ? opt.sub : 'الموافق ' + dmy(date)).replace(/^الموافق /, '');
        ctx.fillText((opt ? opt.title : 'ليسته العمليات يوم ' + dayName(date)) + ' · ' + subl + (pages.length > 1 ? '  ·  ' + (pi + 1) + ' / ' + pages.length : ''), W / 2, HEADH + 58);
        var top0 = HEADH + TITH + 20;
        if (!p.cards.length) { ctx.fillStyle = '#fff'; ctx.font = F(30); ctx.fillText('لا توجد عمليات مسجلة في هذا اليوم', W / 2, top0 + 60); }
        p.cards.forEach(function (cd) {
          var cx = cd.col === 0 ? W - M - CW : M, y0 = top0 + cd.y, R = cx + CW - 14, L = cx + 14;
          ctx.fillStyle = '#fff'; rr(ctx, cx, y0, CW, cd.ch, 22); ctx.fill();
          ctx.textAlign = 'right'; ctx.fillStyle = '#123c42'; ctx.font = F(34); ctx.fillText(cd.g.room.name, R, y0 + 42);
          ctx.strokeStyle = '#2b8c8a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(L, y0 + 54); ctx.lineTo(R, y0 + 54); ctx.stroke();
          var ry = y0 + 62;
          cd.rows.forEach(function (r) {
            if (r.t === 'h') {
              ctx.fillStyle = '#e1f0ef'; rr(ctx, cx + 8, ry + 3, CW - 16, 38, 12); ctx.fill();
              ctx.textAlign = 'right'; ctx.fillStyle = '#0f5a63';
              var nm = r.d.name ? 'د. ' + r.d.name : 'بدون استشاري', nf = 26;
              ctx.font = F(nf); while (ctx.measureText(nm).width > CW - 40 && nf > 15) { nf -= 1; ctx.font = F(nf); }
              ctx.fillText(nm, R - 4, ry + 31);
              ry += r.hh; return;
            }
            var mid = ry + r.hh / 2;
            if (r.t === 'c') {
              var lx = L;
              if (r.tm) { ctx.fillStyle = '#1b6f78'; rr(ctx, lx, mid - 18, 84, 36, 18); ctx.fill(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.direction = 'ltr'; ctx.font = F(22); ctx.fillText(r.tm, lx + 42, mid + 8); ctx.direction = 'rtl'; }
              ctx.fillStyle = '#e1f0ef'; rr(ctx, L + 92, mid - 18, 108, 36, 18); ctx.fill(); ctx.fillStyle = '#0f5a63'; ctx.textAlign = 'center'; ctx.font = F(21); ctx.fillText(nCases(r.d.list.length), L + 146, mid + 7);
              ctx.textAlign = 'right'; ctx.fillStyle = '#123c42';
              var nm2 = r.d.name ? 'د. ' + r.d.name : 'بدون استشاري', nf2 = 27;
              ctx.font = F(nf2); while (ctx.measureText(nm2).width > CW - 240 && nf2 > 14) { nf2 -= 1; ctx.font = F(nf2); }
              ctx.fillText(nm2, R, mid + 9);
            } else {
              var px = L;
              if (r.hasTm) { ctx.fillStyle = '#1b6f78'; rr(ctx, px, mid - 17, 84, 34, 17); ctx.fill(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.direction = 'ltr'; ctx.font = F(20); ctx.fillText(r.e.time, px + 42, mid + 7); ctx.direction = 'rtl'; px += 92; }
              if (r.chip) {
                ctx.fillStyle = ST[r.sk].c; rr(ctx, px, mid - 17, 96, 34, 17); ctx.fill();
                var pf = 20; ctx.font = F(pf); while (ctx.measureText(r.chip).width > 84 && pf > 12) { pf -= 1; ctx.font = F(pf); }
                ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(r.chip, px + 48, mid + 7);
              }
              ctx.textAlign = 'right'; ctx.fillStyle = '#123c42'; ctx.font = F(27);
              var ty = mid - (r.l1.length * 34 + r.wy.length * 28) / 2 + 26;
              r.l1.forEach(function (ln, k) { ctx.fillText(ln, R, ty + k * 34); });
              if (r.wy.length) { ctx.fillStyle = ST[r.sk].c; ctx.font = F(22); r.wy.forEach(function (ln, k) { ctx.fillText(ln, R, ty + r.l1.length * 34 + k * 28 - 2); }); }
            }
            ctx.setLineDash([6, 6]); ctx.strokeStyle = '#dbe8e8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L, ry + r.hh); ctx.lineTo(R, ry + r.hh); ctx.stroke(); ctx.setLineDash([]);
            ry += r.hh;
          });
        });
        if (isLast) {
          var totY = top0 + Math.max(body, 120) + 16;
          ctx.fillStyle = '#0d4a52'; rr(ctx, M, totY, W - 2 * M, BARH, 22); ctx.fill();
          ctx.strokeStyle = '#d9b73b'; ctx.lineWidth = 3; ctx.stroke();
          ctx.textAlign = 'right'; ctx.fillStyle = '#d6ebe9'; ctx.font = F(26); ctx.fillText('إجمالي العمليات', W - M - 22, totY + 44);
          ctx.textAlign = 'left'; ctx.fillStyle = '#ecc94b'; ctx.font = F(32); ctx.fillText(total + ' عملية', M + 24, totY + 46);
          if (tline) { ctx.textAlign = 'center'; ctx.fillStyle = '#d6ebe9'; ctx.font = F(22); ctx.fillText(tline, W / 2, totY + 44); }
        }
        ctx.textAlign = 'center'; ctx.direction = 'ltr';
        var RF = function (s) { return '700 ' + s + 'px Roboto, Arial, sans-serif'; };
        var cxL = W * 0.26, cxR = W * 0.74, fy = H - FOOTH;
        ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(W / 2, fy + 18); ctx.lineTo(W / 2, fy + 66); ctx.stroke();
        ctx.font = RF(20); ctx.fillStyle = '#ecc94b';
        ctx.fillText('Operations Manager', cxL, fy + 38);
        ctx.fillText('OR supervisor', cxR, fy + 38);
        ctx.font = RF(24); ctx.fillStyle = '#fff';
        ctx.fillText('Prof. Amr Maher', cxL, fy + 66);
        ctx.fillText('Mr. Emad Eldin', cxR, fy + 66);
        ctx.font = RF(20); ctx.fillStyle = '#ecc94b';
        ctx.fillText('Designed By', W / 2, fy + 102);
        ctx.font = RF(22); ctx.fillStyle = '#fff';
        ctx.fillText('Mr. Mohamed Taha', W / 2, fy + 128);
        ctx.font = RF(20);
        ctx.fillText('H.N. Endoscopy', W / 2, fy + 154);
        outs.push(c);
      });
      cb(outs, data, total);
    }
    logo.onload = go2; logo.onerror = go2; logo.src = './photos/logo.png';
  }
  function summaryText(date, data, total, opt) {
    var t = opt ? '*' + opt.title + '*\n' + opt.sub + '\n' : '*ليسته العمليات يوم ' + dayName(date) + '*\nالموافق ' + dmy(date) + '\n';
    data.forEach(function (g) {
      t += '\n*' + g.room.name + '* (' + g.list.length + ')\n';
      byDoctor(g.list).forEach(function (d) {
        if (opt && opt.compact) { var et = earliest(d.list); t += (et ? et + ' - ' : '') + (d.name ? 'د. ' + d.name : 'بدون استشاري') + ' - ' + nCases(d.list.length) + '\n'; return; }
        t += '\n' + (d.name ? 'د. ' + d.name : 'بدون استشاري') + ' (' + d.list.length + ')\n';
        d.list.forEach(function (e) { t += (e.time ? e.time + ' - ' : '') + opDisp(e) + ' (' + (g.byDate ? roomOf(e.room).name : ST[stOf(e)].l) + ')' + ((e.why && stOf(e) !== 'booked' && stOf(e) !== 'done') ? '\n   السبب: ' + e.why : '') + '\n'; });
      });
    });
    var allL = data.reduce(function (a, g) { return a.concat(g.list); }, []);
    return t + '\nإجمالي العمليات: ' + total + (stLine(allL) ? '\n' + stLine(allL) : '') + '\n\nOperations Manager\nProf. Amr Maher\n\nOR supervisor\nMr. Emad Eldin\n\nDesigned By\nMr. Mohamed Taha\nH.N. Endoscopy.';
  }

  var sumDate = null;
  function summary() {
    if (!sumDate) {
      var u = state.entries.filter(function (e) { return !e.sent; }).sort(sortE);
      sumDate = u.length ? u[u.length - 1].date : todayStr();
    }
    app.appendChild(top('ملخص اليوم', 'كل ما اتسجل في الغرف', '#/rooms'));
    var dt = h('input', { type: 'date', value: sumDate, style: 'width:100%;min-height:50px;padding:10px 12px;border:1.5px solid #c4dddc;border-radius:14px;background:#fff;font-size:17px;font-weight:700;color:#123c42;margin-bottom:8px;' });
    dt.addEventListener('change', function () { if (dt.value) { sumDate = dt.value; render(); } });
    app.appendChild(dt);
    var chips = h('div', { class: 'chips' });
    [['أمس', (function () { var d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); })()], ['اليوم', todayStr()], ['غدا', (function () { var d = new Date(); d.setDate(d.getDate() + 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); })()]].forEach(function (c) {
      chips.appendChild(h('button', { class: 'chip' + (sumDate === c[1] ? ' on' : ''), onclick: function () { sumDate = c[1]; render(); } }, c[0]));
    });
    app.appendChild(chips);
    var holder = h('div', null, h('div', { class: 'empty' }, 'جاري التجهيز...'));
    app.appendChild(holder);
    var date = sumDate;
    function ready(f) { if (document.fonts && document.fonts.load) document.fonts.load('700 30px Cairo').then(f, f); else f(); }
    ready(function () { drawSummary(date, function (canvases, data, total) {
      holder.innerHTML = '';
      if (!total) { holder.appendChild(h('div', { class: 'empty' }, 'لا توجد عمليات مسجلة في ' + dayName(date) + ' ' + dmy(date))); return; }
      if (canvases.length > 1) holder.appendChild(h('div', { class: 'hint', style: 'margin:0 0 6px' }, 'الملخص ' + canvases.length + ' صور بالترتيب'));
      canvases.forEach(function (cv) { var img = h('img', { class: 'preview', alt: 'ملخص' }); img.src = cv.toDataURL('image/png'); holder.appendChild(img); });
      function markSent() { data.forEach(function (g) { g.list.forEach(function (e) { e.sent = true; }); }); save(); }
      function blobs(cb2) {
        var out = [], n = 0;
        canvases.forEach(function (cv, i) { cv.toBlob(function (b) { out[i] = new File([b], 'OR-list-' + date + (canvases.length > 1 ? '-' + (i + 1) : '') + '.png', { type: 'image/png' }); if (++n === canvases.length) cb2(out); }, 'image/png'); });
      }
      holder.appendChild(h('button', { class: 'btn green', onclick: function () {
        blobs(function (files) {
          var txt = summaryText(date, data, total);
          if (navigator.canShare && navigator.canShare({ files: files })) {
            navigator.share({ files: files }).then(function () { markSent(); toast('تم الإرسال'); }).catch(function () {});
          } else {
            files.forEach(function (f) { var a = h('a', { href: URL.createObjectURL(f), download: f.name }); document.body.appendChild(a); a.click(); a.remove(); });
            markSent(); toast('تم حفظ الصور، ابعتها من الواتس');
            setTimeout(function () { window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank'); }, 600);
          }
        });
      } }, svg('send', 22), canvases.length > 1 ? 'إرسال الصور واتساب' : 'إرسال الصورة واتساب'));
      holder.appendChild(h('div', { class: 'row2' },
        h('button', { class: 'btn light', onclick: function () {
          var txt = summaryText(date, data, total);
          if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast('تم النسخ'); }, function () { toast('تعذر النسخ'); }); else toast('تعذر النسخ');
        } }, svg('copy', 20), 'نسخ كنص'),
        h('button', { class: 'btn light', onclick: function () { window.open('https://wa.me/?text=' + encodeURIComponent(summaryText(date, data, total)), '_blank'); markSent(); } }, svg('send', 20), 'واتساب نص')));
    }); });
  }

  function autoDone() {
    var td = todayStr(), ch = false;
    state.entries.forEach(function (e) { if (stOf(e) === 'booked' && e.date < td) { e.status = 'done'; ch = true; } });
    if (ch) save();
  }
  /* حقوق الملكية: سطر صغير في آخر كل صفحة */
  function ownerFoot() {
    var f = h('div', { class: 'owner' }, 'تصميم وتطوير: محمد طه · جميع الحقوق محفوظة');
    if (document.querySelector('.fab')) f.style.paddingBottom = '96px';
    app.appendChild(f);
  }
  function render() {
    app.innerHTML = '';
    Array.prototype.forEach.call(document.querySelectorAll('.scrim'), function (s) { s.remove(); });
    window.scrollTo(0, 0);
    var hsh = location.hash || '';
    if (hsh.indexOf('#/room/') === 0) roomPage(hsh.slice(7));
    else if (hsh === '#/summary') summary();
    else if (hsh === '#/postponed') postponedPage();
    else if (hsh === '#/cancelled') cancelledPage();
    else if (hsh === '#/done') donePage();
    else if (hsh === '#/pending') pendingPage();
    else if (hsh === '#/upcoming') upcomingPage();
    else if (hsh === '#/rooms') rooms();
    else if (hsh === '#/drs') drsPage();
    else welcome();
    ownerFoot();
  }
  function authRow() {
    if (!window.ORCloud) return h('div');
    var row = h('div', { class: 'authrow' });
    if (ORCloud.isAdmin() || isManagerOnly()) {
      row.appendChild(h('span', { class: 'who' }, (ORCloud.isAdmin() ? 'مسؤول · ' : 'مشرف · ') + ORCloud.email()));
      row.appendChild(h('button', { class: 'chip', onclick: function () { ORCloud.signOut(); } }, 'خروج'));
      if (window.Notification && Notification.permission === 'default') {
        row.appendChild(h('button', { class: 'chip on', onclick: function () { askNotify(); } }, 'تشغيل التنبيهات'));
      }
    } else {
      row.appendChild(h('button', { class: 'chip', onclick: function () {
        ORCloud.signIn().catch(function () { toast('تعذر الدخول بحساب المسؤول'); });
      } }, 'دخول المسؤول أو المشرف'));
    }
    return row;
  }
  function beep() {
    try {
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      var c = new A(), o = c.createOscillator(), g = c.createGain();
      o.connect(g); g.connect(c.destination); o.frequency.value = 880; o.type = 'sine';
      g.gain.setValueAtTime(0.0001, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.2, c.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.35);
      o.start(); o.stop(c.currentTime + 0.36);
    } catch (e) {}
  }
  function announce(list) {
    var r = list[0] ? roomOf(list[0].room) : null;
    var txt = list.length === 1 ? ((r ? r.name + ' · ' : '') + opText(list[0])) : (list.length + ' حالات جديدة');
    toast('حالة جديدة · ' + txt);
    beep();
    if (window.Notification && Notification.permission === 'granted' && navigator.serviceWorker) {
      navigator.serviceWorker.ready.then(function (reg) {
        try { reg.showNotification('OR Booking · حالة جديدة', { body: txt, icon: './icon-192.png', tag: 'or-new', renotify: true }); } catch (e) {}
      });
    }
  }
  function askNotify() {
    if (!window.Notification) { toast('المتصفح لا يدعم التنبيهات'); return; }
    Notification.requestPermission().catch(function () {});
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, 'التنبيهات'));
      sh.appendChild(h('div', { class: 'hint' }, '١) اسمح بالتنبيهات من المتصفح. ٢) افتح صفحة الاشتراك مرة واحدة واضغط Subscribe — كده يوصلك تنبيه على الموبايل حتى لو الصفحة مقفولة.'));
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        window.open(ORCloud.ntfyUrl, '_blank');
      } }, 'فتح صفحة الاشتراك'));
      sh.appendChild(h('button', { class: 'btn light', onclick: close }, 'تم'));
    });
  }
  function askUpload(local) {
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, 'رفع البيانات المشتركة'));
      sh.appendChild(h('div', { class: 'hint' }, 'في ' + local.entries.length + ' عملية على هذا الجهاز. أرفعها للقائمة المشتركة؟'));
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        close();
        local.entries.forEach(function (e) { ORCloud.addEntry(e); });
        local.rooms.forEach(function (r) { ORCloud.setRoom(r); });
        toast('تم رفع ' + local.entries.length + ' عملية');
      } }, 'نعم، ارفعها'));
      sh.appendChild(h('button', { class: 'btn light', onclick: close }, 'لا، ابدأ من القائمة المشتركة'));
    });
  }
  function applyCloud(d) {
    var prev = snapOf(state);
    var local = { rooms: state.rooms.slice(), entries: state.entries.slice() };
    var first = !cloudReady;
    var roomsIn = (d.rooms && d.rooms.length) ? d.rooms.slice() : defaultRooms();
    state = { rooms: roomsIn, entries: (d.entries || []).slice(), sugg: d.sugg || { op: [], dr: [], dp: [] }, tiles: d.tiles || {} };
    cloudReady = true;
    activeBatch = (d.meta && d.meta.state && d.meta.state.active) || '';
    if (!activeBatch && window.ORCloud && ORCloud.setActiveBatch) {
      var legacy = legacyBatch();
      if (legacy) { activeBatch = legacy; ORCloud.setActiveBatch(legacy); } // one-time move of the pointer into or_meta/state
    }
    synced = snapOf(state);
    mirror();
    var fresh = first ? [] : (d.entries || []).filter(function (e) { return !prev.entries[e.id]; });
    if (fresh.length) announce(fresh);
    if (first && canEdit() && !(d.entries || []).length && local.entries.length) askUpload(local);
    softRefresh();
  }
  load(); render();
  if (window.ORCloud) {
    ORCloud.init(applyCloud, function () { softRefresh(); });
  } else {
    cloudReady = true;
  }
})();
