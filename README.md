# Juego de Galaxia

Juego de cartas espacial de Alejandro IS con tres modos:

- **Aventura**: viajes por el Sistema Solar al estilo Lapse. Deslizas para decidir y cuidas 5 barras (Combustible, Oxígeno, Casco, Moral y Plata).
- **Sistema Solar**: las cartas que ganas producen recursos en cada órbita. Con ellos terraformas la Tierra y mejoras el Módulo.
- **Versus**: duelos de cartas por turnos contra 7 rivales de IA o contra otro jugador en línea, con chat.

## Carpetas

| Carpeta o archivo | Qué es |
| --- | --- |
| `src/` | El código del juego en partes: historia, cartas, ilustraciones, pantallas y Versus |
| `build.py` | Junta todo en `Index.html` (la versión para Google Apps Script) |
| `build_web.py` | Arma la versión web instalable en `web/` |
| `config_web.json` | Nombre de la app y dirección del servidor del Versus en línea |
| `Codigo.gs` | El servidor en Google Apps Script: partidas, salas del Versus y chat |
| `web/` | Lo que se publica en Netlify |
| `netlify.toml` | Le dice a Netlify que publique la carpeta `web/` |

## Cómo actualizar

1. Cambia lo que necesites en `src/`.
2. Ejecuta `python3 build_web.py`. Eso arma `Index.html` y `web/` al mismo tiempo.
3. Sube los cambios a GitHub. Netlify publica la nueva versión sola, y los celulares que tienen la app instalada ven el aviso "¡Llegó una actualización!".

## Versus en línea desde la versión web

La versión web usa el mismo Apps Script como servidor:

1. En Apps Script, pega `Codigo.gs` e `Index.html`.
2. Ve a **Implementar → Nueva implementación → Aplicación web**, con **Ejecutar como: Yo** y **Quién tiene acceso: Cualquier usuario**.
3. Copia la dirección que termina en `/exec` y pégala en `config_web.json`, en `"api"`.
4. Vuelve a ejecutar `python3 build_web.py` y sube los cambios.

En la versión web, la partida de cada jugador se guarda en su propio celular.
