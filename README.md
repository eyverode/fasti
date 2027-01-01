<div align="center">
  <img src=".github/logo.svg" alt="Fasti" width="96">
  <h1>Fasti</h1>
  <p><strong>The days you’re open.</strong></p>
  <p>A booking page people use without an account, and an MCP server so any AI assistant can book from a plain sentence. It runs on your own Firebase and Cloudflare.</p>

  <p>
    <a href="https://github.com/eyverode/fasti/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/fasti?style=flat-square&color=a3201a" alt="Latest release"></a>
    <img src="https://img.shields.io/badge/Firebase%20%7C%20Cloudflare%20Workers-333?style=flat-square" alt="Firebase, Cloudflare Workers">
    <img src="https://img.shields.io/badge/MCP-2026--07--28-333?style=flat-square" alt="MCP 2026-07-28">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/fasti?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/fasti/">Website</a> ·
    <a href="https://fastihq.web.app/15min">Try it</a> ·
    <a href="https://github.com/eyverode/fasti/releases/latest/download/fasti.zip">Download</a> ·
    <a href="#features">Features</a> ·
    <a href="#connect-an-assistant">Connect an assistant</a> ·
    <a href="https://github.com/eyverode/fasti/issues">Issues</a>
  </p>

  <p><sub>English · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Fasti: The days you’re open. A clock turns to another hour and another day lights up on the calendar" width="100%">
</p>

## Why Fasti

“Tomorrow at 3” takes one message until somebody asks whose 3. Fasti shows both hours from the first tap, and when an assistant does the booking, ordinary code reads the date instead of the model.

| | Fasti | [Calendly Free](https://calendly.com/pricing) | [Cal.com Free](https://cal.com/pricing) |
| --- | --- | --- | --- |
| A guest’s assistant can book with nobody signing in | **Yes** | The host signs in | The host signs in |
| Open source | **Yes** | No | [Cal.diy](https://github.com/calcom/cal.diy), a separate edition |
| To run it yourself | **Node 24, nothing else** | – | Node, PostgreSQL, Yarn |
| Kinds of booking | **Unlimited** | 1 | Unlimited |
| Reads your other calendars to avoid clashes | No | **Yes** | **Yes** |
| Emails the guest | No | **Yes** | **Yes** |
| Team scheduling | No | Paid | Paid |
| Hosted for you | No | **Yes** | **Yes** |

<sub>Checked on 31 December 2026 on the pricing pages, the Cal.diy README and the official MCP docs of [Calendly](https://calendly.com/help/connect-calendly-to-your-ai-tools) and [Cal.com](https://cal.com/docs/mcp-server). If you need teams or calendar sync, those two do it well.</sub>

## Table of contents

- [Why Fasti](#why-fasti)
- [Features](#features)
- [Demo](#demo)
- [Screenshots](#screenshots)
- [Connect an assistant](#connect-an-assistant)
- [Run your own](#run-your-own)
- [Put it in your website](#put-it-in-your-website)
- [Notes](#notes)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Star History](#star-history)

## Features

**For the person booking**
- Five weeks, the hours and the minutes on one screen. Tap a time or turn the hands of the clock
- Their hour and yours, one above the other, at every step
- A private link to move or cancel the booking, with no account
- English and Spanish, light and dark, keyboard and phone

**For assistants**
- Understands “tomorrow at half past 3”, “Friday morning”, “January 5 at 10am” or “as soon as possible”, in English and Spanish
- If the sentence is unclear or the hour is taken, it books nothing and offers the closest openings
- Works with the 2026-07-28 protocol and the earlier ones since 2024-11-05

**For you**
- A panel with your bookings, your hours, days off and kinds of booking (in Spanish for now)
- Connect Google Meet in one step: each kind of booking gets its own room, and only people who booked see the link
- Two bookings at the same moment can’t both win: checking and saving are a single step

## Demo

https://github.com/user-attachments/assets/66871867-290b-4f36-85e9-c7bcdb59600c

<sub>22 seconds. It starts muted: turn the sound on. With subtitles in nine languages, on [the website](https://eyver.top/fasti/).</sub>

## Screenshots

<table>
  <tr>
    <td colspan="2"><img src=".github/book-en.webp" alt="Five weeks, the hours and the minutes on one screen. Tap a time or turn the hands of the clock" width="100%"><br>Five weeks, the hours and the minutes on one screen. Tap a time or turn the hands of the clock</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/done-en.webp" alt="A private link to move or cancel the booking, with no account" width="100%"><br>A private link to move or cancel the booking, with no account</td>
    <td width="50%" valign="top"><img src=".github/panel-en.webp" alt="A panel with your bookings, your hours, days off and kinds of booking (in Spanish for now)" width="100%"><br>A panel with your bookings, your hours, days off and kinds of booking (in Spanish for now)</td>
  </tr>
</table>

## Connect an assistant

In Claude, ChatGPT and others, add a remote MCP connector with the address and no sign-in. This one is the author’s real calendar; your copy has its own.

```sh
claude mcp add --scope user --transport http fasti https://fasti.eyverode.workers.dev/mcp
```

```json
{ "mcpServers": { "fasti": { "url": "https://fasti.eyverode.workers.dev/mcp" } } }
```

| Address | What it can do |
| --- | --- |
| `/mcp` | See openings, book, and move or cancel a booking with its private link |
| `/mcp/<key>` | Yours, from the panel. It also lists your bookings and can move or cancel any of them. Treat it like a password; you can change it in the panel |

Then ask in your own words: “book me fifteen minutes on Thursday morning”. The answers come back in Spanish and your assistant translates them.

## Run your own

You need Node 24. `npm start` opens the calendar on `localhost:4180` with a local database, and `npm test` runs the tests.

```sh
git clone https://github.com/eyverode/fasti.git
cd fasti
npm start
npm test
```

To publish it, create a Firebase project with Hosting and Google sign-in, and a Cloudflare account. Then put your names here:

| File | What to change |
| --- | --- |
| `.firebaserc`, `firebase.json` | Your project, the address of your Worker and the websites that may embed the calendar |
| `wrangler.jsonc` | Your Cloudflare account, your address and your Firebase project |
| `publico/sitio.js`, `publico/index.html` | The address of your Worker |
| `publico/panel.js` | Your Firebase web configuration |

```sh
wrangler secret put CLAVE
wrangler secret put DUENO
wrangler secret put FORMSPREE
wrangler deploy
firebase deploy --only hosting
```

`CLAVE` is 32 random characters, `DUENO` is the Google address that may open the panel and `FORMSPREE` is optional: the form that emails you about new bookings.

The **Connect Google Meet** button needs the [Google Meet API](https://console.cloud.google.com/apis/library/meet.googleapis.com) enabled in your Firebase project. It only asks for permission to create rooms. Everyone who books the same kind of call gets the same room, and Google may retire a room nobody uses for a year.

## Put it in your website

```html
<script src="https://fastihq.web.app/insertar.js" async></script>
```

With that, any link to your calendar opens on the same page, growing out of the button that was pressed. Your website has to be listed in `frame-ancestors`, in `firebase.json`.

## Notes

- **It doesn’t read Google Calendar.** Close busy days in the panel. Your bookings do appear in your calendar through a private feed.
- **The guest gets no email.** They add the event to their calendar and keep their link.
- **One person per calendar.** No teams and no payments.
- **Anyone can book.** There is a limit of 8 bookings an hour per connection, but no confirmation by email.
- **The code is written in Spanish:** names, comments and messages.

## Contributing

Bug reports, ideas and fixes are welcome: read [CONTRIBUTING.md](CONTRIBUTING.md). Vulnerabilities go in private, as [SECURITY.md](SECURITY.md) explains.

## License

[MIT](LICENSE) © eyverode

## Acknowledgements

- The name comes from the *dies fasti*, the days when Romans could go to court. In 304 BC Gnaeus Flavius [published the list](https://cts.perseids.org/read/latinLit/phi0914/phi001/perseus-eng3/9.46.1-10.1.5).
- Font: [Albert Sans](https://github.com/usted/Albert-Sans), [OFL](publico/OFL-albert-sans.txt). Glass bar: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Sounds: a clock tick from sfx-library and two impacts by [Kenney](https://kenney.nl), [CC0](publico/son/NOTICE.txt).
- Music of the film: “Digital Lemonade”, [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), shortened, filtered and mixed with voice and sound effects. Narration made with ElevenLabs.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Ffasti&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
 </picture>
</a>
