<div align="center">
  <img src=".github/logo.svg" alt="Fasti" width="96">
  <h1>Fasti</h1>
  <p><strong>Los días que sí.</strong></p>
  <p>Una página de reservas que la gente usa sin cuenta, y un servidor MCP para que cualquier asistente de IA reserve a partir de una frase normal. Funciona en tu propio Firebase y Cloudflare.</p>

  <p>
    <a href="https://github.com/eyverode/fasti/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/fasti?style=flat-square&color=a3201a" alt="Última versión"></a>
    <img src="https://img.shields.io/badge/Firebase%20%7C%20Cloudflare%20Workers-333?style=flat-square" alt="Firebase, Cloudflare Workers">
    <img src="https://img.shields.io/badge/MCP-2026--07--28-333?style=flat-square" alt="MCP 2026-07-28">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/fasti?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/fasti/">Web</a> ·
    <a href="https://fastihq.web.app/15min">Probarla</a> ·
    <a href="https://github.com/eyverode/fasti/releases/latest/download/fasti.zip">Descargar</a> ·
    <a href="#funciones">Funciones</a> ·
    <a href="#conectar-un-asistente">Conectar un asistente</a> ·
    <a href="https://github.com/eyverode/fasti/issues">Incidencias</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · Español · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Fasti: The days you’re open. Un reloj gira a otra hora y se enciende otro día del calendario" width="100%">
</p>

## Por qué Fasti

«Mañana a las 3» se resuelve en un mensaje hasta que alguien pregunta las 3 de quién. Fasti enseña las dos horas desde el primer toque y, cuando reserva un asistente, la fecha la lee código normal y no el modelo.

| | Fasti | [Calendly Free](https://calendly.com/pricing) | [Cal.com Free](https://cal.com/pricing) |
| --- | --- | --- | --- |
| El asistente del invitado reserva sin que nadie inicie sesión | **Sí** | El anfitrión inicia sesión | El anfitrión inicia sesión |
| Código abierto | **Sí** | No | [Cal.diy](https://github.com/calcom/cal.diy), una edición aparte |
| Para tener la tuya | **Node 24 y nada más** | – | Node, PostgreSQL, Yarn |
| Tipos de cita | **Sin límite** | 1 | Sin límite |
| Lee tus otros calendarios para evitar choques | No | **Sí** | **Sí** |
| Escribe al invitado | No | **Sí** | **Sí** |
| Agenda de equipo | No | De pago | De pago |
| Alojamiento incluido | No | **Sí** | **Sí** |

<sub>Comprobado el 31 de diciembre de 2026 en las páginas de precios, el README de Cal.diy y la documentación oficial del MCP de [Calendly](https://calendly.com/help/connect-calendly-to-your-ai-tools) y [Cal.com](https://cal.com/docs/mcp-server). Si necesitas equipos o sincronizar calendarios, esas dos lo hacen bien.</sub>

## Contenido

- [Por qué Fasti](#por-qué-fasti)
- [Funciones](#funciones)
- [Demo](#demo)
- [Capturas](#capturas)
- [Conectar un asistente](#conectar-un-asistente)
- [Tu propia copia](#tu-propia-copia)
- [Ponla en tu web](#ponla-en-tu-web)
- [Notas](#notas)
- [Contribuir](#contribuir)
- [Licencia](#licencia)
- [Agradecimientos](#agradecimientos)
- [Star History](#star-history)

## Funciones

**Para quien reserva**
- Cinco semanas, las horas y los minutos en una pantalla. Toca una hora o gira las agujas del reloj
- Su hora y la tuya, una sobre otra, en cada paso
- Un enlace privado para mover o cancelar la cita, sin cuenta
- Español e inglés, claro y oscuro, teclado y teléfono

**Para los asistentes**
- Entiende «mañana a las 3 y media», «el viernes por la mañana», «5 de enero 10am» o «lo antes posible», en español e inglés
- Si la frase no está clara o la hora está ocupada, no reserva nada y ofrece las horas libres más cercanas
- Sirve con el protocolo 2026-07-28 y los anteriores desde 2024-11-05

**Para ti**
- Un panel con tus citas, tu horario, los días cerrados y los tipos de cita (en español por ahora)
- Conecta Google Meet en un paso: cada tipo de cita tiene su sala, y el enlace solo lo ve quien reservó
- Dos reservas a la vez no pueden ganar las dos: comprobar y guardar es un solo paso

## Demo

https://github.com/user-attachments/assets/66871867-290b-4f36-85e9-c7bcdb59600c

<sub>22 segundos, en inglés. Empieza sin sonido: actívalo. Con subtítulos en nueve idiomas, en [la web](https://eyver.top/fasti/).</sub>

## Capturas

<table>
  <tr>
    <td colspan="2"><img src=".github/book-en.webp" alt="Cinco semanas, las horas y los minutos en una pantalla. Toca una hora o gira las agujas del reloj" width="100%"><br>Cinco semanas, las horas y los minutos en una pantalla. Toca una hora o gira las agujas del reloj</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/done-en.webp" alt="Un enlace privado para mover o cancelar la cita, sin cuenta" width="100%"><br>Un enlace privado para mover o cancelar la cita, sin cuenta</td>
    <td width="50%" valign="top"><img src=".github/panel-en.webp" alt="Un panel con tus citas, tu horario, los días cerrados y los tipos de cita (en español por ahora)" width="100%"><br>Un panel con tus citas, tu horario, los días cerrados y los tipos de cita (en español por ahora)</td>
  </tr>
</table>

## Conectar un asistente

En Claude, ChatGPT y otros, añade un conector MCP remoto con la dirección y sin autenticación. Esta es la agenda real del autor; tu copia tiene la suya.

```sh
claude mcp add --scope user --transport http fasti https://fasti.eyverode.workers.dev/mcp
```

```json
{ "mcpServers": { "fasti": { "url": "https://fasti.eyverode.workers.dev/mcp" } } }
```

| Dirección | Qué puede hacer |
| --- | --- |
| `/mcp` | Ver horas libres, reservar, y mover o cancelar una cita con su enlace privado |
| `/mcp/<key>` | La tuya, en el panel. Además enumera tus citas y puede mover o cancelar cualquiera. Trátala como una contraseña; en el panel se cambia |

Después pídelo con tus palabras: «agéndame quince minutos el jueves por la mañana». Las respuestas llegan en español.

## Tu propia copia

Necesitas Node 24. `npm start` abre la agenda en `localhost:4180` con una base local y `npm test` pasa las pruebas.

```sh
git clone https://github.com/eyverode/fasti.git
cd fasti
npm start
npm test
```

Para publicarla, crea un proyecto de Firebase con Hosting y entrada con Google, y una cuenta de Cloudflare. Después pon tus nombres aquí:

| Archivo | Qué cambiar |
| --- | --- |
| `.firebaserc`, `firebase.json` | Tu proyecto, la dirección de tu Worker y las webs que pueden insertar la agenda |
| `wrangler.jsonc` | Tu cuenta de Cloudflare, tu dirección y tu proyecto de Firebase |
| `publico/sitio.js`, `publico/index.html` | La dirección de tu Worker |
| `publico/panel.js` | La configuración web de tu Firebase |

```sh
wrangler secret put CLAVE
wrangler secret put DUENO
wrangler secret put FORMSPREE
wrangler deploy
firebase deploy --only hosting
```

`CLAVE` son 32 caracteres al azar, `DUENO` es el correo de Google que puede abrir el panel y `FORMSPREE` es opcional: el formulario que te avisa de las citas nuevas.

El botón **Conectar Google Meet** necesita la [API de Google Meet](https://console.cloud.google.com/apis/library/meet.googleapis.com) activada en tu proyecto de Firebase. Solo pide permiso para crear salas. Quienes reservan el mismo tipo de cita comparten sala, y Google puede retirar una que nadie use en un año.

## Ponla en tu web

```html
<script src="https://fastihq.web.app/insertar.js" async></script>
```

Con eso, cualquier enlace a tu agenda se abre en la misma página, creciendo desde el botón pulsado. Tu web tiene que estar en `frame-ancestors`, en `firebase.json`.

## Notas

- **No lee Google Calendar.** Cierra los días ocupados en el panel. Tus citas sí salen en tu calendario, con un enlace privado.
- **El invitado no recibe correo.** Añade la cita a su calendario y guarda su enlace.
- **Una persona por agenda.** Sin equipos ni pagos.
- **Cualquiera puede reservar.** Hay un límite de 8 reservas por hora y conexión, pero no se confirma por correo.
- **El código está escrito en español:** nombres, comentarios y mensajes.

## Contribuir

Se agradecen avisos de fallos, ideas y arreglos: lee [CONTRIBUTING.md](CONTRIBUTING.md). Las vulnerabilidades van en privado, como explica [SECURITY.md](SECURITY.md).

## Licencia

[MIT](LICENSE) © eyverode

## Agradecimientos

- El nombre viene de los *dies fasti*, los días en que los romanos podían ir a juicio. En el 304 a. C. Cneo Flavio [publicó la lista](https://cts.perseids.org/read/latinLit/phi0914/phi001/perseus-eng3/9.46.1-10.1.5).
- Letra: [Albert Sans](https://github.com/usted/Albert-Sans), [OFL](publico/OFL-albert-sans.txt). Barra de vidrio: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Sonidos: un tic de reloj de sfx-library y dos golpes de [Kenney](https://kenney.nl), [CC0](publico/son/NOTICE.txt).
- Música de la película: “Digital Lemonade”, [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recortada, filtrada y mezclada con voz y efectos. Narración hecha con ElevenLabs.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Ffasti&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
 </picture>
</a>
