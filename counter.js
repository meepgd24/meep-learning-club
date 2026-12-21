(function () {
  var el = document.getElementById('mmc-count');
  if (!el) return;
  var KEY = 'mmc-local-visits';
  function show(n) { el.textContent = Number(n).toLocaleString('en-US'); }
  function local() {
    var n = 0;
    try {
      n = parseInt(localStorage.getItem(KEY) || '0', 10) || 0;
      if (sessionStorage.getItem('mmc-visited') !== '1') { n++; localStorage.setItem(KEY, String(n)); sessionStorage.setItem('mmc-visited', '1'); }
    } catch (e) { n = n || 1; }
    show(n || 1);
  }
  var seen = false;
  try { seen = sessionStorage.getItem('mmc-visited') === '1'; } catch (e) {}
  var url = 'https://api.counterapi.dev/v1/meeplearningclub/visits/' + (seen ? '' : 'up');
  var done = false;
  var timer = setTimeout(function () { if (!done) { done = true; local(); } }, 4000);
  fetch(url).then(function (r) { if (!r.ok) throw new Error('bad'); return r.json(); }).then(function (d) {
    if (done) return; done = true; clearTimeout(timer);
    if (typeof d.count !== 'number') throw new Error('bad');
    show(d.count);
    try { sessionStorage.setItem('mmc-visited', '1'); } catch (e) {}
  }).catch(function () { if (!done) { done = true; clearTimeout(timer); local(); } });
})();
