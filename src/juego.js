/* ================== GUARDADO ================== */
const enAppsScript = typeof google !== 'undefined' && google.script && google.script.run;
/* Versión app (APK) y web: el Versus en línea usa Firebase Realtime Database como servidor.
   La dirección de la base se pone en window.GALAXIA_FIREBASE. La partida se guarda en el celular. */
const FIREBASE_URL = ((typeof window !== 'undefined' && window.GALAXIA_FIREBASE) || '').replace(/\/$/, '');
const enLinea = !!(enAppsScript || FIREBASE_URL);
const fb = (ruta, opciones) => fetch(FIREBASE_URL + '/' + ruta + '.json', opciones).then(x => { if (!x.ok) throw new Error('Servidor: ' + x.status); return x.json(); });
const SERVIDOR_FB = {
  async vsCrear(json){
    for (let t = 0; t < 8; t++) {
      const sala = Array.from({length:4}, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)]).join('');
      if (await fb('salas/' + sala + '/hora')) continue; // ya existe
      await fb('salas/' + sala, {method:'PUT', body:JSON.stringify({estado:json, hora:{'.sv':'timestamp'}})});
      return sala;
    }
    throw new Error('No se encontró un código libre');
  },
  vsLeer: sala => fb('salas/' + sala + '/estado'),
  async vsGuardar(sala, json){
    const actual = await fb('salas/' + sala + '/estado');
    if (actual && JSON.parse(actual).v >= JSON.parse(json).v) return null; // solo se guarda si es más nuevo
    await fb('salas/' + sala, {method:'PATCH', body:JSON.stringify({estado:json, hora:{'.sv':'timestamp'}})});
    return null;
  },
  async vsChat(sala, json){
    const m = JSON.parse(json); m.t = String(m.t || '').slice(0, 80); m.de = String(m.de || '').slice(0, 30);
    await fb('chats/' + sala, {method:'POST', body:JSON.stringify(m)});
    return null;
  },
  async vsLeerChat(sala){
    const d = await fb('chats/' + sala, {}).catch(() => null);
    return JSON.stringify(Object.values(d || {}).slice(-20));
  },
};
function srv(){
  if (enAppsScript) return google.script.run;
  let ok = () => {}, bad = () => {};
  const r = new Proxy({}, {get(_, fn){
    if (fn === 'withSuccessHandler') return f => { ok = f; return r; };
    if (fn === 'withFailureHandler') return f => { bad = f; return r; };
    return (...args) => Promise.resolve().then(() => SERVIDOR_FB[fn](...args)).then(x => ok(x)).catch(e => bad(e));
  }});
  return r;
}
let save = null;
function saveNuevo(){
  return {nombre:'', recuerda:false, cartas:[], logros:[], aliados:[], comodines:{}, puntos:{}, paquetes:[], pistas:[], faccion:null, viajes:0, recursos:{},
          fragmentos:[], finales:[], misiones:[]};
}
/* Respaldo automático en Firebase: cada partida tiene un código de 8 letras.
   Con ese código se recupera la partida en otro celular o después de reinstalar. */
const LETRAS_COD = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function codigoRespaldo(){
  if (!save.codigo) save.codigo = Array.from({length:8}, () => LETRAS_COD[Math.floor(Math.random() * LETRAS_COD.length)]).join('');
  return save.codigo;
}
let tRespaldo = null;
function respaldarNube(ya){
  if (!FIREBASE_URL || !save || !save.nombre) return Promise.resolve(false);
  clearTimeout(tRespaldo);
  const subir = () => fetch(FIREBASE_URL + '/respaldos/' + codigoRespaldo() + '.json', {method:'PUT', body:JSON.stringify({datos:JSON.stringify(save), hora:{'.sv':'timestamp'}})})
    .then(r => { if (r.ok) { save.ultimoRespaldo = Date.now(); try { localStorage.setItem('galaxia_partida', JSON.stringify(save)); } catch(e) {} } return r.ok; }).catch(() => false);
  if (ya) return subir();
  tRespaldo = setTimeout(subir, 4000); // espera a que dejes de jugar unos segundos
  return Promise.resolve(true);
}
function recuperarNube(cod){
  return fetch(FIREBASE_URL + '/respaldos/' + cod + '.json').then(r => r.ok ? r.json() : null).then(d => d && d.datos ? JSON.parse(d.datos) : null);
}
function guardar(){
  const json = JSON.stringify(save);
  if (enAppsScript) { google.script.run.guardarPartida(json); return; }
  try { localStorage.setItem('galaxia_partida', json); } catch(e) {}
  respaldarNube();
}
function cargar(cb){
  if (enAppsScript) {
    google.script.run.withSuccessHandler(j => { save = j ? JSON.parse(j) : null; cb(); })
      .withFailureHandler(() => { save = null; cb(); }).cargarPartida();
    return;
  }
  try { const j = localStorage.getItem('galaxia_partida'); save = j ? JSON.parse(j) : null; } catch(e) { save = null; }
  cb();
}

/* ================== PANTALLAS ================== */
const $ = id => document.getElementById(id);
function mostrar(id){ document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id)); }

function introPaso(html){ const el = $('intro'); el.innerHTML = '<div class="fade" style="display:flex;flex-direction:column;gap:24px;align-items:center">' + html + '</div>'; mostrar('intro'); }

function intro(){
  save = saveNuevo();
  introPaso('<div class="big">Despierta.</div><div class="btnrow"><button class="btn" id="i1">…</button></div>');
  $('i1').onclick = () => {
    introPaso('<p>¿Me escuchas?<br>¿Cuál es tu nombre?</p><input id="iNom" maxlength="20" autocomplete="off"><div class="btnrow"><button class="btn" id="i2">Continuar</button></div>');
    const inp = $('iNom'); inp.focus();
    const seguir = () => {
      const n = inp.value.trim(); if (!n) { inp.focus(); return; }
      save.nombre = n;
      introPaso('<p>Bien, ' + esc(n) + '.<br>¿Recuerdas todo?</p><div class="btnrow"><button class="btn" id="si">Sí</button><button class="btn ghost" id="no">No</button></div>');
      $('si').onclick = () => { save.recuerda = true; lore(['Entonces no hay tiempo que perder, comandante ' + esc(n) + '.']); };
      $('no').onclick = () => { save.recuerda = false; lore([
        'Estuviste en criosueño mucho tiempo. Soy Tomás, el médico de la nave.',
        'La Tierra sufrió un evento de extinción masiva. Ya no se puede vivir allí.',
        'Esta nave fue una de las pocas que lograron escapar. Ella, su tripulación y el Módulo Espacial 0 es todo lo que queda.',
        'Nuestra misión, comandante ' + esc(n) + ': devolverle la vida a la Tierra.'
      ]); };
    };
    $('i2').onclick = seguir; inp.onkeydown = e => { if (e.key === 'Enter') seguir(); };
  };
}
function lore(lineas, i = 0){
  if (i >= lineas.length) { guardar(); hub(); return; }
  introPaso('<p>' + lineas[i] + '</p><div class="btnrow"><button class="btn" id="lx">Continuar</button></div>');
  $('lx').onclick = () => lore(lineas, i + 1);
}

let pestana = 'misiones';
const PESTANAS = [['misiones','🚀','Misiones'],['sistema','🪐','Sistema'],['versus','⚔️','Versus'],['cartas','🃏','Cartas'],['memoria','🧠','Memoria']];
/* Copia de seguridad: la partida entera como texto */
function eventosRespaldo(){
  if ($('nubeYa')) $('nubeYa').onclick = () => respaldarNube(true).then(ok => { hub('memoria'); toast(ok ? 'Partida respaldada en el servidor.' : 'No se pudo respaldar todavía. Se intentará de nuevo solo.', 2600); });
  if ($('nubeRec')) $('nubeRec').onclick = () => {
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = '<div><strong>RECUPERAR PARTIDA</strong><p>Escribe el código de 8 letras de tu respaldo. Reemplaza la partida actual.</p><input id="nubeCod" maxlength="9" placeholder="XXXX-XXXX" style="width:100%;font-family:inherit;font-size:20px;text-align:center;text-transform:uppercase;padding:10px"><div style="display:flex;gap:8px;margin-top:8px"><button class="btn ghost" id="nubeNo" style="flex:1;color:var(--light)">Cancelar</button><button class="btn" id="nubeSi" style="flex:1">Recuperar</button></div></div>';
    $('app').appendChild(m);
    m.querySelector('#nubeNo').onclick = () => m.remove();
    m.querySelector('#nubeSi').onclick = () => {
      const cod = m.querySelector('#nubeCod').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (cod.length !== 8) { toast('El código tiene 8 letras.'); return; }
      recuperarNube(cod).then(datos => {
        if (!datos || !datos.nombre) { toast('No hay ninguna partida con ese código.', 3000); return; }
        save = Object.assign(saveNuevo(), datos); save.codigo = cod; guardar(); m.remove(); hub('misiones');
        modalTexto('☁️', 'PARTIDA RECUPERADA', '¡Bienvenido de vuelta, ' + esc(save.nombre) + '!');
      }).catch(() => toast('No hay conexión con el servidor.', 3000));
    };
  };
  if (!$('resCopiar')) return;
  $('resCopiar').onclick = () => {
    const txt = 'GALAXIA:' + btoa(unescape(encodeURIComponent(JSON.stringify(save))));
    const fin = ok => modalTexto('💾', ok ? 'PARTIDA COPIADA' : 'TU PARTIDA', ok ? 'Ya está copiada. Pégala en un chat o una nota para guardarla.' : 'Copia este texto y guárdalo:<br><textarea readonly style="width:100%;height:120px;font-size:10px">' + txt + '</textarea>');
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => fin(true), () => fin(false)); else fin(false);
  };
  $('resCargar').onclick = () => {
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = '<div><strong>CARGAR PARTIDA</strong><p>Pega aquí el texto de tu partida. Reemplaza la partida actual.</p><textarea id="resTxt" style="width:100%;height:120px;font-size:11px"></textarea><div style="display:flex;gap:8px;margin-top:8px"><button class="btn ghost" id="resNo" style="flex:1;color:var(--light)">Cancelar</button><button class="btn" id="resSi" style="flex:1">Cargar</button></div></div>';
    $('app').appendChild(m);
    m.querySelector('#resNo').onclick = () => m.remove();
    m.querySelector('#resSi').onclick = () => {
      try {
        let t = m.querySelector('#resTxt').value.trim();
        const datos = t.startsWith('GALAXIA:') ? JSON.parse(decodeURIComponent(escape(atob(t.slice(8))))) : JSON.parse(t);
        if (!datos || !datos.nombre || !Array.isArray(datos.cartas)) throw new Error('no');
        save = Object.assign(saveNuevo(), datos); guardar(); m.remove(); hub('misiones');
        modalTexto('💾', 'PARTIDA CARGADA', '¡Bienvenido de vuelta, ' + esc(save.nombre) + '!');
      } catch (e) { toast('Ese texto no es una partida válida.', 3000); }
    };
  };
}
function eventosCartas(v){
  v.querySelectorAll('[data-mejora]').forEach(b => b.onclick = () => {
    const n = b.dataset.mejora, costo = costoMejora(n); if (!costo || !alcanza(costo)) return;
    pagar(costo); save.niveles = save.niveles || {}; save.niveles[n] = nivel(n) + 1; guardar(); hub('cartas');
    modalTexto('⭐', 'CARTA MEJORADA', n + ' ahora es nivel ' + nivel(n) + '. ' + cartaTextoNivel(n, nivel(n)));
  });
}
function hub(p){
  if (p) pestana = p;
  $('nav').innerHTML = PESTANAS.map(([k, e, n]) => '<button class="' + (k === pestana || (k === 'versus' && pestana === 'mazo') ? 'on' : '') + '" data-p="' + k + '"><span>' + ico('tab_' + k, e) + '</span>' + n + '</button>').join('');
  $('nav').querySelectorAll('button').forEach(b => b.onclick = () => hub(b.dataset.p));
  const v = $('vista'); let h = '';
  if (pestana === 'misiones') {
    if (IMG.portada) h += '<div class="portada"><img src="' + IMG.portada + '" alt=""></div>';
    h += '<div><h1>MISIONES</h1><div class="sub">Comandante ' + esc(save.nombre) + '</div></div><div>';
    MISIONES.forEach(m => {
      const hecha = save.misiones.includes(m.id), abierta = m.id === 0 || save.misiones.includes(m.id - 1);
      h += '<button class="mision ' + (hecha ? 'done' : abierta ? '' : 'lock') + '" data-m="' + m.id + '"' + (abierta ? '' : ' disabled') + '><span>' + m.id + ' · ' + m.nombre + '<br><small class="sub">Viaje de ' + m.dura + (save.puntos && save.puntos[m.id] ? ' · continúas desde ' + m.control[save.puntos[m.id].control - 1].n : '') + '</small></span><span>' + (hecha ? '✓' : abierta ? '▶' : '🔒') + '</span></button>';
      if (hecha) SECUNDARIAS.filter(s => s.base === m.id).forEach(s => {
        const ok = (save.secundarias || []).includes(s.id);
        h += '<button class="mision sec' + (ok ? ' done' : '') + '" data-s="' + s.id + '"><span>↳ ' + s.nombre + '<br><small class="sub">Secundaria · ' + s.dura + ' · ' + (ok ? 'completada' : 'Premio: ' + s.premioTxt) + '</small></span><span>' + (ok ? '✓' : '▶') + '</span></button>';
      });
    });
    h += '</div>';
  }
  if (pestana === 'sistema') h += vistaSistema();
  if (pestana === 'versus') h += vistaVersus();
  if (pestana === 'mazo') h += vistaMazo();
  if (pestana === 'cartas') {
    h += '<div><h1>CARTAS</h1><div class="sub">' + save.cartas.length + ' conseguidas. Mejóralas con recursos del Sistema Solar: más fuertes en el Versus y más producción en cada órbita.</div></div>';
    const lista = save.cartas.filter(n => CARTAS[n]);
    h += '<div class="cgrid">' + (lista.length ? lista.map(n => {
      const lv = nivel(n), costo = costoMejora(n), ok = costo && alcanza(costo);
      return '<div class="ccarta"><div class="cart">' + arteCarta(n) + '</div><b>' + n + '</b><span class="cniv">' + estrellasNivel(lv) + '</span><small>' + cartaTextoNivel(n, lv) + '</small>' +
        (costo ? '<button class="cmej" data-mejora="' + n + '"' + (ok ? '' : ' disabled') + '>Mejorar a nivel ' + (lv + 1) + '<br><span>' + costoTxt(costo) + '</span></button>' : '<span class="cmax">Nivel máximo</span>') + '</div>';
    }).join('') : '<span class="sub">Gana misiones y logros para conseguir cartas.</span>') + '</div>';
    const otras = save.cartas.filter(n => !CARTAS[n]);
    if (otras.length) h += '<div><h2>OTRAS</h2><div class="chips">' + otras.map(n => '<span class="chip">' + n + '</span>').join('') + '</div></div>';
    const paqs = save.paquetes || [];
    h += '<div><h2>PAQUETES DE EXPANSIÓN · ' + paqs.length + '/' + Object.keys(PAQUETES).length + '</h2>' + (paqs.length ? paqs.map(p => '<div class="frag" style="font-style:normal"><b>' + PAQUETES[p].n + '</b><br>' + PAQUETES[p].d + '</div>').join('') : '<span class="sub">Algunas decisiones desbloquean cartas nuevas.</span>') + '</div>';
    if (save.faccion) h += '<div><h2>BANDO</h2><span class="chip">' + (save.faccion === 'aurora' ? '🛰️ Aliado de la nave Aurora' : '🐦‍⬛ Miembro de Los Cuervos') + '</span></div>';
    if (save.aliados.length) h += '<div><h2>ALIADOS</h2><div class="chips">' + save.aliados.map(a => '<span class="chip">' + a + '</span>').join('') + '</div></div>';
  }
  if (pestana === 'memoria') {
    if (IMG.nave) h += '<div class="portada" style="aspect-ratio:2/1"><img src="' + IMG.nave + '" alt=""></div>';
    h += '<div><h1>MEMORIA</h1><div class="sub">Lo que recuerdas de la extinción</div></div>';
    h += '<div><h2>FRAGMENTOS · ' + save.fragmentos.length + '/' + Object.keys(FRAGMENTOS).length + '</h2>' + (save.fragmentos.length ? save.fragmentos.slice().sort((a, b) => a - b).map(f => '<div class="frag">' + FRAGMENTOS[f] + (typeof RECUERDOS !== 'undefined' && RECUERDOS[f] ? '<button class="mini revivir-b" data-rev="' + f + '">▶ Revivir el recuerdo: ' + RECUERDOS[f].tit + '</button>' : '') + '</div>').join('') : '<span class="sub">No recuerdas nada todavía.</span>') + '</div>';
    const fh = save.finalesH || [], fa = save.finalesAlt || [];
    h += '<div><h2>FINALES · ' + fh.length + '/' + ORDEN_FINALES.length + '</h2>' + ORDEN_FINALES.map(k => fh.includes(k)
      ? '<div class="final-h">' + (FINALES_H[k].img ? '<img src="' + FINALES_H[k].img + '" alt="">' : '') + '<div><b>' + FINALES_H[k].n + '</b><span>' + FINALES_H[k].t + '</span></div></div>'
      : '<div class="final-h oculto">' + (FINALES_H[k].img ? '<img src="' + FINALES_H[k].img + '" alt="">' : '') + '<div><b>???</b><span>Pista: ' + FINALES_H[k].pista + '</span></div></div>').join('') +
      (fh.length ? '<div class="eco-box">' + (IMG.h_eco ? '<img src="' + IMG.h_eco + '" alt="">' : '') + '<b>⏳ Eco</b><span>"Ya estuvimos aquí. ¿Quieres intentarlo otra vez?" Vuelves a Urano con todas tus cartas y recuerdos, y puedes decidir distinto con Mara, NOVA y ÉXODO.</span><button class="btn" id="aUrano">Volver a Urano</button></div>' : '') + '</div>';
    h += '<div><h2>FINALES ALTERNATIVOS · ' + fa.length + '/' + Object.keys(FINALES_ALT).length + '</h2>' + Object.keys(FINALES_ALT).map(k => fa.includes(k)
      ? '<div class="final-h alt">' + (FINALES_ALT[k].img ? '<img src="' + FINALES_ALT[k].img + '" alt="">' : '') + '<div><b>' + FINALES_ALT[k].n + '</b><span>' + FINALES_ALT[k].t + '</span></div></div>'
      : '<div class="final-h oculto">' + (FINALES_ALT[k].img ? '<img src="' + FINALES_ALT[k].img + '" alt="">' : '') + '<div><b>???</b><span>' + MISIONES[FINALES_ALT[k].m].nombre + '</span></div></div>').join('') + '</div>';
    h += '<div><h2>DERROTAS · ' + save.finales.length + '</h2><div class="chips">' + (save.finales.length ? save.finales.map(f => '<span class="chip">' + f + '</span>').join('') : '<span class="sub">Ninguna.</span>') + '</div></div>';
    h += '<div><span class="sub">Prototipo v0.9</span><br><button class="linkbtn" id="borrar">Borrar partida y empezar de cero</button></div>';
    if (FIREBASE_URL) h += '<div><h2>RESPALDO EN LA NUBE</h2><div class="sub">Tu partida se guarda sola en el servidor. Anota este código: con él la recuperas si cambias de celular o reinstalas la app.</div>' +
      '<div class="codigo-nube">' + codigoRespaldo().replace(/(....)(....)/, '$1-$2') + '</div><div class="sub">' + (save.ultimoRespaldo ? 'Último respaldo: ' + new Date(save.ultimoRespaldo).toLocaleString() : 'Todavía sin respaldo') + '</div>' +
      '<div style="display:flex;gap:8px;margin-top:8px"><button class="btn" id="nubeYa" style="flex:1;font-size:13px">Respaldar ahora</button><button class="btn ghost" id="nubeRec" style="flex:1;font-size:13px;color:var(--light)">Recuperar con código</button></div></div>';
    h += '<div><h2>COPIA COMO TEXTO</h2><div class="sub">También puedes guardar tu partida como texto para pasarla a otro celular.</div>' +
      '<div style="display:flex;gap:8px;margin-top:8px"><button class="btn" id="resCopiar" style="flex:1;font-size:13px">Copiar mi partida</button><button class="btn ghost" id="resCargar" style="flex:1;font-size:13px;color:var(--light)">Cargar una partida</button></div></div>';
  }
  v.innerHTML = h; v.scrollTop = 0;
  if (pestana === 'sistema') eventosSistema(v);
  if (pestana === 'versus') eventosVersus(v);
  if (pestana === 'mazo') eventosMazo(v);
  if (pestana === 'cartas') eventosCartas(v);
  if (pestana === 'memoria') { v.querySelectorAll('[data-rev]').forEach(b => b.onclick = () => revivirRecuerdo(+b.dataset.rev)); eventosRespaldo(); const u = $('aUrano'); if (u) { let armado = false; u.onclick = () => { if (!armado) { armado = true; u.textContent = '¿Seguro? Toca otra vez'; return; } volverAUrano(); }; } }
  v.querySelectorAll('[data-m]').forEach(b => { if (!b.disabled) b.onclick = () => iniciar(MISIONES[+b.dataset.m]); });
  v.querySelectorAll('[data-s]').forEach(b => b.onclick = () => iniciar(SEC_POR_ID[b.dataset.s]));
  if ($('borrar')) $('borrar').onclick = () => { if (confirmar()) { save = null; intro(); } };
  mostrar('hub');
}
let borrarArmado = false;
function confirmar(){
  if (borrarArmado) { borrarArmado = false; return true; }
  borrarArmado = true; $('borrar').textContent = 'Toca otra vez para confirmar';
  setTimeout(() => { borrarArmado = false; const b = $('borrar'); if (b) b.textContent = 'Borrar partida y empezar de cero'; }, 3000);
  return false;
}

/* ================== VIAJE ================== */
let V = null; // estado del viaje
function iniciar(m, desdeCero){
  const cp = !desdeCero && save.puntos && save.puntos[m.id];
  V = {m, s:{com:10, oxi:10, cas:10, mor:10, pla:10}, sem:0, prog:0, idx:0, usados:new Set(), flags:new Set(),
       frags:[], recursos:{}, comodinesGanados:[], bandas:[], avisos:[], efectos:[], objetivo:m.dias * ((save.mapas || []).includes(m.id) ? 0.8 : 1), ev:null, esFinal:false, escaner:false, ultimoLimite:-9, n:0, control:0};
  if (save.novaDestino === 'traidora') V.s.cas = 7; // NOVA se llevó una parte de la nave
  aplicarModulo();
  if (cp) { Object.assign(V, JSON.parse(JSON.stringify(cp))); V.m = m; V.usados = new Set(cp.usados); V.flags = new Set(cp.flags); V.ev = null; V.bandas = []; V.avisos = []; }
  planOfertas();
  V.forzar = eventosPendientes(m).map(x => PAQ_DIRECTO.includes(x.ev._lore) ? {...x, ev:{_paqDirecto:x.ev._lore}} : x).concat(momentosPendientes(m));
  previo = null;
  mostrar('juego');
  banda(cp ? 'PUNTO DE CONTROL' : 'NUEVA MISIÓN', cp ? 'Continúas desde ' + m.control[V.control - 1].n : m.nombre, () => { siguiente(); if (m.intro && !cp) cartaAviso({ico:IMG[m.carta] ? '<img src="' + IMG[m.carta] + '" alt="">' : '<b>🚀</b>', etq:m.sec ? 'MISIÓN SECUNDARIA' : 'MISIÓN ' + m.id, tit:m.nombre, txt:m.intro, filas:[['Viaje', m.dura || '']].filter(f => f[1])}); });
}
function guardarControl(){
  const c = V.m.control && V.m.control[V.control];
  if (!c || V.sem < c.en * V.objetivo) return null;
  V.control++;
  STATS.forEach(st => V.s[st.k] = Math.round((V.s[st.k] + MAX / 2) / 2)); previo = null; // descanso: las barras vuelven hacia el centro
  const snap = {s:V.s, sem:V.sem, prog:V.prog, idx:V.idx, usados:[...V.usados], flags:[...V.flags], frags:V.frags, recursos:V.recursos,
                comodinesGanados:V.comodinesGanados, ofertaComodin:V.ofertaComodin, ultimoLimite:V.ultimoLimite, n:V.n, control:V.control, comodines:{...save.comodines}, efectos:V.efectos, objetivo:V.objetivo};
  save.puntos[V.m.id] = JSON.parse(JSON.stringify(snap)); guardar();
  return ['PUNTO DE CONTROL', c.n + ' · la tripulación descansa y repone fuerzas. Si pierdes, volverás aquí.'];
}

function saltarFijos(){
  const m = V.m;
  while (V.idx < m.fijos.length && m.fijos[V.idx].cond && !m.fijos[V.idx].cond()) V.idx++;
}
/* Los comodines son raros, como en Lapse: como mucho una oferta por viaje, nunca al principio,
   y casi nunca si ya llevas comodines activos. */
const daComodin = e => [e.a, e.b].some(o => o && o.fx && (o.fx.comodin || (o.fx.chance || []).some(c => c[1].comodin)));
const efectosDe = e => [e.a, e.b].map(o => o.fx && o.fx.efecto).filter(Boolean);
const esOfertaEfecto = e => efectosDe(e).length > 0;
const comodinesActivos = () => Object.keys(save.comodines).filter(k => save.comodines[k] > 0 && k !== 'bandera').length;
/* Al empezar un viaje se decide cuándo llegan las ofertas de comodín y de efectos */
function planOfertas(){
  const total = Math.max(30, Math.round(V.objetivo / (V.m.dias / (V.m.cartas || 120))) - V.n), o = V.n; // al volver de un punto de control, se planea desde ahí
  const act = comodinesActivos();
  V.comodinEn = !V.m.tutorial && act < 3 && Math.random() < [0.95, 0.55, 0.3][act] ? o + Math.round(total * (0.25 + Math.random() * 0.5)) : null;
  const n = V.m.tutorial ? 0 : total < 60 ? 1 : 2 + (Math.random() < 0.5 ? 1 : 0);
  V.efectoEn = [];
  let en = 10 + Math.floor(Math.random() * 8);
  for (let k = 0; k < n && en < total * 0.9; k++) { V.efectoEn.push(o + en); en += 15 + Math.floor(Math.random() * Math.max(5, total / (n + 1))); }
}
function comodinPermitido(){
  const activos = Object.keys(save.comodines).filter(k => save.comodines[k] > 0 && k !== 'bandera').length;
  if (V.ofertaComodin || V.n < 25 || activos >= 3) return false;
  return Math.random() < [0.25, 0.12, 0.05][activos];
}
function elegirEvento(){
  const m = V.m;
  if (V.salvado) { const s = V.salvado; V.salvado = null; return s; }
  // escena en curso (paquete, llegada, momento grande o final)
  if (V.escena && V.escena.length) return V.escena.shift();
  saltarFijos();
  if (m.tutorial) {
    if (V.idx === m.fijos.length - 1 && !V.llegada) { V.llegada = true; V.escena = armarEscena('l_0', LLEGADAS[0]()); return V.escena.shift(); }
    return m.fijos[V.idx] ? {...m.fijos[V.idx], _fijo:true} : null;
  }
  if (save.escenasPend && save.escenasPend.length) { V.escena = construirEscena(save.escenasPend[0]); if (V.escena.length) return V.escena.shift(); save.escenasPend.shift(); }
  // lore principal y paquetes rechazados: salen sí o sí en este viaje
  const fz = (V.forzar || []).findIndex(x => x.en <= V.n || V.sem >= V.objetivo * 0.9);
  if (fz >= 0) {
    const x = V.forzar.splice(fz, 1)[0].ev;
    if (x._momento) { V.escena = armarMomento(x._momento); return V.escena.length ? V.escena.shift() : elegirEvento(); }
    if (x._paqDirecto) { if (!tienePaq(x._paqDirecto)) desbloquearPaquete(x._paqDirecto); return elegirEvento(); }
    return x;
  }
  // barras al límite
  if (V.n - V.ultimoLimite > 15) {
    for (const st of STATS) {
      const v = V.s[st.k], L = LIMITE[st.k];
      if ((v <= 3 || v >= 17) && Math.random() < 0.08) {
        V.ultimoLimite = V.n;
        const e = v <= 4 ? L.bajo : L.alto;
        const ev = {...e, pj:L.pj};
        if (e.aEsc && save.comodines.escaner) ev.a = e.aEsc;
        return ev;
      }
    }
  }
  // arreglar un efecto: no siempre hay chance, y si la hay, llega una sola vez en un momento al azar
  const efFix = V.efectos.find(e => e.fixEn != null && e.fixEn <= V.n);
  if (efFix) { efFix.fixEn = null; const E = EFECTOS[efFix.k]; return {pj:E.pj, t:E.fix, a:{l:'Arreglarlo', fx:{...E.costo, quitar:efFix.k}}, b:{l:'Dejarlo así', fx:{}}}; }
  const vuelve = (V.volver || []).findIndex(x => x.en <= V.n && (!x.ev.cond || x.ev.cond()));
  if (vuelve >= 0) return V.volver.splice(vuelve, 1)[0].ev;
  const quedanFijos = V.idx < m.fijos.length;
  const comodinOk = comodinPermitido();
  if (V.sem >= V.objetivo && !quedanFijos) {
    // escena de llegada (en Génesis: la decisión con la llave)
    if (LLEGADAS[m.id] && !V.llegada) {
      V.llegada = true;
      const L = m.id === 11 ? decisionGenesis() : armarEscena('l_' + m.id, LLEGADAS[m.id]());
      if (L.length) { V.escena = L; return V.escena.shift(); }
    }
    V.esFinal = true; return m.final;
  }
  const restantes = Math.max(1, (V.objetivo - V.sem) / (V.m.dias / (V.m.cartas || 120)));
  if (quedanFijos && Math.random() < (m.fijos.length - V.idx) / restantes) return {...m.fijos[V.idx], _fijo:true};
  // comodines y ofertas de efecto tienen su propio turno: no compiten con las cientos de cartas normales
  const base = i => (!BANCO[i].paq || (tienePaq(BANCO[i].paq) && enMision(BANCO[i].paq) && !(BANCO[i].paq === 'ballenas' && save.ballenaTraicion))) && (!BANCO[i].cond || BANCO[i].cond());
  if (V.comodinEn != null && V.n >= V.comodinEn && !V.ofertaComodin && comodinesActivos() < 3) {
    const l = BANCO.map((e, i) => i).filter(i => daComodin(BANCO[i]) && !V.usados.has(i) && base(i));
    V.comodinEn = null;
    if (l.length) { const i = l[Math.floor(Math.random() * l.length)]; V.usados.add(i); V.ofertaComodin = true; return BANCO[i]; }
  }
  if (V.efectoEn && V.efectoEn.length && V.n >= V.efectoEn[0]) {
    V.efectoEn.shift();
    const activos = V.efectos.map(e => e.k);
    const l = BANCO.map((e, i) => i).filter(i => esOfertaEfecto(BANCO[i]) && !V.usados.has(i) && base(i) && !efectosDe(BANCO[i]).some(k => activos.includes(k) || k === V.ultimoEfecto));
    if (l.length) { const i = l[Math.floor(Math.random() * l.length)]; V.usados.add(i); V.ultimoEfecto = efectosDe(BANCO[i])[0]; return BANCO[i]; }
  }
  const ok = i => !daComodin(BANCO[i]) && !esOfertaEfecto(BANCO[i]) && (!BANCO[i].paq || (tienePaq(BANCO[i].paq) && enMision(BANCO[i].paq) && !(BANCO[i].paq === 'ballenas' && save.ballenaTraicion))) && (!BANCO[i].cond || BANCO[i].cond());
  const libres = BANCO.map((e, i) => i).filter(i => !V.usados.has(i) && ok(i));
  if (!libres.length) V.usados.clear();
  const pool = libres.length ? libres : BANCO.map((e, i) => i).filter(ok);
  // continuaciones de historias (facciones, boda, Garra…): un poco más seguido, pero al azar y sin tapar al resto
  const especiales = pool.filter(i => BANCO[i].cond && !BANCO[i].raro);
  let i = especiales.length && Math.random() < 0.12 ? especiales[Math.floor(Math.random() * especiales.length)] : pool[Math.floor(Math.random() * pool.length)];
  for (let t = 0; t < 5 && BANCO[i].raro && Math.random() > BANCO[i].raro; t++) i = pool[Math.floor(Math.random() * pool.length)];
  V.usados.add(i);
  if (daComodin(BANCO[i])) V.ofertaComodin = true;
  return BANCO[i];
}

function siguiente(){
  V.ev = elegirEvento();
  V.escaner = (save.comodines.escaner || 0) > 0;
  V.consejo = V.ev && V.ev._escena ? null : consejoIA();
  if (!V.ev) { victoria(); return; }
  pintar();
  if (V.ev._escena && V.ev._escena !== V.ultimaPortada) { V.ultimaPortada = V.ev._escena; portadaEscena(V.ev._escena); }
}

function pintar(){
  const e = V.ev, p = PJ[e.pj];
  $('texto').textContent = e.t;
  $('avatar').innerHTML = retrato(e.pj); $('avatar').style.background = 'none';
  $('nombre').textContent = e._oculto ? '???' : p.n; $('rol').textContent = e._oculto ? '' : p.r;
  const tip = V.m.tutorial && e.tip;
  const msg = tip ? '💡 ' + e.tip : V.consejo;
  $('tip').style.display = msg ? 'block' : 'none'; if (msg) $('tip').textContent = msg;
  pintarComodines();
  $('bAbandonar').style.display = V.m.tutorial ? 'none' : '';
  pintarStats(); pintarTiempo(); mostrarDots(null);
  const c = $('carta'); c.style.transform = ''; $('eleccion').style.opacity = 0;
}
let previo = null;
function pintarStats(){
  $('stats').innerHTML = STATS.map(st => {
    const v = Math.max(0, Math.min(MAX, V.s[st.k])), warn = v <= 4 || v >= 16;
    const ant = previo ? previo[st.k] : v, cls = v > ant ? ' sube' : v < ant ? ' baja' : '';
    return '<div class="stat"><div class="ico' + cls + '"><div class="fill' + (warn ? ' warn' : '') + '" style="height:' + (ant * 100 / MAX) + '%" data-h="' + (v * 100 / MAX) + '"></div><span>' + ico('st_' + st.k, st.e) + '</span></div><div class="dot" id="dot-' + st.k + '"></div><small>' + st.n + '</small></div>';
  }).join('');
  requestAnimationFrame(() => requestAnimationFrame(() => document.querySelectorAll('.ico .fill').forEach(f => f.style.height = f.dataset.h + '%')));
  setTimeout(() => document.querySelectorAll('.ico.sube,.ico.baja').forEach(i => i.classList.remove('sube', 'baja')), 900);
  previo = {...V.s};
}
/* La IA aliada (NOVA o la nueva IA) a veces da un consejo en palabras sobre una de las opciones */
const CONSEJO_MAL = {com:'nos vamos a quedar cortos de combustible', oxi:'el aire va a escasear', cas:'el casco va a sufrir', mor:'a la tripulación no le va a gustar', pla:'nos va a costar plata'};
const CONSEJO_BIEN = {com:'ganaríamos combustible', oxi:'respiraríamos mejor', cas:'el casco quedaría más fuerte', mor:'la tripulación se animaría', pla:'ganaríamos plata'};
function consejoIA(){
  const ia = save.novaDestino === 'aliada' ? 'NOVA' : save.iaNueva ? 'LUZ' : null;
  if (!ia || !V.ev || V.m.tutorial || Math.random() > (ia === 'NOVA' ? 0.35 : 0.2)) return '';
  const op = Math.random() < 0.5 ? V.ev.a : V.ev.b;
  const st = STATS.map(s => [s.k, op.fx[s.k] || 0]).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1]))[0];
  if (!st || Math.abs(st[1]) < 2) return '';
  return '🤖 ' + ia + ': «Si eliges "' + op.l + '", ' + (st[1] < 0 ? CONSEJO_MAL : CONSEJO_BIEN)[st[0]] + '».';
}
function pintarComodines(){
  if (!V || !$('juego').classList.contains('on')) return;
  const act = Object.keys(COMODINES).filter(k => (save.comodines[k] || 0) > 0);
  $('comods').innerHTML = (save.novaDestino === 'aliada' || save.iaNueva ? '<button data-n="1" title="IA aliada">' + ico('ia', '🤖') + '</button>' : '') + act.map(k => '<button data-c="' + k + '" title="' + COMODINES[k].n + '">' + ico('co_' + k, COMODINES[k].e) + (save.comodines[k] > 1 ? '<i>' + save.comodines[k] + '</i>' : '') + '</button>').join('') +
    V.efectos.map(e => '<button class="' + (EFECTOS[e.k].mas ? 'mix' : 'neg') + '" data-e="' + e.k + '" title="' + EFECTOS[e.k].n + '">' + ico('ef_' + e.k, EFECTOS[e.k].e) + '</button>').join('');
  $('comods').querySelectorAll('[data-n]').forEach(b => b.onclick = () => { const ia = save.novaDestino === 'aliada' ? 'nova' : 'luz'; cartaAviso({ico:retrato(ia), etq:'IA ALIADA', tit:PJ[ia].n, txt:'Viaja contigo y a veces te da un consejo sobre una de las opciones: te avisa qué barra podría bajar o subir mucho.', filas:[['¿Se pierde?', 'Nunca. Está contigo en todos los viajes.']]}); });
  $('comods').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const c = COMODINES[b.dataset.c], n = save.comodines[b.dataset.c]; cartaAviso({ico:ico('co_' + b.dataset.c, c.e, 'grande'), etq:'COMODÍN', tit:c.n, txt:c.d, filas:[['Tienes', (c.fijo ? 'Siempre activo' : n + (n === 1 ? ' uso' : ' usos'))]]}); });
  $('comods').querySelectorAll('[data-e]').forEach(b => b.onclick = () => cartaAviso(infoEfecto(b.dataset.e)));
}
function pintarTiempo(){
  const anio = Math.floor(V.sem / 365) + 1, mes = Math.floor((V.sem % 365) / 30.42) + 1;
  $('anio').textContent = 'AÑO ' + anio + ' · MES ' + Math.min(12, mes);
  $('mision').textContent = 'Día ' + (V.sem + 1) + ' de viaje · ' + (V.m.sec ? 'Secundaria' : 'Misión ' + V.m.id) + ': ' + V.m.nombre;
  $('destino').textContent = 'Destino: ' + V.m.nombre + ' · viaje de ' + V.m.dura + ' aprox.';
}

/* Puntos tipo Lapse: qué barras cambian (sin decir cuánto) */
function cambios(fx){
  const out = {};
  STATS.forEach(st => { if (fx[st.k]) out[st.k] = fx[st.k]; });

  if (fx.chance) fx.chance.forEach(([, f]) => STATS.forEach(st => { if (f[st.k]) out[st.k] = out[st.k] || '?'; }));
  return out;
}
function mostrarDots(fx){
  STATS.forEach(st => { const d = $('dot-' + st.k); if (d) d.innerHTML = ''; });
  if (!fx) return;
  const c = cambios(fx);
  Object.entries(c).forEach(([k, v]) => {
    const d = $('dot-' + k); if (!d) return;
    if (V.escaner) { d.innerHTML = '<b style="color:' + (v === '?' ? '#ccc' : v > 0 ? '#7fd1c7' : '#e07b6a') + '">' + (v === '?' ? '?' : v > 0 ? '▲' : '▼') + '</b>'; }
    else { const sz = v === '?' ? 6 : Math.abs(v) >= 2 ? 10 : 6; d.innerHTML = '<i style="width:' + sz + 'px;height:' + sz + 'px"></i>'; }
  });
}
function fxTexto(fx){
  const p = [];
  STATS.forEach(st => { if (fx[st.k]) p.push(CORTO[st.k] + ' ' + (fx[st.k] > 0 ? '+' : '−') + Math.abs(fx[st.k])); });
  if (fx.adv) p.push('Avanza ' + fx.adv);
  if (fx.ret) p.push('Retraso ' + fx.ret);
  if (fx.res) Object.entries(fx.res).forEach(([k, n]) => p.push('+' + n + ' ' + k));
  if (fx.comodin) p.push('Comodín');
  if (fx.frag) p.push('Recuerdo');
  if (fx.chance) p.push(fx.chance.map(([pr, f]) => Math.round(pr * 100) + '%: ' + (fxTexto(f) || 'nada')).join(' / '));
  return p.join(' · ') || 'Sin cambios';
}

const DESBLOQUEA = fx => !!(fx && (fx.paquete || fx.pista || fx.carta));
function elegir(lado){
  if (V.bloq) return; V.bloq = true; setTimeout(() => { if (V) V.bloq = false; }, 340);
  const op = lado === 'a' ? V.ev.a : V.ev.b, otra = lado === 'a' ? V.ev.b : V.ev.a;
  if (V.ev._escena) { // escena: no cambia barras ni días; la respuesta abre la carta siguiente
    const e = V.ev, c = $('carta'); c.style.transform = 'translateX(' + (lado === 'a' ? -420 : 420) + 'px) rotate(' + (lado === 'a' ? -20 : 20) + 'deg)';
    const fx = op.fx || {}, antes = {...V.s};
    const notas = Object.keys(fx).length ? aplicar(fx) : [];
    if (fx.mas) V.escena = fx.mas.map(x => ({...x})).concat(V.escena || []);
    if (fx.finalH) { const k = resolverFinal(fx.finalH); V.finalH = k; guardarFinal(k); V.escena = cartasFinal(k); }
    const extras = () => {
      const b = V.bandas.shift(); V.bandas = []; if (b) banda(b[0], b[1]);
      mostrarAvisos();
      if (V.modalTexto) { const t = V.modalTexto; V.modalTexto = null; modalTexto(...t); }
      if (notas.length) modalSuceso(notas, e.pj, antes);
    };
    setTimeout(() => {
      const key = e._escena;
      if (e._ultima) {
        V.escena = null; V.ev = null;
        if (key === 'fin') { victoria(); return; }
        if (key.startsWith('m_')) {
          const k = key.slice(2); save.momentos = [...new Set((save.momentos || []).concat(k))]; guardar();
          if (MOMENTOS[k].despues) V.escena = MOMENTOS[k].despues();
        } else if (PAQUETES[key]) {
          save.escenasPend = (save.escenasPend || []).filter(x => x !== key); guardar();
          animarNuevasCartas(key, () => { siguiente(); extras(); }); return;
        }
        siguiente(); extras(); return;
      }
      const sig = V.escena && V.escena[0], r = e._resp[lado === 'a' ? 0 : 1];
      if (sig && r) sig.t = r + ' ' + sig.t;
      siguiente(); extras();
    }, 320);
    return;
  }
  if (otra.fx && otra.fx.paquete && !(op.fx && op.fx.paquete) && !tienePaq(otra.fx.paquete)) { // rechazado: volverá en el próximo viaje si no sale en este
    save.rechazados = [...new Set((save.rechazados || []).concat(otra.fx.paquete))];
  }
  if (!V.esFinal && !DESBLOQUEA(op.fx) && DESBLOQUEA(otra.fx)) { // lo rechazaste: volverá más adelante
    const copia = {...V.ev}; delete copia._fijo;
    (V.volver = V.volver || []).push({ev:copia, en:V.n + 15 + Math.floor(Math.random() * 10)});
  }
  const antes = {...V.s}, pjEv = V.ev.pj;
  const notas = aplicar(op.fx);
  // Como en Lapse: cada evento son unos pocos días (3 a 9); el tutorial avanza 2 semanas
  if (!V.ev._salvo) V.sem += V.m.tutorial ? 14 : Math.max(2, Math.round(V.m.dias / (V.m.cartas || 120) * (0.5 + Math.random())));
  const base = V.m.dias;
  const dpe = base / (V.m.cartas || 120); V.objetivo = Math.max(base * 0.75, Math.min(base * 1.5, V.objetivo - dpe * (op.fx.adv || 0) + dpe * (op.fx.ret || 0)));
  V.prog = V.sem;
  if (V.prog < 0) V.prog = 0;
  V.n++;
  if (V.ev._fijo) V.idx++;
  V.efectos.forEach(e => { e.t++; e.quedan--; if (e.t % EFECTOS[e.k].cada === 0) { V.s[EFECTOS[e.k].stat] -= 2; if (EFECTOS[e.k].mas) V.s[EFECTOS[e.k].mas] += 2; } });
  V.efectos = V.efectos.filter(e => e.quedan > 0);
  const c = $('carta'); c.style.transform = 'translateX(' + (lado === 'a' ? -420 : 420) + 'px) rotate(' + (lado === 'a' ? -20 : 20) + 'deg)';
  setTimeout(() => {
    if (V.finalAlt) { finalAlternativo(V.finalAlt); return; }
    if (revisarLimites()) return;
    if (V.esFinal) { victoria(); return; }
    const cpb = !V.m.tutorial && guardarControl(); if (cpb) V.bandas.push(cpb);
    const b = V.bandas.shift();
    if (b) { V.bandas = []; siguiente(); banda(b[0], b[1]); } else siguiente();
    mostrarAvisos();
    if (V.modal) { const k = V.modal; V.modal = null; modalComodin(k); }
    if (V.modalTexto) { const t = V.modalTexto; V.modalTexto = null; modalTexto(...t); }
    if (notas.length) modalSuceso(notas, pjEv, antes);
  }, 320);
}

/* Fuerza de cada barra al subir y al bajar. Las cartas dan mucha más Moral de la que quitan
   y quitan más Casco del que dan: esto lo empareja para que todas suban y bajen parecido. */
const FUERZA_BARRA = {com:[1.5, 1.5], oxi:[1.5, 1.5], cas:[1.5, 1.0], mor:[1.0, 1.5], pla:[1.5, 1.5]}; // [al subir, al bajar]
function cambioBarra(k, v){ const f = (FUERZA_BARRA[k] || [FUERZA, FUERZA])[v > 0 ? 0 : 1]; return Math.sign(v) * Math.max(1, Math.round(Math.abs(v) * f)); }
function aplicar(fx, notas = []){
  // redondeo parejo: un −1 pesa lo mismo que un +1 (antes Math.round favorecía las subidas)
  STATS.forEach(st => { if (fx[st.k]) V.s[st.k] += cambioBarra(st.k, fx[st.k]); });
  if (fx.res) Object.entries(fx.res).forEach(([k, n]) => { V.recursos[k] = (V.recursos[k] || 0) + n; });
  if (fx.frag && !save.fragmentos.includes(fx.frag) && !V.frags.includes(fx.frag)) { V.frags.push(fx.frag); save.fragmentos.push(fx.frag); guardar(); /* se guarda al instante: si la app se cierra a mitad del viaje no se pierde */ V.avisos.push({ico:'<b>🧠</b>', etq:'NUEVO RECUERDO', tit:'Fragmento de memoria ' + fx.frag, txt:'«' + (FRAGMENTOS[fx.frag] || '') + '»', pie:'Queda guardado en Memoria.'}); }
  if (fx.flag) { V.flags.add(fx.flag); if (['perdon', 'promesa', 'encerrada', 'curaPaso4'].includes(fx.flag) && !tienePista(fx.flag)) save.pistas = (save.pistas || []).concat(fx.flag); }
  if (fx.flag2) V.flags.add(fx.flag2);
  if (fx.luz && !save.iaNueva) { save.iaNueva = true; guardar(); }
  if (fx.finalAlt) V.finalAlt = fx.finalAlt;
  if (fx.nova) save.nova = (save.nova || 0) + fx.nova;
  if (fx.garra) save.garra = (save.garra || 0) + fx.garra;
  if (fx.garraFinal && !save.garraDestino) decidirGarra();
  if (fx.carta && !save.cartas.includes(fx.carta)) { save.cartas.push(fx.carta); V.avisos.push({ico:ico(fx.carta, CARTAS[fx.carta] ? CARTAS[fx.carta].e : '🃏', 'grande'), etq:'NUEVA CARTA', tit:fx.carta, txt:CARTAS[fx.carta] && CARTAS[fx.carta].d ? CARTAS[fx.carta].d : 'Ya es parte de tu colección.', pie:'La ves en la pestaña Cartas.'}); guardar(); }
  if (fx.cura && !save.cura) { save.cura = true; V.efectos = V.efectos.filter(e => e.k !== 'plaga'); V.avisos.push({ico:'<b>🧪</b>', etq:'LA CURA', tit:'La plaga desapareció', txt:'Tomás lo logró. La plaga no volverá a aparecer en ningún viaje.'}); guardar(); }
  if (fx.arca && !save.arca) { save.arca = true; V.avisos.push({ico:'<b>🌱</b>', etq:'ALIADO NUEVO', tit:'El Arca se une', txt:'Desde ahora, plantar vida en la Tierra cuesta la mitad en el Sistema Solar.'}); guardar(); }
  if (fx.ballenaTraicion) { save.ballenaTraicion = true; V.avisos.push({ico:'<b>🐋</b>', etq:'PÉRDIDA', tit:'Las ballenas se fueron', txt:'Las Ballenas del Vacío no volverán a aparecer en tus viajes.'}); guardar(); }
  if (fx.comodin === 'lazo') save.bodaHecha = true;
  if (fx.novaFinal && !save.novaDestino) decidirNova();
  if (fx.pista && !tienePista(fx.pista)) { save.pistas = (save.pistas || []).concat(fx.pista); guardar(); }
  if (fx.paquete && !tienePaq(fx.paquete)) desbloquearPaquete(fx.paquete);
  if (fx.faccion && !save.faccion) { save.faccion = fx.faccion; guardar(); }
  if (fx.efecto === 'plaga' && save.cura) fx = {...fx, efecto:null};
  if (fx.efecto && !V.efectos.some(e => e.k === fx.efecto)) { V.efectos.push({k:fx.efecto, t:0, quedan:EFECTOS[fx.efecto].dura, fixEn:Math.random() < 0.5 ? V.n + 6 + Math.floor(Math.random() * EFECTOS[fx.efecto].dura * 0.7) : null}); V.avisos.push(infoEfecto(fx.efecto, true)); }
  if (fx.quitarCom && save.comodines[fx.quitarCom]) { delete save.comodines[fx.quitarCom]; V.avisos.push({ico:ico('co_' + fx.quitarCom, COMODINES[fx.quitarCom].e, 'grande'), etq:'PERDISTE UN COMODÍN', tit:COMODINES[fx.quitarCom].n, txt:'Ya no lo tienes. Puedes volver a conseguirlo en los viajes o fabricarlo en el Sistema Solar.'}); guardar(); }
  if (fx.quitar) V.efectos = V.efectos.filter(e => e.k !== fx.quitar);
  if (fx.comodin) { const C = COMODINES[fx.comodin]; save.comodines[fx.comodin] = C.fijo ? 1 : (save.comodines[fx.comodin] || 0) + 1; V.modal = fx.comodin; guardar(); }
  if (fx.nota) notas.push(fx.nota);
  if (fx.chance) {
    let r = Math.random(), acc = 0;
    for (const [pr, f] of fx.chance) { acc += pr; if (r < acc) { aplicar(f, notas); break; } }
  }
  return notas;
}

function revisarLimites(){
  for (const st of STATS) {
    let v = V.s[st.k];
    if (v > 0 && v < MAX) continue;
    const bajo = v <= 0;
    if (V.m.tutorial) {
      V.s[st.k] = bajo ? 6 : 14; pintarStats();
      cartaAviso({ico:retrato('tomas'), etq:'APRENDIENDO', tit:'Tomás', txt:'«Eso estuvo cerca. En un viaje real, ' + st.n.toLowerCase() + (bajo ? ' en 0' : ' al máximo') + ' es el fin. Esta vez lo arreglamos.»', filas:[['Recuerda', 'Si una barra llega a 0 o se llena del todo, pierdes el viaje.']]});
      continue;
    }
    const prot = Object.keys(COMODINES).find(k => COMODINES[k].prot === st.k && (save.comodines[k] || 0) > 0);
    const com = prot || ((save.comodines.salvavidas || 0) > 0 ? 'salvavidas' : (save.comodines.deseo || 0) > 0 ? 'deseo' : null);
    if (com) {
      save.comodines[com]--; V.s[st.k] = com === 'deseo' ? MAX / 2 : bajo ? 6 : 14; guardar();
      V.salvado = cartaSalvada(st, bajo, com); pintarStats(); pintarComodines();
      continue;
    }
    derrota(st.k + (bajo ? '0' : '10'));
    return true;
  }
  V.s = Object.fromEntries(Object.entries(V.s).map(([k, v]) => [k, Math.max(0, Math.min(MAX, v))]));
  return false;
}

/* Carta que aparece cuando un comodín te salva de perder */
const DUENO = {com:'lira', oxi:'tomas', cas:'bruno', mor:'ada', pla:'kiro'};
const QUE_PASO = {
  com:['¡El combustible se acabó! Los motores se apagaron.', 'Los tanques reventaron de tanto combustible.'],
  oxi:['¡Nos quedamos sin oxígeno! Ya nadie podía respirar.', 'Había tanto oxígeno que todos se desmayaron.'],
  cas:['¡El casco se partió! La nave se abría en dos.', 'Tanto blindaje que la nave quedó inmóvil.'],
  mor:['¡La moral llegó a 0! La tripulación empezó un motín.', 'Nadie trabajaba. La nave era una fiesta sin control.'],
  pla:['¡Nos quedamos sin plata! Estábamos en bancarrota.', 'Tanta plata atrajo a los piratas. Ya nos rodeaban.'],
};
const COMO_SALVO = {
  salvavidas:'Pero el Salvavidas se activó y nos rescató justo a tiempo.',
  tanque:'Pero el Tanque de Reserva estabilizó el combustible.',
  invernadero:'Pero el Invernadero nos dio el aire que faltaba.',
  plasma:'Pero el Escudo de Plasma mantuvo el casco entero.',
  pacto:'Pero el Pacto de la Tripulación nos mantuvo unidos. Nadie rompió el juramento.',
  escolta:'Pero la nave Aurora llegó a cubrirnos.',
  marca:'Pero Los Cuervos cumplieron su palabra y nos respaldaron.',
  altar:'Pero los fieles de Oren calmaron a todos en el Altar del Vacío.',
  caja:'Pero los ahorros de la Caja Secreta nos sacaron del apuro.',
  deseo:'Pero el deseo de las ballenas se cumplió y todo volvió a su lugar.',
};
function cartaSalvada(st, bajo, com){
  const C = COMODINES[com] || {e:'✨', n:'Comodín'};
  return {pj:DUENO[st.k], t:QUE_PASO[st.k][bajo ? 0 : 1] + ' ' + (COMO_SALVO[com] || 'Pero un comodín nos salvó.') + ' (' + C.e + ' ' + C.n + ' usado)',
    a:{l:'Seguir adelante', fx:{}}, b:{l:'Seguir adelante', fx:{}}, _salvo:true};
}

/* ================== FINALES ================== */
function cerrarViaje(){
  save.viajes = (save.viajes || 0) + 1;
  V.frags.forEach(f => { if (!save.fragmentos.includes(f)) save.fragmentos.push(f); });
  Object.entries(V.recursos).forEach(([k, n]) => save.recursos[k] = (save.recursos[k] || 0) + n);
}
function victoria(){
  const m = V.m;
  cerrarViaje();
  if (m.sec) { victoriaSecundaria(m); return; }
  const premios = [];
  if (!save.cartas.includes(m.carta)) { save.cartas.push(m.carta); premios.push('🃏 Carta: <b>' + m.carta + '</b>'); }
  else premios.push('🃏 Ya tenías la carta ' + m.carta);
  (m.logros || []).forEach(l => {
    if (!(l.cond ? l.cond() : V.flags.has(l.id))) { premios.push('<span style="color:#777">✗ Logro: ' + l.n + '</span>'); return; }
    if (save.logros.includes(l.id)) { premios.push('✓ Logro ya conseguido: ' + l.n); return; }
    save.logros.push(l.id);
    (l.cartas || []).forEach(c => { if (!save.cartas.includes(c)) save.cartas.push(c); });
    if (l.aliado && !save.aliados.includes(l.aliado)) save.aliados.push(l.aliado);
    if (l.comodin) save.comodines[l.comodin] = COMODINES[l.comodin].fijo ? 1 : (save.comodines[l.comodin] || 0) + 1;
    if (l.res) Object.entries(l.res).forEach(([k, n]) => save.recursos[k] = (save.recursos[k] || 0) + n);
    if (l.mapa) save.mapas = (save.mapas || []).concat(l.mapa);
    premios.push('🏆 Logro: ' + l.n + ' → ' + l.premio);
  });
  V.frags.forEach(f => premios.push('🧠 Fragmento de memoria ' + f));
  Object.entries(V.recursos).forEach(([k, n]) => premios.push('📦 +' + n + ' ' + k));
  if (save.puntos) delete save.puntos[m.id];
  save.enRiesgo = false;
  if (m.id === 1 && !tienePaq('estrellas')) desbloquearPaquete('estrellas');
  if (m.tutorial && save.comodines.escaner) { delete save.comodines.escaner; premios.push('🔍 El escáner viejo dejó de funcionar al llegar. Tendrás que conseguir otro.'); }
  if (!save.misiones.includes(m.id)) save.misiones.push(m.id);
  guardar();
  const sig = MISIONES[m.id + 1];
  const extra = '<p class="sub">' + m.carta + ' se agregó a tu Sistema Solar.' + (sig ? ' Se abrió la Misión ' + sig.id + ': ' + sig.nombre + '.' : ' ¡Completaste el Sistema Solar! Se abren las otras estrellas (próximamente).') + '</p>';
  const orb = pasarOrbitas(V.sem); if (orb) premios.push(orb);
  if (m.id === 11 && V.finalH) {
    const F = FINALES_H[V.finalH];
    fin(false, (F.img ? '<img class="fin-img" src="' + F.img + '" alt="">' : '') + 'FINAL: ' + F.n.toUpperCase(), F.t, premios, '<p class="sub">Finales conseguidos: ' + save.finalesH.length + ' de ' + ORDEN_FINALES.length + '. En Memoria, Eco te ofrece volver a Urano para tomar otras decisiones y conseguir los demás.</p><p class="sub">El Sistema Solar sigue contigo. Y en algún lugar entre las estrellas, la copia de ÉXODO también.</p>');
    return;
  }
  fin(false, m.id === 11 ? 'EL BORDE DEL SISTEMA' : 'LLEGASTE', m.nombre + ' · ' + tiempoTxt(), premios, extra);
}
function victoriaSecundaria(m){
  const premios = [], primera = !(save.secundarias || []).includes(m.id), P = m.premio || {};
  if (!save.cartas.includes(m.carta)) { save.cartas.push(m.carta); premios.push('🃏 Carta: <b>' + m.carta + '</b>'); }
  if (primera) {
    save.secundarias = (save.secundarias || []).concat(m.id);
    if (P.aliado && !save.aliados.includes(P.aliado)) save.aliados.push(P.aliado);
    if (P.comodin) save.comodines[P.comodin] = COMODINES[P.comodin].fijo ? 1 : (save.comodines[P.comodin] || 0) + 1;
    if (P.res) Object.entries(P.res).forEach(([k, n]) => save.recursos[k] = (save.recursos[k] || 0) + n);
    if (P.mapa) save.mapas = (save.mapas || []).concat(P.mapa);
    if (P.carta && !save.cartas.includes(P.carta)) save.cartas.push(P.carta);
    if (P.flag) save[P.flag] = true;
    premios.push('🏆 Premio: ' + m.premioTxt);
  } else premios.push('Ya habías completado esta misión.');
  V.frags.forEach(f => premios.push('🧠 Fragmento de memoria ' + f));
  Object.entries(V.recursos).forEach(([k, n]) => premios.push('📦 +' + n + ' ' + k));
  if (save.puntos) delete save.puntos[m.id];
  save.enRiesgo = false;
  const orb = pasarOrbitas(V.sem); if (orb) premios.push(orb);
  guardar();
  fin(false, 'LLEGASTE', m.nombre + ' · ' + tiempoTxt(), premios, '<p class="sub">Misión secundaria completada.</p>');
}
function derrota(clave){
  const [titulo, texto] = DERROTAS[clave];
  cerrarViaje();
  const tenia = Object.keys(save.comodines).filter(k => save.comodines[k] > 0);
  let perdidos = tenia.filter(k => k === 'escaner');
  delete save.comodines.escaner;
  if (save.enRiesgo) { perdidos = tenia; save.comodines = {}; save.enRiesgo = false; }
  else if (tenia.some(k => k !== 'escaner')) save.enRiesgo = true;
  const aviso = save.enRiesgo ? 'Tus otros comodines siguen contigo, pero si pierdes el próximo viaje, los pierdes.' : '';
  if (!save.finales.includes(titulo)) save.finales.push(titulo);
  pasarOrbitas(V.sem);
  guardar();
  const cp = save.puntos && save.puntos[V.m.id];
  fin(true, titulo.toUpperCase(), texto, ['No conseguiste la carta ni los logros de este viaje.', (perdidos.length ? 'Perdiste: ' + perdidos.map(k => COMODINES[k].e + ' ' + COMODINES[k].n).join(', ') + '.' : 'No perdiste comodines.') + (aviso ? ' ' + aviso : ''), 'Los recuerdos y recursos encontrados sí se guardan.'], '<p class="sub">Duraste ' + tiempoTxt() + '.</p>' + (cp ? '<button class="btn" id="reintentar">Volver a ' + V.m.control[cp.control - 1].n + '</button>' : ''));
  if (cp) { const m = V.m; $('reintentar').onclick = () => iniciar(m); }
}
/* Final alternativo: una derrota con historia. Eco te rebobina a la misión anterior. */
function finalAlternativo(k){
  const F = FINALES_ALT[k], m = V.m;
  cerrarViaje();
  save.finalesAlt = [...new Set((save.finalesAlt || []).concat(k))];
  if (save.puntos) delete save.puntos[m.id];
  guardar();
  const el = $('fin'); el.classList.add('bad');
  el.innerHTML = '<div class="sub">FINAL ALTERNATIVO</div>' + (F.img ? '<img class="fin-img" src="' + F.img + '" alt="">' : '') + '<div class="titulo fade">' + F.n.toUpperCase() + '</div><div class="premio" style="text-align:center">' + F.t + '</div><div class="sub">Final alternativo ' + save.finalesAlt.length + ' de ' + Object.keys(FINALES_ALT).length + '. Queda guardado en Memoria.</div><button class="btn" id="volver">Seguir</button>';
  $('volver').onclick = () => {
    const d = document.createElement('div'); d.className = 'interferencia';
    d.innerHTML = (IMG.h_interferencia ? '<img src="' + IMG.h_interferencia + '" alt="">' : '') + '<strong>INTERFERENCIA TEMPORAL</strong><p>Eco te encontró antes de que fuera tarde.</p><small>"Ya estuvimos aquí."</small>';
    $('app').appendChild(d);
    const destino = MISIONES[Math.max(1, m.id - 1)];
    setTimeout(() => { d.remove(); iniciar(destino, true); }, 3200);
  };
  mostrar('fin');
}
/* Después del primer final: Eco te lleva de vuelta a Urano para tomar otras decisiones */
function volverAUrano(){
  save.misiones = save.misiones.filter(x => x < 9);
  delete save.novaDestino; save.iaNueva = false; save.nova = 1;
  save.pistas = (save.pistas || []).filter(x => !['perdon', 'promesa', 'encerrada'].includes(x));
  save.momentos = (save.momentos || []).filter(x => !['mara', 'exodo', 'gen1', 'gen2'].includes(x));
  [9, 10, 11].forEach(i => { if (save.puntos) delete save.puntos[i]; });
  guardar();
  const d = document.createElement('div'); d.className = 'interferencia';
  d.innerHTML = (IMG.h_interferencia ? '<img src="' + IMG.h_interferencia + '" alt="">' : '') + '<strong>INTERFERENCIA TEMPORAL</strong><p>Eco te toma de la mano. "Ya estuvimos aquí. Esta vez, elige distinto."</p>';
  $('app').appendChild(d);
  setTimeout(() => { d.remove(); iniciar(MISIONES[9], true); }, 3200);
}
function decidirNova(){
  if ((save.nova || 0) >= 2) {
    save.novaDestino = 'aliada';
    
    V.modalTexto = ['🤖', 'NOVA ES TU ALIADA', 'NOVA rechazó a ÉXODO. Desde ahora, de vez en cuando, te dará consejos sobre las decisiones. Y mientras esté contigo, ÉXODO no podrá sabotear la Tierra.'];
  } else {
    save.novaDestino = 'traidora';
    delete save.comodines.escaner;
    const prot = Object.keys(save.comodines).find(k => k !== 'salvavidas');
    if (prot) delete save.comodines[prot];
    V.s.cas -= 4;
    
    V.modalTexto = ['🤖', 'NOVA TE TRAICIONÓ', 'NOVA volvió con ÉXODO y se llevó una sección de la nave' + (prot ? ' y tu ' + COMODINES[prot].n : '') + '. Desde ahora empiezas cada viaje con el Casco más bajo. En el Módulo podrás construir una IA nueva.'];
  }
  guardar();
}
function decidirGarra(){
  if ((save.garra || 0) >= 2) {
    save.garraDestino = 'aliado'; save.comodines.bandera = 1;
    if (!save.cartas.includes('Barco de Garra')) save.cartas.push('Barco de Garra');
    V.modalTexto = ['🏴‍☠️', 'GARRA ES TU ALIADO', 'El Capitán Garra y su hermandad navegan contigo. Ganaste la Bandera de Garra (protege el Casco) y la carta Barco de Garra.'];
  } else {
    save.garraDestino = 'enemigo';
    V.efectos.push({k:'persecucion', t:0, quedan:EFECTOS.persecucion.dura});
    V.modalTexto = ['🏴‍☠️', 'GARRA ES TU ENEMIGO', 'No confiaste en Garra, y él tampoco en ti. Sus piratas te persiguen.'];
  }
  guardar();
}
function derrotaComodines(){
  delete save.comodines.escaner;
  if (save.enRiesgo) { save.comodines = {}; save.enRiesgo = false; } else if (Object.keys(save.comodines).length) save.enRiesgo = true;
}
function tiempoTxt(){ const t = Math.round(V.sem / 30.42), a = Math.floor(t / 12), m = t % 12; return (a ? a + (a === 1 ? ' año' : ' años') : '') + (a && m ? ' y ' : '') + (m ? m + ' meses' : ''); }
function fin(mala, titulo, sub, items, extra){
  const el = $('fin'); el.classList.toggle('bad', mala);
  el.innerHTML = '<div class="titulo fade">' + titulo + '</div><div class="sub">' + sub + '</div><div class="premio">' + items.join('<br>') + '</div>' + extra + '<button class="btn" id="volver">Volver al puente</button>';
  $('volver').onclick = () => hub('misiones');
  mostrar('fin');
}

/* ================== UI ================== */
function modalTexto(e, titulo, texto){
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = '<div><div class="big">' + e + '</div><strong>' + titulo + '</strong><p>' + texto + '</p><button class="btn">Entendido</button></div>';
  m.querySelector('button').onclick = () => { m.remove(); pintarComodines(); };
  $('app').appendChild(m);
}
/* Ventana grande "ESTO PASÓ" cuando una decisión tenía un resultado incierto */
function modalSuceso(notas, pj, antes){
  const cambios = STATS.filter(st => V && V.s[st.k] !== antes[st.k]).map(st => '<span class="sc-st">' + ico('st_' + st.k, st.e) + '<i class="' + (V.s[st.k] > antes[st.k] ? 'up' : 'down') + '">' + (V.s[st.k] > antes[st.k] ? '▲' : '▼') + '</i></span>').join('');
  const m = document.createElement('div'); m.className = 'modal suceso';
  m.innerHTML = '<div><span class="sc-ret">' + (pj && PJ[pj] ? retrato(pj) : '') + '</span><strong>ESTO PASÓ</strong>' + notas.map(n => '<p>' + esc(n) + '</p>').join('') + (cambios ? '<div class="sc-cambios">' + cambios + '</div>' : '') + '<button class="btn">Seguir</button></div>';
  m.querySelector('button').onclick = () => m.remove();
  $('app').appendChild(m);
}
function modalComodin(k){
  const c = COMODINES[k], m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = '<div><div class="big">' + ico('co_' + k, c.e, 'grande') + '</div><strong>ACTIVASTE UN COMODÍN</strong><b>' + c.n + '</b><p>' + c.d + '</p><button class="btn">Entendido</button></div>';
  m.querySelector('button').onclick = () => { m.remove(); pintarComodines(); };
  $('app').appendChild(m);
}
/* Avisos en formato de carta: el pin con su dibujo, qué es y qué significa */
const NOMBRE_ST = () => Object.fromEntries(STATS.map(st => [st.k, st.n]));
function infoEfecto(k, nuevo){
  const E = EFECTOS[k], N = NOMBRE_ST(), act = V && V.efectos.find(e => e.k === k);
  return {ico:ico('ef_' + k, E.e, 'grande'), etq:(nuevo ? 'NUEVO ' : '') + (E.mas ? 'EFECTO MIXTO' : 'EFECTO NEGATIVO'), tit:E.n, mix:!!E.mas,
    txt:E.mas ? 'Mientras dure, sube tu ' + N[E.mas] + ' pero baja tu ' + N[E.stat] + '.' : 'Mientras dure, baja tu ' + N[E.stat] + ' cada cierto tiempo.',
    filas:[['Cada', E.cada + ' decisiones: ' + (E.mas ? '▲ ' + N[E.mas] + ' · ' : '') + '▼ ' + N[E.stat]], ['Dura', (act ? act.quedan : E.dura) + ' decisiones más'], ['Cómo quitarlo', 'A veces ' + (PJ[E.pj] ? PJ[E.pj].n : 'alguien') + ' ofrece arreglarlo, pero no siempre. Si nadie lo arregla, dura hasta que se termine.']],
    pie:nuevo ? 'Lo ves como un pin arriba de tus barras. Tócalo para volver a leer esto.' : ''};
}
const COLA_AVISOS = [];
function cartaAviso(o, cb){
  COLA_AVISOS.push([o, cb]);
  if (COLA_AVISOS.length === 1) mostrarAviso0();
}
function mostrarAviso0(){
  const [o, cb] = COLA_AVISOS[0], m = document.createElement('div'); m.className = 'modal aviso';
  m.innerHTML = '<div class="av-carta' + (o.mix ? ' mix' : '') + '"><div class="av-arte">' + (o.ico || '') + '</div><small class="av-etq">' + (o.etq || '') + '</small><strong>' + (o.tit || '') + '</strong>' + (o.txt ? '<p>' + o.txt + '</p>' : '') +
    (o.filas ? '<div class="av-filas">' + o.filas.map(f => '<div><span>' + f[0] + '</span><b>' + f[1] + '</b></div>').join('') + '</div>' : '') + (o.pie ? '<small class="av-pie">' + o.pie + '</small>' : '') + '<button class="btn">Entendido</button></div>';
  m.querySelector('button').onclick = () => { m.remove(); COLA_AVISOS.shift(); if (cb) cb(); if (COLA_AVISOS.length) mostrarAviso0(); };
  $('app').appendChild(m);
}
function mostrarAvisos(){ const l = (V && V.avisos) || []; if (V) V.avisos = []; l.forEach(o => cartaAviso(o)); }
function banda(t, s, cb){
  const b = document.createElement('div'); b.className = 'banda';
  b.innerHTML = '<strong>' + t + '</strong>' + s;
  $('juego').appendChild(b);
  setTimeout(() => { b.remove(); cb && cb(); }, 1500);
}
let toastT = null;
function toast(msg, ms = 2200){
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  $('juego').appendChild(t); clearTimeout(toastT); toastT = setTimeout(() => t.remove(), ms);
}
function esc(s){ return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

/* Teclado: flechas izquierda y derecha */
document.addEventListener('keydown', e => {
  if (!V || !V.ev || !$('juego').classList.contains('on')) return;
  if (e.key === 'ArrowLeft') elegir('a'); if (e.key === 'ArrowRight') elegir('b');
});
let abandonarArmado = false;
$('bAbandonar').onclick = () => {
  if (!V) return;
  if (!abandonarArmado) { abandonarArmado = true; $('bAbandonar').textContent = '¿Seguro? Toca otra vez'; toast('Si sales, cuenta como viaje perdido: no consigues la carta y pierdes el escáner.', 3000);
    setTimeout(() => { abandonarArmado = false; $('bAbandonar').textContent = 'Salir del viaje'; }, 3000); return; }
  abandonarArmado = false; $('bAbandonar').textContent = 'Salir del viaje'; cerrarViaje(); derrotaComodines(); guardar(); hub();
};

function inclinar(dir, dx){
  const c = $('carta'), el = $('eleccion');
  c.style.transform = dir ? 'translateX(' + (dir * dx) + 'px) rotate(' + (dir * dx / 18) + 'deg)' : '';
  if (!dir || !V || !V.ev) { el.style.opacity = 0; return; }
  el.textContent = dir < 0 ? V.ev.a.l : V.ev.b.l;
  el.className = 'eleccion' + (dir > 0 ? ' der' : '');
  el.style.opacity = Math.min(1, dx / 50);
}
/* Deslizar la carta como en Lapse */
(function(){
  const c = $('carta'); let x0 = null, dx = 0;
  c.addEventListener('pointerdown', e => { if (!V || !V.ev) return; x0 = e.clientX; dx = 0; c.classList.add('drag'); c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => {
    if (x0 === null) return; dx = e.clientX - x0;
    const dir = Math.sign(dx); inclinar(dir, Math.abs(dx));
    mostrarDots(dir < 0 ? V.ev.a.fx : dir > 0 ? V.ev.b.fx : null);
  });
  const soltar = () => {
    if (x0 === null) return; c.classList.remove('drag'); x0 = null;
    if (Math.abs(dx) > 90) elegir(dx < 0 ? 'a' : 'b'); else { inclinar(0, 0); mostrarDots(null); }
  };
  c.addEventListener('pointerup', soltar); c.addEventListener('pointercancel', soltar);
})();

/* ================== INICIO ================== */
cargar(() => { if (save && save.nombre) { save.puntos = save.puntos || {}; delete save.comodines.descartar; delete save.comodines.freno; hub(); } else intro(); });