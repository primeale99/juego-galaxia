/* ================== VERSUS: HABILIDADES, CARTAS NUEVAS, CAMPOS Y EVENTOS ==================
   Las cartas con vs:true se consiguen jugando el Versus (premios y sobres).
   Los eventos se mezclan solos en cada mazo y se activan al robarlos. */
const HAB = {
  protector:{e:'🛡️', n:'Protector', d:'El rival debe atacarlo primero. Mientras lo tengas, tu estrella no puede ser atacada.'},
  veneno:{e:'☠️', n:'Veneno', d:'Destruye a cualquier planeta al que le haga daño.'},
  rapido:{e:'⚡', n:'Rápido', d:'Puede atacar el mismo turno en que entra.'},
  escudo:{e:'🔰', n:'Escudo', d:'El primer daño que recibe no le hace nada.'},
  roba:{e:'🃏', n:'Roba', d:'Al jugarlo, robas 1 carta.'},
  repara:{e:'💚', n:'Repara', d:'Al jugarlo, tu estrella recupera vida.'},
  doble:{e:'🌀', n:'Doble ataque', d:'Puede atacar dos veces por turno.'},
};
/* Habilidades de las cartas que ya existían */
const HAB_EXISTENTES = {
  'Mercurio':['rapido'], 'Venus':['veneno'], 'Marte':['doble'], 'Ceres':['escudo'], 'Júpiter':['protector'], 'Saturno':['protector'],
  'Urano':['escudo'], 'Neptuno':['roba'], 'Plutón':['escudo'], 'Haumea':['rapido'], 'Makemake':['roba'], 'Eris':['veneno'],
  'Tierra (Muerta)':['protector'], 'Escuadrón de Kael':['rapido'], 'Minero de Dusty':['roba'], 'Guardia Lunar':['protector'], 'Barco de Garra':['doble'],
  'Planeta Rocoso':['protector'], 'Planeta Volcánico':['rapido'], 'Planeta Helado':['escudo'],
  'Cometa Halley':['roba'],
};
Object.entries(HAB_EXISTENTES).forEach(([n, h]) => { if (CARTAS[n]) CARTAS[n].hab = h; });
/* Lunas que regalan una habilidad al planeta donde se ponen */
const DA_LUNA = {'Europa':'escudo', 'Titán':'protector', 'Ío':'veneno', 'Ganímedes':'doble', 'Calisto':'escudo', 'Tritón':'veneno', 'Miranda':'rapido', 'Caronte':'protector'};
Object.entries(DA_LUNA).forEach(([n, h]) => { if (CARTAS[n]) CARTAS[n].da = h; });
['Escuadrón de Kael', 'Minero de Dusty', 'Guardia Lunar', 'Barco de Garra'].forEach((n, i) => CARTAS[n].pj = ['kael', 'dusty', 'amara', 'garra'][i]);

const CARTAS_VS = {
  /* planetas enanos */
  'Sedna':            {tipo:'planeta', e:'🧊', elem:'hielo', coste:4, atk:3, vida:5, hab:['escudo']},
  'Quaoar':           {tipo:'planeta', e:'🪨', elem:'roca', coste:3, atk:2, vida:4, hab:['protector']},
  'Gonggong':         {tipo:'planeta', e:'❄️', elem:'hielo', coste:3, atk:3, vida:3, hab:['roba']},
  'Orcus':            {tipo:'planeta', e:'🌑', elem:'hielo', coste:2, atk:2, vida:2, hab:['escudo']},
  /* exoplanetas */
  'Próxima b':        {tipo:'planeta', e:'🔴', elem:'roca', coste:3, atk:3, vida:3, hab:['rapido'], d:'El planeta más cercano fuera del Sistema Solar.'},
  'Kepler-22b':       {tipo:'planeta', e:'🌊', elem:'agua', coste:4, atk:3, vida:5, hab:['repara'], repara:3},
  'TRAPPIST-1e':      {tipo:'planeta', e:'🌿', elem:'vida', coste:5, atk:3, vida:6, hab:['protector'], crece:true, d:'Crece +1/+1 cada turno.'},
  '55 Cancri e':      {tipo:'planeta', e:'💎', elem:'fuego', coste:5, atk:5, vida:4, hab:['escudo'], d:'Un planeta hecho de diamante.'},
  'HD 189733b':       {tipo:'planeta', e:'🌪️', elem:'gas', coste:4, atk:4, vida:3, hab:['veneno'], d:'Llueve vidrio de lado.'},
  'Kepler-452b':      {tipo:'planeta', e:'🌍', elem:'vida', coste:6, atk:4, vida:7, hab:['protector', 'repara'], repara:4, d:'El primo de la Tierra.'},
  'WASP-12b':         {tipo:'planeta', e:'🔥', elem:'fuego', coste:6, atk:6, vida:4, hab:['doble']},
  'Gliese 581c':      {tipo:'planeta', e:'💧', elem:'agua', coste:2, atk:2, vida:3, hab:['roba']},
  /* naves aliadas */
  'Nave Aurora':      {tipo:'planeta', e:'🛰️', coste:4, atk:2, vida:6, hab:['protector', 'repara'], repara:2, pj:'ilse', nave:true},
  'Cuervo de Rook':   {tipo:'planeta', e:'🐦‍⬛', coste:3, atk:3, vida:2, hab:['rapido'], pj:'rook', nave:true},
  'Sonda de Elena':   {tipo:'planeta', e:'🔬', coste:1, atk:1, vida:1, hab:['roba'], pj:'elena', nave:true},
  'Cazador de Vex':   {tipo:'planeta', e:'🎯', coste:6, atk:4, vida:3, hab:['rapido', 'doble'], pj:'vex', nave:true},
  'Dron de NOVA':     {tipo:'planeta', e:'🤖', coste:2, atk:1, vida:3, hab:['escudo', 'roba'], pj:'nova', nave:true},
  'Nave Fantasma':    {tipo:'planeta', e:'👻', coste:2, atk:2, vida:2, pj:'fantasma', nave:true, token:true, d:'Aparece con el evento Nave sin gente.'},
  /* lunas */
  'Titania':          {tipo:'luna', e:'🌘', coste:2, atk:1, vida:2, da:'protector'},
  'Oberón':           {tipo:'luna', e:'🌒', coste:2, atk:2, vida:1},
  'Ariel':            {tipo:'luna', e:'🌕', coste:1, atk:0, vida:2, da:'escudo'},
  'Umbriel':          {tipo:'luna', e:'🌑', coste:2, atk:1, vida:1, da:'veneno'},
  'Rea':              {tipo:'luna', e:'🌖', coste:2, atk:1, vida:3},
  'Japeto':           {tipo:'luna', e:'🌗', coste:2, atk:2, vida:2, d:'Mitad blanca, mitad negra.'},
  'Dione':            {tipo:'luna', e:'🌔', coste:1, atk:1, vida:1, roba:1},
  'Tetis':            {tipo:'luna', e:'⚪', coste:1, atk:0, vida:3},
  'Mimas':            {tipo:'luna', e:'🌚', coste:1, atk:2, vida:0, d:'Tiene un cráter gigante.'},
  'Hiperión':         {tipo:'luna', e:'🧽', coste:3, atk:1, vida:1, da:'doble', d:'Parece una esponja.'},
  'Proteo':           {tipo:'luna', e:'🥔', coste:1, atk:1, vida:2},
  'Nereida':          {tipo:'luna', e:'🌙', coste:1, atk:1, vida:1, da:'escudo'},
  'Amaltea':          {tipo:'luna', e:'🔴', coste:1, atk:1, vida:1, cura:2, d:'Además cura 2.'},
  /* asteroides y cometas */
  'Eros':             {tipo:'golpe', e:'💘', coste:1, dmg:2},
  'Bennu':            {tipo:'golpe', e:'🪨', coste:2, dmg:2, roba:1, d:'Además robas 1 carta.'},
  'Ida':              {tipo:'golpe', e:'☄️', coste:2, dmg:3, d:'Tiene su propia lunita.'},
  'Apofis':           {tipo:'golpe', e:'💀', coste:4, dmg:5, d:'El asteroide más temido.'},
  'Cometa Encke':     {tipo:'golpe', e:'💫', coste:1, dmg:1, atur:true, d:'Además aturde al planeta.'},
  "'Oumuamua":        {tipo:'golpe', e:'🛸', coste:3, dmg:3, roba:1, d:'Visitante de otra estrella. Además robas 1.'},
  /* fenómenos */
  'Magnetar':         {tipo:'fenomeno', e:'🧲', coste:4, d:'Aturde a todos los planetas rivales.'},
  'Quásar':           {tipo:'fenomeno', e:'✴️', coste:6, d:'4 de daño a la estrella rival y 1 a cada planeta rival.'},
  'Lente Gravitacional': {tipo:'fenomeno', e:'🔭', coste:2, d:'Robas 2 cartas.'},
  'Onda Gravitacional':  {tipo:'fenomeno', e:'〰️', coste:3, d:'Devuelve un planeta rival a su mano.'},
  'Rayos Gamma':      {tipo:'fenomeno', e:'☢️', coste:5, d:'Destruye TODOS los planetas con 3 de vida o menos (de los dos lados).'},
  'Cúmulo Estelar':   {tipo:'fenomeno', e:'✨', coste:3, d:'Tus planetas ganan +1⚔ +1♥.'},
  'Agujero de Gusano': {tipo:'fenomeno', e:'🌀', coste:2, d:'Tus planetas vuelven a estar listos para atacar.'},
  /* campos: quedan en la mesa y ayudan a quien los jugó, hasta que el rival ponga otro */
  'Nebulosa de Orión':   {tipo:'campo', e:'🌌', coste:2, d:'Tus planetas 🌿 y 🌊 tienen +1⚔.'},
  'Viento Estelar':      {tipo:'campo', e:'🌬️', coste:2, d:'Tus planetas 🔥 y 🌪️ tienen +1⚔.'},
  'Nube de Oort':        {tipo:'campo', e:'🌨️', coste:2, d:'Tus planetas ❄️ y 🪨 tienen +1⚔.'},
  'Cinturón de Asteroides': {tipo:'campo', e:'🪨', coste:2, d:'Tus asteroides y cometas hacen +2 de daño.'},
  'Zona Habitable':      {tipo:'campo', e:'🏡', coste:3, d:'Al empezar tu turno, tu estrella recupera 2.'},
  'Campo Magnético':     {tipo:'campo', e:'🧭', coste:3, d:'Tus planetas reciben 1 de daño menos en cada choque.'},
  'Faro de la Aurora':   {tipo:'campo', e:'🗼', coste:3, d:'Tus planetas nuevos entran listos para atacar.'},
  /* eventos: se mezclan solos en el mazo y pasan apenas los robas */
  'Lluvia de Asteroides': {tipo:'evento', e:'🌠', d:'Todos los planetas (de los dos) reciben 2 de daño.'},
  'Erupción Solar':      {tipo:'evento', e:'🌋', d:'Las dos estrellas pierden 3 de vida.'},
  'Paso de la Ballena':  {tipo:'evento', e:'🐋', d:'Las dos estrellas recuperan 4 de vida.'},
  'Nave sin gente':      {tipo:'evento', e:'👻', d:'Aparece una Nave Fantasma (2⚔ 2♥) de tu lado.'},
  'Señal de Helios':     {tipo:'evento', e:'📡', d:'Tu rival pierde una carta de su mano al azar.'},
  'Tormenta Magnética':  {tipo:'evento', e:'⚡', d:'Todos los planetas quedan aturdidos un turno.'},
  'Lluvia de Cristales': {tipo:'evento', e:'💎', d:'Ganas 2 de energía.'},
  'Cometa Errante':      {tipo:'evento', e:'☄️', d:'Una estrella al azar pierde 3 de vida.'},
};
Object.entries(CARTAS_VS).forEach(([n, c]) => { c.vs = true; CARTAS[n] = c; });
const EVENTOS_VS = Object.keys(CARTAS).filter(n => CARTAS[n].tipo === 'evento');
const PREMIOS_VS = Object.keys(CARTAS).filter(n => CARTAS[n].vs && !CARTAS[n].token && CARTAS[n].tipo !== 'evento');

function habTexto(n){
  const c = CARTAS[n], t = [];
  (c.hab || []).forEach(h => t.push(HAB[h].e + ' ' + HAB[h].n + (h === 'repara' ? ' ' + (c.repara || 2) : '')));
  if (c.da) t.push('Da ' + HAB[c.da].e + ' ' + HAB[c.da].n);
  return t.join(' · ');
}
