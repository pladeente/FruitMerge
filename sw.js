/* Overripe service worker: network first so updates show straight away, cache as offline fallback. */
const CACHE = 'fruit-merge-v388';
const CORE = ['./', './index.html', './load-film.js', './load-snd.js', './load-up.png', './load-side.png', './load-cast.png', './icons.js', './icons24.js', './rogue.js', './font.css', './style.css', './core.js', './turn.js', './draw.js', './backs.js', './shop-backs.js', './jars.js', './fx.js', './engine.js', './app.js', './social.js','./menus.js', './pets.js', './ripe.png', './jaranim.png', './maps.js', './shop-looks.js', './award-looks.js', './award-looks2.js', './mapkit.js', './mapset.js', './lodestone.js', './kraken.js', './bossbook.js', './rogue-ui.js', './wide.js', './pc.js', './wide.css', './wide-ui.js', './pckit.js', './pcmenu.js', './pcmenu2.js', './pcmenu3.js', './pcmenu4.js', './pcmenu5.js', './challenge.js', './emoji.js', './together.js', './coop.js', './shopfront.js', './bag.js', './counters.js', './bagfx.js', './curses.js', './curses2.js', './mealy-wool.js', './splash.js', './splash2.js', './splash3.js', './splash4.js', './splash5.js', './splash6.js', './splash7.js', './splash8.js', './splash9.js', './var-looks.js', './var-hybrids.js', './var-merge.js', './lines.js', './scalper.js', './regular.js', './swindler.js', './npc.js', './ends.js', './daily.js', './demo.js', './ends/side-cleared.png', './ends/side-cleared-loop.png', './ends/side-won.png', './ends/side-won-loop.png', './ends/side-lost.png', './ends/side-lost-loop.png', './ends/up-cleared.png', './ends/up-cleared-loop.png', './ends/up-won.png', './ends/up-won-loop.png', './ends/up-lost.png', './ends/up-lost-loop.png', './wide-ui.css', './pc.css', './boss-helix.js', './boss-slime.js', './boss-bleak.js', './boss-masks.js', './boss-negative.js', './boss-moo.js', './boss-maestro.js', './boss-weaver.js', './boss-rival.js', './boss-portrait.js', './boss-whale.js', './boss-anansi.js', './boss-reaper.js', './boss-queen.js', './boss-melon.js', './boss-spawn.js', './boss-react.js', './boss-react2.js', './boss-react3.js', './boss-react4.js', './boss-react5.js', './boss-snd.js', './pxui.js', './glue.js', './tutorial.js', './dev.js', './boot.js', './fruits.png', './boulder.png', './skins/silver.png', './skins/mutant.png', './skins/gold.png', './skins/rot.png', './skins/mono.png', './skins/eden.png', './skins/spec.png', './skins/cut.png', './skins/sweet.png', './skins/tide.png', './skins/rogues.png', './caterpillar.png', './logo.png', './fbadge.png', './fbadge0.png', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, {cache: 'no-cache'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return; /* leaves Firebase alone */
  /* v1.144.2: cache 'no-cache' makes the browser ask the server every time (a cheap 304 when nothing changed), so a phone's HTTP cache can never hold back an update */
  e.respondWith(fetch(req, {cache: 'no-cache'}).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))));
});
