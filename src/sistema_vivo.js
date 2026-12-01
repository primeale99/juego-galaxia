/* ================== SISTEMA SOLAR VIVO ==================
   El sistema sigue funcionando aunque no juegues:
   - Producción en tiempo real: cada planeta llena su almacén y brilla cuando hay algo para recoger.
   - Un edificio por planeta, con niveles, para que produzca más.
   - Expediciones: mandas una nave, vuelve con recursos y una pequeña historia. Cada nave recarga 3 horas.
   - Eventos del sistema que se deciden con una carta.
   - Defensa: las naves sin gente atacan y tú refuerzas los escudos.
   - Objetivos diarios.
   - Tutoriales guiados del Sistema Solar y del Versus. */
const HORA = 3600000;
const SV_CICLO = 8 * HORA;          // cada 8 horas un planeta produce lo de una órbita
const SV_TOPE = 3;                  // el almacén guarda hasta 3 ciclos (un día)
const SV_RECARGA = 3 * HORA;        // una nave vuelve a estar lista 3 horas después de salir
const EDIF_MAX = 5;

function sv(){
  const s = save.sv || (save.sv = {t:Date.now(), alm:{}, edif:{}, naves:[], evento:null, proxEvento:Date.now() + HORA, ataque:null, proxAtaque:Date.now() + 6 * HORA, escudo:0, refuerzo:0, diarios:null, tuto:{}, log:[]});
  ['alm', 'edif', 'tuto'].forEach(k => s[k] = s[k] || {}); s.naves = s.naves || []; s.log = s.log || [];
  return s;
}
const productores = () => save.cartas.filter(c => CARTAS[c] && CARTAS[c].prod);
function nombreEdif(c){
  const t = CARTAS[c].tipo, r = Object.keys(CARTAS[c].prod)[0];
  if (c === 'El Sol') return 'Anillo de paneles';
  if (c === 'Ío') return 'Forja de magma';
  if (t === 'golpe') return 'Mina de asteroide';
  if (r === 'Gas') return 'Colector de gas';
  if (r === 'Hielo') return t === 'luna' ? 'Base de hielo' : 'Pozo de hielo';
  if (r === 'Cristal') return 'Mina de cristal';
  if (r === 'Polvo estelar') return 'Observatorio';
  return t === 'luna' ? 'Base lunar' : 'Mina';
}
const factorProd = c => (1 + 0.5 * (nivel(c) - 1)) * (1 + 0.5 * (sv().edif[c] || 0)) * (sv().pausa && sv().pausa[c] > Date.now() ? 0 : 1);
const costoEdif = c => { const n = (sv().edif[c] || 0) + 1; const k = {Metal:4 * n, 'Energía':2 * n}; if (n >= 3) k.Cristal = n - 1; return k; };

/* Avanza el tiempo: llena almacenes, prepara eventos y ataques */
function svTick(){
  const s = sv(), ahora = Date.now(), dt = Math.max(0, Math.min(ahora - s.t, 7 * 24 * HORA));
  s.t = ahora;
  productores().forEach(c => {
    const a = s.alm[c] || (s.alm[c] = {}), f = factorProd(c);
    Object.entries(CARTAS[c].prod).forEach(([r, v]) => { const tope = v * SV_TOPE * Math.max(1, f); a[r] = Math.min(tope, (a[r] || 0) + v * f * dt / SV_CICLO); });
  });
  if (!s.evento && ahora >= s.proxEvento && save.misiones.includes(1)) { s.evento = SIS_EV[Math.floor(Math.random() * SIS_EV.length)].k; }
  if (tienePaq('fantasmas')) {
    if (!s.ataque && ahora >= s.proxAtaque) { s.ataque = {llega:ahora + 2 * HORA, fuerza:2 + Math.floor(save.misiones.length / 2) + Math.floor(Math.random() * 4)}; s.proxAtaque = s.ataque.llega + 8 * HORA; }
    if (s.ataque && ahora >= s.ataque.llega) resolverAtaque();
  }
  diarios(); guardar();
}
const listo = c => Object.values(sv().alm[c] || {}).some(v => v >= 1);
function recoger(c){
  const a = sv().alm[c] || {}, got = {};
  Object.entries(a).forEach(([r, v]) => { const n = Math.floor(v); if (n > 0) { got[r] = n; a[r] = v - n; save.recursos[r] = (save.recursos[r] || 0) + n; } });
  const total = Object.values(got).reduce((x, y) => x + y, 0);
  if (total) svProgreso('recoger', total);
  return got;
}
const txtRec = o => Object.entries(o).map(([k, n]) => (n > 0 ? '+' : '') + n + ' ' + ico(k) + k).join(' · ');

/* ---------- EXPEDICIONES ---------- */
const naveSlots = () => 1 + ((save.modulo || 0) >= 2 ? 1 : 0) + ((save.modulo || 0) >= 3 ? 1 : 0);
const NAVES_EXP = ['Gaviota', 'Libélula', 'Cometa II'];
function destinos(){ return productores().filter(c => c !== 'El Sol'); }
function duracionExp(c){ const i = Math.max(0, ['Mercurio', 'Venus', 'Luna', 'Marte', 'Fobos', 'Deimos', 'Ceres', 'Vesta', 'Palas', 'Higia', 'Psique', 'Júpiter', 'Ío', 'Europa', 'Ganímedes', 'Calisto', 'Saturno', 'Titán', 'Encélado', 'Urano', 'Miranda', 'Neptuno', 'Tritón', 'Plutón', 'Caronte'].indexOf(c)); return (20 + Math.min(40, i * 2)) * 60000; }
function mandarExp(slot, c){
  const s = sv(); s.naves[slot] = {destino:c, sale:Date.now(), vuelve:Date.now() + duracionExp(c), visto:false};
  guardar(); hub('sistema'); toast('🚀 ' + NAVES_EXP[slot] + ' salió hacia ' + c + '.', 2500);
}
const EXP_EV = [
  {pj:'nico', t:'Encontramos un asteroide hueco. Adentro brilla algo.', a:{l:'Entrar', ch:[[0.6, {Cristal:2}], [0.4, {Metal:-1}, 'Era una trampa de piratas. Salimos raspando.']]}, b:{l:'Seguir', r:{}}},
  {pj:'ivan', t:'Una sonda vieja manda datos sin parar. Nadie la apagó nunca.', a:{l:'Copiar los datos', r:{'Datos estelares':2}}, b:{l:'Desarmarla', r:{Metal:2}}},
  {pj:'bruno', t:'El motor de la nave hace un ruido raro a mitad de camino.', a:{l:'Volver despacio', r:{'Energía':-1}}, b:{l:'Arreglarlo en el aire', ch:[[0.5, {Metal:1}], [0.5, {Metal:-2}, 'Se rompió una pieza más.']]}},
  {pj:'dusty', t:'Unos mineros ofrecen cambiar su carga por la nuestra.', a:{l:'Cambiar', r:{Metal:2, Hielo:-2}}, b:{l:'No', r:{}}},
  {pj:'lira', t:'Hay una nube de gas brillante en la ruta.', a:{l:'Recolectarla', r:{Gas:3}}, b:{l:'Rodearla', r:{}}},
  {pj:'tomas', t:'Encontramos una cápsula con semillas. Todavía viven.', a:{l:'Traerlas', r:{'Bioenergía':3}}, b:{l:'Dejarlas', r:{}}},
  {pj:'fantasma', t:'Una nave sin gente sigue a la expedición.', a:{l:'Escapar', r:{'Energía':-2}}, b:{l:'Enfrentarla', ch:[[0.5, {Metal:3}, 'La desarmamos. Buen metal.'], [0.5, {Metal:-2}, 'Nos rompió un ala.']]}},
  {pj:'mara', t:'Hay un atajo entre dos rocas. Muy estrecho.', a:{l:'Tomarlo', ch:[[0.6, {'Datos estelares':1}], [0.4, {Metal:-1}]]}, b:{l:'Camino largo', r:{}}},
  {pj:'kiro', t:'Un comerciante vende cristal barato.', a:{l:'Comprar', r:{Metal:-2, Cristal:2}}, b:{l:'No', r:{}}},
  {pj:'rosa', t:'La expedición encontró hielo con algo congelado adentro. ¿Pescado?', a:{l:'Traerlo para la cocina', r:{Hielo:2, 'Bioenergía':1}}, b:{l:'No tocar eso', r:{}}},
  {pj:'elena', t:'Las rocas de aquí tienen minerales que nunca vi.', a:{l:'Tomar muestras', r:{'Datos estelares':2}}, b:{l:'Llevar todo lo posible', r:{Metal:2}}},
  {pj:'nico', t:'¡Una lluvia de micrometeoritos!', a:{l:'Esquivar', r:{'Energía':-1}}, b:{l:'Atravesarla', ch:[[0.5, {}], [0.5, {Metal:-2}, 'El casco quedó lleno de hoyitos.']]}},
  {pj:'xel', t:'Las piedras de este lugar cantan cuando pasa la nave.', a:{l:'Llevarse una', r:{Cristal:2}}, b:{l:'Escuchar y seguir', r:{'Datos estelares':1}}, cond:() => tienePaq('visitante')},
  {pj:'pip', t:'¡Me metí de polizón en la expedición! Perdón… ¿puedo ayudar?', a:{l:'"Ayuda a cargar"', r:{Hielo:1, Metal:1}}, b:{l:'"Vuelve a la nave"', r:{}}, cond:() => tienePaq('pip')},
];
function abrirExp(slot){
  const s = sv(), n = s.naves[slot]; if (!n || Date.now() < n.vuelve || n.visto) return;
  const c = n.destino, botin = {};
  Object.entries(CARTAS[c].prod).forEach(([r, v]) => botin[r] = (botin[r] || 0) + v * 4);
  const extra = [['Datos estelares', 1 + Math.floor(Math.random() * 3)], ['Cristal', 1 + Math.floor(Math.random() * 2)], ['Bioenergía', 1 + Math.floor(Math.random() * 3)]][Math.floor(Math.random() * 3)];
  botin[extra[0]] = (botin[extra[0]] || 0) + extra[1];
  if (Math.random() < 0.08) botin['Polvo estelar'] = (botin['Polvo estelar'] || 0) + 1;
  const pool = EXP_EV.filter(e => !e.cond || e.cond()).sort(() => Math.random() - 0.5).slice(0, 1 + Math.floor(Math.random() * 3));
  const paso = i => {
    if (i >= pool.length) {
      Object.entries(botin).forEach(([k, v]) => { if (v) save.recursos[k] = Math.max(0, (save.recursos[k] || 0) + v); });
      n.visto = true; svProgreso('expedicion', 1); guardar();
      modalSis('📦', NAVES_EXP[slot].toUpperCase() + ' VOLVIÓ DE ' + c.toUpperCase(), 'Trajo: ' + txtRec(Object.fromEntries(Object.entries(botin).filter(([, v]) => v > 0))) + (Object.values(botin).some(v => v < 0) ? '<br>Gastó en el camino: ' + txtRec(Object.fromEntries(Object.entries(botin).filter(([, v]) => v < 0))) : '') + '.<br><small>La nave estará lista para salir otra vez ' + cuando(n.sale + SV_RECARGA) + '.</small>', () => hub('sistema'));
      return;
    }
    const e = pool[i];
    cartaSis(e.pj, e.t, e.a.l, e.b.l, lado => {
      const op = e[lado]; let r = op.r || {}, nota = '';
      if (op.ch) { let x = Math.random(); for (const [p, rr, nn] of op.ch) { if ((x -= p) < 0) { r = rr; nota = nn || ''; break; } } }
      Object.entries(r).forEach(([k, v]) => botin[k] = (botin[k] || 0) + v);
      if (nota || Object.keys(r).length) cartaAviso({ico:retrato(e.pj), etq:'EXPEDICIÓN', tit:op.l, txt:nota || 'Hecho.', filas:Object.keys(r).length ? [['Resultado', txtRec(r)]] : null}, () => paso(i + 1));
      else paso(i + 1);
    });
  };
  paso(0);
}
function cuando(t){ const m = Math.max(0, Math.round((t - Date.now()) / 60000)); return m <= 0 ? 'ya' : m < 60 ? 'en ' + m + ' min' : 'en ' + Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; }

/* ---------- EVENTOS DEL SISTEMA ---------- */
const SIS_EV = [
  {k:'tormenta', e:'☀️', pj:'sora', t:'Viene una tormenta solar hacia tus planetas interiores. Puede quemar lo que tienen guardado.', a:{l:'Gastar energía en escudos', fx:{rec:{'Energía':-3}}}, b:{l:'Arriesgarse', fx:{ch:[[0.5, {pierde:['Mercurio', 'Venus', 'El Sol']}, 'La tormenta quemó lo que tenían guardado Mercurio, Venus y el Sol.']]}}},
  {k:'meteoros', e:'☄️', pj:'nico', t:'Una lluvia de meteoritos cruza el sistema. Trae metal… y golpes.', a:{l:'Atrapar los que se pueda', fx:{ch:[[0.6, {rec:{Metal:4}}, 'Atrapamos varios.'], [0.4, {pausa:1}, 'Un meteorito dañó un edificio. Estará detenido 4 horas.']]}}, b:{l:'Proteger los edificios', fx:{rec:{'Energía':-2}}}},
  {k:'comerciante', e:'🛒', pj:'kiro', t:'Un comerciante pasa por el sistema. Cambia gas por cristal.', a:{l:'Cambiar 4 Gas por 2 Cristal', fx:{rec:{Gas:-4, Cristal:2}}}, b:{l:'No', fx:{}}},
  {k:'cometa', e:'🌠', pj:'elena', t:'Un cometa pasa muy cerca de la Tierra. Su hielo podría caer en los océanos.', a:{l:'Desviarlo hacia la Tierra', fx:{ch:[[0.6, {tierra:{agua:5}}, '¡Lluvia de hielo! El Agua de la Tierra subió.'], [0.4, {tierra:{suelo:-5}}, 'Cayó muy fuerte y dañó el Suelo.']]}}, b:{l:'Dejarlo pasar', fx:{}}},
  {k:'sabotaje', e:'👁️', pj:'ivan', t:'Alguien entró a los sistemas de un colector de gas. Puede ser ÉXODO.', a:{l:'Apagar el colector un rato', fx:{pausa:1}}, b:{l:'Rastrear al intruso', fx:{ch:[[0.5, {rec:{'Datos estelares':3}}, 'Lo rastreamos y copiamos su código.'], [0.5, {pierde:['Júpiter', 'Saturno']}, 'Se llevó lo que tenían guardado Júpiter y Saturno.']]}}},
  {k:'mineros', e:'⛏️', pj:'dusty', t:'Los Mineros Libres piden prestado metal. Prometen devolver el doble.', a:{l:'Prestar 3 Metal', fx:{rec:{Metal:-3}, ch:[[0.7, {rec:{Metal:6}}, 'Cumplieron. ¡Devolvieron el doble!'], [0.3, {}, 'Nunca devolvieron nada.']]}}, b:{l:'No', fx:{}}},
  {k:'semillas', e:'🌱', pj:'ines', t:'Unas semillas del Arca germinaron solas. Podríamos llevarlas a la Tierra.', a:{l:'Plantarlas en la Tierra', fx:{tierra:{vida:3}}}, b:{l:'Guardarlas como Bioenergía', fx:{rec:{'Bioenergía':3}}}},
  {k:'eclipse', e:'🌑', pj:'ada', t:'Un eclipse deja a oscuras los paneles del Sol por unas horas.', a:{l:'Usar las baterías', fx:{rec:{'Energía':-2}}}, b:{l:'Esperar', fx:{pausaC:'El Sol'}}},
  {k:'refugiados', e:'🛰️', pj:'tomas', t:'Una nave de refugiados pide permiso para vivir en tu sistema.', a:{l:'Recibirlos', fx:{rec:{'Bioenergía':-2, Metal:3}}}, b:{l:'"No hay lugar"', fx:{}}},
  {k:'aurora', e:'✨', pj:'nova', t:'Una aurora enorme rodea a Júpiter. Los sensores enloquecen… y aprenden.', a:{l:'Estudiarla', fx:{rec:{'Datos estelares':2}}}, b:{l:'Recoger su energía', fx:{rec:{'Energía':3}}}},
];
function resolverEvSis(lado){
  const s = sv(), E = SIS_EV.find(x => x.k === s.evento); if (!E) return;
  let fx = E[lado].fx || {}, nota = '';
  const aplicarFx = f => {
    if (f.rec) Object.entries(f.rec).forEach(([k, v]) => save.recursos[k] = Math.max(0, (save.recursos[k] || 0) + v));
    if (f.tierra) Object.entries(f.tierra).forEach(([k, v]) => tierra()[k] = Math.max(0, Math.min(100, tierra()[k] + v)));
    if (f.pierde) f.pierde.forEach(c => { if (s.alm[c]) s.alm[c] = {}; });
    if (f.pausa) { const l = productores(); if (l.length) { const c = l[Math.floor(Math.random() * l.length)]; s.pausa = s.pausa || {}; s.pausa[c] = Date.now() + 4 * HORA; nota += ' ' + nombreEdif(c) + ' de ' + c + ' queda detenido 4 horas.'; } }
    if (f.pausaC) { s.pausa = s.pausa || {}; s.pausa[f.pausaC] = Date.now() + 4 * HORA; nota += ' ' + f.pausaC + ' no produce por 4 horas.'; }
  };
  aplicarFx(fx);
  if (fx.ch) { let x = Math.random(); for (const [p, f, n] of fx.ch) { if ((x -= p) < 0) { aplicarFx(f); nota = (n || '') + nota; break; } } }
  s.evento = null; s.proxEvento = Date.now() + 2 * HORA + Math.random() * 2 * HORA;
  svProgreso('evento', 1); guardar(); hub('sistema');
  if (nota) cartaAviso({ico:'<b>' + E.e + '</b>', etq:'ESTO PASÓ', tit:E[lado].l, txt:nota.trim()});
}

/* ---------- DEFENSA ---------- */
const defensa = () => sv().escudo * 2 + (sv().refuerzo || 0) + (save.modulo || 0);
const costoEscudo = () => ({Metal:6 * (sv().escudo + 1), Cristal:2 * (sv().escudo + 1)});
function resolverAtaque(){
  const s = sv(), A = s.ataque, d = defensa();
  if (d >= A.fuerza) {
    save.recursos.Metal = (save.recursos.Metal || 0) + 3; save.recursos['Datos estelares'] = (save.recursos['Datos estelares'] || 0) + 1;
    s.log.unshift('🛡️ Las naves sin gente atacaron con fuerza ' + A.fuerza + ' y tus escudos (' + d + ') aguantaron. Recogiste +3 Metal y +1 Datos estelares de los restos.');
    svProgreso('defensa', 1);
  } else {
    const l = productores().sort(() => Math.random() - 0.5).slice(0, 2); l.forEach(c => s.alm[c] = {});
    const b = BARRAS_TIERRA[Math.floor(Math.random() * BARRAS_TIERRA.length)]; tierra()[b.k] = Math.max(0, tierra()[b.k] - 5);
    s.log.unshift('💥 Las naves sin gente atacaron con fuerza ' + A.fuerza + ' y tus escudos (' + d + ') no alcanzaron. Se llevaron lo guardado en ' + l.join(' y ') + ' y bajó la ' + b.n + ' de la Tierra.');
  }
  s.log = s.log.slice(0, 4); s.ataque = null; s.refuerzo = 0;
}

/* ---------- OBJETIVOS DIARIOS ---------- */
const METAS = [
  {k:'recoger', n:'Recoge 15 recursos de tus planetas', meta:15},
  {k:'expedicion', n:'Termina una expedición', meta:1},
  {k:'mejorar', n:'Mejora un edificio', meta:1},
  {k:'evento', n:'Resuelve un evento del sistema', meta:1},
  {k:'duelo', n:'Gana un duelo en el Versus', meta:1},
  {k:'viaje', n:'Completa un viaje de la Aventura', meta:1},
  {k:'proyecto', n:'Haz un proyecto en la Tierra', meta:1},
];
const hoy = () => new Date().toLocaleDateString('es');
function diarios(){
  const s = sv();
  if (!s.diarios || s.diarios.dia !== hoy()) {
    const l = METAS.slice().sort(() => Math.random() - 0.5).slice(0, 3);
    s.diarios = {dia:hoy(), metas:l.map(m => ({k:m.k, p:0, hecho:false})), bono:false};
  }
  return s.diarios;
}
function svProgreso(k, n){
  if (!save) return; const d = diarios(); let cambio = false;
  d.metas.forEach(m => { const M = METAS.find(x => x.k === m.k); if (m.k === k && !m.hecho) { m.p = Math.min(M.meta, m.p + n); if (m.p >= M.meta) { m.hecho = true; cambio = true; save.recursos['Polvo estelar'] = (save.recursos['Polvo estelar'] || 0) + 1; toast('🎯 Objetivo del día cumplido: ' + M.n + ' (+1 Polvo estelar)', 3200); } } });
  if (cambio && !d.bono && d.metas.every(m => m.hecho)) { d.bono = true; save.recursos['Polvo estelar'] = (save.recursos['Polvo estelar'] || 0) + 2; setTimeout(() => toast('🏆 ¡Cumpliste los 3 objetivos de hoy! +2 Polvo estelar extra', 3500), 3400); }
  guardar();
}

/* ---------- VENTANAS ---------- */
function modalSis(e, titulo, texto, cb){
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = '<div><div class="big">' + e + '</div><strong>' + titulo + '</strong><p>' + texto + '</p><button class="btn">Seguir</button></div>';
  m.querySelector('button').onclick = () => { m.remove(); if (cb) cb(); };
  $('app').appendChild(m);
}
function cartaSis(pj, t, la, lb, cb){
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = '<div class="carta-sis"><div class="cs-ret">' + retrato(pj) + '</div><b>' + (PJ[pj] ? PJ[pj].n : '') + '</b><p>' + t + '</p><div class="cs-ops"><button class="btn" data-l="a">◀ ' + la + '</button><button class="btn" data-l="b">' + lb + ' ▶</button></div></div>';
  m.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { m.remove(); cb(b.dataset.l); });
  $('app').appendChild(m);
}

/* ---------- PANTALLA ---------- */
function panelVivo(){
  svTick();
  const s = sv(), prods = productores();
  let h = '';
  const hayListo = prods.some(listo);
  h += '<button class="btn" id="svRecogerTodo"' + (hayListo ? '' : ' disabled') + '>' + (hayListo ? '✨ Recoger todo lo producido' : 'Tus planetas están produciendo…') + '</button>';
  h += '<div class="sub" style="text-align:center">Toca un planeta que brilla para recoger lo suyo. Cada planeta produce sin parar, aunque no juegues.</div>';
  // evento pendiente
  if (s.evento) { const E = SIS_EV.find(x => x.k === s.evento); if (E) h += '<button class="aviso-sis" id="svEvento"><span>' + E.e + '</span><div><b>¡Algo pasa en tu sistema!</b><br><small>Toca para decidir</small></div></button>'; }
  // ataque
  if (tienePaq('fantasmas')) {
    h += '<div><h2>DEFENSA DEL SISTEMA</h2>';
    if (s.ataque) h += '<div class="aviso-sis rojo"><span>👁️</span><div><b>Naves sin gente se acercan</b><br><small>Fuerza ' + s.ataque.fuerza + ' · llegan ' + cuando(s.ataque.llega) + ' · tu defensa: ' + defensa() + '</small></div></div>';
    else h += '<div class="sub">No hay ataques a la vista. Tu defensa: ' + defensa() + '.</div>';
    h += s.log.slice(0, 1).map(l => '<div class="frag" style="font-style:normal">' + l + '</div>').join('');
    h += '<button class="proy" id="svEscudo"' + (alcanza(costoEscudo()) ? '' : ' disabled') + '><b>🛡️ Escudos orbitales nivel ' + (s.escudo + 1) + '</b><small>+2 de defensa para siempre.</small><small class="costo">Cuesta: ' + costoTxt(costoEscudo()) + '</small></button>';
    if (s.ataque) h += '<button class="proy" id="svRefuerzo"' + (alcanza({Metal:3, 'Energía':2}) ? '' : ' disabled') + '><b>⚡ Refuerzo de emergencia (+3)</b><small>Solo sirve para el próximo ataque. Llevas +' + (s.refuerzo || 0) + '.</small><small class="costo">Cuesta: ' + costoTxt({Metal:3, 'Energía':2}) + '</small></button>';
    h += '</div>';
  }
  // objetivos
  const d = diarios();
  h += '<div><h2>OBJETIVOS DE HOY</h2>' + d.metas.map(m => { const M = METAS.find(x => x.k === m.k); return '<div class="meta-d' + (m.hecho ? ' ok' : '') + '"><span>' + (m.hecho ? '✅' : '⬜') + '</span><span>' + M.n + '</span><em>' + m.p + '/' + M.meta + '</em></div>'; }).join('') + '<div class="sub" style="margin-top:4px">Cada uno da 1 Polvo estelar. Los 3 juntos, 2 más.</div></div>';
  // expediciones
  h += '<div><h2>EXPEDICIONES</h2><div class="sub" style="margin-bottom:6px">Manda una nave a un planeta o luna tuyo. Vuelve con recursos y una pequeña historia. Cada nave recarga 3 horas desde que sale. Mejorando el Módulo tienes más naves.</div>';
  for (let i = 0; i < naveSlots(); i++) {
    const n = s.naves[i], ahora = Date.now();
    if (n && ahora < n.vuelve) h += '<div class="nave-exp"><b>🚀 ' + NAVES_EXP[i] + '</b><span>Viajando a ' + n.destino + ' · vuelve ' + cuando(n.vuelve) + '</span></div>';
    else if (n && !n.visto) h += '<button class="nave-exp listo" data-abrir="' + i + '"><b>📦 ' + NAVES_EXP[i] + ' volvió de ' + n.destino + '</b><span>Toca para ver qué trajo</span></button>';
    else if (n && ahora < n.sale + SV_RECARGA) h += '<div class="nave-exp"><b>🔋 ' + NAVES_EXP[i] + '</b><span>Recargando · lista ' + cuando(n.sale + SV_RECARGA) + '</span></div>';
    else h += '<div class="nave-exp"><b>🛸 ' + NAVES_EXP[i] + ' está lista</b><select data-dest="' + i + '"><option value="">Elegir destino…</option>' + destinos().map(c => '<option value="' + c + '">' + c + ' (' + Math.round(duracionExp(c) / 60000) + ' min)</option>').join('') + '</select></div>';
  }
  for (let i = naveSlots(); i < 3; i++) h += '<div class="nave-exp off"><b>🔒 ' + NAVES_EXP[i] + '</b><span>Se abre con el ' + MODULO[i + 1].n + '</span></div>';
  h += '</div>';
  // edificios
  h += '<div><h2>TUS PLANETAS Y EDIFICIOS</h2><div class="sub" style="margin-bottom:6px">Cada edificio sube la producción de su planeta y lo que puede guardar.</div>';
  prods.forEach(c => {
    const lv = s.edif[c] || 0, f = factorProd(c), a = s.alm[c] || {}, pausa = s.pausa && s.pausa[c] > Date.now();
    const prodTxt = Object.entries(CARTAS[c].prod).map(([r, v]) => Math.round(v * f * 10) / 10 + ' ' + ico(r) + r).join(' · ');
    const guardado = Object.entries(a).map(([r, v]) => Math.floor(v) + ' ' + r).join(' · ');
    h += '<div class="edif' + (listo(c) ? ' listo' : '') + '"><div class="ed-ico">' + ico(c, CARTAS[c].e) + '</div><div class="ed-txt"><b>' + c + '</b><small>' + nombreEdif(c) + ' · nivel ' + lv + '/' + EDIF_MAX + (pausa ? ' · ⏸️ detenido ' + cuando(s.pausa[c]) : '') + '</small><small>Produce ' + prodTxt + ' cada 8 h · guardado: ' + (guardado || 'nada') + '</small></div><div class="ed-bt">' +
      (listo(c) ? '<button class="mini" data-rec="' + c + '">Recoger</button>' : '') + (lv < EDIF_MAX ? '<button class="mini" data-edif="' + c + '"' + (alcanza(costoEdif(c)) ? '' : ' disabled') + '>Mejorar<br><small>' + costoTxt(costoEdif(c)) + '</small></button>' : '<small>Máximo</small>') + '</div></div>';
  });
  if (!prods.length) h += '<div class="sub">Todavía no tienes planetas. Gana cartas en la Aventura.</div>';
  h += '</div>';
  return h;
}
const _vistaSistema0 = vistaSistema;
vistaSistema = function(){ return _vistaSistema0().replace('<!--VIVO-->', panelVivo()); };
const _eventosSistema0 = eventosSistema;
eventosSistema = function(v){
  _eventosSistema0(v);
  const s = sv();
  v.querySelectorAll('.astro2[data-c]').forEach(el => { const c = el.dataset.c; if (!CARTAS[c] || !CARTAS[c].prod) return; if (listo(c)) el.classList.add('brilla'); el.onclick = () => { const g = recoger(c); guardar(); if (Object.keys(g).length) { toast(c + ': ' + Object.entries(g).map(([k, n]) => '+' + n + ' ' + k).join(', '), 2200); hub('sistema'); } else toast(c + ' todavía está produciendo.', 1800); }; });
  const rt = v.querySelector('#svRecogerTodo'); if (rt) rt.onclick = () => { const tot = {}; productores().forEach(c => Object.entries(recoger(c)).forEach(([k, n]) => tot[k] = (tot[k] || 0) + n)); guardar(); hub('sistema'); if (Object.keys(tot).length) modalSis('✨', 'RECOGISTE', txtRec(tot)); };
  v.querySelectorAll('[data-rec]').forEach(b => b.onclick = () => { recoger(b.dataset.rec); guardar(); hub('sistema'); });
  v.querySelectorAll('[data-edif]').forEach(b => b.onclick = () => { const c = b.dataset.edif, k = costoEdif(c); if (!alcanza(k)) return; svTick(); pagar(k); s.edif[c] = (s.edif[c] || 0) + 1; svProgreso('mejorar', 1); guardar(); hub('sistema'); toast('🏗️ ' + nombreEdif(c) + ' de ' + c + ' subió a nivel ' + s.edif[c] + '.', 2500); });
  v.querySelectorAll('[data-dest]').forEach(sel => sel.onchange = () => { if (sel.value) mandarExp(+sel.dataset.dest, sel.value); });
  v.querySelectorAll('[data-abrir]').forEach(b => b.onclick = () => abrirExp(+b.dataset.abrir));
  const ev = v.querySelector('#svEvento'); if (ev) ev.onclick = () => { const E = SIS_EV.find(x => x.k === s.evento); cartaSis(E.pj, E.t, E.a.l, E.b.l, resolverEvSis); };
  const es = v.querySelector('#svEscudo'); if (es) es.onclick = () => { const k = costoEscudo(); if (!alcanza(k)) return; pagar(k); s.escudo++; guardar(); hub('sistema'); };
  const rf = v.querySelector('#svRefuerzo'); if (rf) rf.onclick = () => { const k = {Metal:3, 'Energía':2}; if (!alcanza(k)) return; pagar(k); s.refuerzo = (s.refuerzo || 0) + 3; guardar(); hub('sistema'); };
  v.querySelectorAll('[data-p]').forEach(b => { const o = b.onclick; b.onclick = () => { const antes = JSON.stringify(tierra()); o(); if (JSON.stringify(tierra()) !== antes) svProgreso('proyecto', 1); }; });
  if (!s.tuto.sis) setTimeout(tutorialSistema, 400);
};

/* ---------- TUTORIAL DEL SISTEMA SOLAR ---------- */
const TUTO_SIS = [
  ['ivan', 'Bienvenido a tu Sistema Solar, Comandante. Cada planeta o luna que ganas en la Aventura aparece aquí, girando.', '.sistema'],
  ['ivan', 'Tus planetas producen recursos todo el tiempo, aunque no estés jugando. Cuando un planeta brilla, tócalo para recoger. O usa "Recoger todo".', '#svRecogerTodo'],
  ['bruno', 'En cada planeta puedes construir un edificio y subirlo de nivel. Así produce más y guarda más.', '.edif'],
  ['nico', 'También tienes naves de expedición. Elige un destino y la nave vuelve con recursos y una pequeña historia. Después recarga 3 horas.', '.nave-exp'],
  ['ada', 'A veces pasan cosas en el sistema: tormentas, comerciantes, sabotajes. Cuando veas un aviso, tócalo y decide.', null],
  ['elena', 'Con los recursos terraformas la Tierra: subes sus barras hasta que vuelva a estar viva. Después llegan las primeras familias.', '.tbar'],
  ['ada', 'Y cada día tienes 3 objetivos con premio. ¡A trabajar!', '.meta-d'],
];
function tutorialSistema(){
  const s = sv(); s.tuto.sis = true; guardar();
  let i = 0;
  const paso = () => {
    document.querySelectorAll('.tuto-marca').forEach(x => x.classList.remove('tuto-marca'));
    if (i >= TUTO_SIS.length) return;
    const [pj, t, sel] = TUTO_SIS[i], el = sel && document.querySelector('#vista ' + sel);
    if (el) { el.classList.add('tuto-marca'); el.scrollIntoView({behavior:'smooth', block:'center'}); }
    const m = document.createElement('div'); m.className = 'coach';
    m.innerHTML = '<div class="cs-ret">' + retrato(pj) + '</div><div><b>' + PJ[pj].n + '</b><p>' + t + '</p><button class="btn">' + (i === TUTO_SIS.length - 1 ? 'Entendido' : 'Siguiente (' + (i + 1) + '/' + TUTO_SIS.length + ')') + '</button></div>';
    m.querySelector('button').onclick = () => { m.remove(); i++; paso(); };
    $('app').appendChild(m);
  };
  paso();
}

/* ---------- TUTORIAL DEL VERSUS: duelo de práctica con Ada ---------- */
const PRACTICA = {n:'Ada (práctica)', pj:'ada', e:'Enana Roja', dif:1, d:'Un duelo para aprender.', frases:{golpe:['¡Bien! Así se hace.'], ataque:['Mira cómo ataco yo.'], reaccion:['Tranquilo, es solo práctica.'], gana:['Casi. ¡Otra vez!'], pierde:['¡Lo lograste! Ya sabes jugar.']}};
function vsPractica(){
  const i = RIVALES_IA.push(PRACTICA) - 1;
  try { const m = save.vsModo; save.vsModo = 'rapido'; vsContraIA(i); save.vsModo = m; } finally { RIVALES_IA.splice(i, 1); }
  VS.practica = true; pintarVersus();
}
function consejoPractica(){
  if (!G || G.ganador !== null) return null;
  const yo = VS.yo, P = G.p[yo], R = G.p[1 - yo];
  if (G.turno !== yo) return 'Ahora juega Ada. Mira lo que hace: así también se aprende.';
  if (VS.sel && VS.sel.tipo === 'campo') return 'Ahora toca a quién atacar: un planeta de Ada o su estrella (si no tiene planetas 🛡️ Protectores).';
  if (VS.sel && VS.sel.tipo === 'mano') return 'Elige dónde va esa carta. Toca el objetivo que brilla.';
  const jugables = P.mano.map((n, i) => puedeJugar(G, yo, i) ? n : null).filter(Boolean);
  const planeta = jugables.find(n => CARTAS[n].tipo === 'planeta' || CARTAS[n].tipo === 'estrella');
  if (!P.campo.length && planeta) return 'Tu lado de la mesa está vacío. Toca un <b>planeta</b> de tu mano para ponerlo. El número amarillo es lo que cuesta en ⚡ energía (tienes ' + P.energia + ').';
  if (P.campo.some(x => x.listo)) return 'Tu planeta ya puede atacar (brilla). Tócalo y después toca un planeta de Ada o su estrella. Atacar a la estrella es como ganas.';
  const luna = jugables.find(n => CARTAS[n].tipo === 'luna');
  if (luna && P.campo.length) return 'Tienes una <b>luna</b>: tócala y después toca uno de tus planetas para hacerlo más fuerte.';
  const golpe = jugables.find(n => CARTAS[n].tipo === 'golpe');
  if (!P.campo.length && !planeta) return 'Todavía no te alcanza la ⚡ energía para un planeta (mira el número amarillo de cada carta). ' + (golpe ? 'Puedes lanzar el <b>' + golpe + '</b> a la estrella de Ada, o tocar <b>Terminar turno</b>: ' : 'Toca <b>Terminar turno</b>: ') + 'cada turno tienes 1 de energía más.';
  if (golpe) return 'Los <b>asteroides y cometas</b> hacen daño directo. Tócalo y elige un planeta de Ada o su estrella.';
  if (planeta) return 'Todavía tienes energía: pon otro <b>planeta</b>. Los planetas nuevos atacan desde el turno siguiente.';
  if (jugables.length) return 'Puedes jugar ' + jugables[0] + '. Mantén apretada una carta para leer qué hace.';
  return 'Ya no puedes hacer nada más este turno. Toca <b>Terminar turno</b>. En tu próximo turno tendrás 1 de energía más.';
}
const _pintarVersus0 = pintarVersus;
pintarVersus = function(){
  _pintarVersus0();
  if (!VS || !VS.practica || !G) return;
  const t = consejoPractica(); if (!t) return;
  const d = document.createElement('div'); d.className = 'coach vs'; d.innerHTML = '<div class="cs-ret">' + retrato('ada') + '</div><div><p>' + t + '</p></div>';
  $('versus').insertBefore(d, $('versus').children[1] || null);
};
const _finVersus0 = finVersus;
finVersus = function(){
  const era = VS && !VS.terminado, gane = G && VS && G.ganador === VS.yo, practica = VS && VS.practica;
  _finVersus0();
  if (!era) return;
  if (gane) svProgreso('duelo', 1);
  if (practica) { sv().tuto.vs = true; if (gane) { save.recursos['Polvo estelar'] = (save.recursos['Polvo estelar'] || 0) + 2; toast('🎓 ¡Terminaste la práctica! +2 Polvo estelar extra', 3500); } guardar(); }
};
const _vistaVersus0 = vistaVersus;
vistaVersus = function(){
  const h = _vistaVersus0();
  const btn = '<button class="mision' + (sv().tuto.vs ? '' : ' nuevo') + '" id="vsPractica"><span>🎓 Duelo de práctica con Ada<br><small class="sub">' + (sv().tuto.vs ? 'Vuelve a practicar cuando quieras' : 'Empieza aquí: Ada te enseña a jugar paso a paso') + '</small></span><span>▶</span></button>';
  return h.replace('<button class="mision" id="vsGuia">', btn + '<button class="mision" id="vsGuia">');
};
const _eventosVersus0 = typeof eventosVersus === 'function' ? eventosVersus : null;
/* El botón de práctica se conecta cuando se pinta la pestaña */
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#vsPractica'); if (b) vsPractica(); });
/* Un viaje terminado cuenta para los objetivos */
const _victoria0 = victoria;
victoria = function(){ _victoria0.apply(this, arguments); svProgreso('viaje', 1); };
