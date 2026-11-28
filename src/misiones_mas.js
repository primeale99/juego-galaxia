/* ================== MÁS EVENTOS PROPIOS DE CADA MISIÓN ==================
   Se intercalan entre los eventos que ya tenía cada misión. */
function intercalar(id, nuevos){
  const f = MISIONES[id].fijos, paso = (f.length + nuevos.length) / nuevos.length;
  nuevos.forEach((e, i) => f.splice(Math.min(f.length, Math.round(i * paso + paso / 2)), 0, e));
}
/* 1 · El Sol */
intercalar(1, [
 {pj:'sora', t:'Aquí la estación solar Helia. Hace años que nadie me habla. ¿Son reales?', a:{l:'"Somos reales"', fx:{mor:1}}, b:{l:'"¿Quién eres?"', fx:{}}},
 {pj:'ivan', t:'Las manchas solares interfieren con todo. La radio solo hace ruido.', a:{l:'Apagar la radio', fx:{mor:-1}}, b:{l:'Intentar filtrar', fx:{ret:1, res:{'Datos estelares':1}}}},
 {pj:'rosa', t:'Con este calor podría secar fruta al sol. ¡Literalmente!', a:{l:'Hazlo', fx:{mor:2, oxi:-1}}, b:{l:'No hay tiempo', fx:{}}},
 {pj:'lira', t:'El Sol libera helio. Si lo atrapamos, tendríamos combustible de primera.', a:{l:'Atraparlo', fx:{com:3, cas:-2}}, b:{l:'Muy cerca del Sol', fx:{}}},
 {pj:'nico', t:'Los ojos me arden de tanta luz. Necesito filtros nuevos en la cabina.', a:{l:'Ponerlos', fx:{pla:-1}}, b:{l:'Usa gafas', fx:{chance:[[0.3,{cas:-2, nota:'Nico no vio un fragmento.'}]]}}},
 {pj:'ada', t:'La tripulación pregunta si es seguro acercarse tanto al Sol.', a:{l:'"Es necesario"', fx:{mor:-1}}, b:{l:'"Confíen en mí"', fx:{mor:1}}},
]);
/* 2 · Mercurio */
intercalar(2, [
 {pj:'nico', t:'Un día en Mercurio dura más que su año. Me estoy mareando con los relojes.', a:{l:'Usar el reloj de la Tierra', fx:{}}, b:{l:'Usar el de Mercurio', fx:{mor:-1, nota:'Nadie sabe qué hora es.'}}},
 {pj:'bruno', t:'Encontré una sonda vieja de la Tierra en la superficie.', a:{l:'Recogerla', fx:{res:{Metal:2, 'Datos estelares':1}, ret:1}}, b:{l:'Dejarla como monumento', fx:{mor:1}}},
 {pj:'kiro', t:'El metal de Mercurio es muy puro. Los mineros pagarían bien.', a:{l:'Cargar extra', fx:{pla:2, com:-1}}, b:{l:'Solo lo necesario', fx:{}}},
 {pj:'tomas', t:'El cambio de calor a frío está enfermando a la gente.', a:{l:'Ajustar la temperatura', fx:{com:-2, mor:1}}, b:{l:'Ropa más abrigada', fx:{mor:-1}}},
 {pj:'mara', t:'Hay hielo en los polos de Mercurio, escondido del Sol.', a:{l:'Ir a buscarlo', fx:{ret:1, oxi:2, res:{Hielo:2}}}, b:{l:'No vale la pena', fx:{}}},
 {pj:'ivan', t:'El campo magnético de Mercurio confunde a los sensores.', a:{l:'Recalibrar', fx:{ret:1}}, b:{l:'Volar a ojo', fx:{chance:[[0.4,{cas:-2}]]}}},
]);
/* 3 · Venus */
intercalar(3, [
 {pj:'nico', t:'No se ve nada entre las nubes. Vuelo a ciegas.', a:{l:'Confiar en los sensores', fx:{chance:[[0.7,{adv:1}],[0.3,{cas:-2}]]}}, b:{l:'Subir más alto', fx:{ret:1}}},
 {pj:'ada', t:'En Venus el Sol sale por el oeste. La tripulación dice que es de mala suerte.', a:{l:'Reírse con ellos', fx:{mor:1}}, b:{l:'"No hay mala suerte"', fx:{}}},
 {pj:'kiro', t:'El ácido de Venus vale mucho para las fábricas de los Mineros.', a:{l:'Recolectar', fx:{pla:3, cas:-1}}, b:{l:'No', fx:{}}},
 {pj:'tomas', t:'Varios tienen tos por los vapores. Hay que aislar la zona.', a:{l:'Aislarla', fx:{ret:1, oxi:1}}, b:{l:'Seguir así', fx:{oxi:-2}}},
 {pj:'bruno', t:'El ácido se comió una antena. Necesito una nueva.', a:{l:'Fabricarla', fx:{pla:-2}}, b:{l:'Vivir sin ella', fx:{mor:-1, nota:'Ahora nadie puede ver sus series.'}}},
 {pj:'mara', t:'Las nubes de Venus forman figuras. Juraría que vi una cara.', a:{l:'Mirar otra vez', fx:{nota:'Solo eran nubes. ¿Verdad?'}}, b:{l:'Seguir', fx:{}}},
]);
/* 4 · Luna */
intercalar(4, [
 {pj:'nico', t:'Desde aquí se ve la Tierra entera. Gris. Callada.', a:{l:'Mirarla un rato', fx:{mor:-1, frag:1}}, b:{l:'No mirar', fx:{}}},
 {pj:'bruno', t:'Las huellas de los primeros astronautas siguen aquí. Intactas.', a:{l:'Ir a verlas', fx:{mor:2, ret:1}}, b:{l:'No hay tiempo', fx:{}}},
 {pj:'amara', t:'La colonia tiene niños que nunca vieron una nave. ¿Pueden visitarlos?', a:{l:'Visitarlos', fx:{mor:3, ret:1}}, b:{l:'Otro día', fx:{}}, cond:() => tienePaq('colonia')},
 {pj:'lira', t:'El suelo lunar tiene helio-3. Combustible del futuro.', a:{l:'Extraerlo', fx:{com:3, ret:1}}, b:{l:'Más tarde', fx:{}}},
 {pj:'tomas', t:'La baja gravedad debilita los huesos. Todos deben hacer ejercicio.', a:{l:'Ejercicio obligatorio', fx:{mor:-1, cas:1}}, b:{l:'Que cada uno decida', fx:{chance:[[0.3,{mor:-1, nota:'Alguien se fracturó.'}]]}}},
 {pj:'kiro', t:'La colonia vende hielo lunar a buen precio.', a:{l:'Comprar', fx:{pla:-2, oxi:2, res:{Hielo:2}}}, b:{l:'No', fx:{}}},
 {pj:'nova', t:'Desde la Luna puedo ver la red de satélites viejos. Todos apuntan a un mismo lugar.', a:{l:'"¿Adónde?"', fx:{nova:1, res:{'Datos estelares':2}}}, b:{l:'"No importa"', fx:{nova:-1}}, cond:() => tienePaq('ia')},
]);
/* 5 · Marte */
intercalar(5, [
 {pj:'nico', t:'El Monte Olimpo es tres veces más alto que el Everest. Quiero sobrevolarlo.', a:{l:'Sobrevolarlo', fx:{mor:2, com:-1}}, b:{l:'Ruta directa', fx:{}}},
 {pj:'bruno', t:'Encontré un rover viejo de la NASA. Todavía funciona.', a:{l:'Llevárnoslo', fx:{mor:2, res:{Metal:1}}}, b:{l:'Dejarlo en paz', fx:{mor:1}}},
 {pj:'kael', t:'La Flota necesita médicos. ¿Nos prestan al suyo?', a:{l:'Prestar a Tomás', fx:{oxi:-1, flag:'kael'}}, b:{l:'No', fx:{mor:-1}}, cond:() => tienePaq('flota')},
 {pj:'elena', t:'Hay agua congelada bajo el suelo de Marte. Mucha.', a:{l:'Perforar', fx:{ret:2, res:{Hielo:4}}}, b:{l:'No hay tiempo', fx:{}}},
 {pj:'ada', t:'Las bases marcianas vacías asustan a la tripulación.', a:{l:'Explorarlas juntos', fx:{mor:1, res:{Metal:2}}}, b:{l:'Pasar de largo', fx:{mor:-1}}},
 {pj:'lira', t:'El aire de Marte es dióxido de carbono. Puedo convertirlo en combustible.', a:{l:'Hacerlo', fx:{com:3, ret:1}}, b:{l:'No', fx:{}}},
 {pj:'mara', t:'Deimos pasa muy cerca esta noche. Podríamos atraparlo con un cable.', a:{l:'Intentarlo', fx:{chance:[[0.5,{flag:'suelo', nota:'¡Lo logramos!'}],[0.5,{cas:-2}]]}}, b:{l:'Es una locura', fx:{}}},
]);
/* 6 · Cinturón de asteroides */
intercalar(6, [
 {pj:'nico', t:'Hay tantas rocas que no puedo esquivarlas todas.', a:{l:'Escudos al máximo', fx:{com:-2}}, b:{l:'Confiar en mis reflejos', fx:{chance:[[0.6,{adv:1}],[0.4,{cas:-3}]]}}},
 {pj:'dusty', t:'Un asteroide tiene diamantes. Ayúdennos a sacarlos y les damos una parte.', a:{l:'Ayudar', fx:{ret:2, pla:3, res:{Cristal:2}}}, b:{l:'No', fx:{}}, cond:() => tienePaq('mineros')},
 {pj:'bruno', t:'Un asteroide hueco. Adentro hay una base secreta abandonada.', a:{l:'Explorarla', fx:{chance:[[0.5,{res:{Metal:3, 'Datos estelares':2}}],[0.5,{mor:-2, nota:'Había un logo de Helios en todas las paredes.'}]]}}, b:{l:'Pasar', fx:{}}},
 {pj:'elena', t:'Este asteroide tiene aminoácidos. ¡Los ladrillos de la vida!', a:{l:'Estudiarlo', fx:{res:{'Bioenergía':2, 'Datos estelares':1}, ret:1}}, b:{l:'Seguir', fx:{}}},
 {pj:'ada', t:'Seis años. La tripulación pide hablar con sus familias en la Luna.', a:{l:'Llamada larga', fx:{pla:-2, mor:3}}, b:{l:'No hay señal', fx:{mor:-2}}},
 {pj:'kiro', t:'Los mineros venden combustible barato. Demasiado barato.', a:{l:'Comprar', fx:{pla:-1, chance:[[0.6,{com:3}],[0.4,{com:-1, nota:'Era agua con colorante.'}]]}}, b:{l:'No', fx:{}}},
 {pj:'fantasma', t:'Una nave sin gente bloquea el paso entre dos asteroides.', a:{l:'Esperar', fx:{ret:2}}, b:{l:'Empujarla', fx:{cas:-2, adv:1}}},
]);
/* 7 · Júpiter */
intercalar(7, [
 {pj:'nico', t:'La Gran Mancha Roja es una tormenta más grande que la Tierra.', a:{l:'Rodearla', fx:{ret:1}}, b:{l:'Pasar por el borde', fx:{chance:[[0.5,{adv:2}],[0.5,{cas:-3}]]}}},
 {pj:'ivan', t:'Los rayos de Júpiter son mil veces más fuertes que en la Tierra.', a:{l:'Desviar la energía a las baterías', fx:{res:{'Energía':3}, chance:[[0.3,{cas:-2}]]}}, b:{l:'Apagar todo', fx:{ret:1}}},
 {pj:'elena', t:'Calisto tiene cráteres de hace cuatro mil millones de años.', a:{l:'Estudiarlos', fx:{flag:'calisto', res:{'Datos estelares':1}}}, b:{l:'Seguir', fx:{}}},
 {pj:'kiro', t:'Una estación comercial orbita Júpiter. Se vende de todo.', a:{l:'Comprar provisiones', fx:{pla:-3, oxi:2, com:1}}, b:{l:'Vender metal', fx:{pla:3}}},
 {pj:'rosa', t:'Ocho años de comida de lata. Alguien sueña con una pizza de verdad.', a:{l:'Pizza con lo que haya', fx:{mor:3, oxi:-1}}, b:{l:'Un día volveremos a comer pizza', fx:{mor:1}}},
 {pj:'tomas', t:'Un tripulante cumplió setenta años. Quiere jubilarse.', a:{l:'Fiesta de jubilación', fx:{mor:2, ret:1}}, b:{l:'"Te necesitamos"', fx:{mor:-1}}},
 {pj:'mara', t:'Ganímedes tiene un océano bajo el hielo. Más agua que toda la Tierra.', a:{l:'Tomar muestras', fx:{flag:'ganimedes', res:{Hielo:2}, ret:1}}, b:{l:'Seguir', fx:{}}},
]);
/* 8 · Saturno */
intercalar(8, [
 {pj:'nico', t:'Los anillos de Saturno desde cerca. Nunca vi algo tan bonito.', a:{l:'Pasar despacio', fx:{mor:3, ret:1}}, b:{l:'Seguir', fx:{}}},
 {pj:'elena', t:'Las lunas pastoras ordenan los anillos. Como perros con ovejas.', a:{l:'Estudiarlas', fx:{res:{'Datos estelares':2}}}, b:{l:'Seguir', fx:{}}},
 {pj:'bruno', t:'Un fragmento de hielo de los anillos atravesó el casco.', a:{l:'Reparar ya', fx:{ret:1, cas:1}}, b:{l:'Parche rápido', fx:{cas:-1}}},
 {pj:'lira', t:'Titán tiene más atmósfera que la Tierra. Podría servir para terraformar.', a:{l:'Recolectarla', fx:{res:{Gas:4}, ret:1}}, b:{l:'No', fx:{}}},
 {pj:'ada', t:'Diez años lejos de casa. Algunos ya no recuerdan por qué empezamos.', a:{l:'Recordárselo', fx:{mor:2}}, b:{l:'Dejar que descansen', fx:{ret:1, mor:1}}},
 {pj:'kiro', t:'Los agentes de Helios ofrecen plata por información sobre otras naves.', a:{l:'Vender información falsa', fx:{pla:3, chance:[[0.4,{cas:-2, nota:'Lo descubrieron.'}]]}}, b:{l:'No hablar con ellos', fx:{}}},
 {pj:'mara', t:'Encélado tiene géiseres que suben cientos de kilómetros.', a:{l:'Atravesar uno', fx:{oxi:2, flag:'encelado'}}, b:{l:'Rodearlos', fx:{}}},
]);
/* 9 · Urano */
intercalar(9, [
 {pj:'nico', t:'Urano gira de costado. Mis instrumentos no entienden nada.', a:{l:'Pilotar a mano', fx:{mor:-1, adv:1}}, b:{l:'Ir despacio', fx:{ret:1}}},
 {pj:'elena', t:'Urano huele a huevo podrido. Literalmente: sulfuro de hidrógeno.', a:{l:'Reírse', fx:{mor:1}}, b:{l:'Cerrar los filtros', fx:{oxi:-1}}},
 {pj:'tomas', t:'La oscuridad de Urano deprime a la tripulación.', a:{l:'Luces de colores', fx:{com:-1, mor:2}}, b:{l:'Aguantar', fx:{mor:-2}}},
 {pj:'bruno', t:'Doce años. La nave necesita un motor nuevo.', a:{l:'Fabricarlo', fx:{pla:-3, com:2, ret:1}}, b:{l:'Seguir con el viejo', fx:{chance:[[0.4,{com:-3}]]}}},
 {pj:'ivan', t:'Encontré un segundo transmisor, más pequeño. Este está encendido.', a:{l:'Rastrear la señal', fx:{flag:'sospecha', ret:1}}, b:{l:'Apagarlo', fx:{}}},
 {pj:'lira', t:'Los anillos oscuros de Urano tienen carbón. Sirve de combustible.', a:{l:'Recolectar', fx:{com:3, cas:-1}}, b:{l:'No', fx:{}}},
]);
/* 10 · Neptuno */
intercalar(10, [
 {pj:'nico', t:'Neptuno es tan azul que parece el océano de la Tierra.', a:{l:'Mirarlo un rato', fx:{mor:2}}, b:{l:'Seguir', fx:{}}},
 {pj:'elena', t:'En Neptuno llueven diamantes. De verdad.', a:{l:'Intentar recogerlos', fx:{cas:-2, pla:4}}, b:{l:'Solo mirar', fx:{mor:1}}},
 {pj:'ivan', t:'ÉXODO intenta entrar en nuestra computadora.', a:{l:'Desconectar todo', fx:{ret:2}}, b:{l:'Pelear desde adentro', fx:{chance:[[0.5,{res:{'Datos estelares':3}}],[0.5,{efecto:'sabotaje'}]]}}},
 {pj:'rosa', t:'Hice la última torta con lo que nos queda. Para darnos fuerza.', a:{l:'Compartirla', fx:{mor:3}}, b:{l:'Guardarla para el final', fx:{}}},
 {pj:'kiro', t:'Helios ofrece perdonarnos si les entregamos la nave.', a:{l:'"Jamás"', fx:{mor:2}}, b:{l:'Ganar tiempo', fx:{ret:1, pla:2}}},
 {pj:'tomas', t:'Algunos tienen miedo de no volver nunca.', a:{l:'"Volveremos"', fx:{mor:2}}, b:{l:'"No lo sé"', fx:{mor:-1}}},
]);
/* 11 · Cinturón de Kuiper */
intercalar(11, [
 {pj:'nico', t:'Aquí el Sol es solo una estrella más. Muy chiquita.', a:{l:'Mirarlo', fx:{mor:-1}}, b:{l:'Mirar hacia adelante', fx:{mor:1}}},
 {pj:'elena', t:'Arrokoth: dos rocas pegadas desde el inicio del Sistema Solar.', a:{l:'Estudiarlas', fx:{res:{'Datos estelares':2}, ret:1}}, b:{l:'Seguir', fx:{}}},
 {pj:'ivan', t:'El frío es tan extremo que el combustible se congela en los tubos.', a:{l:'Calentar los tubos', fx:{com:-2}}, b:{l:'Arriesgarse', fx:{chance:[[0.5,{com:-4}]]}}},
 {pj:'ada', t:'Dieciséis años. Hoy pasamos al hombre que más lejos llegó.', a:{l:'Brindar', fx:{mor:3}}, b:{l:'Seguir', fx:{}}},
 {pj:'mara', t:'Caronte y Plutón giran mirándose siempre. Como bailando.', a:{l:'Mirarlos', fx:{mor:2}}, b:{l:'Seguir', fx:{}}},
 {pj:'bruno', t:'La nave ya no aguanta mucho más. Esta tiene que ser la última misión larga.', a:{l:'Reparar con todo lo que hay', fx:{cas:3, pla:-3}}, b:{l:'Aguantar hasta el final', fx:{}}},
 {pj:'rosa', t:'Guardé el pan de la última harina de la Tierra para este momento.', a:{l:'Compartirlo', fx:{mor:4}}, b:{l:'Guardarlo para la vuelta', fx:{mor:1}}, cond:() => (save.logros || []).includes('pan')},
]);
