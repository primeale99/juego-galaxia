/* ================== CARTAS ==================
   tipo: estrella · planeta · luna · golpe (cometas y asteroides) · fenomeno
   elem (planetas): fuego · agua · hielo · gas · roca · vida
   Ventajas: 🔥 > ❄️ > 🌊 > 🔥   y   🌪️ > 🪨 > 🌿 > 🌪️  (+2 de daño)
   prod: lo que la carta produce en tu Sistema Solar en cada órbita */
const ELEM = {fuego:'🔥', agua:'🌊', hielo:'❄️', gas:'🌪️', roca:'🪨', vida:'🌿'};
const GANA = {fuego:'hielo', hielo:'agua', agua:'fuego', gas:'roca', roca:'vida', vida:'gas'};
const CARTAS = {
  /* estrellas */
  'El Sol':            {tipo:'estrella', e:'☀️', vida:20, d:'Empiezas con 1 energía extra.', prod:{'Energía':3}},
  'Enana Roja':        {tipo:'estrella', e:'🔴', vida:24, d:'Resistente.'},
  'Gigante Azul':      {tipo:'estrella', e:'🔵', vida:16, d:'Sus planetas de fuego pegan +1.'},
  'Estrella de Neutrones': {tipo:'estrella', e:'⚪', vida:15, d:'Hace 1 de daño al rival cada turno.'},
  /* planetas del Sistema Solar */
  'Tierra (Muerta)':   {tipo:'planeta', e:'🌍', elem:'roca', coste:2, atk:1, vida:4, d:'Se hace más fuerte mientras más la terraformes.'},
  'Mercurio':          {tipo:'planeta', e:'🪨', elem:'roca', coste:2, atk:2, vida:3, prod:{Metal:2, 'Energía':1}},
  'Venus':             {tipo:'planeta', e:'🟡', elem:'fuego', coste:3, atk:3, vida:3, prod:{Gas:2}},
  'Marte':             {tipo:'planeta', e:'🔴', elem:'roca', coste:3, atk:3, vida:4, prod:{Metal:2}},
  'Ceres':             {tipo:'planeta', e:'⚪', elem:'hielo', coste:2, atk:1, vida:4, prod:{Hielo:2}},
  'Júpiter':           {tipo:'planeta', e:'🟠', elem:'gas', coste:6, atk:5, vida:9, prod:{Gas:3}},
  'Saturno':           {tipo:'planeta', e:'🪐', elem:'gas', coste:5, atk:4, vida:8, prod:{Gas:3}},
  'Urano':             {tipo:'planeta', e:'🩵', elem:'hielo', coste:4, atk:3, vida:6, prod:{Gas:2}},
  'Neptuno':           {tipo:'planeta', e:'🔵', elem:'agua', coste:5, atk:5, vida:5, prod:{Gas:2}},
  'Plutón':            {tipo:'planeta', e:'🤍', elem:'hielo', coste:2, atk:2, vida:3, prod:{Hielo:2}},
  'Haumea':            {tipo:'planeta', e:'🥚', elem:'hielo', coste:2, atk:2, vida:3, prod:{'Polvo estelar':1}},
  'Makemake':          {tipo:'planeta', e:'🟤', elem:'roca', coste:2, atk:2, vida:3, prod:{'Polvo estelar':1}},
  'Eris':              {tipo:'planeta', e:'⚪', elem:'hielo', coste:3, atk:3, vida:3, prod:{'Polvo estelar':1}},
  /* lunas: se pegan a uno de tus planetas */
  'Luna':              {tipo:'luna', e:'🌙', coste:1, atk:1, vida:2, prod:{Hielo:2}},
  'Fobos':             {tipo:'luna', e:'🌑', coste:1, atk:1, vida:0, prod:{Metal:1}},
  'Deimos':            {tipo:'luna', e:'🌑', coste:1, atk:0, vida:2, prod:{Metal:1}},
  'Ío':                {tipo:'luna', e:'🌋', coste:2, atk:3, vida:0, prod:{Magma:2}},
  'Europa':            {tipo:'luna', e:'🧊', coste:2, atk:0, vida:4, prod:{Hielo:2}},
  'Ganímedes':         {tipo:'luna', e:'🌘', coste:2, atk:1, vida:3, prod:{Hielo:1}},
  'Calisto':           {tipo:'luna', e:'🌒', coste:1, atk:0, vida:3, prod:{Metal:1}},
  'Titán':             {tipo:'luna', e:'🟠', coste:2, atk:2, vida:2, prod:{Gas:2}},
  'Encélado':          {tipo:'luna', e:'💧', coste:2, atk:0, vida:3, cura:2, d:'Además cura 2.', prod:{Hielo:3}},
  'Miranda':           {tipo:'luna', e:'🌗', coste:1, atk:1, vida:1, prod:{Cristal:1}},
  'Tritón':            {tipo:'luna', e:'🌖', coste:2, atk:2, vida:2, prod:{Hielo:2}},
  'Caronte':           {tipo:'luna', e:'🌑', coste:1, atk:1, vida:1, prod:{Cristal:1}},
  /* asteroides y cometas: golpes directos */
  'Vesta':             {tipo:'golpe', e:'☄️', coste:2, dmg:3, prod:{Metal:1}},
  'Palas':             {tipo:'golpe', e:'☄️', coste:1, dmg:2, prod:{Metal:1}},
  'Higia':             {tipo:'golpe', e:'☄️', coste:1, dmg:2, prod:{Cristal:1}},
  'Psique':            {tipo:'golpe', e:'🔩', coste:4, dmg:5, prod:{Metal:2}},
  'Cometa Halley':     {tipo:'golpe', e:'☄️', coste:4, dmg:6, d:'Legendario: vuelve cada 76 años.'},
  'Cometa Hale-Bopp':  {tipo:'golpe', e:'💠', coste:3, dmg:4},
  /* aliados (se juegan como planetas) */
  'Escuadrón de Kael': {tipo:'planeta', e:'🎖️', elem:'fuego', coste:4, atk:4, vida:4, d:'Aliado de la Flota Roja.'},
  'Minero de Dusty':   {tipo:'planeta', e:'⛏️', elem:'roca', coste:2, atk:2, vida:3, d:'Aliado de los Mineros Libres.'},
  'Guardia Lunar':     {tipo:'planeta', e:'🌙', elem:'hielo', coste:3, atk:1, vida:6, d:'Aliado de la Colonia Lunar.'},
  'Barco de Garra':    {tipo:'planeta', e:'🏴‍☠️', elem:'agua', coste:3, atk:3, vida:3, d:'Aliado pirata.'},
  /* fenómenos */
  'Lluvia de Meteoros':{tipo:'fenomeno', e:'🌠', coste:3, d:'1 de daño a cada planeta rival y 2 a su estrella.'},
  'Eclipse':           {tipo:'fenomeno', e:'🌑', coste:5, d:'Ningún planeta rival puede atacar en su próximo turno.'},
  'Viento Solar':      {tipo:'fenomeno', e:'🌬️', coste:1, d:'Ganas 2 de energía este turno.'},
  'Canto de la Ballena':{tipo:'fenomeno', e:'🐋', coste:4, d:'Tu estrella recupera 6 de vida y tus planetas ganan +1⚔ +1♥.'},
  'Tormenta Solar':    {tipo:'fenomeno', e:'🌞', coste:3, d:'2 de daño a todos los planetas rivales.'},
  'Nebulosa':          {tipo:'fenomeno', e:'🌫️', coste:2, d:'Tu estrella recupera 5 de vida.'},
  'Aurora Cósmica':    {tipo:'fenomeno', e:'🌌', coste:2, d:'Tus planetas ganan +1 de ataque.'},
  'Agujero Negro':     {tipo:'fenomeno', e:'⚫', coste:6, d:'Destruye un planeta rival.'},
  'Supernova':         {tipo:'fenomeno', e:'💥', coste:7, d:'3 de daño a todo lo del rival, incluida su estrella.'},
  'Púlsar':            {tipo:'fenomeno', e:'💫', coste:3, d:'Un planeta rival no puede atacar en su próximo turno.'},
  /* cartas básicas (todos las tienen, sin límite) */
  'Planeta Rocoso':    {tipo:'planeta', e:'🪨', elem:'roca', coste:1, atk:1, vida:2, basica:true},
  'Planeta Volcánico': {tipo:'planeta', e:'🌋', elem:'fuego', coste:2, atk:2, vida:2, basica:true},
  'Planeta Helado':    {tipo:'planeta', e:'❄️', elem:'hielo', coste:2, atk:1, vida:3, basica:true},
  'Planeta Oceánico':  {tipo:'planeta', e:'🌊', elem:'agua', coste:3, atk:2, vida:4, basica:true},
  'Planeta Vivo':      {tipo:'planeta', e:'🌿', elem:'vida', coste:3, atk:2, vida:3, crece:true, d:'Gana +1/+1 al empezar cada uno de tus turnos.', basica:true},
  'Gigante Gaseoso':   {tipo:'planeta', e:'🌪️', elem:'gas', coste:4, atk:3, vida:6, basica:true},
  'Luna Gris':         {tipo:'luna', e:'🌑', coste:1, atk:1, vida:1, basica:true},
  'Asteroide':         {tipo:'golpe', e:'🪨', coste:1, dmg:1, basica:true},
  'Cometa':            {tipo:'golpe', e:'☄️', coste:2, dmg:2, basica:true},
};
const BASICAS = Object.keys(CARTAS).filter(k => CARTAS[k].basica);
/* Texto corto de lo que hace una carta */
function cartaTexto(n){
  const c = CARTAS[n]; if (!c) return '';
  if (c.tipo === 'planeta') return (ELEM[c.elem] || '') + ' ' + c.atk + '⚔ ' + c.vida + '♥' + (c.d ? ' · ' + c.d : '');
  if (c.tipo === 'luna') return 'Luna: +' + c.atk + '⚔ +' + c.vida + '♥ a un planeta tuyo' + (c.d ? ' · ' + c.d : '');
  if (c.tipo === 'golpe') return c.dmg + ' de daño a un planeta o a la estrella';
  if (c.tipo === 'estrella') return c.vida + '♥ · ' + c.d;
  return c.d;
}

/* ================== MEJORAR CARTAS ==================
   Cada carta tuya puede subir a nivel 2 y 3 con recursos del Sistema Solar.
   Más nivel = más fuerte en el Versus y más producción en cada órbita. */
const NIVEL_MAX = 3;
const COSTO_MEJORA = {
  estrella:{'Energía':10, 'Polvo estelar':3},
  planeta:{Metal:6, 'Energía':3},
  luna:{Hielo:5, Cristal:2},
  golpe:{Metal:4, Cristal:2},
  fenomeno:{'Polvo estelar':2, 'Energía':5},
  campo:{'Polvo estelar':2, Cristal:3},
};
function nivel(n, niv){ return ((niv || (save && save.niveles) || {})[n]) || 1; }
function costoMejora(n){
  const c = CARTAS[n], lv = nivel(n); if (!c || c.basica || c.token || !COSTO_MEJORA[c.tipo] || lv >= NIVEL_MAX) return null;
  return Object.fromEntries(Object.entries(COSTO_MEJORA[c.tipo]).map(([k, v]) => [k, v * lv]));
}
function estrellasNivel(lv){ return '★'.repeat(lv) + '☆'.repeat(NIVEL_MAX - lv); }
function cartaTextoNivel(n, lv){
  const c = CARTAS[n], p = lv - 1; if (!c) return '';
  if (c.tipo === 'planeta') return (ELEM[c.elem] || '') + ' ' + (c.atk + p) + '⚔ ' + (c.vida + p) + '♥' + (c.d ? ' · ' + c.d : '');
  if (c.tipo === 'luna') return 'Luna: +' + (c.atk + (c.atk ? p : 0)) + '⚔ +' + (c.vida + p) + '♥ a un planeta tuyo' + (c.d ? ' · ' + c.d : '');
  if (c.tipo === 'golpe') return (c.dmg + p) + ' de daño a un planeta o a la estrella' + (c.d ? ' · ' + c.d : '');
  if (c.tipo === 'estrella') return (c.vida + 5 * p) + '♥ · ' + c.d;
  return c.d + (p ? ' (nivel ' + lv + ': más fuerte)' : '');
}
