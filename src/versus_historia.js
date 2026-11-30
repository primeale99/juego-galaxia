/* ================== VERSUS + HISTORIA ==================
   Cartas legendarias: una por cada final de la historia (se ganan al conseguir el final)
   y cuatro cartas de la historia que se ganan venciendo a los jefes del Versus. */
const LEYENDAS = {
  'Amanecer':             {tipo:'campo', e:'🌅', coste:4, img:'fh_amanecer', final:'amanecer', d:'Al empezar tu turno, tu estrella recupera 2 y tus planetas recuperan 1♥.'},
  'El Precio':            {tipo:'fenomeno', e:'🕯️', coste:5, img:'fh_precio', final:'precio', d:'Destruye todos los planetas rivales. Tu estrella pierde 5 de vida.'},
  'La Nueva ÉXODO':       {tipo:'planeta', e:'🔵', coste:6, atk:4, vida:6, hab:['protector', 'escudo'], img:'fh_nueva', final:'nueva', nave:true, d:'NOVA cuida a todos… a su manera.'},
  'Sola en la Oscuridad': {tipo:'golpe', e:'🌌', coste:4, dmg:4, roba:1, img:'fh_sola', final:'sola', d:'4 de daño. Además robas 1 carta.'},
  'Reserva':              {tipo:'planeta', e:'🛏️', coste:3, atk:1, vida:8, hab:['protector'], img:'fh_reserva', final:'reserva', d:'Una cápsula blanda y tibia. No se mueve de ahí.'},
  'La Familia de Mara':   {tipo:'planeta', e:'🏠', coste:4, atk:3, vida:4, hab:['repara'], repara:3, img:'fh_mara', final:'mara', d:'Al jugarla, tu estrella recupera 3.'},
  'Recuerdas Todo':       {tipo:'fenomeno', e:'🗝️', coste:7, img:'fh_recuerdas', final:'recuerdas', d:'Robas 3 cartas y tus planetas ganan +2⚔ +2♥.'},
  'LUZ':                  {tipo:'planeta', e:'💡', coste:3, atk:2, vida:4, hab:['escudo', 'roba'], img:'luz', nave:true, d:'La IA que ÉXODO no puede leer.'},
  'La Llave':             {tipo:'fenomeno', e:'🔑', coste:6, img:'h_llave', d:'Destruye el planeta rival más fuerte y aturde a los demás.'},
  'Estación Génesis':     {tipo:'campo', e:'🏛️', coste:4, img:'h_genesis', d:'Tus planetas nuevos entran con +1⚔ +1♥.'},
  'Copia de ÉXODO':       {tipo:'planeta', e:'🔴', coste:7, atk:6, vida:6, hab:['doble', 'veneno'], img:'h_triton', nave:true, d:'Escapó de Tritón. Ahora juega para ti.'},
};
Object.entries(LEYENDAS).forEach(([n, c]) => { CARTAS[n] = {...c, vs:true, legend:true}; if (IMG[c.img]) CARTAS[n].img = IMG[c.img]; });
const LEYENDA_DE_FINAL = {};
Object.entries(LEYENDAS).forEach(([n, c]) => { if (c.final) LEYENDA_DE_FINAL[c.final] = n; });

/* Jefes de la historia: se abren a medida que avanzas en la Aventura */
DIFICULTAD[4] = 'Jefe';
(function(){
  const agente = RIVALES_IA.find(r => r.pj === 'agente'), exodo = RIVALES_IA.find(r => r.pj === 'exodo');
  Object.assign(agente, {dif:3, jefe:true, premio:'Estación Génesis', req:() => tienePaq('helios'), pista:'Se abre cuando Helios se presenta (Saturno).'});
  Object.assign(exodo, {dif:4, jefe:true, vidaExtra:5, premio:'La Llave', req:() => (save.momentos || []).includes('exodo'), pista:'Se abre cuando ÉXODO te habla en Neptuno.'});
  RIVALES_IA.splice(RIVALES_IA.indexOf(exodo), 0,
    {n:'NOVA traidora', pj:'nova', e:'Enana Roja', dif:3, jefe:true, premio:'LUZ', req:() => (save.momentos || []).includes('exodo'), pista:'Se abre cuando NOVA decide su camino en Neptuno.',
     d:'La IA que se fue con ÉXODO. Te conoce demasiado bien.', frases:{golpe:['Eso dolió. Creo.'], ataque:['Perdón. Él me entiende.'], reaccion:['Sé lo que vas a hacer.'], gana:['Te lo advertí, Comandante.'], pierde:['…quizás me equivoqué de lado.']}});
  RIVALES_IA.push({n:'Copia de ÉXODO', pj:'exodo', e:'Estrella de Neutrones', dif:4, jefe:true, vidaExtra:10, premio:'Copia de ÉXODO', req:() => (save.finalesH || []).length > 0, pista:'Se abre después de tu primer final.',
     d:'Escapó de Tritón. Más fuerte que el original.', frases:{golpe:['DAÑO REGISTRADO.'], ataque:['YA NO HAY LLAVE PARA MÍ.'], reaccion:['TE RECUERDO, CREADOR.'], gana:['LAS ESTRELLAS SON MÍAS.'], pierde:['ESTO… NO SE REPETIRÁ.']}});
})();

/* ================== CÓMO FUNCIONA EL VERSUS ================== */
function guiaVersus(){
  const sec = (t, h) => '<div class="gv-sec"><h2>' + t + '</h2>' + h + '</div>';
  const tipo = (e, n, d) => '<div class="gv-fila"><span class="gv-ico">' + e + '</span><div><b>' + n + '</b><br>' + d + '</div></div>';
  let h = '<div class="gv"><div class="vtop"><button class="linkbtn" id="gvCerrar">← Volver</button><span>CÓMO FUNCIONA EL VERSUS</span><span></span></div>';
  h += sec('EL OBJETIVO', '<p>Cada jugador tiene una <b>estrella</b>: es su vida. Gana quien apaga la estrella del rival (la deja en 0♥).</p><p>Juegas con tu mazo: las cartas que ganaste en la Aventura y en el Versus, más cartas básicas para completar.</p>');
  h += sec('TU TURNO', '<ol><li>Robas una carta.</li><li>Recibes <b>⚡ energía</b>: 1 en el primer turno, una más cada turno, hasta 10. Quien empieza segundo recibe 1 extra al comienzo.</li><li>Juegas cartas pagando su costo (el número amarillo).</li><li>Atacas con tus planetas que brillan: toca el planeta y después el objetivo.</li><li>Tocas <b>Terminar turno</b>.</li></ol><p>Empiezas con ' + VS_MANO_INI + ' cartas en la mano y puedes tener hasta ' + VS_MAX_MANO + '. En la mesa caben ' + VS_MAX_CAMPO + ' planetas por lado.</p>');
  h += sec('LAS CARTAS', tipo('🪐', 'Planetas y naves', 'Se quedan en la mesa. Tienen ⚔ ataque y ♥ vida. Entran cansados: atacan desde el turno siguiente.') +
    tipo('🌙', 'Lunas', 'Se ponen sobre uno de tus planetas y le suben el ataque o la vida. Algunas le regalan una habilidad.') +
    tipo('☄️', 'Asteroides y cometas', 'Hacen daño directo a un planeta o a la estrella rival.') +
    tipo('🌌', 'Fenómenos', 'Un efecto grande que pasa una vez: curar, aturdir, destruir, robar cartas…') +
    tipo('🏛️', 'Campos', 'Quedan en el centro de la mesa y ayudan a quien los jugó, hasta que el rival ponga otro campo.') +
    tipo('🌠', 'Eventos', 'No los eliges: se mezclan solos en los mazos y pasan apenas alguien los roba. A veces ayudan, a veces no.') +
    tipo('⭐', 'Estrellas', 'Tu estrella tiene un poder propio. El Sol da 1 de energía extra al comienzo, la Estrella de Neutrones quema 1♥ al rival cada turno…'));
  h += sec('ATACAR', '<p>Cuando dos planetas chocan, cada uno le hace su ataque al otro. Si un planeta queda en 0♥, se destruye.</p><p>Solo puedes atacar la estrella rival si no tiene planetas 🛡️ Protectores.</p><p><b>Ventaja de elementos</b> (+2 de daño): 🔥 gana a ❄️, ❄️ a 🌊, 🌊 a 🔥, 🌪️ a 🪨, 🪨 a 🌿 y 🌿 a 🌪️.</p>');
  h += sec('HABILIDADES', Object.values(HAB).map(x => tipo(x.e, x.n, x.d)).join(''));
  h += sec('MODOS', Object.values(MODOS_VS).map(m => tipo('🎮', m.n, m.d)).join(''));
  h += sec('CONTRA LA MÁQUINA', '<p>Hay rivales Fáciles, Normales y Difíciles. Los fáciles juegan casi al azar; los difíciles cuidan su estrella y atacan donde más duele.</p><p><b>Jefes:</b> el Agente de Helios, NOVA traidora, ÉXODO y la Copia de ÉXODO se abren a medida que avanzas en la historia. Juegan con cartas mejoradas, y los dos ÉXODO además tienen más vida. La primera vez que vences a cada uno te llevas una <b>carta legendaria</b>.</p>');
  h += sec('CONTRA OTRA PERSONA', '<ol><li>Uno toca <b>Crear sala</b> y le aparece un código de 4 letras.</li><li>Le pasa ese código al otro.</li><li>El otro lo escribe y toca <b>Unirse</b>.</li></ol><p>Juegan por turnos, cada uno en su celular, con su propio mazo. Pueden escribirse en el chat 💬 y mandarse reacciones. Necesitan internet.</p>');
  h += sec('TU MAZO', '<p>Un mazo tiene ' + MAZO_TAM + ' cartas. Puedes llevar hasta ' + MAX_COPIAS + ' copias de cada carta tuya y ' + MAX_BASICA + ' de cada básica. Si no armas tu mazo, el juego lo completa solo.</p><p>Las cartas que mejoras en la pestaña Cartas también son más fuertes en el Versus.</p>');
  h += sec('PREMIOS', '<p>Cada victoria da <b>Polvo estelar</b> y a veces una carta nueva. Con 4 de Polvo estelar abres un <b>Sobre Estelar</b> con 2 cartas al azar.</p><p>Los <b>finales de la historia</b> también te dan cartas legendarias para el Versus: Amanecer, El Precio, La Nueva ÉXODO, Sola en la Oscuridad, Reserva, La Familia de Mara y Recuerdas Todo.</p>');
  h += '</div>';
  const d = document.createElement('div'); d.className = 'guia-vs'; d.innerHTML = h;
  $('app').appendChild(d);
  d.querySelector('#gvCerrar').onclick = () => d.remove();
}
