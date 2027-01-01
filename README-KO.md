<div align="center">
  <img src=".github/logo.svg" alt="Fasti" width="96">
  <h1>Fasti</h1>
  <p><strong>만날 수 있는 날.</strong></p>
  <p>계정 없이 쓰는 예약 페이지와, 평범한 한 문장으로 어떤 AI 어시스턴트든 예약할 수 있는 MCP 서버입니다. 직접 만든 Firebase와 Cloudflare에서 작동합니다.</p>

  <p>
    <a href="https://github.com/eyverode/fasti/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/fasti?style=flat-square&color=a3201a" alt="최신 릴리스"></a>
    <img src="https://img.shields.io/badge/Firebase%20%7C%20Cloudflare%20Workers-333?style=flat-square" alt="Firebase, Cloudflare Workers">
    <img src="https://img.shields.io/badge/MCP-2026--07--28-333?style=flat-square" alt="MCP 2026-07-28">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/fasti?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/fasti/">웹사이트</a> ·
    <a href="https://fastihq.web.app/15min">써 보기</a> ·
    <a href="https://github.com/eyverode/fasti/releases/latest/download/fasti.zip">다운로드</a> ·
    <a href="#기능">기능</a> ·
    <a href="#어시스턴트-연결">어시스턴트 연결</a> ·
    <a href="https://github.com/eyverode/fasti/issues">이슈</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · 한국어 · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Fasti: The days you’re open. 시계가 다른 시간으로 돌고 달력의 다른 날짜가 켜진다" width="100%">
</p>

## 왜 Fasti인가

“내일 3시”는 메시지 하나면 끝납니다. 누구의 3시냐고 묻기 전까지는요. Fasti는 첫 터치부터 양쪽 시간을 보여 주고, 어시스턴트가 예약할 때는 모델이 아니라 일반 코드가 날짜를 읽습니다.

| | Fasti | [Calendly Free](https://calendly.com/pricing) | [Cal.com Free](https://cal.com/pricing) |
| --- | --- | --- | --- |
| 손님의 어시스턴트가 아무도 로그인하지 않고 예약 | **예** | 주최자 로그인 필요 | 주최자 로그인 필요 |
| 오픈 소스 | **예** | 아니요 | [Cal.diy](https://github.com/calcom/cal.diy), 별도 에디션 |
| 직접 운영할 때 필요한 것 | **Node 24만** | – | Node, PostgreSQL, Yarn |
| 예약 종류 | **무제한** | 1 | 무제한 |
| 충돌을 막기 위해 다른 캘린더 읽기 | 아니요 | **예** | **예** |
| 손님에게 이메일 발송 | 아니요 | **예** | **예** |
| 팀 일정 조율 | 아니요 | 유료 | 유료 |
| 호스팅 제공 | 아니요 | **예** | **예** |

<sub>2026년 12월 31일에 요금 페이지, Cal.diy README, [Calendly](https://calendly.com/help/connect-calendly-to-your-ai-tools)와 [Cal.com](https://cal.com/docs/mcp-server)의 공식 MCP 문서에서 확인했습니다. 팀 기능이나 캘린더 동기화가 필요하다면 그 둘이 잘합니다.</sub>

## 목차

- [왜 Fasti인가](#왜-fasti인가)
- [기능](#기능)
- [데모](#데모)
- [스크린샷](#스크린샷)
- [어시스턴트 연결](#어시스턴트-연결)
- [직접 운영하기](#직접-운영하기)
- [내 웹사이트에 넣기](#내-웹사이트에-넣기)
- [참고](#참고)
- [기여하기](#기여하기)
- [라이선스](#라이선스)
- [감사의 말](#감사의-말)
- [Star History](#star-history)

## 기능

**예약하는 사람에게**
- 5주치 날짜와 시, 분이 한 화면에. 시간을 누르거나 시곗바늘을 돌려 고릅니다
- 상대의 시간과 내 시간을 모든 단계에서 위아래로 표시
- 계정 없이 예약을 옮기거나 취소하는 비공개 링크
- 영어와 스페인어, 라이트와 다크, 키보드와 휴대폰 지원

**어시스턴트에게**
- “tomorrow at half past 3”, “Friday morning”, “January 5 at 10am”, “as soon as possible” 같은 말을 영어와 스페인어로 이해
- 문장이 불분명하거나 이미 찬 시간이면 예약하지 않고 가장 가까운 빈 시간을 제안
- 2026-07-28 프로토콜과 2024-11-05 이후의 이전 버전 지원

**나에게**
- 예약, 운영 시간, 쉬는 날, 예약 종류를 관리하는 패널(현재 스페인어)
- Google Meet를 한 번에 연결합니다. 예약 종류마다 전용 회의실이 생기고, 링크는 예약한 사람에게만 보입니다
- 같은 순간의 두 예약이 모두 성공할 수 없습니다. 확인과 저장이 한 단계입니다

## 데모

https://github.com/user-attachments/assets/66871867-290b-4f36-85e9-c7bcdb59600c

<sub>22초, 영어. 처음에는 음소거 상태이니 소리를 켜세요. 9개 언어 자막은 [웹사이트](https://eyver.top/fasti/)에서 볼 수 있습니다.</sub>

## 스크린샷

<table>
  <tr>
    <td colspan="2"><img src=".github/book-en.webp" alt="5주치 날짜와 시, 분이 한 화면에. 시간을 누르거나 시곗바늘을 돌려 고릅니다" width="100%"><br>5주치 날짜와 시, 분이 한 화면에. 시간을 누르거나 시곗바늘을 돌려 고릅니다</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/done-en.webp" alt="계정 없이 예약을 옮기거나 취소하는 비공개 링크" width="100%"><br>계정 없이 예약을 옮기거나 취소하는 비공개 링크</td>
    <td width="50%" valign="top"><img src=".github/panel-en.webp" alt="예약, 운영 시간, 쉬는 날, 예약 종류를 관리하는 패널(현재 스페인어)" width="100%"><br>예약, 운영 시간, 쉬는 날, 예약 종류를 관리하는 패널(현재 스페인어)</td>
  </tr>
</table>

## 어시스턴트 연결

Claude, ChatGPT 등에서 이 주소로 인증 없는 원격 MCP 커넥터를 추가하세요. 이것은 제작자의 실제 캘린더이며, 직접 운영하면 자신만의 주소가 생깁니다.

```sh
claude mcp add --scope user --transport http fasti https://fasti.eyverode.workers.dev/mcp
```

```json
{ "mcpServers": { "fasti": { "url": "https://fasti.eyverode.workers.dev/mcp" } } }
```

| 주소 | 할 수 있는 일 |
| --- | --- |
| `/mcp` | 빈 시간 확인, 예약, 비공개 링크로 예약 변경 또는 취소 |
| `/mcp/<key>` | 패널에서 얻는 내 주소. 예약 목록을 보고 어떤 예약이든 옮기거나 취소할 수 있습니다. 비밀번호처럼 다루세요. 패널에서 바꿀 수 있습니다 |

그다음 편하게 말하면 됩니다: “book me fifteen minutes on Thursday morning”. 답은 스페인어로 오고 어시스턴트가 번역합니다.

## 직접 운영하기

Node 24가 필요합니다. `npm start`는 로컬 데이터베이스로 `localhost:4180`에 캘린더를 열고, `npm test`는 테스트를 실행합니다.

```sh
git clone https://github.com/eyverode/fasti.git
cd fasti
npm start
npm test
```

공개하려면 Hosting과 Google 로그인을 켠 Firebase 프로젝트와 Cloudflare 계정을 만들고, 다음 파일에 자신의 이름을 넣으세요.

| 파일 | 바꿀 내용 |
| --- | --- |
| `.firebaserc`, `firebase.json` | 내 프로젝트, Worker 주소, 캘린더를 넣을 수 있는 웹사이트 |
| `wrangler.jsonc` | 내 Cloudflare 계정, 주소, Firebase 프로젝트 |
| `publico/sitio.js`, `publico/index.html` | 내 Worker 주소 |
| `publico/panel.js` | 내 Firebase 웹 설정 |

```sh
wrangler secret put CLAVE
wrangler secret put DUENO
wrangler secret put FORMSPREE
wrangler deploy
firebase deploy --only hosting
```

`CLAVE`는 무작위 32자, `DUENO`는 패널을 열 수 있는 Google 주소, `FORMSPREE`는 선택 사항으로 새 예약을 알려 주는 양식입니다.

**Conectar Google Meet** 버튼을 쓰려면 Firebase 프로젝트에서 [Google Meet API](https://console.cloud.google.com/apis/library/meet.googleapis.com)를 켜야 합니다. 회의실을 만드는 권한만 요청합니다. 같은 종류의 예약은 같은 회의실을 쓰며, 1년 동안 쓰지 않은 회의실은 Google이 없앨 수 있습니다.

## 내 웹사이트에 넣기

```html
<script src="https://fastihq.web.app/insertar.js" async></script>
```

이제 캘린더로 가는 모든 링크가 누른 버튼에서 커지며 같은 페이지에서 열립니다. 내 웹사이트가 `firebase.json`의 `frame-ancestors`에 있어야 합니다.

## 참고

- **Google Calendar를 읽지 않습니다.** 바쁜 날은 패널에서 닫으세요. 예약은 비공개 피드로 내 캘린더에 표시됩니다.
- **손님은 이메일을 받지 않습니다.** 일정을 자신의 캘린더에 추가하고 링크를 보관합니다.
- **캘린더당 한 사람.** 팀과 결제 기능은 없습니다.
- **누구나 예약할 수 있습니다.** 연결당 시간당 8건 제한이 있지만 이메일 확인은 없습니다.
- **코드는 스페인어로 작성되었습니다:** 이름, 주석, 메시지 모두.

## 기여하기

버그 신고, 아이디어, 수정을 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 읽어 주세요. 취약점은 [SECURITY.md](SECURITY.md)의 안내대로 비공개로 알려 주세요.

## 라이선스

[MIT](LICENSE) © eyverode

## 감사의 말

- 이름은 로마인이 재판을 할 수 있던 날인 *dies fasti*에서 왔습니다. 기원전 304년 그나이우스 플라비우스가 [그 목록을 공개했습니다](https://cts.perseids.org/read/latinLit/phi0914/phi001/perseus-eng3/9.46.1-10.1.5).
- 글꼴: [Albert Sans](https://github.com/usted/Albert-Sans), [OFL](publico/OFL-albert-sans.txt). 유리 막대: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- 소리: sfx-library의 시계 소리와 [Kenney](https://kenney.nl)의 타격음 두 개, [CC0](publico/son/NOTICE.txt).
- 영상 음악: “Digital Lemonade”, [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 길이를 줄이고 필터를 적용해 음성 및 효과음과 섞었습니다. 내레이션은 ElevenLabs로 만들었습니다.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Ffasti&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
 </picture>
</a>
