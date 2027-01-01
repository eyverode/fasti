<div align="center">
  <img src=".github/logo.svg" alt="Fasti" width="96">
  <h1>Fasti</h1>
  <p><strong>会える日が、すぐわかる。</strong></p>
  <p>アカウントなしで使える予約ページと、普段の言葉からどの AI アシスタントでも予約できる MCP サーバーです。自分の Firebase と Cloudflare で動きます。</p>

  <p>
    <a href="https://github.com/eyverode/fasti/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/fasti?style=flat-square&color=a3201a" alt="最新リリース"></a>
    <img src="https://img.shields.io/badge/Firebase%20%7C%20Cloudflare%20Workers-333?style=flat-square" alt="Firebase, Cloudflare Workers">
    <img src="https://img.shields.io/badge/MCP-2026--07--28-333?style=flat-square" alt="MCP 2026-07-28">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/fasti?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/fasti/">ウェブサイト</a> ·
    <a href="https://fastihq.web.app/15min">試す</a> ·
    <a href="https://github.com/eyverode/fasti/releases/latest/download/fasti.zip">ダウンロード</a> ·
    <a href="#機能">機能</a> ·
    <a href="#アシスタントを接続する">アシスタントを接続する</a> ·
    <a href="https://github.com/eyverode/fasti/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · 日本語 · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Fasti: The days you’re open. 時計が別の時刻に回り、カレンダーの別の日が光る" width="100%">
</p>

## Fasti を選ぶ理由

「明日の3時」は一言で決まります。誰の3時かと聞かれるまでは。Fasti は最初のタップから両方の時刻を表示し、アシスタントが予約するときは、モデルではなく普通のコードが日付を読み取ります。

| | Fasti | [Calendly Free](https://calendly.com/pricing) | [Cal.com Free](https://cal.com/pricing) |
| --- | --- | --- | --- |
| ゲストのアシスタントが、誰もログインせずに予約できる | **はい** | ホストのログインが必要 | ホストのログインが必要 |
| オープンソース | **はい** | いいえ | [Cal.diy](https://github.com/calcom/cal.diy)（別エディション） |
| 自分で動かすのに必要なもの | **Node 24 だけ** | – | Node, PostgreSQL, Yarn |
| 予約の種類 | **無制限** | 1 | 無制限 |
| 重複を避けるため他のカレンダーを読む | いいえ | **はい** | **はい** |
| ゲストにメールを送る | いいえ | **はい** | **はい** |
| チームでの日程調整 | いいえ | 有料 | 有料 |
| ホスティング込み | いいえ | **はい** | **はい** |

<sub>2026年12月31日に、料金ページ、Cal.diy の README、[Calendly](https://calendly.com/help/connect-calendly-to-your-ai-tools) と [Cal.com](https://cal.com/docs/mcp-server) の公式 MCP ドキュメントで確認しました。チーム機能やカレンダー同期が必要なら、この2つが適しています。</sub>

## 目次

- [Fasti を選ぶ理由](#fasti-を選ぶ理由)
- [機能](#機能)
- [デモ](#デモ)
- [スクリーンショット](#スクリーンショット)
- [アシスタントを接続する](#アシスタントを接続する)
- [自分用に動かす](#自分用に動かす)
- [自分のサイトに組み込む](#自分のサイトに組み込む)
- [補足](#補足)
- [貢献する](#貢献する)
- [ライセンス](#ライセンス)
- [謝辞](#謝辞)
- [Star History](#star-history)

## 機能

**予約する人へ**
- 5週間分の日付と時間と分を1画面に。時刻をタップするか、時計の針を回して選べます
- 相手の時刻と自分の時刻を、どの段階でも上下に並べて表示
- アカウントなしで変更やキャンセルができる専用リンク
- 英語とスペイン語、ライトとダーク、キーボードとスマートフォンに対応

**アシスタントへ**
- “tomorrow at half past 3”、“Friday morning”、“January 5 at 10am”、“as soon as possible” などを英語とスペイン語で理解
- 文があいまいなときや埋まっているときは予約せず、最も近い空き時間を提案
- プロトコル 2026-07-28 と、2024-11-05 以降の旧版に対応

**あなたへ**
- 予約、受付時間、休業日、予約の種類を管理するパネル（現在はスペイン語のみ）
- Google Meet を1ステップで接続。予約の種類ごとに専用の会議室ができ、リンクは予約した人にだけ表示されます
- 同じ瞬間の2件の予約が両方通ることはありません。確認と保存は1つの処理です

## デモ

https://github.com/user-attachments/assets/66871867-290b-4f36-85e9-c7bcdb59600c

<sub>22秒、英語。最初は消音なので、音を出してご覧ください。9言語の字幕付きは[ウェブサイト](https://eyver.top/fasti/)で見られます。</sub>

## スクリーンショット

<table>
  <tr>
    <td colspan="2"><img src=".github/book-en.webp" alt="5週間分の日付と時間と分を1画面に。時刻をタップするか、時計の針を回して選べます" width="100%"><br>5週間分の日付と時間と分を1画面に。時刻をタップするか、時計の針を回して選べます</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/done-en.webp" alt="アカウントなしで変更やキャンセルができる専用リンク" width="100%"><br>アカウントなしで変更やキャンセルができる専用リンク</td>
    <td width="50%" valign="top"><img src=".github/panel-en.webp" alt="予約、受付時間、休業日、予約の種類を管理するパネル（現在はスペイン語のみ）" width="100%"><br>予約、受付時間、休業日、予約の種類を管理するパネル（現在はスペイン語のみ）</td>
  </tr>
</table>

## アシスタントを接続する

Claude や ChatGPT などで、このアドレスを認証なしのリモート MCP コネクタとして追加します。これは作者の実際のカレンダーです。自分で動かす場合は専用のアドレスになります。

```sh
claude mcp add --scope user --transport http fasti https://fasti.eyverode.workers.dev/mcp
```

```json
{ "mcpServers": { "fasti": { "url": "https://fasti.eyverode.workers.dev/mcp" } } }
```

| アドレス | できること |
| --- | --- |
| `/mcp` | 空き時間の確認、予約、専用リンクによる変更とキャンセル |
| `/mcp/<key>` | パネルで取得する自分用のアドレス。予約の一覧表示や、すべての予約の変更とキャンセルもできます。パスワードと同じように扱ってください。パネルで変更できます |

あとは自分の言葉で頼むだけです。“book me fifteen minutes on Thursday morning”。返答はスペイン語で届き、アシスタントが翻訳します。

## 自分用に動かす

Node 24 が必要です。`npm start` でローカルのデータベースを使って `localhost:4180` にカレンダーが開き、`npm test` でテストを実行します。

```sh
git clone https://github.com/eyverode/fasti.git
cd fasti
npm start
npm test
```

公開するには、Hosting と Google ログインを有効にした Firebase プロジェクトと Cloudflare アカウントを作り、次のファイルに自分の名前を入れます。

| ファイル | 変更する内容 |
| --- | --- |
| `.firebaserc`, `firebase.json` | プロジェクト、Worker のアドレス、カレンダーを埋め込めるサイト |
| `wrangler.jsonc` | Cloudflare アカウント、サイトのアドレス、Firebase プロジェクト |
| `publico/sitio.js`, `publico/index.html` | Worker のアドレス |
| `publico/panel.js` | Firebase のウェブ設定 |

```sh
wrangler secret put CLAVE
wrangler secret put DUENO
wrangler secret put FORMSPREE
wrangler deploy
firebase deploy --only hosting
```

`CLAVE` はランダムな32文字、`DUENO` はパネルを開ける Google アドレス、`FORMSPREE` は任意で、新しい予約を知らせるフォームです。

**Conectar Google Meet** ボタンを使うには、Firebase プロジェクトで [Google Meet API](https://console.cloud.google.com/apis/library/meet.googleapis.com) を有効にします。求める権限は会議室の作成だけです。同じ種類の予約は同じ会議室を使い、1年間使われない会議室は Google が無効にすることがあります。

## 自分のサイトに組み込む

```html
<script src="https://fastihq.web.app/insertar.js" async></script>
```

これで、カレンダーへのリンクは押したボタンから広がって同じページ内で開きます。自分のサイトを `firebase.json` の `frame-ancestors` に加えてください。

## 補足

- **Google カレンダーは読み取りません。** 予定のある日はパネルで閉じてください。予約は非公開フィードで自分のカレンダーに表示されます。
- **ゲストにメールは届きません。** 予定を自分のカレンダーに追加し、リンクを保存してもらいます。
- **1つのカレンダーに1人。** チーム機能と決済はありません。
- **誰でも予約できます。** 接続ごとに1時間8件の上限がありますが、メールでの確認はありません。
- **コードはスペイン語で書かれています。** 名前、コメント、メッセージも同様です。

## 貢献する

不具合の報告、アイデア、修正を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) をご覧ください。脆弱性は [SECURITY.md](SECURITY.md) に従って非公開で報告してください。

## ライセンス

[MIT](LICENSE) © eyverode

## 謝辞

- 名前は、ローマ人が裁判を起こせた日 *dies fasti* に由来します。紀元前304年、グナエウス・フラウィウスが[その一覧を公開しました](https://cts.perseids.org/read/latinLit/phi0914/phi001/perseus-eng3/9.46.1-10.1.5)。
- フォント: [Albert Sans](https://github.com/usted/Albert-Sans), [OFL](publico/OFL-albert-sans.txt)。ガラスのバー: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt)。
- 効果音: sfx-library の時計の音と [Kenney](https://kenney.nl) の打撃音2つ、[CC0](publico/son/NOTICE.txt)。
- 映像の音楽: “Digital Lemonade”, [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。短く編集し、フィルターをかけ、声と効果音を重ねました。ナレーションは ElevenLabs で作成しました。

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Ffasti&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
 </picture>
</a>
