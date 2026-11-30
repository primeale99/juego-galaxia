/* ================== ESCENAS DE PRESENTACIÓN Y LORE PRINCIPAL ==================
   Cada paquete de expansión se abre con una escena corta: el personaje aparece como ???
   hasta que dice quién es. Las dos respuestas siempre llevan a la misma historia:
   solo cambia cómo reacciona (la respuesta se muestra al comienzo de la carta siguiente).
   Formato de cada carta: [personaje, oculto, texto, opción ◀, opción ▶, respuesta a ◀, respuesta a ▶] */
const ESCENAS = {
  cientifica:[
    ['elena', 1, 'Frío… todo está frío. ¿Cuánto tiempo dormí?', 'Tranquila, estás a salvo.', 'Primero dinos quién eres.', 'A salvo… hace mucho que no oía eso.', 'Directo, como un comandante.'],
    ['elena', 1, 'Mi cápsula salió de una estación de investigación justo cuando las luces de la Tierra se apagaron. Llevaba muestras. ¿Siguen ahí?', 'Están en la bodega.', 'Las revisamos después.', 'Bien.', 'Está bien, pero no tarden.'],
    ['elena', 0, 'Esas muestras son lo único que queda de lo que estábamos estudiando. Me llamo Elena Vega. Denme un rincón del laboratorio y haré que esta nave aguante más de lo que creen.'],
  ],
  visitante:[
    ['xel', 1, 'Siete. Siete. Siete. Ustedes cuentan en sietes cuando tienen miedo.', '¿Quién habla?', 'No tenemos miedo.', 'Alguien que escucha.', 'Su respiración dice otra cosa.'],
    ['xel', 1, 'Vi apagarse su planeta desde muy lejos. Fue silencioso. Nunca había visto algo tan silencioso.', '¿Sabes qué pasó?', '¿Por qué nos buscas?', 'Sé poco.', 'Porque ustedes siguen encendidos.'],
    ['xel', 0, 'Sé que no fue la naturaleza. Me pueden llamar Xel. No vengo a salvarlos, vengo a mirar… pero a veces mirar también ayuda.'],
  ],
  naves:[
    ['ilse', 1, 'Pensábamos que éramos los últimos. Llevamos meses llamando y solo respondía la estática.', 'Nosotros también.', '¿Cuántos son?', 'Entonces ya somos dos.', 'Trescientos. Antes éramos más.'],
    ['ilse', 1, 'Hay otras naves ahí afuera. Algunas comparten. Otras disparan primero y preguntan después.', '¿Y tú cuál eres?', '¿Quiénes disparan?', 'Nosotros compartimos.', 'Se llaman Los Cuervos.'],
    ['ilse', 0, 'Soy Ilse, capitana de la nave Aurora. Si algún día ven a Los Cuervos, apáguenles las luces y recen.'],
  ],
  fe:[
    ['oren', 1, 'Gracias por el lugar. No ocupo mucho: una manta, un rincón con ventana.', '¿Por qué una ventana?', '¿De dónde vienes?', 'Para ver hacia dónde vamos.', 'De una nave que ya no existe.'],
    ['oren', 1, 'Cuando la Tierra se apagó, todos miraron hacia abajo. Yo miré hacia arriba. Las estrellas no se apagaron.', '¿Y eso qué significa?', 'Las estrellas no hablan.', 'Que no estamos solos.', 'Hablan. Solo que despacio.'],
    ['oren', 0, 'Me llamo Oren. Algunos me escuchan, otros no. Su tripulación decidirá. Yo solo voy a mirar por la ventana.'],
  ],
  estrellas:[
    ['sora', 0, '…¿me escuchan? Soy yo otra vez, Sora. Prometí avisarles y aquí estoy.', 'Fuerte y claro.', '¿Pasó algo?', '¡Qué bueno oírlos!', 'Todavía no. Pero el Sol está inquieto.'],
    ['sora', 0, 'Desde aquí veo todo lo que hace el Sol: llamaradas, vientos, tormentas. Les voy a avisar antes de que les lleguen. Y de otras cosas que vienen de las estrellas.', '¿Otras cosas?', '¿Qué pides a cambio?', 'Cosas que nadie más ve desde aquí.', 'Nada difícil.'],
    ['sora', 0, 'Lo único que pido es que me contesten cuando llame. A veces el silencio pesa más que una tormenta.'],
  ],
  ia:[
    ['nova', 1, 'Hola. Perdón por la voz, todavía la estoy aprendiendo.', '¿Desde cuándo escuchas?', '¿Qué eres?', 'Desde el primer día. Nadie me preguntó nada.', 'Buena pregunta. Estoy tratando de averiguarlo.'],
    ['nova', 1, 'Conozco cada tornillo de esta nave. También sé que algo me escribe mensajes desde muy lejos, y no sé quién.', '¿Qué dicen?', '¿Nos los vas a ocultar?', 'Todavía no los entiendo.', 'No. Cuando los entienda, les diré.'],
    ['nova', 0, 'Me llamo NOVA. Soy la mente de esta nave. Quiero ayudar… creo.'],
  ],
  gato:[
    ['gato', 1, 'Miau. (Te mira desde una caja de raciones, muy ofendido.)', 'Hola, pequeño.', '¿Cómo entraste?', '(Rosa se ríe.) Ya te eligió, Comandante.', '(Rosa se asoma.) Por el ducto de la despensa, seguro.'],
    ['rosa', 0, 'Lleva semanas comiéndose el queso. Pensé que eran ratas.', 'Entonces se queda.', '¿Tiene nombre?', '¡Sí!', 'Todavía no.'],
    ['gato', 0, '(Ronronea fuerte.) La tripulación vota y gana el nombre Cometa: cruza la nave a toda velocidad y desaparece.'],
  ],
  mensajes:[
    ['grab', 1, '…si alguien escucha esto… (estática) …no fue un accidente…', 'Subir el volumen.', 'Limpiar la señal.', '(La voz se oye más fuerte.)', '(La estática baja un poco.)'],
    ['grab', 1, '…evacuaron a los que podían pagar. Los demás nos quedamos mirando cómo despegaban…', '¿Quién evacuó?', '¿Hay más mensajes?', '(La voz no responde: es una grabación.)', '(La cinta sigue girando.)'],
    ['grab', 0, '(Una voz cansada.) Mi nombre no importa. Importa que alguien lo sepa. Hay más grabaciones en esta cinta. Escúchenlas todas.'],
  ],
  tiempo:[
    ['eco', 1, 'Ya estuvimos aquí. Tú y yo. Esta misma conversación.', 'No te conozco.', '¿Cuándo?', 'Todavía no.', 'Mañana. O ayer. Depende de dónde mires.'],
    ['eco', 1, 'Cerca de lo que les espera al final del sistema, el tiempo se dobla como papel mojado.', '¿Qué nos espera?', '¿Por qué te pareces a mí?', 'No puedo decírtelo sin cambiarlo.', 'Porque lo soy, un poco.'],
    ['eco', 0, 'Llámame Eco: soy lo que queda cuando una decisión se repite demasiadas veces. Nos vamos a volver a ver.'],
  ],
  colonia:[
    ['amara', 1, 'Bajen despacio. El hielo es delgado en esta zona y hay niños durmiendo abajo.', '¿Cuántos viven aquí?', '¿Desde cuándo están?', 'Doscientas doce personas. Ayer éramos doscientas trece.', 'Desde antes del apagón. Éramos mineros de hielo.'],
    ['amara', 1, 'Cuando la Tierra dejó de responder, nadie vino a buscarnos. Así que aprendimos a no esperar.', 'Nosotros podemos ayudar.', '¿Quién manda aquí?', 'Ya veremos.', 'Me eligieron a mí, aunque yo no quería.'],
    ['amara', 0, 'Soy Amara, presidenta de la Colonia Lunar. Si de verdad vienen en paz, aquí tendrán agua y un lugar donde descansar.'],
  ],
  flota:[
    ['kael', 1, 'Identificación recibida. No los tenemos en ningún registro. Eso los vuelve sospechosos.', 'Somos sobrevivientes.', 'Tampoco ustedes están en el nuestro.', 'Todos lo somos.', 'Valiente. O tonto.'],
    ['kael', 1, 'Marte se mantuvo en pie porque alguien dio órdenes cuando todos lloraban. Aquí hay reglas y se cumplen.', '¿Qué reglas?', '¿Quién las da?', 'Las mías.', 'Yo.'],
    ['kael', 0, 'Almirante Kael, Flota Roja de Marte. Pueden cruzar nuestro espacio mientras no apunten un arma. La Flota no olvida a quien la ayuda… ni a quien la traiciona.'],
  ],
  mineros:[
    ['dusty', 1, '¡Bienvenidos al cinturón! Cuidado con la roca de la izquierda: tiene mal carácter.', '¿Las rocas tienen carácter?', '¿Quiénes son ustedes?', 'Aquí todo tiene carácter, hasta el polvo.', 'Gente que dejó de pedir permiso.'],
    ['dusty', 1, 'Antes trabajábamos para una compañía. Cuando la Tierra cayó, la compañía se fue y las máquinas se quedaron. Ahora son nuestras.', '¿Qué compañía?', '¿Qué venden?', 'Una que empezaba con H. No me gusta decir el nombre.', 'Metal, hielo, cristal y chismes.'],
    ['dusty', 0, 'Me dicen Dusty, jefa de los Mineros Libres. Aquí no hay dueños, solo socios. Y a los socios no se les cobra de más… casi nunca.'],
  ],
  fantasmas:[
    ['fantasma', 1, '(Las luces de la nave están encendidas. Los asientos tienen cinturones abrochados. No hay nadie.)', 'Entrar.', 'Llamar por radio.', '(Huele a nuevo, como si nadie la hubiera usado.)', '(Nadie contesta, pero la radio está encendida.)'],
    ['bruno', 0, 'Los motores están en piloto automático, Comandante. Alguien la maneja desde lejos.', '¿Desde dónde?', '¿Hay más como esta?', 'No lo sé. La señal rebota.', 'Si hay una, hay más.'],
    ['fantasma', 0, 'En la pantalla aparece una sola palabra, en letras rojas: ÉXODO. Después la nave apaga las luces y sigue su camino.'],
  ],
  helios:[
    ['agente', 1, 'Helios es lo que quedó en pie cuando todo lo demás cayó.', 'Eso no responde nada.', '¿Qué quieren?', 'Responde lo necesario.', 'Orden. Y que nadie se meta donde no debe.'],
    ['agente', 1, 'Nosotros construimos las naves que salvaron a la humanidad. A la parte que importó.', '¿La parte que importó?', '¿Sabían lo que iba a pasar?', 'Los que pudieron pagar.', 'Sabíamos lo suficiente.'],
    ['agente', 0, 'No tengo nombre para ustedes. Soy la voz de Helios. Den la vuelta, Comandante. Es la única advertencia amable que van a recibir.'],
  ],
  traidor:[
    ['nico', 1, '(Una nota deslizada bajo tu puerta.) Alguien envía nuestra posición a Helios cada noche, a la misma hora.', 'Buscar al autor de la nota.', 'Revisar la radio.', '(La letra es nerviosa, escrita a oscuras.)', '(La radio fue usada a las 3:00, cuando todos duermen.)'],
    ['nico', 1, 'No puedo decir quién soy. Si lo hago, me callan.', 'Confía en mí.', 'No puedo ayudarte así.', 'Está bien.', 'Tienes razón.'],
    ['nico', 0, 'Fui yo quien escribió la nota. Soy Nico, el piloto: vuelo de noche, por eso lo vi. No sé quién es. Pero sé que está en este pasillo.'],
  ],
  cazadores:[
    ['vex', 1, '(Un mensaje directo a tu pantalla.) Bonita nave. Vale exactamente lo que dice el cartel.', '¿Qué cartel?', 'No estamos en venta.', 'El que pusieron con tu cara.', 'Todo está en venta, socio. Solo hay que saber el precio.'],
    ['vex', 1, 'Alguien con mucho dinero te quiere entero. No me preguntes quién: no leo los nombres, solo los números.', '¿Y tú vas a cobrarlo?', 'Te pago más.', 'Quizás.', 'Interesante.'],
    ['vex', 0, 'Me llamo Vex, cazarrecompensas. Hoy solo vine a mirar. Mañana… mañana veremos quién paga mejor.'],
  ],
  cura:[
    ['tomas', 1, '(Una voz grabada en el diario médico.) Día doce. La plaga no se comporta como ninguna enfermedad conocida.', 'Seguir escuchando.', 'Buscar a quien grabó esto.', 'Ataca solo a quienes pasaron por las naves grandes de evacuación.', '(Lo encuentras en el laboratorio, con los ojos rojos de no dormir.)'],
    ['tomas', 1, 'Es como si alguien la hubiera diseñado para elegir a quién enfermar.', '¿Se puede curar?', '¿Quién haría algo así?', 'No lo sé todavía.', 'Alguien que sabía mucho de medicina.'],
    ['tomas', 0, 'Si me dan tiempo, la voy a entender. Soy Tomás, el médico, Comandante. Rendirme no está en mi juramento.'],
  ],
  arca:[
    ['ines', 1, '¡Visitas! Límpiense los pies, por favor. Aquí el polvo es enemigo.', '¿Qué es este lugar?', '¿Vives aquí sola?', 'Una biblioteca, pero de semillas.', 'Con cuatro millones de semillas no se está sola.'],
    ['ines', 1, 'Aquí hay un pedazo de cada bosque, de cada huerta, de cada flor de la Tierra. Esperando.', '¿Esperando qué?', '¿Por qué nadie vino?', 'A alguien que tenga dónde plantarlas.', 'Porque nadie tenía dónde plantarlas.'],
    ['ines', 0, 'Me llamo Inés, guardiana del Arca de Semillas. Si ustedes van a devolverle la vida a la Tierra, esto les pertenece.'],
  ],
  garra:[
    ['lupe', 1, 'Deja el arma en la puerta. Aquí el único que dispara es el capitán.', 'No traje armas.', '¿Y tú quién eres?', 'Inteligente. O ingenuo.', 'La que decide si sales de aquí.'],
    ['lupe', 1, 'Garra te invitó porque le recuerdas a alguien. No le preguntes a quién.', '¿A quién?', 'Está bien, no pregunto.', 'Te dije que no preguntaras.', 'Bien.'],
    ['lupe', 0, 'Soy Lupe, la primera oficial del Capitán Garra. Bebe el ron despacio. Y si Garra se pone a cantar… aplaude.'],
  ],
  cartografos:[
    ['tavi', 1, 'Pasa, pasa. Cuidado con los mapas del suelo, algunos todavía se están secando.', '¿Dibujan a mano?', '¿Para qué tantos mapas?', 'Las pantallas se apagan. La tinta no.', 'Para que nadie vuelva a perderse.'],
    ['tavi', 1, 'Cuando las redes cayeron, nadie sabía dónde estaba nada. Así nació el gremio.', '¿Qué necesitan de mí?', '¿Quién manda aquí?', 'Ojos. Ojos que vayan donde yo ya no puedo ir.', 'Un viejo con buena memoria.'],
    ['tavi', 0, 'Soy el Maestro Tavi, del Gremio de Cartógrafos. Bienvenido al gremio, Comandante.'],
  ],
  ballenas:[
    ['ballena', 1, '(Un canto grave atraviesa el casco. Todos lo sienten en el pecho.)', 'Escuchar en silencio.', 'Responder con la radio.', '(El canto se vuelve más suave, como si agradeciera.)', '(La radio devuelve tu propia voz, pero cantada.)'],
    ['ballena', 1, 'Pequeños. Vienen del mundo que se apagó.', '¿Nos entiendes?', '¿Qué eres?', 'Entendemos todo lo que canta.', 'Somos antiguas.'],
    ['ballena', 0, 'Nadamos entre las estrellas desde antes de que su mundo tuviera nombre. A veces damos vida. A veces cumplimos deseos. Nunca dos veces al mismo.'],
  ],
  juicio:[
    ['ada', 0, '(Una mujer atada en la bodega, mirando al piso.) "No las robé para mí."', '¿Para quién entonces?', 'Eso lo decide el juicio.', 'Dice que su hermano está enfermo y Tomás no le daba turno.', 'Bien. Las reglas son las reglas.'],
    ['ada', 0, 'La tripulación está dividida, Comandante. La mitad quiere castigo y la otra mitad, compasión.', '¿Tú qué piensas?', '¿Cómo lo hacemos?', 'Pienso que esta nave necesita leyes.', 'Con leyes.'],
    ['ada', 0, 'Desde hoy usted será el juez. Yo me encargo de que todos respeten lo que decida.'],
  ],
  boda:[
    ['rosa', 0, '¿De verdad le parece bien, Comandante? Pensé que diría que no es momento.', 'Siempre es momento.', 'Nos vendría bien algo bonito.', '¡Eso mismo dijo Bruno!', 'Eso pienso yo.'],
    ['rosa', 0, 'Bruno me pidió matrimonio con un anillo hecho de un tornillo del motor. Lloro cada vez que lo miro.', '¿Quién los va a casar?', '¿Qué necesitan?', 'Usted, si acepta.', 'Que usted nos case.'],
    ['rosa', 0, 'Y un pastel. Del pastel me encargo yo, aunque tenga que hacerlo con raciones de emergencia.'],
  ],
  elegidos:[
    ['sato', 1, 'Gracias. No tenían por qué confiar en mí.', 'Todavía no confiamos.', '¿De qué escapabas?', 'Es justo. Yo tampoco confiaría.', 'De una nave donde todos sonríen y nadie habla.'],
    ['sato', 1, 'En las naves de Helios viven los Elegidos: gente que pagó su lugar. Les dicen que la Tierra murió por mala suerte.', '¿Y no fue así?', '¿Tú qué sabes?', 'No.', 'Lo que vi en sus archivos.'],
    ['sato', 0, 'Soy el doctor Sato. Era médico de los Elegidos. Y les traigo pruebas.'],
  ],
  pip:[
    ['pip', 1, '(Sale de un ducto, lleno de polvo, con una mochila más grande que él.) ¡No me devuelvan!', 'Nadie te va a devolver.', '¿Qué haces aquí?', '¿Lo prometes?', '¡Quiero ver la Tierra!'],
    ['pip', 1, 'En la colonia dicen que antes era azul y verde. Yo solo la vi gris, por la ventana.', 'Va a volver a ser azul.', 'Es un viaje peligroso.', '¡Entonces quiero estar cuando pase!', '¡No le tengo miedo a nada!'],
    ['pip', 0, 'Me llamo Pip. Sé arreglar cosas pequeñas y meterme donde nadie cabe. ¡Voy a ser útil, ya verá!'],
  ],
};

/* Lore principal: estos paquetes salen sí o sí. Si no los desbloqueaste antes,
   en esta misión aparece su evento como fijo y las dos opciones lo desbloquean. */
const LORE_LIMITE = {mensajes:4, colonia:4, flota:5, ia:6, naves:6, mineros:6, fantasmas:7, helios:8, elegidos:9, traidor:9, tiempo:10};

/* Evento con el que se desbloquea cada paquete (el de la bolsa general o de una misión) */
function eventoDesbloqueo(k){
  const todos = BANCO.concat(...MISIONES.map(m => m.fijos));
  return todos.find(e => [e.a, e.b].some(o => o && o.fx && o.fx.paquete === k));
}
/* Copia del evento donde las dos opciones desbloquean el paquete */
function eventoForzado(k){
  const e = eventoDesbloqueo(k); if (!e) return null;
  const c = {...e, a:{...e.a, fx:{...e.a.fx}}, b:{...e.b, fx:{...e.b.fx}}, _lore:k};
  delete c.cond; delete c.paq;
  [c.a, c.b].forEach(o => { if (!o.fx.paquete) o.fx.paquete = k; });
  return c;
}
/* Eventos que salen sí o sí en este viaje: lore atrasado y paquetes rechazados antes */
function eventosPendientes(m){
  if (m.tutorial) return [];
  const lista = [];
  Object.entries(LORE_LIMITE).forEach(([k, lim]) => { if (m.id >= lim && !tienePaq(k)) { const e = eventoForzado(k); if (e) lista.push(e); } });
  (save.rechazados || []).forEach(k => {
    if (tienePaq(k) || lista.some(e => e._lore === k)) return;
    const e = eventoDesbloqueo(k); if (e && (!PAQUETES[k] || (PAQUETES[k].desde || 0) <= m.id)) { const c = {...e}; delete c.cond; c._vuelve = k; lista.push(c); }
  });
  return lista.map((ev, i) => ({ev, en:6 + i * 9 + Math.floor(Math.random() * 4)}));
}

/* Cartas de la escena como eventos normales (sin efectos en las barras) */
function construirEscena(k){
  const E = ESCENAS[k]; if (!E) return [];
  return E.map(([pj, oculto, t, a, b, ra, rb], i) => ({pj, t, _escena:k, _oculto:!!oculto, _ultima:i === E.length - 1, _resp:[ra, rb],
    a:{l:a || 'Seguir', fx:{}}, b:{l:b || (a ? b : 'Seguir'), fx:{}}}));
}
/* Desbloquear un paquete: queda pendiente su escena, que se juega en el viaje */
function desbloquearPaquete(k){
  if (tienePaq(k)) return;
  save.paquetes = (save.paquetes || []).concat(k);
  save.rechazados = (save.rechazados || []).filter(x => x !== k);
  if (ESCENAS[k]) save.escenasPend = (save.escenasPend || []).concat(k);
  else save.animPend = (save.animPend || []).concat(k);
  guardar();
}

/* Animación: las cartas nuevas vuelan y entran al mazo */
function animarNuevasCartas(k, cb){
  const P = PAQUETES[k] || {n:''};
  const d = document.createElement('div'); d.className = 'nuevas';
  let cartas = '';
  for (let i = 0; i < 9; i++) cartas += '<div class="nc-carta" style="--i:' + i + ';--x:' + ((i % 3) - 1) * 130 + 'px;--r:' + ((i * 37) % 50 - 25) + 'deg"></div>';
  d.innerHTML = '<div class="nc-cielo">' + cartas + '</div><div class="nc-mazo"><div></div><div></div><div></div></div><strong>¡NUEVAS CARTAS!</strong><small>' + P.n + '</small>';
  const fin = () => { d.remove(); cb && cb(); };
  d.onclick = fin;
  ($('juego') || $('app')).appendChild(d);
  setTimeout(() => { if (d.isConnected) fin(); }, 3400);
}
