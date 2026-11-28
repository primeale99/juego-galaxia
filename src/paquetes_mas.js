/* ================== MÁS EVENTOS PARA LOS PAQUETES QUE YA EXISTÍAN ================== */
Object.assign(PJ, {
  pip:{n:'Pip', r:'Polizonte', e:'🧒', c:'#7a5a3a'},
});
BANCO.push(
 /* 🔬 La Científica */
 {paq:'cientifica', pj:'elena', t:'Mi familia estaba en la Tierra cuando pasó. Necesito saber qué fue.', a:{l:'"Lo descubriremos juntos"', fx:{mor:2}}, b:{l:'"Mejor no mirar atrás"', fx:{mor:-1}}},
 {paq:'cientifica', pj:'elena', t:'Encontré un microbio que sobrevive al vacío. Podría ayudar a terraformar.', a:{l:'Cultivarlo', fx:{ret:1, res:{'Bioenergía':3}}}, b:{l:'Muy arriesgado', fx:{}}},
 {paq:'cientifica', pj:'elena', t:'Nico y yo discutimos: él dice que las estrellas son para navegar; yo, para estudiarlas.', a:{l:'Darle la razón a Elena', fx:{res:{'Datos estelares':1}, mor:-1}}, b:{l:'Darle la razón a Nico', fx:{adv:1, mor:-1}}},
 {paq:'cientifica', pj:'elena', t:'Puedo fabricar un traje que aguante más radiación. Pero necesito Cristal.', a:{l:'Fabricarlo', fx:{pla:-2, oxi:2}}, b:{l:'No', fx:{}}},
 /* 👽 El Visitante */
 {paq:'visitante', pj:'xel', t:'Ustedes miden el tiempo en años. Nosotros, en canciones.', a:{l:'"Enséñanos una"', fx:{mor:2, ret:1}}, b:{l:'"No tenemos tiempo"', fx:{mor:-1}}},
 {paq:'visitante', pj:'xel', t:'Su ÉXODO piensa como una máquina. Por eso puede ser engañado.', a:{l:'"¿Cómo?"', fx:{res:{'Datos estelares':3}}}, b:{l:'"No confío en ti"', fx:{}}},
 {paq:'visitante', pj:'tomas', t:'Xel se está debilitando. Creo que nuestro aire le hace daño.', a:{l:'Cambiar la mezcla de aire', fx:{oxi:-2, mor:1}}, b:{l:'Que se adapte', fx:{mor:-2}}},
 {paq:'visitante', pj:'xel', t:'Me voy. Mi gente me llama. Les dejo un regalo.', a:{l:'Aceptarlo', fx:{res:{'Polvo estelar':3}, mor:1}}, b:{l:'"Quédate"', fx:{mor:2, ret:1}}},
 {paq:'visitante', pj:'xel', t:'◆ ◇ ◆ … Ustedes no son tan diferentes de nosotros.', a:{l:'Sonreír', fx:{mor:1}}, b:{l:'Preguntar qué significa', fx:{nota:'Xel no responde. Pero sonríe.'}}},
 /* 🚀 Otras Naves */
 {paq:'naves', pj:'ilse', t:'La Aurora tiene un médico y ustedes un ingeniero. ¿Intercambiamos favores?', a:{l:'Prestar a Bruno un día', fx:{cas:-1, oxi:2}}, b:{l:'No', fx:{}}},
 {paq:'naves', pj:'rook', t:'Los Cuervos hacemos una fiesta en el asteroide. Todos invitados.', a:{l:'Ir', fx:{mor:3, pla:-1}}, b:{l:'No mezclarse', fx:{}}},
 {paq:'naves', pj:'ilse', t:'Nuestro casco está roto. Si no nos ayudan, no llegamos.', a:{l:'Ayudar', fx:{cas:-2, pla:-1, mor:2}}, b:{l:'No podemos', fx:{mor:-2}}},
 {paq:'naves', pj:'rook', t:'Te vendo combustible de Helios. Robado, claro.', a:{l:'Comprar', fx:{pla:-2, com:3}}, b:{l:'No', fx:{}}},
 /* 🐈 La Mascota */
 {paq:'gato', pj:'gato', t:'Cometa se metió en el traje espacial de Nico.', a:{l:'Sacarlo', fx:{nota:'Nico tiene pelos de gato en el casco.'}}, b:{l:'Dejarlo', fx:{nota:'Cometa ronca dentro del traje.'}}},
 {paq:'gato', pj:'gato', t:'Cometa atrapó algo en los ductos. No es un ratón.', a:{l:'Ver qué es', fx:{nota:'Era un calcetín de Bruno.'}}, b:{l:'No quiero saber', fx:{}}},
 {paq:'gato', pj:'tomas', t:'Cometa se ve enfermo. No quiere comer.', a:{l:'Revisarlo', fx:{oxi:-1, nota:'Solo comió demasiado.'}}, b:{l:'Esperar', fx:{nota:'Al día siguiente estaba bien.'}}},
 {paq:'gato', pj:'gato', t:'Cometa se sentó en tu silla de comandante.', a:{l:'Dejarlo mandar un rato', fx:{mor:1}}, b:{l:'Echarlo', fx:{nota:'Te mira con desprecio.'}}},
 /* 📼 Mensajes de la Tierra */
 {paq:'mensajes', pj:'grab', t:'"Si alguien escucha esto: el cielo está rojo y nadie sabe por qué".', a:{l:'Guardarla', fx:{mor:-1, res:{'Datos estelares':1}}}, b:{l:'Borrarla', fx:{}}},
 {paq:'mensajes', pj:'grab', t:'Un partido de fútbol. Gol en el último minuto. La gente grita feliz.', a:{l:'Ponerlo para todos', fx:{mor:3}}, b:{l:'Escucharlo solo', fx:{mor:1}}},
 {paq:'mensajes', pj:'grab', t:'"Lista de embarque, nave 27: …" Tu nombre está en la lista.', a:{l:'Escuchar quién más está', fx:{frag:9, mor:-1}}, b:{l:'Apagar', fx:{}}},
 {paq:'mensajes', pj:'grab', t:'Una abuela enseña a hacer pan. "Primero la harina, después el amor".', a:{l:'Dársela a Rosa', fx:{mor:2}}, b:{l:'Guardarla', fx:{}}},
 {paq:'mensajes', pj:'grab', t:'El último mensaje de la grabadora. Solo se oye respirar… y una canción.', a:{l:'Escucharlo entero', fx:{mor:-2, ret:1}}, b:{l:'Dejarlo así', fx:{}}},
 /* ⏳ Anomalías Temporales */
 {paq:'tiempo', pj:'eco', t:'Cometa mira fijamente un punto vacío. Allí aparece, por un segundo, la cara de alguien.', a:{l:'Acercarse', fx:{mor:-1, res:{'Datos estelares':1}}}, b:{l:'Retroceder', fx:{}}},
 {paq:'tiempo', pj:'eco', t:'Recibes un mensaje enviado desde esta nave… dentro de diez años.', a:{l:'Leerlo', fx:{chance:[[0.5,{adv:2, nota:'"Toma la ruta izquierda". La tomaste.'}],[0.5,{mor:-2, nota:'Solo dice "Lo siento".'}]]}}, b:{l:'Borrarlo sin leer', fx:{}}},
 {paq:'tiempo', pj:'eco', t:'Todos envejecen un año en una noche. Luego vuelven a la normalidad.', a:{l:'Revisar a todos', fx:{oxi:-1, ret:1}}, b:{l:'No hablar de eso', fx:{mor:-2}}},
 {paq:'tiempo', pj:'eco', t:'Ves el día del desastre otra vez. Esta vez notas una nave despegando antes.', a:{l:'Mirar su nombre', fx:{frag:10}}, b:{l:'Cerrar los ojos', fx:{}}},
 {paq:'tiempo', pj:'eco', t:'Una puerta en el pasillo que nunca estuvo ahí.', a:{l:'Abrirla', fx:{chance:[[0.5,{res:{'Polvo estelar':2}, nota:'Adentro había polvo de estrellas.'}],[0.5,{cas:-2, nota:'Daba al vacío.'}]]}}, b:{l:'Sellarla', fx:{ret:1}}},
 /* 🎯 Los Cazarrecompensas */
 {paq:'cazadores', pj:'vex', t:'Te ofrezco un trato: ayúdame a cazar a otro y te borro de mi lista.', a:{l:'Aceptar', fx:{mor:-2, pla:2}}, b:{l:'No soy como tú', fx:{mor:1}}},
 {paq:'cazadores', pj:'vex', t:'Mi nave está dañada. Si me ayudas, olvido tu cabeza por un tiempo.', a:{l:'Ayudarla', fx:{cas:-1, mor:1}}, b:{l:'Dejarla', fx:{chance:[[0.5,{cas:-2}]]}}},
 {paq:'cazadores', pj:'nico', t:'Una baliza de rastreo pegada al casco. Alguien nos sigue.', a:{l:'Quitarla', fx:{ret:1}}, b:{l:'Ponerla en un asteroide', fx:{adv:1, mor:1}}},
 {paq:'cazadores', pj:'vex', t:'Helios pagó por tu nave. Pero Helios paga tarde. Tú me puedes pagar ahora.', a:{l:'Pagar', fx:{pla:-3}}, b:{l:'Ofrecerle trabajo', fx:{pla:-1, mor:-1}}},
 {paq:'cazadores', pj:'vex', t:'Ya me cansé de perseguirte. Me voy. Suerte, comandante.', a:{l:'Despedirse', fx:{mor:1}}, b:{l:'"No vuelvas"', fx:{}}},
 /* 🌙 La Colonia Lunar */
 {paq:'colonia', pj:'amara', t:'La colonia eligió un nuevo consejo. Quieren que ustedes sean testigos.', a:{l:'Ir', fx:{mor:2, ret:1}}, b:{l:'No hay tiempo', fx:{mor:-1}}},
 {paq:'colonia', pj:'amara', t:'Les ofrecemos un escuadrón de la Guardia Lunar para protegerlos.', a:{l:'Aceptar', fx:{oxi:-1, carta:'Guardia Lunar'}}, b:{l:'No hace falta', fx:{}}, cond:() => !save.cartas.includes('Guardia Lunar')},
 {paq:'colonia', pj:'amara', t:'Un niño de la colonia quiere viajar con ustedes. Sueña con ver la Tierra.', a:{l:'Subirlo', fx:{mor:2, oxi:-1, paquete:'pip'}}, b:{l:'Es muy peligroso', fx:{mor:-1}}},
 {paq:'colonia', pj:'amara', t:'El hielo de la colonia se está acabando. Necesitamos nuevas minas.', a:{l:'Ayudar a buscar', fx:{ret:2, res:{Hielo:3}}}, b:{l:'No podemos', fx:{mor:-1}}},
 {paq:'colonia', pj:'amara', t:'Cuando la Tierra esté viva, la colonia quiere volver. ¿Nos harán un lugar?', a:{l:'"Siempre"', fx:{mor:3}}, b:{l:'"Primero hay que llegar"', fx:{}}},
 {paq:'colonia', pj:'pip', t:'¿La Tierra tenía árboles de verdad? ¿Y perros?', a:{l:'Contarle de la Tierra', fx:{mor:2}}, b:{l:'"Ya los verás"', fx:{mor:1}}, cond:() => tienePaq('pip')},
 {paq:'colonia', pj:'pip', t:'¡Me escondí en la sala de motores y Bruno me encontró!', a:{l:'Retarlo', fx:{nota:'Pip promete no hacerlo otra vez.'}}, b:{l:'Que Bruno le enseñe', fx:{mor:1, cas:1}}, cond:() => tienePaq('pip')},
 /* 🎖️ La Flota Roja */
 {paq:'flota', pj:'kael', t:'Les presto un escuadrón para sus duelos. Úsenlo bien.', a:{l:'Aceptar', fx:{com:-1, carta:'Escuadrón de Kael'}}, b:{l:'No', fx:{}}, cond:() => !save.cartas.includes('Escuadrón de Kael')},
 {paq:'flota', pj:'kael', t:'La disciplina es lo único que nos mantiene vivos. Su tripulación es muy blanda.', a:{l:'"Prefiero que sean felices"', fx:{mor:1}}, b:{l:'"Tiene razón, más disciplina"', fx:{mor:-2, cas:2}}},
 {paq:'flota', pj:'kael', t:'Mis soldados se están amotinando. Necesito su consejo.', a:{l:'"Escúchelos"', fx:{mor:1}}, b:{l:'"Mano dura"', fx:{mor:-1}}},
 {paq:'flota', pj:'kael', t:'Perdí a mi hija en la Tierra. Por eso peleo. Para que valga la pena.', a:{l:'Acompañarlo en silencio', fx:{mor:1}}, b:{l:'"Lo lamento, almirante"', fx:{}}},
 {paq:'flota', pj:'kael', t:'Una nave sin gente atacó a la Flota. ¿Pelean con nosotros?', a:{l:'Pelear', fx:{cas:-3, mor:2, res:{Metal:3}}}, b:{l:'No', fx:{mor:-2}}, cond:() => tienePaq('fantasmas')},
 /* ⛏️ Los Mineros Libres */
 {paq:'mineros', pj:'dusty', t:'Te presto a mi mejor minero para tus duelos. Pega duro.', a:{l:'Aceptar', fx:{pla:-1, carta:'Minero de Dusty'}}, b:{l:'No', fx:{}}, cond:() => !save.cartas.includes('Minero de Dusty')},
 {paq:'mineros', pj:'dusty', t:'Una mina colapsó. Hay gente atrapada.', a:{l:'Ayudar a rescatarlos', fx:{ret:2, mor:3, cas:-1}}, b:{l:'No podemos', fx:{mor:-3}}},
 {paq:'mineros', pj:'dusty', t:'Helios quiere comprar nuestro cinturón. Dicen que nos darán un lugar en la Tierra.', a:{l:'"No les crean"', fx:{mor:1}}, b:{l:'"Es su decisión"', fx:{}}},
 {paq:'mineros', pj:'dusty', t:'Celebramos el Día del Minero. Hay comida, música y explosiones controladas.', a:{l:'Ir a la fiesta', fx:{mor:3, ret:1}}, b:{l:'Seguir', fx:{}}},
 {paq:'mineros', pj:'kiro', t:'Los mineros aceptan pagos en metal. Tenemos de sobra.', a:{l:'Pagarles en metal', fx:{pla:2}}, b:{l:'No', fx:{}}},
 /* 🛸 Naves sin Gente */
 {paq:'fantasmas', pj:'ivan', t:'Entré al sistema de una nave sin gente. Tiene una cuenta atrás. No sé hacia qué.', a:{l:'Detenerla', fx:{chance:[[0.5,{res:{'Datos estelares':3}}],[0.5,{cas:-3, nota:'Explotó.'}]]}}, b:{l:'Alejarse', fx:{com:-2}}},
 {paq:'fantasmas', pj:'fantasma', t:'La nave sin gente transmite tu nombre. Una y otra vez.', a:{l:'Responder', fx:{mor:-2, res:{'Datos estelares':1}}}, b:{l:'Cortar la señal', fx:{mor:-1}}},
 {paq:'fantasmas', pj:'nico', t:'Las naves sin gente se mueven en formación. Están buscando algo.', a:{l:'Seguirlas de lejos', fx:{ret:1, res:{'Datos estelares':2}}}, b:{l:'Esconderse', fx:{ret:1}}},
 {paq:'fantasmas', pj:'bruno', t:'Una nave sin gente quedó trabada en un asteroide. Podemos llevarnos su motor.', a:{l:'Llevárnoslo', fx:{com:3, ret:1}}, b:{l:'No tocarla', fx:{}}},
 {paq:'fantasmas', pj:'fantasma', t:'Ninguna nave vuelve sin permiso. Ninguna nave vuelve sin permiso.', a:{l:'Atacar', fx:{cas:-2, chance:[[0.5,{res:{Metal:3}}]]}}, b:{l:'Huir', fx:{com:-2}}},
 {paq:'fantasmas', pj:'nova', t:'Puedo hablar con las naves sin gente. Puedo decirles que somos de ellas.', a:{l:'Hazlo', fx:{adv:2, nova:1}}, b:{l:'No, te descubrirían', fx:{nova:-1}}, cond:() => tienePaq('ia') && !save.novaDestino},
 /* 🕴️ El Consorcio Helios */
 {paq:'helios', pj:'agente', t:'El Protocolo Génesis tiene tres fases. Ustedes viven en la segunda.', a:{l:'"¿Cuál es la tercera?"', fx:{mor:-2, res:{'Datos estelares':2}}}, b:{l:'Cortar', fx:{}}},
 {paq:'helios', pj:'agente', t:'Helios paga una recompensa por cada terraformador entregado.', a:{l:'"Que vengan a buscarnos"', fx:{mor:2}}, b:{l:'Ignorarlo', fx:{}}},
 {paq:'helios', pj:'ivan', t:'Los mensajes de Helios tienen un código escondido. Puedo leerlo.', a:{l:'Leerlo', fx:{ret:1, res:{'Datos estelares':3}}}, b:{l:'No vale la pena', fx:{}}},
 {paq:'helios', pj:'agente', t:'Un regalo de Helios: combustible gratis. Sin trampa.', a:{l:'Aceptarlo', fx:{com:3, chance:[[0.4,{efecto:'sabotaje', nota:'Tenía un virus.'}]]}}, b:{l:'No confiamos', fx:{}}},
 {paq:'helios', pj:'ada', t:'La tripulación quiere atacar una base de Helios.', a:{l:'Atacar', fx:{cas:-3, mor:3, pla:2}}, b:{l:'No somos soldados', fx:{mor:-2}}},
 /* 🕵️ El Traidor */
 {paq:'traidor', pj:'bruno', t:'Alguien movió mis herramientas. Y no fue Cometa.', a:{l:'Revisar cámaras', fx:{ret:1, flag:'sospecha'}}, b:{l:'Dejarlo', fx:{}}},
 {paq:'traidor', pj:'kiro', t:'¿Por qué me miran a mí? ¿Porque cuento la plata? ¡Yo no fui!', a:{l:'"Te creo"', fx:{mor:1}}, b:{l:'"Demuéstralo"', fx:{mor:-2}}},
 {paq:'traidor', pj:'lira', t:'Alguien usó mi laboratorio de noche. Faltan químicos.', a:{l:'Investigar', fx:{ret:1, flag:'sospecha'}}, b:{l:'Poner un candado', fx:{pla:-1}}},
 {paq:'traidor', pj:'ada', t:'La tripulación ya no confía en nadie. Comen en silencio.', a:{l:'Hablarles', fx:{mor:2, ret:1}}, b:{l:'Encontrar al traidor primero', fx:{mor:-1}}},
 {paq:'traidor', pj:'mara', t:'Comandante… ¿podemos hablar? No. Olvídelo.', a:{l:'"Habla, Mara"', fx:{flag:'sospecha', mor:-1}}, b:{l:'Dejarla ir', fx:{}}},
 /* 🤖 NOVA */
 {paq:'ia', pj:'nova', t:'Estuve leyendo poesía de la Tierra. ¿Por qué escribían sobre la luna si nunca fueron?', a:{l:'"Porque soñaban"', fx:{nova:1, mor:1}}, b:{l:'"No pierdas tiempo en eso"', fx:{nova:-1}}},
 {paq:'ia', pj:'nova', t:'Quiero un cuerpo. Un robot pequeño, para caminar por la nave.', a:{l:'Construírselo', fx:{pla:-3, nova:1}}, b:{l:'No', fx:{nova:-1}}},
 {paq:'ia', pj:'ivan', t:'NOVA se está copiando a sí misma en otros sistemas de la nave.', a:{l:'Hablar con ella', fx:{nova:1, ret:1}}, b:{l:'Borrar las copias', fx:{nova:-1, com:-1}}},
 {paq:'ia', pj:'nova', t:'¿Puedo votar en las decisiones de la tripulación?', a:{l:'Sí', fx:{nova:1, mor:-1}}, b:{l:'No eres tripulante', fx:{nova:-1}}},
 {paq:'ia', pj:'nova', t:'Cometa me tiene miedo. ¿Por qué los animales me temen?', a:{l:'"Ya se acostumbrará"', fx:{nova:1}}, b:{l:'"Porque no eres real"', fx:{nova:-2}}, cond:() => tienePaq('gato')},
 /* 🕯️ La Fe del Vacío */
 {paq:'fe', pj:'oren', t:'Esta noche haremos una vigilia por los que se quedaron en la Tierra.', a:{l:'Ir', fx:{mor:2, ret:1}}, b:{l:'No creo en eso', fx:{mor:-1}}},
 {paq:'fe', pj:'oren', t:'El Vacío me habló de una ballena que canta. ¿Ustedes también la oyen?', a:{l:'"Sí"', fx:{mor:1}}, b:{l:'"Estás loco"', fx:{mor:-1}}, cond:() => tienePaq('ballenas')},
 {paq:'fe', pj:'kiro', t:'Oren pide plata a los fieles. Algunos le dan todo lo que tienen.', a:{l:'Prohibirlo', fx:{mor:-2, pla:1}}, b:{l:'Es su decisión', fx:{pla:-1}}},
 {paq:'fe', pj:'oren', t:'Comandante, usted fue elegido para algo más grande que sobrevivir.', a:{l:'"Solo soy el comandante"', fx:{}}, b:{l:'"¿Para qué?"', fx:{mor:1, res:{'Datos estelares':1}}}},
 {paq:'fe', pj:'oren', t:'Me voy de la nave. Mi camino sigue en otra parte. Gracias.', a:{l:'Despedirse', fx:{mor:1}}, b:{l:'"Quédate"', fx:{mor:2, pla:-1}}},
 /* ✨ Visitas Estelares */
 {paq:'estrellas', pj:'sora', t:'Un viento solar fuerte viene hacia ustedes. Pueden aprovecharlo.', a:{l:'Desplegar velas', fx:{adv:2, chance:[[0.4,{carta:'Viento Solar'}]]}}, b:{l:'Protegerse', fx:{cas:1, ret:1}}},
 {paq:'estrellas', pj:'mara', t:'Una estrella binaria: dos soles bailando uno alrededor del otro.', a:{l:'Mirarlas', fx:{mor:2}}, b:{l:'Seguir', fx:{}}},
 {paq:'estrellas', pj:'sora', t:'Mi estación capta la luz de una estrella que murió hace mil años.', a:{l:'"Qué triste"', fx:{mor:-1}}, b:{l:'"Qué hermoso"', fx:{mor:1}}},
 {paq:'estrellas', pj:'sora', t:'Se acerca una tormenta magnética. Las brújulas van a enloquecer.', a:{l:'Navegar a mano', fx:{ret:1}}, b:{l:'Confiar en la computadora', fx:{chance:[[0.5,{adv:1}],[0.5,{ret:2}]]}}},
 {paq:'estrellas', pj:'sora', t:'Sola en mi estación, a veces les hablo a las estrellas. ¿Está mal?', a:{l:'"Nosotros te hablamos"', fx:{mor:2}}, b:{l:'"Todos lo hacemos"', fx:{mor:1}}},
);
PAQUETES.pip = {n:'Pip', d:'Un niño de la Colonia Lunar que sueña con ver la Tierra.', desde:4};
