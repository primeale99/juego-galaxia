// Juego de Galaxia — v1.1 (Google Apps Script)
// Sirve el juego, guarda la partida de cada jugador y maneja las salas del Versus en línea.

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Juego de Galaxia — Prototipo')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* ---------- Servidor para la versión web (GitHub / Netlify) ----------
   La página web le manda {fn, args} y aquí se ejecuta solo una de las funciones del Versus. */
const PERMITIDAS_ = {vsCrear: vsCrear, vsLeer: vsLeer, vsGuardar: vsGuardar, vsChat: vsChat, vsLeerChat: vsLeerChat};
function doPost(e) {
  let salida;
  try {
    const p = JSON.parse(e.postData.contents);
    const f = PERMITIDAS_[p.fn];
    if (!f) throw new Error('Función no permitida');
    salida = {r: f.apply(null, p.args || [])};
  } catch (err) { salida = {error: String(err.message || err)}; }
  return ContentService.createTextOutput(JSON.stringify(salida)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- Partida de cada jugador ---------- */
function cargarPartida() {
  return PropertiesService.getUserProperties().getProperty('partida');
}
function guardarPartida(json) {
  PropertiesService.getUserProperties().setProperty('partida', json);
}

/* ---------- Versus en línea: salas con código de 4 letras ---------- */
function vsCrear(json) {
  const props = PropertiesService.getScriptProperties();
  const letras = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  let sala;
  do {
    sala = '';
    for (let i = 0; i < 4; i++) sala += letras[Math.floor(Math.random() * letras.length)];
  } while (props.getProperty('sala_' + sala));
  props.setProperty('sala_' + sala, json);
  props.setProperty('hora_' + sala, String(Date.now()));
  limpiarSalasViejas_();
  return sala;
}
function vsLeer(sala) {
  return PropertiesService.getScriptProperties().getProperty('sala_' + sala);
}
function vsGuardar(sala, json) {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const props = PropertiesService.getScriptProperties();
    const actual = props.getProperty('sala_' + sala);
    // solo se guarda si la versión nueva es más reciente
    if (!actual || JSON.parse(json).v > JSON.parse(actual).v) {
      props.setProperty('sala_' + sala, json);
      props.setProperty('hora_' + sala, String(Date.now()));
    }
  } finally {
    lock.releaseLock();
  }
}
function limpiarSalasViejas_() {
  const props = PropertiesService.getScriptProperties();
  const todo = props.getProperties();
  const limite = Date.now() - 24 * 60 * 60 * 1000; // las salas duran un día
  Object.keys(todo).forEach(k => {
    if (k.indexOf('hora_') === 0 && Number(todo[k]) < limite) {
      const sala = k.slice(5);
      props.deleteProperty('sala_' + sala);
      props.deleteProperty('chat_' + sala);
      props.deleteProperty(k);
    }
  });
}

/* Chat del duelo: guarda los últimos 20 mensajes de cada sala */
function vsChat(sala, json) {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const props = PropertiesService.getScriptProperties();
    const lista = JSON.parse(props.getProperty('chat_' + sala) || '[]');
    const m = JSON.parse(json);
    m.t = String(m.t || '').slice(0, 80); m.de = String(m.de || '').slice(0, 30);
    lista.push(m);
    props.setProperty('chat_' + sala, JSON.stringify(lista.slice(-20)));
  } finally { lock.releaseLock(); }
}
function vsLeerChat(sala) {
  return PropertiesService.getScriptProperties().getProperty('chat_' + sala) || '[]';
}
