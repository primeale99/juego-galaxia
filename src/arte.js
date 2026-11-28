/* ================== ARTE ==================
   Retratos de personajes al estilo Lapse (busto plano, sin rasgos) e ilustraciones de cartas, dibujados en SVG.
   Para usar una imagen propia: pon img:'https://…' en el personaje (PJ) o en la carta (CARTAS). */

/* Aspecto de cada personaje: piel, pelo, peinado, ropa, accesorio */
const ASPECTO = {
  tomas:   {piel:'#e8c4a0', pelo:'#5a4a3a', peinado:'corto', ropa:'#e9eef2', cuello:'#4f8f91', acc:'estetoscopio'},
  bruno:   {piel:'#c99a72', pelo:'#2a2a2a', peinado:'calvo', ropa:'#9a6c35', acc:'barba'},
  lira:    {piel:'#f2d4b6', pelo:'#7a3a8a', peinado:'coleta', ropa:'#5b4a7a', acc:'lentes'},
  ada:     {piel:'#8a5a3a', pelo:'#1a1a1a', peinado:'mono', ropa:'#6a2a2a', acc:'insignia'},
  kiro:    {piel:'#f0d0b0', pelo:'#1a1a1a', peinado:'raya', ropa:'#3a4a6a', cuello:'#e9eef2', acc:'corbata'},
  ivan:    {piel:'#e8c4a0', pelo:'#c9a227', peinado:'rizado', ropa:'#4a4a3a', acc:'auricular'},
  nico:    {piel:'#d4a878', pelo:'#4a2a1a', peinado:'corto', ropa:'#3a6a4a', acc:'gafasPiloto'},
  mara:    {piel:'#f2d4b6', pelo:'#2a3a5a', peinado:'largo', ropa:'#3f6e9a', acc:'pendiente'},
  rosa:    {piel:'#e0b08a', pelo:'#8a3a2a', peinado:'mono', ropa:'#f0ebe3', cuello:'#b97440', acc:'pañuelo'},
  elena:   {piel:'#f2d4b6', pelo:'#d4c4a0', peinado:'coleta', ropa:'#e9eef2', cuello:'#3f8f7a', acc:'lentes'},
  sora:    {piel:'#f0d0b0', pelo:'#e0a030', peinado:'largo', ropa:'#c7932b', acc:'visor'},
  amara:   {piel:'#6a4a3a', pelo:'#e9e9e9', peinado:'mono', ropa:'#5a6a8a', acc:'insignia'},
  kael:    {piel:'#d4a878', pelo:'#8a8a8a', peinado:'rapado', ropa:'#5a2a2a', acc:'gorraMilitar'},
  dusty:   {piel:'#c99a72', pelo:'#a05a2a', peinado:'coleta', ropa:'#7a6a3a', acc:'casco'},
  ilse:    {piel:'#f2d4b6', pelo:'#e9d48a', peinado:'corto', ropa:'#8f6a3f', acc:'insignia'},
  rook:    {piel:'#e0c0a0', pelo:'#1a1a1a', peinado:'cresta', ropa:'#2e2e3a', acc:'cicatriz'},
  oren:    {piel:'#d4a878', pelo:'#3a2a1a', peinado:'largo', ropa:'#6b4a2e', acc:'capucha'},
  garra:   {piel:'#c99a72', pelo:'#2a1a1a', peinado:'largo', ropa:'#3a3a3a', acc:'parche'},
  lupe:    {piel:'#a07050', pelo:'#1a1a1a', peinado:'trenza', ropa:'#5a3a3a', acc:'pañuelo'},
  vex:     {piel:'#e8c4a0', pelo:'#7a1a1a', peinado:'rapado', ropa:'#2a2a2a', acc:'visor'},
  yun:     {piel:'#f0d4b0', pelo:'#1a1a1a', peinado:'mono', ropa:'#5f7f45', acc:'lentes'},
  tavi:    {piel:'#c99a72', pelo:'#e9e9e9', peinado:'calvo', ropa:'#3a5a7a', acc:'barba'},
  ines:    {piel:'#e0b08a', pelo:'#6a5a3a', peinado:'trenza', ropa:'#6a7a3a', acc:'sombrero'},
  sato:    {piel:'#f0d0b0', pelo:'#3a3a3a', peinado:'raya', ropa:'#e9eef2', cuello:'#5a5a6a', acc:'lentes'},
  pip:     {piel:'#f2d4b6', pelo:'#c97a2a', peinado:'rizado', ropa:'#7a5a3a', acc:null, nino:true},
  agente:  {piel:'#e8c4a0', pelo:'#1a1a1a', peinado:'raya', ropa:'#1a1a1a', cuello:'#e9eef2', acc:'gafasNegras'},
  zed:     {piel:'#a07050', pelo:'#e0e040', peinado:'cresta', ropa:'#7a3f6e', acc:'gafasPiloto'},
  patrulla:{piel:'#d4a878', pelo:'#3a3a3a', peinado:'rapado', ropa:'#4a5680', acc:'gorraMilitar'},
  contra:  {piel:'#e0c0a0', pelo:'#3a3a3a', peinado:'corto', ropa:'#3a3a3a', acc:'gafasNegras'},
  colonos: {piel:'#c99a72', pelo:'#5a4a3a', peinado:'largo', ropa:'#5a6e3f', acc:'pañuelo'},
  medica:  {piel:'#f0d0b0', pelo:'#8a5a3a', peinado:'mono', ropa:'#e9eef2', cuello:'#c0504d', acc:'estetoscopio'},
  carguero:{piel:'#d4a878', pelo:'#5a4a3a', peinado:'calvo', ropa:'#6e6255', acc:'barba'},
};

function svgEnvoltura(cuerpo, fondo){
  return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">' +
    '<rect width="200" height="200" fill="' + (fondo || '#33291f') + '"/>' + cuerpo + '</svg>';
}
function oscurecer(hex, f){
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) * f, g = ((n >> 8) & 255) * f, b = (n & 255) * f;
  return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}

/* Busto humano: hombros, cuello, cabeza ovalada sin rasgos, peinado y accesorio */
function retratoHumano(a){
  const s = a.nino ? 0.85 : 1, cx = 100, hy = a.nino ? 92 : 82, hw = 34 * s, hh = 42 * s;
  const sombra = oscurecer(a.piel, 0.88), ropaO = oscurecer(a.ropa, 0.8);
  let h = '';
  // pelo de atrás (largo, trenza)
  if (a.peinado === 'largo') h += '<path d="M' + (cx - hw - 6) + ' ' + (hy - 10) + ' Q' + cx + ' ' + (hy - hh - 22) + ' ' + (cx + hw + 6) + ' ' + (hy - 10) + ' L' + (cx + hw + 10) + ' ' + (hy + 56) + ' L' + (cx - hw - 10) + ' ' + (hy + 56) + 'Z" fill="' + a.pelo + '"/>';
  if (a.peinado === 'trenza') h += '<rect x="' + (cx + hw - 4) + '" y="' + hy + '" width="12" height="70" rx="6" fill="' + a.pelo + '"/>';
  // hombros y ropa
  h += '<path d="M30 200 Q32 ' + (hy + 70) + ' ' + (cx - 38) + ' ' + (hy + 62) + ' L' + (cx + 38) + ' ' + (hy + 62) + ' Q168 ' + (hy + 70) + ' 170 200Z" fill="' + a.ropa + '"/>';
  h += '<path d="M' + (cx - 38) + ' ' + (hy + 62) + ' L' + cx + ' ' + (hy + 96) + ' L' + (cx + 38) + ' ' + (hy + 62) + 'Z" fill="' + (a.cuello || ropaO) + '"/>';
  // cuello
  h += '<rect x="' + (cx - 13) + '" y="' + (hy + 26) + '" width="26" height="38" fill="' + sombra + '"/>';
  // cabeza
  h += '<ellipse cx="' + cx + '" cy="' + hy + '" rx="' + hw + '" ry="' + hh + '" fill="' + a.piel + '"/>';
  h += '<path d="M' + (cx - 14) + ' ' + (hy + hh - 6) + ' Q' + cx + ' ' + (hy + hh + 2) + ' ' + (cx + 14) + ' ' + (hy + hh - 6) + '" stroke="' + sombra + '" stroke-width="2" fill="none"/>';
  // peinado
  const top = hy - hh;
  if (a.peinado === 'corto' || a.peinado === 'largo') h += '<path d="M' + (cx - hw - 2) + ' ' + (hy - 4) + ' Q' + (cx - hw) + ' ' + (top - 8) + ' ' + cx + ' ' + (top - 6) + ' Q' + (cx + hw) + ' ' + (top - 8) + ' ' + (cx + hw + 2) + ' ' + (hy - 4) + ' Q' + cx + ' ' + (top + 14) + ' ' + (cx - hw - 2) + ' ' + (hy - 4) + 'Z" fill="' + a.pelo + '"/>';
  if (a.peinado === 'raya') h += '<path d="M' + (cx - hw - 1) + ' ' + (hy - 2) + ' Q' + (cx - hw) + ' ' + (top - 6) + ' ' + (cx + 4) + ' ' + (top - 5) + ' Q' + (cx + hw + 2) + ' ' + (top - 2) + ' ' + (cx + hw + 1) + ' ' + (hy - 6) + ' L' + (cx - 6) + ' ' + (top + 12) + 'Z" fill="' + a.pelo + '"/>';
  if (a.peinado === 'mono' || a.peinado === 'coleta' || a.peinado === 'trenza') {
    h += '<path d="M' + (cx - hw - 1) + ' ' + (hy - 2) + ' Q' + (cx - hw) + ' ' + (top - 6) + ' ' + cx + ' ' + (top - 5) + ' Q' + (cx + hw) + ' ' + (top - 6) + ' ' + (cx + hw + 1) + ' ' + (hy - 2) + ' Q' + cx + ' ' + (top + 10) + ' ' + (cx - hw - 1) + ' ' + (hy - 2) + 'Z" fill="' + a.pelo + '"/>';
    if (a.peinado === 'mono') h += '<circle cx="' + cx + '" cy="' + (top - 10) + '" r="15" fill="' + a.pelo + '"/>';
    if (a.peinado === 'coleta') h += '<path d="M' + (cx + hw - 6) + ' ' + (top + 6) + ' Q' + (cx + hw + 26) + ' ' + (top + 10) + ' ' + (cx + hw + 14) + ' ' + (hy + 30) + ' Q' + (cx + hw + 6) + ' ' + (top + 30) + ' ' + (cx + hw - 6) + ' ' + (top + 6) + 'Z" fill="' + a.pelo + '"/>';
  }
  if (a.peinado === 'rizado') for (let i = -3; i <= 3; i++) h += '<circle cx="' + (cx + i * 10) + '" cy="' + (top + 4 - (3 - Math.abs(i)) * 3) + '" r="12" fill="' + a.pelo + '"/>';
  if (a.peinado === 'cresta') h += '<path d="M' + (cx - 8) + ' ' + (top + 4) + ' L' + cx + ' ' + (top - 26) + ' L' + (cx + 8) + ' ' + (top + 4) + 'Z" fill="' + a.pelo + '"/>';
  if (a.peinado === 'rapado') h += '<path d="M' + (cx - hw) + ' ' + (hy - 6) + ' Q' + cx + ' ' + (top - 6) + ' ' + (cx + hw) + ' ' + (hy - 6) + ' Q' + cx + ' ' + (top + 6) + ' ' + (cx - hw) + ' ' + (hy - 6) + 'Z" fill="' + a.pelo + '" opacity=".55"/>';
  // accesorios
  const ojo = hy - 4;
  switch (a.acc) {
    case 'lentes': h += '<g fill="none" stroke="#1a1a1a" stroke-width="3"><circle cx="' + (cx - 13) + '" cy="' + ojo + '" r="9"/><circle cx="' + (cx + 13) + '" cy="' + ojo + '" r="9"/><path d="M' + (cx - 4) + ' ' + ojo + ' L' + (cx + 4) + ' ' + ojo + '"/></g>'; break;
    case 'gafasNegras': h += '<rect x="' + (cx - 26) + '" y="' + (ojo - 7) + '" width="52" height="13" rx="5" fill="#111"/>'; break;
    case 'gafasPiloto': h += '<rect x="' + (cx - hw) + '" y="' + (top + 8) + '" width="' + (hw * 2) + '" height="14" rx="7" fill="#6a5a3a"/><circle cx="' + (cx - 12) + '" cy="' + (top + 15) + '" r="7" fill="#7fd1c7"/><circle cx="' + (cx + 12) + '" cy="' + (top + 15) + '" r="7" fill="#7fd1c7"/>'; break;
    case 'visor': h += '<rect x="' + (cx - hw - 2) + '" y="' + (ojo - 8) + '" width="' + (hw * 2 + 4) + '" height="14" rx="4" fill="#e07b6a" opacity=".85"/>'; break;
    case 'barba': h += '<path d="M' + (cx - hw + 4) + ' ' + (hy + 6) + ' Q' + cx + ' ' + (hy + hh + 16) + ' ' + (cx + hw - 4) + ' ' + (hy + 6) + ' Q' + cx + ' ' + (hy + 20) + ' ' + (cx - hw + 4) + ' ' + (hy + 6) + 'Z" fill="' + a.pelo + '"/>'; break;
    case 'parche': h += '<path d="M' + (cx - hw) + ' ' + (ojo - 14) + ' L' + (cx + hw) + ' ' + (ojo + 4) + '" stroke="#111" stroke-width="3"/><circle cx="' + (cx - 12) + '" cy="' + ojo + '" r="8" fill="#111"/><path d="M' + (cx - hw + 4) + ' ' + (hy + 8) + ' Q' + cx + ' ' + (hy + hh + 14) + ' ' + (cx + hw - 4) + ' ' + (hy + 8) + ' Q' + cx + ' ' + (hy + 22) + ' ' + (cx - hw + 4) + ' ' + (hy + 8) + 'Z" fill="' + a.pelo + '"/>'; break;
    case 'cicatriz': h += '<path d="M' + (cx + 10) + ' ' + (ojo - 14) + ' L' + (cx + 20) + ' ' + (ojo + 12) + '" stroke="' + oscurecer(a.piel, 0.6) + '" stroke-width="3"/>'; break;
    case 'gorraMilitar': h += '<path d="M' + (cx - hw - 4) + ' ' + (top + 14) + ' Q' + cx + ' ' + (top - 18) + ' ' + (cx + hw + 4) + ' ' + (top + 14) + 'Z" fill="' + oscurecer(a.ropa, 0.7) + '"/><rect x="' + (cx - hw - 8) + '" y="' + (top + 12) + '" width="' + (hw * 2 + 16) + '" height="6" rx="3" fill="#111"/><circle cx="' + cx + '" cy="' + (top + 2) + '" r="4" fill="#c9a227"/>'; break;
    case 'casco': h += '<path d="M' + (cx - hw - 4) + ' ' + (hy - 2) + ' Q' + cx + ' ' + (top - 24) + ' ' + (cx + hw + 4) + ' ' + (hy - 2) + 'Z" fill="#e0b030"/><circle cx="' + cx + '" cy="' + (top + 2) + '" r="6" fill="#fff8c0"/>'; break;
    case 'sombrero': h += '<ellipse cx="' + cx + '" cy="' + (top + 8) + '" rx="' + (hw + 20) + '" ry="8" fill="#b08a4a"/><path d="M' + (cx - hw + 6) + ' ' + (top + 8) + ' Q' + cx + ' ' + (top - 28) + ' ' + (cx + hw - 6) + ' ' + (top + 8) + 'Z" fill="#b08a4a"/>'; break;
    case 'capucha': h += '<path d="M' + (cx - hw - 12) + ' ' + (hy + 50) + ' Q' + (cx - hw - 16) + ' ' + (top - 20) + ' ' + cx + ' ' + (top - 18) + ' Q' + (cx + hw + 16) + ' ' + (top - 20) + ' ' + (cx + hw + 12) + ' ' + (hy + 50) + ' L' + (cx + hw - 2) + ' ' + (hy + 20) + ' Q' + cx + ' ' + (top - 2) + ' ' + (cx - hw + 2) + ' ' + (hy + 20) + 'Z" fill="' + oscurecer(a.ropa, 0.85) + '"/>'; break;
    case 'auricular': h += '<path d="M' + (cx - hw - 4) + ' ' + hy + ' Q' + cx + ' ' + (top - 16) + ' ' + (cx + hw + 4) + ' ' + hy + '" stroke="#222" stroke-width="5" fill="none"/><rect x="' + (cx - hw - 10) + '" y="' + (hy - 8) + '" width="10" height="18" rx="4" fill="#222"/><path d="M' + (cx - hw - 6) + ' ' + (hy + 8) + ' Q' + (cx - 20) + ' ' + (hy + 30) + ' ' + (cx - 8) + ' ' + (hy + 26) + '" stroke="#222" stroke-width="3" fill="none"/>'; break;
    case 'estetoscopio': h += '<path d="M' + (cx - 22) + ' ' + (hy + 62) + ' Q' + (cx - 24) + ' ' + (hy + 110) + ' ' + cx + ' ' + (hy + 112) + ' Q' + (cx + 24) + ' ' + (hy + 110) + ' ' + (cx + 22) + ' ' + (hy + 62) + '" stroke="#333" stroke-width="4" fill="none"/><circle cx="' + cx + '" cy="' + (hy + 114) + '" r="7" fill="#999"/>'; break;
    case 'corbata': h += '<path d="M' + (cx - 6) + ' ' + (hy + 64) + ' L' + (cx + 6) + ' ' + (hy + 64) + ' L' + (cx + 9) + ' ' + (hy + 110) + ' L' + cx + ' ' + (hy + 120) + ' L' + (cx - 9) + ' ' + (hy + 110) + 'Z" fill="#a83a3a"/>'; break;
    case 'insignia': h += '<path d="M' + (cx + 40) + ' ' + (hy + 88) + ' l6 12 l13 2 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -2Z" fill="#c9a227"/>'; break;
    case 'pendiente': h += '<circle cx="' + (cx - hw + 2) + '" cy="' + (hy + 16) + '" r="4" fill="#c9a227"/><circle cx="' + (cx + hw - 2) + '" cy="' + (hy + 16) + '" r="4" fill="#c9a227"/>'; break;
    case 'pañuelo': h += '<path d="M' + (cx - 30) + ' ' + (hy + 58) + ' Q' + cx + ' ' + (hy + 80) + ' ' + (cx + 30) + ' ' + (hy + 58) + ' L' + (cx + 10) + ' ' + (hy + 90) + ' L' + (cx - 10) + ' ' + (hy + 90) + 'Z" fill="' + (a.cuello || '#c0504d') + '"/>'; break;
  }
  return h;
}

/* Personajes que no son humanos */
const RETRATOS_ESPECIALES = {
  nova: () => '<rect x="45" y="40" width="110" height="90" rx="14" fill="#1d3a4a"/><rect x="55" y="50" width="90" height="70" rx="8" fill="#0d1d26"/><circle cx="100" cy="85" r="20" fill="#7fd1c7"/><circle cx="100" cy="85" r="9" fill="#e9fffb"/><rect x="85" y="130" width="30" height="20" fill="#2f6f8f"/><path d="M40 200 Q42 150 100 148 Q158 150 160 200Z" fill="#2f6f8f"/>',
  exodo: () => '<circle cx="100" cy="100" r="80" fill="#0d0d16"/><path d="M30 100 Q100 40 170 100 Q100 160 30 100Z" fill="#e9e4dc"/><circle cx="100" cy="100" r="28" fill="#c0504d"/><circle cx="100" cy="100" r="11" fill="#0d0d16"/>',
  xel: () => '<path d="M40 200 Q45 140 100 138 Q155 140 160 200Z" fill="#3a2a5a"/><ellipse cx="100" cy="85" rx="44" ry="58" fill="#8fd18a"/><ellipse cx="80" cy="85" rx="12" ry="20" fill="#111" transform="rotate(-20 80 85)"/><ellipse cx="120" cy="85" rx="12" ry="20" fill="#111" transform="rotate(20 120 85)"/><path d="M70 30 Q60 10 50 12 M130 30 Q140 10 150 12" stroke="#8fd18a" stroke-width="4" fill="none"/><circle cx="50" cy="12" r="5" fill="#c9a227"/><circle cx="150" cy="12" r="5" fill="#c9a227"/>',
  gato: () => '<path d="M50 200 Q50 120 100 118 Q150 120 150 200Z" fill="#c9a26a"/><ellipse cx="100" cy="95" rx="48" ry="40" fill="#c9a26a"/><path d="M58 80 L62 38 L88 62Z M142 80 L138 38 L112 62Z" fill="#c9a26a"/><path d="M66 70 L68 48 L82 62Z M134 70 L132 48 L118 62Z" fill="#e8a0a0"/><ellipse cx="82" cy="92" rx="7" ry="10" fill="#2a2a2a"/><ellipse cx="118" cy="92" rx="7" ry="10" fill="#2a2a2a"/><path d="M95 108 L105 108 L100 114Z" fill="#e8a0a0"/><path d="M60 108 L84 112 M60 118 L84 116 M140 108 L116 112 M140 118 L116 116" stroke="#5a4a3a" stroke-width="2"/>',
  ballena: () => '<rect width="200" height="200" fill="#0e1a2e"/><circle cx="40" cy="40" r="2" fill="#fff"/><circle cx="160" cy="30" r="1.5" fill="#fff"/><circle cx="170" cy="150" r="2" fill="#fff"/><path d="M20 110 Q60 60 130 80 Q170 90 175 115 Q170 140 120 140 Q60 145 20 110Z" fill="#3a6a9a"/><path d="M40 118 Q90 135 150 128" stroke="#9ac4e8" stroke-width="3" fill="none"/><path d="M175 115 L195 90 L190 118 L198 140Z" fill="#3a6a9a"/><circle cx="60" cy="100" r="4" fill="#e9fffb"/><circle cx="100" cy="70" r="3" fill="#7fd1c7" opacity=".7"/><circle cx="120" cy="60" r="2" fill="#7fd1c7" opacity=".6"/>',
  fantasma: () => '<rect width="200" height="200" fill="#111a1a"/><path d="M30 120 L100 60 L170 120 L150 140 L50 140Z" fill="#3a4a4a"/><rect x="85" y="90" width="30" height="16" fill="#c0504d" opacity=".8"/><path d="M50 140 L40 170 M150 140 L160 170" stroke="#3a4a4a" stroke-width="6"/>',
  grab: () => '<rect x="30" y="60" width="140" height="90" rx="10" fill="#2a2a2a"/><rect x="45" y="72" width="110" height="40" rx="6" fill="#d8cdb8"/><circle cx="75" cy="92" r="13" fill="#2a2a2a"/><circle cx="125" cy="92" r="13" fill="#2a2a2a"/><rect x="60" y="122" width="80" height="18" rx="3" fill="#444"/>',
  eco: () => '<path d="M60 30 L140 30 L140 40 Q140 95 102 100 Q140 105 140 160 L140 170 L60 170 L60 160 Q60 105 98 100 Q60 95 60 40Z" fill="none" stroke="#c9a227" stroke-width="6"/><path d="M75 50 L125 50 Q115 85 100 92 Q85 85 75 50Z M100 108 Q120 130 125 155 L75 155 Q80 130 100 108Z" fill="#e9d48a"/>',
};

const _retratoCache = {};
function retrato(k){
  const p = PJ[k] || {};
  if (p.img) return '<img src="' + p.img + '" alt="" style="width:100%;height:100%;object-fit:cover;display:block">';
  if (_retratoCache[k]) return _retratoCache[k];
  let r;
  if (RETRATOS_ESPECIALES[k]) r = svgEnvoltura(RETRATOS_ESPECIALES[k](), '#1d1b1a');
  else if (ASPECTO[k]) r = svgEnvoltura(retratoHumano(ASPECTO[k]), '#33291f');
  else r = svgEnvoltura('<circle cx="100" cy="100" r="60" fill="' + (p.c || '#555') + '"/><text x="100" y="122" font-size="60" text-anchor="middle">' + (p.e || '?') + '</text>');
  return (_retratoCache[k] = r);
}

/* ---------- Arte de las cartas ---------- */
const COLOR_ELEM = {fuego:['#f0a040', '#a83a1a'], agua:['#6ab0e0', '#1a4a8a'], hielo:['#e0f0ff', '#7aa0c0'], gas:['#e8c890', '#a0703a'], roca:['#b0a090', '#5a4a3a'], vida:['#8ad08a', '#2a6a3a']};
const COLOR_PLANETA = {
  'El Sol':['#fff3a0', '#f09020'], 'Tierra (Muerta)':['#9a9a9a', '#3a3a3a'], 'Mercurio':['#b8b0a8', '#5a524a'], 'Venus':['#f0d890', '#b07a2a'],
  'Marte':['#e07a4a', '#7a2a1a'], 'Ceres':['#c0c0c0', '#5a5a5a'], 'Júpiter':['#e8c8a0', '#a0603a'], 'Saturno':['#f0dca0', '#a08040'],
  'Urano':['#c0f0f0', '#5aa0b0'], 'Neptuno':['#6a9af0', '#1a3a9a'], 'Plutón':['#e8d8c8', '#8a7a6a'], 'Haumea':['#f0f0f0', '#9a9a9a'],
  'Makemake':['#d0a080', '#6a4a3a'], 'Eris':['#f0f0f0', '#a0a0b0'],
  'Luna':['#e0e0e0', '#6a6a6a'], 'Fobos':['#a08a70', '#4a3a2a'], 'Deimos':['#b09a80', '#5a4a3a'], 'Ío':['#f0e060', '#c07020'],
  'Europa':['#f8f0e0', '#b0a090'], 'Ganímedes':['#b0a898', '#4a4038'], 'Calisto':['#8a8070', '#2a2420'], 'Titán':['#f0b050', '#a06020'],
  'Encélado':['#ffffff', '#c0d8e8'], 'Miranda':['#c8c8c8', '#5a5a5a'], 'Tritón':['#f0d0d0', '#a08080'], 'Caronte':['#b0a8a0', '#4a4440'],
  'Luna Gris':['#c0c0c0', '#5a5a5a'],
};
const DETALLE_LUNA = {
  'Ío':'<circle cx="85" cy="90" r="7" fill="#a03010" opacity=".7"/><circle cx="115" cy="110" r="5" fill="#202020" opacity=".6"/><circle cx="100" cy="80" r="4" fill="#f08020"/>',
  'Europa':'<path d="M65 85 L135 115 M75 120 L130 80 M90 65 L110 135" stroke="#a06a40" stroke-width="2" opacity=".7"/>',
  'Titán':'<circle cx="100" cy="100" r="54" fill="none" stroke="#f8d090" stroke-width="8" opacity=".4"/>',
  'Encélado':'<path d="M80 130 L75 175 M100 136 L100 185 M120 130 L125 175" stroke="#e0f4ff" stroke-width="3" opacity=".7"/>',
};
function idSeguro(s){ return s.replace(/[^a-zA-Z0-9]/g, ''); }
function artePlaneta(n, c){
  const [cl, co] = COLOR_PLANETA[n] || COLOR_ELEM[c.elem] || ['#aaa', '#444'], id = 'g' + idSeguro(n);
  let h = '<defs><radialGradient id="' + id + '" cx="35%" cy="35%" r="75%"><stop offset="0" stop-color="' + cl + '"/><stop offset="1" stop-color="' + co + '"/></radialGradient></defs>';
  if (n === 'Fobos' || n === 'Deimos') return h + '<ellipse cx="100" cy="100" rx="52" ry="36" fill="url(#' + id + ')" transform="rotate(-20 100 100)"/><circle cx="85" cy="95" r="8" fill="' + co + '" opacity=".4"/><circle cx="118" cy="104" r="5" fill="' + co + '" opacity=".4"/>';
  const r = c.tipo === 'luna' ? 46 : (n === 'Júpiter' || n === 'Saturno') ? 66 : 58;
  if (n === 'Saturno' || n === 'Urano') h += '<ellipse cx="100" cy="100" rx="' + (r + 34) + '" ry="16" fill="none" stroke="' + cl + '" stroke-width="8" opacity=".7" transform="rotate(' + (n === 'Urano' ? 70 : -18) + ' 100 100)"/>';
  h += '<circle cx="100" cy="100" r="' + r + '" fill="url(#' + id + ')"/>';
  if (c.elem === 'gas' || n === 'Júpiter' || n === 'Saturno') for (let i = -2; i <= 2; i++) h += '<path d="M' + (100 - r * 0.95) + ' ' + (100 + i * r * 0.32) + ' Q100 ' + (100 + i * r * 0.32 + 8) + ' ' + (100 + r * 0.95) + ' ' + (100 + i * r * 0.32) + '" stroke="' + co + '" stroke-width="' + (6 - Math.abs(i)) + '" fill="none" opacity=".35"/>';
  if (n === 'Júpiter') h += '<ellipse cx="122" cy="118" rx="14" ry="8" fill="#b04a2a" opacity=".8"/>';
  if (DETALLE_LUNA[n]) h += DETALLE_LUNA[n];
  if ((c.elem === 'roca' || c.tipo === 'luna') && !['Europa', 'Encélado', 'Titán', 'Ío'].includes(n)) [[78, 82, 9], [118, 70, 6], [110, 118, 11], [80, 124, 5]].forEach(([x, y, cr]) => h += '<circle cx="' + (100 + (x - 100) * r / 58) + '" cy="' + (100 + (y - 100) * r / 58) + '" r="' + cr * r / 58 + '" fill="' + co + '" opacity=".35"/>');
  if (c.elem === 'hielo') h += '<path d="M' + (100 - r * 0.6) + ' ' + (100 - r * 0.75) + ' Q100 ' + (100 - r * 0.55) + ' ' + (100 + r * 0.6) + ' ' + (100 - r * 0.75) + '" stroke="#fff" stroke-width="10" fill="none" opacity=".6"/>';
  if (c.elem === 'agua' || c.elem === 'vida') h += '<path d="M70 85 Q85 70 95 88 Q105 105 88 115 Q70 112 70 85Z M115 110 Q130 100 135 118 Q125 132 112 124Z" fill="' + (c.elem === 'vida' ? '#3a8a3a' : '#2a6ab0') + '" opacity=".7"/>';
  if (c.elem === 'fuego') h += '<path d="M75 120 L90 105 L100 118 L115 98 L128 115" stroke="#ffde70" stroke-width="4" fill="none" opacity=".8"/>';
  return h;
}
function arteGolpe(n){
  const azul = n.includes('Hale') || n === 'Cometa';
  return '<path d="M150 50 Q90 80 40 160" stroke="' + (azul ? '#9ad0ff' : '#ffc070') + '" stroke-width="30" stroke-linecap="round" opacity=".25"/><path d="M150 50 Q95 82 55 145" stroke="' + (azul ? '#cfe8ff' : '#ffe0a0') + '" stroke-width="12" stroke-linecap="round" opacity=".5"/><circle cx="150" cy="50" r="' + (n.includes('Halley') ? 22 : 16) + '" fill="' + (n === 'Psique' ? '#8a8a9a' : '#b0a090') + '"/><circle cx="145" cy="45" r="5" fill="#fff" opacity=".6"/>';
}
const ARTE_FENOMENO = {
  'Tormenta Solar': '<circle cx="60" cy="60" r="40" fill="#ffd040"/><path d="M90 80 Q140 90 180 150 M80 95 Q120 120 150 180 M95 70 Q150 70 195 110" stroke="#ff9020" stroke-width="8" fill="none" opacity=".7"/>',
  'Nebulosa': '<circle cx="80" cy="90" r="60" fill="#c060c0" opacity=".35"/><circle cx="120" cy="110" r="55" fill="#4080e0" opacity=".35"/><circle cx="100" cy="80" r="35" fill="#f0a0e0" opacity=".4"/><circle cx="100" cy="100" r="4" fill="#fff"/>',
  'Aurora Cósmica': '<path d="M0 120 Q50 60 100 110 Q150 160 200 90 L200 140 Q150 200 100 150 Q50 100 0 160Z" fill="#40e0a0" opacity=".5"/><path d="M0 90 Q60 40 110 90 Q160 130 200 70" stroke="#a060f0" stroke-width="10" fill="none" opacity=".5"/>',
  'Agujero Negro': '<ellipse cx="100" cy="100" rx="85" ry="26" fill="none" stroke="#f0a040" stroke-width="10" opacity=".8"/><circle cx="100" cy="100" r="40" fill="#000"/><ellipse cx="100" cy="100" rx="85" ry="26" fill="none" stroke="#ffe0a0" stroke-width="3" stroke-dasharray="40 30"/>',
  'Supernova': '<circle cx="100" cy="100" r="80" fill="#f0a040" opacity=".25"/><circle cx="100" cy="100" r="50" fill="#ffd070" opacity=".5"/><circle cx="100" cy="100" r="22" fill="#fff"/><path d="M100 10 L106 90 L190 100 L106 110 L100 190 L94 110 L10 100 L94 90Z" fill="#fff" opacity=".8"/>',
  'Púlsar': '<circle cx="100" cy="100" r="16" fill="#e0f0ff"/><path d="M100 100 L60 0 L140 0Z M100 100 L60 200 L140 200Z" fill="#9ad0ff" opacity=".35"/><circle cx="100" cy="100" r="40" fill="none" stroke="#9ad0ff" stroke-width="2"/><circle cx="100" cy="100" r="65" fill="none" stroke="#9ad0ff" stroke-width="1.5" opacity=".6"/>',
  'Lluvia de Meteoros': [0, 1, 2, 3, 4].map(i => '<path d="M' + (180 - i * 30) + ' ' + (20 + i * 25) + ' L' + (120 - i * 30) + ' ' + (80 + i * 25) + '" stroke="#ffe0a0" stroke-width="' + (5 - i * 0.6) + '" stroke-linecap="round"/><circle cx="' + (180 - i * 30) + '" cy="' + (20 + i * 25) + '" r="5" fill="#fff"/>').join(''),
  'Eclipse': '<circle cx="100" cy="100" r="62" fill="#fff3a0"/><circle cx="100" cy="100" r="70" fill="none" stroke="#fff3a0" stroke-width="4" opacity=".5"/><circle cx="108" cy="96" r="58" fill="#0d0d16"/>',
  'Viento Solar': '<circle cx="35" cy="100" r="30" fill="#ffd040"/>' + [0, 1, 2, 3].map(i => '<path d="M70 ' + (60 + i * 27) + ' Q120 ' + (50 + i * 27) + ' 190 ' + (70 + i * 27) + '" stroke="#ffe8a0" stroke-width="4" fill="none" opacity=".6"/>').join(''),
  'Canto de la Ballena': '<path d="M20 110 Q60 60 130 80 Q170 90 175 115 Q170 140 120 140 Q60 145 20 110Z" fill="#3a6a9a"/><path d="M175 115 L195 90 L190 118 L198 140Z" fill="#3a6a9a"/><path d="M110 50 Q120 40 130 50 M120 35 Q135 20 150 35 M130 20 Q150 0 170 20" stroke="#9ac4e8" stroke-width="3" fill="none"/>',
};
function arteCarta(n){
  const c = CARTAS[n]; if (!c) return '';
  if (c.img) return '<img src="' + c.img + '" alt="" style="width:100%;height:100%;object-fit:cover;display:block">';
  if (c.pj && PJ[c.pj]) return retrato(c.pj);
  let cuerpo, fondo = '#0e1420';
  if (c.tipo === 'estrella') cuerpo = '<circle cx="100" cy="100" r="80" fill="' + (n === 'El Sol' ? '#f0a020' : n === 'Enana Roja' ? '#c03020' : n === 'Gigante Azul' ? '#3060e0' : '#c0d0e0') + '" opacity=".25"/><circle cx="100" cy="100" r="54" fill="' + (n === 'El Sol' ? '#ffd040' : n === 'Enana Roja' ? '#e05030' : n === 'Gigante Azul' ? '#60a0ff' : '#f0f8ff') + '"/>';
  else if (c.tipo === 'planeta' || c.tipo === 'luna') {
    if (PJ && ['Escuadrón de Kael', 'Minero de Dusty', 'Guardia Lunar', 'Barco de Garra'].includes(n)) {
      const k = {'Escuadrón de Kael':'kael', 'Minero de Dusty':'dusty', 'Guardia Lunar':'amara', 'Barco de Garra':'garra'}[n];
      return svgEnvoltura(retratoHumano(ASPECTO[k]), '#2a2420');
    }
    cuerpo = artePlaneta(n, c);
  }
  else if (c.tipo === 'golpe') cuerpo = arteGolpe(n);
  else cuerpo = ARTE_FENOMENO[n] || '<text x="100" y="125" font-size="70" text-anchor="middle">' + c.e + '</text>';
  const estrellas = '<circle cx="20" cy="30" r="1.5" fill="#fff"/><circle cx="170" cy="20" r="1" fill="#fff"/><circle cx="180" cy="170" r="1.5" fill="#fff"/><circle cx="30" cy="180" r="1" fill="#fff"/>';
  return svgEnvoltura(estrellas + cuerpo, fondo);
}
