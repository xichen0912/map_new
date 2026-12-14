/* Berkeley Looks Out · live link between phones and the projected wall.
   Uses public MQTT brokers over secure websockets (no account needed).
   Each person = one retained message on  berkeleylooksout/v1/<room>/p/<id>
   The id is a hash of the email, so the email itself is never sent. */
window.BLO = (function(){
  var qs = new URLSearchParams(location.search);
  var ROOM = (qs.get('room') || 'jacobs-hall').replace(/[^a-z0-9_-]/gi, '').toLowerCase() || 'jacobs-hall';
  var BROKERS = (qs.get('broker') || 'wss://broker.hivemq.com:8884/mqtt,wss://test.mosquitto.org:8081/mqtt').split(',');
  /* ?offline=1 → no broker at all: pages open in the same browser talk to each other directly
     (BroadcastChannel), and "retained" messages are kept in this browser's localStorage.
     Used by present.html?drive=1&offline=1, where the wall and both phones run on one computer. */
  var OFFLINE = qs.has('offline') && 'BroadcastChannel' in window;
  if (OFFLINE) BROKERS = ['local'];
  var ROOT = 'berkeleylooksout/v1/' + ROOM + '/';
  var BASE = ROOT + 'p/';
  /* meeting places offered when someone accepts a request — edit freely */
  var SPOTS = (qs.get('spots') ? qs.get('spots').split('|') : ['Lobby, by the resource wall','Makerspace, ground floor','Commons, 2nd floor','Studios, 3rd floor','Front steps, outside']);
  var FA = 'f‌irst aid';
  var KINDS = [['kit',FA],['helmet','NERT verified'],['bike','bike repairs'],['wrench','basic repairs'],['plant','plant care'],['laptop','tech help'],['pot','cooking'],['books','study help'],['camera','photography'],['bubble','speaks a language'],['tent','camping gear'],['heart','listening ear']];
  function label(k){ for (var i=0;i<KINDS.length;i++) if (KINDS[i][0]===k) return KINDS[i][1]; return k; }

  function fallbackHash(s){ var h1=0x811c9dc5, h2=0x01000193; for (var i=0;i<s.length;i++){ h1=Math.imul(h1^s.charCodeAt(i),16777619); h2=Math.imul(h2+s.charCodeAt(i),2654435761); } return ((h1>>>0).toString(16)+(h2>>>0).toString(16)).padStart(16,'0'); }
  function uidFor(email){
    var s = email.trim().toLowerCase() + '|berkeley-looks-out';
    if (window.crypto && crypto.subtle && window.isSecureContext){
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function(b){
        return Array.from(new Uint8Array(b)).slice(0,8).map(function(x){ return x.toString(16).padStart(2,'0'); }).join('');
      });
    }
    return Promise.resolve(fallbackHash(s));
  }

  /* the offline stand-in for an MQTT client: same calls (connect, subscribe, publish, on) */
  function matches(filter, topic){
    var f = filter.split('/'), t = topic.split('/');
    for (var i = 0; i < f.length; i++){
      if (f[i] === '#') return true;
      if (i >= t.length) return false;
      if (f[i] !== '+' && f[i] !== t[i]) return false;
    }
    return f.length === t.length;
  }
  var STORE = 'blo-offline-retained';
  function readStore(){ try { return JSON.parse(localStorage.getItem(STORE) || '{}'); } catch(e){ return {}; } }
  function localClient(){
    var handlers = {}, filters = [], bc = new BroadcastChannel('blo-offline');
    var c = {connected:false,
      on:function(ev, fn){ (handlers[ev] = handlers[ev] || []).push(fn); return c; },
      subscribe:function(filter){
        if (filters.indexOf(filter) < 0) filters.push(filter);
        var st = readStore();
        Object.keys(st).forEach(function(topic){ if (matches(filter, topic)) setTimeout(function(){ emit('message', topic, st[topic]); }, 0); });
      },
      publish:function(topic, payload, opts){
        if (opts && opts.retain){ var st = readStore(); if (payload === '') delete st[topic]; else st[topic] = payload; try { localStorage.setItem(STORE, JSON.stringify(st)); } catch(e){} }
        bc.postMessage({topic:topic, payload:payload});
        setTimeout(function(){ deliver(topic, payload); }, 0);   // like MQTT, you also hear your own messages
      }};
    function emit(ev){ var a = Array.prototype.slice.call(arguments, 1); (handlers[ev] || []).forEach(function(fn){ fn.apply(null, a); }); }
    function deliver(topic, payload){ if (filters.some(function(f){ return matches(f, topic); })) emit('message', topic, payload); }
    bc.onmessage = function(e){ if (e.data) deliver(e.data.topic, e.data.payload); };
    setTimeout(function(){ c.connected = true; emit('connect'); }, 0);
    return c;
  }

  var clients = [], subs = [], taps = [];
  /* extra listeners by topic prefix (presentation mirror, demo reset); they never reach onMessage/onOther */
  function on(prefix, fn){ taps.push([prefix, fn]); subscribe(prefix ? prefix.replace(/\/?$/, '/#') : '#'); }
  function subscribe(suffix){ if (subs.indexOf(suffix) < 0) subs.push(suffix); clients.forEach(function(c){ if (c.connected) c.subscribe(ROOT + suffix, {qos:1}); }); }
  function connect(opts){
    opts = opts || {};
    var up = 0;
    function status(){ opts.onStatus && opts.onStatus(up, clients.length); }
    clients = BROKERS.map(function(url){
      var c = OFFLINE ? localClient() : mqtt.connect(url, {clientId:'blo-' + Math.random().toString(16).slice(2,10), reconnectPeriod:3000, connectTimeout:8000, clean:true, keepalive:30});
      c._up = false;
      c.on('connect', function(){
        if (!c._up){ c._up = true; up++; status(); }
        if (opts.subscribe) c.subscribe(BASE + (opts.subscribe === true ? '+' : opts.subscribe), {qos:1});
        subs.forEach(function(s){ c.subscribe(ROOT + s, {qos:1}); });
      });
      function down(){ if (c._up){ c._up = false; up--; status(); } }
      c.on('close', down); c.on('offline', down); c.on('error', function(){});
      c.on('message', function(topic, buf){
        var data = null;
        try { data = JSON.parse(buf.toString() || 'null'); } catch(e){ return; }
        var rel = topic.slice(ROOT.length);
        taps.forEach(function(t){ if (rel.indexOf(t[0]) === 0) t[1](rel, data); });
        if (rel.indexOf('mirror/') === 0 || rel.indexOf('ctl/') === 0) return;
        if (!opts.onMessage) return;
        if (rel.indexOf('p/') === 0) opts.onMessage(rel.slice(2), data, rel);
        else if (opts.onOther) opts.onOther(rel, data);
      });
      return c;
    });
    status();
    return clients;
  }
  function send(suffix, obj){ // retained; obj null deletes it
    var payload = obj == null ? '' : JSON.stringify(obj);
    clients.forEach(function(c){ c.publish(ROOT + suffix, payload, {retain:true, qos:1}); });
  }
  function publish(id, obj){ send('p/' + id, obj); }
  /* fast, fire-and-forget (used by the presentation mirror); retain keeps the latest for late joiners */
  function pub(suffix, obj, retain){
    var payload = obj == null ? '' : JSON.stringify(obj);
    clients.forEach(function(c){ if (c.connected) c.publish(ROOT + suffix, payload, {retain:!!retain, qos:0}); });
  }
  return {ROOM:ROOM, ROOT:ROOT, BASE:BASE, KINDS:KINDS, SPOTS:SPOTS, label:label, uidFor:uidFor, connect:connect, publish:publish, send:send, pub:pub, on:on, subscribe:subscribe};
})();

/* pixel icons shared by the phone and the wall */
window.BLO_ICONS = {
  kit:["....####....","....#..#....","############","#..........#","#....##....#","#....##....#","#..######..#","#..######..#","#....##....#","#....##....#","#..........#","############"],
  helmet:[".....####.....","...##.##.##...","..#...##...#..",".#....##....#.",".#....##....#.","#.....##.....#","##############","#............#",".############."],
  bike:["..........###...","...###.....#....","....#.....#.....","....######......","...#.#...#.#....",".###..#.#..###..","#...#..#..#...#.","#..#.#...#.#..#.","#...#.....#...#.",".###.......###.."],
  pot:["..#..#..#...","...#..#..#..","............","...######...",".##########.","#.#......#.#","..#......#..","..#......#..","..#......#..","...######..."],
  plant:[".......###.",".....##..#.","..##.#..#..",".#..##.#...",".#...##....","..#..#.....","...###.....",".....#.....",".....#.....","...#####...","...#...#...","....###...."],
  books:["############","#..........#","############",".##########.",".#........#.",".##########.","############","#..........#","############"],
  laptop:["..##########..","..#........#..","..#........#..","..#........#..","..#........#..","..##########..",".############.","#............#","##############"],
  bubble:[".##########.","#..........#","#.########.#","#..........#","#.######...#","#..........#",".###..#####.","...#.#......","...##.......","...#........"],
  wrench:["........##..",".......#..#.",".......#..##","......#....#",".....#...##.","....#...#...","...#...#....","..#...#.....",".#...#......","#...#.......","#..#........",".##........."],
  camera:["....####.....","############.","#..........#.","#...####...#.","#..#....#..#.","#..#....#..#.","#...####...#.","#..........#.","############."],
  tent:["......#......",".....#.#.....","....#...#....","...#..#..#...","..#..#.#..#..",".#..#...#..#.","#..#.....#..#","#############"],
  heart:[".###...###.","#...#.#...#","#....#....#","#.........#",".#.......#.","..#.....#..","...#...#...","....#.#....",".....#....."],
  plus:["....##....","....##....","....##....","##########","##########","....##....","....##....","....##...."]
};
