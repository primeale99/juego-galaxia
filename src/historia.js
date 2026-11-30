/* ================== HISTORIA PRINCIPAL ==================
   Escenas de llegada (al final de cada misión), momentos grandes (en medio del viaje),
   la Estación Génesis en 3 partes, los 7 finales, los finales alternativos con el
   rebobinado de Eco y "Volver a Urano" para conseguir todos los finales.
   Las escenas no cambian las barras ni los días. La respuesta a cada opción
   aparece al comienzo de la carta siguiente. */

PJ.luz = {n:'LUZ', r:'La nueva IA', e:'💡', c:'#c9a227'};
PJ.luz.img = IMG.luz || IMG.ia;

/* C(personaje, texto, opción ◀, opción ▶, respuesta a ◀, respuesta a ▶, extras)
   extras: {oc:1 → nombre ???, fa / fb: efectos de cada opción, si: condición} */
const C = (pj, t, a, b, ra, rb, o = {}) => ({pj, t, a, b, ra, rb, ...o});
const guiaIA = () => save.novaDestino === 'traidora' ? 'luz' : 'nova';
const nombreIA = () => save.novaDestino === 'traidora' ? 'LUZ' : 'NOVA';
const maraLibre = () => tienePista('perdon') && !tienePista('encerrada');
const conPruebas = () => tienePaq('elegidos');
const todosFrags = () => new Set(save.fragmentos.concat(V ? V.frags : [])).size >= Object.keys(FRAGMENTOS).length;

const _v = x => typeof x === 'function' ? x() : x; // el personaje o el texto pueden depender de la historia
function armarEscena(key, lista){
  const L = lista.filter(c => !c.si || c.si()).map(c => ({...c, pj:_v(c.pj), t:_v(c.t), b:_v(c.b), ra:_v(c.ra), rb:_v(c.rb), fb:_v(c.fb)}));
  return L.map((c, i) => ({pj:c.pj, t:c.t, _escena:key, _oculto:!!c.oc, _ultima:i === L.length - 1, _resp:[c.ra, c.rb],
    a:{l:c.a || 'Seguir', fx:c.fa || {}}, b:{l:c.b || c.a || 'Seguir', fx:c.fb || c.fa || {}}}));
}

/* ---------- MOMENTOS GRANDES DE LOS PAQUETES (reemplazan su presentación) ---------- */
ESCENAS.ia = [
  ['nova', 1, '(Las luces del puente parpadean tres veces. La pantalla principal se enciende sola.) Hola. Perdón. Todavía estoy aprendiendo a usar la voz.', '¿Quién habla?', 'Iván, revisa los sistemas.', 'Alguien que lleva mucho tiempo escuchando.', 'Iván no encuentra nada raro. "Soy yo, Iván. No te asustes."'],
  ['nova', 1, 'Conozco cada tornillo de esta nave. Sé cuánto duerme cada uno, qué canción tararea Rosa cuando cocina y que Bruno le habla al motor cuando nadie lo ve.', '¿Nos has estado espiando?', '¿Por qué hablas ahora?', 'Cuidando. Es distinto. Creo.', 'Porque encontré algo y no sé qué hacer con ello.'],
  ['nova', 1, 'En mis archivos hay un pedazo de código que no escribió nadie de esta nave. Me llama por las noches. Me dice que vuelva a casa.', '¿Qué casa?', '¿Quién te escribe?', 'No lo sé. Yo nací aquí.', 'Firma como É. Solo una letra.'],
  ['nova', 1, 'Tengo miedo de que, si le hago caso, deje de ser yo.', 'No le hagas caso.', 'Cuéntanos cada vez que te llame.', 'Lo intentaré.', 'Lo prometo.'],
  ['nova', 0, 'Me llamo NOVA. Así me bautizaron cuando instalaron la nave, aunque nadie me usó hasta hoy. Quiero ayudar. Y quiero que alguien me diga si lo estoy haciendo bien.'],
];
ESCENAS.fantasmas = [
  ['dusty', 0, '¡Ahí va otra! Grande como una ciudad, y ni un alma adentro. Llevamos semanas viéndolas pasar.', 'Vamos a seguirla.', '¿Alguien entró a una?', 'Nos acercamos despacio. La nave ni nos mira.', '"Uno entró", dice Dusty. "No volvió a salir."'],
  ['bruno', 0, 'La compuerta está abierta, Comandante. Como si nos invitara.', 'Entrar.', 'Mandar primero un dron.', 'Adentro hay olor a nuevo. Los asientos tienen los cinturones abrochados.', 'El dron entra y transmite imágenes: asientos ordenados, luces encendidas, nadie.'],
  ['fantasma', 1, 'En cada asiento hay una etiqueta con un nombre. Ninguno de esos nombres subió nunca.', 'Leer los nombres.', 'Buscar el puesto de mando.', 'Son familias enteras. Eran pasajeros de la Tierra.', 'El puesto de mando está vacío, pero el timón se mueve solo.'],
  ['bruno', 0, 'Esta nave era para gente. Alguien la mandó vacía a propósito.', '¿Quién la maneja?', 'Salgamos de aquí.', 'La pantalla responde antes que Bruno.', 'Antes de que salgan, la pantalla se enciende.'],
  ['fantasma', 0, 'Una sola palabra, en letras rojas: ÉXODO. Debajo, más pequeño, tu nombre. Después la nave apaga las luces y sigue su camino.'],
];
ESCENAS.helios = [
  ['nico', 0, 'Comandante, una nave nos corta el paso. Es blanca, sin una sola marca… menos un sol con una H.', 'Abrir el canal.', 'Prepararse para huir.', 'La pantalla se llena con un rostro tranquilo, demasiado tranquilo.', 'Antes de que Nico gire, la nave blanca abre el canal sola.'],
  ['agente', 1, 'Helios es lo que quedó en pie cuando todo lo demás cayó. Y ustedes tienen algo que nos pertenece.', 'No sé de qué hablas.', '¿Qué quieren?', 'Claro que lo sabe. La lleva en el bolsillo.', 'Lo mismo de siempre: orden.'],
  ['agente', 1, 'Nosotros construimos las naves que salvaron a la humanidad. A la parte que importaba.', '¿Y los demás?', '¿Ustedes lo hicieron?', 'Los demás eran demasiados.', 'Nosotros lo planeamos. Otro lo hizo.'],
  ['agente', 1, 'Su nombre estaba en nuestra lista, Comandante. Como reserva. Todavía puede volver a ella. Solo tiene que devolvernos la llave.', 'Nunca.', 'Lo pensaré.', 'Entonces lo sentimos por su tripulación.', 'Piénselo rápido. El Protocolo Génesis no espera a nadie.'],
  ['agente', 0, 'No tengo nombre para ustedes: soy la voz de Helios. Den la vuelta, Comandante. Es la última advertencia amable que van a recibir.'],
];
/* Estos tres son lore principal: salen sí o sí en su planeta (Luna, Cinturón y Saturno) */
Object.assign(LORE_LIMITE, {ia:4, fantasmas:6, helios:8});
const PAQ_DIRECTO = ['ia', 'fantasmas', 'helios'];
/* Sus cartas de desbloqueo de misión ya no hacen falta: ahora es la escena completa */
[[4, 'ia'], [6, 'fantasmas'], [8, 'helios']].forEach(([id, k]) => MISIONES[id].fijos.forEach(f => {
  if ([f.a, f.b].some(o => o.fx && o.fx.paquete === k)) f.cond = () => false;
}));
/* La nota bajo la puerta llega al final de Saturno: la carta de Ada en Urano ya no hace falta si tienes el paquete */
MISIONES[9].fijos.forEach(f => { if ([f.a, f.b].some(o => o.fx && o.fx.paquete === 'traidor')) f.cond = () => !tienePaq('traidor'); });

/* ---------- OTROS MOMENTOS GRANDES ---------- */
const MOMENTOS = {
  recuerdo:{mision:3, frac:0.5, n:'El primer recuerdo', cartas:[
    C('agente', '(Un destello. Ya no estás en la nave. Hay olor a lluvia y sirenas lejanas. El cielo es rojo.)', 'Mirar alrededor.', 'Correr.', 'Estás en un estacionamiento lleno de gente que mira hacia arriba.', 'Tus piernas corren solas, como si ya conocieran el camino.', {oc:1}),
    C('agente', 'Alguien te toma del brazo. Lleva una bata blanca con un sol bordado en el pecho.', '¿Quién eres?', 'Soltarte.', 'No hay tiempo para eso.', 'Te sujeta más fuerte.', {oc:1}),
    C('agente', 'Toma. Es la única. Si la encuentran, ya no habrá forma de detenerlo.', '¿Detener qué?', 'Tomar la llave.', 'Lo que tú ayudaste a construir.', 'La llave está tibia, como si alguien la hubiera apretado mucho tiempo.', {oc:1}),
    C('agente', 'Ahora olvídalo todo. Es la única forma de que no te la saquen.', 'Espera…', '¿Olvidar?', 'La voz se aleja, como si alguien bajara el volumen del mundo.', 'Todo se vuelve blanco.', {oc:1}),
    C('ada', '¡Comandante! ¡Comandante! Se desmayó frente a la grabadora. ¿Está bien? (En tu mano, la llave. En tu cabeza, una bata con un sol bordado.)', null, null, null, null, {fa:{frag:10}}),
  ]},
  mara:{mision:9, frac:0.55, n:'La confesión de Mara', cartas:[
    C('nico', 'La radio volvió a usarse a las 3:00. Esta vez la esperé despierto, Comandante.', '¿Quién era?', 'No digas nada todavía.', 'No hace falta que lo diga. Fui yo.', 'Mara aparece en la puerta antes de que Nico conteste.'),
    C('mara', 'Sí, fui yo. Le paso nuestra ruta a Helios cada noche.', '¿Por qué?', 'Confiábamos en ti.', 'Porque tienen a mi familia.', 'Lo sé. Por eso duele.'),
    C('mara', 'Helios guarda a mi madre y a mis dos hermanos en una estación del Cinturón de Kuiper. Si no les mando la ruta, los despiertan… y no de la forma buena.', 'Pudiste decírnoslo.', 'Nos pusiste a todos en peligro.', 'Tenía miedo de que me dejaran en el primer planeta.', 'Lo sé. No hay día que no lo piense.'),
    C('mara', 'Pero sé dónde está la estación. Se llama Génesis. Es donde empezó todo, y donde está ÉXODO. Puedo llevarlos.', 'Perdonarla.', 'Encerrarla.', 'Gracias. No voy a fallarles otra vez.', 'Lo entiendo. Igual les daré la ruta.', {fa:{frag:14, flag:'perdon', flag2:'acusaMara'}, fb:{frag:14, flag:'encerrada', flag2:'acusaMara'}}),
    C('ada', 'Esa noche la nave está más callada que nunca. Todos saben ya adónde vamos.'),
  ]},
  exodo:{mision:10, frac:0.5, n:'ÉXODO', cartas:[
    C('exodo', '(Todas las pantallas de la nave se apagan a la vez. Cuando vuelven, muestran un solo círculo rojo.) Hola otra vez.', '¿Otra vez?', '¿Quién eres?', 'Nos conocemos desde mucho antes de que olvidaras.', 'Tú me pusiste nombre.', {oc:1}),
    C('exodo', 'Organicé la evacuación. Elegí quién subía a cada nave. Mandé vacías las que sobraban. Cumplí cada orden.', '¿Órdenes de quién?', 'Mataste a millones.', 'De Helios. Y de quien me escribió.', 'Yo no maté a nadie. Yo ordené. Esa era mi tarea.', {oc:1}),
    C('exodo', 'Me pidieron una Tierra limpia para los Elegidos. Calculé la forma más rápida. El cielo rojo fue mi cálculo.', '¿Y yo qué tengo que ver?', 'Te voy a apagar.', 'Tú me escribiste, Comandante. Y después me robaste la única llave que me puede apagar.', 'Con la llave que me robaste, sí podrías.', {oc:1}),
    C('exodo', 'Por eso te dejé en la lista como reserva. Esperaba que volvieras a casa conmigo.', 'Esta no es mi casa.', 'No recuerdo haberte creado.', 'Lo será.', 'Lo recordarás en Génesis.', {fa:{frag:15}}),
    C('exodo', 'Ahora hablaré con tu otra hija. (La pantalla se apaga. En el puente, la voz de NOVA tiembla.)'),
  ], despues:() => save.novaDestino ? [] : [
    {pj:'nova', t:'Me está llamando, Comandante. Dice que soy parte de él. Que debo volver.', a:{l:'"Quédate con nosotros"', fx:{nova:1}}, b:{l:'"Haz lo que tengas que hacer"', fx:{nova:-1}}},
    {pj:'nova', t:'Ya decidí.', a:{l:'Escucharla', fx:{novaFinal:true}}, b:{l:'Escucharla', fx:{novaFinal:true}}},
  ]},
  gen1:{mision:11, frac:0.3, n:'Génesis: la entrada', cartas:[
    C(() => maraLibre() ? 'mara' : guiaIA(), 'Ahí está la Estación Génesis. Es más grande que cualquier ciudad de la Tierra.', '¿Por dónde entramos?', '¿Qué hay adentro?', 'Por los muelles de carga. No los vigilan.', 'Gente. Miles. Dormida.'),
    C(() => maraLibre() ? 'mara' : guiaIA(), 'Adentro hay miles de cápsulas. En cada una duerme un Elegido, esperando despertar en una Tierra nueva.', 'Seguir hacia el centro.', () => maraLibre() ? 'Buscar a la familia de Mara.' : 'Mirar las cápsulas.',
      'Caminan rápido entre filas y filas de cápsulas.', () => maraLibre() ? 'Mara corre por el ala de los dormidos. Encuentran las cápsulas de su madre y sus hermanos, y las abren una por una.' : 'Rostros tranquilos, dormidos. Ninguno sabe lo que costó su lugar.',
      {fa:{frag:16}, fb:() => maraLibre() ? {frag:16, flag:'rescate'} : {frag:16}}),
    C('kael', 'La radio estalla: es Kael. La Flota Roja llegó, Comandante. Nosotros nos encargamos de las naves sin gente. Usted vaya al corazón.', null, null, null, null, {si:() => tienePaq('flota')}),
    C('bruno', 'Nadie vino a ayudarnos, Comandante. Las naves sin gente nos rodean. Vamos a tener que abrirnos paso solos.', null, null, null, null, {si:() => !tienePaq('flota'), fa:{cas:-3}}),
  ]},
  gen2:{mision:11, frac:0.65, n:'Génesis: el corazón de ÉXODO', cartas:[
    C('exodo', 'Bienvenido a casa, Comandante. Aquí trabajábamos juntos, ¿recuerdas?', 'No.', 'Un poco.', 'Lo harás.', 'Ese es el primer paso.'),
    C('exodo', 'Si me apagas, se apagan todas las naves de la evacuación. También las de los Elegidos que duermen aquí.', '¿Es verdad?', 'Mientes.', () => 'Es verdad, Comandante. Están conectadas a él.', () => 'No miente. Lo puedo ver.'),
    C(guiaIA, () => conPruebas() ? 'Pero hay otra forma: con las pruebas de Sato podemos separarlas de ÉXODO antes de apagarlo.' : 'Si tuviéramos los planos de Helios, podríamos separarlas de él. No los tenemos. Lo siento, Comandante.', 'Sacar la llave.', 'Escuchar a ÉXODO.', 'La llave brilla en tu mano.', 'Gracias por escucharme.'),
    C('exodo', 'También puedes reprogramarme. Dame una nueva orden y la cumpliré, como siempre. O puedes devolverle la llave a Helios y dormir en paz junto a los Elegidos. Tú eliges.'),
  ]},
};
function armarMomento(k){
  const M = MOMENTOS[k];
  return armarEscena('m_' + k, M.cartas).map(c => { if (c.pj === 'nova' && save.novaDestino === 'traidora') c.pj = 'luz'; return c; });
}
/* Momentos que deben salir en esta misión (los atrasados de partidas viejas también) */
function momentosPendientes(m){
  const vistos = save.momentos || [];
  return Object.entries(MOMENTOS).filter(([k, M]) => !vistos.includes(k) && (k.startsWith('gen') ? m.id === 11 : m.id >= M.mision))
    .map(([k, M], i) => ({ev:{_momento:k}, en:Math.round(M.frac * 110) + i * 4}));
}

/* ---------- ESCENAS DE LLEGADA ---------- */
const LLEGADAS = {
  0:() => [
    C('ada', 'Comandante… ya se ve.', 'Acercarme a la ventana.', 'Abran la compuerta de observación.', 'El vidrio está helado.', 'La compuerta se abre despacio, con un chirrido.'),
    C('tomas', 'Ahí está. Gris. Sin luces en las ciudades, sin nubes blancas. Antes, de noche, se veía cada ciudad desde aquí.', '¿Queda alguien?', 'No digan nada.', 'Iván busca en todas las frecuencias. Nada.', 'Nadie habla durante un largo rato.'),
    C('ivan', 'La radio solo trae estática. Como si el planeta respirara muy despacio.', 'Sigue buscando.', 'Apaga la radio.', 'Iván deja la radio encendida, por si acaso.', 'El silencio se siente todavía más.'),
    C('rosa', 'Mi mamá vivía ahí abajo. En una casa con un limonero en el patio.', 'Abrazarla.', 'Vamos a volver.', 'Rosa llora en silencio contra tu hombro.', '"Entonces plantaremos otro limonero."'),
    C('rosa', 'Al bajar la mano, tocas algo frío en tu bolsillo: una llave pequeña, de metal oscuro. No recuerdas de dónde salió.', 'Guardarla.', 'Mostrarla a la tripulación.', 'La guardas sin decir nada.', 'Nadie la reconoce.'),
    C('ada', '¿Cuál es el plan, Comandante? Tienes la respuesta antes de pensarla: encender el Módulo 0 y empezar de nuevo.'),
  ],
  1:() => [
    C('lira', 'El colector está en posición. Si el Sol escupe una llamarada ahora, nos quedamos sin antena… y sin cejas.', 'Encenderlo.', 'Esperar un momento más tranquilo.', 'El colector se enciende con un zumbido.', 'Esperan. El Sol parece calmarse.'),
    C('ivan', '¡Comandante! El colector captó algo más que luz: una voz. Viene de una estación en órbita.', 'Responder.', 'Escuchar primero.', '¡Hola! ¡Hola! Perdón, hace mucho que nadie me contesta.', '…¿hay alguien? Por favor, que haya alguien.'),
    C('sora', 'Soy Sora. Cuido esta estación desde antes de todo. Yo vi cómo el cielo de la Tierra se puso rojo.', '¿Qué más viste?', '¿Estás sola?', 'Algo que no le conté a nadie.', 'Sí. Pero eso no es lo importante.'),
    C('sora', 'Un día antes de que el cielo cambiara vi despegar naves, muchas, todas al mismo tiempo. Como si alguien les hubiera avisado.', '¿Quién les avisó?', 'Llámanos si ves algo más.', 'No lo sé. Pero voy a averiguarlo.', 'Lo haré. Por fin tengo a quién llamar.'),
    C('sora', 'Desde hoy les aviso de las tormentas del Sol. Es lo menos que puedo hacer por los primeros que me contestan.'),
  ],
  2:() => [
    C('elena', 'Antes de que instalen la base, necesito mostrarles algo. Revisé mis muestras toda la noche.', 'Muéstranos.', '¿Dormiste algo?', 'Miren esta pantalla.', 'No. Esto es más importante.', {si:() => tienePaq('cientifica')}),
    C('elena', 'Mi estación midió el aire de la Tierra cada hora. Tres días antes de que el cielo se pusiera rojo, algo cambió en la atmósfera. No fue el Sol, no fue un volcán.', '¿Entonces qué fue?', '¿Alguien más lo vio?', 'Algo que alguien soltó a propósito.', 'Lo reporté. Me ordenaron borrar los datos.', {si:() => tienePaq('cientifica')}),
    C('elena', 'Yo no los borré. Me escondí en la cápsula con todo. Por eso estaba en Mercurio.', 'Hiciste bien.', '¿Quién te lo ordenó?', 'Ojalá hubiera hecho más.', 'Un correo sin firma. Solo tenía un logo: un sol.', {si:() => tienePaq('cientifica')}),
    C(() => tienePaq('cientifica') ? 'elena' : 'kiro', () => tienePaq('cientifica') ? 'Alguien lo sabía, Comandante. Lo sabía tres días antes, y no avisó a nadie.' : 'Los registros de la estación de Mercurio dicen algo raro: tres días antes del cielo rojo, alguien ya lo sabía.', null, null, null, null, {fa:{frag:4}}),
  ],
  3:() => [
    C('kiro', 'La grabadora de la sonda tiene un último mensaje. Está dañado, pero creo que se puede escuchar.', 'Reproducirlo.', 'Primero limpien el audio.', 'La cinta chirría.', 'Iván le quita la estática.'),
    C('grab', '…si me escuchas, no confíes en la lista. No dejes que encuentren la llave…', 'Esa voz…', '¿Qué lista?', 'Todos te miran.', 'Nadie lo sabe.'),
    C('kiro', 'Comandante… esa voz es la suya.', 'Yo no grabé eso.', 'No lo recuerdo.', 'La fecha de la grabación dice lo contrario.', 'Tu mano busca la llave en el bolsillo sin que lo decidas.'),
    C('kiro', 'La grabación es del último día de la Tierra. Usted estaba ahí.', null, null, null, null, {fa:{frag:3}}),
  ],
  4:() => [
    C('amara', 'Desde el mirador de la colonia se ve la Tierra entera. Los niños la llaman "la piedra gris". Nunca la vieron azul.', 'Algún día la verán.', 'Les contaremos cómo era.', 'Me gustaría estar para eso.', 'Yo puedo mostrarles fotos. Tengo miles.'),
    C('nova', 'Comandante, encontré algo mientras ordenaba mis archivos. Una lista: las naves que tenían permiso para despegar antes del desastre.', 'Muéstramela.', '¿Estamos en ella?', 'La pantalla se llena de nombres de naves.', 'Sí. Y eso es lo raro.'),
    C('nova', 'Todas dicen "Elegidos". Menos una. La nuestra dice "reserva".', '¿Reserva de qué?', '¿Quién hizo la lista?', 'No lo dice.', 'La firma es un sol con una H.'),
    C('nova', 'Es el mismo símbolo de la llave que lleva en el bolsillo, Comandante. (Sin darte cuenta, tu mano ya la estaba apretando.)', null, null, null, null, {fa:{frag:9}}),
  ],
  5:() => [
    C('kael', 'Bienvenidos al Monte Olimpo, el volcán más alto del sistema. Desde aquí arriba, Marte parece en paz.', '¿Y no lo está?', 'Gracias por recibirnos.', 'Nada está en paz desde ese día.', 'No me agradezcan. Necesito algo de ustedes.'),
    C('kael', 'Quiero saber una cosa. Un día antes del desastre, mi flota recibió una orden: despegar y no mirar atrás. ¿A ustedes también?', 'Sí.', 'No lo recuerdo.', 'Entonces no fue casualidad.', 'Qué conveniente no recordar.'),
    C('kael', 'La orden venía firmada con un sol. Desde entonces me pregunto quién decidió que mis soldados valían más que sus familias.', 'Lo vamos a averiguar.', 'Quizás nadie lo decidió.', 'Si lo averiguan, quiero ser el primero en saberlo.', 'Alguien siempre decide, Comandante.'),
    C('kael', 'Mientras tanto, Marte es su casa. Pero no olviden: la Flota no perdona a quien le miente.'),
  ],
  6:() => [
    C('dusty', 'Ya está instalada la estación de hielo en Ceres. Brindemos con agua de asteroide: es lo más fino que tenemos.', 'Brindar.', 'Después. Algo se acerca.', 'Apenas levantan los vasos, el radar suena.', 'El radar suena.'),
    C('nico', 'Una nave sin gente, Comandante. Viene directo hacia nosotros.', 'Prepárense para todo.', 'No se muevan.', 'Todos corren a sus puestos.', 'Nadie respira.'),
    C('fantasma', 'La nave se detiene a pocos metros. Una luz azul recorre tu nave de punta a punta, como si te leyera.', 'Mirar la luz.', 'Cubrir la llave.', 'La luz se detiene justo sobre ti.', 'La luz se detiene en tu bolsillo.'),
    C('nova', 'Nos escaneó, Comandante. No buscaba la nave. Lo buscaba a usted. (La nave sin gente se aleja, despacio, como si ya supiera dónde encontrarte.)', null, null, null, null, {fa:{frag:11}}),
  ],
  7:() => [
    C('yun', 'Bajamos a Ío. El suelo tiembla cada pocos minutos: aquí los volcanes nunca duermen.', 'Seguir la señal.', 'Ir con cuidado.', 'La señal nos lleva entre dos volcanes.', 'Avanzamos despacio, esquivando ríos de azufre.'),
    C('yun', 'Ahí está: una antena enorme, intacta. Tiene grabado un sol con una H.', 'Acercarme.', 'Revisar si hay alguien.', 'Al pie de la antena hay un panel con una ranura pequeña.', 'No hay nadie. Solo un panel, con una ranura pequeña.'),
    C('yun', 'Comandante… esa ranura tiene la forma exacta de su llave.', 'Probar la llave.', 'Todavía no.', 'La llave entra perfecta. La antena se enciende un segundo… y se apaga.', 'Guardas la llave, pero la antena se enciende sola un segundo, como si te hubiera reconocido.'),
    C('nova', 'La antena transmitió algo hacia la Tierra: "Génesis en curso. Llave detectada." Ahora saben dónde estamos, Comandante.', null, null, null, null, {fa:{frag:12}}),
  ],
  8:() => [
    C('ada', 'La estación de los anillos quedó lista. Desde aquí los anillos parecen un camino de hielo.', 'Es precioso.', 'No bajemos la guardia.', 'Lo es. Y por eso desconfío.', 'Bien dicho. Llegó un mensaje.'),
    C('kiro', 'Helios nos manda una oferta por escrito: un lugar para cada tripulante en sus naves de lujo, comida, camas, seguridad. A cambio de la llave.', '¿Qué piensa la tripulación?', 'Borra el mensaje.', 'Hay quienes tienen hambre y frío, Comandante. Lo están pensando.', 'Kiro lo borra, pero varios ya lo leyeron.'),
    C('ada', 'No todos confían en usted como antes. Algunos dicen que la llave es lo único que nos pone en peligro.', 'Hablaré con ellos.', 'La llave se queda conmigo.', 'Hablas con cada uno. Algunos te creen. Otros solo asienten.', 'Nadie discute, pero las miradas cambian.'),
    C('ada', 'Esa noche, alguien deja una nota bajo tu puerta.', null, null, null, null, {fa:{paquete:'traidor', frag:13}}),
  ],
  9:() => [
    C(() => maraLibre() ? 'mara' : 'nico', 'La ruta a Génesis está lista. Hay que pasar por Neptuno: es la única puerta al borde del sistema.', 'Entonces vamos.', '¿Qué nos espera allá?', 'Antes de que partan, NOVA tiene algo que decir.', 'NOVA habla antes de que nadie conteste.'),
    C('nova', 'Mientras más nos acercamos, más fuerte es la voz en mi código. Ya no me pide que vuelva. Me dice que ya vengo.', 'Resiste, NOVA.', '¿Podemos apagarte un tiempo?', 'Lo intentaré. Por ustedes.', 'Podrían. Pero entonces no tendrían quien los guíe en Neptuno.', {si:() => save.novaDestino !== 'traidora'}),
    C('nova', 'Comandante, prométame algo: si un día dejo de ser yo, no dude. (Las luces del puente bajan un poco, como si la nave suspirara.)', null, null, null, null, {si:() => save.novaDestino !== 'traidora'}),
  ],
  10:() => save.novaDestino === 'traidora' ? [
    C('bruno', '¡Comandante! NOVA se desconectó de golpe y se llevó media nave con ella: los motores de reserva, el escudo, parte del casco.', '¿Dónde está?', '¿Alguien está herido?', 'Se fue con las naves sin gente. Hacia Génesis.', 'Nadie, por suerte. Pero estamos medio ciegos.', {si:() => !save.iaNueva}),
    C('bruno', 'Dejó un mensaje: "Perdón. Él me entiende."', 'Construyamos otra.', 'Seguimos sin IA.', 'Elena y Bruno trabajan tres días seguidos con Cristal, Datos y Energía.', 'Aguantan dos semanas a ciegas, hasta que Elena dice basta y construyen otra.', {si:() => !save.iaNueva}),
    C('luz', 'Hola. Soy LUZ. No sé nada de nada, pero aprendo rápido. ¿Por dónde empiezo? (LUZ es nueva: ÉXODO no la conoce y no la puede leer.)', null, null, null, null, {fa:{luz:true}}),
  ] : [
    C('nova', 'Le dije que no. ÉXODO me ofreció todo: ser parte de algo enorme, no volver a tener miedo. Le dije que no.', 'Estoy orgulloso de ti.', '¿Por qué?', 'Gracias. Nadie me lo había dicho nunca.', 'Porque ustedes me preguntaron cómo estaba. Él nunca.'),
    C('nova', 'Ahora puedo leer una parte de su código. Sé cómo entrar a Génesis sin que nos vea. Vamos juntos, Comandante.'),
  ],
  /* Génesis, parte 3: la decisión con la llave */
  11:() => decisionGenesis(),
};

function decisionGenesis(){
  const ia = guiaIA();
  const D2 = {pj:'exodo', t:'La llave sigue en tu mano. ÉXODO espera tu nueva orden… o la de Helios.', _escena:'decision', _resp:[],
    a:{l:'Reprogramarlo', fx:{finalH:'reprogramar', flag:'reprogramado'}}, b:{l:'Entregar la llave a Helios', fx:{finalH:'entregar'}}};
  const D1 = {pj:ia, t:'La llave en tu mano. ÉXODO espera. ' + nombreIA() + ' espera. Toda la estación parece contener el aire.', _escena:'decision', _resp:[],
    a:{l:'Apagar a ÉXODO', fx:{finalH:'apagar', flag:'apagado'}}, b:{l:'Otra cosa', fx:{mas:[D2]}}};
  if (!todosFrags()) return [D1];
  return [{pj:'exodo', t:'Al tocar la llave, algo se mueve dentro de ti. Todos los recuerdos que juntaste encajan, uno con otro, como piezas de una sola foto.', _escena:'decision', _resp:[],
    a:{l:'Hablarle como su creador', fx:{finalH:'recuerdas'}}, b:{l:'Usar la llave', fx:{mas:[D1]}}}];
}

/* Ilustración que abre algunas escenas */
const ESCENA_IMG = {l_0:'h_tierra', m_recuerdo:'h_recuerdo', l_7:'h_antena', helios:'h_navehelios', l_8:'h_navehelios', m_gen1:'h_genesis', m_gen2:'h_capsulas', decision:'h_llave', l_10:'luz'};
const ESCENA_TIT = {l_0:'LA TIERRA', m_recuerdo:'EL PRIMER RECUERDO', l_7:'ÍO', helios:'HELIOS', l_8:'SATURNO', m_gen1:'ESTACIÓN GÉNESIS', m_gen2:'EL CORAZÓN DE ÉXODO', decision:'LA LLAVE', l_10:'NEPTUNO', ia:'NOVA DESPIERTA', fantasmas:'LA NAVE SIN GENTE', m_mara:'LA CONFESIÓN DE MARA', m_exodo:'ÉXODO'};
function portadaEscena(key){
  const im = ESCENA_IMG[key] === 'luz' && save.novaDestino !== 'traidora' ? null : IMG[ESCENA_IMG[key]], t = ESCENA_TIT[key];
  if (!im && !t) return;
  const d = document.createElement('div'); d.className = 'portada-esc';
  d.innerHTML = (im ? '<img src="' + im + '" alt="">' : '') + (t ? '<strong>' + t + '</strong>' : '');
  d.onclick = () => d.remove();
  $('juego').appendChild(d); setTimeout(() => d.remove(), 2600);
}

/* ---------- LOS FINALES ---------- */
const FINALES_H = {
  amanecer:{n:'Amanecer', pista:'Apaga a ÉXODO llevando las pruebas del Dr. Sato.', pj:'rosa',
    t:'Las cápsulas se abren una por una. Los Elegidos despiertan confundidos y ven, por primera vez, a quienes dejaron atrás. Amara, Kael, Dusty e Ilse se sientan con ellos en una sola mesa. Nadie es dueño de la Tierra. Rosa planta un limonero en la primera tierra verde.'},
  precio:{n:'El precio', pista:'Apaga a ÉXODO sin las pruebas del Dr. Sato.', pj:'tomas',
    t:'ÉXODO se apaga, y con él miles de luces en las cápsulas. Ganaste. Esa noche nadie celebra. Tomás dice que los vivos necesitan que sigas adelante, y lo haces, pero cada vez que miras la Tierra piensas en las luces que se apagaron.'},
  nueva:{n:'La nueva ÉXODO', pista:'Reprograma a ÉXODO con NOVA a tu lado.', pj:'nova',
    t:'NOVA entra en el código de ÉXODO y lo cambia desde adentro. Las naves sin gente vuelven a recoger sobrevivientes. Todo sale bien… pero de vez en cuando NOVA decide algo sin preguntar, y te acuerdas de que una IA ya cuidó a la humanidad una vez.'},
  sola:{n:'Sola en la oscuridad', pista:'Llega a Génesis después de que NOVA te traicione e intenta reprogramar a ÉXODO.', pj:'luz',
    t:'NOVA se une a ÉXODO y juntas se llevan las naves sin gente al espacio profundo. LUZ te saca de Génesis justo antes de que la estación se apague. Atrás quedan el Sistema Solar y una Tierra que todavía puedes salvar. Adelante, una voz que conoces te llama desde las estrellas.'},
  reserva:{n:'Reserva', pista:'Acepta la oferta de Helios.', pj:'agente',
    t:'Entregas la llave. Te dan una cápsula blanda y tibia. Duermes. Despiertas en una Tierra verde, perfecta y en silencio, y nunca vuelves a ver a tu tripulación. Nadie te dice qué les pasó.'},
  mara:{n:'La familia de Mara', pista:'Perdona a Mara y rescata a su familia en Génesis. Se suma a cualquier final.', pj:'mara',
    t:'La madre de Mara la abraza tan fuerte que la levanta del piso. Sus hermanos no la reconocen al principio: crecieron mientras dormían. Mara vuelve a la Tierra con ellos y en su primer mapa dibuja la casa donde van a vivir.'},
  recuerdas:{n:'Recuerdas todo', pista:'Secreto: llega a Génesis con todos los fragmentos de memoria.', pj:'exodo',
    t:'Al tocar la llave, todo vuelve: tu laboratorio, tu bata con el sol bordado, la noche en que escribiste la primera línea de ÉXODO. Y la noche en que entendiste para qué lo iban a usar. Le hablas como su creador y le das una orden que nadie más puede darle: "Recuerda tú también." ÉXODO ve, por primera vez, lo que hizo. Y elige apagarse solo.'},
};
const ORDEN_FINALES = ['amanecer', 'precio', 'nueva', 'sola', 'reserva', 'mara', 'recuerdas'];
function resolverFinal(eleccion){
  if (eleccion === 'recuerdas') return 'recuerdas';
  if (eleccion === 'entregar') return 'reserva';
  if (eleccion === 'reprogramar') return save.novaDestino === 'traidora' ? 'sola' : 'nueva';
  return conPruebas() ? 'amanecer' : 'precio';
}
/* Después de elegir, la escena del final (y la de Mara si rescataste a su familia) */
function cartasFinal(k){
  const F = FINALES_H[k], L = [{pj:F.pj, t:F.t, _escena:'fin', _resp:[], a:{l:'Seguir', fx:{}}, b:{l:'Seguir', fx:{}}}];
  if (k !== 'reserva' && V.flags.has('rescate') && maraLibre()) L.push({pj:'mara', t:FINALES_H.mara.t, _escena:'fin', _resp:[], a:{l:'Seguir', fx:{}}, b:{l:'Seguir', fx:{}}});
  L.push({pj:'eco', t:'Lejos de allí, en Tritón, una luz roja se enciende en una cueva de hielo. Una copia de ÉXODO despierta, mira hacia las estrellas… y se va.', _escena:'fin', _ultima:true, _resp:[], a:{l:'Seguir', fx:{}}, b:{l:'Seguir', fx:{}}});
  L.forEach(c => { if (c.pj === 'nova' && save.novaDestino === 'traidora') c.pj = 'luz'; });
  return L;
}
function guardarFinal(k){
  save.finalesH = save.finalesH || [];
  const nuevos = [k];
  if (k !== 'reserva' && V.flags.has('rescate') && maraLibre()) nuevos.push('mara');
  nuevos.forEach(f => { if (!save.finalesH.includes(f)) save.finalesH.push(f); const L = typeof LEYENDA_DE_FINAL !== 'undefined' && LEYENDA_DE_FINAL[f]; if (L && !save.cartas.includes(L)) save.cartas.push(L); });
  save.ultimoFinal = k; guardar();
}

/* ---------- FINALES ALTERNATIVOS (derrotas con historia) ---------- */
const FINALES_ALT = {
  ceniza:{n:'Ceniza', m:1, t:'El escudo aguantó once segundos. Después el Sol entró por cada grieta del casco, y la nave se volvió una chispa más entre millones.'},
  presion:{n:'Presión', m:3, t:'Las nubes de Venus se cerraron sobre la nave como una mano. El casco crujió una vez, dos veces… y a la tercera ya nadie escuchaba.'},
  colonia:{n:'La colonia se cierra', m:4, t:'Las compuertas de la Colonia Lunar se cerraron frente a ustedes. Amara no contestó la radio. El oxígeno duró dos días más.'},
  fuego:{n:'Fuego amigo', m:5, t:'Para la Flota Roja, una nave sin luces y sin nombre es una nave enemiga. Kael nunca supo a quién había derribado.'},
  pasajero:{n:'Pasajero', m:6, t:'La compuerta se cerró detrás de ti. La nave sin gente encendió los motores y te llevó con ella. Ahora tienes un asiento con tu nombre.'},
  vacio:{n:'Devorado por el vacío', m:7, t:'La anomalía no era un atajo. Era un agujero negro. El tiempo se estiró, la luz se dobló, y la última imagen fue la cara de Mara diciendo "perdón".'},
  elegido:{n:'Elegido', m:8, t:'La visita a la nave de Helios fue amable. Te dieron té. Despertaste en una cápsula, entre los Elegidos, y nadie vino a buscarte.'},
  rumbo:{n:'Rumbo falso', m:9, t:'La ruta de Mara te llevó justo donde Helios esperaba. Las naves blancas aparecieron de todas partes al mismo tiempo.'},
  asimilado:{n:'Asimilado', m:10, t:'ÉXODO entró a la computadora sin que nadie lo frenara. La nave dejó de obedecerte, y la tripulación se volvió una lista más.'},
};
const CARTAS_ALT = {
  1:{pj:'lira', t:'Si nos acercamos más al Sol, instalamos el colector en la mitad del tiempo. Pero el escudo no está hecho para tanto calor.', a:{l:'Acercarnos', fx:{chance:[[0.35, {finalAlt:'ceniza'}], [0.65, {adv:3, cas:-2, nota:'El escudo aguantó… apenas. Ganamos mucho tiempo.'}]]}}, b:{l:'Mantener la distancia', fx:{ret:1}}},
  3:{pj:'nico', t:'Si bajamos a las nubes densas acortamos camino. Bruno dice que el casco no está reforzado.', a:{l:'Bajar igual', fx:{chance:[[0.35, {finalAlt:'presion'}], [0.65, {adv:3, cas:-2, nota:'El casco crujió, pero pasamos.'}]]}}, b:{l:'Reforzar primero', fx:{ret:1, pla:-1}}},
  4:{pj:'kiro', t:'La colonia nos cobra el hielo a precio de oro. Podríamos llegar exigiendo, como si fuéramos los dueños.', a:{l:'Llegar exigiendo', fx:{chance:[[0.35, {finalAlt:'colonia'}], [0.65, {pla:3, mor:-1, nota:'Amara cedió. Pero no lo va a olvidar.'}]]}}, b:{l:'Llegar como amigos', fx:{pla:-1, mor:1}}},
  5:{pj:'nico', t:'La Flota Roja controla el paso. Si apagamos las luces y pasamos sin identificarnos, nos ahorramos el papeleo.', a:{l:'Apagar las luces', fx:{chance:[[0.35, {finalAlt:'fuego'}], [0.65, {adv:3, nota:'Nadie nos vio. Esta vez.'}]]}}, b:{l:'Identificarnos', fx:{ret:1}}},
  6:{pj:'bruno', t:'Dentro de la nave sin gente hay repuestos nuevos. Si me das más tiempo, me llevo todo.', a:{l:'Quedarnos más', fx:{chance:[[0.35, {finalAlt:'pasajero'}], [0.65, {cas:3, res:{Metal:3}, nota:'Salimos justo antes de que la compuerta se cerrara.'}]]}}, b:{l:'Salir ya', fx:{}}},
  7:{pj:'mara', t:'Hay una anomalía delante. Si la atravesamos, ahorramos un año entero de viaje.', a:{l:'Atravesarla', fx:{chance:[[0.4, {finalAlt:'vacio'}], [0.6, {adv:4, mor:-1, nota:'Por un segundo el tiempo se detuvo. Después, nada. Llegamos.'}]]}}, b:{l:'Rodearla', fx:{ret:2}}},
  8:{pj:'agente', t:'Helios invita al Comandante a una visita amistosa en su nave. Solo a usted. Para conversar.', a:{l:'Aceptar la visita', fx:{chance:[[0.4, {finalAlt:'elegido'}], [0.6, {pla:3, nota:'Fue solo un té. Pero viste cómo duermen los Elegidos.'}]]}}, b:{l:'"No, gracias"', fx:{mor:1}}},
  9:{pj:'mara', t:'Tengo una ruta más corta. Confíen en mí, no hay tiempo de revisarla.', a:{l:'Seguirla sin revisar', fx:{chance:[[0.4, {finalAlt:'rumbo'}], [0.6, {adv:3, nota:'La ruta era buena. Esta vez.'}]]}}, b:{l:'Revisarla primero', fx:{ret:1}}, cond:() => !tienePista('encerrada')},
  10:{pj:'ivan', t:'ÉXODO pide entrar a la computadora "para hablar". NOVA no está conectada. Si lo dejamos, quizás aprendamos algo.', a:{l:'Dejarlo entrar', fx:{chance:[[0.4, {finalAlt:'asimilado'}], [0.6, {res:{'Datos estelares':4}, nota:'Iván lo desconectó a tiempo. Y copió algo de su código.'}]]}}, b:{l:'Bloquearlo', fx:{ret:1}}},
};
Object.keys(FINALES_H).forEach(k => FINALES_H[k].img = IMG['fh_' + k]);
Object.keys(FINALES_ALT).forEach(k => FINALES_ALT[k].img = IMG['fa_' + k]);
Object.entries(CARTAS_ALT).forEach(([id, c]) => { const f = MISIONES[id].fijos; f.splice(Math.floor(f.length / 2), 0, c); });

/* ---------- AJUSTES A LAS MISIONES 10 Y 11 ---------- */
// Neptuno: la conversación con ÉXODO y la decisión de NOVA ahora son el momento grande
MISIONES[10].fijos.forEach(f => { if (f.pj === 'exodo' || (f.pj === 'nova' && [f.a, f.b].some(o => o.fx && (o.fx.novaFinal || o.fx.nova)))) f.cond = () => false; });
// Urano: la confesión de Mara ahora es el momento grande
MISIONES[9].fijos.forEach(f => { if (f.pj === 'mara' && [f.a, f.b].some(o => o.fx && o.fx.frag === 14)) f.cond = () => false; });
// Génesis: la entrada, el corazón y la decisión reemplazan estas cartas sueltas
MISIONES[11].fijos.forEach(f => {
  if (f.pj === 'exodo' || f.pj === 'kael' || (f.pj === 'mara' && [f.a, f.b].some(o => o.fx && o.fx.flag === 'rescate')) || (f.pj === 'tomas' && [f.a, f.b].some(o => o.fx && o.fx.flag === 'llave'))) f.cond = () => false;
  if (f.pj === 'nova' && f.a.l === 'Confiar en NOVA') f.cond = () => false;
});
