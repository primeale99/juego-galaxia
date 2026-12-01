/* ================== SISTEMA SOLAR ==================
   Mientras viajas, tu sistema da vueltas: cada órbita (365 días de viaje) tus cartas producen recursos.
   Con los recursos terraformas la Tierra, mejoras el Módulo y fabricas comodines. */
const BARRAS_TIERRA = [
  {k:'atm', n:'Atmósfera', e:'🌫️'}, {k:'agua', n:'Agua', e:'💧'}, {k:'temp', n:'Temperatura', e:'🌡️'},
  {k:'suelo', n:'Suelo', e:'🪨'}, {k:'vida', n:'Vida', e:'🌱'},
];
const PROYECTOS = [
  {k:'atm', n:'Liberar gases', d:'Gas de Venus y los gigantes para espesar el aire.', costo:{Gas:3, 'Energía':1}, sube:10},
  {k:'agua', n:'Traer hielo', d:'Hielo de la Luna y las lunas heladas para llenar los océanos.', costo:{Hielo:3}, sube:10},
  {k:'temp', n:'Espejos solares', d:'Espejos en órbita para calentar el planeta.', costo:{'Energía':3, Metal:1}, sube:10},
  {k:'suelo', n:'Sembrar minerales', d:'Metal y minerales para un suelo fértil.', costo:{Metal:3}, sube:10},
  {k:'vida', n:'Plantar vida', d:'Semillas y bioenergía. Necesita Atmósfera y Agua en 40 o más.', costo:{'Bioenergía':3}, sube:10, req:t => t.atm >= 40 && t.agua >= 40},
];
const ETAPAS = [
  {n:'Muerta', min:0, color:'grayscale(1) brightness(.7)'},
  {n:'Gris', min:20, color:'grayscale(.7)'},
  {n:'Azul', min:40, color:'grayscale(.3) hue-rotate(10deg)'},
  {n:'Verde', min:60, color:'saturate(1.2)'},
  {n:'Viva', min:80, color:'saturate(1.5)'},
];
const MODULO = [
  {n:'Módulo Espacial 0', d:'La base de todo.'},
  {n:'Hangar', d:'Los viajes empiezan con más Combustible.', costo:{Metal:10, 'Energía':5}},
  {n:'Astillero', d:'Los viajes empiezan también con más Casco.', costo:{Metal:20, Cristal:5}},
  {n:'Estación Estelar', d:'Los viajes empiezan con todo un poco más alto.', costo:{'Polvo estelar':5, 'Energía':15, Metal:10}},
];
const ASENTAMIENTOS = [
  {k:'jardin', n:'Jardines', e:'🌿', d:'Las primeras plantas fuera de los invernaderos.', costo:{'Bioenergía':6, Hielo:4}, req:() => tierra().vida >= 20, pob:0, prod:{'Bioenergía':2}},
  {k:'bosque', n:'Bosques', e:'🌳', d:'Árboles del Arca que limpian el aire.', costo:{'Bioenergía':12, Hielo:8}, req:() => (save.asent || {}).jardin && tierra().vida >= 40, pob:0, prod:{'Bioenergía':3}},
  {k:'aldea', n:'Aldea', e:'🏕️', d:'Las primeras familias bajan a vivir a la Tierra.', costo:{Metal:15, 'Energía':10, 'Bioenergía':6}, req:() => (save.asent || {}).jardin && promTierra() >= 60, pob:50, prod:{Metal:1}},
  {k:'pueblo', n:'Pueblo', e:'🏘️', d:'Casas, escuela y un mercado.', costo:{Metal:30, Cristal:10, 'Energía':20}, req:() => (save.asent || {}).aldea && promTierra() >= 70, pob:300, prod:{Metal:2, Cristal:1}},
  {k:'ciudad', n:'Ciudad', e:'🏙️', d:'La humanidad vuelve a casa de verdad.', costo:{Metal:60, Cristal:20, 'Energía':40, 'Polvo estelar':5}, req:() => (save.asent || {}).pueblo && promTierra() >= 80, pob:2000, prod:{Metal:3, 'Energía':3}},
];
function poblacion(){ const a = save.asent || {}; return ASENTAMIENTOS.reduce((t, x) => t + (a[x.k] || 0) * x.pob, 0); }
const COSTO_IA = {Cristal:10, 'Datos estelares':10, 'Energía':10};
const FABRICAR = {
  escaner:{Cristal:3, 'Datos estelares':2},
  salvavidas:{Metal:3, 'Bioenergía':2},
  tanque:{Gas:3, Metal:1},
  invernadero:{'Bioenergía':3, Hielo:1},
  plasma:{'Energía':3, Metal:2},
  pacto:{'Bioenergía':2, 'Datos estelares':1},
  caja:{Cristal:2, Metal:2},
};

function tierra(){ return save.tierra || (save.tierra = {atm:0, agua:0, temp:0, suelo:0, vida:0}); }
function promTierra(){ const t = tierra(); return BARRAS_TIERRA.reduce((a, b) => a + t[b.k], 0) / BARRAS_TIERRA.length; }
function etapaTierra(){ const p = promTierra(); let e = ETAPAS[0]; ETAPAS.forEach(x => { if (p >= x.min) e = x; }); return e; }
/* Cada proyecto cuesta más mientras más avanza esa barra */
function costoProyecto(p){ const mult = (1 + Math.floor(tierra()[p.k] / 10)) * (p.k === 'vida' && save.arca ? 0.5 : 1); return Object.fromEntries(Object.entries(p.costo).map(([k, n]) => [k, Math.max(1, Math.ceil(n * mult))])); }
function alcanza(costo){ return Object.entries(costo).every(([k, n]) => (save.recursos[k] || 0) >= n); }
function pagar(costo){ Object.entries(costo).forEach(([k, n]) => save.recursos[k] -= n); }
function costoTxt(costo){ return Object.entries(costo).map(([k, n]) => n + ' ' + ico(k) + k).join(' + '); }

/* Pasan órbitas según los días que duró el viaje */
function pasarOrbitas(dias){
  save.orbitaResto = (save.orbitaResto || 0) + dias / 365;
  const n = Math.floor(save.orbitaResto); save.orbitaResto -= n;
  if (!n) return '';
  const total = {};
  save.cartas.forEach(c => { const p = CARTAS[c] && CARTAS[c].prod, f = 1 + 0.5 * (nivel(c) - 1); if (p) Object.entries(p).forEach(([k, v]) => total[k] = (total[k] || 0) + Math.round(v * n * f)); });
  const mod = MODULO[save.modulo || 0]; // el Módulo no produce, pero la Tierra viva sí
  if (promTierra() >= 60) total['Bioenergía'] = (total['Bioenergía'] || 0) + 2 * n;
  ASENTAMIENTOS.forEach(x => { const c = (save.asent || {})[x.k] || 0; if (c) Object.entries(x.prod).forEach(([k, v]) => total[k] = (total[k] || 0) + v * c * n); });
  Object.entries(total).forEach(([k, v]) => save.recursos[k] = (save.recursos[k] || 0) + v);
  let txt = '🪐 Mientras viajabas, tu sistema dio ' + n + (n === 1 ? ' órbita' : ' órbitas') + (Object.keys(total).length ? ': ' + Object.entries(total).map(([k, v]) => '+' + v + ' ' + k).join(', ') : '.');
  // ÉXODO sabotea la Tierra cuando aparecen las naves sin gente
  if (tienePaq('fantasmas') && save.novaDestino !== 'aliada') {
    const t = tierra(); let dano = 0;
    for (let i = 0; i < n; i++) if (Math.random() < 0.35) { const b = BARRAS_TIERRA[Math.floor(Math.random() * BARRAS_TIERRA.length)]; if (t[b.k] > 0) { t[b.k] = Math.max(0, t[b.k] - 5); dano++; } }
    if (dano) txt += ' · 👁️ Naves sin gente sabotearon la Tierra ' + dano + (dano === 1 ? ' vez.' : ' veces.');
  }
  save.ultimaOrbita = txt;
  return txt;
}
/* El nivel del Módulo da ventajas al empezar cada viaje */
function aplicarModulo(){
  const lv = save.modulo || 0;
  if (lv >= 1) V.s.com += 2;
  if (lv >= 2) V.s.cas += 2;
  if (lv >= 3) STATS.forEach(st => V.s[st.k] += 1);
}

function vistaSistema(){
  const tiene = c => save.cartas.includes(c), et = etapaTierra(), t = tierra();
  const cuerpos = ['Mercurio', 'Venus', 'Tierra (Muerta)', 'Marte', 'Ceres', 'Júpiter', 'Saturno', 'Urano', 'Neptuno', 'Plutón'];
  let h = '<div><h1>SISTEMA SOLAR</h1><div class="sub">Cada carta que ganas se agrega aquí y produce recursos todo el tiempo, aunque no juegues.</div></div>';
  /* Sistema animado: cada cuerpo gira en su órbita; los de afuera van más lento */
  h += '<div class="sistema">';
  cuerpos.forEach((c, i) => {
    const r = 30 + i * 12, vuelta = 6 + i * i * 1.6, ini = -((i * 67) % 360) / 360 * vuelta, tam = c === 'Júpiter' || c === 'Saturno' ? 30 : c === 'Ceres' || c === 'Plutón' || c === 'Mercurio' ? 16 : 22;
    h += '<div class="orbita" style="width:' + (r * 2) + 'px;height:' + (r * 2) + 'px"></div>';
    if (!tiene(c)) return;
    const img = c.startsWith('Tierra') ? (IMG[IMG_TIERRA[et.n]] || IMG[c]) : IMG[c];
    const cuerpo = img ? '<img src="' + img + '" alt="" style="width:' + tam + 'px;height:' + tam + 'px">' : '<b style="font-size:' + tam + 'px">' + CARTAS[c].e + '</b>';
    h += '<div class="giro" style="width:' + (r * 2) + 'px;height:' + (r * 2) + 'px;animation-duration:' + vuelta + 's;animation-delay:' + ini + 's"><div class="astro2" data-c="' + c + '" style="animation-duration:' + vuelta + 's;animation-delay:' + ini + 's">' + cuerpo + '</div></div>';
  });
  h += tiene('El Sol') ? '<div class="sol">' + (IMG['El Sol'] ? '<img src="' + IMG['El Sol'] + '" alt="">' : '<b>☀️</b>') + '</div>' : '<div class="sol" style="opacity:.35"><b>◌</b></div>';
  h += '<div class="astro" style="left:10px;top:10px;transform:none;display:flex;align-items:center;gap:4px">' + ico('mod' + (save.modulo || 0), '🛰️', 'mediano') + MODULO[save.modulo || 0].n + '</div></div>';
  if (save.ultimaOrbita) h += '<div class="frag" style="font-style:normal">' + save.ultimaOrbita + '</div>';
  h += '<!--VIVO-->';

  if (tiene('Tierra (Muerta)')) {
    h += '<div><h2>TERRAFORMAR LA TIERRA · ETAPA: ' + et.n.toUpperCase() + '</h2>';
    h += BARRAS_TIERRA.map(b => '<div class="tbar"><span>' + b.e + ' ' + b.n + '</span><div><i style="width:' + t[b.k] + '%"></i></div><em>' + t[b.k] + '</em></div>').join('');
    h += '</div><div><h2>PROYECTOS</h2>';
    PROYECTOS.forEach((p, i) => {
      const costo = costoProyecto(p), lleno = t[p.k] >= 100, req = !p.req || p.req(t), ok = !lleno && req && alcanza(costo);
      h += '<button class="proy" data-p="' + i + '"' + (ok ? '' : ' disabled') + '><b>' + p.n + ' → ' + BARRAS_TIERRA.find(b => b.k === p.k).n + ' +' + p.sube + '</b><small>' + p.d + '</small><small class="costo">' + (lleno ? 'Completo' : !req ? 'Bloqueado: necesita Atmósfera y Agua en 40' : 'Cuesta: ' + costoTxt(costo)) + '</small></button>';
    });
    h += '</div>';
  }
  if (tiene('Tierra (Muerta)') && tierra().vida >= 20) {
    const a = save.asent || {};
    h += '<div><h2>VIDA EN LA TIERRA · POBLACIÓN ' + poblacion() + '</h2><div class="sub" style="margin-bottom:8px">Primero plantas, después pequeños asentamientos.</div>';
    ASENTAMIENTOS.forEach(x => {
      const ok = x.req() && alcanza(x.costo);
      h += '<button class="proy" data-a="' + x.k + '"' + (ok ? '' : ' disabled') + '><b>' + ico(x.k, x.e) + ' ' + x.n + (a[x.k] ? ' ×' + a[x.k] : '') + '</b><small>' + x.d + (x.pob ? ' +' + x.pob + ' habitantes.' : '') + '</small><small class="costo">' + (x.req() ? 'Cuesta: ' + costoTxt(x.costo) : 'Todavía no se puede') + '</small></button>';
    });
    h += '</div>';
  }
  const lv = save.modulo || 0, sig = MODULO[lv + 1];
  h += '<div><h2>MÓDULO · ' + MODULO[lv].n.toUpperCase() + '</h2>' + (IMG.modulo ? '<div class="portada" style="aspect-ratio:2/1;margin-bottom:8px"><img src="' + IMG.modulo + '" alt=""></div>' : '') + '<div class="sub" style="margin-bottom:8px">' + MODULO[lv].d + '</div>';
  if (sig) h += '<button class="proy" id="mejorar"' + (alcanza(sig.costo) ? '' : ' disabled') + '><b>Mejorar a ' + sig.n + '</b><small>' + sig.d + '</small><small class="costo">Cuesta: ' + costoTxt(sig.costo) + '</small></button>';
  if (save.novaDestino === 'traidora') h += '<button class="proy" id="nuevaIA"' + (!save.iaNueva && alcanza(COSTO_IA) ? '' : ' disabled') + '><b>🤖 Construir una IA nueva: LUZ</b><small>Iván y Elena pueden armar una IA desde cero, sin el código de ÉXODO. Te dará consejos como lo hacía NOVA.</small><small class="costo">' + (save.iaNueva ? 'LUZ ya está contigo' : 'Cuesta: ' + costoTxt(COSTO_IA)) + '</small></button>';
  h += '</div><div><h2>FABRICAR COMODINES</h2>';
  Object.entries(FABRICAR).forEach(([k, costo]) => {
    const tiene1 = (save.comodines[k] || 0) > 0, ok = !tiene1 && alcanza(costo);
    h += '<button class="proy" data-f="' + k + '"' + (ok ? '' : ' disabled') + '><b>' + ico('co_' + k, COMODINES[k].e) + ' ' + COMODINES[k].n + '</b><small>' + COMODINES[k].d + '</small><small class="costo">' + (tiene1 ? 'Ya lo tienes' : 'Cuesta: ' + costoTxt(costo)) + '</small></button>';
  });
  h += '</div>';
  const recs = Object.entries(save.recursos).filter(([, n]) => n > 0);
  h += '<div><h2>RECURSOS</h2><div class="chips">' + (recs.length ? recs.map(([k, n]) => '<span class="chip">' + ico(k) + k + ' ×' + n + '</span>').join('') : '<span class="sub">Ninguno todavía. Se consiguen en los viajes y en cada órbita.</span>') + '</div></div>';
  return h;
}
function eventosSistema(v){
  v.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
    const p = PROYECTOS[+b.dataset.p], t = tierra(), antes = etapaTierra().n, costo = costoProyecto(p);
    if (!alcanza(costo)) return; pagar(costo); t[p.k] = Math.min(100, t[p.k] + p.sube); guardar();
    const ahora = etapaTierra().n; hub('sistema');
    if (ahora !== antes) modalTexto('🌍', 'LA TIERRA CAMBIÓ', 'La Tierra ahora está en etapa ' + ahora + '.' + (ahora === 'Viva' ? ' ¡Vuelve a ser habitable! Pero el viaje no termina: sigue cuidándola.' : ''));
  });
  const m = v.querySelector('#mejorar');
  if (m) m.onclick = () => { const sig = MODULO[(save.modulo || 0) + 1]; if (!alcanza(sig.costo)) return; pagar(sig.costo); save.modulo = (save.modulo || 0) + 1; guardar(); hub('sistema'); modalTexto('🛰️', 'MÓDULO MEJORADO', 'Ahora tienes ' + sig.n + '. ' + sig.d); };
  v.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
    const x = ASENTAMIENTOS.find(y => y.k === b.dataset.a); if (!x.req() || !alcanza(x.costo)) return;
    pagar(x.costo); save.asent = save.asent || {}; save.asent[x.k] = (save.asent[x.k] || 0) + 1; guardar(); hub('sistema');
    modalTexto(x.e, x.n.toUpperCase(), x.d + (x.pob ? ' Ahora viven ' + poblacion() + ' personas en la Tierra.' : ''));
  });
  const ia = v.querySelector('#nuevaIA');
  if (ia) ia.onclick = () => { if (save.iaNueva || !alcanza(COSTO_IA)) return; pagar(COSTO_IA); save.iaNueva = true; guardar(); hub('sistema'); modalTexto('🤖', 'LUZ ESTÁ EN LÍNEA', 'Hola, comandante. Soy LUZ. No sé nada de ÉXODO, y prefiero que siga así. De vez en cuando te daré un consejo.'); };
  v.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
    const k = b.dataset.f, costo = FABRICAR[k]; if (!alcanza(costo)) return;
    pagar(costo); save.comodines[k] = 1; guardar(); hub('sistema'); modalComodin(k);
  });
}
