# Arma Index.html (un solo archivo para Apps Script) a partir de src/
import os
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'src')
r = lambda f: open(os.path.join(d, f), encoding='utf-8').read()
js = [f for f in ['datos.js', 'misiones.js', 'cartas.js', 'paquetes_nuevos.js', 'paquetes_mas.js', 'eventos_mas.js', 'cartas_nuevas.js', 'misiones_mas.js', 'escenas.js', 'versus_cartas.js', 'imagenes.js','historia.js', 'secundarias.js', 'arte.js', 'juego.js', 'sistema.js', 'versus.js', 'versus_historia.js', 'sistema_vivo.js', 'ficha_mision.js', 'recuerdos.js'] if os.path.exists(os.path.join(d, f))]
html = r('cabeza.html') + '\n<style>\n' + r('estilos.css') + '\n</style>\n' + r('cuerpo.html') + '\n<script>\n' + '\n'.join(r(f) for f in js) + '\n</script>\n' + r('pie.html')
open(os.path.join(os.path.dirname(d), 'Index.html'), 'w', encoding='utf-8').write(html)
print('Index.html armado:', len(html.splitlines()), 'líneas,', ', '.join(js))
