<div align="center">
  <img src=".github/logo.svg" alt="Fasti" width="96">
  <h1>Fasti</h1>
  <p><strong>Дни, когда можно.</strong></p>
  <p>Страница записи, которой пользуются без аккаунта, и MCP-сервер, чтобы любой ИИ-ассистент записывал по обычной фразе. Работает в ваших собственных Firebase и Cloudflare.</p>

  <p>
    <a href="https://github.com/eyverode/fasti/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/fasti?style=flat-square&color=a3201a" alt="Последний выпуск"></a>
    <img src="https://img.shields.io/badge/Firebase%20%7C%20Cloudflare%20Workers-333?style=flat-square" alt="Firebase, Cloudflare Workers">
    <img src="https://img.shields.io/badge/MCP-2026--07--28-333?style=flat-square" alt="MCP 2026-07-28">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/fasti?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/fasti/">Сайт</a> ·
    <a href="https://fastihq.web.app/15min">Попробовать</a> ·
    <a href="https://github.com/eyverode/fasti/releases/latest/download/fasti.zip">Скачать</a> ·
    <a href="#возможности">Возможности</a> ·
    <a href="#подключить-ассистента">Подключить ассистента</a> ·
    <a href="https://github.com/eyverode/fasti/issues">Задачи</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · Русский</sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Fasti: The days you’re open. Часы переходят на другое время, и в календаре загорается другой день" width="100%">
</p>

## Почему Fasti

«Завтра в 3» решается одним сообщением, пока кто-нибудь не спросит: в 3 по чьему времени? Fasti показывает оба времени с первого касания, а когда записывает ассистент, дату разбирает обычный код, а не модель.

| | Fasti | [Calendly Free](https://calendly.com/pricing) | [Cal.com Free](https://cal.com/pricing) |
| --- | --- | --- | --- |
| Ассистент гостя записывает, и никому не нужно входить | **Да** | Входит хозяин | Входит хозяин |
| Открытый код | **Да** | Нет | [Cal.diy](https://github.com/calcom/cal.diy), отдельная редакция |
| Для своего сервера | **Только Node 24** | – | Node, PostgreSQL, Yarn |
| Виды встреч | **Без ограничений** | 1 | Без ограничений |
| Читает другие ваши календари, чтобы не было накладок | Нет | **Да** | **Да** |
| Отправляет гостю письмо | Нет | **Да** | **Да** |
| Планирование для команд | Нет | Платно | Платно |
| Готовый хостинг | Нет | **Да** | **Да** |

<sub>Проверено 31 декабря 2026 года на страницах цен, в README Cal.diy и в официальной документации MCP [Calendly](https://calendly.com/help/connect-calendly-to-your-ai-tools) и [Cal.com](https://cal.com/docs/mcp-server). Если нужны команды или синхронизация календарей, эти два сервиса хорошо с этим справляются.</sub>

## Содержание

- [Почему Fasti](#почему-fasti)
- [Возможности](#возможности)
- [Демо](#демо)
- [Скриншоты](#скриншоты)
- [Подключить ассистента](#подключить-ассистента)
- [Своя копия](#своя-копия)
- [На своём сайте](#на-своём-сайте)
- [Примечания](#примечания)
- [Участие](#участие)
- [Лицензия](#лицензия)
- [Благодарности](#благодарности)
- [Star History](#star-history)

## Возможности

**Для того, кто записывается**
- Пять недель, часы и минуты на одном экране. Нажмите на время или поверните стрелки часов
- Его время и ваше, одно над другим, на каждом шаге
- Личная ссылка, чтобы перенести или отменить встречу без аккаунта
- Английский и испанский, светлая и тёмная темы, клавиатура и телефон

**Для ассистентов**
- Понимает «tomorrow at half past 3», «Friday morning», «January 5 at 10am» или «as soon as possible» на английском и испанском
- Если фраза неясна или время занято, ничего не записывает и предлагает ближайшее свободное время
- Работает с протоколом 2026-07-28 и прежними, начиная с 2024-11-05

**Для вас**
- Панель с вашими встречами, часами приёма, выходными и видами встреч (пока на испанском)
- Google Meet подключается за один шаг: у каждого вида встреч своя комната, а ссылку видят только те, кто записался
- Две записи в один момент не могут пройти обе: проверка и сохранение — один шаг

## Демо

https://github.com/user-attachments/assets/66871867-290b-4f36-85e9-c7bcdb59600c

<sub>22 с, на английском. Видео начинается без звука: включите его. С субтитрами на девяти языках — на [сайте](https://eyver.top/fasti/).</sub>

## Скриншоты

<table>
  <tr>
    <td colspan="2"><img src=".github/book-en.webp" alt="Пять недель, часы и минуты на одном экране. Нажмите на время или поверните стрелки часов" width="100%"><br>Пять недель, часы и минуты на одном экране. Нажмите на время или поверните стрелки часов</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/done-en.webp" alt="Личная ссылка, чтобы перенести или отменить встречу без аккаунта" width="100%"><br>Личная ссылка, чтобы перенести или отменить встречу без аккаунта</td>
    <td width="50%" valign="top"><img src=".github/panel-en.webp" alt="Панель с вашими встречами, часами приёма, выходными и видами встреч (пока на испанском)" width="100%"><br>Панель с вашими встречами, часами приёма, выходными и видами встреч (пока на испанском)</td>
  </tr>
</table>

## Подключить ассистента

В Claude, ChatGPT и других добавьте удалённый MCP-коннектор с этим адресом и без авторизации. Это настоящий календарь автора; у вашей копии будет свой адрес.

```sh
claude mcp add --scope user --transport http fasti https://fasti.eyverode.workers.dev/mcp
```

```json
{ "mcpServers": { "fasti": { "url": "https://fasti.eyverode.workers.dev/mcp" } } }
```

| Адрес | Что умеет |
| --- | --- |
| `/mcp` | Показать свободное время, записать, перенести или отменить встречу по личной ссылке |
| `/mcp/<key>` | Ваш, из панели. Ещё он показывает список встреч и может перенести или отменить любую. Берегите его как пароль; сменить можно в панели |

Затем просите своими словами: «book me fifteen minutes on Thursday morning». Ответы приходят на испанском, ассистент их переведёт.

## Своя копия

Нужен Node 24. `npm start` открывает календарь на `localhost:4180` с локальной базой, `npm test` запускает тесты.

```sh
git clone https://github.com/eyverode/fasti.git
cd fasti
npm start
npm test
```

Чтобы опубликовать, создайте проект Firebase с Hosting и входом через Google и аккаунт Cloudflare. Затем впишите свои имена:

| Файл | Что изменить |
| --- | --- |
| `.firebaserc`, `firebase.json` | Ваш проект, адрес вашего Worker и сайты, которым можно встраивать календарь |
| `wrangler.jsonc` | Ваш аккаунт Cloudflare, ваш адрес и проект Firebase |
| `publico/sitio.js`, `publico/index.html` | Адрес вашего Worker |
| `publico/panel.js` | Веб-конфигурация вашего Firebase |

```sh
wrangler secret put CLAVE
wrangler secret put DUENO
wrangler secret put FORMSPREE
wrangler deploy
firebase deploy --only hosting
```

`CLAVE` — 32 случайных символа, `DUENO` — адрес Google, которому открыта панель, `FORMSPREE` необязателен: это форма, которая сообщает вам о новых встречах.

Для кнопки **Conectar Google Meet** включите [Google Meet API](https://console.cloud.google.com/apis/library/meet.googleapis.com) в вашем проекте Firebase. Она запрашивает только разрешение создавать комнаты. У встреч одного вида общая комната, а комнату, которой не пользовались год, Google может удалить.

## На своём сайте

```html
<script src="https://fastihq.web.app/insertar.js" async></script>
```

После этого любая ссылка на ваш календарь открывается на той же странице, вырастая из нажатой кнопки. Ваш сайт должен быть указан в `frame-ancestors` в `firebase.json`.

## Примечания

- **Google Calendar не читается.** Закрывайте занятые дни в панели. Ваши встречи появляются в вашем календаре через личную ленту.
- **Гость не получает писем.** Он добавляет встречу в свой календарь и хранит ссылку.
- **Один человек на календарь.** Без команд и платежей.
- **Записаться может любой.** Есть лимит: 8 записей в час на подключение, но подтверждения по почте нет.
- **Код написан на испанском:** имена, комментарии и сообщения.

## Участие

Сообщения об ошибках, идеи и исправления приветствуются: прочитайте [CONTRIBUTING.md](CONTRIBUTING.md). Об уязвимостях сообщайте приватно, как описано в [SECURITY.md](SECURITY.md).

## Лицензия

[MIT](LICENSE) © eyverode

## Благодарности

- Название происходит от *dies fasti* — дней, когда римляне могли обращаться в суд. В 304 году до н. э. Гней Флавий [опубликовал их список](https://cts.perseids.org/read/latinLit/phi0914/phi001/perseus-eng3/9.46.1-10.1.5).
- Шрифт: [Albert Sans](https://github.com/usted/Albert-Sans), [OFL](publico/OFL-albert-sans.txt). Стеклянная панель: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Звуки: тиканье часов из sfx-library и два удара от [Kenney](https://kenney.nl), [CC0](publico/son/NOTICE.txt).
- Музыка фильма: “Digital Lemonade”, [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), сокращена, обработана фильтром и сведена с голосом и эффектами. Закадровый голос создан в ElevenLabs.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Ffasti&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
 </picture>
</a>
