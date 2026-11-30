/* ================== VERSUS 2.0 ==================
   Duelo por turnos entre dos naves. Tu estrella es tu vida.
   Cada turno ganas energía para invocar planetas, poner lunas, lanzar asteroides, desatar fenómenos o poner un campo.
   Los planetas tienen habilidades (protector, veneno, rápido, escudo, roba, repara, doble ataque).
   Tu estrella puede ser atacada mientras no tengas un planeta Protector.
   Los eventos se mezclan solos en el mazo y pasan apenas se roban. */
const VS_MAX_CAMPO = 5, VS_MANO_INI = 4, VS_MAX_ENERGIA = 10, VS_MAX_MANO = 9;
const MODOS_VS = {
  rapido: {n:'Rápido', vida:15, mazo:20, eventos:2, d:'Estrellas de 15♥ y mazos de 20. Unos 5 minutos.'},
  clasico:{n:'Clásico', vida:25, mazo:30, eventos:3, d:'Estrellas de 25♥ y mazos de 30.'},
  epico:  {n:'Épico', vida:35, mazo:40, eventos:5, d:'Estrellas de 35♥, mazos de 40 y más eventos.'},
};
const DIFICULTAD = {1:'Fácil', 2:'Normal', 3:'Difícil'};
let G = null, VS = null; // G = estado del duelo · VS = {modo:'ia'|'red', yo, sala, sel, poll, rival, chat}

function barajar(a){ for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function modoVs(){ return MODOS_VS[save.vsModo] ? save.vsModo : 'clasico'; }

/* ---------- Mazos ---------- */
const MAZO_TAM = 30, MAX_COPIAS = 2, MAX_BASICA = 3;
const usableEnMazo = n => CARTAS[n] && !['estrella', 'evento'].includes(CARTAS[n].tipo) && !CARTAS[n].token;
function maxCopias(n){ return CARTAS[n].basica ? MAX_BASICA : MAX_COPIAS; }
function mazoValido(){
  const m = [], cuenta = {};
  (save.mazo || []).forEach(n => { if (!usableEnMazo(n) || !(CARTAS[n].basica || save.cartas.includes(n))) return; cuenta[n] = (cuenta[n] || 0) + 1; if (cuenta[n] <= maxCopias(n)) m.push(n); });
  return m.slice(0, MAZO_TAM);
}
function completarMazo(m){
  m = m.slice(0, MAZO_TAM);
  const propias = barajar(save.cartas.filter(usableEnMazo));
  for (const n of propias) { while (m.length < MAZO_TAM && m.filter(x => x === n).length < 1) m.push(n); }
  let i = 0;
  while (m.length < MAZO_TAM && i < 300) { const b = BASICAS[i++ % BASICAS.length]; if (m.filter(x => x === b).length < MAX_BASICA) m.push(b); }
  return m;
}
function conEventos(m, modo){ const ev = barajar(EVENTOS_VS.slice()).slice(0, MODOS_VS[modo].eventos); return barajar(m.concat(ev)); }
function miMazo(modo){
  let m = mazoValido(); if (m.length < MAZO_TAM) m = completarMazo(m);
  return conEventos(barajar(m).slice(0, MODOS_VS[modo].mazo), modo);
}
function mazoIA(nivelIA, modo){
  const tam = MODOS_VS[modo].mazo;
  const fuertes = barajar(Object.keys(CARTAS).filter(k => usableEnMazo(k) && !CARTAS[k].basica && (!CARTAS[k].legend || nivelIA >= 5)));
  const m = [];
  fuertes.slice(0, Math.min(tam - 4, 4 + nivelIA * 5)).forEach(n => { m.push(n); if (nivelIA >= 3 && m.length < tam && Math.random() < 0.4) m.push(n); });
  while (m.length < tam) m.push(BASICAS[Math.floor(Math.random() * BASICAS.length)]);
  return conEventos(m.slice(0, tam), modo);
}

/* ---------- Estado del duelo ---------- */
function nuevoJugador(nombre, estrella, mazo, niv, modo){
  const E = CARTAS[estrella], vida = MODOS_VS[modo].vida + (E.vida - 20) + 5 * (nivel(estrella, niv || {}) - 1);
  return {nombre, estrella:{n:estrella, vida, max:vida}, mazo, mano:[], campo:[], energia:0, maxE:0, niv:niv || {}};
}
function costeDe(P, n){ const c = CARTAS[n]; return Math.max(0, c.coste - (['Agujero Negro', 'Púlsar', 'Eclipse'].includes(n) ? nivel(n, P.niv) - 1 : 0)); }
const tiene = (x, h) => (x.hab || []).includes(h);
const mesaDe = (g, s, n) => g.mesa && g.mesa.d === s && g.mesa.n === n;
function nuevoDuelo(p0, p1, modo){
  const g = {p:[p0, p1], turno:0, n:0, log:[], ganador:null, v:0, mesa:null, modo:modo || 'clasico', aviso:null};
  repartir(g, 0, VS_MANO_INI); repartir(g, 1, VS_MANO_INI + 1);
  empezarTurno(g);
  return g;
}
/* La mano inicial no tiene eventos: se devuelven al fondo del mazo */
function repartir(g, s, k){ const P = g.p[s]; let t = 0; while (P.mano.length < k && P.mazo.length && t++ < 60) { const n = P.mazo.pop(); if (CARTAS[n].tipo === 'evento') P.mazo.unshift(n); else P.mano.push(n); } }
function logv(g, t){ g.log.push(t); if (g.log.length > 8) g.log.shift(); }
function robar(g, s, k = 1){
  const P = g.p[s];
  for (let i = 0, vueltas = 0; i < k && P.mazo.length && vueltas < 10; vueltas++) {
    const n = P.mazo.pop();
    if (CARTAS[n].tipo === 'evento') { resolverEvento(g, s, n); continue; }
    if (P.mano.length >= VS_MAX_MANO) logv(g, P.nombre + ' tiene la mano llena: ' + n + ' se pierde');
    else P.mano.push(n);
    i++;
  }
  if (!P.mazo.length && g.ganador === null) { P.estrella.vida -= 1; } // sin cartas, la estrella se apaga de a poco
}
function resolverEvento(g, s, n){
  const P = g.p[s], R = g.p[1 - s], todos = g.p[0].campo.concat(g.p[1].campo);
  if (n === 'Lluvia de Asteroides') todos.forEach(x => herir(g, x, 2));
  if (n === 'Erupción Solar') g.p.forEach(Q => Q.estrella.vida -= 3);
  if (n === 'Paso de la Ballena') g.p.forEach(Q => { if (!mesaOscura(g)) Q.estrella.vida = Math.min(Q.estrella.max, Q.estrella.vida + 4); });
  if (n === 'Nave sin gente' && P.campo.length < VS_MAX_CAMPO) P.campo.push(planetaNuevo(g, s, 'Nave Fantasma'));
  if (n === 'Señal de Helios' && R.mano.length) R.mano.splice(Math.floor(Math.random() * R.mano.length), 1);
  if (n === 'Tormenta Magnética') todos.forEach(x => { x.aturdido = true; x.listo = false; });
  if (n === 'Lluvia de Cristales') P.energia += 2;
  if (n === 'Cometa Errante') g.p[Math.random() < 0.5 ? 0 : 1].estrella.vida -= 3;
  g.aviso = {n, quien:P.nombre, id:Date.now() + Math.random()};
  logv(g, '¡EVENTO! ' + n + ' (lo robó ' + P.nombre + ')');
  limpiar(g);
}
const mesaOscura = g => false;
function statsPlaneta(nombre){
  const c = CARTAS[nombre]; let atk = c.atk, vida = c.vida;
  if (nombre === 'Tierra (Muerta)' && typeof etapaTierra === 'function' && save) { const b = ETAPAS.indexOf(etapaTierra()); atk += b; vida += b * 2; }
  return {atk, vida};
}
function planetaNuevo(g, s, n, pot = 0){
  const P = g.p[s], c = CARTAS[n], st = statsPlaneta(n);
  const x = {c:n, atk:st.atk + pot + (P.estrella.n === 'Gigante Azul' && c.elem === 'fuego' ? 1 : 0), vida:st.vida + pot, max:st.vida + pot, listo:false, lv:pot + 1, hab:(c.hab || []).slice(), ataques:0};
  x.escudo = tiene(x, 'escudo');
  if (mesaDe(g, s, 'Estación Génesis')) { x.atk++; x.vida++; x.max++; }
  if (tiene(x, 'rapido') || mesaDe(g, s, 'Faro de la Aurora')) { x.listo = true; x.ataques = tiene(x, 'doble') ? 2 : 1; }
  return x;
}
function empezarTurno(g){
  const s = g.turno, P = g.p[s];
  P.maxE = Math.min(VS_MAX_ENERGIA, P.maxE + 1);
  P.energia = P.maxE + (g.n < 2 && P.estrella.n === 'El Sol' ? 1 : 0) + (g.n === 1 ? 1 : 0); // el que empieza segundo recibe 1 de energía extra
  P.campo.forEach(x => { x.listo = !x.aturdido; x.ataques = x.listo ? (tiene(x, 'doble') ? 2 : 1) : 0; x.aturdido = false; if (CARTAS[x.c].crece) { x.atk++; x.vida++; x.max++; } });
  if (mesaDe(g, s, 'Amanecer')) { P.estrella.vida = Math.min(P.estrella.max, P.estrella.vida + 2); P.campo.forEach(x => { x.vida = Math.min(x.max, x.vida + 1); }); }
  if (mesaDe(g, s, 'Zona Habitable')) P.estrella.vida = Math.min(P.estrella.max, P.estrella.vida + 2);
  if (P.estrella.n === 'Estrella de Neutrones') g.p[1 - s].estrella.vida -= 1;
  robar(g, s);
  limpiar(g);
}
/* Ataque real de un planeta, con los campos y la ventaja de elemento */
function atkDe(g, s, x, contra){
  const c = CARTAS[x.c], e = c.elem; let a = x.atk;
  if ((mesaDe(g, s, 'Nebulosa de Orión') && (e === 'vida' || e === 'agua')) || (mesaDe(g, s, 'Viento Estelar') && (e === 'fuego' || e === 'gas')) || (mesaDe(g, s, 'Nube de Oort') && (e === 'hielo' || e === 'roca'))) a++;
  if (contra && e && GANA[e] === CARTAS[contra.c].elem) a += 2;
  return a;
}
function ladoDe(g, x){ return g.p[0].campo.includes(x) ? 0 : 1; }
function herir(g, x, dmg, veneno){
  if (dmg <= 0) return;
  if (mesaDe(g, ladoDe(g, x), 'Campo Magnético')) dmg = Math.max(0, dmg - 1);
  if (x.escudo && dmg > 0) { x.escudo = false; return; }
  x.vida -= dmg;
  if (veneno && dmg > 0) x.vida = 0;
}
function limpiar(g){
  g.p.forEach(P => { const antes = P.campo.length; P.campo = P.campo.filter(x => x.vida > 0); if (P.campo.length < antes) VS && (VS.cayo = (VS.cayo || 0) + (antes - P.campo.length)); });
  g.p.forEach((P, i) => { if (P.estrella.vida <= 0 && g.ganador === null) g.ganador = 1 - i; });
}
const protectores = P => P.campo.map((x, i) => tiene(x, 'protector') ? i : -1).filter(i => i >= 0);

/* ---------- Jugar cartas ---------- */
/* objetivo: {lado:'yo'|'rival', i:índice en el campo, o -1 para la estrella} */
function necesitaObjetivo(nombre){
  const c = CARTAS[nombre];
  if (c.tipo === 'luna') return 'propio';
  if (c.tipo === 'golpe') return 'rival';
  if (['Agujero Negro', 'Púlsar', 'Onda Gravitacional'].includes(nombre)) return 'planetaRival';
  return null;
}
function puedeJugar(g, s, mi){
  const P = g.p[s], n = P.mano[mi], c = CARTAS[n];
  if (!c || g.turno !== s || g.ganador !== null || costeDe(P, n) > P.energia) return false;
  if (c.tipo === 'planeta' && P.campo.length >= VS_MAX_CAMPO) return false;
  if (c.tipo === 'luna' && !P.campo.length) return false;
  if (necesitaObjetivo(n) === 'planetaRival' && !g.p[1 - s].campo.length) return false;
  return true;
}
function jugarCarta(g, s, mi, obj){
  if (!puedeJugar(g, s, mi)) return false;
  const P = g.p[s], R = g.p[1 - s], n = P.mano[mi], c = CARTAS[n];
  const nec = necesitaObjetivo(n);
  if (nec && !obj) return false;
  if (nec === 'propio' && !(obj.lado === 'yo' && P.campo[obj.i])) return false;
  if (nec === 'rival' && !(obj.lado === 'rival' && (obj.i === -1 || R.campo[obj.i]))) return false;
  if (nec === 'planetaRival' && !(obj.lado === 'rival' && R.campo[obj.i])) return false;
  const pot = nivel(n, P.niv) - 1;
  P.energia -= costeDe(P, n); P.mano.splice(mi, 1);
  const curar = k => { P.estrella.vida = Math.min(P.estrella.max, P.estrella.vida + k); };
  if (c.tipo === 'planeta') {
    const x = planetaNuevo(g, s, n, pot); P.campo.push(x); logv(g, P.nombre + ' invoca ' + n);
    if (tiene(x, 'roba')) robar(g, s);
    if (tiene(x, 'repara')) curar((c.repara || 2) + pot);
  }
  else if (c.tipo === 'luna') {
    const x = P.campo[obj.i]; x.atk += c.atk + (c.atk ? pot : 0); x.vida += c.vida + pot + (c.cura || 0); x.max += c.vida + pot; x.vida = Math.min(x.vida, x.max);
    if (c.da && !tiene(x, c.da)) { x.hab.push(c.da); if (c.da === 'escudo') x.escudo = true; if (c.da === 'doble' && x.listo) x.ataques++; }
    if (c.roba) robar(g, s, c.roba);
    logv(g, P.nombre + ' pone ' + n + ' en ' + x.c);
  }
  else if (c.tipo === 'golpe') {
    const dmg = c.dmg + pot + (mesaDe(g, s, 'Cinturón de Asteroides') ? 2 : 0);
    if (obj.i === -1) R.estrella.vida -= dmg; else { const y = R.campo[obj.i]; herir(g, y, dmg); if (c.atur) { y.aturdido = true; y.listo = false; } }
    logv(g, P.nombre + ' lanza ' + n + (obj.i === -1 ? ' a la estrella' : ' contra ' + R.campo[obj.i].c));
    if (c.roba) robar(g, s, c.roba);
  }
  else if (c.tipo === 'campo') { g.mesa = {n, d:s}; logv(g, P.nombre + ' pone el campo ' + n); }
  else jugarFenomeno(g, s, n, obj, pot);
  limpiar(g); g.v++;
  return true;
}
function jugarFenomeno(g, s, n, obj, pot){
  const P = g.p[s], R = g.p[1 - s];
  const curar = k => { P.estrella.vida = Math.min(P.estrella.max, P.estrella.vida + k); };
  const F = {
    'Tormenta Solar': () => R.campo.forEach(x => herir(g, x, 2 + pot)),
    'Nebulosa': () => curar(5 + 2 * pot),
    'Aurora Cósmica': () => P.campo.forEach(x => x.atk += 1 + pot),
    'Agujero Negro': () => { R.campo[obj.i].vida = 0; },
    'Supernova': () => { R.campo.forEach(x => herir(g, x, 3 + pot)); R.estrella.vida -= 3 + pot; },
    'Lluvia de Meteoros': () => { R.campo.forEach(x => herir(g, x, 1 + pot)); R.estrella.vida -= 2 + pot; },
    'Eclipse': () => R.campo.forEach(x => { x.aturdido = true; }),
    'Viento Solar': () => { P.energia += 2 + pot; },
    'Canto de la Ballena': () => { curar(6 + 2 * pot); P.campo.forEach(x => { x.atk++; x.vida += 1 + pot; x.max += 1 + pot; }); },
    'Púlsar': () => { R.campo[obj.i].aturdido = true; },
    'Magnetar': () => R.campo.forEach(x => { x.aturdido = true; }),
    'Quásar': () => { R.estrella.vida -= 4 + pot; R.campo.forEach(x => herir(g, x, 1 + pot)); },
    'Lente Gravitacional': () => robar(g, s, 2),
    'Onda Gravitacional': () => { const y = R.campo.splice(obj.i, 1)[0]; if (R.mano.length < VS_MAX_MANO && !CARTAS[y.c].token) R.mano.push(y.c); },
    'Rayos Gamma': () => g.p.forEach(Q => Q.campo.forEach(x => { if (x.vida <= 3 + pot) x.vida = 0; })),
    'Cúmulo Estelar': () => P.campo.forEach(x => { x.atk += 1 + pot; x.vida += 1 + pot; x.max += 1 + pot; }),
    'El Precio': () => { R.campo.forEach(x => { x.vida = 0; }); P.estrella.vida -= 5; },
    'Recuerdas Todo': () => { robar(g, s, 3); P.campo.forEach(x => { x.atk += 2 + pot; x.vida += 2 + pot; x.max += 2 + pot; }); },
    'La Llave': () => { if (!R.campo.length) return; const f = R.campo.reduce((a, b) => b.atk + b.vida > a.atk + a.vida ? b : a); f.vida = 0; R.campo.forEach(x => { if (x !== f) x.aturdido = true; }); },
    'Agujero de Gusano': () => P.campo.forEach(x => { if (!x.aturdido) { x.listo = true; x.ataques = tiene(x, 'doble') ? 2 : 1; } }),
  };
  if (F[n]) F[n]();
  logv(g, P.nombre + ' usa ' + n);
}
/* ---------- Ataques ---------- */
function puedeAtacar(g, s, ci){ const x = g.p[s].campo[ci]; return g.turno === s && g.ganador === null && x && x.listo && !x.aturdido && x.ataques > 0; }
function objetivoValido(g, s, obj){
  const R = g.p[1 - s], prot = protectores(R);
  if (obj.lado !== 'rival') return false;
  if (obj.i === -1) return !prot.length;
  return !!R.campo[obj.i] && (!prot.length || prot.includes(obj.i));
}
function atacar(g, s, ci, obj){
  if (!puedeAtacar(g, s, ci) || !objetivoValido(g, s, obj)) return false;
  const P = g.p[s], R = g.p[1 - s], x = P.campo[ci];
  if (obj.i === -1) { R.estrella.vida -= atkDe(g, s, x); logv(g, x.c + ' ataca la estrella de ' + R.nombre); }
  else {
    const y = R.campo[obj.i], a = atkDe(g, s, x, y), b = atkDe(g, 1 - s, y, x);
    herir(g, y, a, tiene(x, 'veneno')); herir(g, x, b, tiene(y, 'veneno'));
    logv(g, x.c + ' choca con ' + y.c);
  }
  x.ataques--; if (x.ataques <= 0) x.listo = false;
  limpiar(g); g.v++;
  return true;
}
function terminarTurno(g, s){
  if (g.turno !== s || g.ganador !== null) return false;
  g.turno = 1 - g.turno; g.n++; empezarTurno(g); g.v++;
  return true;
}

/* ---------- IA rival: 1 fácil · 2 normal · 3 difícil ---------- */
function valorObjetivo(x){ return x.atk * 2 + x.vida + (tiene(x, 'veneno') ? 4 : 0) + (tiene(x, 'protector') ? 2 : 0); }
function turnoIA(g, s, dif = 2){
  const P = g.p[s], R = g.p[1 - s];
  const azar = a => a[Math.floor(Math.random() * a.length)];
  // Difícil: si puede ganar este turno atacando la estrella, va directo
  const golpeTotal = () => P.campo.filter((x, i) => puedeAtacar(g, s, i)).reduce((t, x) => t + atkDe(g, s, x) * x.ataques, 0);
  let jugo = true, vueltas = 0;
  while (jugo && vueltas++ < 14 && g.ganador === null) {
    jugo = false;
    let orden = P.mano.map((n, i) => i);
    if (dif === 1) barajar(orden); else orden.sort((a, b) => CARTAS[P.mano[b]].coste - CARTAS[P.mano[a]].coste);
    for (const mi of orden) {
      if (!puedeJugar(g, s, mi)) continue;
      if (dif === 1 && Math.random() < 0.25) continue;
      const n = P.mano[mi], c = CARTAS[n], nec = necesitaObjetivo(n); let obj = null;
      if (c.tipo === 'campo' && g.mesa && g.mesa.d === s) continue;
      if (['Nebulosa', 'Canto de la Ballena'].includes(n) && P.estrella.vida > P.estrella.max - 4 && dif > 1) continue;
      if (['Tormenta Solar', 'Magnetar', 'Eclipse', 'Supernova'].includes(n) && !R.campo.length && dif > 1 && n !== 'Supernova') continue;
      if (n === 'Rayos Gamma' && dif > 1 && R.campo.filter(x => x.vida <= 3).length <= P.campo.filter(x => x.vida <= 3).length) continue;
      if (n === 'Agujero de Gusano' && !P.campo.length) continue;
      if (nec === 'propio') obj = {lado:'yo', i:dif === 1 ? Math.floor(Math.random() * P.campo.length) : P.campo.reduce((b, x, i) => x.atk > P.campo[b].atk ? i : b, 0)};
      if (nec === 'rival') {
        const dmg = c.dmg + nivel(n, P.niv) - 1 + (mesaDe(g, s, 'Cinturón de Asteroides') ? 2 : 0);
        const k = dif === 1 ? (R.campo.length && Math.random() < 0.5 ? Math.floor(Math.random() * R.campo.length) : -1) : R.campo.reduce((b, x, i) => (x.vida <= dmg && !x.escudo && (b < 0 || valorObjetivo(x) > valorObjetivo(R.campo[b]))) ? i : b, -1);
        obj = {lado:'rival', i:k};
      }
      if (nec === 'planetaRival') obj = {lado:'rival', i:dif === 1 ? Math.floor(Math.random() * R.campo.length) : R.campo.reduce((b, x, i) => valorObjetivo(x) > valorObjetivo(R.campo[b]) ? i : b, 0)};
      if (jugarCarta(g, s, mi, obj)) { jugo = true; break; }
    }
  }
  // Ataques
  for (let t = 0; t < 12 && g.ganador === null; t++) {
    const listos = P.campo.map((x, i) => i).filter(i => puedeAtacar(g, s, i));
    if (!listos.length) break;
    const ci = listos[0], x = P.campo[ci], prot = protectores(R);
    if (dif === 1 && Math.random() < 0.3) { x.listo = false; x.ataques = 0; continue; }
    let obj = null;
    const amenaza = R.campo.reduce((t, y) => t + atkDe(g, 1 - s, y) * (tiene(y, 'doble') ? 2 : 1), 0);
    const carrera = dif >= 3 && amenaza < P.estrella.vida - 4; // difícil: si no corre peligro, va por la estrella
    if (!prot.length && (dif === 1 ? Math.random() < 0.5 : (golpeTotal() >= R.estrella.vida || !R.campo.length || carrera || dif === 2 && Math.random() < 0.4))) obj = {lado:'rival', i:-1};
    if (!obj) {
      const posibles = prot.length ? prot : R.campo.map((y, j) => j);
      if (!posibles.length) { obj = {lado:'rival', i:-1}; }
      else if (dif === 1) obj = {lado:'rival', i:azar(posibles)};
      else {
        // mata sin morir > mata > cambio que conviene > a la estrella si se puede
        let mejor = -1, mejorV = -99;
        posibles.forEach(j => {
          const y = R.campo[j], a = atkDe(g, s, x, y), b = atkDe(g, 1 - s, y, x);
          const mata = (a >= y.vida && !y.escudo) || (tiene(x, 'veneno') && !y.escudo), muere = (b >= x.vida && !x.escudo) || (tiene(y, 'veneno') && !x.escudo);
          const v = (mata ? valorObjetivo(y) : 0) - (muere ? valorObjetivo(x) : 0) + (mata && !muere ? 5 : 0);
          if (v > mejorV) { mejorV = v; mejor = j; }
        });
        if (mejorV < 0 && !prot.length) obj = {lado:'rival', i:-1};
        else if (mejorV < -2 && dif >= 3) { x.listo = false; x.ataques = 0; continue; }
        else obj = {lado:'rival', i:mejor};
      }
    }
    if (!atacar(g, s, ci, obj)) { x.listo = false; x.ataques = 0; }
  }
  terminarTurno(g, s);
}

/* ---------- Pantalla del duelo ---------- */
function habIconos(hab){ return (hab || []).map(h => HAB[h] ? HAB[h].e : '').join(''); }
function cartaHTML(n, extra, cls, P){
  const c = CARTAS[n], lv = nivel(n, P && P.niv), p = lv - 1;
  const stats = c.tipo === 'planeta' ? (ELEM[c.elem] || '') + ' ' + (c.atk + p) + '⚔ ' + (c.vida + p) + '♥' : c.tipo === 'luna' ? '+' + (c.atk + (c.atk ? p : 0)) + '⚔ +' + (c.vida + p) + '♥' : c.tipo === 'golpe' ? (c.dmg + p) + ' daño' : c.tipo === 'campo' ? 'Campo' : 'Fenómeno';
  const hab = habIconos(c.hab) + (c.da ? '→' + HAB[c.da].e : '');
  return '<div class="vcarta t-' + c.tipo + ' ' + (cls || '') + '" ' + (extra || '') + '><span class="vc-art">' + arteCarta(n) + '</span><span class="vc-n">' + n + '</span>' +
    (c.coste !== undefined ? '<span class="vc-c">' + (P ? costeDe(P, n) : c.coste) + '</span>' : '') + (lv > 1 ? '<span class="vc-lv">' + '★'.repeat(lv) + '</span>' : '') +
    (hab ? '<span class="vc-h">' + hab + '</span>' : '') + '<span class="vc-s">' + stats + '</span></div>';
}
function campoHTML(g, s, lado, marcables){
  const P = g.p[s];
  return P.campo.map((x, i) => '<div class="vplan' + (x.listo && x.ataques > 0 && lado === 'yo' ? ' listo' : '') + (x.aturdido ? ' atur' : '') + (tiene(x, 'protector') ? ' prot' : '') + (marcables && marcables.includes(i) ? ' blanco' : '') + '" data-lado="' + lado + '" data-i="' + i + '">' +
    '<span class="vc-art">' + arteCarta(x.c) + '</span><span class="vc-n">' + x.c + (x.lv > 1 ? ' ' + '★'.repeat(x.lv) : '') + '</span>' +
    '<span class="vc-h">' + habIconos(x.hab.filter(h => h !== 'escudo' || x.escudo)) + '</span><span class="vc-s">' + (ELEM[CARTAS[x.c].elem] || '') + ' ' + atkDe(g, s, x) + '⚔ ' + x.vida + '♥</span></div>').join('') || '<div class="vvacio">Sin planetas</div>';
}
function pintarVersus(){
  if (!G) return;
  const yo = VS.yo, P = G.p[yo], R = G.p[1 - yo], miTurno = G.turno === yo && G.ganador === null;
  const sel = VS.sel, prot = protectores(R);
  let marcables = null, estrellaBlanco = false;
  if (sel && sel.tipo === 'campo') { marcables = prot.length ? prot : R.campo.map((x, i) => i); estrellaBlanco = !prot.length; }
  if (sel && sel.tipo === 'mano') { const nec = necesitaObjetivo(P.mano[sel.i]); if (nec === 'rival') { marcables = R.campo.map((x, i) => i); estrellaBlanco = true; } if (nec === 'planetaRival') marcables = R.campo.map((x, i) => i); }
  let h = '<div class="vtop"><button class="linkbtn" id="vsSalir">Salir</button><span>' + (VS.modo === 'red' ? 'Sala ' + VS.sala : esc(R.nombre) + ' · ' + DIFICULTAD[VS.dif || 2]) + ' · ' + MODOS_VS[G.modo || 'clasico'].n + '</span><button class="linkbtn" id="vsChatBtn">💬</button></div>';
  h += '<div class="vchatline" id="vsBurbuja"></div>';
  h += '<div class="vestrella rival' + (estrellaBlanco ? ' blanco' : '') + (prot.length ? ' cubierta' : '') + '" data-lado="rival" data-i="-1">' + ico(R.estrella.n, CARTAS[R.estrella.n].e, 'mediano') + ' <b>' + esc(R.nombre) + '</b> <span class="vida">' + Math.max(0, R.estrella.vida) + '♥</span><small>Mano ' + R.mano.length + ' · Mazo ' + R.mazo.length + (prot.length ? ' · 🛡️ protegida' : '') + '</small></div>';
  h += '<div class="vcampo">' + campoHTML(G, 1 - yo, 'rival', marcables) + '</div>';
  const mesa = G.mesa ? '<div class="vmesa" id="vsMesa">' + CARTAS[G.mesa.n].e + ' <b>' + G.mesa.n + '</b> <small>de ' + esc(G.p[G.mesa.d].nombre) + '</small></div>' : '';
  h += '<div class="vlog">' + mesa + '<span>' + esc(G.log.slice(-2).join(' · ') || 'Empieza el duelo') + '</span></div>';
  h += '<div class="vcampo">' + campoHTML(G, yo, 'yo') + '</div>';
  h += '<div class="vestrella' + (protectores(P).length ? ' cubierta' : '') + '">' + ico(P.estrella.n, CARTAS[P.estrella.n].e, 'mediano') + ' <b>' + esc(P.nombre) + '</b> <span class="vida">' + Math.max(0, P.estrella.vida) + '♥</span> <span class="ener">⚡ ' + P.energia + '/' + P.maxE + '</span><small>Mazo ' + P.mazo.length + '</small></div>';
  h += '<div class="vayuda">' + (G.ganador !== null ? '' : !miTurno ? 'Turno de ' + esc(R.nombre) + '…' : sel ? (sel.tipo === 'mano' ? 'Elige un objetivo para ' + P.mano[sel.i] : 'Elige a quién ataca ' + P.campo[sel.i].c + (prot.length ? ' (primero sus 🛡️ Protectores)' : '')) + ' · <a id="vsCancel">cancelar</a>' : 'Toca una carta para jugarla, o un planeta que brille para atacar. Mantén apretada una carta para ver qué hace.') + '</div>';
  h += '<div class="vmano">' + P.mano.map((n, i) => cartaHTML(n, 'data-m="' + i + '"', (miTurno && puedeJugar(G, yo, i) ? 'puede' : 'nopuede') + (sel && sel.tipo === 'mano' && sel.i === i ? ' sel' : ''), P)).join('') + '</div>';
  h += '<button class="btn vfin" id="vsFin"' + (miTurno ? '' : ' disabled') + '>Terminar turno</button>';
  h += '<div class="vchat oculto" id="vsChat"><div class="vreac">' + REACCIONES.map(r => '<button data-r="' + r + '">' + r + '</button>').join('') + '</div>' + (VS.modo === 'red' ? '<div class="vchatin"><input id="vsMsg" maxlength="80" placeholder="Escribe algo…"><button class="btn" id="vsEnviar">Enviar</button></div>' : '') + '<div class="vchatlog">' + (VS.chat || []).slice(-6).map(m => '<div><b>' + esc(m.de) + ':</b> ' + esc(m.t) + '</div>').join('') + '</div></div>';
  $('versus').innerHTML = h;
  if (IMG.vs_mesa) $('versus').style.backgroundImage = 'linear-gradient(rgba(20,18,16,.82),rgba(20,18,16,.9)),url(' + IMG.vs_mesa + ')';
  $('vsSalir').onclick = salirVersus;
  $('vsChatBtn').onclick = () => $('vsChat').classList.toggle('oculto');
  $('versus').querySelectorAll('[data-r]').forEach(b => b.onclick = () => { enviarChat(b.dataset.r); $('vsChat').classList.add('oculto'); });
  if ($('vsEnviar')) $('vsEnviar').onclick = () => { const t = $('vsMsg').value.trim(); if (t) { enviarChat(t); $('vsMsg').value = ''; } };
  if ($('vsMesa')) $('vsMesa').onclick = () => toast(G.mesa.n + ': ' + CARTAS[G.mesa.n].d, 3200);
  if ($('vsCancel')) $('vsCancel').onclick = () => { VS.sel = null; pintarVersus(); };
  $('vsFin').onclick = () => { if (terminarTurno(G, yo)) { VS.sel = null; trasJugada(); } };
  const detalle = n => toast(n + ': ' + cartaTextoNivel(n, nivel(n, P.niv)) + (habTexto(n) ? ' · ' + habTexto(n) : ''), 3600);
  $('versus').querySelectorAll('[data-m]').forEach(el => {
    let t = null, largo = false;
    el.onpointerdown = () => { largo = false; t = setTimeout(() => { largo = true; detalle(P.mano[+el.dataset.m]); }, 450); };
    el.onpointerup = el.onpointerleave = () => clearTimeout(t);
    el.onclick = () => {
      if (largo) return;
      const i = +el.dataset.m;
      if (!miTurno || !puedeJugar(G, yo, i)) { detalle(P.mano[i]); return; }
      if (necesitaObjetivo(P.mano[i])) { VS.sel = {tipo:'mano', i}; pintarVersus(); return; }
      if (jugarCarta(G, yo, i, null)) trasJugada();
    };
  });
  $('versus').querySelectorAll('[data-lado]').forEach(el => el.onclick = () => {
    const obj = {lado:el.dataset.lado, i:+el.dataset.i};
    const lista = obj.lado === 'yo' ? P : R, x = obj.i >= 0 && lista.campo[obj.i];
    if (!miTurno) { if (x) toast(x.c + ': ' + (x.hab.map(h => HAB[h].e + ' ' + HAB[h].n).join(' · ') || 'sin habilidades'), 2600); return; }
    if (sel && sel.tipo === 'mano') { if (jugarCarta(G, yo, sel.i, obj)) { VS.sel = null; trasJugada(); } else toast('Ese objetivo no sirve.'); return; }
    if (sel && sel.tipo === 'campo' && obj.lado === 'rival') {
      if (!objetivoValido(G, yo, obj)) { toast(prot.length ? 'Primero tienes que vencer a sus 🛡️ Protectores.' : 'Ese objetivo no sirve.'); return; }
      if (atacar(G, yo, sel.i, obj)) { VS.sel = null; trasJugada(); } return;
    }
    if (obj.lado === 'yo' && obj.i >= 0 && puedeAtacar(G, yo, obj.i)) { VS.sel = {tipo:'campo', i:obj.i}; pintarVersus(); return; }
    if (x) toast(x.c + ': ' + (x.hab.map(h => HAB[h].e + ' ' + HAB[h].n).join(' · ') || 'sin habilidades'), 2600);
  });
  mostrarAviso();
  if (G.ganador !== null) finVersus();
}
/* Cartel grande cuando sale un evento */
function mostrarAviso(){
  if (!G.aviso || (VS.avisoVisto === G.aviso.id)) return;
  VS.avisoVisto = G.aviso.id;
  const E = CARTAS[G.aviso.n], d = document.createElement('div'); d.className = 'vevento';
  d.innerHTML = '<div><span class="vev-art">' + arteCarta(G.aviso.n) + '</span><b>¡EVENTO!</b><strong>' + G.aviso.n + '</strong><p>' + E.d + '</p><small>Lo robó ' + esc(G.aviso.quien) + '</small></div>';
  d.onclick = () => d.remove();
  $('versus').appendChild(d); setTimeout(() => d.remove(), 2600);
}
function trasJugada(){
  pintarVersus();
  if (VS.modo === 'red') { subirDuelo(); return; }
  if (VS.cayo) { VS.cayo = 0; if (Math.random() < 0.35) hablaIA('golpe'); }
  if (G.ganador === null && G.turno !== VS.yo) setTimeout(() => {
    if (!G) return;
    turnoIA(G, 1 - VS.yo, VS.dif || 2);
    if (VS.cayo) { VS.cayo = 0; if (Math.random() < 0.4) hablaIA('ataque'); }
    pintarVersus();
  }, 800);
}
function finVersus(){
  if (VS.terminado) return; VS.terminado = true;
  const gane = G.ganador === VS.yo;
  if (VS.poll) { clearInterval(VS.poll); VS.poll = null; }
  if (VS.pollChat) { clearInterval(VS.pollChat); VS.pollChat = null; }
  let premio = '';
  if (gane) {
    save.victoriasVs = (save.victoriasVs || 0) + 1;
    const polvo = VS.modo === 'ia' ? (VS.dif || 2) + (G.modo === 'epico' ? 1 : 0) : 2;
    save.recursos['Polvo estelar'] = (save.recursos['Polvo estelar'] || 0) + polvo;
    premio = ' Ganaste ' + polvo + ' Polvo estelar.';
    const nueva = cartaPremio(VS.modo === 'ia' ? 0.45 + 0.15 * (VS.dif || 2) : 0.6);
    if (nueva) premio += ' ¡Y una carta nueva: ' + nueva + '!';
    const r = VS.rival;
    if (VS.modo === 'ia' && r && r.premio && !save.cartas.includes(r.premio)) { save.cartas.push(r.premio); premio += ' ¡Venciste a un jefe! Carta legendaria: ' + r.premio + '.'; }
    if (VS.modo === 'ia') hablaIA('pierde');
  } else if (VS.modo === 'ia') hablaIA('gana');
  save.duelosVs = (save.duelosVs || 0) + 1;
  guardar();
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = '<div><div class="big">' + (gane ? '🏆' : '💥') + '</div><strong>' + (gane ? 'GANASTE EL DUELO' : 'PERDISTE EL DUELO') + '</strong><p>' + (gane ? 'La estrella rival se apagó.' + premio : 'Tu estrella se apagó. ¡La próxima será!') + '</p><button class="btn">Volver</button></div>';
  m.querySelector('button').onclick = () => { m.remove(); salirVersus(); };
  $('app').appendChild(m);
}
/* Una carta de Versus que todavía no tienes (si ya las tienes todas, no hay) */
function cartaPremio(prob){
  const faltan = PREMIOS_VS.filter(n => !save.cartas.includes(n));
  if (!faltan.length || Math.random() > prob) return null;
  const n = faltan[Math.floor(Math.random() * faltan.length)]; save.cartas.push(n); return n;
}
function salirVersus(){ if (VS && VS.poll) clearInterval(VS.poll); if (VS && VS.pollChat) clearInterval(VS.pollChat); G = null; VS = null; hub('versus'); }

/* ---------- Chat y reacciones ---------- */
const REACCIONES = ['😀', '😂', '😮', '😡', '👏', '🔥', '🐋', 'GG'];
function enviarChat(t){
  const m = {de:save.nombre, t, id:Date.now() + '' + Math.random()};
  VS.chat = (VS.chat || []).concat(m).slice(-20); burbuja(m);
  if (VS.modo === 'red' && enLinea) srv().vsChat(VS.sala, JSON.stringify(m));
  if (VS.modo === 'ia' && Math.random() < 0.6) setTimeout(() => hablaIA('reaccion'), 900);
}
function burbuja(m){
  const b = $('vsBurbuja'); if (!b) return;
  b.innerHTML = '<span><b>' + esc(m.de) + ':</b> ' + esc(m.t) + '</span>'; b.classList.add('ver');
  clearTimeout(VS.tBurbuja); VS.tBurbuja = setTimeout(() => { const x = $('vsBurbuja'); if (x) x.classList.remove('ver'); }, 3500);
}
function hablaIA(cuando){
  if (!VS || VS.modo !== 'ia' || !VS.rival) return;
  const f = (VS.rival.frases || {})[cuando] || FRASES_IA[cuando]; if (!f) return;
  const m = {de:VS.rival.n, t:f[Math.floor(Math.random() * f.length)], id:Date.now()};
  VS.chat = (VS.chat || []).concat(m).slice(-20); burbuja(m);
}
const FRASES_IA = {
  golpe:['¡Eso dolió!', 'Hmm…', '😮', 'No lo vi venir.'],
  ataque:['¡Toma eso!', '😂', 'Demasiado fácil.', '🔥'],
  reaccion:['😀', '👏', '¿Eso es todo?', 'GG'],
  gana:['¡Gané! GG', 'Mejor suerte la próxima.'],
  pierde:['GG… bien jugado.', 'Esta vez ganaste tú.'],
};

/* ---------- Rivales y modos ---------- */
const RIVALES_IA = [
  {n:'Nave sin gente', pj:'fantasma', e:'Enana Roja', dif:1, d:'Una nave vacía que juega sola… y mal.', frases:{golpe:['…'], ataque:['…'], reaccion:['…', '📡'], gana:['…'], pierde:['…']}},
  {n:'Sonda de Elena', pj:'elena', e:'El Sol', dif:1, d:'Elena practica contigo. Buena para aprender.', frases:{golpe:['¡Interesante!'], ataque:['¡Para la ciencia!'], reaccion:['😀', '¡Bien!'], gana:['¡Funcionó mi teoría!'], pierde:['Anotaré esto. ¡Bien jugado!']}},
  {n:'Capitán Garra', pj:'garra', e:'Gigante Azul', dif:2, d:'Pirata. Ataca mucho y piensa poco.', frases:{golpe:['¡Arrr! ¡Mi nave!'], ataque:['¡Al abordaje!', '¡Arrr!'], reaccion:['😂', '¡Arrr!'], gana:['¡El botín es mío!'], pierde:['Volveré… ¡Arrr!']}},
  {n:'Rook de Los Cuervos', pj:'rook', e:'Enana Roja', dif:2, d:'Juega sucio, pero es justo.', frases:{golpe:['Nada mal.'], ataque:['Los Cuervos no perdonan.'], reaccion:['🐦‍⬛'], gana:['Los Cuervos ganan otra vez.'], pierde:['Te ganaste mi respeto.']}},
  {n:'Vex', pj:'vex', e:'Estrella de Neutrones', dif:3, d:'Cazarrecompensas. No deja pasar un error.', frases:{golpe:['Calculado.'], ataque:['Objetivo eliminado.'], reaccion:['…'], gana:['Recompensa cobrada.'], pierde:['Esto no se termina aquí.']}},
  {n:'Agente de Helios', pj:'agente', e:'Estrella de Neutrones', dif:3, d:'El Consorcio juega para ganar.', frases:{golpe:['Una pérdida aceptable.'], ataque:['Helios siempre gana.'], reaccion:['Qué infantil.'], gana:['Todo según el plan.'], pierde:['Esto será reportado.']}},
  {n:'ÉXODO', pj:'exodo', e:'Gigante Azul', dif:3, jefe:true, d:'La IA. Sus cartas están mejoradas.', frases:{golpe:['ERROR. RECALCULANDO.'], ataque:['EVACUACIÓN EN CURSO.'], reaccion:['EMOCIÓN NO RECONOCIDA.'], gana:['PROTOCOLO COMPLETO.'], pierde:['…NO ESTABA EN LOS CÁLCULOS.']}},
];
function vsContraIA(k){
  const r = RIVALES_IA[k], modo = modoVs();
  if (r.req && !r.req()) { toast('🔒 ' + r.pista, 3000); return; }
  const nivIA = {}; Object.keys(CARTAS).forEach(c => nivIA[c] = r.jefe ? NIVEL_MAX : Math.min(NIVEL_MAX, r.dif));
  G = nuevoDuelo(nuevoJugador(save.nombre, 'El Sol', miMazo(modo), save.niveles || {}, modo), nuevoJugador(r.n, r.e, mazoIA(r.dif + (r.jefe ? 1 : 0), modo), r.dif >= 2 ? nivIA : {}, modo), modo);
  if (r.vidaExtra) { G.p[1].estrella.vida += r.vidaExtra; G.p[1].estrella.max += r.vidaExtra; }
  VS = {modo:'ia', yo:0, sel:null, dif:r.dif, rival:r, chat:[]};
  mostrar('versus'); pintarVersus();
  setTimeout(() => hablaIA('reaccion'), 1200);
}
/* En línea: solo funciona dentro de Google Apps Script */
function vsCrearSala(){
  if (!enLinea) { toast('El duelo en línea necesita conexión con el servidor.', 3500); return; }
  const modo = modoVs();
  const g = {p:[nuevoJugador(save.nombre, 'El Sol', miMazo(modo), save.niveles || {}, modo), null], turno:0, n:0, log:[], ganador:null, v:0, esperando:true, modo};
  srv().withSuccessHandler(sala => {
    VS = {modo:'red', yo:0, sala, sel:null, chat:[]}; G = g;
    mostrar('versus'); $('versus').innerHTML = '<div class="vespera"><h1>SALA ' + sala + '</h1><p>Pásale este código a tu rival.</p><p class="sub">Modo ' + MODOS_VS[modo].n + '. Esperando que se una…</p><button class="btn" id="vsSalir">Cancelar</button></div>';
    $('vsSalir').onclick = salirVersus;
    VS.poll = setInterval(bajarDuelo, 2500); VS.pollChat = setInterval(bajarChat, 3000);
  }).withFailureHandler(e => toast('No se pudo crear la sala: ' + e.message, 3500)).vsCrear(JSON.stringify(g));
}
function vsUnirse(sala){
  if (!enLinea) { toast('El duelo en línea necesita conexión con el servidor.', 3500); return; }
  sala = (sala || '').trim().toUpperCase(); if (!sala) return;
  srv().withSuccessHandler(j => {
    if (!j) { toast('No existe esa sala.'); return; }
    const g = JSON.parse(j); if (!g.esperando) { toast('Esa sala ya está llena.'); return; }
    const modo = g.modo || 'clasico';
    const yo = nuevoJugador(save.nombre, 'El Sol', miMazo(modo), save.niveles || {}, modo);
    G = nuevoDuelo(g.p[0], yo, modo); G.v = g.v + 1;
    VS = {modo:'red', yo:1, sala, sel:null, chat:[]};
    mostrar('versus'); subirDuelo();
    VS.poll = setInterval(bajarDuelo, 2500); VS.pollChat = setInterval(bajarChat, 3000);
  }).vsLeer(sala);
}
function subirDuelo(){ pintarVersus(); srv().withFailureHandler(() => toast('Se perdió la conexión.')).vsGuardar(VS.sala, JSON.stringify(G)); }
function bajarDuelo(){
  if (!VS || VS.modo !== 'red') return;
  if (G && !G.esperando && G.turno === VS.yo && G.ganador === null) return; // mi turno: no pisar mis jugadas
  srv().withSuccessHandler(j => {
    if (!j || !VS) return; const g = JSON.parse(j);
    if (g.esperando) return;
    if (!G || G.esperando || g.v > G.v) { G = g; pintarVersus(); }
  }).vsLeer(VS.sala);
}
function bajarChat(){
  if (!VS || VS.modo !== 'red') return;
  srv().withSuccessHandler(j => {
    if (!j || !VS) return;
    const lista = JSON.parse(j), ids = new Set((VS.chat || []).map(m => m.id));
    lista.forEach(m => { if (!ids.has(m.id)) { VS.chat.push(m); if (m.de !== save.nombre) burbuja(m); } });
  }).vsLeerChat(VS.sala);
}

/* ---------- Pestaña Versus ---------- */
function vistaVersus(){
  const modo = modoVs();
  let h = '<div><h1>VERSUS</h1><div class="sub">Duelos de cartas por turnos contra las otras naves que escaparon de la Tierra.</div></div>';
  if (!save.bienvenidaVs) {
    save.bienvenidaVs = true; const regalo = [];
    for (let i = 0; i < 5; i++) { const n = cartaPremio(1); if (n) regalo.push(n); }
    guardar();
    if (regalo.length) h += '<div class="frag" style="font-style:normal"><b>🎁 Sobre de bienvenida</b><br>Recibiste ' + regalo.join(', ') + '.</div>';
  }
  h += '<div class="frag" style="font-style:normal"><b>👥 Jugar con otra persona</b><br>1. Uno toca <b>Crear sala</b> y le aparece un código de 4 letras.<br>2. El otro escribe ese código y toca <b>Unirse</b>.<br>3. ¡Listo! Juegan por turnos, cada uno en su celular. Con 💬 se mandan reacciones.</div>';
  h += '<div><h2>CONTRA OTRO JUGADOR</h2><button class="mision" id="vsCrear"><span>Crear sala (' + MODOS_VS[modo].n + ')</span><span>＋</span></button>';
  h += '<div style="display:flex;gap:8px"><input id="vsCodigo" maxlength="4" placeholder="CÓDIGO" style="flex:1;font-family:inherit;font-size:16px;padding:12px;background:var(--panel);color:var(--light);border:0;text-transform:uppercase"><button class="btn" id="vsUnir">Unirse</button></div>';
  if (!enLinea) h += '<div class="sub" style="margin-top:6px">El duelo en línea necesita conexión con el servidor.</div>';
  h += '</div>';
  h += '<details class="vacio"><summary><b>Cómo se juega</b> (toca para ver)</summary>Tu estrella es tu vida. Cada turno ganas energía para invocar planetas, poner lunas, lanzar asteroides, desatar fenómenos o poner un campo. Puedes atacar la estrella rival mientras no tenga un 🛡️ Protector. Ventajas: 🔥 gana a ❄️, ❄️ a 🌊, 🌊 a 🔥, 🌪️ a 🪨, 🪨 a 🌿 y 🌿 a 🌪️ (+2 de daño). Los eventos se mezclan solos en el mazo y pasan apenas los robas.<br><br>' + Object.values(HAB).map(x => x.e + ' <b>' + x.n + '</b>: ' + x.d).join('<br>') + '</details>';

  h += '<div><h2>MODO</h2><div class="vmodos">' + Object.entries(MODOS_VS).map(([k, m]) => '<button class="' + (k === modo ? 'on' : '') + '" data-modo="' + k + '">' + m.n + '</button>').join('') + '</div><div class="sub">' + MODOS_VS[modo].d + '</div></div>';
  const mv = mazoValido(), total = PREMIOS_VS.length, tengo = PREMIOS_VS.filter(n => save.cartas.includes(n)).length;
  h += '<div><h2>MI MAZO</h2><button class="mision" id="vsMazo"><span>Armar mi mazo<br><small class="sub">' + (mv.length ? mv.length + '/' + MAZO_TAM + ' cartas elegidas' + (mv.length < MAZO_TAM ? ' (se completa solo)' : '') : 'Automático: tus cartas + básicas') + '</small></span><span>✎</span></button>';
  h += '<button class="mision" id="vsSobre"' + ((save.recursos['Polvo estelar'] || 0) >= 4 && tengo < total ? '' : ' disabled') + '><span>' + ico('Polvo estelar') + 'Abrir un Sobre Estelar<br><small class="sub">4 Polvo estelar · 2 cartas al azar · Cartas de Versus: ' + tengo + '/' + total + '</small></span><span>🎴</span></button></div>';
  h += '<div><h2>CONTRA LA IA</h2>' + RIVALES_IA.map((r, i) => { const ab = !r.req || r.req(); return '<button class="mision rival' + (ab ? '' : ' lock') + '" data-ia="' + i + '"><span class="rv-ret">' + retrato(r.pj) + '</span><span>' + (ab ? r.n : '???') + '<br><small class="sub">' + (ab ? DIFICULTAD[r.dif] + (r.jefe && r.dif < 4 ? ' · JEFE' : '') + ' · ' + r.d + (r.premio ? (save.cartas.includes(r.premio) ? ' · ✓ ' : ' · Premio: ') + r.premio : '') : r.pista) + '</small></span><span>' + (ab ? '▶' : '🔒') + '</span></button>'; }).join('') + '</div>';
  h += '<div class="sub">Duelos ganados: ' + (save.victoriasVs || 0) + ' de ' + (save.duelosVs || 0) + '</div>';
  return h;
}
function eventosVersus(v){
  v.querySelectorAll('[data-ia]').forEach(b => b.onclick = () => vsContraIA(+b.dataset.ia));
  v.querySelectorAll('[data-modo]').forEach(b => b.onclick = () => { save.vsModo = b.dataset.modo; guardar(); hub('versus'); });
  if ($('vsMazo')) $('vsMazo').onclick = () => hub('mazo');
  if ($('vsSobre')) $('vsSobre').onclick = abrirSobre;
  if ($('vsCrear')) $('vsCrear').onclick = vsCrearSala;
  if ($('vsUnir')) $('vsUnir').onclick = () => vsUnirse($('vsCodigo').value);
}
function abrirSobre(){
  if ((save.recursos['Polvo estelar'] || 0) < 4) return;
  save.recursos['Polvo estelar'] -= 4;
  const salen = [];
  for (let i = 0; i < 2; i++) { const n = cartaPremio(1); if (n) salen.push(n); }
  if (salen.length < 2) save.recursos['Polvo estelar'] += 2 * (2 - salen.length); // ya tenías todas: te devuelve polvo
  guardar(); hub('versus');
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = '<div><strong>SOBRE ESTELAR</strong><div class="sobre">' + salen.map(n => '<div class="sobre-c"><span>' + arteCarta(n) + '</span><b>' + n + '</b><small>' + (habTexto(n) || cartaTextoNivel(n, 1)) + '</small></div>').join('') + '</div>' + (salen.length ? '' : '<p>Ya tienes todas las cartas.</p>') + '<button class="btn">¡Genial!</button></div>';
  m.querySelector('button').onclick = () => m.remove();
  $('app').appendChild(m);
}

/* ---------- Editor de mazo ---------- */
const TIPOS_MAZO = [['planeta', 'PLANETAS Y NAVES'], ['luna', 'LUNAS'], ['golpe', 'ASTEROIDES Y COMETAS'], ['fenomeno', 'FENÓMENOS'], ['campo', 'CAMPOS']];
function vistaMazo(){
  const m = mazoValido(), cuenta = n => m.filter(x => x === n).length;
  const filtro = VS_FILTRO || 'planeta';
  let h = '<div><h1>MI MAZO · ' + m.length + '/' + MAZO_TAM + '</h1><div class="sub">Tus cartas van hasta ' + MAX_COPIAS + ' veces; las básicas, hasta ' + MAX_BASICA + '. Los eventos se agregan solos. Si faltan cartas, se completa solo. En modo Rápido se usan 20 al azar.</div></div>';
  h += '<div style="display:flex;gap:8px"><button class="btn" id="mzCompletar" style="flex:1;font-size:13px">Completar</button><button class="btn ghost" id="mzVaciar" style="flex:1;font-size:13px;color:var(--light)">Vaciar</button><button class="btn" id="mzListo" style="flex:1;font-size:13px">Listo</button></div>';
  h += '<div class="vmodos">' + TIPOS_MAZO.map(([k, n]) => '<button class="' + (k === filtro ? 'on' : '') + '" data-filtro="' + k + '">' + n.split(' ')[0] + '</button>').join('') + '</div>';
  const fila = (n, max, bloqueada) => { const k = cuenta(n), lv = nivel(n);
    return '<div class="mzfila' + (bloqueada ? ' bloq' : '') + '"><span class="mzart">' + arteCarta(n) + '</span><span class="mztxt"><b>' + n + (lv > 1 ? ' ' + '★'.repeat(lv) : '') + '</b><small>' + (CARTAS[n].coste !== undefined ? '⚡' + CARTAS[n].coste + ' · ' : '') + cartaTextoNivel(n, lv) + (habTexto(n) ? ' · ' + habTexto(n) : '') + (bloqueada ? '<br>🔒 ' + (CARTAS[n].vs ? 'Se gana en el Versus' : 'Se gana en la Aventura') : '') + '</small></span>' +
      (bloqueada ? '<span></span>' : '<span class="mzbtn"><button data-menos="' + n + '"' + (k ? '' : ' disabled') + '>−</button><b>' + k + '</b><button data-mas="' + n + '"' + (k < max && m.length < MAZO_TAM ? '' : ' disabled') + '>+</button></span>') + '</div>'; };
  const todas = Object.keys(CARTAS).filter(n => usableEnMazo(n) && CARTAS[n].tipo === filtro);
  const mias = todas.filter(n => CARTAS[n].basica || save.cartas.includes(n)), faltan = todas.filter(n => !mias.includes(n));
  h += '<div><h2>' + TIPOS_MAZO.find(t => t[0] === filtro)[1] + ' · ' + mias.length + '/' + todas.length + '</h2>' + (mias.length ? mias.map(n => fila(n, maxCopias(n))).join('') : '<span class="sub">Todavía no tienes de estas.</span>') + '</div>';
  if (faltan.length) h += '<div><h2>POR CONSEGUIR</h2>' + faltan.map(n => fila(n, 0, true)).join('') + '</div>';
  return h;
}
let VS_FILTRO = 'planeta';
function eventosMazo(v){
  const m = () => save.mazo = mazoValido();
  v.querySelectorAll('[data-filtro]').forEach(b => b.onclick = () => { VS_FILTRO = b.dataset.filtro; hub('mazo'); });
  v.querySelectorAll('[data-mas]').forEach(b => b.onclick = () => { m(); save.mazo.push(b.dataset.mas); guardar(); hub('mazo'); });
  v.querySelectorAll('[data-menos]').forEach(b => b.onclick = () => { m(); const i = save.mazo.lastIndexOf(b.dataset.menos); if (i >= 0) save.mazo.splice(i, 1); guardar(); hub('mazo'); });
  $('mzCompletar').onclick = () => { save.mazo = completarMazo(mazoValido()); guardar(); hub('mazo'); };
  $('mzVaciar').onclick = () => { save.mazo = []; guardar(); hub('mazo'); };
  $('mzListo').onclick = () => hub('versus');
}
