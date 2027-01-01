<div align="center">
  <img src=".github/logo.svg" alt="Fasti" width="96">
  <h1>Fasti</h1>
  <p><strong>开放的日子。</strong></p>
  <p>一个无需账号即可使用的预约页面，外加一个 MCP 服务器，让任何 AI 助手都能根据一句日常的话完成预约。运行在你自己的 Firebase 和 Cloudflare 上。</p>

  <p>
    <a href="https://github.com/eyverode/fasti/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/fasti?style=flat-square&color=a3201a" alt="最新版本"></a>
    <img src="https://img.shields.io/badge/Firebase%20%7C%20Cloudflare%20Workers-333?style=flat-square" alt="Firebase, Cloudflare Workers">
    <img src="https://img.shields.io/badge/MCP-2026--07--28-333?style=flat-square" alt="MCP 2026-07-28">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/fasti?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/fasti/">网站</a> ·
    <a href="https://fastihq.web.app/15min">试一试</a> ·
    <a href="https://github.com/eyverode/fasti/releases/latest/download/fasti.zip">下载</a> ·
    <a href="#功能">功能</a> ·
    <a href="#连接助手">连接助手</a> ·
    <a href="https://github.com/eyverode/fasti/issues">问题反馈</a>
  </p>

  <p><sub><a href="README.md">English</a> · 简体中文 · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Fasti：The days you’re open. 时钟转到另一个时间，日历上另一天亮起" width="100%">
</p>

## 为什么选择 Fasti

“明天 3 点”一条消息就能说定，直到有人问：谁那边的 3 点？Fasti 从第一次点击起就显示双方的时间；由助手预约时，日期由普通代码解析，而不是由模型猜测。

| | Fasti | [Calendly Free](https://calendly.com/pricing) | [Cal.com Free](https://cal.com/pricing) |
| --- | --- | --- | --- |
| 访客的助手无需任何人登录即可预约 | **是** | 需要主人登录 | 需要主人登录 |
| 开源 | **是** | 否 | [Cal.diy](https://github.com/calcom/cal.diy)，独立版本 |
| 自行部署需要 | **只需 Node 24** | – | Node, PostgreSQL, Yarn |
| 预约类型 | **不限** | 1 | 不限 |
| 读取你的其他日历以避免冲突 | 否 | **是** | **是** |
| 给访客发邮件 | 否 | **是** | **是** |
| 团队排期 | 否 | 付费 | 付费 |
| 提供托管 | 否 | **是** | **是** |

<sub>2026 年 12 月 31 日核对自定价页面、Cal.diy 的 README，以及 [Calendly](https://calendly.com/help/connect-calendly-to-your-ai-tools) 和 [Cal.com](https://cal.com/docs/mcp-server) 的官方 MCP 文档。如果你需要团队功能或日历同步，它们做得很好。</sub>

## 目录

- [为什么选择 Fasti](#为什么选择-fasti)
- [功能](#功能)
- [演示](#演示)
- [截图](#截图)
- [连接助手](#连接助手)
- [部署你自己的](#部署你自己的)
- [嵌入你的网站](#嵌入你的网站)
- [说明](#说明)
- [参与贡献](#参与贡献)
- [许可证](#许可证)
- [致谢](#致谢)
- [Star History](#star-history)

## 功能

**给预约的人**
- 五周的日期、小时和分钟都在一个屏幕上。点选时间，或转动时钟的指针
- 每一步都上下并排显示对方和你的时间
- 一个私密链接即可改期或取消，无需账号
- 英语和西班牙语，浅色和深色，支持键盘和手机

**给助手**
- 能理解英语和西班牙语的说法，例如 “tomorrow at half past 3”、“Friday morning”、“January 5 at 10am” 或 “as soon as possible”
- 如果语句不清楚或时间已被占用，不会预约，而是给出最接近的空闲时间
- 支持 2026-07-28 协议，以及自 2024-11-05 以来的早期版本

**给你**
- 一个面板，管理预约、开放时间、休息日和预约类型（目前为西班牙语）
- 一步连接 Google Meet：每种预约都有自己的会议室，只有预约的人能看到链接
- 同一时刻的两个预约不可能都成功：检查和保存是同一步

## 演示

https://github.com/user-attachments/assets/66871867-290b-4f36-85e9-c7bcdb59600c

<sub>时长 22 秒，英文。默认静音播放，请打开声音。[网站上](https://eyver.top/fasti/)有九种语言的字幕。</sub>

## 截图

<table>
  <tr>
    <td colspan="2"><img src=".github/book-en.webp" alt="五周的日期、小时和分钟都在一个屏幕上。点选时间，或转动时钟的指针" width="100%"><br>五周的日期、小时和分钟都在一个屏幕上。点选时间，或转动时钟的指针</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/done-en.webp" alt="一个私密链接即可改期或取消，无需账号" width="100%"><br>一个私密链接即可改期或取消，无需账号</td>
    <td width="50%" valign="top"><img src=".github/panel-en.webp" alt="一个面板，管理预约、开放时间、休息日和预约类型（目前为西班牙语）" width="100%"><br>一个面板，管理预约、开放时间、休息日和预约类型（目前为西班牙语）</td>
  </tr>
</table>

## 连接助手

在 Claude、ChatGPT 等应用中，用这个地址添加远程 MCP 连接器，无需身份验证。这是作者真实的日历；你部署的版本有自己的地址。

```sh
claude mcp add --scope user --transport http fasti https://fasti.eyverode.workers.dev/mcp
```

```json
{ "mcpServers": { "fasti": { "url": "https://fasti.eyverode.workers.dev/mcp" } } }
```

| 地址 | 能做什么 |
| --- | --- |
| `/mcp` | 查看空闲时间、预约，并用私密链接改期或取消 |
| `/mcp/<key>` | 你自己的地址，在面板中获取。还能列出你的预约，并改期或取消任意一个。请像密码一样保管；可在面板中更换 |

然后用自己的话说就行：“book me fifteen minutes on Thursday morning”。服务器以西班牙语回答，由你的助手翻译。

## 部署你自己的

需要 Node 24。`npm start` 会在 `localhost:4180` 用本地数据库打开日历，`npm test` 运行测试。

```sh
git clone https://github.com/eyverode/fasti.git
cd fasti
npm start
npm test
```

要发布它，请创建一个启用 Hosting 和 Google 登录的 Firebase 项目，以及一个 Cloudflare 账号。然后在这些文件中填入你的名称：

| 文件 | 要改什么 |
| --- | --- |
| `.firebaserc`, `firebase.json` | 你的项目、你的 Worker 地址，以及允许嵌入日历的网站 |
| `wrangler.jsonc` | 你的 Cloudflare 账号、你的地址和 Firebase 项目 |
| `publico/sitio.js`, `publico/index.html` | 你的 Worker 地址 |
| `publico/panel.js` | 你的 Firebase 网页配置 |

```sh
wrangler secret put CLAVE
wrangler secret put DUENO
wrangler secret put FORMSPREE
wrangler deploy
firebase deploy --only hosting
```

`CLAVE` 是 32 个随机字符，`DUENO` 是可以打开面板的 Google 邮箱，`FORMSPREE` 可选：用来通知你有新预约的表单。

使用 **Conectar Google Meet** 按钮前，请在你的 Firebase 项目中启用 [Google Meet API](https://console.cloud.google.com/apis/library/meet.googleapis.com)。它只请求创建会议室的权限。同一种预约共用一个会议室；一年无人使用的会议室可能会被 Google 停用。

## 嵌入你的网站

```html
<script src="https://fastihq.web.app/insertar.js" async></script>
```

这样，任何指向你日历的链接都会在当前页面打开，从被点击的按钮展开。你的网站必须列在 `firebase.json` 的 `frame-ancestors` 中。

## 说明

- **不读取 Google Calendar。** 请在面板中关闭忙碌的日子。你的预约会通过私密订阅出现在你的日历里。
- **访客不会收到邮件。** 他们把事件加入自己的日历并保存链接。
- **每个日历只供一人使用。** 没有团队和付款功能。
- **任何人都可以预约。** 每个连接每小时最多 8 次预约，但没有邮件确认。
- **代码用西班牙语编写：** 名称、注释和消息都是。

## 参与贡献

欢迎反馈问题、提出想法和修复：请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。安全漏洞请按 [SECURITY.md](SECURITY.md) 的说明私下报告。

## 许可证

[MIT](LICENSE) © eyverode

## 致谢

- 名称来自 *dies fasti*，即罗马人可以上法庭的日子。公元前 304 年，格奈乌斯·弗拉维乌斯[公布了这份名单](https://cts.perseids.org/read/latinLit/phi0914/phi001/perseus-eng3/9.46.1-10.1.5)。
- 字体：[Albert Sans](https://github.com/usted/Albert-Sans), [OFL](publico/OFL-albert-sans.txt)。玻璃导航栏：[liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt)。
- 声音：sfx-library 的时钟滴答声和 [Kenney](https://kenney.nl) 的两个敲击声，[CC0](publico/son/NOTICE.txt)。
- 影片音乐：“Digital Lemonade”, [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，经过剪短、滤波并与旁白和音效混合。旁白由 ElevenLabs 制作。

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Ffasti&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
 </picture>
</a>
