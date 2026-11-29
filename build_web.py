# Arma web/ a partir de Index.html: es lo que va dentro de la app de Android (APK)
import os, re, json, hashlib
raiz = os.path.dirname(os.path.abspath(__file__))
os.system('python3 ' + os.path.join(raiz, 'build.py'))
html = open(os.path.join(raiz, 'Index.html'), encoding='utf-8').read()
cfg = json.load(open(os.path.join(raiz, 'config_web.json'), encoding='utf-8'))
version = hashlib.md5(html.encode()).hexdigest()[:8]
cabeza = ('<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#1b1916">\n'
          '<link rel="icon" href="iconos/icono-192.png">\n<link rel="apple-touch-icon" href="iconos/icono-192.png">\n'
          '<script>window.GALAXIA_FIREBASE = ' + json.dumps(cfg.get('firebase', '')) + ';</script>\n')
html = html.replace('</head>', cabeza + '</head>', 1)
pie = ("<script>if ('serviceWorker' in navigator && !window.Capacitor) navigator.serviceWorker.register('sw.js').then(r => {"
       "r.onupdatefound = () => { const w = r.installing; w.onstatechange = () => { if (w.state === 'installed' && navigator.serviceWorker.controller) { "
       "const d = document.createElement('div'); d.className = 'toast'; d.style.cursor = 'pointer'; d.textContent = '¡Llegó una actualización! Toca para cargarla.'; d.onclick = () => location.reload(); (document.getElementById('app') || document.body).appendChild(d); } }; }; });</script>\n")
html = html.replace('</body>', pie + '</body>', 1)
w = os.path.join(raiz, 'web'); os.makedirs(w, exist_ok=True)
open(os.path.join(w, 'index.html'), 'w', encoding='utf-8').write(html)
open(os.path.join(w, 'manifest.webmanifest'), 'w', encoding='utf-8').write(json.dumps({
  'name': cfg.get('nombre', 'Juego de Galaxia'), 'short_name': cfg.get('corto', 'Galaxia'), 'start_url': './', 'scope': './',
  'display': 'standalone', 'orientation': 'portrait', 'background_color': '#1b1916', 'theme_color': '#1b1916', 'lang': 'es',
  'icons': [{'src': 'iconos/icono-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': 'iconos/icono-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any maskable'}]}, ensure_ascii=False, indent=2))
open(os.path.join(w, 'sw.js'), 'w', encoding='utf-8').write("""// Guarda el juego en el celular para que abra rápido y sin internet. Versión: %s
const CACHE = 'galaxia-%s';
const ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'iconos/icono-192.png', 'iconos/icono-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; // el servidor del Versus nunca se guarda
  e.respondWith(fetch(e.request).then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return r; }).catch(() => caches.match(e.request)));
});
""" % (version, version))
print('web/ armada, versión', version, '·', len(html) // 1024, 'KB')
