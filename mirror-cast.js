/* Berkeley Looks Out · presentation mirror, phone side.
   Only runs when the phone page is opened with ?as=A (or B …), e.g. demo.html?room=demo&as=A.
   It sends what the screen shows right now (the rendered page, form values, scroll, taps)
   to  berkeleylooksout/v1/<room>/mirror/<as>/…  so present.html can show the same screen live.
   Public phones (no ?as=) send nothing. */
(function(){
  var qs = new URLSearchParams(location.search);
  var AS = (qs.get('as') || '').replace(/[^a-z0-9]/gi, '').slice(0, 4).toUpperCase();
  if (!AS || !window.BLO) return;
  var T = 'mirror/' + AS + '/';
  var seq = 0, timer = 0, lastSent = 0, lastKey = '';
  var scrolled = new Set();

  function snap(force){
    timer = 0;
    var src = document.body, cl = src.cloneNode(true);
    /* form values live in properties, not attributes: copy them over */
    var a = src.querySelectorAll('input,textarea,select'), b = cl.querySelectorAll('input,textarea,select');
    for (var i = 0; i < a.length; i++){
      var el = a[i], c = b[i]; if (!c) continue;
      if (el.type === 'checkbox' || el.type === 'radio'){ if (el.checked) c.setAttribute('checked', ''); else c.removeAttribute('checked'); }
      else if (el.tagName === 'TEXTAREA') c.textContent = el.value;
      else c.setAttribute('value', el.value);
    }
    /* inner scroll positions (sheets, the wall viewer) */
    if (scrolled.size){
      var all = src.getElementsByTagName('*'), call = cl.getElementsByTagName('*');
      scrolled.forEach(function(el){
        if (!src.contains(el)) { scrolled.delete(el); return; }
        var idx = Array.prototype.indexOf.call(all, el); if (idx < 0 || !call[idx]) return;
        if (el.scrollTop) call[idx].setAttribute('data-msy', Math.round(el.scrollTop));
        if (el.scrollLeft) call[idx].setAttribute('data-msx', Math.round(el.scrollLeft));
      });
    }
    var fo = document.activeElement;
    if (fo && fo !== document.body && src.contains(fo)){
      var idx2 = Array.prototype.indexOf.call(src.getElementsByTagName('*'), fo);
      var cf = cl.getElementsByTagName('*')[idx2]; if (cf) cf.setAttribute('data-mfocus', '');
    }
    Array.prototype.forEach.call(cl.querySelectorAll('script,noscript'), function(n){ n.remove(); });
    var html = cl.innerHTML;
    var sec = document.querySelector('main section:not([hidden])');
    var st = {v:1, seq:++seq, ts:Date.now(), w:innerWidth, h:innerHeight, sx:Math.round(scrollX), sy:Math.round(scrollY),
      cls:document.documentElement.className, bcls:document.body.className, scr:sec ? sec.id : '', html:html};
    var key = html + '|' + st.w + 'x' + st.h + '|' + st.sx + ',' + st.sy;
    if (!force && key === lastKey) return;
    lastKey = key; lastSent = Date.now();
    /* the page is ~80 KB of markup; gzip brings it to a few KB so taps feel instant on phone data */
    if (window.CompressionStream && window.FileReader){
      new Response(new Blob([html]).stream().pipeThrough(new CompressionStream('gzip'))).blob().then(function(z){
        var fr = new FileReader();
        fr.onload = function(){ delete st.html; st.z = String(fr.result).split(',')[1]; BLO.pub(T + 's', st, true); };
        fr.readAsDataURL(z);
      }).catch(function(){ BLO.pub(T + 's', st, true); });
    } else BLO.pub(T + 's', st, true);
  }
  function schedule(){
    if (timer) return;
    timer = setTimeout(snap, Math.max(0, 100 - (Date.now() - lastSent)));
  }

  new MutationObserver(schedule).observe(document.body, {subtree:true, childList:true, attributes:true, characterData:true});
  addEventListener('input', schedule, true);
  addEventListener('change', schedule, true);
  addEventListener('resize', schedule);
  addEventListener('scroll', function(e){ var t = e.target; if (t && t.nodeType === 1) scrolled.add(t); schedule(); }, true);
  /* keep the retained copy fresh, so the presentation screen can join late and see it is live */
  setInterval(function(){ snap(true); }, 4000);
  setTimeout(function(){ snap(true); }, 1200);

  /* taps show as a ring on the presentation screen */
  addEventListener('pointerdown', function(e){
    BLO.pub(T + 't', {x:Math.round(e.clientX), y:Math.round(e.clientY), ts:Date.now()}, false);
  }, true);

  /* "Reset demo" on the presentation screen sets a new reset id (kept on the broker).
     A phone whose saved id differs starts over: right away if it is open, or the next time it is opened,
     even if its tab was closed during the reset (demo rooms only). */
  var EK = 'blo-demo2-epoch';
  BLO.on('ctl/', function(rel, d){
    if (rel !== 'ctl/epoch' || !d || !d.id || BLO.ROOM === 'jacobs-hall') return;
    var mine = null; try { mine = localStorage.getItem(EK); } catch(e){}
    if (mine === d.id) return;
    var had = false, old = null;
    try {
      old = JSON.parse(localStorage.getItem('blo-demo2-me') || 'null');
      Object.keys(localStorage).forEach(function(k){ if (k.indexOf('blo-demo2-') === 0){ if (k !== EK) had = true; localStorage.removeItem(k); } });
      localStorage.setItem(EK, d.id);
    } catch(e){}
    if (!had) return;                                   // a fresh phone: nothing to clear
    if (old && old.id) BLO.publish(old.id, null);         // take the old bear off the wall, in case it just reappeared
    BLO.pub(T + 's', null, true);
    setTimeout(function(){ location.reload(); }, 400);
  });
})();
