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
