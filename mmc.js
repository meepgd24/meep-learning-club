(function () {
  var R = function (a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; };
  var P = function (a) { return a[R(0, a.length - 1)]; };
  var NAMES = ['Maya','Leo','Priya','Sam','Noah','Zara','Mateo','Ava','Jin','Omar','Chloe','Ben','Luca','Nia','Ethan','Sofia','Kai','Hana','Diego','Ruby','Amara','Theo','Isla','Raj','Elena','Felix','Tara','Gabe'];
  var THINGS = [['apple','apples'],['sticker','stickers'],['marble','marbles'],['cookie','cookies'],['book','books'],['pencil','pencils'],['shell','shells'],['balloon','balloons'],['toy car','toy cars'],['trading card','trading cards'],['bead','beads'],['flower','flowers'],['button','buttons'],['crayon','crayons'],['coin','coins'],['seashell','seashells'],['paper star','paper stars'],['grape','grapes']];
  var PLACES = ['at the park','in the classroom','at the farmers market','on a rainy afternoon','at the library','after school','at the beach','during art class','at the bake sale','on a camping trip','at the science fair','in the garden'];
  var EM = ['\uD83C\uDF4E','\u2B50','\uD83D\uDC1F','\uD83C\uDF3C','\uD83C\uDF88','\uD83D\uDC1E','\uD83C\uDF6A','\uD83D\uDC22'];
  function two() { var a = P(NAMES), b; do { b = P(NAMES); } while (b === a); return [a, b]; }
  function pl(n, t) { return n === 1 ? t[0] : t[1]; }
  function fix(x, d) { d = d == null ? 2 : d; var m = Math.pow(10, d); return Math.round(x * m) / m; }
  function money(x) { return '$' + x.toFixed(2); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); return b ? gcd(b, a % b) : a; }
  function frac(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; var nn = n / g, dd = d / g; return { v: n / d, show: dd === 1 ? String(nn) : nn + '/' + dd }; }
  function num(n) { return n.toLocaleString('en-US'); }
  function sg(n) { return n < 0 ? '\u2212' + Math.abs(n) : String(n); }
  function term(c, v, first) { var s = c < 0 ? '\u2212 ' : (first ? '' : '+ '); var a = Math.abs(c); return s + (a === 1 && v ? '' : a) + v; }
  function lin(a, b) { var s = term(a, 'x', true); if (b) s += ' ' + (b < 0 ? '\u2212 ' : '+ ') + Math.abs(b); return s; }

  var K = {};
  K.count = function (p) { var e = P(EM), a = R(1, p.max); var s = []; for (var i = 0; i < a; i++) s.push(e); return { q: 'Count the pictures. How many are there?\n' + s.join(' '), v: a }; };
  K.add = function (p) {
    var nm = two(), n = nm[0], m = nm[1], t = P(THINGS), w = P(PLACES), s = p.step || 1, cap = p.cap || 1e9;
    var a = R(p.lo, Math.min(p.hi, cap - p.lo)), b = p.same ? a : R(p.lo, Math.min(p.hi, cap - a));
    var A = a * s, B = b * s, T = t[1];
    var qs = [
      n + ' has ' + A + ' ' + pl(A, t) + '. ' + m + ' gives ' + n + ' ' + B + ' more. How many ' + T + ' does ' + n + ' have now?',
      'There are ' + A + ' ' + T + ' in a basket ' + w + ', and ' + B + ' more are added. How many ' + T + ' are in the basket now?',
      n + ' found ' + A + ' ' + T + ' ' + w + '. Later, ' + n + ' found ' + B + ' more. How many ' + T + ' did ' + n + ' find altogether?',
      n + ' and ' + m + ' are collecting ' + T + '. ' + n + ' has ' + A + ' and ' + m + ' has ' + B + '. How many do they have together?'
    ];
    return { q: P(qs), v: A + B };
  };
  K.sub = function (p) {
    var nm = two(), n = nm[0], m = nm[1], t = P(THINGS), w = P(PLACES), s = p.step || 1, T = t[1];
    var a = R(p.lo + 1, p.hi), b = R(p.lo, a - 1), A = a * s, B = b * s;
    var qs = [
      n + ' had ' + A + ' ' + T + '. ' + n + ' gave ' + B + ' to ' + m + '. How many ' + T + ' does ' + n + ' have left?',
      'There were ' + A + ' ' + T + ' ' + w + '. Then ' + B + ' of them were taken away. How many ' + T + ' are left?',
      n + ' started with ' + A + ' ' + T + ' and lost ' + B + ' ' + w + '. How many ' + T + ' are left?',
      m + ' has ' + A + ' ' + T + ' and ' + n + ' has ' + B + '. How many more ' + T + ' does ' + m + ' have than ' + n + '?'
    ];
    return { q: P(qs), v: A - B };
  };
  K.after = function (p) {
    var x = R(p.lo, p.hi), mode = P(p.modes);
    var q = mode === 'next' ? 'What number comes right after ' + x + '?' : mode === 'prev' ? 'What number comes right before ' + x + '?' : mode === 'more' ? 'What is one more than ' + x + '?' : 'What is one less than ' + x + '?';
    return { q: q, v: (mode === 'next' || mode === 'more') ? x + 1 : x - 1 };
  };
  K.tenmake = function () { var nm = two(), n = nm[0], t = P(THINGS), a = R(1, 9); return { q: n + ' has ' + a + ' ' + pl(a, t) + ' and wants to have 10. How many more does ' + n + ' need?', v: 10 - a }; };
  K.teen = function () { var b = R(1, 9); return { q: 'What number is made of 10 and ' + b + ' more?', v: 10 + b }; };
  K.shapes = function () { var s = P([['triangle', 3], ['square', 4], ['rectangle', 4], ['pentagon', 5], ['hexagon', 6], ['octagon', 8]]); return { q: P(['How many sides does a ' + s[0] + ' have?', 'How many corners does a ' + s[0] + ' have?']), v: s[1] }; };
  K.skip = function (p) { var st = P(p.steps), a = st * R(0, 4); return { q: 'Count by ' + st + 's. What number comes next?\n' + (a + st) + ', ' + (a + 2 * st) + ', ' + (a + 3 * st) + ', ___', v: a + 4 * st }; };
  K.compare = function (p) {
    var nm = two(), n = nm[0], m = nm[1], t = P(THINGS), a = R(p.lo, p.hi), b; do { b = R(p.lo, p.hi); } while (b === a);
    return { q: n + ' has ' + num(a) + ' ' + t[1] + ' and ' + m + ' has ' + num(b) + ' ' + t[1] + '. Type the larger number.', v: Math.max(a, b) };
  };
  K.missing = function (p) {
    var nm = two(), n = nm[0], t = P(THINGS), tot = R(p.lo + 2, p.hi), a = R(p.lo, tot - 1);
    return { q: n + ' has ' + a + ' ' + pl(a, t) + ' and wants ' + tot + '. How many more ' + t[1] + ' does ' + n + ' need?', v: tot - a };
  };
  K.mult = function (p) {
    var nm = two(), n = nm[0], t = P(THINGS), a = R(p.a[0], p.a[1]), b = R(p.b[0], p.b[1]) * (p.tens ? 10 : 1);
    var qs = [
      n + ' puts ' + b + ' ' + t[1] + ' in each of ' + a + ' bags. How many ' + t[1] + ' are there in all?',
      'A classroom has ' + a + ' tables, and ' + b + ' ' + t[1] + ' sit on each table. How many ' + t[1] + ' are on the tables?',
      'Each box holds ' + b + ' ' + t[1] + '. ' + n + ' has ' + a + ' boxes. How many ' + t[1] + ' does ' + n + ' have?',
      n + ' makes ' + a + ' rows with ' + b + ' ' + t[1] + ' in every row. How many ' + t[1] + ' is that?'
    ];
    return { q: P(qs), v: a * b };
  };
  K.div = function (p) {
    var nm = two(), n = nm[0], m = nm[1], t = P(THINGS), d = R(2, p.d), q = R(p.qlo || 2, p.q), tot = d * q;
    var qs = [
      n + ' shares ' + tot + ' ' + t[1] + ' equally among ' + d + ' friends. How many does each friend get?',
      tot + ' ' + t[1] + ' are packed equally into ' + d + ' boxes. How many ' + t[1] + ' go in each box?',
      n + ' and ' + m + ' have ' + tot + ' ' + t[1] + ' to put into bags of ' + q + '. How many bags will they fill?'
    ];
    var i = R(0, 2); return { q: qs[i], v: i === 2 ? d : q };
  };
  K.place = function (p) {
    var d = p.d, x = R(Math.pow(10, d - 1), Math.pow(10, d) - 1), pos = R(0, d - 1), names = ['ones', 'tens', 'hundreds', 'thousands', 'ten-thousands'];
    return { q: 'In the number ' + num(x) + ', what digit is in the ' + names[pos] + ' place?', v: Math.floor(x / Math.pow(10, pos)) % 10 };
  };
  K.round = function (p) { var x = R(p.lo, p.hi); return { q: 'Round ' + num(x) + ' to the nearest ' + num(p.to) + '.', v: Math.round(x / p.to) * p.to }; };
  K.time = function () {
    var nm = two(), n = nm[0], h = R(1, 10), m = P([0, 15, 30, 45]), dur = P([15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 75, 90]), e = h * 60 + m + dur;
    var f = function (t) { var hh = Math.floor(t / 60) % 12 || 12, mm = t % 60; return hh + ':' + (mm < 10 ? '0' : '') + mm; };
    return { q: n + ' starts a project at ' + f(h * 60 + m) + ' and finishes at ' + f(e) + '. How many minutes did it take?', v: dur };
  };
  K.coins = function (p) {
    var nm = two(), n = nm[0], parts = [], tot = 0, C = [['quarter', 25, p.big ? 3 : 0], ['dime', 10, 4], ['nickel', 5, 4], ['penny', 1, 5]];
    C.forEach(function (c) { var k = R(0, c[2]); if (k) { parts.push(k + ' ' + (k === 1 ? c[0] : (c[0] === 'penny' ? 'pennies' : c[0] + 's'))); tot += k * c[1]; } });
    if (!parts.length) { parts.push('1 dime'); tot = 10; }
    return { q: n + ' has ' + parts.join(', ').replace(/, ([^,]*)$/, ' and $1') + '. How many cents is that in all?', v: tot };
  };
  K.fracSet = function (p) {
    var nm = two(), n = nm[0], m = nm[1], t = P(THINGS), d = P([2, 3, 4, 5, 10]), k = R(2, 8), tot = d * k, nu = p.one ? 1 : R(1, d - 1);
    return { q: n + ' has ' + tot + ' ' + t[1] + ' and gives ' + nu + '/' + d + ' of them to ' + m + '. How many ' + t[1] + ' does ' + n + ' give away?', v: k * nu };
  };
  K.fracAdd = function (p) {
    var nm = two(), n = nm[0], m = nm[1], d1, d2, a, b, sub = p.sub, r;
    if (p.unlike) { d1 = P([2, 3, 4, 5, 6]); do { d2 = P([2, 3, 4, 5, 6]); } while (d2 === d1); a = R(1, d1 - 1); b = R(1, d2 - 1); }
    else { d1 = d2 = R(3, 12); a = R(1, d1 - 2); b = R(1, d1 - 1 - a); if (sub) { a = R(2, d1 - 1); b = R(1, a - 1); } }
    if (sub && p.unlike && a / d1 <= b / d2) { var ta = a, td = d1; a = b; d1 = d2; b = ta; d2 = td; }
    r = frac(sub ? a * d2 - b * d1 : a * d2 + b * d1, d1 * d2);
    var q = sub ? n + ' has ' + a + '/' + d1 + ' of a ribbon and uses ' + b + '/' + d2 + ' of a ribbon. How much ribbon is left? (Answer as a fraction like 3/4.)' : n + ' ate ' + a + '/' + d1 + ' of a pizza and ' + m + ' ate ' + b + '/' + d2 + ' of a pizza. How much pizza did they eat together? (Answer as a fraction like 3/4.)';
    return { q: q, v: r.v, show: r.show };
  };
  K.fracMul = function (p) {
    var nm = two(), n = nm[0], a = R(1, 5), b = R(a + 1, 8), c, d, r, q;
    if (p.div) { c = R(1, 4); d = R(c + 1, 6); r = frac(a * d, b * c); q = n + ' has ' + a + '/' + b + ' of a cup of juice and pours ' + c + '/' + d + ' of a cup into each glass. How many glasses can ' + n + ' fill? (Answer as a fraction like 3/4.)'; }
    else if (p.whole) { c = R(2, 9); r = frac(a * c, b); q = 'A recipe needs ' + a + '/' + b + ' cup of flour. ' + n + ' makes ' + c + ' batches. How many cups of flour does ' + n + ' need? (Answer as a fraction like 3/4, or a whole number.)'; }
    else { c = R(1, 5); d = R(c + 1, 8); r = frac(a * c, b * d); q = n + ' has ' + a + '/' + b + ' of a bag of rice and uses ' + c + '/' + d + ' of what is there. How much of a whole bag was used? (Answer as a fraction like 3/4.)'; }
    return { q: q, v: r.v, show: r.show };
  };
  K.dec = function (p) {
    var nm = two(), n = nm[0], m = nm[1], t = P(THINGS), a, b, v, q;
    if (p.op === 'add') { a = R(100, p.max * 100) / 100; b = R(100, p.max * 100) / 100; v = fix(a + b); q = n + ' buys a ' + t[0] + ' for ' + money(a) + ' and a notebook for ' + money(b) + '. How much does ' + n + ' spend in all?'; }
    else if (p.op === 'sub') { a = R(500, p.max * 100) / 100; b = R(100, Math.floor(a * 100) - 50) / 100; v = fix(a - b); q = n + ' pays with ' + money(a) + ' for something that costs ' + money(b) + '. How much change should ' + n + ' get?'; }
    else if (p.op === 'mul') { a = R(2, 9); b = R(50, 499) / 100; v = fix(a * b); q = n + ' buys ' + a + ' ' + t[1] + ' that cost ' + money(b) + ' each. What is the total cost?'; }
    else { b = R(25, 500) / 100; a = R(2, 9); v = b; q = m + ' pays ' + money(fix(a * b)) + ' for ' + a + ' identical ' + t[1] + '. How much does one cost?'; }
    return { q: q, v: v, show: money(v) };
  };
  K.percent = function (p) {
    var nm = two(), n = nm[0], pc = P(p.pcts), base = 20 * R(1, 12), mode = P(p.modes), v, q;
    if (mode === 'of') { v = pc * base / 100; q = 'What is ' + pc + '% of ' + base + '?'; return { q: q, v: v }; }
    if (mode === 'save') { v = pc * base / 100; q = 'A jacket costs $' + base + ' and is ' + pc + '% off. How many dollars does ' + n + ' save?'; return { q: q, v: v, show: '$' + v }; }
    if (mode === 'sale') { v = base - pc * base / 100; q = 'A backpack costs $' + base + ' and is on sale for ' + pc + '% off. What is the sale price?'; return { q: q, v: v, show: '$' + v }; }
    v = pc * base / 100; q = n + ' wants to leave a ' + pc + '% tip on a $' + base + ' meal. How many dollars is the tip?'; return { q: q, v: v, show: '$' + v };
  };
  K.ratio = function (p) {
    var nm = two(), n = nm[0], t = P(THINGS), mode = P(p.modes), u, q, k, a, b;
    if (mode === 'rate') { u = R(2, 9); q = R(2, 6); k = R(q + 1, 12); return { q: q + ' ' + t[1] + ' cost $' + (u * q) + ' at the shop. At the same rate, how many dollars do ' + k + ' ' + t[1] + ' cost?', v: u * k, show: '$' + (u * k) }; }
    if (mode === 'speed') { u = R(3, 12); q = R(2, 5); k = R(q + 1, 9); return { q: n + ' bikes ' + (u * q) + ' miles in ' + q + ' hours at a steady pace. How many miles can ' + n + ' bike in ' + k + ' hours?', v: u * k }; }
    a = R(1, 5); do { b = R(1, 6); } while (a === b); k = R(2, 8);
    return { q: 'A paint mix uses ' + a + ' parts blue to ' + b + ' parts yellow. If ' + n + ' uses ' + (a * k) + ' cups of blue, how many cups of yellow are needed?', v: b * k };
  };
  K.rect = function (p) {
    var nm = two(), n = nm[0], l = R(p.lo, p.hi), w = R(p.lo, p.hi), mode = P(p.modes);
    if (mode === 'p') return { q: n + ' walks around the edge of a rectangular garden that is ' + l + ' m long and ' + w + ' m wide. How many meters does ' + n + ' walk?', v: 2 * (l + w) };
    return { q: n + ' covers a rectangular table that is ' + l + ' ft long and ' + w + ' ft wide with paper. How many square feet of paper are needed?', v: l * w };
  };
  K.tri = function (p) { var b = 2 * R(p.lo, p.hi), h = R(p.lo, p.hi); return { q: 'A triangular sail has a base of ' + b + ' m and a height of ' + h + ' m. What is its area in square meters?', v: b * h / 2 }; };
  K.vol = function (p) {
    var l = R(p.lo, p.hi), w = R(p.lo, p.hi), h = R(p.lo, p.hi);
    if (p.cyl) { var r = R(2, 6); return { q: 'A cylinder-shaped can has a radius of ' + r + ' cm and a height of ' + h + ' cm. What is its volume? Use 3.14 for pi.', v: fix(3.14 * r * r * h) }; }
    return { q: 'A box is ' + l + ' cm long, ' + w + ' cm wide and ' + h + ' cm tall. What is its volume in cubic centimeters?', v: l * w * h };
  };
  K.circle = function () {
    var r = R(2, 10), mode = P(['a', 'c']);
    return mode === 'a' ? { q: 'A round rug has a radius of ' + r + ' ft. What is its area in square feet? Use 3.14 for pi.', v: fix(3.14 * r * r) } : { q: 'A round pond has a radius of ' + r + ' m. What is the distance around it in meters? Use 3.14 for pi.', v: fix(2 * 3.14 * r) };
  };
  K.angle = function (p) {
    var a = R(20, 80), b = R(20, 80), mode = P(p.modes);
    if (mode === 'tri') return { q: 'Two angles of a triangle measure ' + a + '\u00B0 and ' + b + '\u00B0. What is the third angle in degrees?', v: 180 - a - b };
    if (mode === 'sup') return { q: 'Two angles on a straight line are supplementary. One is ' + (a + 40) + '\u00B0. What is the other, in degrees?', v: 140 - a };
    return { q: 'Two angles are complementary. One measures ' + a + '\u00B0. What does the other measure, in degrees?', v: 90 - a };
  };
  K.intAdd = function (p) {
    var a = R(-p.max, p.max), b = R(-p.max, p.max); if (!a) a = 3; if (!b) b = -4;
    if (Math.random() < 0.5) { var nm = two(); return { q: 'At dawn the temperature was ' + sg(a) + '\u00B0C. By noon it changed by ' + sg(b) + '\u00B0C. What was the temperature at noon?', v: a + b }; }
    return Math.random() < 0.5 ? { q: 'What is ' + sg(a) + ' + (' + sg(b) + ')?', v: a + b } : { q: 'What is ' + sg(a) + ' \u2212 (' + sg(b) + ')?', v: a - b };
  };
  K.intMul = function (p) {
    var a = R(-p.max, p.max) || 2, b = R(-p.max, p.max) || -3;
    if (Math.random() < 0.5) return { q: 'What is ' + sg(a) + ' \u00D7 (' + sg(b) + ')?', v: a * b };
    var c = R(2, p.max) * (Math.random() < 0.5 ? -1 : 1), d = R(2, 9) * (Math.random() < 0.5 ? -1 : 1);
    return { q: 'What is ' + sg(c * d) + ' \u00F7 (' + sg(d) + ')?', v: c };
  };
  K.order = function (p) {
    var a = R(2, 9), b = R(2, 9), c = R(2, 9), d = R(2, 9), o = P([
      [a + ' + ' + b + ' \u00D7 ' + c, a + b * c], ['(' + a + ' + ' + b + ') \u00D7 ' + c, (a + b) * c], [(a * b) + ' \u00F7 ' + b + ' + ' + c, a + c],
      [a + ' \u00D7 ' + b + ' \u2212 ' + c + ' \u00D7 ' + d, a * b - c * d], [(a + 10) + ' \u2212 ' + b + ' \u00D7 ' + c + ' + ' + d, a + 10 - b * c + d]
    ].concat(p.exp ? [[a + ' + ' + b + '\u00B2', a + b * b], ['(' + a + ' + ' + b + ')\u00B2 \u2212 ' + c, (a + b) * (a + b) - c]] : []));
    return { q: 'Evaluate: ' + o[0], v: o[1] };
  };
  K.evalx = function () {
    var nm = two(), n = nm[0], a = R(2, 9), b = R(1, 20), k = R(2, 10);
    return Math.random() < 0.5 ? { q: 'If x = ' + k + ', what is ' + a + 'x + ' + b + '?', v: a * k + b } : { q: 'A taxi charges $' + b + ' to start plus $' + a + ' for each mile. How many dollars does a ' + k + '-mile ride cost?', v: a * k + b, show: '$' + (a * k + b) };
  };
  K.eq1 = function () {
    var nm = two(), n = nm[0], a = R(2, 12), x = R(2, 12), m = P(['add', 'sub', 'mul']);
    if (m === 'add') return { q: n + ' is thinking of a number. When ' + n + ' adds ' + a + ', the result is ' + (x + a) + '. What is the number?', v: x };
    if (m === 'sub') return { q: n + ' is thinking of a number. When ' + n + ' subtracts ' + a + ', the result is ' + (x - a) + '. What is the number?', v: x };
    return { q: 'Solve for x: ' + a + 'x = ' + (a * x), v: x };
  };
  K.eq2 = function () {
    var nm = two(), n = nm[0], a = R(2, 9), b = R(1, 20), x = R(1, 12), c = a * x + b;
    return Math.random() < 0.5 ? { q: 'Solve for x: ' + a + 'x + ' + b + ' = ' + c, v: x } : { q: n + ' saves $' + b + ' to begin with and then $' + a + ' each week. After some weeks ' + n + ' has $' + c + '. How many weeks have passed?', v: x };
  };
  K.eqVar = function () {
    var a = R(3, 9), c = R(1, a - 1), x = R(1, 10), b = R(1, 20), d = b + (a - c) * x;
    return { q: 'Solve for x: ' + a + 'x + ' + b + ' = ' + c + 'x + ' + d, v: x };
  };
  K.exp = function (p) { var a = R(2, p.a), b = R(2, p.b); return { q: 'What is ' + a + (b === 2 ? '\u00B2' : b === 3 ? '\u00B3' : '^' + b) + '?', v: Math.pow(a, b) }; };
  K.expNeg = function () { var a = R(2, 5), b = R(2, 3), r = frac(1, Math.pow(a, b)); return { q: 'What is ' + a + '^(\u2212' + b + ')? (Answer as a fraction like 1/8.)', v: r.v, show: r.show }; };
  K.sqrt = function (p) { var k = R(2, p.max); return Math.random() < 0.6 ? { q: 'What is the square root of ' + (k * k) + '?', v: k } : { q: 'A square tile has an area of ' + (k * k) + ' square inches. How long is one side, in inches?', v: k }; };
  K.pyth = function () {
    var T = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15], [7, 24, 25], [20, 21, 29]]), hyp = Math.random() < 0.5;
    return hyp ? { q: 'A ladder leans against a wall. Its foot is ' + T[0] + ' ft from the wall and it reaches ' + T[1] + ' ft up. How long is the ladder, in feet?', v: T[2] } : { q: 'A right triangle has a hypotenuse of ' + T[2] + ' and one leg of ' + T[0] + '. How long is the other leg?', v: T[1] };
  };
  K.slope = function () {
    var x1 = R(-5, 4), y1 = R(-6, 6), dx = R(1, 5), dy = R(-8, 8), r = frac(dy, dx);
    return { q: 'What is the slope of the line through (' + x1 + ', ' + y1 + ') and (' + (x1 + dx) + ', ' + (y1 + dy) + ')? (Use a fraction like 3/2 if needed.)', v: r.v, show: r.show };
  };
  K.yAt = function () { var m = R(-5, 6) || 2, b = R(-8, 8), x = R(-4, 6); return { q: 'For the line y = ' + (m === 1 ? '' : m === -1 ? '\u2212' : m) + 'x ' + (b < 0 ? '\u2212 ' : '+ ') + Math.abs(b) + ', what is y when x = ' + x + '?', v: m * x + b }; };
  K.stats = function (p) {
    var mode = P(p.modes), n = P([5, 7]), nm = two(), L = [], i;
    for (i = 0; i < n; i++) L.push(R(2, 20));
    if (mode === 'mean') { var s = L.reduce(function (a, b) { return a + b; }, 0), r = s % n; L[0] += (n - r) % n; s = L.reduce(function (a, b) { return a + b; }, 0); return { q: nm[0] + ' scored these points in ' + n + ' games: ' + L.join(', ') + '. What is the mean (average) score?', v: s / n }; }
    if (mode === 'median') { var S = L.slice().sort(function (a, b) { return a - b; }); return { q: 'Find the median of these numbers: ' + L.join(', ') + '.', v: S[(n - 1) / 2] }; }
    if (mode === 'range') return { q: nm[0] + ' recorded daily temperatures: ' + L.join(', ') + '. What is the range?', v: Math.max.apply(null, L) - Math.min.apply(null, L) };
    var md = R(2, 20); L = [md, md, md]; while (L.length < n) { var z = R(2, 20); if (z !== md) L.push(z); } L.sort(function () { return Math.random() - 0.5; });
    return { q: 'Find the mode of these numbers: ' + L.join(', ') + '.', v: md };
  };
  K.prob = function (p) {
    var nm = two(), n = nm[0];
    if (p.two) { var s1 = P([2, 4, 6]), k1 = R(1, s1 - 1), s2 = P([2, 3, 5]), k2 = R(1, s2 - 1), r = frac(k1 * k2, s1 * s2); return { q: n + ' spins two fair spinners. The first has ' + s1 + ' equal sections with ' + k1 + ' shaded. The second has ' + s2 + ' equal sections with ' + k2 + ' shaded. What is the chance that both land on shaded? (Answer as a fraction.)', v: r.v, show: r.show }; }
    var a = R(1, 8), b = R(1, 8), c = R(0, 6), f = frac(a, a + b + c);
    return { q: n + ' has a bag with ' + a + ' red, ' + b + ' blue and ' + c + ' green marbles. ' + n + ' picks one without looking. What is the chance it is red? (Answer as a fraction like 1/4.)', v: f.v, show: f.show };
  };
  K.system = function () { var x = R(4, 12), y = R(1, x - 1); return { q: 'Two numbers add up to ' + (x + y) + ' and their difference is ' + (x - y) + '. What is the larger number?', v: x }; };
  K.quad = function () {
    var r1 = R(-7, 3), r2 = R(r1 + 1, 8), b = -(r1 + r2), c = r1 * r2, s = 'x\u00B2' + (b ? (b < 0 ? ' \u2212 ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x' : '') + (c ? (c < 0 ? ' \u2212 ' : ' + ') + Math.abs(c) : '');
    return { q: 'Solve ' + s + ' = 0. What is the larger solution?', v: r2 };
  };
  K.log = function () { var b = P([2, 3, 5, 10]), k = R(1, 4); return { q: 'What is log base ' + b + ' of ' + Math.pow(b, k) + '?', v: k }; };
  K.trig = function () { var o = P([['sin(30\u00B0)', 0.5], ['cos(60\u00B0)', 0.5], ['sin(90\u00B0)', 1], ['cos(0\u00B0)', 1], ['tan(45\u00B0)', 1], ['cos(90\u00B0)', 0], ['sin(0\u00B0)', 0], ['tan(0\u00B0)', 0]]); return { q: 'What is ' + o[0] + '?', v: o[1] }; };
  K.deriv = function () {
    var a = R(1, 6), b = R(-6, 9), k = R(-3, 4);
    return Math.random() < 0.5 ? { q: 'If f(x) = ' + a + 'x\u00B2 ' + (b < 0 ? '\u2212 ' : '+ ') + Math.abs(b) + 'x, what is f\u2032(' + k + ')?', v: 2 * a * k + b } : { q: 'If f(x) = ' + a + 'x\u00B3 ' + (b < 0 ? '\u2212 ' : '+ ') + Math.abs(b) + 'x, what is f\u2032(' + k + ')?', v: 3 * a * k * k + b };
  };
  K.limit = function () { var k = R(1, 7), a = R(2, 6), b = R(1, 9); return Math.random() < 0.5 ? { q: 'What is the limit of (x\u00B2 \u2212 ' + (k * k) + ') / (x \u2212 ' + k + ') as x approaches ' + k + '?', v: 2 * k } : { q: 'What is the limit of ' + a + 'x + ' + b + ' as x approaches ' + k + '?', v: a * k + b }; };
  K.integral = function () { var a = R(1, 5), k = R(1, 5); return { q: 'What is the area under y = ' + (2 * a) + 'x from x = 0 to x = ' + k + '?', v: a * k * k }; };
  K.seq = function (p) {
    var nm = two(), n = nm[0], a = R(2, 12), d = R(2, 9), k = R(5, 12);
    if (p.geo) { var r = P([2, 3]), t = R(3, 6); return { q: n + ' has ' + a + ' followers on day 1, and the number multiplies by ' + r + ' each day. How many followers on day ' + t + '?', v: a * Math.pow(r, t - 1) }; }
    return Math.random() < 0.5 ? { q: 'The first row of a theater has ' + a + ' seats and every row after has ' + d + ' more. How many seats are in row ' + k + '?', v: a + (k - 1) * d } : { q: 'In the pattern ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', ' + (a + 3 * d) + ', ... what is the ' + k + 'th term?', v: a + (k - 1) * d };
  };
  K.geoSum = function () { var a = R(1, 5), r = P([2, 3]), n = R(3, 5); return { q: 'Find the sum of the first ' + n + ' terms of the sequence that starts at ' + a + ' and multiplies by ' + r + ' each time.', v: a * (Math.pow(r, n) - 1) / (r - 1) }; };
  K.comb = function () {
    var nm = two(), n = R(4, 9), k = R(2, 3), f = function (x) { return x <= 1 ? 1 : x * f(x - 1); };
    return Math.random() < 0.5 ? { q: nm[0] + ' must pick ' + k + ' friends from a group of ' + n + ' to join a team. How many different teams are possible?', v: f(n) / (f(k) * f(n - k)) } : { q: 'How many ways can ' + k + ' of ' + n + ' runners finish first, second and third in order? (Use ' + (k === 3 ? '' : 'the first ' + k + ' places, ') + n + ' runners, ' + k + ' places.)', v: f(n) / f(n - k) };
  };
  K.gcf = function () {
    var a = R(2, 12), b = R(2, 12), g = gcd(a, b);
    return Math.random() < 0.5 ? { q: 'What is the greatest common factor of ' + (a * 3) + ' and ' + (b * 3) + '?', v: gcd(a * 3, b * 3) } : { q: 'What is the least common multiple of ' + a + ' and ' + b + '?', v: a * b / g };
  };
  K.factors = function () { var x = P([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 48]), c = 0; for (var i = 1; i <= x; i++) if (x % i === 0) c++; return { q: 'How many factors does ' + x + ' have?', v: c }; };
  K.conv = function (p) {
    var C = [['feet', 'inches', 12], ['yards', 'feet', 3], ['minutes', 'seconds', 60], ['hours', 'minutes', 60], ['kilograms', 'grams', 1000], ['meters', 'centimeters', 100], ['liters', 'milliliters', 1000]];
    var c = C[P(p.set)], a = R(2, 9); return { q: 'How many ' + c[1] + ' are in ' + a + ' ' + c[0] + '?', v: a * c[2] };
  };
  K.interest = function () { var pr = 100 * R(2, 20), r = P([2, 3, 4, 5, 6]), t = R(2, 5); return { q: 'Simple interest: how many dollars of interest does $' + pr + ' earn at ' + r + '% per year after ' + t + ' years?', v: pr * r * t / 100, show: '$' + (pr * r * t / 100) }; };
  K.dist = function () { var T = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]), x = R(-4, 3), y = R(-4, 3); return { q: 'What is the distance between (' + x + ', ' + y + ') and (' + (x + T[0]) + ', ' + (y + T[1]) + ')?', v: T[2] }; };
  K.polyAngles = function () { var n = R(5, 10); return { q: 'What is the sum of the interior angles of a polygon with ' + n + ' sides, in degrees?', v: (n - 2) * 180 }; };
  K.mid = function () { var x1 = R(-6, 4), x2 = x1 + 2 * R(1, 6), y1 = R(-6, 4), y2 = y1 + 2 * R(1, 6); return Math.random() < 0.5 ? { q: 'What is the x-coordinate of the midpoint of (' + x1 + ', ' + y1 + ') and (' + x2 + ', ' + y2 + ')?', v: (x1 + x2) / 2 } : { q: 'What is the y-coordinate of the midpoint of (' + x1 + ', ' + y1 + ') and (' + x2 + ', ' + y2 + ')?', v: (y1 + y2) / 2 }; };
  K.trigRatio = function () { var T = P([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), f = P(['sin', 'cos', 'tan']), r = f === 'sin' ? frac(T[0], T[2]) : f === 'cos' ? frac(T[1], T[2]) : frac(T[0], T[1]); return { q: 'In a right triangle the legs are ' + T[0] + ' and ' + T[1] + ' and the hypotenuse is ' + T[2] + '. What is the ' + f + ' of the angle opposite the side of length ' + T[0] + '? (Answer as a fraction.)', v: r.v, show: r.show }; };
  K.abs = function () { var a = R(-5, 8), b = R(2, 9); return { q: 'Solve |x ' + (a < 0 ? '+ ' + (-a) : '\u2212 ' + a) + '| = ' + b + '. What is the larger solution?', v: -a + b }; };
  K.growth = function () { var a = R(2, 9) * 10, r = P([2, 3]), t = R(2, 5); return { q: 'A colony starts with ' + a + ' bacteria and multiplies by ' + r + ' every hour. How many bacteria are there after ' + t + ' hours?', v: a * Math.pow(r, t) }; };

  K.double = function () { return K.add({ lo: 1, hi: 10, same: true, cap: 20 }); };

  var G = ['K', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  var GN = function (g) { return g === 'K' ? 'Kindergarten' : 'Grade ' + g; };
  var T = {};
  T.K = [['Counting objects to 10', 'count', { max: 10 }], ['Counting objects to 20', 'count', { max: 20 }], ['What comes next', 'after', { lo: 1, hi: 19, modes: ['next', 'prev'] }], ['One more, one less', 'after', { lo: 2, hi: 19, modes: ['more', 'less'] }], ['Comparing numbers to 10', 'compare', { lo: 1, hi: 10 }], ['Comparing numbers to 20', 'compare', { lo: 1, hi: 20 }], ['Adding within 5', 'add', { lo: 1, hi: 4, cap: 5 }], ['Adding within 10', 'add', { lo: 1, hi: 9, cap: 10 }], ['Taking away within 5', 'sub', { lo: 1, hi: 5 }], ['Taking away within 10', 'sub', { lo: 1, hi: 10 }], ['Making ten', 'tenmake', {}], ['Teen numbers', 'teen', {}], ['Shapes and their sides', 'shapes', {}], ['Counting by 10s', 'skip', { steps: [10] }], ['Counting by 5s', 'skip', { steps: [5] }], ['Doubles', 'double', {}], ['Sharing equally', 'div', { d: 2, q: 5 }], ['Pennies, nickels and dimes', 'coins', {}]];
  T['1'] = [['Adding within 10', 'add', { lo: 1, hi: 9, cap: 10 }], ['Adding within 20', 'add', { lo: 3, hi: 12, cap: 20 }], ['Subtracting within 10', 'sub', { lo: 1, hi: 10 }], ['Subtracting within 20', 'sub', { lo: 3, hi: 20 }], ['Finding the missing number', 'missing', { lo: 1, hi: 20 }], ['Making ten', 'tenmake', {}], ['Doubles', 'double', {}], ['Comparing numbers to 100', 'compare', { lo: 10, hi: 99 }], ['Number before and after', 'after', { lo: 5, hi: 98, modes: ['next', 'prev'] }], ['Tens and ones', 'place', { d: 2 }], ['Counting by 2s', 'skip', { steps: [2] }], ['Counting by 5s and 10s', 'skip', { steps: [5, 10] }], ['Adding tens', 'add', { lo: 1, hi: 8, cap: 9, step: 10 }], ['Coins', 'coins', {}], ['Shapes and their sides', 'shapes', {}], ['Equal groups', 'mult', { a: [2, 5], b: [1, 5] }], ['Halves', 'fracSet', { one: true }]];
  T['2'] = [['Adding within 100', 'add', { lo: 10, hi: 60, cap: 100 }], ['Subtracting within 100', 'sub', { lo: 10, hi: 99 }], ['Adding three-digit numbers', 'add', { lo: 100, hi: 450 }], ['Subtracting three-digit numbers', 'sub', { lo: 100, hi: 900 }], ['Place value to 1,000', 'place', { d: 3 }], ['Comparing numbers to 1,000', 'compare', { lo: 100, hi: 999 }], ['Rounding to the nearest 10', 'round', { lo: 11, hi: 99, to: 10 }], ['Skip counting', 'skip', { steps: [2, 5, 10, 100] }], ['Missing numbers', 'missing', { lo: 10, hi: 100 }], ['Money with coins', 'coins', { big: true }], ['How much time passes', 'time', {}], ['Equal groups and arrays', 'mult', { a: [2, 5], b: [2, 5] }], ['Sharing equally', 'div', { d: 5, q: 5 }], ['Halves, thirds and fourths', 'fracSet', { one: true }], ['Perimeter', 'rect', { lo: 2, hi: 9, modes: ['p'] }], ['Measuring length', 'conv', { set: [0, 1] }], ['Doubles', 'double', {}]];
  T['3'] = [['Multiplying by 2, 5 and 10', 'mult', { a: [2, 5], b: [2, 10] }], ['Multiplying by 3 and 4', 'mult', { a: [3, 4], b: [2, 10] }], ['Multiplying by 6 to 9', 'mult', { a: [6, 9], b: [2, 10] }], ['Multiplication facts to 10', 'mult', { a: [2, 10], b: [2, 10] }], ['Division facts', 'div', { d: 10, q: 10 }], ['Multiplying by multiples of 10', 'mult', { a: [2, 9], b: [2, 9], tens: true }], ['Adding within 1,000', 'add', { lo: 100, hi: 600, cap: 1000 }], ['Subtracting within 1,000', 'sub', { lo: 100, hi: 999 }], ['Rounding to 10 or 100', 'round', { lo: 101, hi: 999, to: 100 }], ['Fractions of a set', 'fracSet', {}], ['Adding fractions with the same denominator', 'fracAdd', {}], ['Area of rectangles', 'rect', { lo: 2, hi: 12, modes: ['a'] }], ['Perimeter', 'rect', { lo: 2, hi: 15, modes: ['p'] }], ['Elapsed time', 'time', {}], ['Money and coins', 'coins', { big: true }], ['Place value to 10,000', 'place', { d: 4 }], ['Measurement units', 'conv', { set: [0, 1, 2] }]];
  T['4'] = [['Adding big numbers', 'add', { lo: 1000, hi: 6000, cap: 10000 }], ['Subtracting big numbers', 'sub', { lo: 1000, hi: 9999 }], ['Multiplying by 1 digit', 'mult', { a: [2, 9], b: [11, 99] }], ['Multiplying 2-digit numbers', 'mult', { a: [11, 30], b: [11, 40] }], ['Dividing larger numbers', 'div', { d: 9, q: 25 }], ['Place value to 100,000', 'place', { d: 5 }], ['Rounding large numbers', 'round', { lo: 1000, hi: 99999, to: 1000 }], ['Factors', 'factors', {}], ['Adding fractions', 'fracAdd', {}], ['Subtracting fractions', 'fracAdd', { sub: true }], ['Fractions of a set', 'fracSet', {}], ['Decimals and money', 'dec', { op: 'add', max: 20 }], ['Area and perimeter', 'rect', { lo: 3, hi: 20, modes: ['p', 'a'] }], ['Angles in triangles', 'angle', { modes: ['tri'] }], ['Number patterns', 'seq', {}], ['Unit conversions', 'conv', { set: [0, 1, 2, 3, 4, 5] }], ['Multi-digit comparison', 'compare', { lo: 1000, hi: 99999 }]];
  T['5'] = [['Adding decimals', 'dec', { op: 'add', max: 50 }], ['Subtracting decimals', 'dec', { op: 'sub', max: 50 }], ['Multiplying decimals', 'dec', { op: 'mul' }], ['Dividing decimals', 'dec', { op: 'div' }], ['Adding unlike fractions', 'fracAdd', { unlike: true }], ['Subtracting unlike fractions', 'fracAdd', { unlike: true, sub: true }], ['Fractions times whole numbers', 'fracMul', { whole: true }], ['Multiplying fractions', 'fracMul', {}], ['Order of operations', 'order', {}], ['Volume of boxes', 'vol', { lo: 2, hi: 12 }], ['Powers and squares', 'exp', { a: 10, b: 3 }], ['Greatest common factor and least common multiple', 'gcf', {}], ['Multiplying big numbers', 'mult', { a: [12, 60], b: [12, 60] }], ['Long division', 'div', { d: 12, q: 40, qlo: 5 }], ['Percent basics', 'percent', { pcts: [10, 50, 25], modes: ['of'] }], ['Metric conversions', 'conv', { set: [4, 5, 6] }], ['Mean of a set', 'stats', { modes: ['mean'] }], ['Area and perimeter', 'rect', { lo: 5, hi: 30, modes: ['p', 'a'] }], ['Angles', 'angle', { modes: ['tri', 'sup'] }]];
  T['6'] = [['Ratios', 'ratio', { modes: ['mix'] }], ['Unit rates', 'ratio', { modes: ['rate', 'speed'] }], ['Percent of a number', 'percent', { pcts: [5, 10, 15, 20, 25, 50, 75], modes: ['of'] }], ['Dividing fractions', 'fracMul', { div: true }], ['Multiplying fractions', 'fracMul', {}], ['Decimal operations', 'dec', { op: 'mul' }], ['Adding and subtracting integers', 'intAdd', { max: 12 }], ['Greatest common factor and least common multiple', 'gcf', {}], ['Exponents', 'exp', { a: 10, b: 4 }], ['Evaluating expressions', 'evalx', {}], ['One-step equations', 'eq1', {}], ['Area of triangles', 'tri', { lo: 3, hi: 14 }], ['Volume of boxes', 'vol', { lo: 2, hi: 14 }], ['Mean, median and mode', 'stats', { modes: ['mean', 'median', 'mode', 'range'] }], ['Order of operations with exponents', 'order', { exp: true }], ['Unit conversions', 'conv', { set: [0, 1, 2, 3, 4, 5, 6] }], ['Factors', 'factors', {}], ['Percent discounts', 'percent', { pcts: [10, 20, 25, 50], modes: ['sale', 'save'] }]];
  T['7'] = [['Integer addition and subtraction', 'intAdd', { max: 20 }], ['Multiplying and dividing integers', 'intMul', { max: 12 }], ['Proportions', 'ratio', { modes: ['rate', 'speed', 'mix'] }], ['Percent discounts and sale prices', 'percent', { pcts: [10, 15, 20, 25, 30, 40, 75], modes: ['sale', 'save'] }], ['Tips and tax', 'percent', { pcts: [10, 15, 20, 5], modes: ['tip'] }], ['Simple interest', 'interest', {}], ['Two-step equations', 'eq2', {}], ['One-step equations', 'eq1', {}], ['Evaluating expressions', 'evalx', {}], ['Circles: area and circumference', 'circle', {}], ['Triangle angles', 'angle', { modes: ['tri', 'sup', 'comp'] }], ['Area of triangles', 'tri', { lo: 4, hi: 20 }], ['Volume', 'vol', { lo: 3, hi: 15 }], ['Probability', 'prob', {}], ['Probability of two events', 'prob', { two: true }], ['Mean, median and mode', 'stats', { modes: ['mean', 'median', 'mode', 'range'] }], ['Number patterns', 'seq', {}], ['Decimal and fraction word problems', 'fracAdd', { unlike: true }]];
  T['8'] = [['Exponent facts', 'exp', { a: 9, b: 5 }], ['Negative exponents', 'expNeg', {}], ['Square roots', 'sqrt', { max: 15 }], ['Pythagorean theorem', 'pyth', {}], ['Slope', 'slope', {}], ['Using y = mx + b', 'yAt', {}], ['Two-step equations', 'eq2', {}], ['Equations with variables on both sides', 'eqVar', {}], ['Systems of equations', 'system', {}], ['Volume of cylinders', 'vol', { cyl: true, lo: 3, hi: 12 }], ['Circles', 'circle', {}], ['Angles', 'angle', { modes: ['tri', 'sup', 'comp'] }], ['Distance between points', 'dist', {}], ['Probability of two events', 'prob', { two: true }], ['Arithmetic sequences', 'seq', {}], ['Mean, median and mode', 'stats', { modes: ['mean', 'median', 'mode', 'range'] }], ['Order of operations', 'order', { exp: true }], ['Integer operations', 'intMul', { max: 12 }]];
  T['9'] = [['Solving two-step equations', 'eq2', {}], ['Variables on both sides', 'eqVar', {}], ['Slope', 'slope', {}], ['Evaluating linear equations', 'yAt', {}], ['Systems of equations', 'system', {}], ['Factoring and solving quadratics', 'quad', {}], ['Exponent rules', 'exp', { a: 9, b: 5 }], ['Negative exponents', 'expNeg', {}], ['Square roots', 'sqrt', { max: 20 }], ['Pythagorean theorem', 'pyth', {}], ['Arithmetic sequences', 'seq', {}], ['Geometric sequences', 'seq', { geo: true }], ['Percent change and discounts', 'percent', { pcts: [10, 15, 20, 25, 30, 40, 75], modes: ['sale', 'save'] }], ['Mean, median and mode', 'stats', { modes: ['mean', 'median', 'mode', 'range'] }], ['Absolute value equations', 'abs', {}], ['Exponential growth', 'growth', {}], ['Distance between points', 'dist', {}], ['Probability', 'prob', {}]];
  T['10'] = [['Pythagorean theorem', 'pyth', {}], ['Triangle angles', 'angle', { modes: ['tri', 'sup', 'comp'] }], ['Polygon angle sums', 'polyAngles', {}], ['Area of triangles', 'tri', { lo: 4, hi: 24 }], ['Circles: area and circumference', 'circle', {}], ['Volume of boxes', 'vol', { lo: 3, hi: 15 }], ['Volume of cylinders', 'vol', { cyl: true, lo: 3, hi: 15 }], ['Distance between points', 'dist', {}], ['Midpoints', 'mid', {}], ['Slope', 'slope', {}], ['Trigonometric ratios', 'trigRatio', {}], ['Special angle values', 'trig', {}], ['Proportions and similar figures', 'ratio', { modes: ['mix', 'rate'] }], ['Quadratic equations', 'quad', {}], ['Systems of equations', 'system', {}], ['Probability of two events', 'prob', { two: true }], ['Combinations', 'comb', {}], ['Equations with variables on both sides', 'eqVar', {}]];
  T['11'] = [['Quadratic equations', 'quad', {}], ['Logarithms', 'log', {}], ['Negative exponents', 'expNeg', {}], ['Exponential growth', 'growth', {}], ['Absolute value equations', 'abs', {}], ['Systems of equations', 'system', {}], ['Arithmetic sequences', 'seq', {}], ['Geometric sequences', 'seq', { geo: true }], ['Geometric series', 'geoSum', {}], ['Combinations and permutations', 'comb', {}], ['Probability', 'prob', {}], ['Probability of two events', 'prob', { two: true }], ['Trigonometric ratios', 'trigRatio', {}], ['Special angle values', 'trig', {}], ['Mean, median and mode', 'stats', { modes: ['mean', 'median', 'mode', 'range'] }], ['Slope and lines', 'slope', {}], ['Square roots', 'sqrt', { max: 25 }], ['Simple interest', 'interest', {}]];
  T['12'] = [['Limits', 'limit', {}], ['Derivatives', 'deriv', {}], ['Area under a line', 'integral', {}], ['Trigonometric values', 'trig', {}], ['Trigonometric ratios', 'trigRatio', {}], ['Logarithms', 'log', {}], ['Exponential growth', 'growth', {}], ['Geometric series', 'geoSum', {}], ['Arithmetic sequences', 'seq', {}], ['Geometric sequences', 'seq', { geo: true }], ['Combinations and permutations', 'comb', {}], ['Probability', 'prob', {}], ['Quadratic equations', 'quad', {}], ['Absolute value equations', 'abs', {}], ['Mean, median and mode', 'stats', { modes: ['mean', 'median', 'mode', 'range'] }], ['Negative exponents', 'expNeg', {}], ['Distance and midpoints', 'dist', {}], ['Systems of equations', 'system', {}]];

  var X = {
    'K': [['Counting to 5','count',{max:5}],['Adding within 3','add',{lo:1,hi:2,cap:3}],['Taking away within 3','sub',{lo:1,hi:3}],['Counting by 2s','skip',{steps:[2]}],['Comparing numbers to 5','compare',{lo:1,hi:5}],['Missing number to 10','missing',{lo:1,hi:10}]],
    '1': [['Adding within 5','add',{lo:1,hi:4,cap:5}],['Subtracting within 5','sub',{lo:1,hi:5}],['Counting by 10s','skip',{steps:[10]}],['Comparing numbers to 20','compare',{lo:1,hi:20}],['Rounding to the nearest 10','round',{lo:11,hi:99,to:10}],['Time puzzles','time',{}]],
    '2': [['Counting by 100s','skip',{steps:[100]}],['Adding tens','add',{lo:1,hi:9,cap:10,step:10}],['Rounding to the nearest 100','round',{lo:101,hi:999,to:100}],['Place value to 100','place',{d:2}],['Multiplying by 2','mult',{a:[2,2],b:[1,10]}],['Multiplying by 5','mult',{a:[5,5],b:[1,10]}]],
    '3': [['Multiplying by 7','mult',{a:[7,7],b:[2,10]}],['Dividing by 2 to 5','div',{d:5,q:10}],['Thirds and fourths of a set','fracSet',{one:true}],['Rounding to the nearest 1,000','round',{lo:1000,hi:9999,to:1000}],['Perimeter of rectangles','rect',{lo:3,hi:20,modes:['p']}],['Number patterns','seq',{}]],
    '4': [['Rounding to the nearest 10','round',{lo:11,hi:9999,to:10}],['Multiplying by tens','mult',{a:[2,9],b:[2,9],tens:true}],['Comparing large numbers','compare',{lo:10000,hi:999999}],['Angles on a line','angle',{modes:['sup','comp']}],['Making change','dec',{op:'sub',max:20}],['Counting by 25s','skip',{steps:[25]}]],
    '5': [['Percent of a number','percent',{pcts:[10,20,25,50,75],modes:['of']}],['Median','stats',{modes:['median']}],['Mode and range','stats',{modes:['mode','range']}],['Place value to 100,000','place',{d:5}],['Factors','factors',{}],['Perimeter of rectangles','rect',{lo:5,hi:30,modes:['p']}]],
    '6': [['Median','stats',{modes:['median']}],['Square roots','sqrt',{max:12}],['Perimeter and area','rect',{lo:4,hi:25,modes:['p','a']}],['Subtracting decimals','dec',{op:'sub',max:50}],['Dividing decimals','dec',{op:'div'}],['Subtracting integers','intAdd',{max:15}]],
    '7': [['Square roots','sqrt',{max:15}],['Exponents','exp',{a:10,b:4}],['Order of operations','order',{}],['Area of rectangles','rect',{lo:4,hi:30,modes:['a']}],['Percent of a number','percent',{pcts:[5,10,15,20,25,50,75],modes:['of']}],['Unit conversions','conv',{set:[0,1,2,3,4,5,6]}]],
    '8': [['Volume of boxes','vol',{lo:3,hi:15}],['Percent discounts','percent',{pcts:[10,15,20,25,30,40,75],modes:['sale','save']}],['Absolute value equations','abs',{}],['Exponential growth','growth',{}],['Midpoints','mid',{}],['Area of triangles','tri',{lo:4,hi:24}]],
    '9': [['Midpoints','mid',{}],['Polygon angle sums','polyAngles',{}],['Area of triangles','tri',{lo:4,hi:24}],['Circles','circle',{}],['Simple interest','interest',{}],['Combinations','comb',{}]],
    '10': [['Exponential growth','growth',{}],['Absolute value equations','abs',{}],['Logarithms','log',{}],['Geometric sequences','seq',{geo:true}],['Simple interest','interest',{}],['Exponent rules','exp',{a:9,b:5}],['Square roots','sqrt',{max:25}]],
    '11': [['Limits','limit',{}],['Circles','circle',{}],['Midpoints','mid',{}],['Polygon angle sums','polyAngles',{}],['Distance between points','dist',{}],['Derivatives','deriv',{}]],
    '12': [['Midpoints','mid',{}],['Slope','slope',{}],['Circles','circle',{}],['Simple interest','interest',{}],['Square roots','sqrt',{max:25}],['Polygon angle sums','polyAngles',{}]]
  };
  G.forEach(function (g) { (X[g] || []).forEach(function (t) { T[g].push(t); }); });

  /* ---------- Reading ---------- */
  var tierOf = function (g) { if (g === 'K') return 0; var n = Number(g); return n <= 2 ? 0 : n <= 5 ? 1 : n <= 8 ? 2 : 3; };
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function mc(q, c, w, passage) { w = shuf(uniq(w).filter(function (x) { return x !== c; })).slice(0, 3); var o = shuf([c].concat(w)); return { q: q, passage: passage || '', opts: o, v: o.indexOf(c), show: c }; }
  var V = [
    ['tiny','very small','little','huge','The puppy was tiny, so small that it fit in my hand.',0],['happy','feeling glad and good','glad','sad','Mia was happy and smiled all day because it was her birthday.',0],['fast','moving quickly','quick','slow','The rabbit was fast and zoomed across the yard in seconds.',0],['hot','having a lot of heat','warm','cold','The soup was so hot that steam rose from the bowl.',0],['begin','to start','start','end','We begin school at eight, when the first bell rings.',0],['shout','to say something very loudly','yell','whisper','Do not shout in the library; use a quiet voice instead.',0],['huge','very big','giant','tiny','The whale was huge, bigger than our whole house.',0],['brave','not afraid','bold','scared','The brave firefighter walked into the building without any fear.',0],['quiet','making little sound','silent','loud','The room was quiet, and you could not hear a single sound.',0],['clean','not dirty','spotless','dirty','After her bath, the dog was clean and smelled like soap.',0],
    ['enormous','extremely large','gigantic','tiny','The enormous tree was so tall that we could not see the top.',1],['ancient','very old','old','modern','The ancient castle was thousands of years old.',1],['curious','eager to learn or know','inquisitive','uninterested','Curious about the box, Sam kept asking what was inside.',1],['delicate','easily broken','fragile','sturdy','The delicate glass cracked at the slightest touch.',1],['exhausted','very tired','weary','energetic','After the long race, Tom was exhausted and fell asleep at once.',1],['generous','willing to give to others','kind','selfish','The generous girl shared her lunch with everyone.',1],['rapid','very fast','swift','slow','The rapid river carried the leaf away in seconds.',1],['fortunate','lucky','lucky','unlucky','We were fortunate to find an umbrella just as the rain began.',1],['vanish','to disappear','disappear','appear','The magician made the coin vanish; it was suddenly gone.',1],['cautious','careful to avoid danger','careful','reckless','The cautious hiker tested each step on the icy path.',1],
    ['reluctant','unwilling','hesitant','eager','Reluctant to jump, she stood at the edge and hesitated.',2],['abundant','more than enough','plentiful','scarce','Food was abundant, with tables overflowing at the feast.',2],['diligent','hard-working and careful','industrious','lazy','The diligent student studied every night and never skipped homework.',2],['obstacle','something that blocks the way','barrier','help','A fallen tree was an obstacle that blocked the road.',2],['sincere','honest and genuine','genuine','fake','Her thanks were sincere; she truly meant every word.',2],['vivid','bright and clear','striking','dull','The vivid sunset painted the sky in bright orange and red.',2],['conserve','to protect and save','preserve','waste','We conserve water by turning off the tap so none is wasted.',2],['hostile','unfriendly','aggressive','friendly','The hostile crowd shouted angrily at the visitors.',2],['persuade','to convince someone','convince','discourage','She tried to persuade her dad to adopt a dog by giving many good reasons.',2],['scarce','hard to find','rare','plentiful','Water was scarce in the desert, and hardly any could be found.',2],
    ['ambiguous','open to more than one meaning','unclear','clear','The ambiguous directions could be read in two different ways.',3],['meticulous','very careful about details','thorough','careless','The meticulous editor checked every comma and period.',3],['benevolent','kind and well-meaning','charitable','malicious','The benevolent donor gave millions to help the poor.',3],['ephemeral','lasting a very short time','fleeting','permanent','Fame can be ephemeral, gone almost as quickly as it came.',3],['candid','honest and direct','frank','deceptive','Her candid answer told us exactly what she thought.',3],['pragmatic','practical and realistic','realistic','idealistic','A pragmatic leader focuses on what will really work.',3],['tenacious','holding firmly and not giving up','persistent','yielding','The tenacious climber refused to give up despite exhaustion.',3],['ubiquitous','found everywhere','omnipresent','rare','Smartphones are ubiquitous; you see them everywhere you go.',3],['alleviate','to make less severe','ease','worsen','Medicine can alleviate pain, making it easier to bear.',3],['scrutinize','to examine very closely','inspect','ignore','Detectives scrutinize every clue closely.',3]
  ];
  var PRE = [['un','not','unhappy',0],['re','again','redo',0],['over','too much','overeat',0],['pre','before','preview',1],['dis','not or opposite of','dislike',1],['mis','wrongly','misspell',1],['bi','two','bicycle',1],['tri','three','triangle',1],['non','not','nonsense',1],['sub','under','submarine',2],['inter','between','international',2],['trans','across','transport',2],['anti','against','antifreeze',2],['semi','half','semicircle',2],['post','after','postpone',2],['mal','bad or badly','malfunction',3],['auto','self','autobiography',3],['ex','out of','export',3]];
  var SUF = [['ful','full of','hopeful',0],['less','without','careless',0],['er','one who','teacher',0],['ly','in a way that is','quickly',1],['able','able to be','readable',1],['ness','state of being','kindness',1],['ment','act or result of','movement',2],['ous','full of','joyous',2],['tion','act or process of','creation',2],['ist','person who','artist',2],['ology','study of','biology',3],['ify','to make','simplify',3],['ism','belief or practice of','realism',3]];
  var ROOT = [['bio','life','biology',2],['geo','earth','geography',2],['tele','far','telephone',2],['graph','write','autograph',2],['port','carry','transport',2],['aqua','water','aquarium',2],['dict','say','predict',3],['spec','see','inspect',3],['scrib','write','describe',3],['therm','heat','thermometer',3]];
  var RG = {};
  var FRAMES = [function (n) { return n + ' is reading a book. '; }, function (n) { return n + ' is doing homework at the kitchen table. '; }, function (n) { return 'In class, ' + n + ' sees a new word. '; }, function (n) { return n + ' plays a word game with a friend. '; }, function (n) { return 'On a road trip, ' + n + ' reads a sign. '; }, function (n) { return n + ' is writing a story for the school paper. '; }, function (n) { return 'At the library, ' + n + ' asks: '; }, function (n) { return n + ' is studying for a quiz. '; }, function (n) { return 'During reading time, ' + n + ' wonders: '; }, function (n) { return n + '\'s teacher writes this on the board. '; }, function (n) { return n + ' hears this word on a podcast. '; }, function (n) { return 'Helping a younger cousin, ' + n + ' thinks about this. '; }, function (n) { return ''; }];
  function frame() { return P(FRAMES)(P(NAMES)); }
  RG.vocab = function (p, t) {
    var pool = V.filter(function (e) { return e[5] <= t && e[5] >= t - 1; }), k = p.k === 'mix' ? P(['def', 'syn', 'ant', 'ctx']) : p.k, e = P(pool), others = pool.filter(function (x) { return x !== e; });
    var col = function (i) { return others.map(function (x) { return x[i]; }); };
    var w = '"' + e[0] + '"', fr = frame();
    if (k === 'def') return mc(fr + P(['What does the word ' + w + ' mean?', 'Which meaning fits the word ' + w + ' best?', 'Choose the best definition of ' + w + '.', w + ' means...', 'What is the meaning of ' + w + '?', 'Which choice tells what ' + w + ' means?']), e[1], col(1));
    if (k === 'syn') return mc(fr + P(['Which word means almost the same as ' + w + '?', 'Choose the synonym for ' + w + '.', 'Which word could replace ' + w + ' without changing the meaning?', w + ' is closest in meaning to which word?', 'Which word is a synonym of ' + w + '?']), e[2], col(2).concat([e[3]]));
    if (k === 'ant') return mc(fr + P(['Which word means the opposite of ' + w + '?', 'Choose the antonym for ' + w + '.', 'Which word is an antonym of ' + w + '?', w + ' is the opposite of which word?', 'Which word has the opposite meaning of ' + w + '?']), e[3], col(3).concat([e[2]]));
    return mc(fr + P(['Using clues from the sentence, what does ' + w + ' mean?', 'Read the sentence. What does ' + w + ' mean here?', 'Which meaning of ' + w + ' do the context clues show?', 'From the sentence, what can you tell ' + w + ' means?']), e[1], col(1), e[4]);
  };
  RG.parts = function (p, t) {
    var L = p.k === 'pre' ? PRE : p.k === 'suf' ? SUF : ROOT, c = L.filter(function (e) { return e[3] <= t && e[3] >= t - 1; });
    if (!c.length) c = L.filter(function (e) { return e[3] <= t; });
    var e = P(c), mark = p.k === 'pre' ? 'prefix "' + e[0] + '-"' : p.k === 'suf' ? 'suffix "-' + e[0] + '"' : 'word root "' + e[0] + '"';
    var wd = '"' + e[2] + '"';
    return mc(frame() + P(['In the word ' + wd + ', what does the ' + mark + ' mean?', 'What does the ' + mark + ' mean in ' + wd + '?', 'The word ' + wd + ' has the ' + mark + '. What does that part mean?', 'Look at ' + wd + '. What does its ' + mark + ' tell you?']), e[1], L.map(function (x) { return x[1]; }));
  };
  var TW = ['The Great Soccer Game', 'A Trip to the Moon', 'The Magic Paintbrush', 'Lost in the Snow', 'The Dragon\'s Birthday', 'A Day at the Zoo', 'How Volcanoes Erupt', 'Building a Bridge'];
  var FILL = ['The day was calm and bright.', 'A light breeze moved through the trees.', 'Nobody could have guessed how the day would turn out.'];
  var AN = [['Owls', 'forests and barns', 'mice and insects', 'hunt at night', 'Their soft feathers let them fly without making a sound.'], ['Penguins', 'cold places near the sea', 'fish and squid', 'swim instead of fly', 'Their strong flippers push them quickly through the water.'], ['Bees', 'gardens and meadows', 'nectar from flowers', 'live together in hives', 'Each bee has a job, such as collecting food or caring for babies.'], ['Camels', 'hot deserts', 'plants and grasses', 'go many days without water', 'Their humps store fat that gives them energy.'], ['Dolphins', 'warm ocean waters', 'fish', 'talk with clicks and whistles', 'They often travel in groups called pods.'], ['Elephants', 'grasslands and forests', 'grass, leaves and fruit', 'use their trunks like a hand', 'Their big ears help them stay cool in the heat.'], ['Frogs', 'ponds and wet places', 'flies and other small insects', 'begin life as tadpoles', 'Their strong back legs help them leap far.'], ['Bats', 'caves and trees', 'insects and fruit', 'sleep upside down', 'They find food in the dark by using sound echoes.'], ['Wolves', 'forests and snowy lands', 'deer and other animals', 'live and hunt in packs', 'Pack members work together to take care of the young.'], ['Sea turtles', 'warm oceans', 'jellyfish and sea grass', 'return to beaches to lay eggs', 'Their flippers help them glide through the water.'], ['Giraffes', 'African grasslands', 'leaves from tall trees', 'stand to sleep', 'Their long necks help them reach food other animals cannot.']];
  var STORIES = [
    function () { var nm = two(), n = nm[0], f = nm[1], vg = ['carrots', 'sunflowers', 'tomatoes', 'beans', 'pumpkins'], v = P(vg);
      return { fic: 1, text: n + ' wanted to grow ' + v + '. ' + n + ' dug small holes in the soil and planted the seeds. Every morning, ' + n + ' watered the garden. After two weeks, tiny green sprouts poked through the dirt. ' + f + ' came by to see them. ' + n + ' smiled proudly.',
        main: [n + ' grows a garden from seeds', [n + ' goes shopping for food', n + ' builds a treehouse', n + ' learns to swim']], title: [n + '\'s Growing Garden'], det: ['What did ' + n + ' plant?', v, vg], inf: ['How did ' + n + ' feel at the end?', 'proud', ['bored', 'angry', 'afraid']],
        cause: ['Why did sprouts appear?', n + ' planted seeds and watered them every morning', ['It rained all week', f + ' painted the soil', 'The sun went away']], seq: ['What happened right after ' + n + ' planted the seeds?', n + ' watered the garden every morning', ['The sprouts were picked and eaten', n + ' dug small holes', f + ' ate all the vegetables']] }; },
    function () { var nm = two(), n = nm[0], f = nm[1], it = P(['blue scarf', 'red kite', 'library book', 'soccer ball', 'silver key']), sp = ['under the couch', 'behind the door', 'inside a backpack', 'beneath a pile of leaves'], s = P(sp);
      return { fic: 1, text: n + ' could not find the ' + it + '. ' + n + ' looked in the kitchen and in the yard. Then ' + f + ' offered to help. Together they searched, and at last they found it ' + s + '. ' + n + ' felt relieved and thanked ' + f + '.',
        main: [n + ' and ' + f + ' search for a lost ' + it, [n + ' buys a new ' + it, n + ' cleans the whole house', f + ' moves to a new town']], title: ['The Missing ' + it.replace(/^\w/, function (c) { return c.toUpperCase(); })], det: ['Where was the ' + it + ' found?', s, sp], inf: ['How did ' + n + ' feel when it was found?', 'relieved', ['sad', 'jealous', 'sleepy']],
        cause: ['Why did ' + n + ' thank ' + f + '?', f + ' helped find the ' + it, [f + ' bought a new ' + it, f + ' gave ' + n + ' a gift', f + ' cleaned the yard']], seq: ['What happened after ' + n + ' looked in the kitchen and the yard?', f + ' offered to help', ['They found the ' + it, n + ' thanked ' + f, n + ' went to bed']] }; },
    function () { var nm = two(), n = nm[0], ev = P(['spelling bee', 'swim meet', 'piano recital', 'school race']);
      return { fic: 1, text: n + ' was nervous about the ' + ev + '. ' + n + ' practiced every day after school, even when it was tiring. On the day of the ' + ev + ', ' + n + '\'s heart pounded, but ' + n + ' took a deep breath and tried the best. ' + n + ' did not win, yet felt proud for trying.',
        main: [n + ' works hard and is proud for trying', [n + ' wins every prize', n + ' decides never to try again', n + ' forgets about the ' + ev]], title: [n + ' and the ' + ev.replace(/^\w/, function (c) { return c.toUpperCase(); })], det: ['When did ' + n + ' practice?', 'every day after school', ['only on weekends', 'just the night before', 'during lunch only']], inf: ['What lesson does the story show?', 'Trying your best matters more than winning', ['Winning is the only goal', 'Practice is a waste of time', 'Nerves mean you should quit']],
        cause: ['Why was ' + n + '\'s heart pounding?', n + ' was nervous about the ' + ev, [n + ' ran a mile', n + ' was angry', n + ' was very hungry']], seq: ['What happened last in the story?', n + ' felt proud for trying', [n + ' started practicing', n + ' won first prize', n + ' quit']] }; },
    function () { var nm = two(), n = nm[0], f = nm[1], hb = ['drawing', 'soccer', 'chess', 'dinosaurs'], h = P(hb);
      return { fic: 1, text: n + ' was the new student at school and sat alone at lunch. ' + f + ' noticed, smiled and invited ' + n + ' to sit together. They found out they both loved ' + h + '. By the end of the week, they were best friends.',
        main: ['A new student finds a friend', ['Two friends have an argument', 'A class takes a field trip', 'A student loses a lunch box']], title: ['A New Friend at Lunch'], det: ['What did ' + n + ' and ' + f + ' both love?', h, hb], inf: ['How did ' + n + ' probably feel at first?', 'lonely', ['angry', 'proud', 'silly']],
        cause: ['Why did ' + f + ' invite ' + n + ' to sit together?', f + ' saw ' + n + ' sitting alone', [n + ' asked for help with math', f + ' wanted to switch seats', 'The teacher gave a test']], seq: ['What happened first?', n + ' sat alone at lunch', ['They became best friends', f + ' smiled and invited ' + n, 'They found out they both loved ' + h]] }; },
    function () { var a = P(AN), o = AN.filter(function (x) { return x !== a; }), nl = a[0].toLowerCase();
      return { fic: 0, topic: nl, text: a[0] + ' live in ' + a[1] + '. They eat ' + a[2] + '. Many ' + nl + ' ' + a[3] + '. ' + a[4],
        main: ['Facts about ' + nl, o.slice(0, 3).map(function (x) { return 'Facts about ' + x[0].toLowerCase(); })], title: ['Meet the ' + a[0]], det: ['What do ' + nl + ' eat?', a[2], o.map(function (x) { return x[2]; })], inf: ['Which sentence is best supported by the passage?', a[0] + ' have features that help them survive.', [a[0] + ' are the largest animals on Earth.', a[0] + ' can only live in a zoo.', a[0] + ' are dangerous to people.']],
        cause: ['According to the passage, what is true about ' + nl + '?', 'Many ' + nl + ' ' + a[3], o.map(function (x) { return 'Many ' + nl + ' ' + x[3]; })], seq: ['Which fact comes last in the passage?', a[4], o.map(function (x) { return x[4]; })] }; },
    function () { return { fic: 0, topic: 'the water cycle', text: 'The sun heats water in oceans and lakes, and it rises into the air as vapor. High in the sky, the vapor cools and forms clouds. When the clouds become heavy, rain falls back to the ground. The water then flows into rivers, and the cycle begins again.',
      main: ['How water moves in a cycle', ['Why the ocean is salty', 'How to build a boat', 'Why the moon changes shape']], title: ['The Water Cycle'], det: ['What happens when vapor cools high in the sky?', 'It forms clouds', ['It sinks into the soil', 'It becomes an ocean', 'It turns into wind']], inf: ['What can you tell about the water cycle?', 'It repeats over and over', ['It happens only once', 'It only happens in winter', 'It needs no sun']],
      cause: ['Why does rain fall?', 'The clouds become heavy', ['The sun gets cold', 'The rivers run dry', 'The vapor warms up']], seq: ['What happens right after clouds form?', 'Rain falls when the clouds get heavy', ['The sun heats the ocean', 'Water rises as vapor', 'The cycle ends forever']] }; }
  ];
  RG.pass = function (p, t) {
    var all = STORIES.map(function (f) { return f(); }), pool = all.filter(function (s) { return p.src === 'fic' ? s.fic : p.src === 'non' ? !s.fic : true; }), s = P(pool), k = p.k;
    if (k === 'any') k = P(p.src === 'non' ? ['det', 'cause', 'seq', 'inf', 'main'] : ['main', 'det', 'inf', 'cause', 'seq', 'title', 'purpose']);
    if (!s[k] && k !== 'purpose') k = 'det';
    var text = (s.fic && t >= 2 ? P(FILL) + ' ' : '') + s.text + (s.fic && t >= 3 ? ' Looking back, it was a day that was easy to remember.' : '');
    var PW = ['To sell something to the reader', 'To explain how to fix a bike', 'To argue that school should end', 'To list the rules of a game'];
    if (k === 'main') return mc('What is the main idea of this passage?', s.main[0], s.main[1], text);
    if (k === 'title') return mc('Which title fits this passage best?', s.title[0], TW, text);
    if (k === 'purpose') return mc('Why did the author most likely write this passage?', s.fic ? 'To entertain readers with a story' : 'To give readers information about ' + s.topic, PW, text);
    return mc(s[k][0], s[k][1], s[k][2], text);
  };
  var RTOP = {};
  G.forEach(function (g) {
    var t = tierOf(g), L = [['Word meanings', 'vocab', { k: 'def' }], ['Synonyms', 'vocab', { k: 'syn' }], ['Antonyms', 'vocab', { k: 'ant' }], ['Context clues', 'vocab', { k: 'ctx' }], ['Mixed vocabulary', 'vocab', { k: 'mix' }], ['Prefixes', 'parts', { k: 'pre' }], ['Suffixes', 'parts', { k: 'suf' }]];
    if (t >= 2) L.push(['Word roots', 'parts', { k: 'root' }]);
    L.push(['Main idea', 'pass', { k: 'main' }], ['Key details', 'pass', { k: 'det' }], ['Making inferences', 'pass', { k: 'inf' }], ['Cause and effect', 'pass', { k: 'cause' }], ['Sequence of events', 'pass', { k: 'seq' }], ['Best title', 'pass', { k: 'title' }], ['Author\'s purpose', 'pass', { k: 'purpose' }], ['Character feelings and lessons', 'pass', { k: 'inf', src: 'fic' }], ['Nonfiction facts', 'pass', { k: 'any', src: 'non' }], ['Mixed reading comprehension', 'pass', { k: 'any' }]);
    RTOP[g] = L;
  });
  /* ---------- Science ---------- */
  var SC = [
    ['Living things', 0, 3, [[0,'Which of these is a living thing?','a tree',['a rock','a toy','a spoon']],[0,'What do all living things need to live?','food and water',['candy','toys','video games']],[1,'What do we call the process in which living things have babies?','reproduction',['evaporation','erosion','gravity']],[2,'What is the basic building block of all living things?','the cell',['the atom','the molecule','the planet']],[3,'Which structure in a cell contains its DNA?','the nucleus',['the cell wall','the vacuole','the ribosome']],[3,'Which organelle makes most of a cell\'s energy?','the mitochondria',['the chloroplast','the nucleus','the lysosome']]]],
    ['Plants', 0, 3, [[0,'Which part of a plant takes in water from the soil?','the roots',['the leaves','the flower','the fruit']],[0,'What do plants need to grow?','sunlight, water and air',['only candy','only darkness','only plastic']],[1,'Which part of a plant makes food using sunlight?','the leaves',['the roots','the seeds','the bark']],[1,'What is the job of a flower?','to help the plant make seeds',['to drink water','to hold the plant up','to scare animals']],[2,'Which gas do plants take in for photosynthesis?','carbon dioxide',['oxygen','nitrogen','helium']],[3,'What is the green pigment in leaves that captures light?','chlorophyll',['hemoglobin','keratin','melanin']],[3,'Which gas do plants release during photosynthesis?','oxygen',['carbon dioxide','methane','hydrogen']]]],
    ['Animals', 0, 3, [[0,'Which animal has feathers?','a bird',['a fish','a dog','a frog']],[0,'Which animal lives in water and breathes with gills?','a fish',['a cat','a horse','a bird']],[1,'How many legs does an insect have?','6',['4','8','10']],[1,'A baby frog that lives in water is called a...','tadpole',['caterpillar','chick','puppy']],[2,'Animals that eat only plants are called...','herbivores',['carnivores','omnivores','decomposers']],[2,'Which animals are warm-blooded?','mammals and birds',['fish and reptiles','insects and spiders','worms and snails']],[3,'Which adaptation helps a camel survive in a desert?','storing fat in its hump',['thick blubber','webbed feet','a long tail for swimming']]]],
    ['Human body', 0, 3, [[0,'Which organ pumps blood around your body?','the heart',['the stomach','the lungs','the brain']],[0,'Which body part do you use to think?','the brain',['the heart','the elbow','the knee']],[1,'Which organs help you breathe?','the lungs',['the kidneys','the stomach','the liver']],[1,'What do bones do for the body?','hold it up and protect organs',['digest food','make light','pump blood']],[2,'Where are most nutrients absorbed from food?','the small intestine',['the lungs','the heart','the skull']],[2,'Which blood cells carry oxygen?','red blood cells',['white blood cells','platelets','skin cells']],[3,'Which system sends signals using neurons?','the nervous system',['the digestive system','the skeletal system','the respiratory system']],[3,'Which hormone from the pancreas controls blood sugar?','insulin',['adrenaline','melatonin','estrogen']]]],
    ['Earth and space', 0, 3, [[0,'What gives us light and heat during the day?','the Sun',['the Moon','a cloud','a streetlight']],[0,'What shape is the Earth?','a sphere (like a ball)',['a cube','flat like a plate','a triangle']],[1,'What causes day and night?','Earth spinning on its axis',['the Moon blocking the Sun','Earth moving closer to the Sun','clouds covering Earth']],[1,'How long does Earth take to orbit the Sun?','one year',['one day','one month','one week']],[1,'Which is the biggest planet in our solar system?','Jupiter',['Earth','Mars','Venus']],[2,'What causes the seasons on Earth?','the tilt of Earth\'s axis',['Earth\'s distance from the Sun only','the Moon\'s phases','solar flares']],[2,'Which force keeps planets orbiting the Sun?','gravity',['magnetism','friction','wind']],[3,'What is the most abundant element in the Sun?','hydrogen',['oxygen','carbon','iron']],[3,'A light-year is a unit of...','distance',['time','speed','brightness']]]],
    ['Weather', 0, 3, [[0,'Which tool tells us how hot or cold it is?','a thermometer',['a ruler','a clock','a scale']],[0,'What do we call moving air?','wind',['snow','fog','frost']],[1,'Which tool measures wind speed?','an anemometer',['a barometer','a thermometer','a compass']],[1,'Which instrument measures air pressure?','a barometer',['a thermometer','an anemometer','a rain gauge']],[2,'What is climate?','the average weather in a place over many years',['today\'s weather','tomorrow\'s forecast','a type of storm']],[2,'Which kind of front often brings thunderstorms?','a cold front',['a warm front','a sunny front','a quiet front']],[3,'Which greenhouse gas comes mainly from burning fossil fuels?','carbon dioxide',['argon','helium','neon']],[3,'In which layer of the atmosphere does weather happen?','the troposphere',['the stratosphere','the mesosphere','the thermosphere']]]],
    ['The water cycle', 0, 3, [[0,'Where does rain come from?','clouds',['the ground','the Moon','the wind']],[1,'When the Sun heats water and it rises as vapor, this is called...','evaporation',['freezing','melting','erosion']],[1,'When water vapor cools into tiny drops in clouds, this is called...','condensation',['evaporation','precipitation','erosion']],[1,'Rain, snow, sleet and hail are all kinds of...','precipitation',['evaporation','condensation','sublimation']],[2,'What powers the water cycle?','energy from the Sun',['the Moon\'s gravity','Earth\'s magnetism','volcanoes']],[3,'Water vapor released from plant leaves is called...','transpiration',['respiration','condensation','fermentation']]]],
    ['Matter', 0, 3, [[0,'Which of these is a solid?','an ice cube',['water in a cup','steam','air']],[0,'Which of these is a liquid?','juice',['a brick','a pencil','a shoe']],[1,'What happens to ice when it gets warm?','it melts into water',['it turns into rock','it grows bigger forever','it vanishes forever']],[1,'The three common states of matter are...','solid, liquid and gas',['hot, warm and cold','big, medium and small','red, blue and green']],[2,'The change from liquid to gas is called...','evaporation',['freezing','melting','condensation']],[2,'What is the smallest unit of an element?','an atom',['a cell','a planet','a galaxy']],[3,'The change from solid directly to gas is called...','sublimation',['deposition','condensation','fusion']],[3,'Which state of matter has a fixed volume but takes the shape of its container?','liquid',['solid','gas','plasma']]]],
    ['Forces and motion', 0, 3, [[0,'What do you do to a wagon to make it move?','push or pull it',['look at it','color it','name it']],[0,'Which force pulls things down toward the ground?','gravity',['magnetism','wind','sunshine']],[1,'Which force slows things that slide against each other?','friction',['gravity','magnetism','light']],[2,'Newton\'s first law says an object at rest stays at rest unless...','a force acts on it',['it gets tired','it is heavy','it is cold']],[2,'Which unit is used to measure force?','newtons',['meters','kilograms','seconds']],[3,'Which equation relates force, mass and acceleration?','F = m \u00D7 a',['E = m \u00D7 c\u00B2','V = I \u00D7 R','d = v \u00D7 t']],[3,'If you double the mass but keep the same force, the acceleration...','is cut in half',['doubles','stays the same','becomes zero']]]],
    ['Energy', 0, 3, [[0,'Which of these gives off light?','the Sun',['a rock','a pillow','a book']],[1,'What kind of energy do we get from the Sun?','solar energy (light and heat)',['wind energy','sound energy','nuclear energy only']],[1,'Which energy source will never run out?','sunlight',['coal','oil','natural gas']],[2,'A book on a high shelf has which kind of energy?','potential energy',['kinetic energy','sound energy','thermal energy']],[2,'Which of these is a fossil fuel?','coal',['wind','sunlight','flowing water']],[3,'The law of conservation of energy says energy...','cannot be created or destroyed',['is always created','is lost forever as heat','only exists in motion']],[3,'What is the unit of energy?','the joule',['the watt','the newton','the volt']]]],
    ['Ecosystems', 0, 3, [[0,'Where does a fish live?','in water',['in a tree','on a mountain top','in the sky']],[1,'What is a habitat?','the place where a plant or animal lives',['an animal\'s favorite food','a kind of weather','a baby animal']],[1,'What do plants make that other living things eat?','food',['rocks','plastic','light bulbs']],[2,'What do we call living things that break down dead plants and animals?','decomposers',['producers','predators','herbivores']],[2,'In a food chain, plants are called...','producers',['consumers','decomposers','predators']],[3,'Which of these is a biotic (living) factor in an ecosystem?','a mushroom',['sunlight','soil temperature','rainfall']],[3,'What is it called when two species compete for the same resource?','competition',['symbiosis','migration','camouflage']]]],
    ['Simple machines', 0, 3, [[0,'A ramp is a simple machine called...','an inclined plane',['a lever','a pulley','a wheel']],[1,'A seesaw is an example of a...','lever',['pulley','screw','wedge']],[1,'Which simple machine helps raise a flag up a pole?','a pulley',['a wedge','a lever','a screw']],[2,'A knife blade is an example of a...','wedge',['screw','pulley','wheel and axle']],[2,'Simple machines make work easier by...','changing the size or direction of a force',['creating energy','removing friction forever','making objects lighter']],[3,'Mechanical advantage is the ratio of...','output force to input force',['mass to volume','speed to time','work to heat']]]],
    ['The scientific method', 0, 3, [[0,'What do scientists do to learn about the world?','ask questions and make observations',['guess without looking','never test anything','only read comics']],[0,'Which sense do we use to see how something looks?','sight',['smell','taste','hearing']],[1,'What is a hypothesis?','a testable guess',['a final result','a kind of tool','a lab coat']],[1,'Why do scientists repeat experiments?','to check that results are reliable',['because it is fun','to use more supplies','to make it harder']],[2,'The variable you change on purpose in an experiment is the...','independent variable',['dependent variable','control group','conclusion']],[2,'A control group is...','the group that does not get the change being tested',['the group with the most members','a group of scientists','the first group tested']],[3,'A scientific theory is...','a well-tested explanation backed by lots of evidence',['a random guess','a personal opinion','a law that never changes']],[3,'Which of these is quantitative data?','a measurement of 12.5 cm',['it looks pretty','it smells odd','it feels soft']]]],
    ['Our five senses', 0, 1, [[0,'Which body part do we use to hear?','ears',['eyes','nose','hands']],[0,'Which body part do we use to smell?','the nose',['the ears','the eyes','the elbows']],[1,'Which part of the eye lets light in?','the pupil',['the eyelid','the eyebrow','the eyelash']],[1,'Which sense tells you if something is rough or smooth?','touch',['sight','hearing','taste']]]],
    ['Rocks and soil', 0, 3, [[0,'Which of these is a rock?','granite',['milk','a leaf','a feather']],[1,'What do we call the wearing away of rock by wind and water?','erosion',['evaporation','condensation','gravity']],[1,'Soil is made of tiny rock pieces and...','dead plants and animals',['plastic','metal','glass']],[2,'Which rock forms from cooled lava or magma?','igneous rock',['sedimentary rock','metamorphic rock','a fossil']],[2,'Which kind of rock often contains fossils?','sedimentary rock',['igneous rock','metamorphic rock','volcanic glass']],[3,'The slow movement of Earth\'s large plates is called...','plate tectonics',['erosion','weathering','condensation']],[3,'Where do most earthquakes occur?','along plate boundaries',['only at the poles','only in deserts','only in lakes']]]],
    ['Light and sound', 0, 3, [[0,'What do we need in order to see things?','light',['silence','cold','wind']],[0,'Which is louder: a whisper or a shout?','a shout',['a whisper','they are the same','neither makes sound']],[1,'Sound is made when things...','vibrate',['freeze','melt','shrink']],[1,'What forms when light cannot pass through an object?','a shadow',['a sound','a puddle','a magnet']],[2,'Which of these materials is transparent?','clear glass',['wood','metal','cardboard']],[2,'Light travels fastest through...','empty space (a vacuum)',['water','glass','air']],[3,'About how fast does light travel?','300,000 km per second',['340 meters per second','30,000 km per hour','3,000 km per second']],[3,'Light bending as it passes from air into water is called...','refraction',['reflection','diffraction','absorption']]]],
    ['Magnets and electricity', 0, 3, [[0,'Which of these does a magnet attract?','an iron nail',['a wooden spoon','a plastic cup','a rubber band']],[1,'What are the two ends of a magnet called?','poles',['wires','edges','sides']],[1,'Which is a good conductor of electricity?','copper wire',['rubber','plastic','wood']],[2,'What do we call a complete path for electricity?','a circuit',['a battery','a fuse','a switch']],[2,'What happens when two north poles meet?','they push apart',['they stick together','nothing happens','they melt']],[3,'Ohm\'s law is...','V = I \u00D7 R',['F = m \u00D7 a','P = m \u00D7 v','E = h \u00D7 f']],[3,'What is the unit of electric current?','the ampere',['the volt','the ohm','the watt']]]],
    ['Chemistry basics', 2, 3, [[2,'What is the chemical formula for water?','H2O',['CO2','O2','NaCl']],[2,'What is NaCl commonly called?','table salt',['sugar','baking soda','vinegar']],[2,'A mixture where one substance dissolves evenly in another is a...','solution',['compound','element','precipitate']],[2,'Which of these is a chemical change?','burning wood',['melting ice','cutting paper','crushing a can']],[3,'The atomic number tells you the number of...','protons',['neutrons','shells','molecules']],[3,'A pH below 7 means a substance is...','acidic',['basic','neutral','a metal']],[3,'Which bond shares electrons between atoms?','covalent',['ionic','nuclear','gravitational']],[3,'Noble gases like neon are unreactive because...','their outer shell is full',['they have no electrons','they are very heavy','they are liquids']]]],
    ['Genetics and evolution', 2, 3, [[2,'Which molecule carries genetic information?','DNA',['glucose','chlorophyll','oxygen']],[2,'Traits pass from parents to offspring through...','genes',['food','air','water']],[2,'An adaptation is...','a trait that helps an organism survive',['a type of food','a kind of habitat','a disease']],[3,'Who proposed the theory of natural selection?','Charles Darwin',['Isaac Newton','Louis Pasteur','Albert Einstein']],[3,'An organism with two different alleles for a trait is...','heterozygous',['homozygous','mutated','extinct']],[3,'In a Punnett square of Bb \u00D7 Bb, what is the chance of bb?','25%',['50%','75%','0%']]]],
    ['Physics', 3, 3, [[3,'Work is calculated as...','force \u00D7 distance',['mass \u00D7 speed','energy \u00F7 time','force \u00F7 distance']],[3,'Power is the rate of...','doing work',['storing energy','creating mass','changing color']],[3,'Near Earth, free-falling objects accelerate at about...','9.8 m/s\u00B2',['1 m/s\u00B2','98 m/s\u00B2','3 m/s\u00B2']],[3,'Momentum is calculated as...','mass \u00D7 velocity',['mass \u00D7 acceleration','force \u00D7 time\u00B2','mass \u00F7 velocity']],[3,'Which wave needs a medium to travel?','sound',['light','radio waves','X-rays']],[3,'What is the unit of frequency?','hertz',['decibel','joule','pascal']]]]
  ];
  var LEADS = [function () { return ''; }, function () { return P(NAMES) + ' is curious. '; }, function () { return 'In the classroom, ' + P(NAMES) + ' reads: '; }, function () { return 'Quick question for ' + P(NAMES) + ': '; }, function () { return P(NAMES) + ' is doing a science project. '; }, function () { return 'A science quiz asks ' + P(NAMES) + ': '; }, function () { return 'On a nature walk, ' + P(NAMES) + ' wonders: '; }, function () { return 'Lab partners ' + P(NAMES) + ' and ' + P(NAMES) + ' ask: '; }, function () { return 'Think like a scientist. '; }, function () { return P(NAMES) + ' wonders: '; }, function () { return 'In science class, ' + P(NAMES) + ' asks: '; }, function () { return 'At the science fair, ' + P(NAMES) + ' asks: '; }];
  RG.sci = function (p, t) {
    var facts = [];
    SC.forEach(function (c, i) { if ((p.i < 0 || p.i === i) && c[1] <= t && t <= c[2]) facts = facts.concat(c[3]); });
    var near = facts.filter(function (f) { return f[0] <= t && f[0] >= t - 1; });
    var pool = near.length >= 3 ? near : facts.filter(function (f) { return f[0] <= t; });
    var f = P(pool);
    return mc(P(LEADS)() + f[1], f[2], f[3]);
  };
  var SCTOP = {};
  G.forEach(function (g) {
    var t = tierOf(g), L = [];
    SC.forEach(function (c, i) { if (c[1] <= t && t <= c[2]) L.push([c[0], 'sci', { i: i }]); });
    L.push(['Mixed science review', 'sci', { i: -1 }]);
    SCTOP[g] = L;
  });
  var TL = function (s, g) { return s === 'reading' ? RTOP[g] : s === 'science' ? SCTOP[g] : T[g]; };
  var SN = function (s) { return s === 'reading' ? 'Reading' : s === 'science' ? 'Science' : 'Math'; };

  var OK = ['Nice work! That is right.', 'Yes! You got it.', 'Great thinking, that is correct!', 'Well done, spot on!', 'Wonderful, keep going!', 'That is right, nicely done!'];
  var NO = ['Not quite, but good try.', 'Almost there. Mistakes help us learn.', 'Good effort. Let us look at the answer together.', 'That one was tricky. You will get the next one.'];
  var app = document.getElementById('mmc-app');
  if (!app) return;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function qs() { var o = {}; location.search.replace(/^\?/, '').split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); o[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); }); return o; }

  function pickerView(grade, topicIdx, subj) {
    app.setAttribute('data-subj', subj || '');
    if (subj == null) {
      app.innerHTML = '<h1>What would you like to practice?</h1><p class="lead">Choose a subject. Everything is free, with endless questions and no sign-up.</p><div class="grid"><button class="tile s-math" data-subj="math">Math</button><button class="tile s-reading" data-subj="reading">Reading</button><button class="tile s-science" data-subj="science">Science</button></div>'; return;
    }
    if (grade == null) {
      var h = '<button class="back" data-act="subjects">&larr; All subjects</button><h1>' + SN(subj) + ': pick your grade</h1><p class="lead">Choose your grade to see topics that fit what you are learning.</p><div class="grid">';
      G.forEach(function (g) { h += '<button class="tile" data-grade="' + g + '">' + GN(g) + '</button>'; });
      app.innerHTML = h + '</div>'; return;
    }
    if (topicIdx == null) {
      var h2 = '<button class="back" data-act="grades">&larr; All grades</button><h1>' + SN(subj) + ': ' + GN(grade) + ' topics</h1><p class="lead">Pick a topic to practice.</p><div class="topics">';
      TL(subj, grade).forEach(function (t, i) { h2 += '<button class="tile" data-topic="' + i + '">' + esc(t[0]) + '</button>'; });
      app.innerHTML = h2 + '</div>'; return;
    }
    var h3 = '<button class="back" data-act="topics">&larr; ' + GN(grade) + ' topics</button><h1>' + esc(TL(subj, grade)[topicIdx][0]) + '</h1><p class="lead">How many questions would you like to practice?</p><div class="counts">';
    [5, 10, 20].forEach(function (n) { h3 += '<button class="tile" data-count="' + n + '">' + n + ' questions</button>'; });
    h3 += '</div><form class="custom" id="custom"><label for="cn">Or choose your own number:</label><input type="number" id="cn" min="1" max="100" value="15"><button class="btn" type="submit">Start practicing</button></form>';
    app.innerHTML = h3;
  }
  function go(s, g, t, n) { location.href = 'practice.html?s=' + s + '&g=' + encodeURIComponent(g) + '&t=' + t + '&n=' + n; }

  if (app.getAttribute('data-page') === 'grades') {
    var st = { s: null, g: null, t: null };
    app.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.subj) { st.s = b.dataset.subj; st.g = null; pickerView(null, null, st.s); window.scrollTo(0, 0); }
      else if (b.dataset.grade) { st.g = b.dataset.grade; st.t = null; pickerView(st.g, null, st.s); window.scrollTo(0, 0); }
      else if (b.dataset.topic) { st.t = Number(b.dataset.topic); pickerView(st.g, st.t, st.s); window.scrollTo(0, 0); }
      else if (b.dataset.count) go(st.s, st.g, st.t, b.dataset.count);
      else if (b.dataset.act === 'subjects') { st.s = null; st.g = null; pickerView(null, null, null); }
      else if (b.dataset.act === 'grades') { st.g = null; pickerView(null, null, st.s); }
      else if (b.dataset.act === 'topics') { st.t = null; pickerView(st.g, null, st.s); }
    });
    app.addEventListener('submit', function (e) {
      e.preventDefault(); var n = Math.round(Number(document.getElementById('cn').value));
      if (!(n >= 1)) n = 10; if (n > 100) n = 100; go(st.s, st.g, st.t, n);
    });
    pickerView(null, null, null);
    return;
  }

  /* practice page */
  var Q = qs(), g = Q.g, ti = Number(Q.t), total = Math.round(Number(Q.n)), subj = Q.s === 'reading' ? 'reading' : Q.s === 'science' ? 'science' : 'math';
  app.setAttribute('data-subj', subj);
  if (!TL(subj, g) || !TL(subj, g)[ti] || !(total >= 1)) {
    app.innerHTML = '<h1>Practice</h1><p class="lead">Pick a grade, a topic and how many questions you want, and your practice starts right here.</p><a class="btn" href="grades.html">Choose a grade</a>';
    return;
  }
  if (total > 100) total = 100;
  var topic = TL(subj, g)[ti], idx = 0, right = 0, cur = null, answered = false;
  var seenKey = 'mmc.seen.' + subj + '.' + g + '.' + ti, session = {}, sessionN = 0, recent = [];
  try { recent = JSON.parse(localStorage.getItem(seenKey) || '[]'); if (!Array.isArray(recent)) recent = []; } catch (e) { recent = []; }
  function qKey(r) { var s = String(r.q || '') + '|' + String(r.passage || '') + '|' + (r.opts ? r.opts.slice().sort().join('~') : '') + '|' + String(r.show != null ? r.show : (r.a != null ? r.a : '')); s = s.toLowerCase().replace(/\s+/g, ' ').trim(); var h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + s.length; }
  function genQ() { var r; try { r = subj !== 'math' ? RG[topic[1]](topic[2], tierOf(g)) : K[topic[1]](topic[2]); } catch (e) { r = subj === 'reading' ? RG.vocab({ k: 'def' }, 0) : subj === 'science' ? RG.sci({ i: -1 }, 0) : K.add({ lo: 1, hi: 10 }); } return r; }
  function nextQ() {
    var r, k, i, ok = false;
    for (i = 0; i < 300; i++) { r = genQ(); k = qKey(r); if (!session[k] && recent.indexOf(k) < 0) { ok = true; break; } }
    if (!ok) { for (i = 0; i < 300; i++) { r = genQ(); k = qKey(r); if (!session[k]) { ok = true; break; } } if (ok) recent = []; }
    session[k] = 1; sessionN++; recent.push(k); if (recent.length > 400) recent = recent.slice(-400);
    try { localStorage.setItem(seenKey, JSON.stringify(recent)); } catch (e) {}
    return r;
  }
  function renderMC() {
    var h = '<div class="card"><div class="meta"><span>' + SN(subj) + ' \u00B7 ' + GN(g) + ' \u00B7 ' + esc(topic[0]) + '</span><span>Question ' + (idx + 1) + ' of ' + total + '</span></div><div class="bar"><i style="width:' + Math.round(idx / total * 100) + '%"></i></div>';
    if (cur.passage) h += '<div class="passage">' + esc(cur.passage) + '</div>';
    h += '<p class="question">' + esc(cur.q) + '</p><div class="opts">';
    cur.opts.forEach(function (o, i) { h += '<button type="button" class="tile opt" data-opt="' + i + '">' + esc(o) + '</button>'; });
    app.innerHTML = h + '</div><div id="fb" aria-live="polite"></div><form class="row" id="f"></form></div>';
  }
  function parse(s) {
    s = String(s).replace(/[$,\s]/g, '').replace(/\u2212/g, '-').replace(/[a-zA-Z\u00B0%]+$/, '');
    var m = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/); if (m) return Number(m[1]) / Number(m[2]);
    return /^-?\d*\.?\d+$/.test(s) ? Number(s) : NaN;
  }
  function render() {
    cur = nextQ(); answered = false;
    if (cur.opts) { renderMC(); return; }
    app.innerHTML = '<div class="card"><div class="meta"><span>' + GN(g) + ' \u00B7 ' + esc(topic[0]) + '</span><span>Question ' + (idx + 1) + ' of ' + total + '</span></div><div class="bar"><i style="width:' + Math.round(idx / total * 100) + '%"></i></div><p class="question">' + esc(cur.q) + '</p><form class="row" id="f"><input type="text" id="ans" inputmode="decimal" autocomplete="off" aria-label="Your answer" placeholder="Your answer"><button class="btn" type="submit" id="go">Check answer</button></form><div id="fb" aria-live="polite"></div></div>';
    document.getElementById('ans').focus();
  }
  function finish() {
    var pct = Math.round(right / total * 100), msg = pct >= 80 ? 'Wonderful work!' : pct >= 50 ? 'Nice effort, you are building real skill.' : 'Every try makes you stronger. Practice again anytime!';
    app.innerHTML = '<div class="card"><h1>All done!</h1><p class="lead">' + msg + '</p><div class="score">' + right + ' / ' + total + '</div><p>You got ' + right + ' of ' + total + ' questions right in ' + esc(topic[0]) + '.</p><div class="actions"><a class="btn" href="practice.html?s=' + subj + '&g=' + encodeURIComponent(g) + '&t=' + ti + '&n=' + total + '">Practice again</a><a class="btn soft" href="grades.html">Choose another topic</a></div></div>';
  }
  app.addEventListener('submit', function (e) {
    e.preventDefault();
    var fb = document.getElementById('fb'), inp = document.getElementById('ans');
    if (!fb) return;
    if (answered) { idx++; if (idx >= total) finish(); else render(); return; }
    var x = parse(inp.value);
    if (isNaN(x)) { fb.innerHTML = '<div class="fb no">Please type your answer as a number first.</div>'; return; }
    var ok = Math.abs(x - cur.v) < (Number.isInteger(cur.v) ? 1e-9 : 0.0051);
    var show = cur.show != null ? cur.show : String(cur.v);
    if (ok) right++;
    answered = true; inp.disabled = true;
    fb.innerHTML = '<div class="fb ' + (ok ? 'ok' : 'no') + '">' + (ok ? P(OK) : P(NO) + ' The answer is ' + esc(show) + '.') + '</div>';
    var btn = document.getElementById('go'); btn.textContent = idx + 1 >= total ? 'See my results' : 'Next question'; btn.focus();
  });
  app.addEventListener('click', function (e) {
    var b = e.target.closest('.opt'); if (!b || answered || !cur || !cur.opts) return;
    var i = Number(b.dataset.opt), ok = i === cur.v, all = app.querySelectorAll('.opt');
    if (ok) right++;
    answered = true;
    all.forEach(function (x, j) { x.disabled = true; if (j === cur.v) x.classList.add('good'); else if (j === i) x.classList.add('bad'); });
    document.getElementById('fb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'no') + '">' + (ok ? P(OK) : P(NO) + ' The answer is ' + esc(cur.show) + '.') + '</div>';
    document.getElementById('f').innerHTML = '<button class="btn" type="submit" id="go">' + (idx + 1 >= total ? 'See my results' : 'Next question') + '</button>';
    document.getElementById('go').focus();
  });
  render();
})();
