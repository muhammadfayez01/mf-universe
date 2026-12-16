/* ---------- 90-day comparison: gold in pounds against the dollar ---------- */
/* Both lines are indexed to 100 on the first day of the window, so they share one
   axis. Gold in pounds = XAU/USD spot close x USD/EGP on the same date. Data comes
   from the sources the dashboard already uses: its own daily spot mirror, the
   frankfurter daily dollar series, and the live spot reading for the newest point. */
(function () {
  var host = document.getElementById('cmpBox');
  if (!host) return;
  var svgEl = document.getElementById('cmpSvg');
  var lineEl = document.getElementById('cmpLine');
  var tabEl = document.getElementById('cmpTab');
  var metaEl = document.getElementById('cmpMeta');
  var staleEl = document.getElementById('cmpStale');

  var SPOT_URL = 'https://gold.mofayez.com/spot-daily.json';
  var LIVE_URL = 'https://api.gold-api.com/price/XAU';
  var FX_URL = 'https://api.frankfurter.dev/v2/rates?base=USD&quotes=EGP&from=';
  var DAY = 86400000;
  var MINUS = '\u2212';

  function isAr() { return document.documentElement.getAttribute('lang') === 'ar'; }
  function get(url, ms) {
    var ctl = new AbortController();
    var id = setTimeout(function () { ctl.abort(); }, ms || 15000);
    return fetch(url, { signal: ctl.signal, cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (v) { clearTimeout(id); return v; }, function (e) { clearTimeout(id); throw e; });
  }
  function isoDay(ms) { return new Date(ms).toISOString().slice(0, 10); }
  function todayCairo() {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());
  }
  /* weekdays strictly after fromIso, up to and including toIso */
  function businessDaysSince(fromIso, toIso) {
    var a = Date.parse(fromIso + 'T00:00:00Z'), b = Date.parse(toIso + 'T00:00:00Z');
    if (!(b > a)) return 0;
    var c = 0;
    for (var t = a + DAY; t <= b; t += DAY) {
      var w = new Date(t).getUTCDay();
      if (w !== 0 && w !== 6) c++;
    }
    return c;
  }
  function num(n, dec) {
    return Number(n).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  /* dates are built from their parts and joined with no-break spaces so a day can
     never split from its month; the Arabic form is wrapped in a right-to-left isolate
     so it keeps the order day month year wherever it is drawn, including inside the
     left-to-right chart box */
  function dateTxt(iso) {
    var ar = isAr();
    var parts = new Intl.DateTimeFormat(ar ? 'ar-EG-u-nu-latn' : 'en-GB', {
      timeZone: 'Africa/Cairo', day: 'numeric', month: 'short', year: 'numeric'
    }).formatToParts(new Date(iso + 'T12:00:00Z'))
      .filter(function (p) { return p.type !== 'literal'; })
      .map(function (p) { return p.value; })
      .join('\u00A0');
    return ar ? '\u2067' + parts + '\u2069' : parts;
  }
  function timeTxt(d) {
    var ar = isAr();
    var v = {};
    new Intl.DateTimeFormat(ar ? 'ar-EG-u-nu-latn' : 'en-GB', {
      timeZone: 'Africa/Cairo', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true
    }).formatToParts(d).forEach(function (p) { if (p.type !== 'literal') v[p.type] = p.value; });
    var out = v.day + '\u00A0' + v.month + (ar ? '،\u00A0' : ',\u00A0') + v.hour + ':' + v.minute + '\u00A0' + v.dayPeriod;
    return ar ? '\u2067' + out + '\u2069' : out;
  }
  /* the market's own clock: the date and the time of a live reading both come from one
     instant and are shown in New York, so the two fields can never disagree */
  var NY = 'America/New_York';
  function nyDay(d) {
    var v = {};
    new Intl.DateTimeFormat('en-CA', { timeZone: NY, year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(d).forEach(function (p) { v[p.type] = p.value; });
    return v.year + '-' + v.month + '-' + v.day;
  }
  function nyStamp(d) {
    var ar = isAr(), v = {};
    new Intl.DateTimeFormat(ar ? 'ar-EG-u-nu-latn' : 'en-GB', {
      timeZone: NY, day: 'numeric', month: 'short', year: 'numeric',
      hour: 'numeric', minute: '2-digit', hour12: true
    }).formatToParts(d).forEach(function (p) { if (p.type !== 'literal') v[p.type] = p.value; });
    var date = v.day + '\u00A0' + v.month + '\u00A0' + v.year;
    var time = v.hour + ':' + v.minute + '\u00A0' + v.dayPeriod;
    return { date: ar ? '\u2067' + date + '\u2069' : date, time: ar ? '\u2067' + time + '\u2069' : time };
  }
  /* the clock time alone, for the newest point when it is a live reading */
  function clockTxt(d) {
    var ar = isAr();
    var v = {};
    new Intl.DateTimeFormat(ar ? 'ar-EG-u-nu-latn' : 'en-GB', {
      timeZone: 'Africa/Cairo', hour: 'numeric', minute: '2-digit', hour12: true
    }).formatToParts(d).forEach(function (p) { if (p.type !== 'literal') v[p.type] = p.value; });
    var out = v.hour + ':' + v.minute + '\u00A0' + v.dayPeriod;
    return ar ? '\u2067' + out + '\u2069' : out;
  }
  /* a percentage is one left-to-right run, so the sign stays on the right of the number
     in Arabic too */
  function pct(v) { return (v >= 0 ? '+' : MINUS) + Math.abs(v).toFixed(1) + '%'; }
  function pctRun(v) { return '\u2066' + v + '%\u2069'; }

  var ST = { rows: null, gi: [], fi: [], start: null, end: null, liveAt: null, lastClose: null };

  function build(spot, fx, live) {
    var pts = (spot && spot.points ? spot.points : []).filter(function (p) { return p && p.d && p.c > 0; });
    if (pts.length < 30) throw new Error('short spot series');
    var end = pts[pts.length - 1].d;
    var start = isoDay(Date.parse(end + 'T00:00:00Z') - 90 * DAY);
    var fxd = {};
    (fx || []).forEach(function (r) { if (r && r.date && r.rate > 0) fxd[r.date] = +r.rate; });

    var win = pts.filter(function (p) { return p.d >= start && p.d <= end; });
    ST.liveAt = null;
    var liveP = live ? Number(live.price) : NaN;
    var liveAt = live && live.updatedAt ? new Date(live.updatedAt) : null;
    var liveDay = liveAt && !isNaN(liveAt) ? nyDay(liveAt) : null;
    var lastClose = win[win.length - 1].d;
    ST.lastClose = lastClose;
    /* the live reading may only stand in for a close of its own date. A newer reading
       becomes a day of its own; a reading that cannot be paired with a dollar rate is
       left out rather than dated to an older day. */
    if (liveDay && liveP > 0) {
      if (liveDay === lastClose) {
        win[win.length - 1] = { d: lastClose, c: liveP };
        ST.liveAt = liveAt;
      } else if (liveDay > lastClose && fxd[liveDay]) {
        win.push({ d: liveDay, c: liveP });
        ST.liveAt = liveAt;
      }
    }

    var rows = [];
    win.forEach(function (p) {
      var r = fxd[p.d];
      if (!r) return;
      rows.push({ d: p.d, fx: r, gold: p.c * r });
    });
    if (rows.length < 30) throw new Error('short aligned series');

    ST.rows = rows;
    ST.start = rows[0].d;
    ST.end = rows[rows.length - 1].d;
    ST.gi = rows.map(function (r) { return r.gold / rows[0].gold * 100; });
    ST.fi = rows.map(function (r) { return r.fx / rows[0].fx * 100; });
  }

  function el(tag, attrs, text) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }

  function draw() {
    if (!ST.rows) return;
    var ar = isAr();
    var W = Math.max(260, host.clientWidth || 320);
    var mobile = W < 640;
    var H = mobile ? 250 : 330;
    var padL = mobile ? 28 : 38;
    var padR = mobile ? 14 : 108;
    var padT = mobile ? 16 : 20;
    var padB = mobile ? 22 : 26;
    var n = ST.gi.length;

    var all = ST.gi.concat(ST.fi);
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    var sp = Math.max(1, (hi - lo) * 0.16);
    var d0 = Math.min(100, Math.floor(lo - sp));
    var d1 = Math.max(100, Math.ceil(hi + sp));

    function X(i) { return padL + (n < 2 ? 0 : i / (n - 1)) * (W - padL - padR); }
    function Y(v) { return padT + (d1 - v) / (d1 - d0) * (H - padT - padB); }

    svgEl.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svgEl.setAttribute('width', W);
    svgEl.setAttribute('height', H);
    svgEl.setAttribute('aria-label', ar
      ? 'رسم بياني لآخر 90 يومًا: الذهب بالجنيه والدولار، كلاهما عند 100 في اليوم الأول'
      : 'Line chart of the last 90 days: gold in pounds and the dollar, both indexed to 100 on the first day');
    while (svgEl.firstChild) svgEl.removeChild(svgEl.firstChild);

    /* three axis values: the window low, the start baseline, the window high */
    [d0, 100, d1].forEach(function (v) {
      var y = Y(v);
      svgEl.appendChild(el('line', {
        x1: padL, x2: W - padR, y1: y.toFixed(1), y2: y.toFixed(1),
        stroke: v === 100 ? 'rgba(244,237,221,.22)' : 'rgba(244,237,221,.11)',
        'stroke-width': 1, 'stroke-dasharray': v === 100 ? '3 4' : null
      }));
      /* the 100 baseline keeps its dashed line but no number: the caption says it,
         and the dollar's own low label already carries that value */
      if (v !== 100) {
        svgEl.appendChild(el('text', {
          x: padL - 8, y: (y + 4).toFixed(1), 'text-anchor': 'end',
          fill: 'rgba(244,237,221,.55)', 'font-size': mobile ? 9.5 : 10.5,
          'font-family': 'ui-monospace,SFMono-Regular,Menlo,monospace'
        }, String(Math.round(v))));
      }
    });

    function path(vals) {
      var d = '';
      for (var i = 0; i < n; i++) d += (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(vals[i]).toFixed(1);
      return d;
    }

    svgEl.appendChild(el('path', {
      d: path(ST.fi), fill: 'none', stroke: 'rgba(244,237,221,.92)',
      'stroke-width': 2, 'stroke-dasharray': '7 5', 'stroke-linecap': 'round'
    }));
    svgEl.appendChild(el('path', {
      d: path(ST.gi), fill: 'none', stroke: '#C9A227',
      'stroke-width': 2.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'
    }));

    /* highest and lowest points of each line (desktop only: fewer numbers on a phone) */
    function marks(vals, fill) {
      if (mobile) return;
      var iMax = 0, iMin = 0;
      for (var i = 1; i < n; i++) {
        if (vals[i] > vals[iMax]) iMax = i;
        if (vals[i] < vals[iMin]) iMin = i;
      }
      var seen = {};
      [[iMax, -9], [iMin, 15]].forEach(function (m) {
        var i = m[0];
        if (seen[i]) return;
        seen[i] = 1;
        var dx = 0, anchor = 'middle';
        if (i === 0) { anchor = 'start'; dx = 7; }
        else if (i === n - 1) { anchor = 'end'; dx = -7; }
        svgEl.appendChild(el('text', {
          x: (X(i) + dx).toFixed(1), y: (Y(vals[i]) + m[1]).toFixed(1), 'text-anchor': anchor,
          fill: fill, 'font-size': 9.5,
          stroke: '#08080A', 'stroke-width': 3, 'paint-order': 'stroke',
          'font-family': 'ui-monospace,SFMono-Regular,Menlo,monospace'
        }, String(Math.round(vals[i]))));
      });
    }
    marks(ST.fi, 'rgba(244,237,221,.62)');
    marks(ST.gi, 'rgba(201,162,39,.85)');


    /* the newest point: a dot, its price, and the line it belongs to */
    var li = n - 1, gx = X(li), gy = Y(ST.gi[li]), fy = Y(ST.fi[li]);
    /* in Arabic the amount comes first and the currency after it, which means the
       amount sits on the right: the pair is isolated right-to-left to keep that order
       inside the left-to-right chart box */
    var goldPrice = ar ? '\u2067' + num(ST.rows[li].gold, 0) + ' ج.م\u2069' : num(ST.rows[li].gold, 0) + ' EGP';
    var usdPrice = ar ? '\u2067' + num(ST.rows[li].fx, 2) + ' ج.م\u2069' : num(ST.rows[li].fx, 2) + ' EGP';
    var goldName = mobile ? (ar ? 'الذهب' : 'Gold') : (ar ? 'الذهب بالجنيه' : 'Gold in pounds');
    var usdName = ar ? 'الدولار' : (mobile ? 'Dollar' : 'The dollar');

    /* the newest point is a ring while it is a live reading and a filled mark when it is a
       settled close, so a reading can never be mistaken for a close */
    var liveMark = !!ST.liveAt;
    svgEl.appendChild(el('circle', liveMark ? {
      cx: gx.toFixed(1), cy: gy.toFixed(1), r: 3.9,
      fill: '#08080A', stroke: '#C9A227', 'stroke-width': 2.2
    } : {
      cx: gx.toFixed(1), cy: gy.toFixed(1), r: 4.5,
      fill: '#C9A227', stroke: '#08080A', 'stroke-width': 1.5
    }));
    svgEl.appendChild(el('rect', liveMark ? {
      x: (gx - 4.5).toFixed(1), y: (fy - 4.5).toFixed(1), width: 9, height: 9,
      fill: '#08080A', stroke: '#F4EDDD', 'stroke-width': 1.8
    } : {
      x: (gx - 4).toFixed(1), y: (fy - 4).toFixed(1), width: 8, height: 8,
      fill: '#F4EDDD', stroke: '#08080A', 'stroke-width': 1.5
    }));

    function endLabel(x, y, name, price, colour, anchor) {
      svgEl.appendChild(el('text', {
        x: x, y: y, 'text-anchor': anchor, fill: colour,
        'font-size': mobile ? 10 : 11, 'font-weight': 600,
        'class': 'cmptag',
        stroke: '#08080A', 'stroke-width': 3, 'paint-order': 'stroke'
      }, name));
      svgEl.appendChild(el('text', {
        x: x, y: y + (mobile ? 12 : 13), 'text-anchor': anchor,
        fill: 'rgba(244,237,221,.72)', 'font-size': mobile ? 9.5 : 10.5,
        stroke: '#08080A', 'stroke-width': 3, 'paint-order': 'stroke',
        'class': 'cmptag',
        'font-family': 'ui-monospace,SFMono-Regular,Menlo,monospace'
      }, price));
    }
    var mono = 'ui-monospace,SFMono-Regular,Menlo,monospace';

    /* the window's two ends, drawn first so the phone price tags can steer around them */
    var xl = { y: H - 6, fill: 'rgba(244,237,221,.5)', 'font-size': mobile ? 9.5 : 10.5 };
    var startTxt = el('text', Object.assign({ x: padL, 'text-anchor': 'start' }, xl), dateTxt(ST.start));
    var endTxt = el('text', Object.assign({ x: (W - padR).toFixed(1), 'text-anchor': 'end' }, xl), dateTxt(ST.end));
    svgEl.appendChild(startTxt);
    svgEl.appendChild(endTxt);

    if (mobile) {
      /* The phone has no side margin for a legend column, so each price tag sits beside its
         end point. Placement is measured, not guessed: the tag tries a short list of offsets
         and keeps the first whose box clears both lines, both end marks, the axis dates, the
         100 guide and the edge of the chart box. */
      var segs = [], soft = [];
      [ST.gi, ST.fi].forEach(function (vals) {
        for (var i = 1; i < vals.length; i++) segs.push([X(i - 1), Y(vals[i - 1]), X(i), Y(vals[i])]);
      });
      soft.push([padL, Y(100), W - padR, Y(100)]);

      function boxOf(node) {
        var b = node.getBBox();
        return { x1: b.x - 6, y1: b.y - 6, x2: b.x + b.width + 6, y2: b.y + b.height + 6 };
      }
      function hitsSeg(s, r) {
        var x0 = s[0], y0 = s[1], dx = s[2] - x0, dy = s[3] - y0, t0 = 0, t1 = 1;
        var P = [-dx, dx, -dy, dy], Q = [x0 - r.x1, r.x2 - x0, y0 - r.y1, r.y2 - y0];
        for (var i = 0; i < 4; i++) {
          if (!P[i]) { if (Q[i] < 0) return false; continue; }
          var t = Q[i] / P[i];
          if (P[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
          else { if (t < t0) return false; if (t < t1) t1 = t; }
        }
        return true;
      }
      function over(a, b) { return a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1; }
      function clearOf(r, list) {
        for (var i = 0; i < list.length; i++) if (hitsSeg(list[i], r)) return false;
        return true;
      }
      var fixed = [boxOf(startTxt), boxOf(endTxt),
        { x1: gx - 6, y1: gy - 6, x2: gx + 6, y2: gy + 6 },
        { x1: gx - 6, y1: fy - 6, x2: gx + 6, y2: fy + 6 }];
      function tag(x0, y0, text, colour, taken) {
        var offs = [[-8, -12, 'end'], [-8, 18, 'end'], [-8, -24, 'end'], [-8, 30, 'end'],
          [-8, -36, 'end'], [-8, 42, 'end'], [-8, -48, 'end'], [-8, 54, 'end'],
          [-14, -18, 'end'], [-14, 24, 'end'], [-14, -30, 'end'], [-14, 36, 'end'],
          [-14, -42, 'end'], [-14, 48, 'end'], [10, 4, 'start']];
        for (var pass = 0; pass < 2; pass++) {
          for (var i = 0; i < offs.length; i++) {
            var t = el('text', {
              x: (x0 + offs[i][0]).toFixed(1), y: (y0 + offs[i][1]).toFixed(1),
              'text-anchor': offs[i][2], fill: colour, 'font-size': 10, 'font-family': mono,
              'class': 'cmptag', stroke: '#08080A', 'stroke-width': 3.5, 'paint-order': 'stroke'
            }, text);
            svgEl.appendChild(t);
            var r = boxOf(t);
            var ok = r.x1 > 1 && r.y1 > 1 && r.x2 < W - 1 && r.y2 < H - 1 && clearOf(r, segs);
            for (var k = 0; ok && k < fixed.length; k++) if (over(r, fixed[k])) ok = false;
            for (k = 0; ok && k < taken.length; k++) if (over(r, taken[k])) ok = false;
            if (ok && !pass) ok = clearOf(r, soft);
            if (ok) { taken.push(r); return; }
            svgEl.removeChild(t);
          }
        }
        /* nothing fits: keep the old spot rather than drop the price */
        var f = el('text', {
          x: (x0 - 8).toFixed(1), y: (y0 + 16).toFixed(1), 'text-anchor': 'end', fill: colour,
          'font-size': 10, 'font-family': mono, 'class': 'cmptag',
          stroke: '#08080A', 'stroke-width': 3.5, 'paint-order': 'stroke'
        }, text);
        svgEl.appendChild(f);
        taken.push(boxOf(f));
      }
      var taken = [];
      tag(gx, gy, goldPrice, '#C9A227', taken);
      tag(gx, fy, usdPrice, 'rgba(244,237,221,.85)', taken);
    } else {
      /* one right edge for both languages, so the two versions frame identically.
         text-anchor resolves against the SVG's own direction, so 'end' is the right
         edge in both languages here. */
      var edge = W - 14, anc = 'end';
      endLabel(edge, gy - 2, goldName, goldPrice, '#C9A227', anc);
      endLabel(edge, fy - 2, usdName, usdPrice, '#F4EDDD', anc);
    }

    /* The first paint runs before the browser has laid the chart out at its final width, so
       text boxes measured there can be stale. One more paint on the next frame puts the
       price tags in place against the settled layout. */
    if (!ST.repaintOnce) {
      ST.repaintOnce = 1;
      requestAnimationFrame(function () { ST.repaintOnce = 0; if (ST.rows) draw(); });
    }

  }

  /* the sentence breaks at its own seam, one clause per line at phone width, so no figure is
     ever left alone and no verb is ever cut from its number */
  function sentenceParts() {
    var ar = isAr(), n = ST.gi.length;
    var gp = ST.gi[n - 1] - 100, fp = ST.fi[n - 1] - 100;
    var g = pctRun(Math.abs(gp).toFixed(1)), f = pctRun(Math.abs(fp).toFixed(1));
    var usdUp = fp >= 0, goldUp = gp >= 0;
    if (ar) {
      return [
        { t: (usdUp ? 'ارتفع' : 'انخفض') + ' الدولار ' + f + '،', nw: true },
        { t: ' ' },
        { t: (goldUp ? 'ارتفع' : 'انخفض') + ' الذهب بالجنيه ' + g + ' في الفترة نفسها.', nw: true }
      ];
    }
    return [
      { t: 'The dollar ' + (usdUp ? 'rose' : 'fell') + ' ' + f + '.', nw: true },
      { t: ' ' },
      { t: 'Gold in pounds ' + (goldUp ? 'rose' : 'fell') + ' ' + g + '.', nw: true }
    ];
  }

  function table() {
    var ar = isAr(), n = ST.gi.length, a = ST.rows[0], b = ST.rows[n - 1];
    tabEl.textContent = '';
    [
      { name: ar ? 'الذهب بالجنيه' : 'Gold in pounds', from: num(a.gold, 0), to: num(b.gold, 0), p: ST.gi[n - 1] - 100, gold: true },
      { name: ar ? 'الدولار' : 'The dollar', from: num(a.fx, 2), to: num(b.fx, 2), p: ST.fi[n - 1] - 100, gold: false }
    ].forEach(function (r) {
      var row = document.createElement('div');
      row.className = 'cmprow';
      var nm = document.createElement('span');
      nm.className = 'n';
      nm.textContent = r.name;
      var nums = document.createElement('span');
      nums.className = 'nums';
      var from = document.createElement('span');
      from.textContent = r.from;
      var arrow = document.createElement('span');
      arrow.className = 'arrow';
      arrow.textContent = '\u2192';
      var to = document.createElement('span');
      to.textContent = r.to;
      nums.appendChild(from); nums.appendChild(arrow); nums.appendChild(to);
      var p = document.createElement('span');
      p.className = 'p';
      p.textContent = pct(r.p);
      row.appendChild(nm); row.appendChild(nums); row.appendChild(p);
      tabEl.appendChild(row);
    });
  }

  function meta() {
    var ar = isAr(), n = ST.gi.length;
    /* the newest point is dated and timed on the market's own clock: both fields come from
       the same instant, so the date and the clock can never disagree */
    var stamp = ST.liveAt ? nyStamp(ST.liveAt) : null;
    var tail = ST.liveAt
      ? (ar ? 'آخر نقطة ' + stamp.date + ' · قراءة مباشرة ' + stamp.time + ' بتوقيت نيويورك'
            : 'newest point ' + stamp.date + ' · live reading ' + stamp.time + ' New York')
      : (ar ? 'آخر إغلاق ' + dateTxt(ST.end) + ' · من الأرشيف'
            : 'newest close ' + dateTxt(ST.end) + ' · from the archive');
    /* each segment carries its own separator, so a line break can never strand a dot */
    function unit(txt) {
      var sp = document.createElement('span');
      sp.className = 'nw';
      sp.textContent = txt;
      return sp;
    }
    /* phone width: every segment is its own line and no separator sits between lines, so
       none can open or close a line. Separators survive only inside a segment, where a
       break can never reach them. */
    function lineEl2(txt) {
      var sp = document.createElement('span');
      sp.className = 'nw nwl';
      sp.textContent = txt;
      return sp;
    }
    var narrow = metaEl.clientWidth > 0 && metaEl.clientWidth < 640;
    /* a plain space before each unit is the only place a line may break, so a separator is
       never left alone at a line end and a unit is never split */
    var rangeTxt = ar
      ? 'إغلاقات يومية من ' + dateTxt(ST.start) + ' إلى ' + dateTxt(ST.end)
      : 'Daily closes, ' + dateTxt(ST.start) + ' to ' + dateTxt(ST.end);
    var countTxt = (ar ? n + '\u00A0قراءة' : n + '\u00A0readings');
    var rateTxt = ar
      ? 'الذهب بالجنيه = سعر الأونصة بالدولار × سعر الدولار'
      : 'gold in pounds = gold in dollars × the dollar rate';
    metaEl.textContent = '';
    if (narrow) {
      /* one phrase per line; a separator lives only inside a phrase */
      metaEl.appendChild(lineEl2(rangeTxt + ' ·\u00A0' + countTxt));
      metaEl.appendChild(lineEl2(rateTxt));
      metaEl.appendChild(lineEl2(ST.liveAt
        ? (ar ? 'آخر نقطة ' + stamp.date + ' ·\u00A0قراءة مباشرة ' + stamp.time + ' بتوقيت نيويورك'
              : 'newest point ' + stamp.date + ' ·\u00A0live reading ' + stamp.time + ' New York')
        : (ar ? 'آخر إغلاق ' + dateTxt(ST.end) + ' ·\u00A0من الأرشيف'
              : 'newest close ' + dateTxt(ST.end) + ' ·\u00A0from the archive')));
    } else {
      /* one line: a plain space before each unit is the only place a line may break */
      metaEl.appendChild(document.createTextNode(rangeTxt));
      metaEl.appendChild(document.createTextNode(' '));
      metaEl.appendChild(unit('·\u00A0' + countTxt));
      metaEl.appendChild(document.createTextNode(' '));
      metaEl.appendChild(unit('·\u00A0' + rateTxt));
      metaEl.appendChild(document.createTextNode(' '));
      metaEl.appendChild(unit('·\u00A0' + tail));
    }

    /* only when the recorded closes have stopped keeping up: more than one weekday behind */
    if (staleEl) {
      var behind = ST.lastClose ? businessDaysSince(ST.lastClose, todayCairo()) : 0;
      if (behind > 1) {
        staleEl.textContent = ar
          ? 'آخر إغلاق مسجل: ' + dateTxt(ST.lastClose) + '، وهو أحدث ما هو متاح.'
          : 'Newest recorded close: ' + dateTxt(ST.lastClose) + ', the latest available.';
        staleEl.hidden = false;
      } else {
        staleEl.textContent = '';
        staleEl.hidden = true;
      }
    }
  }

  function paint() {
    draw();
    lineEl.textContent = '';
    sentenceParts().forEach(function (p) {
      if (!p.nw) { lineEl.appendChild(document.createTextNode(p.t)); return; }
      var sp = document.createElement('span');
      sp.className = 'nw';
      sp.textContent = p.t;
      lineEl.appendChild(sp);
    });
    table(); meta();
  }

  function fail() {
    host.style.display = 'none';
    tabEl.textContent = '';
    metaEl.textContent = '';
    lineEl.textContent = isAr()
      ? 'لا يتوفر السجل اليومي للرسم حاليًا.'
      : 'The chart could not get the daily history just now.';
  }

  var started = false;
  function start() {
    if (started) return;
    started = true;
    /* a page can pin the three source payloads for a reproducible render
       (window.MF_CMP_SNAPSHOT before this module loads); the live site never sets it */
    var snap = window.MF_CMP_SNAPSHOT;
    if (snap && snap.spot && snap.fx) {
      try { build(snap.spot, snap.fx, snap.live || null); paint(); } catch (e) { fail(); }
      return;
    }
    Promise.all([
      get(SPOT_URL, 15000),
      get(FX_URL + isoDay(Date.now() - 96 * DAY), 20000),
      get(LIVE_URL, 8000).catch(function () { return null; })
    ]).then(function (r) {
      build(r[0], r[1], r[2]);
      paint();
    }).catch(fail);
  }

  document.addEventListener('mf:lang', function () { if (ST.rows) paint(); });
  var rt = 0;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (ST.rows) draw(); }, 140);
  }, { passive: true });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
