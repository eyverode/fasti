<div align="center">
  <img src=".github/logo.svg" alt="Fasti" width="96">
  <h1>Fasti</h1>
  <p><strong>Die Tage, an denen es geht.</strong></p>
  <p>Eine Buchungsseite, die ohne Konto funktioniert, und ein MCP-Server, über den jeder KI-Assistent aus einem normalen Satz einen Termin bucht. Läuft in deinem eigenen Firebase und Cloudflare.</p>

  <p>
    <a href="https://github.com/eyverode/fasti/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/fasti?style=flat-square&color=a3201a" alt="Neueste Version"></a>
    <img src="https://img.shields.io/badge/Firebase%20%7C%20Cloudflare%20Workers-333?style=flat-square" alt="Firebase, Cloudflare Workers">
    <img src="https://img.shields.io/badge/MCP-2026--07--28-333?style=flat-square" alt="MCP 2026-07-28">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/fasti?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/fasti/">Website</a> ·
    <a href="https://fastihq.web.app/15min">Ausprobieren</a> ·
    <a href="https://github.com/eyverode/fasti/releases/latest/download/fasti.zip">Herunterladen</a> ·
    <a href="#funktionen">Funktionen</a> ·
    <a href="#assistenten-verbinden">Assistenten verbinden</a> ·
    <a href="https://github.com/eyverode/fasti/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · Deutsch · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Fasti: The days you’re open. Eine Uhr dreht sich auf eine andere Stunde und ein anderer Tag leuchtet im Kalender auf" width="100%">
</p>

## Warum Fasti

„Morgen um 3“ ist mit einer Nachricht erledigt, bis jemand fragt, wessen 3 Uhr. Fasti zeigt vom ersten Tippen an beide Uhrzeiten, und wenn ein Assistent bucht, liest gewöhnlicher Code das Datum und nicht das Modell.

| | Fasti | [Calendly Free](https://calendly.com/pricing) | [Cal.com Free](https://cal.com/pricing) |
| --- | --- | --- | --- |
| Der Assistent des Gastes bucht, ohne dass sich jemand anmeldet | **Ja** | Gastgeber meldet sich an | Gastgeber meldet sich an |
| Open Source | **Ja** | Nein | [Cal.diy](https://github.com/calcom/cal.diy), eine eigene Ausgabe |
| Für den eigenen Betrieb | **Node 24, sonst nichts** | – | Node, PostgreSQL, Yarn |
| Terminarten | **Unbegrenzt** | 1 | Unbegrenzt |
| Liest deine anderen Kalender, um Überschneidungen zu vermeiden | Nein | **Ja** | **Ja** |
| Schreibt dem Gast E-Mails | Nein | **Ja** | **Ja** |
| Teamplanung | Nein | Kostenpflichtig | Kostenpflichtig |
| Hosting inklusive | Nein | **Ja** | **Ja** |

<sub>Geprüft am 31. Dezember 2026 auf den Preisseiten, im README von Cal.diy und in der offiziellen MCP-Dokumentation von [Calendly](https://calendly.com/help/connect-calendly-to-your-ai-tools) und [Cal.com](https://cal.com/docs/mcp-server). Wer Teams oder Kalenderabgleich braucht, ist dort gut aufgehoben.</sub>

## Inhalt

- [Warum Fasti](#warum-fasti)
- [Funktionen](#funktionen)
- [Demo](#demo)
- [Screenshots](#screenshots)
- [Assistenten verbinden](#assistenten-verbinden)
- [Selbst betreiben](#selbst-betreiben)
- [In die eigene Website einbauen](#in-die-eigene-website-einbauen)
- [Hinweise](#hinweise)
- [Mitmachen](#mitmachen)
- [Lizenz](#lizenz)
- [Danksagungen](#danksagungen)
- [Star History](#star-history)

## Funktionen

**Für den Gast**
- Fünf Wochen, Stunden und Minuten auf einem Bildschirm. Eine Zeit antippen oder die Uhrzeiger drehen
- Seine Uhrzeit und deine, bei jedem Schritt übereinander
- Ein privater Link zum Verschieben oder Absagen, ohne Konto
- Englisch und Spanisch, hell und dunkel, Tastatur und Handy

**Für Assistenten**
- Versteht „tomorrow at half past 3“, „Friday morning“, „January 5 at 10am“ oder „as soon as possible“, auf Englisch und Spanisch
- Ist der Satz unklar oder die Zeit belegt, wird nichts gebucht, sondern die nächsten freien Zeiten angeboten
- Funktioniert mit dem Protokoll 2026-07-28 und den früheren seit 2024-11-05

**Für dich**
- Ein Panel mit deinen Terminen, Zeiten, freien Tagen und Terminarten (vorerst auf Spanisch)
- Google Meet in einem Schritt verbinden: Jede Terminart bekommt ihren eigenen Raum, und den Link sieht nur, wer gebucht hat
- Zwei Buchungen im selben Moment können nicht beide gewinnen: Prüfen und Speichern ist ein einziger Schritt

## Demo

https://github.com/user-attachments/assets/66871867-290b-4f36-85e9-c7bcdb59600c

<sub>22 Sekunden, auf Englisch. Startet stumm: Ton einschalten. Mit Untertiteln in neun Sprachen auf [der Website](https://eyver.top/fasti/).</sub>

## Screenshots

<table>
  <tr>
    <td colspan="2"><img src=".github/book-en.webp" alt="Fünf Wochen, Stunden und Minuten auf einem Bildschirm. Eine Zeit antippen oder die Uhrzeiger drehen" width="100%"><br>Fünf Wochen, Stunden und Minuten auf einem Bildschirm. Eine Zeit antippen oder die Uhrzeiger drehen</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/done-en.webp" alt="Ein privater Link zum Verschieben oder Absagen, ohne Konto" width="100%"><br>Ein privater Link zum Verschieben oder Absagen, ohne Konto</td>
    <td width="50%" valign="top"><img src=".github/panel-en.webp" alt="Ein Panel mit deinen Terminen, Zeiten, freien Tagen und Terminarten (vorerst auf Spanisch)" width="100%"><br>Ein Panel mit deinen Terminen, Zeiten, freien Tagen und Terminarten (vorerst auf Spanisch)</td>
  </tr>
</table>

## Assistenten verbinden

Füge in Claude, ChatGPT und anderen einen entfernten MCP-Connector mit dieser Adresse und ohne Anmeldung hinzu. Das ist der echte Kalender des Autors; deine Kopie hat ihre eigene Adresse.

```sh
claude mcp add --scope user --transport http fasti https://fasti.eyverode.workers.dev/mcp
```

```json
{ "mcpServers": { "fasti": { "url": "https://fasti.eyverode.workers.dev/mcp" } } }
```

| Adresse | Was sie kann |
| --- | --- |
| `/mcp` | Freie Zeiten sehen, buchen und einen Termin über seinen privaten Link verschieben oder absagen |
| `/mcp/<key>` | Deine, aus dem Panel. Sie listet auch deine Termine auf und kann jeden verschieben oder absagen. Behandle sie wie ein Passwort; im Panel lässt sie sich ändern |

Dann frag mit eigenen Worten: „book me fifteen minutes on Thursday morning“. Die Antworten kommen auf Spanisch, dein Assistent übersetzt sie.

## Selbst betreiben

Du brauchst Node 24. `npm start` öffnet den Kalender auf `localhost:4180` mit lokaler Datenbank, `npm test` führt die Tests aus.

```sh
git clone https://github.com/eyverode/fasti.git
cd fasti
npm start
npm test
```

Zum Veröffentlichen brauchst du ein Firebase-Projekt mit Hosting und Google-Anmeldung sowie ein Cloudflare-Konto. Trage deine Namen dann hier ein:

| Datei | Was zu ändern ist |
| --- | --- |
| `.firebaserc`, `firebase.json` | Dein Projekt, die Adresse deines Workers und die Websites, die den Kalender einbetten dürfen |
| `wrangler.jsonc` | Dein Cloudflare-Konto, deine Adresse und dein Firebase-Projekt |
| `publico/sitio.js`, `publico/index.html` | Die Adresse deines Workers |
| `publico/panel.js` | Deine Firebase-Webkonfiguration |

```sh
wrangler secret put CLAVE
wrangler secret put DUENO
wrangler secret put FORMSPREE
wrangler deploy
firebase deploy --only hosting
```

`CLAVE` sind 32 zufällige Zeichen, `DUENO` ist die Google-Adresse, die das Panel öffnen darf, und `FORMSPREE` ist optional: das Formular, das dich über neue Termine benachrichtigt.

Die Schaltfläche **Conectar Google Meet** braucht die aktivierte [Google Meet API](https://console.cloud.google.com/apis/library/meet.googleapis.com) in deinem Firebase-Projekt. Sie fragt nur nach der Erlaubnis, Räume zu erstellen. Alle Termine derselben Art nutzen denselben Raum, und Google kann einen Raum löschen, den ein Jahr lang niemand nutzt.

## In die eigene Website einbauen

```html
<script src="https://fastihq.web.app/insertar.js" async></script>
```

Damit öffnet sich jeder Link zu deinem Kalender auf derselben Seite und wächst aus dem gedrückten Knopf. Deine Website muss in `frame-ancestors` in `firebase.json` stehen.

## Hinweise

- **Google Calendar wird nicht gelesen.** Sperre volle Tage im Panel. Deine Termine erscheinen über einen privaten Feed in deinem Kalender.
- **Der Gast bekommt keine E-Mail.** Er trägt den Termin in seinen Kalender ein und behält seinen Link.
- **Eine Person pro Kalender.** Keine Teams und keine Zahlungen.
- **Jeder kann buchen.** Es gibt ein Limit von 8 Buchungen pro Stunde und Verbindung, aber keine Bestätigung per E-Mail.
- **Der Code ist auf Spanisch geschrieben:** Namen, Kommentare und Meldungen.

## Mitmachen

Fehlerberichte, Ideen und Korrekturen sind willkommen: siehe [CONTRIBUTING.md](CONTRIBUTING.md). Sicherheitslücken bitte vertraulich melden, wie in [SECURITY.md](SECURITY.md) beschrieben.

## Lizenz

[MIT](LICENSE) © eyverode

## Danksagungen

- Der Name kommt von den *dies fasti*, den Tagen, an denen Römer vor Gericht gehen konnten. 304 v. Chr. [veröffentlichte](https://cts.perseids.org/read/latinLit/phi0914/phi001/perseus-eng3/9.46.1-10.1.5) Gnaeus Flavius die Liste.
- Schrift: [Albert Sans](https://github.com/usted/Albert-Sans), [OFL](publico/OFL-albert-sans.txt). Glasleiste: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Klänge: ein Uhrticken aus sfx-library und zwei Schläge von [Kenney](https://kenney.nl), [CC0](publico/son/NOTICE.txt).
- Filmmusik: “Digital Lemonade”, [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), gekürzt, gefiltert und mit Stimme und Effekten gemischt. Sprecherstimme mit ElevenLabs erzeugt.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Ffasti&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
 </picture>
</a>
