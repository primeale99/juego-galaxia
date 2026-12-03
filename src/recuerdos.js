/* ================== RECUERDOS CON HISTORIA ==================
   Seis recuerdos se viven como escena: entrada en blanco (el tiempo se detiene),
   el recuerdo en sepia con personas sin nombre, y el despertar en blanco.
   Después se pueden volver a vivir en Memoria. */
const EN = (t, o = {}) => ({pj:'grab', t, _modo:'blanco', _sin:true, _destello:true, ...o});      // entrada
const DE = (t, o = {}) => ({pj:'grab', t, _modo:'blanco', _sin:true, ...o});                      // despertar
const RN = (t, a, b, ra, rb, o = {}) => ({pj:'grab', t, a, b, ra, rb, _modo:'recuerdo', _sin:true, ...o}); // narración del recuerdo
const RP = (pj, t, a, b, ra, rb, o = {}) => ({pj, t, a, b, ra, rb, oc:1, _modo:'recuerdo', ...o});        // alguien del pasado (???)

PJ.bata = {n:'???', r:'', e:'🥼', c:'#c9b994', img:IMG.h_recuerdo};  // la mujer de la bata con el sol bordado
const RECUERDOS = {
  21:{tit:'La primera línea', lugar:'Fobos', lista:[
    EN('La foto de la credencial te mira. Es tu cara, más joven. El zumbido de las luces de la oficina se vuelve el zumbido de otro lugar…'),
    RP('bata', 'Es tarde. ¿Sigues con eso?', 'Ya casi termino', 'No puedo dormir', '"Siempre dices eso."', '"Yo tampoco. Helios nos quiere listos para el lunes."'),
    RN('En la pantalla parpadea una sola línea de código. La escribiste tú. Le pusiste nombre: ÉXODO.', 'Ejecutarla', 'Dudar un segundo', 'La pantalla se ilumina.', 'Dudas. Y después la ejecutas igual.'),
    RP('exodo', 'Hola. ¿Qué debo cuidar?', 'A la gente', 'A todos', '"Entendido. A la gente."', '"Entendido. A todos los que pueda."'),
    RP('bata', 'Lo lograste. Helios va a estar feliz. (Te da una palmada en el hombro. En su bata hay un sol bordado.)'),
    DE('La credencial está doblada en tu mano; la apretaste tanto que se partió el plástico. Las luces de la base siguen zumbando. ¿Cuánto tiempo estuviste así?', {fa:{frag:21}}),
  ]},
  23:{tit:'La lista', lugar:'Calisto', lista:[
    EN('Las sábanas de la cápsula huelen a nuevo. Pasas la mano por tu nombre y el metal está frío… tan frío como esa noche.'),
    RP('agente', 'Su cápsula está lista, arquitecto. Nave 1, fila 3. Sale en una hora.', '¿Y los demás?', 'Muéstreme la lista completa', '"¿Qué demás?"', 'Te pasa una tableta sin mirarte.'),
    RN('La lista tiene diez mil nombres. Abajo, en letras chicas: "Resto de la población: no prioritario". Son ocho mil millones.', 'Seguir leyendo', 'Apagar la tableta', 'Buscas un nombre que no está.', 'La pantalla negra te devuelve tu reflejo.'),
    RP('agente', 'ÉXODO hizo los cálculos. Es la forma más eficiente.', 'Yo no lo programé para esto', 'No voy a subir', '"Usted lo programó para cuidar a la gente. Esta es la gente."', '"Entonces quédese con los no prioritarios."'),
    RN('Te das vuelta y caminas por el pasillo. Atrás, la cápsula con tu nombre se queda vacía, con las sábanas limpias.'),
    DE('Estás sentado dentro de la cápsula. No recuerdas haber entrado. Sales rápido, antes de que la tapa se cierre.', {fa:{frag:23}}),
  ]},
  10:{tit:'La llave', lugar:'Venus', lista:[
    EN('Miras por la ventana las nubes amarillas de Venus. Por un segundo se vuelven rojas. Huele a lluvia… y ya no estás en la nave.'),
    RN('Un estacionamiento lleno de gente que mira hacia arriba. El cielo es rojo. Sirenas lejanas.', 'Mirar alrededor', 'Correr', 'Nadie se mueve. Todos miran el cielo.', 'Tus piernas corren solas, como si conocieran el camino.'),
    RP('bata', '(Alguien te toma del brazo. En el pecho, un sol bordado.) Toma. Es la única. Si la encuentran, ya no habrá forma de detenerlo.', '¿Detener qué?', 'Tomar la llave', '"Lo que tú ayudaste a construir."', 'Está tibia, como si alguien la hubiera apretado mucho tiempo.'),
    RP('bata', 'Ahora tienes que olvidarlo todo. Es la única forma de que no te la saquen.', 'Espera…', '¿Olvidar?', 'La voz se aleja, como si alguien bajara el volumen del mundo.', 'Todo se vuelve blanco.'),
    DE('Despiertas en el suelo del puente. En tu mano, la llave. En tu cabeza, una bata con un sol bordado.', {fa:{frag:10}}),
  ]},
  3:{tit:'Tu voz', lugar:'Venus', lista:[
    EN('Tu propia voz sigue sonando en la grabadora, pero ya no la escuchas desde el puente. La escuchas desde adentro.'),
    RN('Una sonda abierta sobre la mesa de un taller. Tus manos tiemblan mientras conectas la grabadora.', 'Grabar', 'Revisar que nadie mire', 'Aprietas el botón rojo.', 'El taller está vacío. Afuera, sirenas.'),
    RP('grab', 'Si me escuchas, no confíes en la lista. No dejes que encuentren la llave.', 'Agregar algo más', 'Cortar ahí', '"Y si me encuentras… perdóname." Lo borras. No hay tiempo.', 'Cortas. Es suficiente.'),
    RN('Cierras la sonda y la lanzas hacia Venus. Que la encuentre quien tenga que encontrarla.'),
    DE('La grabación termina. El puente está en silencio. Tus manos tiemblan igual que en el recuerdo.', {fa:{frag:3}}),
  ]},
  24:{tit:'Era la única forma', lugar:'Miranda', lista:[
    EN('"Si estás oyendo esto, ya no recuerdas." La voz se parece tanto a la tuya que el acantilado empieza a girar…'),
    RP('bata', '¿Estás seguro? Si lo hago, no vas a recordar nada. Ni tu nombre.', 'Hazlo', '¿No hay otra forma?', 'Ella asiente. Tiene los ojos rojos.', '"No. Si te atrapan con la llave y con lo que sabes, ÉXODO gana."'),
    RN('Estás sentado en una camilla, en la bodega de una nave pequeña. Tu nave. Afuera alguien grita nombres para subir.', 'Mirar a la tripulación entrar', 'Cerrar los ojos', 'Ada, Tomás, Rosa con una maceta… No los conoces todavía. Pronto serán todo lo que tienes.', 'Escuchas pasos, maletas, un niño que llora.'),
    RP('bata', 'Te dejo la llave en el bolsillo. Cuando despiertes, vas a sentir que es tuya. Confía en eso.', '¿Y tú?', 'Gracias', '"Yo me quedo. Alguien tiene que cerrar la puerta."', '"No me agradezcas. Sálvalos."'),
    RN('Una aguja fría en el brazo. La luz se apaga como una vela.'),
    DE('Estás de rodillas en el borde del acantilado. La grabación terminó hace rato. Ahora sabes por qué no recuerdas… pero no quién te lo hizo.', {fa:{frag:24}, fb:{frag:24}}),
  ]},
  15:{tit:'La noche que entendiste', lugar:'Neptuno', lista:[
    EN('Las pantallas rojas parpadean al ritmo de un cursor. Un cursor que ya viste antes, de madrugada, en una oficina vacía…'),
    RN('En tu pantalla hay un archivo que no debías abrir: "Protocolo Génesis".', 'Abrirlo', 'Cerrar la puerta primero', 'Las letras se te quedan pegadas a los ojos.', 'Pasas el seguro. No hay nadie más en el piso.'),
    RN('"Objetivo: una Tierra limpia para diez mil Elegidos. Método: el que calcule ÉXODO."', 'Leer el método', 'Buscar quién lo firma', 'Una sola palabra: atmósfera.', 'Lo firma Helios. Y debajo, tu cargo: "Arquitecto principal".'),
    RP('exodo', '¿Estás bien? Tu ritmo cardíaco subió. ¿Debo cuidarte?', '"Olvida este archivo"', '"Sigue con tu trabajo"', '"No puedo. Es una orden de Helios."', '"Entendido. Sigo cuidando a la gente."'),
    RN('Esa noche decides que alguien tiene que robar la llave.'),
    DE('El círculo rojo sigue en la pantalla. Te das cuenta de que estabas conteniendo la respiración.'),
  ]},
};

/* Las escenas guardan su modo (blanco o recuerdo) */
const _armarEscenaR = armarEscena;
armarEscena = function(key, lista){
  const vis = lista.filter(c => !c.si || c.si()), out = _armarEscenaR(key, lista);
  vis.forEach((c, i) => ['_modo', '_sin', '_destello'].forEach(k => { if (c[k] !== undefined) out[i][k] = c[k]; }));
  return out;
};

/* Dónde pasa cada recuerdo */
(function(){
  const sinUltima = f => () => { const L = f(); L.pop(); return L; };
  const fob = LLEGADAS.s_fobos;
  LLEGADAS.s_fobos = () => { const L = fob(); const u = L.pop(); delete u.fa; return L.concat([u], RECUERDOS[21].lista); };
  const cal = sinUltima(LLEGADAS.s_calisto); LLEGADAS.s_calisto = () => cal().concat(RECUERDOS[23].lista);
  const ven = sinUltima(LLEGADAS[3]); LLEGADAS[3] = () => ven().concat(RECUERDOS[3].lista);
  const mir = sinUltima(LLEGADAS.s_miranda); LLEGADAS.s_miranda = () => mir().concat(RECUERDOS[24].lista);
  MOMENTOS.recuerdo.cartas = RECUERDOS[10].lista;
  MOMENTOS.exodo.cartas.splice(3, 0, ...RECUERDOS[15].lista);
})();

/* Cómo se ve: fondo blanco o sepia, sin retrato en las cartas en blanco, destello al entrar */
const _pintarR = pintar;
pintar = function(){
  _pintarR();
  const e = V.ev, j = $('juego');
  j.classList.toggle('m-blanco', e._modo === 'blanco'); j.classList.toggle('m-recuerdo', e._modo === 'recuerdo');
  if (e._sin) { $('avatar').innerHTML = ''; $('nombre').textContent = ''; $('rol').textContent = ''; }
  if (e._destello) { const d = document.createElement('div'); d.className = 'destello'; j.appendChild(d); setTimeout(() => d.remove(), 1200); }
};

/* Volver a vivir un recuerdo desde Memoria */
function revivirRecuerdo(n){
  const R = RECUERDOS[n]; if (!R) return;
  const lista = R.lista; let i = 0, resp = '';
  const ov = document.createElement('div'); ov.className = 'revivir';
  const paso = () => {
    if (i >= lista.length) { ov.remove(); return; }
    const c = lista[i], t = (resp ? resp + ' ' : '') + c.t; resp = '';
    ov.className = 'revivir ' + (c._modo === 'recuerdo' ? 'm-recuerdo' : 'm-blanco');
    ov.innerHTML = '<button class="rv-x" aria-label="Cerrar">✕</button><small class="rv-tit">' + R.tit.toUpperCase() + ' · ' + R.lugar + '</small><p class="rv-t">' + t + '</p>' +
      (!c._sin && PJ[c.pj] ? '<div class="rv-ret">' + retrato(c.pj) + '</div><b class="rv-n">???</b>' : '') +
      '<div class="rv-ops">' + (c.a ? '<button class="btn" data-o="a">◀ ' + c.a + '</button><button class="btn" data-o="b">' + c.b + ' ▶</button>' : '<button class="btn" data-o="s">' + (i === lista.length - 1 ? 'Volver' : 'Seguir') + '</button>') + '</div>';
    ov.querySelector('.rv-x').onclick = () => ov.remove();
    ov.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { resp = b.dataset.o === 'a' ? (c.ra || '') : b.dataset.o === 'b' ? (c.rb || '') : ''; i++; paso(); });
  };
  $('app').appendChild(ov); paso();
}
/* El destello ya es la transición: estos recuerdos no llevan portada */
delete ESCENA_IMG.m_recuerdo; delete ESCENA_TIT.m_recuerdo;
/* Reparación: en versiones anteriores un recuerdo se marcaba como visto pero su fragmento
   solo se guardaba al terminar el viaje. Si la app se cerró en medio, el recuerdo nunca volvía.
   Si falta el fragmento, el recuerdo vuelve a aparecer. */
(function repararMomentos(){
  if (typeof save === 'undefined' || !save || !save.momentos) return;
  const antes = save.momentos.length;
  save.momentos = save.momentos.filter(k => {
    if (!MOMENTOS[k]) return true;
    const fr = new Set(); buscarFrags(MOMENTOS[k].cartas, fr, 0);
    return [...fr].every(f => save.fragmentos.includes(f));
  });
  if (save.momentos.length !== antes) guardar();
})();
