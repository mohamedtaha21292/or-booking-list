/* Turns OCR words (with boxes) into OR cases. Pure function, no storage. */
(function (root) {
  var PRE = /^(el|al|abo|abu|abd|abdel|abdul|abdal|ال.*)$/i;
  /* a patient cell: a name with age and sex, "(M, 40)" or "(W, 63)" */
  var PAT = /\(\s*[MW]\s*,\s*\d{1,3}\s*\)/i;
  /* a consultant is only taken when the sheet labels him: DR / PROF / د. */
  var LABEL = /^\s*(?:د\.?|dr\.?|doctor|prof\.?)/i;
  function twoNames(s) {
    var w = String(s || '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
    var units = [], cur = [];
    w.forEach(function (t) { cur.push(t); if (!(PRE.test(t) && /^(el|al|abo|abu|abd|abdel|abdul|abdal)$/i.test(t) || /^ال$/.test(t))) { units.push(cur.join(' ')); cur = []; } });
    if (cur.length) units.push(cur.join(' '));
    return units.slice(0, 2).join(' ');
  }
  function shortOp(s) {
    var t = String(s || '')
      .replace(/\((?=[A-Z0-9][A-Z0-9 .\/\-]*\))[^)]*\)/g, ' ')  /* unit codes in brackets: (ULTRA MAJ), (MAJ) */
      .replace(/\s*\/\s*repair\s*$/i, '')                        /* trailing /Repair */
      .replace(/[\s\/\-,;:.]+$/, '')                              /* trailing slashes and punctuation */
      .replace(/\s+/g, ' ').trim();
    var w = t.split(' ').filter(Boolean).slice(0, 4).join(' ');
    var o = w.indexOf('('); if (o >= 0 && w.indexOf(')', o) < 0 && o > 0) w = w.slice(0, o).trim();
    return w;
  }
  var SPEC = { NSRG: 'جراحة مخ وأعصاب', SURG: 'جراحة عامة', UROL: 'مسالك', ORTH: 'عظام', VASC: 'أوعية دموية', ENT: 'أنف وأذن', OPHT: 'عيون', PLAS: 'تجميل', GYN: 'نساء وتوليد', OBGY: 'نساء وتوليد' };
  /* unit code like ARUROLOP -> readable name. Unknown codes are shown as the cleaned code, never guessed. */
  function specName(code) {
    var c = String(code || '').toUpperCase().replace(/[^A-Z]/g, '');
    if (!c) return '';
    var b = c.replace(/^AR/, '').replace(/OP$/, '');
    return SPEC[b] || b || '';
  }
  function median(a) { a = a.slice().sort(function (x, y) { return x - y; }); return a.length ? a[Math.floor(a.length / 2)] : 0; }
  function parseDate(t) {
    var m = String(t).match(/(\d{1,2})[\/.\-](\d{1,2})[\/.\-](20\d\d)/); if (!m) return '';
    var a = +m[1], b = +m[2], mo = a, d = b;
    if (a > 12 && b <= 12) { d = a; mo = b; }
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return '';
    return m[3] + '-' + (mo < 10 ? '0' : '') + mo + '-' + (d < 10 ? '0' : '') + d;
  }
  function parseWords(words) {
    words = words.filter(function (w) { return w.text && w.text.trim(); });
    var hs = median(words.map(function (w) { return w.y1 - w.y0; })) || 10;
    words.sort(function (a, b) { return (a.y0 + a.y1) / 2 - (b.y0 + b.y1) / 2; });
    var lines = [];
    words.forEach(function (w) {
      var cy = (w.y0 + w.y1) / 2, L = lines[lines.length - 1];
      if (L && Math.abs(cy - L.cy) < hs * 0.6) { L.w.push(w); L.cy = (L.cy * (L.w.length - 1) + cy) / L.w.length; }
      else lines.push({ cy: cy, w: [w] });
    });
    var room = '', cases = [], dates = {};
    lines.forEach(function (L) {
      L.w.sort(function (a, b) { return a.x0 - b.x0; });
      var txt = L.w.map(function (w) { return w.text; }).join(' ');
      var hm = txt.match(/^\W*(?:OR|0R|QR)\s*[-:]?\s*([1-9]\d?)\W*$/i);
      if (hm) { room = 'OR ' + (+hm[1]); return; }
      var di = -1;
      for (var i = 0; i < L.w.length; i++) if (parseDate(L.w[i].text)) { di = i; break; }
      var date = '', rest;
      if (di >= 0) {
        date = parseDate(L.w[di].text); dates[date] = (dates[date] || 0) + 1;
        rest = L.w.slice(di + 1);
        /* the date text can glue to the procedure's first word: keep that rest */
        var glued = L.w[di].text.replace(/^.*?20\d\d\W*/, '');
        if (glued && /[A-Za-z]/.test(glued)) rest.unshift({ text: glued, x0: L.w[di].x1, x1: L.w[di].x1, y0: 0, y1: 0, glue: 1 });
      } else return;
      rest.forEach(function (w) { w.text = w.text.replace(/^[\[\]|!]+/, '').replace(/[\[\]|]+$/, ''); });
      rest = rest.filter(function (w) { return w.text; });
      if (!rest.length) return;
      var gaps = [];
      for (var k = 1; k < rest.length; k++) gaps.push({ g: rest[k].x0 - rest[k - 1].x1, at: k });
      var big = gaps.filter(function (g) { return g.g > hs * 2.2; });
      var groups = [], from = 0;
      big.forEach(function (g) { groups.push(rest.slice(from, g.at)); from = g.at; });
      groups.push(rest.slice(from));
      function j(a) { return a.map(function (w) { return w.text; }).join(' ').replace(/\s+/g, ' ').trim(); }
      /* a procedure ends with a bracket like (MAJ); if it does not, the gap was inside the text, so join the next group */
      /* the operation must be one clearly separate cell: when the first cell has no bracket and other cells follow,
         the row is ambiguous (an unlabelled column may sit before the operation), so it is dropped, never merged */
      if (groups.length > 1 && !/\)\W*$/.test(j(groups[0]))) return;
      var op = j(groups[0] || []), dr = groups.length > 1 ? j(groups[1]) : '';
      /* never read a patient row, and never invent a person from an unlabelled column */
      if (PAT.test(op) || PAT.test(dr)) return;
      if (dr && !LABEL.test(dr)) dr = '';
      var unit = groups.length > 2 ? j(groups[groups.length - 1]) : '';
      var sp = /^\W*AR[A-Z]{3,}\W*$/i.test(unit) ? specName(unit) : '';
      dr = dr.replace(/^[lI1]+(?=el\b)/, '');
      cases.push({ room: room || 'OR 1', op: shortOp(op), dr: dr, sp: sp, date: date, rooms: room ? 1 : 0 });
    });
    var ds = Object.keys(dates).sort(function (a, b) { return dates[b] - dates[a]; });
    var nr = 0, seen = {}; cases.forEach(function (c) { if (c.rooms && !seen[c.room]) { seen[c.room] = 1; nr++; } });
    return { cases: cases, date: ds[0] || '', headings: nr };
  }
  var api = { parseWords: parseWords, twoNames: twoNames, shortOp: shortOp, specName: specName };
  if (typeof module !== 'undefined') module.exports = api; else root.OrOcr = api;
})(typeof window !== 'undefined' ? window : this);
