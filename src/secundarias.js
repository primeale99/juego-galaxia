/* ================== MISIONES SECUNDARIAS ==================
   Viajes cortos y opcionales a las lunas y rincones del sistema. Se abren al completar
   la misión de su planeta. Cada una tiene su historia, su escena de llegada y su premio.
   Cuatro guardan fragmentos de memoria: el final secreto exige explorarlas. */
Object.assign(FRAGMENTOS, {
  21:'En la base abandonada de Fobos hay una credencial de Helios con tu foto. El cargo dice: "Arquitecto principal".',
  22:'El registro de la antena de Ío: tu llave abrió esta puerta muchas veces, mucho antes del cielo rojo.',
  23:'Entre las naves muertas de Calisto hay una cápsula vacía con tu nombre. Nunca subiste a ella.',
  24:'En los acantilados de Miranda, un mensaje con tu voz: "Si estás oyendo esto, ya no recuerdas. Bien. Era la única forma."',
});
FINALES_H.recuerdas.pista = 'Secreto: llega a Génesis con todos los fragmentos de memoria. Algunos están en las misiones secundarias.';

const SEC = (o) => ({control:[], cartas:40, logros:[], sec:true, final:{pj:'ada', t:'Misión cumplida. Volvamos a la ruta principal.', a:{l:'Volver', fx:{mor:1}}, b:{l:'Una última mirada', fx:{mor:1}}}, ...o});
const SECUNDARIAS = [
 SEC({id:'s_fobos', base:5, nombre:'Fobos', dias:120, dura:'4 meses', carta:'Fobos', premio:{frag:21}, premioTxt:'Fragmento de memoria',
  intro:'Fobos cae hacia Marte un poco cada año. Antes de que se rompa, alguien quiere saber qué guardaba Helios ahí.',
  fijos:[
   {pj:'nico', t:'Fobos es tan chiquito que si salto muy fuerte, salgo volando al espacio.', a:{l:'"No lo intentes"', fx:{mor:1}}, b:{l:'"Atado a un cable, sí"', fx:{mor:2, oxi:-1}}},
   {pj:'kael', t:'La Flota nunca entró a esa base. Dicen que las puertas reconocen a quien entra.', a:{l:'"Iremos igual"', fx:{mor:-1}}, b:{l:'"¿Reconocen cómo?"', fx:{nota:'Kael no lo sabe. Nadie volvió para contarlo.'}}},
   {pj:'bruno', t:'El suelo está lleno de grietas. Marte lo está tirando hacia abajo.', a:{l:'Aterrizar con cuidado', fx:{ret:1}}, b:{l:'Aterrizar rápido', fx:{cas:-2, adv:1}}},
   {pj:'ivan', t:'Hay energía en la base. Alguien la dejó encendida todo este tiempo.', a:{l:'Robarla para la nave', fx:{com:2, res:{'Energía':2}}}, b:{l:'No tocar nada', fx:{}}},
   {pj:'tomas', t:'El aire de la base es viejo, pero respirable. Huele a desinfectante.', a:{l:'Usar los trajes igual', fx:{oxi:-1}}, b:{l:'Quitarse los cascos', fx:{oxi:1, chance:[[0.3,{mor:-2, nota:'Dos tripulantes se marearon.'}]]}}},
   {pj:'kiro', t:'Hay cajas de suministros de Helios. Con el logo y todo.', a:{l:'Llevárnoslas', fx:{pla:2, res:{Metal:2}}}, b:{l:'Podrían estar rastreadas', fx:{}}},
  ]}),
 SEC({id:'s_deimos', base:5, nombre:'Deimos', dias:90, dura:'3 meses', carta:'Deimos', premio:{aliado:'Desertores de la Flota'}, premioTxt:'Aliados: los Desertores de la Flota',
  intro:'En Deimos se esconden los soldados que abandonaron a Kael. Kael no debe enterarse de que fuiste.',
  fijos:[
   {pj:'nico', t:'Deimos es tan pequeña que desde ahí Marte parece una pared roja.', a:{l:'Mirarla', fx:{mor:1}}, b:{l:'Seguir', fx:{}}},
   {pj:'kiro', t:'Si Kael se entera de que hablamos con desertores, se acabó la amistad con Marte.', a:{l:'"Que no se entere"', fx:{mor:-1}}, b:{l:'"Le diremos la verdad después"', fx:{mor:1}}},
   {pj:'bruno', t:'Los desertores tienen la nave rota. Nos piden piezas.', a:{l:'Dárselas', fx:{cas:-2, mor:2}}, b:{l:'Venderlas', fx:{pla:2}}},
   {pj:'tomas', t:'Hay heridos entre ellos. Algunos no ven a un médico hace años.', a:{l:'Curarlos', fx:{oxi:-2, mor:2}}, b:{l:'No podemos con todos', fx:{mor:-2}}},
   {pj:'ada', t:'Uno de ellos dice que se fue porque Kael lo obligó a dejar a su familia en la Tierra.', a:{l:'Escucharlo', fx:{mor:1}}, b:{l:'"Todos dejamos a alguien"', fx:{mor:-1}}},
   {pj:'mara', t:'Conocen rutas secretas alrededor de Marte. Podrían enseñarnos.', a:{l:'Aprenderlas', fx:{ret:1, adv:1}}, b:{l:'Ya tenemos mapas', fx:{}}},
  ]}),
 SEC({id:'s_olimpo', base:5, nombre:'Monte Olimpo', dias:120, dura:'4 meses', carta:'Escuadrón de Kael', premio:{comodin:'pacto'}, premioTxt:'Comodín Pacto de la Tripulación',
  intro:'Kael te invita a subir el volcán más alto del sistema. Dice que desde arriba se piensa mejor.',
  fijos:[
   {pj:'kael', t:'Veintidós kilómetros de subida. Mis soldados lo hacen en una semana. ¿Y ustedes?', a:{l:'"En menos"', fx:{adv:1, oxi:-2}}, b:{l:'"A nuestro ritmo"', fx:{ret:1}}},
   {pj:'tomas', t:'El aire es tan fino que algunos se marean al caminar.', a:{l:'Descansar seguido', fx:{ret:1, oxi:-1}}, b:{l:'Seguir subiendo', fx:{mor:-1, oxi:-1}}},
   {pj:'rosa', t:'Hice sopa para todos, la de los domingos. En el volcán sabe distinto.', a:{l:'Compartirla con los soldados', fx:{mor:3}}, b:{l:'Solo para la tripulación', fx:{mor:1}}},
   {pj:'kael', t:'Mi padre decía que el que llega primero a la cima es el que menos miró el camino.', a:{l:'"Tenía razón"', fx:{mor:1}}, b:{l:'"Yo prefiero llegar"', fx:{adv:1}}},
   {pj:'bruno', t:'Una tormenta de polvo viene subiendo por la ladera.', a:{l:'Refugiarse en una cueva', fx:{ret:1}}, b:{l:'Subir más rápido', fx:{chance:[[0.5,{cas:-2, nota:'La tormenta los alcanzó a mitad de camino.'}],[0.5,{adv:1}]]}}},
   {pj:'ada', t:'Los soldados y la tripulación ya cantan las mismas canciones.', a:{l:'Cantar con ellos', fx:{mor:2}}, b:{l:'Dejarlos', fx:{mor:1}}},
  ]}),
 SEC({id:'s_vesta', base:6, nombre:'Vesta', dias:150, dura:'5 meses', carta:'Vesta', premio:{comodin:'caja'}, premioTxt:'Comodín Caja Secreta',
  intro:'La mina más grande de los Mineros Libres está en Vesta. Dusty dice que guarda un secreto que no le cuenta a nadie.',
  fijos:[
   {pj:'dusty', t:'Bienvenidos a Vesta. Aquí trabajamos de noche, que es casi siempre.', a:{l:'"Muéstranos la mina"', fx:{ret:1}}, b:{l:'"¿Cuál es el secreto?"', fx:{nota:'Dusty se ríe. "Paciencia, Comandante."'}}},
   {pj:'kiro', t:'Los mineros venden metal a mitad de precio si les ayudamos a sacarlo.', a:{l:'Ayudar', fx:{ret:1, res:{Metal:3}, pla:-1}}, b:{l:'Solo mirar', fx:{}}},
   {pj:'bruno', t:'Un túnel se derrumbó. Hay mineros atrapados del otro lado.', a:{l:'Rescatarlos', fx:{cas:-2, mor:3}}, b:{l:'Esperar a los mineros', fx:{mor:-2, ret:1}}},
   {pj:'elena', t:'Las rocas de Vesta tienen pedazos de otros planetas. Es un museo del sistema.', a:{l:'Tomar muestras', fx:{res:{'Datos estelares':2}}}, b:{l:'No hay tiempo', fx:{}}},
   {pj:'dusty', t:'Ya, se los cuento: debajo de la mina guardamos todo lo que ganamos. Para cuando la Tierra vuelva.', a:{l:'"Es un buen plan"', fx:{mor:2}}, b:{l:'"¿Y si alguien lo roba?"', fx:{nota:'"Para eso están ustedes", dice Dusty.'}}},
   {pj:'ivan', t:'La gravedad de Vesta es tan baja que las herramientas flotan si las sueltas.', a:{l:'Atarlas', fx:{ret:1}}, b:{l:'Tener cuidado', fx:{chance:[[0.4,{pla:-1, nota:'Se fueron flotando dos llaves inglesas.'}]]}}},
  ]}),
 SEC({id:'s_halley', base:6, nombre:'Cometa Halley', dias:180, dura:'6 meses', carta:'Cometa Halley', premio:{res:{Hielo:10}}, premioTxt:'10 de Hielo antiguo',
  intro:'El Cometa Halley pasa cerca. Su hielo es más viejo que la Tierra, y la Tierra lo va a necesitar.',
  fijos:[
   {pj:'nico', t:'Perseguir un cometa es como perseguir un tren que no frena nunca.', a:{l:'Ir a toda velocidad', fx:{com:-2, adv:1}}, b:{l:'Calcular la ruta', fx:{ret:1}}},
   {pj:'lira', t:'La cola del cometa nos llena los filtros de polvo.', a:{l:'Limpiarlos', fx:{ret:1, oxi:1}}, b:{l:'Seguir así', fx:{oxi:-2}}},
   {pj:'elena', t:'Este hielo tiene agua de cuando nació el Sistema Solar. Es lo más antiguo que vamos a tocar.', a:{l:'Guardar una muestra', fx:{res:{'Datos estelares':1}, mor:1}}, b:{l:'Todo para la Tierra', fx:{res:{Hielo:2}}}},
   {pj:'bruno', t:'Para cargar el hielo hay que anclar la nave al cometa.', a:{l:'Anclarla', fx:{cas:-2}}, b:{l:'Usar el brazo largo', fx:{ret:1}}},
   {pj:'rosa', t:'¡Hice helado con hielo de cometa! Bueno, más o menos helado.', a:{l:'Probarlo', fx:{mor:2}}, b:{l:'"¿Es seguro?"', fx:{nota:'Rosa se ofende un poco.', mor:-1}}},
   {pj:'ada', t:'Mi abuela vio este cometa cuando era niña. Pasa cada 76 años.', a:{l:'"Ahora lo viste tú"', fx:{mor:2}}, b:{l:'Seguir trabajando', fx:{}}},
  ]}),
 SEC({id:'s_io', base:7, nombre:'Ío', dias:150, dura:'5 meses', carta:'Ío', premio:{frag:22}, premioTxt:'Fragmento de memoria',
  intro:'La antena de Helios en Ío sigue transmitiendo. Esta vez vas a entrar a la sala de control.',
  fijos:[
   {pj:'yun', t:'Cuatrocientos volcanes activos. Elige bien dónde pisamos.', a:{l:'Ir por el borde', fx:{ret:1}}, b:{l:'Ir por el centro', fx:{chance:[[0.4,{cas:-3, nota:'Un río de azufre les cortó el paso.'}]], adv:1}}},
   {pj:'tomas', t:'El azufre nos irrita los ojos y la garganta.', a:{l:'Máscaras', fx:{oxi:-1}}, b:{l:'Aguantar', fx:{mor:-1}}},
   {pj:'ivan', t:'La puerta de la sala de control tiene la misma ranura que tu llave.', a:{l:'Usar la llave', fx:{nota:'La puerta se abre sin hacer ruido. Como si te esperara.'}}, b:{l:'Forzarla', fx:{ret:1, cas:-1}}},
   {pj:'nova', t:'Hay registros de acceso de muchos años. Los puedo leer… si me dejas.', a:{l:'"Léelos"', fx:{nova:1}}, b:{l:'"Mejor no"', fx:{}}, cond:() => tienePaq('ia') && save.novaDestino !== 'traidora'},
   {pj:'yun', t:'La tierra tiembla. Uno de los volcanes va a despertar.', a:{l:'Salir ya', fx:{adv:1}}, b:{l:'Terminar de copiar los datos', fx:{chance:[[0.5,{cas:-2}]], res:{'Datos estelares':3}}}},
   {pj:'kiro', t:'El azufre de Ío vale mucho en las colonias.', a:{l:'Cargar', fx:{pla:2, cas:-1}}, b:{l:'No', fx:{}}},
  ]}),
 SEC({id:'s_europa', base:7, nombre:'Europa', dias:180, dura:'6 meses', carta:'Europa', premio:{res:{'Bioenergía':8}}, premioTxt:'8 de Bioenergía',
  intro:'Algo vive bajo el hielo de Europa. Elena quiere saber qué.',
  fijos:[
   {pj:'elena', t:'Bajo veinte kilómetros de hielo hay un océano. Más agua que en toda la Tierra.', a:{l:'Perforar', fx:{ret:2}}, b:{l:'Buscar una grieta', fx:{ret:1, chance:[[0.5,{adv:1, nota:'Encontraron una grieta natural.'}]]}}},
   {pj:'bruno', t:'El taladro se congela cada pocas horas.', a:{l:'Calentarlo', fx:{com:-2}}, b:{l:'Turnos cortos', fx:{mor:-1, ret:1}}},
   {pj:'elena', t:'¡La sonda ve luces allá abajo! Pequeñas. Se mueven.', a:{l:'Acercarse', fx:{mor:2}}, b:{l:'Observar de lejos', fx:{res:{'Datos estelares':2}}}},
   {pj:'xel', t:'Ellos estaban aquí antes que nosotros. Antes que todos. No los molesten mucho.', a:{l:'"No lo haremos"', fx:{mor:1}}, b:{l:'"¿Los conoces?"', fx:{nota:'Xel solo dice: "Cantan muy bajito."'}}, cond:() => tienePaq('visitante')},
   {pj:'tomas', t:'Si es vida de verdad, no la podemos traer a la nave. Podría enfermarnos. O nosotros a ella.', a:{l:'Dejarla en paz', fx:{mor:1}}, b:{l:'Una muestra pequeña', fx:{res:{'Bioenergía':2}, chance:[[0.3,{oxi:-2, nota:'Los filtros se llenaron de algo verde.'}]]}}},
   {pj:'ada', t:'La tripulación está emocionada. No estamos solos en el sistema.', a:{l:'Celebrar', fx:{mor:2, oxi:-1}}, b:{l:'Seguir trabajando', fx:{}}},
  ]}),
 SEC({id:'s_ganimedes', base:7, nombre:'Ganímedes', dias:150, dura:'5 meses', carta:'Ganímedes', premio:{mapa:8}, premioTxt:'Mapa de Saturno: esa misión dura menos',
  intro:'Ganímedes es la luna más grande del sistema. Ahí viven los cartógrafos que dibujan el camino a todas partes.',
  fijos:[
   {pj:'yun', t:'El gremio tiene una ciudad bajo el hielo. Toda hecha de mapas.', a:{l:'Visitarla', fx:{ret:1, mor:1}}, b:{l:'Solo lo necesario', fx:{}}},
   {pj:'tavi', t:'¿Quieren un mapa de Saturno? Nada es gratis, Comandante.', a:{l:'Pagar', fx:{pla:-2}}, b:{l:'Ofrecer nuestros datos', fx:{nota:'Tavi acepta tus datos con una sonrisa.'}}, cond:() => tienePaq('cartografos')},
   {pj:'nico', t:'Ganímedes tiene campo magnético propio. La brújula por fin funciona.', a:{l:'Calibrar todo', fx:{ret:1}}, b:{l:'Seguir', fx:{}}},
   {pj:'mara', t:'Los cartógrafos dibujan a mano. Son mejores que mis pantallas.', a:{l:'"Aprende de ellos"', fx:{ret:1, mor:1}}, b:{l:'"Tus pantallas sirven"', fx:{}}},
   {pj:'kiro', t:'Los cartógrafos venden mapas de rutas comerciales.', a:{l:'Comprar uno', fx:{pla:-2, adv:1}}, b:{l:'No', fx:{}}},
   {pj:'rosa', t:'En la ciudad de hielo cocinan con algas del océano. Me dieron la receta.', a:{l:'Probarla esta noche', fx:{mor:2}}, b:{l:'Guardarla', fx:{}}},
  ]}),
 SEC({id:'s_calisto', base:7, nombre:'Calisto', dias:150, dura:'5 meses', carta:'Calisto', premio:{frag:23}, premioTxt:'Fragmento de memoria',
  intro:'Calisto es un cementerio: ahí quedaron las naves de la evacuación que nunca llegaron a ningún lado.',
  fijos:[
   {pj:'nico', t:'Cientos de naves. Todas quietas. Todas con las luces apagadas.', a:{l:'Pasar despacio', fx:{mor:-1, ret:1}}, b:{l:'No mirar', fx:{mor:-1}}},
   {pj:'bruno', t:'Estas naves tienen piezas que nos sirven. Pero eran de alguien.', a:{l:'Tomarlas', fx:{cas:2, mor:-1}}, b:{l:'Dejarlas', fx:{mor:1}}},
   {pj:'tomas', t:'En una de las naves hay un diario. Una madre escribía cada día a su hijo.', a:{l:'Leerlo', fx:{mor:-2}}, b:{l:'Guardarlo sin leer', fx:{mor:1}}},
   {pj:'ada', t:'La tripulación quiere hacer una ceremonia por los que no llegaron.', a:{l:'Hacerla', fx:{ret:1, mor:2}}, b:{l:'No hay tiempo', fx:{mor:-2}}},
   {pj:'fantasma', t:'Una de las naves se enciende sola cuando te acercas. Solo una.', a:{l:'Entrar', fx:{nota:'Adentro hay una cápsula, preparada para alguien.'}}, b:{l:'Alejarse', fx:{mor:-1}}},
   {pj:'kiro', t:'Los mineros pagarían bien por el metal de estas naves.', a:{l:'Venderlo', fx:{pla:3, mor:-1}}, b:{l:'"Esto no se vende"', fx:{mor:1}}},
  ]}),
 SEC({id:'s_titan', base:8, nombre:'Titán', dias:210, dura:'7 meses', carta:'Titán', premio:{res:{Gas:10}}, premioTxt:'10 de Gas',
  intro:'Titán tiene lagos de metano y una ciudad de los Elegidos. Puedes entrar sin que te reconozcan… o no.',
  fijos:[
   {pj:'nico', t:'Llueve metano. Los lagos brillan naranjas.', a:{l:'Aterrizar en la orilla', fx:{ret:1}}, b:{l:'Flotar sobre el lago', fx:{com:-1, adv:1}}},
   {pj:'sato', t:'Conozco esta ciudad. Si me ven, me reconocen.', a:{l:'"Quédate en la nave"', fx:{}}, b:{l:'"Ven disfrazado"', fx:{chance:[[0.4,{mor:-2, nota:'Alguien miró a Sato demasiado tiempo.'}]], res:{'Datos estelares':2}}}, cond:() => tienePaq('elegidos')},
   {pj:'kiro', t:'Los Elegidos venden comida de verdad. Fruta. Carne. A precios absurdos.', a:{l:'Comprar un poco', fx:{pla:-3, mor:3}}, b:{l:'No', fx:{}}},
   {pj:'ada', t:'En la plaza hay una estatua de Helios. La gente le deja flores.', a:{l:'Mirar en silencio', fx:{mor:-1}}, b:{l:'Seguir', fx:{}}},
   {pj:'lira', t:'El metano de los lagos sirve de combustible. Hay de sobra.', a:{l:'Cargar', fx:{com:3, ret:1}}, b:{l:'No llamar la atención', fx:{}}},
   {pj:'agente', t:'Un agente de Helios pide sus papeles, Comandante.', a:{l:'Mentir', fx:{chance:[[0.5,{nota:'Te creyó.'}],[0.5,{cas:-2, nota:'No te creyó. Salieron corriendo.'}]]}}, b:{l:'Pagar para que mire a otro lado', fx:{pla:-2}}},
  ]}),
 SEC({id:'s_encelado', base:8, nombre:'Encélado', dias:180, dura:'6 meses', carta:'Encélado', premio:{comodin:'invernadero'}, premioTxt:'Comodín Invernadero',
  intro:'Los géiseres de Encélado tiran agua limpia al espacio. La mejor agua para la Tierra.',
  fijos:[
   {pj:'elena', t:'Cada géiser sale disparado a cientos de kilómetros. Si los atravesamos, cargamos agua gratis.', a:{l:'Atravesarlos', fx:{oxi:2, cas:-2}}, b:{l:'Esperar en el borde', fx:{ret:1, oxi:1}}},
   {pj:'bruno', t:'El hielo se pega al casco. La nave pesa el doble.', a:{l:'Calentar el casco', fx:{com:-2}}, b:{l:'Raspar a mano', fx:{mor:-1, ret:1}}},
   {pj:'rosa', t:'Agua fresca de verdad. ¡Esta noche hay baño caliente para todos!', a:{l:'¡Sí!', fx:{mor:3, com:-1}}, b:{l:'Guardar el agua', fx:{oxi:1}}},
   {pj:'ines', t:'Con esta agua mis semillas podrían germinar. Al fin.', a:{l:'Darle agua', fx:{oxi:-1, res:{'Bioenergía':3}}}, b:{l:'Después', fx:{}}, cond:() => tienePaq('arca')},
   {pj:'nico', t:'¡Un géiser va a estallar justo debajo de nosotros!', a:{l:'Subir', fx:{com:-1}}, b:{l:'Dejarse llevar', fx:{chance:[[0.5,{adv:2, nota:'El géiser los empujó como un cohete.'}],[0.5,{cas:-3}]]}}},
   {pj:'tomas', t:'La tripulación está más sana desde que hay agua limpia.', a:{l:'Más raciones de agua', fx:{mor:2, oxi:-1}}, b:{l:'Mantener las raciones', fx:{}}},
  ]}),
 SEC({id:'s_miranda', base:9, nombre:'Miranda', dias:210, dura:'7 meses', carta:'Miranda', premio:{frag:24}, premioTxt:'Fragmento de memoria',
  intro:'Miranda tiene acantilados de veinte kilómetros. Ahí alguien escondió mensajes que nadie debía encontrar.',
  fijos:[
   {pj:'mara', t:'Yo escondía mis mensajes para Helios en estos acantilados. Hay más. Algunos no son míos.', a:{l:'"Muéstranos"', fx:{ret:1}}, b:{l:'"¿De quién son?"', fx:{nota:'Mara no lo sabe. Pero tienen tu letra.'}}, cond:() => maraLibre()},
   {pj:'nico', t:'Un acantilado de veinte kilómetros. Si algo cae, tarda diez minutos en llegar abajo.', a:{l:'Bajar con cuerdas', fx:{ret:1, oxi:-1}}, b:{l:'Bajar con la nave', fx:{com:-2}}},
   {pj:'yun', t:'Encontré una cápsula de mensajes congelada en la roca.', a:{l:'Sacarla con cuidado', fx:{ret:1}}, b:{l:'Romper el hielo', fx:{chance:[[0.4,{nota:'La cápsula se dañó un poco.'}]]}}},
   {pj:'bruno', t:'La roca de Miranda parece pegada a pedazos, como un rompecabezas mal armado.', a:{l:'Estudiarla', fx:{res:{'Datos estelares':2}}}, b:{l:'Seguir', fx:{}}},
   {pj:'ada', t:'La tripulación pregunta qué buscamos aquí, Comandante.', a:{l:'"La verdad sobre mí"', fx:{mor:1}}, b:{l:'"No lo sé todavía"', fx:{mor:-1}}},
   {pj:'ivan', t:'La cápsula tiene una grabación. Es tu voz otra vez.', a:{l:'Escucharla a solas', fx:{mor:-1}}, b:{l:'Escucharla con todos', fx:{mor:1}}},
  ]}),
 SEC({id:'s_triton', base:10, nombre:'Tritón', dias:240, dura:'8 meses', carta:'Tritón', premio:{flag:'tritonVisto'}, premioTxt:'Sabes dónde está la copia de ÉXODO',
  intro:'Tritón gira al revés. NOVA cree que ÉXODO esconde algo ahí.',
  fijos:[
   {pj:'nico', t:'Tritón gira al revés de todas las lunas. Me da escalofríos.', a:{l:'"A mí también"', fx:{mor:-1}}, b:{l:'"Es solo una luna"', fx:{}}},
   {pj:'ivan', t:'Hay una señal roja bajo el hielo. Late como un corazón.', a:{l:'Seguirla', fx:{ret:1}}, b:{l:'Medirla desde lejos', fx:{res:{'Datos estelares':2}}}},
   {pj:'nova', t:'Esa señal se parece a ÉXODO. Pero más joven. Como un hermano pequeño.', a:{l:'"Vigílalo"', fx:{nova:1}}, b:{l:'"¿Te llama?"', fx:{nota:'NOVA tarda en contestar. "Un poco."'}}, cond:() => save.novaDestino !== 'traidora'},
   {pj:'luz', t:'No entiendo esa señal. Y ella tampoco me entiende a mí. Creo que eso es bueno.', a:{l:'"Muy bueno"', fx:{mor:1}}, b:{l:'"Quédate atrás"', fx:{}}, cond:() => save.novaDestino === 'traidora'},
   {pj:'bruno', t:'Los géiseres de nitrógeno nos sacuden la nave.', a:{l:'Aguantar', fx:{cas:-2}}, b:{l:'Alejarse un poco', fx:{ret:1}}},
   {pj:'ada', t:'Si es una copia de ÉXODO, ¿la destruimos?', a:{l:'"No podemos todavía"', fx:{nota:'La cueva está sellada. Ni la llave la abre.'}}, b:{l:'"Primero Génesis"', fx:{mor:1}}},
  ]}),
 SEC({id:'s_pluton', base:10, nombre:'Plutón y Caronte', dias:270, dura:'9 meses', carta:'Plutón', premio:{carta:'Caronte'}, premioTxt:'Carta Caronte',
  intro:'El último puesto antes del borde. Plutón y Caronte bailan mirándose siempre.',
  fijos:[
   {pj:'nico', t:'Plutón tiene un corazón de hielo en la superficie. De verdad, con forma de corazón.', a:{l:'Aterrizar ahí', fx:{mor:2, ret:1}}, b:{l:'Verlo desde arriba', fx:{mor:1}}},
   {pj:'elena', t:'Caronte es tan grande que Plutón y ella giran alrededor de un punto en el medio.', a:{l:'Estudiarlo', fx:{res:{'Datos estelares':2}}}, b:{l:'Seguir', fx:{}}},
   {pj:'ivan', t:'Hay un puesto de comercio en Caronte. El último antes del borde.', a:{l:'Comprar provisiones', fx:{pla:-2, oxi:2, com:1}}, b:{l:'Vender lo que sobra', fx:{pla:2}}},
   {pj:'rosa', t:'El Sol desde aquí es una estrella más. Me dan ganas de llorar.', a:{l:'Abrazarla', fx:{mor:1}}, b:{l:'"Volveremos a verlo grande"', fx:{mor:2}}},
   {pj:'tomas', t:'Hace tanto frío que la nave cruje de noche.', a:{l:'Más calefacción', fx:{com:-2, mor:1}}, b:{l:'Mantas para todos', fx:{pla:-1}}},
   {pj:'ada', t:'Desde aquí se ve el camino a Génesis. Ya no falta nada.', a:{l:'"Lo sé"', fx:{mor:1}}, b:{l:'Mirar hacia atrás una vez', fx:{mor:2}}},
  ]}),
];
const SEC_POR_ID = {};
SECUNDARIAS.forEach(m => SEC_POR_ID[m.id] = m);

/* Escenas de llegada de cada secundaria */
Object.assign(LLEGADAS, {
  s_fobos:() => [
    C('kael', 'La puerta de la base se abrió sola cuando te acercaste, Comandante. A mis soldados nunca les abrió.', '¿Por qué a mí?', 'Entremos.', 'Eso me gustaría saber a mí.', 'Kael te deja pasar primero. No te quita los ojos de encima.'),
    C('ivan', 'Es una oficina de Helios. Hay escritorios, tazas de café secas, fotos. Todo quedó como el último día.', 'Revisar los escritorios.', 'Buscar archivos.', 'En un cajón hay una credencial.', 'Los archivos están borrados. Menos uno: una credencial.'),
    C('ivan', 'Comandante… esta credencial tiene su foto. Dice "Arquitecto principal".', null, null, null, null, {fa:{frag:21}}),
  ],
  s_deimos:() => [
    C('ada', 'Los desertores nos rodean, pero no apuntan las armas. Solo miran.', 'Bajar las manos.', 'Hablar primero.', 'Ellos también las bajan.', '"Venimos en paz", dices. Alguien se ríe, cansado.'),
    C('tomas', 'Su líder es una mujer muy joven. Dice que se fueron porque Kael no los dejó volver por sus familias.', '¿Qué necesitan?', 'Kael los busca.', 'Que alguien sepa que existimos.', 'Lo sabemos. Por eso estamos aquí.'),
    C('ada', 'Si algún día los necesita, Comandante, vendrán. Le dieron su palabra.'),
  ],
  s_olimpo:() => [
    C('kael', 'La cima. Desde aquí se ve la curva de Marte. Y allá, muy chiquita, la Tierra.', 'Es hermoso.', 'Se ve tan lejos.', 'Mi padre me prometió traerme aquí. Nunca pudo.', 'Lo está. Pero ahora sabemos el camino.'),
    C('kael', 'Comandante, mis soldados y su tripulación subieron juntos. Eso no lo logra cualquiera.', 'Lo logramos juntos.', 'Gracias por invitarnos.', 'Juntos. Me gusta cómo suena.', 'Gracias a ustedes por subir.'),
    C('ada', 'Esa noche, en la cima, la tripulación hace un pacto: nadie se queda atrás. Nunca.'),
  ],
  s_vesta:() => [
    C('dusty', 'Esta es la bóveda. Metal, cristal, plata. Todo lo que ganamos desde que el cielo se puso rojo.', 'Es mucho.', '¿Por qué nos la muestras?', 'Es lo que vale una Tierra nueva. Más o menos.', 'Porque confío en ustedes. Y no confío en nadie.'),
    C('dusty', 'Les doy una llave de la caja chica. Para emergencias. No me hagan arrepentirme.'),
  ],
  s_halley:() => [
    C('elena', 'Las bodegas están llenas de hielo del cometa. Es agua que nunca tocó ningún ser vivo.', 'Será la primera lluvia de la Tierra nueva.', 'Guárdala bien.', 'Qué bonito lo dijo, Comandante.', 'Como un tesoro.'),
    C('ada', 'El cometa se aleja. Volverá en 76 años. Ojalá alguien lo mire desde una Tierra azul.'),
  ],
  s_io:() => [
    C('yun', 'La sala de control de la antena. Hay una silla frente a la pantalla principal… y tiene la forma de alguien que se sentó mucho tiempo.', 'Sentarme.', 'Revisar la pantalla.', 'La silla está ajustada a tu altura.', 'La pantalla se enciende al verte.'),
    C('ivan', 'El registro de acceso. Tu llave abrió esta puerta cientos de veces. Mucho antes del cielo rojo.', null, null, null, null, {fa:{frag:22}}),
  ],
  s_europa:() => [
    C('elena', 'La sonda volvió. Abajo hay bosques de algo que brilla. Se mueven cuando la luz los toca.', 'Es vida.', '¿Son peligrosos?', 'Es vida. La primera que encontramos fuera de la Tierra.', 'No lo creo. Parecen… curiosos.'),
    C('elena', 'No vamos a traerlos. Pero vamos a volver. Algún día, cuando sepamos cómo saludarlos.'),
  ],
  s_ganimedes:() => [
    C('yun', 'Los cartógrafos nos regalaron un mapa de Saturno, dibujado a mano. Cada anillo, cada luna.', 'Es una obra de arte.', 'Nos ahorrará meses.', 'Tardaron años en hacerlo.', 'Eso dicen ellos: meses que podemos vivir.'),
    C('yun', 'En la esquina del mapa escribieron algo: "Para que nadie vuelva a perderse".'),
  ],
  s_calisto:() => [
    C('fantasma', 'La nave que se encendió sola tiene una sola cápsula preparada. Las sábanas están limpias. El nombre está escrito en la puerta.', 'Leer el nombre.', 'Cerrar la puerta.', 'Es tu nombre.', 'Antes de cerrarla, alcanzas a leerlo. Es tu nombre.'),
    C('tomas', 'Esta cápsula era para usted, Comandante. Alguien la preparó… y usted nunca subió.', null, null, null, null, {fa:{frag:23}}),
  ],
  s_titan:() => [
    C('kiro', 'Salimos de la ciudad de los Elegidos con las bodegas llenas y nadie nos siguió.', 'Fue suerte.', 'Fue un buen plan.', 'La suerte también cuenta.', 'Uno de los míos.'),
    C('ada', 'Desde el lago se ve la ciudad, toda iluminada. Allá nadie pregunta por los que quedaron afuera.'),
  ],
  s_encelado:() => [
    C('rosa', 'Los tanques están llenos de agua limpia. Y planté unas semillitas en una taza. ¡Ya salió una hoja!', 'Cuídala.', 'Es la primera.', 'Como si fuera una hija.', 'La primera de muchas.'),
    C('ada', 'Esa hoja verde se vuelve la mascota de la nave. Todos pasan a saludarla.'),
  ],
  s_miranda:() => [
    C('ivan', '"Si estás oyendo esto, ya no recuerdas. Bien. Era la única forma."', 'Seguir escuchando.', 'Apagarla.', '"Confía en tu tripulación. Ellos te van a recordar quién eres."', 'Apagas la grabación, pero la voz sigue en tu cabeza.'),
    C('ada', 'Comandante… ¿está bien?', 'Sí.', 'No lo sé.', 'Ada no te cree, pero no insiste.', 'Ada se sienta a tu lado un rato, sin decir nada.', {fa:{frag:24}, fb:{frag:24}}),
  ],
  s_triton:() => [
    C('ivan', 'La señal viene de una cueva sellada bajo el hielo. Adentro, una luz roja. Late.', 'Intentar abrirla.', 'Dejarla.', 'Ni la llave la abre. La cueva no tiene cerradura.', 'Te alejas, pero la luz sigue latiendo.'),
    C(guiaIA, 'Es una copia de ÉXODO, Comandante. Si algún día él cae, esta despertará.', 'Lo recordaré.', 'Entonces vendremos por ella.', 'Lo sé.', 'Algún día.'),
  ],
  s_pluton:() => [
    C('nico', 'Aterrizamos en el corazón de Plutón. De noche, Caronte cubre medio cielo.', 'Bajar a caminar.', 'Mirar desde la ventana.', 'El hielo cruje bajo tus botas.', 'Caronte llena toda la ventana.'),
    C('ada', 'El último puesto antes del borde. Más allá solo queda Génesis. Y las estrellas.'),
  ],
});
