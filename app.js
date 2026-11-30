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
  function load() {
    try { state = JSON.parse(localStorage.getItem(KEY)); } catch (e) { state = null; }
    if (!state || !state.rooms) {
      state = { rooms: [], entries: [] };
      for (var i = 1; i <= 6; i++) state.rooms.push({ id: 'r' + i, name: 'OR ' + i });
      save();
    }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { toast('تعذر الحفظ على الجهاز'); } }
  function roomOf(id) { return state.rooms.filter(function (r) { return r.id === id; })[0]; }
  function entriesOf(id) { return state.entries.filter(function (e) { return e.room === id; }); }
  function unsent(id) { return state.entries.filter(function (e) { return !e.sent && (!id || e.room === id); }).length; }
  var ST = { booked: { l: 'حجز', c: '#2a6f97', bg: '#dcebf7' }, done: { l: 'تمت', c: '#1f9d55', bg: '#d9ecd6' }, cancelled: { l: 'ملغية', c: '#c0392b', bg: '#f8dcd8' }, postponed: { l: 'مؤجلة', c: '#c58a00', bg: '#fff0c2' } };
  var ST_KEYS = ['booked', 'done', 'cancelled', 'postponed'];
  function stOf(e) { return ST[e.status] ? e.status : 'booked'; }
  function stCounts(list) { var c = { booked: 0, done: 0, cancelled: 0, postponed: 0 }; list.forEach(function (e) { c[stOf(e)]++; }); return c; }
  function stLine(list) { var c = stCounts(list); return ST_KEYS.filter(function (k) { return c[k]; }).map(function (k) { return ST[k].l + ' ' + c[k]; }).join(' · '); }
  function matches(e, q) { q = q.trim().toLowerCase(); if (!q) return true; return (e.op + ' ' + e.dr + ' ' + ST[stOf(e)].l).toLowerCase().indexOf(q) >= 0; }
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

  function top(title, sub, backHash, iconName) {
    return h('div', { class: 'top' },
      backHash ? h('button', { class: 'back', onclick: function () { go(backHash); }, 'aria-label': 'رجوع' }, svg('back', 24)) : h('span', { class: 'ico' }, svg(iconName || 'door', 30)),
      h('h1', null, title), sub ? (typeof sub === 'string' ? h('small', null, sub) : sub) : null);
  }

  function welcome() {
    app.appendChild(h('div', { class: 'welcome' },
      h('img', { src: './photos/hospital.jpg', alt: 'مستشفى العربي' }),
      h('h1', null, 'OR Booking list'),
      h('div', { class: 'wcard' },
        h('b', null, longDate(todayStr())),
        h('span', null, 'سجل العمليات'),
        h('button', { class: 'wbtn', onclick: function () { sessionStorage.setItem('or-in', '1'); go('#/rooms'); } }, 'دخول')),
      h('div', { class: 'wnote' }, 'بياناتك محفوظة على جهازك فقط — بدون حسابات.'),
      h('div', { class: 'wsig' },
        h('small', { class: 'wl' }, 'DESIGNED BY'),
        h('div', { class: 'wcols' },
          h('div', { class: 'wcol' }, h('b', null, 'Mr.Emad Eldin'), h('b', null, 'Nursing supervisor.')),
          h('div', { class: 'wcol' }, h('b', null, 'Mr. Mohamed Taha'), h('b', null, 'H.N. Endoscopy'))))));
  }

  function roomForm(room) {
    sheet(function (sh, close) {
      var inp = h('input', { value: room ? room.name : '', placeholder: 'اسم الغرفة', maxlength: 40 });
      sh.appendChild(h('h2', null, room ? 'تعديل اسم الغرفة' : 'إضافة غرفة'));
      sh.appendChild(inp);
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        var v = inp.value.trim(); if (!v) { toast('اكتب اسم الغرفة'); return; }
        if (room) room.name = v; else state.rooms.push({ id: 'r' + uid(), name: v });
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
    app.appendChild(top('الغرف', 'دوس على غرفة وسجّل العمليات', null, 'door'));
    var td0 = todayStr();
    var ndone = state.entries.filter(function (e) { return stOf(e) === 'done' && roomOf(e.room); }).length;
    var ntoday = state.entries.filter(function (e) { return roomOf(e.room) && orVisible(e); }).length;
    var ncan = state.entries.filter(function (e) { return stOf(e) === 'cancelled' && roomOf(e.room); }).length;
    var npend = state.entries.filter(function (e) { return stOf(e) === 'booked' && roomOf(e.room) && e.date <= td0; }).length;
    var nfut = state.entries.filter(function (e) { return stOf(e) === 'booked' && roomOf(e.room) && e.date > td0; }).length;
    function mt(cls, style, icon, label, count, onclick) {
      return h('button', { class: 'mtile ' + cls, style: style, onclick: onclick },
        h('span', { class: 'ml' }, svg(icon, 22)), h('span', { class: 'mn' }, String(count)), h('span', { class: 'mt' }, label));
    }
    app.appendChild(h('div', { class: 'mrow' },
      mt('', 'background:' + ST.booked.bg + ';color:' + ST.booked.c, 'cal', 'OR list', ntoday, function () { go('#/pending'); }),
      mt(nfut ? 'new' : '', 'background:#e6e4f6;color:#5a4fa8', 'cplus', 'حجز مسبق', nfut, function () { go('#/upcoming'); }),
      mt('', 'background:' + ST.postponed.bg + ';color:' + ST.postponed.c, 'clock', 'المؤجلات', npost, function () { go('#/postponed'); }),
      mt('', 'background:' + ST.cancelled.bg + ';color:' + ST.cancelled.c, 'x', 'الملغية', ncan, function () { go('#/cancelled'); })));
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
      var all = entriesOf(r.id), td = all.filter(function (e) { return e.date === todayStr(); }).length, nu = all.filter(orVisible).length;
      g.appendChild(h('div', { class: 'card', role: 'button', tabindex: 0, onclick: function () { go('#/room/' + r.id); } },
        h('button', { class: 'dots', 'aria-label': 'خيارات', onclick: function (e) { e.stopPropagation(); roomMenu(r); } }, svg('dots', 22)),
        nu ? h('span', { class: 'badge' }, nu) : null,
        h('span', { class: 'ci' }, svg(ROOM_ICONS[i % ROOM_ICONS.length], 28)),
        h('b', null, r.name),
        h('small', null, 'اليوم: ' + td + ' · الكل: ' + all.length)));
    });
    g.appendChild(h('button', { class: 'card add', onclick: function () { roomForm(null); } },
      h('span', { class: 'ci' }, svg('plus', 28)), h('b', null, 'إضافة غرفة')));
    rest.appendChild(g);
    app.appendChild(h('div', { class: 'row2' },
      h('button', { class: 'btn light', onclick: backup }, svg('save', 20), 'نسخة احتياطية'),
      h('button', { class: 'btn light', onclick: restore }, svg('copy', 20), 'استرجاع')));
    app.appendChild(h('div', { class: 'hint' }, 'البيانات محفوظة على جهازك فقط'));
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

  function entryForm(room, entry) {
    sheet(function (sh, close) {
      var op = h('textarea', { class: 'opbox', placeholder: 'اكتب كل عملية في سطر\nمثال:\nاستئصال المرارة\nفتق إربي', maxlength: 600 }); op.value = entry ? entry.op : '';
      var dr = h('input', { value: entry ? entry.dr : '', placeholder: 'اسم الاستشاري (اختياري)', maxlength: 60 });
      var dt = h('input', { type: 'date', value: entry ? entry.date : (sessionStorage.getItem('or-lastdate') || todayStr()) });
      var curSt = entry ? stOf(entry) : 'booked';
      var stRow = h('div', { class: 'stchips' });
      var why = h('input', { value: entry && entry.why || '', placeholder: 'السبب (اختياري)', maxlength: 120 });
      var whyBox = h('div', null, h('label', null, 'السبب'), why);
      function drawSt() { whyBox.style.display = (curSt === 'cancelled' || curSt === 'postponed') ? '' : 'none'; stRow.innerHTML = ''; (entry ? ST_KEYS : ['booked', 'postponed']).forEach(function (k) { var on = curSt === k; var b = h('button', { type: 'button', class: 'stchip' + (on ? ' on' : ''), style: on ? 'background:' + ST[k].c + ';color:#fff;border-color:' + ST[k].c : '', onclick: function () { curSt = k; drawSt(); } }, ST[k].l); stRow.appendChild(b); }); }
      drawSt();
      sh.appendChild(h('h2', null, (entry ? 'تعديل عملية' : 'تسجيل عملية') + ' · ' + room.name));
      sh.appendChild(h('div', null, h('label', null, entry ? 'اسم العملية' : 'العمليات (كل عملية في سطر)'), op));
      sh.appendChild(h('div', null, h('label', null, 'الاستشاري'), dr));
      sh.appendChild(h('div', null, h('label', null, 'التاريخ'), dt));
      
      sh.appendChild(whyBox);
      sh.appendChild(h('button', { class: 'btn', onclick: function () {
        if (!op.value.trim()) { toast('اكتب اسم العملية'); return; }
        if (!dt.value) { toast('حدد التاريخ'); return; }
        var lines = op.value.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
        lines.forEach(function (line, i) {
          var o = { op: line, dr: dr.value.trim(), date: dt.value, time: (entry && i === 0) ? (entry.time || '') : '', status: curSt, why: (curSt === 'cancelled' || curSt === 'postponed') ? why.value.trim() : '' };
          if (entry && i === 0) { for (var k in o) entry[k] = o[k]; entry.cs = ''; entry.sent = false; }
          else { o.cs = ''; o.id = uid(); o.room = room.id; o.sent = false; o.at = Date.now() + i; state.entries.push(o); }
        });
        sessionStorage.setItem('or-lastdate', dt.value);
        save(); close(); render(); toast('تم الحفظ');
      } }, 'حفظ'));
      if (entry) sh.appendChild(h('button', { class: 'btn red', onclick: function () {
        close(); confirmBox('حذف هذه العملية؟', 'حذف', function () { state.entries = state.entries.filter(function (e) { return e.id !== entry.id; }); save(); render(); });
      } }, svg('trash', 20), 'حذف'));
      setTimeout(function () { if (!entry) op.focus(); }, 80);
    });
  }

  function setStatus(e, s, after) {
    if (s === 'cancelled' || s === 'postponed') {
      sheet(function (sh, close) {
        var inp = h('input', { value: e.why || '', placeholder: 'السبب (اختياري)', maxlength: 120 });
        sh.appendChild(h('h2', null, (s === 'cancelled' ? 'سبب الإلغاء' : 'سبب التأجيل') + ' · ' + e.op));
        sh.appendChild(inp);
        function fin(why) { e.status = s; e.why = why; e.sent = false; save(); close(); after(); toast(ST[s].l); }
        sh.appendChild(h('button', { class: 'btn', style: 'background:' + ST[s].c, onclick: function () { fin(inp.value.trim()); } }, 'حفظ'));
        sh.appendChild(h('button', { class: 'btn light', onclick: function () { fin(''); } }, 'بدون سبب'));
        inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') fin(inp.value.trim()); });
        setTimeout(function () { inp.focus(); }, 80);
      });
    } else { e.status = s; e.why = ''; e.sent = false; save(); after(); toast(ST[s].l); }
  }
  function delEntry(e) { confirmBox('حذف «' + e.op + '»؟', 'نعم، احذف', function () { state.entries = state.entries.filter(function (x) { return x.id !== e.id; }); delete pSel[e.id]; save(); render(); toast('تم الحذف'); }); }
  function delIcon(e) { return h('button', { class: 'delx', 'aria-label': 'حذف', onclick: function (ev) { ev.stopPropagation(); delEntry(e); } }, svg('trash', 18)); }
  function whyEl(e) { var k = stOf(e); return (e.why && (k === 'cancelled' || k === 'postponed')) ? h('span', { class: 'why', style: 'color:' + ST[k].c }, 'السبب: ' + e.why) : null; }
  function listData(st) {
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
            files[i] = new File([b], 'OR-' + (st === 'today' ? 'list-' + todayStr() : st.replace('day:', 'list-')) + (canvases.length > 1 ? '-' + (i + 1) : '') + '.png', { type: 'image/png' });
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
        h('span', { class: 'tx' }, h('b', null, e.op), h('span', null, [room.name, e.dr ? 'د. ' + drName(e) : ''].filter(Boolean).join(' · ')), whyEl(e)), delIcon(e)));
    });
  }
  function cancelledPage() { statusListPage('cancelled', 'الملغية', 'كل العمليات الملغية', 'لا توجد عمليات ملغية'); }
  function donePage() { statusListPage('done', 'تمت', 'كل العمليات اللي تمت', 'لا توجد عمليات تمت'); }

  function quickStatus(e) {
    sheet(function (sh, close) {
      sh.appendChild(h('h2', null, e.op));
      ST_KEYS.forEach(function (k) {
        sh.appendChild(h('button', { class: 'btn', style: 'background:' + ST[k].c, onclick: function () { close(); setStatus(e, k, render); } }, ST[k].l));
      });
    });
  }
  var SI = { booked: 'cal', done: 'check', cancelled: 'x', postponed: 'clock' };
  function entryRow(room, e, showRoom) {
    var k = stOf(e), sub = [e.dr ? 'د. ' + e.dr.replace(/^د\.?\s*/, '') : ''].filter(Boolean).join(' · ');
    if (showRoom) sub = [room.name, dmy(e.date), sub].filter(Boolean).join(' · ');
    return h('div', { class: 'entry', role: 'button', tabindex: 0, onclick: function () { entryForm(room, e); } },
      e.time ? h('span', { class: 'tm' }, e.time) : null,
      h('span', { class: 'tx' }, h('b', null, e.op), sub ? h('span', null, sub) : null, whyEl(e)),
      (k !== 'booked') ? h('span', { class: 'rs', style: 'background:' + ST[k].bg + ';color:' + ST[k].c }, PL[k]) : null,
      e.sent ? null : h('span', { class: 'new' }));
  }
  function searchBox(onInput) {
    var inp = h('input', { class: 'search', type: 'search', placeholder: 'بحث باسم الحالة أو العملية', 'aria-label': 'بحث' });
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
      card.appendChild(h('div', { class: 'gr', role: 'button', tabindex: 0, onclick: function () { entryForm(room, e); } },
        e.time ? h('span', { class: 'tm' }, e.time) : null,
        h('span', { class: 'tx' }, h('b', null, e.op), showRoom ? h('span', null, room.name) : null, whyEl(e)),
        k !== 'booked' ? h('span', { class: 'rs', style: 'background:' + ST[k].bg + ';color:' + ST[k].c }, PL[k]) : null,
        e.sent ? null : h('span', { class: 'new' })));
    });
  }
  function roomPage(id) {
    var room = roomOf(id); if (!room) { go('#/rooms'); return; }
    app.appendChild(top(room.name, 'العمليات المسجلة بالتاريخ', '#/rooms'));
    var all = grpDr(entriesOf(id).sort(sortE)).sort(function (x, y) { return x.date === y.date ? 0 : (x.date < y.date ? 1 : -1); });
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
    app.appendChild(top(future ? 'حجز مسبق' : 'OR list', future ? 'عمليات محجوزة لأيام جاية' : 'كل العمليات ونتيجتها', '#/rooms'));
    if (!future) app.appendChild(shareBtns('today'));
    var td = todayStr();
    var list = state.entries.filter(function (e) { return roomOf(e.room) && (future ? (e.date > td && stOf(e) === 'booked') : orVisible(e)); }).sort(sortE); list = grpDr(list);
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
      app.appendChild(h('div', { class: 'entry' + (k !== 'booked' ? ' dn' : ''), style: k !== 'booked' ? 'border-inline-start:6px solid ' + ST[k].c : '', role: 'button', tabindex: 0, onclick: function () { entryForm(room, e); } },
        e.time ? h('span', { class: 'tm' }, e.time) : null,
        h('span', { class: 'tx' }, h('b', null, e.op), h('span', null, sub), whyEl(e)),
        k !== 'booked' ? h('span', { class: 'rs', style: 'background:' + ST[k].bg + ';color:' + ST[k].c }, PL[k]) : null,
        h('div', { class: 'sts four' }, ['done', 'cancelled', 'postponed'].map(function (s2) {
          var on = s2 === k;
          return h('button', { class: 'stb' + (on ? ' on' : ''), style: on ? 'background:' + ST[s2].c + ';border-color:' + ST[s2].c + ';color:#fff' : 'color:' + ST[s2].c, onclick: setS(s2) }, svg(SI[s2], 17), ST[s2].l);
        }).concat([h('button', { class: 'stb delb', onclick: function (ev) { ev.stopPropagation(); delEntry(e); } }, svg('trash', 17), 'حذف')]))));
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
          h('span', { class: 'tx' }, h('b', null, e.op), h('span', null, [room.name, e.time, e.dr].filter(Boolean).join(' · ')), whyEl(e)), delIcon(e)));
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
  function orVisible(e) {
    if (e.date !== todayStr()) return false;
    var m = sched(e); if (m === null) return true;
    var d = new Date(); return d.getHours() * 60 + d.getMinutes() < m + 180;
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
  function drName(e) { return (e.dr || '').replace(/^د\.?\s*/, '').trim(); }
  function byDoctor(list) {
    var map = {}, order = [];
    list.forEach(function (e) { var k = drName(e); if (!map[k]) { map[k] = { name: k, list: [] }; order.push(map[k]); } map[k].list.push(e); });
    return order;
  }
  var MAXH = 2300, HEAD = 340, FOOT = 190;
  function drawSummary(date, cb, opt) {
    var data = opt ? opt.data : dayData(date), W = 875;
    var logo = new Image();
    function go2() {
      var m = document.createElement('canvas').getContext('2d');
      m.direction = 'rtl';
      var F = function (s) { return '700 ' + s + 'px Cairo, "Noto Sans Arabic", sans-serif'; };
      m.font = F(32);
      var allList = data.reduce(function (a, g) { return a.concat(g.list); }, []);
      var total = allList.length, tline = stLine(allList), barH = tline ? 140 : 96;
      var limit = MAXH - HEAD - FOOT;
      // layout into pages
      var pages = [{ cards: [], y: 52 }], pg = pages[0];
      function newPage() { pg = { cards: [], y: 52 }; pages.push(pg); }
      data.forEach(function (g) {
        var items = [];
        byDoctor(g.list).forEach(function (d) {
          if (opt && opt.compact) { items.push({ t: 'c', d: d, g: g, tm: earliest(d.list), hh: 76 }); return; }
          items.push({ t: 'h', d: d, hh: 66 });
          d.list.forEach(function (e) { var l1 = wrap(m, e.op, e.time ? 400 : (stOf(e) === 'booked' ? 640 : 520), 2); var wy = (e.why && stOf(e) !== 'booked' && stOf(e) !== 'done') ? wrap(m, 'السبب: ' + e.why, 560, 2) : []; items.push({ t: 'r', d: d, e: e, l1: l1, wy: wy, g: g, hh: Math.max(72, 28 + l1.length * 38 + wy.length * 34) }); });
        });
        var i = 0, first = true;
        while (i < items.length) {
          var card = { g: g, rows: [], cont: !first, y: pg.y }, h0 = 110 + 20;
          if (pg.y + h0 + items[i].hh + (items[i].t === 'r' ? 66 : 0) > limit && pg.cards.length) { newPage(); card.y = pg.y; }
          var used = h0;
          if (items[i].t === 'r') { var hd = { t: 'h', d: items[i].d, hh: 66, cont: true }; card.rows.push(hd); used += hd.hh; }
          while (i < items.length && (card.rows.length === 0 || card.y + used + items[i].hh + (items[i].t === 'h' ? 72 : 0) <= limit)) { card.rows.push(items[i]); used += items[i].hh; i++; }
          card.ch = used + 8; pg.cards.push(card); pg.y = card.y + card.ch + 28; first = false;
          if (i < items.length) newPage();
        }
      });
      if (pg.y - 28 + 4 + barH > limit && pg.cards.length) newPage();
      var last = pages[pages.length - 1]; last.bar = true; last.barY = last.y - 28 + 32;
      var outs = [];
      pages.forEach(function (p, pi) {
        var endY = p.bar ? p.barY + barH : (p.y - 28);
        var H = Math.max(1313, HEAD + endY + 40 + FOOT - 52 + 52 - 52 + 0);
        H = Math.max(1313, endY + HEAD + 40 + FOOT - 0);
        var c = document.createElement('canvas'), ctx = c.getContext('2d'); c.width = W; c.height = H;
        ctx.direction = 'rtl'; ctx.textBaseline = 'alphabetic';
        var gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#14606a'); gr.addColorStop(1, '#2a8a8c');
        ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(8,60,66,.55)'; ctx.fillRect(0, 0, W, 205);
        if (logo.complete && logo.naturalWidth) ctx.drawImage(logo, 52, 50, 165, 107);
        ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.font = F(52); ctx.fillText('مستشفى العربى', 822, 98);
        ctx.fillStyle = '#bfe3df'; ctx.font = F(26); ctx.fillText('قسم العمليات · Operating Department', 822, 142);
        var gg = ctx.createLinearGradient(0, 0, W, 0); gg.addColorStop(0, '#c9a227'); gg.addColorStop(1, '#ecc94b');
        ctx.fillStyle = gg; ctx.fillRect(0, 205, W, 135);
        ctx.textAlign = 'center'; ctx.fillStyle = '#2f2500'; ctx.font = F(54); ctx.fillText(opt ? opt.title : 'ليسته العمليات يوم ' + dayName(date), W / 2, 275);
        ctx.font = F(30); ctx.fillText((opt ? opt.sub : 'الموافق ' + dmy(date)) + (pages.length > 1 ? '  ·  ' + (pi + 1) + ' / ' + pages.length : ''), W / 2, 322);
        if (!p.cards.length && !data.length) { ctx.fillStyle = '#fff'; ctx.font = F(34); ctx.fillText('لا توجد عمليات مسجلة في هذا اليوم', W / 2, 470); }
        p.cards.forEach(function (cd) {
          var y0 = HEAD + cd.y;
          ctx.fillStyle = '#fff'; rr(ctx, 58, y0, 759, cd.ch, 28); ctx.fill();
          ctx.textAlign = 'right'; ctx.fillStyle = '#2b8c8a'; ctx.font = F(26); ctx.fillText((cd.g.small || 'غرفة العمليات') + (cd.cont ? ' (تابع)' : ''), 782, y0 + 46);
          ctx.fillStyle = '#123c42'; ctx.font = F(44); ctx.fillText(cd.g.room.name, 782, y0 + 92);
          ctx.strokeStyle = '#2b8c8a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(92, y0 + 108); ctx.lineTo(782, y0 + 108); ctx.stroke();
          var ry = y0 + 118;
          cd.rows.forEach(function (r) {
            if (r.t === 'h') {
              ctx.fillStyle = '#e1f0ef'; rr(ctx, 80, ry + 6, 722, 54, 16); ctx.fill();
              ctx.textAlign = 'right'; ctx.fillStyle = '#0f5a63'; ctx.font = F(32);
              ctx.fillText((r.d.name ? 'د. ' + r.d.name : 'بدون استشاري') + (r.cont ? ' (تابع)' : ''), 782, ry + 45);
              ry += r.hh; return;
            }
            if (r.t === 'c') {
              var cm = ry + r.hh / 2;
              if (r.tm) { ctx.fillStyle = '#1b6f78'; rr(ctx, 92, cm - 22, 112, 44, 22); ctx.fill(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.direction = 'ltr'; ctx.font = F(26); ctx.fillText(r.tm, 148, cm + 9); ctx.direction = 'rtl'; }
              ctx.fillStyle = '#e1f0ef'; rr(ctx, 214, cm - 20, 150, 40, 20); ctx.fill(); ctx.fillStyle = '#0f5a63'; ctx.textAlign = 'center'; ctx.font = F(24); ctx.fillText(nCases(r.d.list.length), 289, cm + 8);
              ctx.textAlign = 'right'; ctx.fillStyle = '#123c42'; ctx.font = F(32); ctx.fillText(r.d.name ? 'د. ' + r.d.name : 'بدون استشاري', 770, cm + 11);
              ctx.setLineDash([6, 6]); ctx.strokeStyle = '#dbe8e8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(92, ry + r.hh); ctx.lineTo(782, ry + r.hh); ctx.stroke(); ctx.setLineDash([]);
              ry += r.hh; return;
            }
            var mid = ry + r.hh / 2, sk = stOf(r.e);
            var px = r.e.time ? 214 : 92;
            if (r.e.time) { ctx.fillStyle = '#1b6f78'; rr(ctx, 92, mid - 22, 112, 44, 22); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.direction = 'ltr'; ctx.font = F(26); ctx.fillText(r.e.time, 148, mid + 9); ctx.direction = 'rtl'; }
            if (sk !== 'booked' || r.g.byDate) { ctx.fillStyle = ST[sk].c; rr(ctx, px, mid - 20, 112, 40, 20); ctx.fill();
            var pl = r.g.byDate ? roomOf(r.e.room).name : ST[sk].l, pf = 23;
            ctx.fillStyle = '#fff'; ctx.font = F(pf); while (ctx.measureText(pl).width > 100 && pf > 13) { pf -= 1; ctx.font = F(pf); }
            ctx.textAlign = 'center'; ctx.fillText(pl, px + 56, mid + 8); }
            ctx.textAlign = 'right'; ctx.fillStyle = '#123c42'; ctx.font = F(31);
            var ty = mid - (r.l1.length * 38 + r.wy.length * 34) / 2 + 29;
            r.l1.forEach(function (ln, k) { ctx.fillText(ln, 770, ty + k * 38); });
            if (r.wy.length) { ctx.fillStyle = ST[sk].c; ctx.font = F(24); r.wy.forEach(function (ln, k) { ctx.fillText(ln, 770, ty + r.l1.length * 38 + k * 34 - 4); }); }
            ctx.setLineDash([6, 6]); ctx.strokeStyle = '#dbe8e8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(92, ry + r.hh); ctx.lineTo(782, ry + r.hh); ctx.stroke(); ctx.setLineDash([]);
            ry += r.hh;
          });
        });
        if (p.bar) {
          var totY = HEAD + p.barY;
          ctx.fillStyle = '#0d4a52'; rr(ctx, 58, totY, 759, barH, 26); ctx.fill();
          ctx.strokeStyle = '#d9b73b'; ctx.lineWidth = 3; ctx.stroke();
          ctx.textAlign = 'right'; ctx.fillStyle = '#d6ebe9'; ctx.font = F(30); ctx.fillText('إجمالي العمليات', 782, totY + 60);
          ctx.textAlign = 'left'; ctx.fillStyle = '#ecc94b'; ctx.font = F(40); ctx.fillText('عمليات ' + total, 92, totY + 63);
          if (tline) { ctx.textAlign = 'center'; ctx.fillStyle = '#d6ebe9'; ctx.font = F(27); ctx.fillText(tline, W / 2, totY + 117); }
        }
        ctx.textAlign = 'center'; ctx.direction = 'ltr';
        ctx.font = '700 30px Roboto, Arial, sans-serif';
        var cxL = W * 0.26, cxR = W * 0.74;
        ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(W / 2, H - 134); ctx.lineTo(W / 2, H - 36); ctx.stroke();
        ctx.fillStyle = '#ecc94b'; ctx.fillText('Mr.Emad Eldin', cxL, H - 90);
        ctx.fillStyle = '#fff'; ctx.fillText('Nursing supervisor.', cxL, H - 48);
        ctx.fillStyle = '#ecc94b'; ctx.fillText('H.N.Endoscopy', cxR, H - 90);
        ctx.fillStyle = '#fff'; ctx.fillText('MR.Mohamed Taha', cxR, H - 48);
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
        d.list.forEach(function (e) { t += (e.time ? e.time + ' - ' : '') + e.op + ' (' + (g.byDate ? roomOf(e.room).name : ST[stOf(e)].l) + ')' + ((e.why && stOf(e) !== 'booked' && stOf(e) !== 'done') ? '\n   السبب: ' + e.why : '') + '\n'; });
      });
    });
    var allL = data.reduce(function (a, g) { return a.concat(g.list); }, []);
    return t + '\nإجمالي العمليات: ' + total + (stLine(allL) ? '\n' + stLine(allL) : '') + '\n\nH.N.Endoscopy\nMR.Mohamed Taha\n\nMr.Emad Eldin\nNursing supervisor.';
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
  function render() {
    app.innerHTML = '';
    Array.prototype.forEach.call(document.querySelectorAll('.scrim'), function (s) { s.remove(); });
    window.scrollTo(0, 0);
    var hsh = location.hash || '';
    if (hsh.indexOf('#/room/') === 0) return roomPage(hsh.slice(7));
    if (hsh === '#/summary') return summary();
    if (hsh === '#/postponed') return postponedPage();
    if (hsh === '#/cancelled') return cancelledPage();
    if (hsh === '#/done') return donePage();
    if (hsh === '#/pending') return pendingPage();
    if (hsh === '#/upcoming') return upcomingPage();
    if (hsh === '#/rooms') return rooms();
    welcome();
  }
  load(); render();
})();
