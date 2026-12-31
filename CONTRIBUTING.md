# Contributing to Fasti

Thanks for helping out! Bug reports, ideas, fixes and translations are all welcome.

## Issues and questions

- **Bugs, ideas and questions:** [open an issue](https://github.com/eyverode/fasti/issues/new). For a bug, say what you did, what you expected and what happened, plus your system, your browser with its version, and the two time zones involved.
- If a sentence was read wrong, send the exact sentence, the day you wrote it and the hour you meant.
- **Leave out** the private link of a booking, your owner address (`/mcp/<key>`), and the names and emails of your guests.
- **Vulnerabilities** do not go in an issue. Report them in private, as the [security policy](SECURITY.md) explains.
- English, Spanish and Chinese are all fine.

## Before you start on code

- For anything small (a bug, a typo, a phrase it should understand), go ahead and open a pull request.
- For anything large (calendar sync, teams, payments, a change to how bookings are stored), open an issue first. That can save you work on something that might not fit.

## Building and checking

There is nothing to install or build: Node 24 and no packages.

```sh
npm start
npm test
```

`npm start` opens the booking page on `http://localhost:4180`, with the panel on `/panel` and the MCP server on `/mcp`. The first run writes `.dev.vars`; put your Google address in `DUENO` there to open the panel. Your bookings stay in `agenda.db`, on your computer.

If you touch anything people see, run the tests that open a real Chrome too. They need [Playwright](https://playwright.dev), and `PW` can point to its `index.mjs` if you keep it elsewhere. Give each one a folder outside the repository for its pictures:

```sh
node pruebas/mirar.mjs <folder>
node pruebas/insertar.mjs <folder>
node pruebas/sitio.mjs <folder>
```

The website is written in `site/`. After changing it, or anything it copies from the calendar (the sentence reader, the time zones, the font, the icon, the sounds), run:

```sh
node site/build.mjs
```

| File | What it does |
| --- | --- |
| `src/horas.mjs` | Free openings and time zones |
| `src/cuando.mjs` | Reads “tomorrow at 3” in English and Spanish |
| `src/mcp.mjs` | The MCP server |
| `src/app.mjs` | API, permissions, limits and notices |
| `src/cuenta.mjs` | Checks the Google session |
| `src/ics.mjs` | Calendar files |
| `src/local.mjs` | Runs everything on your computer |
| `publico/` | Booking page and panel |
| `publico/insertar.js` | Opens the calendar inside another website |

## Writing the change

- **The code is in Spanish:** names, comments and messages. Follow that, even if the pull request is in English.
- **No packages, no framework.** Plain JavaScript and CSS.
- **The server reads the date, never the model.** A new phrase goes in `src/cuando.mjs`, with a case in `pruebas/cuando.test.mjs` for what it means and one for what it must not mean.
- **When in doubt, book nothing.** An unclear sentence gets the closest openings back.
- **Checking an hour and saving it is a single step.** Two people asking at once can't both win; a change there needs its test.
- **What a guest writes is not trusted.** Names and notes only reach the page through the `h` template in `publico/comun.js`, which escapes them.
- **Nobody’s name or email is shown** to anyone but the owner and whoever has the private link.
- **Text people see** is short, in English and Spanish.
- **Movement** respects “reduce motion”.
- **Not accepted:** analytics, ads, or code copied from another product without a license that allows it.

## Pull requests

- **One pull request, one change.** A fix and an unrelated cleanup are two pull requests.
- **Title:** what changes for the person using it, for example "“Friday morning” is understood". The same goes for commit messages, in English.
- **Description:** what was wrong or missing, what changed, what you checked and what you could not check. Add "Fixes #13" when it closes an issue, and a picture before and after for anything you can see.
- If it changes what the README says, change `README.md`. The other eight languages follow it: change the ones you speak and say which are left.

## License

By contributing, you agree that your contribution is licensed under the project's [MIT](LICENSE) license. Add only pictures, sounds and fonts you may share, with their license and author.
