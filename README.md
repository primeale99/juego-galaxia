# Juego de Galaxia

Juego de cartas espacial de Alejandro IS con tres modos:

- **Aventura**: viajes por el Sistema Solar al estilo Lapse. Deslizas para decidir y cuidas 5 barras (Combustible, Oxígeno, Casco, Moral y Plata).
- **Sistema Solar**: las cartas que ganas producen recursos en cada órbita. Con ellos terraformas la Tierra y mejoras el Módulo.
- **Versus**: duelos de cartas por turnos contra 7 rivales de IA o contra otro jugador en línea, con chat.

## Carpetas

| Carpeta o archivo | Qué es |
| --- | --- |
| `src/` | El código del juego en partes: historia, cartas, ilustraciones, pantallas y Versus |
| `build.py` | Junta todo en `Index.html` (la versión de prueba para Google Apps Script) |
| `build_web.py` | Arma `web/`, que es lo que va dentro de la app |
| `config_web.json` | Nombre de la app y dirección de Firebase para el Versus en línea |
| `database.rules.json` | Reglas de seguridad de la base de Firebase |
| `capacitor.config.json` | Configuración de la app de Android |
| `assets/` | Ícono, pantalla de carga y firma de la app |
| `.github/workflows/android.yml` | El robot de GitHub que arma el APK |
| `Codigo.gs` | Servidor de Google Apps Script, solo para las pruebas |

## Cómo sale el APK

Cada vez que se suben cambios a `main`, GitHub arma el APK solo, en unos 5 minutos:

- Desde el celular, entra a **Releases** del repositorio y descarga `JuegoDeGalaxia.apk`.
- Como la firma es siempre la misma, cada APK nuevo se instala encima del anterior sin perder la partida.

## Versus en línea con Firebase

1. En la consola de Firebase, abre tu proyecto, ve a **Realtime Database** y toca **Crear base de datos**.
2. En la pestaña **Reglas**, pega el contenido de `database.rules.json` y publica.
3. Copia la dirección de la base (por ejemplo `https://tu-proyecto-default-rtdb.firebaseio.com`) y pégala en `config_web.json`, en `"firebase"`.
4. Sube el cambio: el próximo APK ya trae el Versus en línea.

La partida de cada jugador se guarda en su propio celular.
