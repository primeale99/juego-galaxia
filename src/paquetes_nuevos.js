/* ================== PAQUETES DE EXPANSIÓN NUEVOS ==================
   La Cura · El Arca de Semillas · La Hermandad de Garra · Los Cartógrafos
   Ballenas del Vacío · El Juicio · La Boda · Los Elegidos */
Object.assign(PJ, {
  ines:{n:'Inés', r:'Guardiana del Arca de Semillas', e:'🌾', c:'#6a7a3a'},
  lupe:{n:'Lupe', r:'Primera oficial de Garra', e:'🏴‍☠️', c:'#5a3a3a'},
  tavi:{n:'Maestro Tavi', r:'Gremio de Cartógrafos', e:'🗺️', c:'#3a5a7a'},
  ballena:{n:'La Ballena', r:'Ser del vacío', e:'🐋', c:'#2a4a6a'},
  sato:{n:'Dr. Sato', r:'Desertor de Helios', e:'🥼', c:'#5a5a6a'},
});
Object.assign(FRAGMENTOS, {
  17:'El Dr. Sato: "Los elegidos duermen en naves de lujo. Creen que despertarán en una Tierra nueva, limpia de todos ustedes".',
  18:'La Ballena te muestra la Tierra antes del desastre: azul, ruidosa, viva. "Puede volver a ser así".',
  19:'En el Arca hay una semilla etiquetada con tu nombre. Alguien la guardó para ti.',
  20:'Un elegido arrepentido: "Firmé para salvarme. No sabía que el precio era el resto del mundo".',
});
Object.assign(PAQUETES, {
  cura:{n:'La Cura', d:'Tomás investiga la plaga. Si lo apoyas, puede desaparecer para siempre.', desde:4},
  arca:{n:'El Arca de Semillas', d:'Una bóveda en órbita con semillas de toda la Tierra.', desde:3},
  garra:{n:'La Hermandad de Garra', d:'La historia del Capitán Garra y su tripulación pirata.', desde:4},
  cartografos:{n:'Los Cartógrafos', d:'Yun y el gremio que dibuja los mapas de las estrellas.', desde:5},
  ballenas:{n:'Ballenas del Vacío', d:'Seres cósmicos y sabios que dan vida y cumplen deseos.', desde:7},
  juicio:{n:'El Juicio', d:'Delitos y disputas a bordo que tú tienes que juzgar.', desde:3},
  boda:{n:'La Boda', d:'Rosa y Bruno se quieren casar en pleno viaje.', desde:4},
  elegidos:{n:'Los Elegidos', d:'Gente de las naves de Helios que deserta y cuenta la verdad.', desde:8},
});
Object.assign(COMODINES, {
  lazo:{n:'Lazo de la Boda', e:'💍', prot:'mor', d:'El amor de Rosa y Bruno une a la tripulación: si hay motín, te salva una vez.'},
  bandera:{n:'Bandera de Garra', e:'🏴‍☠️', prot:'cas', d:'Los piratas de Garra te cubren: si el Casco se rompe, te salvan una vez.'},
  deseo:{n:'Deseo de la Ballena', e:'🐋', d:'Si cualquier barra llega a 0 o se llena, la Ballena la devuelve al centro una vez.'},
});
Object.assign(EFECTOS, {
  persecucion:{n:'Persecución pirata', e:'⚓', stat:'cas', cada:4, dura:20, pj:'nico', fix:'Los piratas de Garra siguen detrás de nosotros. ¿Les tendemos una trampa?', costo:{com:-2}},
  semillas:{n:'Invernadero del Arca', e:'🌻', stat:'pla', mas:'oxi', cada:5, dura:30, pj:'ines', fix:'Mantener las semillas vivas cuesta plata. ¿Las guardamos en frío?', costo:{}},
});

BANCO.push(
 /* ---------- desbloqueos ---------- */
 {pj:'tomas', t:'Encontré algo raro en la sangre de los que tuvieron la plaga. Tal vez se pueda curar.', a:{l:'Investiga', fx:{paquete:'cura', ret:1}}, b:{l:'No hay tiempo', fx:{}}, cond:() => enMision('cura') && !tienePaq('cura'), raro:0.5},
 {pj:'mara', t:'Una estación en órbita transmite: "Bóveda Global de Semillas. Se aceptan visitas".', a:{l:'Ir a verla', fx:{paquete:'arca', ret:1}}, b:{l:'Seguir', fx:{}}, cond:() => enMision('arca') && !tienePaq('arca'), raro:0.5},
 {pj:'garra', t:'Otra vez tú. Me caes bien. Ven a mi nave: hay ron de verdad.', a:{l:'Aceptar la invitación', fx:{paquete:'garra', mor:1}}, b:{l:'Rechazar', fx:{}}, cond:() => enMision('garra') && !tienePaq('garra'), raro:0.5},
 {pj:'yun', t:'Mi gremio busca exploradores para mapear el sistema. ¿Te interesa?', a:{l:'Unirse al gremio', fx:{paquete:'cartografos', pla:-1}}, b:{l:'No', fx:{}}, cond:() => enMision('cartografos') && !tienePaq('cartografos'), raro:0.5},
 {pj:'nico', t:'Hay algo enorme moviéndose frente a nosotros. ¿Es… una ballena?', a:{l:'Acercarse despacio', fx:{paquete:'ballenas', mor:2}}, b:{l:'Alejarse', fx:{}}, cond:() => enMision('ballenas') && !tienePaq('ballenas'), raro:0.4},
 {pj:'ada', t:'Atraparon a alguien robando medicinas. La tripulación quiere un juicio.', a:{l:'Hacer un juicio', fx:{paquete:'juicio', ret:1}}, b:{l:'Castigarlo sin juicio', fx:{mor:-2}}, cond:() => enMision('juicio') && !tienePaq('juicio'), raro:0.5},
 {pj:'rosa', t:'Comandante… Bruno y yo nos queremos casar. Aquí, en la nave.', a:{l:'¡Felicidades!', fx:{paquete:'boda', mor:2}}, b:{l:'No es momento', fx:{mor:-2}}, cond:() => enMision('boda') && !tienePaq('boda'), raro:0.5},
 {pj:'sato', t:'Mi nombre es Sato. Era médico de Helios. Escapé de una de sus naves. ¿Me dejan subir?', a:{l:'Dejarlo subir', fx:{paquete:'elegidos', oxi:-1}}, b:{l:'No confiamos en Helios', fx:{}}, cond:() => enMision('elegidos') && !tienePaq('elegidos'), raro:0.5},

 /* ---------- 🧪 La Cura ---------- */
 {paq:'cura', pj:'tomas', t:'Para estudiar la plaga necesito muestras de los que se enfermaron.', a:{l:'Que donen sangre', fx:{mor:-1, flag:'curaPaso1', nota:'Tomás guardó las muestras.'}}, b:{l:'No forzar a nadie', fx:{mor:1}}},
 {paq:'cura', pj:'tomas', t:'Mi laboratorio es muy pequeño. Necesito equipo nuevo.', a:{l:'Comprarlo', fx:{pla:-3, flag:'curaPaso2'}}, b:{l:'Arréglate con lo que hay', fx:{chance:[[0.5,{nota:'Tomás avanzó igual, más lento.'}],[0.5,{mor:-1, nota:'Tomás se frustró.'}]]}}},
 {paq:'cura', pj:'elena', t:'Puedo ayudar a Tomás con la cura. Pero necesito Datos estelares de planetas con bacterias.', a:{l:'Ayudarlo', fx:{ret:1, flag:'curaPaso3'}}, b:{l:'Elena tiene otras tareas', fx:{}}, cond:() => tienePaq('cientifica')},
 {paq:'cura', pj:'tomas', t:'Tengo una vacuna. No sé si funciona. Alguien tiene que probarla primero.', a:{l:'Probarla yo', fx:{chance:[[0.7,{mor:3, flag:'curaPaso4', nota:'¡Funciona!'}],[0.3,{oxi:-2, nota:'Fiebre alta durante días. Pero aprendieron algo.'}]]}}, b:{l:'Esperar más pruebas', fx:{ret:1}}},
 {paq:'cura', pj:'tomas', t:'¡Lo logré! La cura está lista. Puedo darla a todas las naves sobrevivientes.', a:{l:'Compartirla gratis', fx:{mor:3, cura:true}}, b:{l:'Venderla', fx:{pla:5, mor:-2, cura:true}}, cond:() => V.flags.has('curaPaso4') || tienePista('curaPaso4')},
 {paq:'cura', pj:'colonos', t:'Supimos que tienen una cura. Nuestra flota está enferma.', a:{l:'Darles medicina', fx:{oxi:-2, mor:2}}, b:{l:'No alcanza para todos', fx:{mor:-2}}},
 {paq:'cura', pj:'tomas', t:'¿Y si la plaga no fue natural? Tiene marcas de laboratorio.', a:{l:'Seguir investigando', fx:{res:{'Datos estelares':2}, mor:-1}}, b:{l:'No quiero saberlo', fx:{}}},
 {paq:'cura', pj:'tomas', t:'Me quedo sin dormir trabajando. Necesito ayuda en la enfermería.', a:{l:'Asignarle a alguien', fx:{mor:-1, oxi:1}}, b:{l:'Que descanse un día', fx:{ret:1, mor:1}}},
 {paq:'cura', pj:'tomas', t:'Con lo que aprendí de la plaga, puedo fabricar un kit de reanimación.', a:{l:'Fabricarlo', fx:{oxi:-2, comodin:'salvavidas'}}, b:{l:'No', fx:{}}, cond:() => !save.comodines.salvavidas},
 {paq:'cura', pj:'agente', t:'Helios quiere comprar su cura. Pagaremos lo que pidan.', a:{l:'Vendérsela', fx:{pla:5, mor:-3}}, b:{l:'Jamás', fx:{mor:2}}, cond:() => !!save.cura},

 /* ---------- 🌱 El Arca de Semillas ---------- */
 {paq:'arca', pj:'ines', t:'Soy Inés, guardiana del Arca. Aquí hay semillas de cada planta de la Tierra. Diez mil años de agricultura.', a:{l:'"Queremos devolverlas a la Tierra"', fx:{mor:2, frag:19}}, b:{l:'"¿Cuánto valen?"', fx:{mor:-1}}},
 {paq:'arca', pj:'ines', t:'Puedo darles semillas, pero el Arca necesita energía para seguir fría.', a:{l:'Darle energía', fx:{com:-2, res:{'Bioenergía':4}}}, b:{l:'No podemos', fx:{}}},
 {paq:'arca', pj:'ines', t:'Si tienen un invernadero en la nave, puedo enseñarles a mantener las semillas vivas.', a:{l:'Aprender', fx:{efecto:'semillas'}}, b:{l:'Más adelante', fx:{}}, cond:() => !V.efectos.some(e => e.k === 'semillas')},
 {paq:'arca', pj:'ines', t:'Las semillas necesitan suelo y agua de verdad. Cuando la Tierra esté lista, el Arca bajará con ustedes.', a:{l:'Prometérselo', fx:{mor:2, arca:true}}, b:{l:'No sabemos si llegaremos', fx:{mor:-1}}},
 {paq:'arca', pj:'rosa', t:'¡Inés me regaló semillas de tomate! ¿Puedo plantarlas en la cocina?', a:{l:'Claro', fx:{mor:2, oxi:1}}, b:{l:'Necesitamos el espacio', fx:{mor:-1}}},
 {paq:'arca', pj:'kiro', t:'Hay coleccionistas que pagarían fortunas por semillas extintas.', a:{l:'Vender algunas', fx:{pla:4, mor:-3}}, b:{l:'Ni lo pienses', fx:{mor:1}}},
 {paq:'arca', pj:'ines', t:'Piratas intentan robar el Arca. ¡Ayúdennos!', a:{l:'Defenderla', fx:{cas:-3, mor:3, res:{'Bioenergía':3}}}, b:{l:'No podemos pelear', fx:{mor:-3}}},
 {paq:'arca', pj:'elena', t:'Puedo cruzar semillas del Arca para que crezcan en suelo pobre.', a:{l:'Hacerlo', fx:{ret:1, res:{'Bioenergía':3}}}, b:{l:'No mezcles nada', fx:{}}, cond:() => tienePaq('cientifica')},
 {paq:'arca', pj:'ines', t:'Esta semilla es de un árbol que vivía mil años. Es la última.', a:{l:'Cuidarla en la nave', fx:{mor:2, oxi:-1}}, b:{l:'Que se quede en el Arca', fx:{}}},
 {paq:'arca', pj:'ines', t:'¿Sabían que en el Arca hay una semilla con su nombre?', a:{l:'Verla', fx:{frag:19, mor:1}}, b:{l:'Es un error', fx:{}}},

 /* ---------- 🏴‍☠️ La Hermandad de Garra ---------- */
 {paq:'garra', pj:'garra', t:'Antes del desastre yo era capitán de un carguero. Helios me dejó fuera de la lista.', a:{l:'"A nosotros nos usaron"', fx:{mor:1, garra:1}}, b:{l:'"Eso no justifica robar"', fx:{garra:-1}}},
 {paq:'garra', pj:'lupe', t:'El capitán no lo dice, pero tiene a cuarenta personas que alimentar en su nave.', a:{l:'Mandarles comida', fx:{oxi:-2, garra:1}}, b:{l:'No es mi problema', fx:{garra:-1}}},
 {paq:'garra', pj:'garra', t:'Un trabajo: asaltamos un carguero de Helios. Mitad y mitad.', a:{l:'Aceptar', fx:{pla:4, cas:-2, garra:1}}, b:{l:'No', fx:{garra:-1}}},
 {paq:'garra', pj:'lupe', t:'Hay un traidor en la tripulación de Garra. Si nos ayudan a encontrarlo, se lo debemos.', a:{l:'Ayudar', fx:{ret:1, garra:1}}, b:{l:'No nos metemos', fx:{}}},
 {paq:'garra', pj:'garra', t:'Te debo una. Toma este mapa: rutas de contrabando que Helios no vigila.', a:{l:'Aceptarlo', fx:{adv:2, garra:1}}, b:{l:'No necesito favores de piratas', fx:{garra:-1}}},
 {paq:'garra', pj:'ada', t:'La tripulación no confía en los piratas. Dicen que nos van a traicionar.', a:{l:'"Garra es de fiar"', fx:{mor:-1}}, b:{l:'"Tienen razón, cuidado"', fx:{mor:1, garra:-1}}},
 {paq:'garra', pj:'garra', t:'Se acabó el juego. ¿Navegamos juntos o somos enemigos?', a:{l:'Juntos', fx:{garraFinal:true}}, b:{l:'Juntos', fx:{garraFinal:true}}, cond:() => !save.garraDestino},
 {paq:'garra', pj:'garra', t:'¡Ja! Mis chicos vigilan tu espalda, socio.', a:{l:'Brindar con ellos', fx:{mor:2, oxi:-1}}, b:{l:'Seguir trabajando', fx:{}}, cond:() => save.garraDestino === 'aliado'},
 {paq:'garra', pj:'lupe', t:'Rompiste el trato. Garra no perdona.', a:{l:'Pagar para que se vaya', fx:{pla:-4}}, b:{l:'Pelear', fx:{cas:-3}}, cond:() => save.garraDestino === 'enemigo'},
 {paq:'garra', pj:'garra', t:'Encontramos un barco de Helios a la deriva. Tú eliges qué hacemos con su carga.', a:{l:'Repartirla con los colonos', fx:{mor:2}}, b:{l:'Quedárnosla', fx:{pla:4}}, cond:() => save.garraDestino === 'aliado'},

 /* ---------- 🗺️ Los Cartógrafos ---------- */
 {paq:'cartografos', pj:'tavi', t:'Soy Tavi, maestro cartógrafo. Cada mapa que traigan vale oro para el gremio.', a:{l:'Venderle nuestros mapas', fx:{pla:3}}, b:{l:'Compartirlos gratis', fx:{mor:1, res:{'Datos estelares':2}}}},
 {paq:'cartografos', pj:'yun', t:'Expedición: un cometa que nadie vio en mil años. Se acerca ahora.', a:{l:'Ir a verlo', fx:{ret:2, chance:[[0.6,{carta:'Cometa Halley', nota:'Era el cometa Halley.'}],[0.4,{nota:'El cometa ya se había alejado.'}]]}}, b:{l:'Otra vez será', fx:{}}},
 {paq:'cartografos', pj:'tavi', t:'Este mapa marca un atajo que solo conocen tres personas vivas.', a:{l:'Comprarlo', fx:{pla:-2, adv:3}}, b:{l:'No', fx:{}}},
 {paq:'cartografos', pj:'yun', t:'Hay una nube de cometas de hielo azul. Muy rara.', a:{l:'Estudiarla', fx:{ret:1, chance:[[0.5,{carta:'Cometa Hale-Bopp', nota:'¡El Hale-Bopp!'}],[0.5,{res:{Hielo:3}}]]}}, b:{l:'Seguir', fx:{}}},
 {paq:'cartografos', pj:'mara', t:'Tavi dice que mis mapas tienen errores. ¡No es verdad!', a:{l:'Defender a Mara', fx:{mor:1}}, b:{l:'Revisarlos juntos', fx:{ret:1, adv:1}}},
 {paq:'cartografos', pj:'tavi', t:'El gremio dibuja un mapa de todas las naves sobrevivientes. ¿Ponemos la suya?', a:{l:'Sí', fx:{mor:2, chance:[[0.3,{efecto:'persecucion', nota:'Los piratas vieron el mapa.'}]]}}, b:{l:'Mejor no aparecer', fx:{}}},
 {paq:'cartografos', pj:'yun', t:'Encontré una zona del mapa marcada "PROHIBIDO — HELIOS".', a:{l:'Entrar', fx:{res:{'Datos estelares':3}, cas:-2}}, b:{l:'Respetarla', fx:{}}},
 {paq:'cartografos', pj:'tavi', t:'Una lluvia de meteoros pasará por aquí. El gremio paga por fotografiarla.', a:{l:'Fotografiarla', fx:{pla:2, chance:[[0.5,{carta:'Lluvia de Meteoros'}]]}}, b:{l:'Muy peligroso', fx:{}}},
 {paq:'cartografos', pj:'yun', t:'¿Sabes por qué dibujamos mapas? Para que alguien sepa volver.', a:{l:'"Para volver a la Tierra"', fx:{mor:2}}, b:{l:'"Para no perderse"', fx:{mor:1}}},
 {paq:'cartografos', pj:'tavi', t:'Les regalo el sello del gremio. Las naves amigas les darán paso.', a:{l:'Aceptarlo', fx:{adv:1, mor:1}}, b:{l:'No hace falta', fx:{}}},

 /* ---------- 🐋 Ballenas del Vacío ---------- */
 {paq:'ballenas', pj:'ballena', t:'…pequeños… viajeros… ¿qué buscan tan lejos de su hogar?', a:{l:'"Queremos devolverle la vida"', fx:{mor:2, frag:18}}, b:{l:'"Solo sobrevivir"', fx:{mor:1}}},
 {paq:'ballenas', pj:'ballena', t:'Donde nado, nace la vida. Puedo dejar un poco en su nave.', a:{l:'Aceptar', fx:{oxi:3, res:{'Bioenergía':4}}}, b:{l:'Tenemos miedo', fx:{}}},
 {paq:'ballenas', pj:'ballena', t:'Pidan un deseo, viajeros. Solo uno.', a:{l:'"Que mi nave aguante"', fx:{cas:4, com:2}}, b:{l:'"Guardarlo para cuando lo necesite"', fx:{comodin:'deseo'}}, cond:() => !save.comodines.deseo},
 {paq:'ballenas', pj:'ballena', t:'Su mundo duerme. No está muerto. Escuchen…', a:{l:'Escuchar', fx:{mor:3, ret:1}}, b:{l:'No entendemos', fx:{}}},
 {paq:'ballenas', pj:'kiro', t:'Hay cazadores que pagarían una fortuna por una ballena.', a:{l:'Delatarla', fx:{pla:5, mor:-4, ballenaTraicion:true}}, b:{l:'Jamás', fx:{mor:2}}},
 {paq:'ballenas', pj:'elena', t:'Las ballenas comen polvo de estrellas y dejan atrás… semillas de vida. Es increíble.', a:{l:'Estudiarlas', fx:{res:{'Datos estelares':2, 'Bioenergía':2}}}, b:{l:'Dejarlas en paz', fx:{mor:1}}},
 {paq:'ballenas', pj:'ballena', t:'Mi cría se perdió entre los anillos. ¿La buscarían?', a:{l:'Buscarla', fx:{ret:2, mor:3, carta:'Canto de la Ballena'}}, b:{l:'No podemos', fx:{mor:-2}}},
 {paq:'ballenas', pj:'ballena', t:'ÉXODO me teme. No entiende lo que no puede calcular.', a:{l:'"Ayúdanos contra ÉXODO"', fx:{mor:2, res:{'Polvo estelar':2}}}, b:{l:'"No queremos meterte en esto"', fx:{mor:1}}},
 {paq:'ballenas', pj:'ballena', t:'Cantaré para su tripulación. Dormirán como no lo hacen desde hace años.', a:{l:'Escuchar el canto', fx:{mor:3, oxi:1, ret:1}}, b:{l:'Seguir de guardia', fx:{}}},
 {paq:'ballenas', pj:'ballena', t:'Cuando su mundo despierte, iré a verlo. Prometido.', a:{l:'Te esperaremos', fx:{mor:2}}, b:{l:'Ojalá', fx:{mor:1}}},

 /* ---------- ⚖️ El Juicio ---------- */
 {paq:'juicio', pj:'ada', t:'El que robó medicinas dice que eran para su hermana enferma.', a:{l:'Perdonarlo', fx:{mor:1, oxi:-1}}, b:{l:'Castigarlo', fx:{mor:-1}}},
 {paq:'juicio', pj:'ada', t:'Dos tripulantes pelearon por el mismo camarote.', a:{l:'Sortearlo', fx:{chance:[[0.5,{mor:1}],[0.5,{mor:-1}]]}}, b:{l:'Que lo compartan', fx:{mor:-1}}},
 {paq:'juicio', pj:'kiro', t:'Alguien gastó plata de la nave en apuestas.', a:{l:'Que lo devuelva trabajando', fx:{pla:1, mor:-1}}, b:{l:'Perdonarlo esta vez', fx:{pla:-2, mor:1}}},
 {paq:'juicio', pj:'ada', t:'Los oficiales comen mejor que el resto. La tripulación protesta.', a:{l:'Misma comida para todos', fx:{mor:3, oxi:-1}}, b:{l:'Los oficiales trabajan más', fx:{mor:-3}}},
 {paq:'juicio', pj:'bruno', t:'Un mecánico se durmió de guardia y casi explota un motor.', a:{l:'Castigo fuerte', fx:{mor:-2, cas:1}}, b:{l:'Turnos más cortos', fx:{ret:1, mor:1}}},
 {paq:'juicio', pj:'ada', t:'Un tripulante quiere irse con la nave de los colonos.', a:{l:'Dejarlo ir', fx:{mor:-1, oxi:1}}, b:{l:'Prohibirlo', fx:{mor:-2}}},
 {paq:'juicio', pj:'tomas', t:'Alguien se niega a vacunarse y pone en riesgo a todos.', a:{l:'Obligarlo', fx:{mor:-2}}, b:{l:'Aislarlo', fx:{mor:-1, ret:1}}},
 {paq:'juicio', pj:'ada', t:'La tripulación propone escribir leyes para la nave.', a:{l:'Escribirlas juntos', fx:{mor:3, ret:1}}, b:{l:'Aquí manda la comandante', fx:{mor:-2}}},
 {paq:'juicio', pj:'kiro', t:'Un pasajero ofrece plata a cambio de un camarote privado.', a:{l:'Aceptar', fx:{pla:3, mor:-2}}, b:{l:'Aquí todos son iguales', fx:{mor:2}}},
 {paq:'juicio', pj:'ada', t:'Atraparon a un espía de Helios. ¿Qué hacemos con él?', a:{l:'Interrogarlo', fx:{res:{'Datos estelares':2}, mor:-1}}, b:{l:'Dejarlo en una cápsula', fx:{mor:1}}, cond:() => tienePaq('helios')},

 /* ---------- 💍 La Boda ---------- */
 {paq:'boda', pj:'rosa', t:'¿Puedo usar harina de reserva para el pastel de bodas?', a:{l:'Claro', fx:{mor:2, oxi:-1}}, b:{l:'Un pastel pequeño', fx:{mor:1}}},
 {paq:'boda', pj:'bruno', t:'No sé bailar. ¿Alguien me enseña antes de la boda?', a:{l:'Clases para todos', fx:{mor:2, ret:1}}, b:{l:'Que aprenda solo', fx:{nota:'Bruno practica con una llave inglesa.'}}},
 {paq:'boda', pj:'ada', t:'¿Quién los casa? Tú eres la máxima autoridad de la nave.', a:{l:'Casarlos yo', fx:{mor:2}}, b:{l:'Que lo haga Ada', fx:{mor:1}}},
 {paq:'boda', pj:'kiro', t:'Una boda cuesta plata: flores de invernadero, música, comida.', a:{l:'Pagar todo', fx:{pla:-3, mor:3}}, b:{l:'Algo sencillo', fx:{mor:1}}},
 {paq:'boda', pj:'rosa', t:'Quiero que la boda sea frente a la ventana, mirando la Tierra.', a:{l:'Así será', fx:{mor:2}}, b:{l:'Mejor mirando las estrellas', fx:{mor:1}}},
 {paq:'boda', pj:'ada', t:'¡Hoy es la boda! Toda la tripulación está lista.', a:{l:'Celebrar en grande', fx:{mor:4, oxi:-1, ret:1, comodin:'lazo', carta:'Eclipse'}}, b:{l:'Celebración rápida', fx:{mor:2, comodin:'lazo'}}, cond:() => !save.comodines.lazo && !save.bodaHecha},
 {paq:'boda', pj:'bruno', t:'Rosa me cocinó el desayuno. Hace años no estaba tan feliz.', a:{l:'Alegrarse por él', fx:{mor:2}}, b:{l:'"Al trabajo, recién casado"', fx:{cas:1}}, cond:() => !!save.bodaHecha},
 {paq:'boda', pj:'rosa', t:'Bruno y yo queremos adoptar a Cometa oficialmente.', a:{l:'¡Claro!', fx:{mor:2}}, b:{l:'Cometa es de todos', fx:{mor:1}}, cond:() => !!save.bodaHecha && tienePaq('gato')},
 {paq:'boda', pj:'nico', t:'Ahora todos quieren casarse. Ya van tres parejas.', a:{l:'Una boda por mes', fx:{mor:2, oxi:-1}}, b:{l:'Primero la misión', fx:{mor:-1}}, cond:() => !!save.bodaHecha},

 /* ---------- 🏛️ Los Elegidos ---------- */
 {paq:'elegidos', pj:'sato', t:'Los elegidos duermen en naves de lujo. Creen que despertarán en una Tierra limpia.', a:{l:'Seguir escuchando', fx:{frag:17, mor:-1}}, b:{l:'No quiero saber más', fx:{}}},
 {paq:'elegidos', pj:'sato', t:'Puedo curar a su tripulación. Sé cosas que Helios no enseñaba.', a:{l:'Dejarlo trabajar', fx:{oxi:2, mor:1}}, b:{l:'Tomás es nuestro médico', fx:{}}},
 {paq:'elegidos', pj:'sato', t:'Hay más como yo. Elegidos que despertaron y quieren desertar.', a:{l:'Ayudarlos a escapar', fx:{ret:2, mor:2, oxi:-2}}, b:{l:'Es demasiado riesgo', fx:{}}},
 {paq:'elegidos', pj:'agente', t:'Devuelvan al doctor Sato y no habrá problemas.', a:{l:'Entregarlo', fx:{mor:-4}}, b:{l:'Nunca', fx:{mor:2, chance:[[0.5,{cas:-3}]]}}},
 {paq:'elegidos', pj:'sato', t:'Tengo los planos de las naves de Helios. Conozco sus puntos débiles.', a:{l:'Estudiarlos', fx:{res:{'Datos estelares':3}}}, b:{l:'No vamos a atacar', fx:{}}},
 {paq:'elegidos', pj:'colonos', t:'Un elegido arrepentido pide perdón por haberse salvado.', a:{l:'Perdonarlo', fx:{mor:2, frag:20}}, b:{l:'No es a nosotros a quien debe pedírselo', fx:{frag:20}}},
 {paq:'elegidos', pj:'sato', t:'Los elegidos llevan joyas y plata de la Tierra vieja. Ya no les sirven.', a:{l:'Pedirles una donación', fx:{pla:4}}, b:{l:'No tocar nada', fx:{mor:1}}},
 {paq:'elegidos', pj:'ada', t:'La tripulación no quiere a un hombre de Helios a bordo.', a:{l:'Defender a Sato', fx:{mor:-2}}, b:{l:'Que se vaya', fx:{mor:1}}},
 {paq:'elegidos', pj:'sato', t:'Lo que más me pesa: yo hice la lista médica. Yo decidí quién estaba sano para salvarse.', a:{l:'"Puedes empezar a repararlo"', fx:{mor:1}}, b:{l:'"Eso no se repara"', fx:{mor:-1}}},
 {paq:'elegidos', pj:'sato', t:'Sé cómo despertar a los elegidos dormidos. Podrían ayudar a terraformar.', a:{l:'Despertarlos', fx:{mor:-1, res:{Metal:3, 'Bioenergía':3}}}, b:{l:'Que sigan durmiendo', fx:{}}},
);
