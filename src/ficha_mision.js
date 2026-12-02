/* ================== FICHA DE MISIÓN ==================
   Al tocar una misión se abre una carta antes de viajar.
   La primera vez solo muestra el destino. Desde la segunda vez muestra cuánto encontraste
   y cuánto falta (recuerdos, cartas, logros, minihistorias, final alternativo, secundarias),
   sin decir dónde está lo que falta. */
function buscarFrags(x, set, prof){
  if (!x || prof > 6) return set;
  if (Array.isArray(x)) { x.forEach(y => buscarFrags(y, set, prof + 1)); return set; }
  if (typeof x === 'object') {
    if (typeof x.cond === 'function' && /=>\s*false\s*$/.test(x.cond.toString())) return set; // cartas que la historia reemplazó
    Object.entries(x).forEach(([k, v]) => { if (k === 'frag' && typeof v === 'number') set.add(v); else if (typeof v === 'object') buscarFrags(v, set, prof + 1); });
  }
  return set;
}
function fragsDeMision(m){
  const set = new Set();
  buscarFrags(m.fijos, set, 0); buscarFrags(m.final, set, 0);
  try { if (LLEGADAS[m.id] && m.id !== 11) buscarFrags(LLEGADAS[m.id](), set, 0); } catch (e) {}
  Object.values(typeof MOMENTOS !== 'undefined' ? MOMENTOS : {}).forEach(M => { if (M.mision === m.id && !(m.id !== 11 && String(M.mision) === '11')) buscarFrags(M.cartas, set, 0); });
  if (m.id === 11) ['gen1', 'gen2'].forEach(k => buscarFrags(MOMENTOS[k].cartas, set, 0));
  if (m.id === 10) buscarFrags(MOMENTOS.exodo.cartas, set, 0);
  return [...set].sort((a, b) => a - b);
}
const jugada = m => (save.jugadas || []).includes(m.id) || save.misiones.includes(m.id) || (save.secundarias || []).includes(m.id);
function fichaMision(m, jugar){
  const fr = fragsDeMision(m), tengo = new Set(save.fragmentos);
  const img = IMG[m.carta] ? '<img src="' + IMG[m.carta] + '" alt="">' : '<b>🚀</b>';
  const o = {ico:img, etq:m.sec ? 'MISIÓN SECUNDARIA' : m.tutorial ? 'MISIÓN 0' : 'MISIÓN ' + m.id, tit:m.nombre, txt:m.intro || '', filas:[['Viaje', m.dura || '']]};
  if (jugada(m)) {
    const cuenta = (n, t) => n + ' de ' + t + (n >= t ? ' ✓' : '');
    if (fr.length) o.filas.push(['Recuerdos', cuenta(fr.filter(f => tengo.has(f)).length, fr.length) + '<span class="fm-chips">' + fr.map(f => tengo.has(f) ? '<button class="fm-chip" data-frag="' + f + '">🧠 ' + f + '</button>' : '<span class="fm-chip off">???</span>').join('') + '</span>']);
    const cartas = [m.carta].concat(...(m.logros || []).map(l => l.cartas || [])).concat(m.premio && m.premio.carta ? [m.premio.carta] : []).filter(Boolean);
    const cu = [...new Set(cartas)];
    o.filas.push(['Cartas', cuenta(cu.filter(c => save.cartas.includes(c)).length, cu.length) + '<span class="fm-chips">' + cu.map(c => save.cartas.includes(c) ? '<span class="fm-chip">' + (CARTAS[c] ? CARTAS[c].e + ' ' : '') + c + '</span>' : '<span class="fm-chip off">???</span>').join('') + '</span>']);
    if ((m.logros || []).length) o.filas.push(['Logros', cuenta(m.logros.filter(l => save.logros.includes(l.id)).length, m.logros.length) + '<span class="fm-chips">' + m.logros.map(l => save.logros.includes(l.id) ? '<span class="fm-chip">🏆 ' + l.n + '</span>' : '<span class="fm-chip off">???</span>').join('') + '</span>']);
    const paqs = Object.keys(PAQUETES).filter(k => PAQUETES[k].desde === m.id);
    if (!m.sec && paqs.length) o.filas.push(['Minihistorias', cuenta(paqs.filter(tienePaq).length, paqs.length) + '<span class="fm-chips">' + paqs.map(k => tienePaq(k) ? '<span class="fm-chip">' + PAQUETES[k].n + '</span>' : '<span class="fm-chip off">???</span>').join('') + '</span>']);
    const alt = Object.keys(FINALES_ALT).filter(k => FINALES_ALT[k].m === m.id);
    if (alt.length) o.filas.push(['Final alternativo', alt.map(k => (save.finalesAlt || []).includes(k) ? FINALES_ALT[k].n + ' ✓' : '???').join(' · ')]);
    if (!m.sec) { const sec = SECUNDARIAS.filter(s => s.base === m.id); if (sec.length && save.misiones.includes(m.id)) o.filas.push(['Secundarias', cuenta(sec.filter(s => (save.secundarias || []).includes(s.id)).length, sec.length)]); }
  } else o.pie = 'Primera vez a este destino. Lo que descubras quedará anotado aquí.';
  o.boton = jugada(m) ? 'Volver a jugar' : 'Jugar';
  o.cerrar = true;
  cartaAvisoFicha(o, jugar);
}
/* Igual que cartaAviso, pero con botón Jugar y la opción de cerrar */
function cartaAvisoFicha(o, jugar){
  const m = document.createElement('div'); m.className = 'modal aviso ficha';
  m.innerHTML = '<div class="av-carta"><button class="fm-x" aria-label="Cerrar">✕</button><div class="av-arte">' + o.ico + '</div><small class="av-etq">' + o.etq + '</small><strong>' + o.tit + '</strong>' + (o.txt ? '<p>' + o.txt + '</p>' : '') +
    '<div class="av-filas">' + o.filas.filter(f => f[1]).map(f => '<div><span>' + f[0] + '</span><b>' + f[1] + '</b></div>').join('') + '</div>' + (o.pie ? '<small class="av-pie">' + o.pie + '</small>' : '') + '<button class="btn fm-jugar">' + o.boton + '</button></div>';
  m.querySelector('.fm-x').onclick = () => m.remove();
  m.onclick = e => { if (e.target === m) m.remove(); };
  m.querySelector('.fm-jugar').onclick = () => { m.remove(); jugar(); };
  m.querySelectorAll('[data-frag]').forEach(b => b.onclick = () => RECUERDOS[b.dataset.frag] ? revivirRecuerdo(+b.dataset.frag) : cartaAviso({ico:'<b>🧠</b>', etq:'RECUERDO', tit:'Fragmento de memoria ' + b.dataset.frag, txt:'«' + FRAGMENTOS[b.dataset.frag] + '»'}));
  $('app').appendChild(m);
}
/* Las misiones abren su ficha antes de viajar, y se anota que ya la jugaste */
const _iniciar0 = iniciar;
iniciar = function(m){ save.jugadas = [...new Set((save.jugadas || []).concat(m.id))]; return _iniciar0.apply(this, arguments); };
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('#vista .mision[data-m], #vista .mision[data-s]');
  if (!b || b.disabled) return;
  e.stopImmediatePropagation(); e.preventDefault();
  const m = b.dataset.m != null ? MISIONES[+b.dataset.m] : SEC_POR_ID[b.dataset.s];
  if (m) fichaMision(m, () => iniciar(m));
}, true);
