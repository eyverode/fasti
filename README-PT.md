<div align="center">
  <img src=".github/logo.svg" alt="Fasti" width="96">
  <h1>Fasti</h1>
  <p><strong>Os dias em que dá.</strong></p>
  <p>Uma página de agendamento que as pessoas usam sem conta e um servidor MCP para que qualquer assistente de IA marque a partir de uma frase comum. Roda no seu próprio Firebase e Cloudflare.</p>

  <p>
    <a href="https://github.com/eyverode/fasti/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/fasti?style=flat-square&color=a3201a" alt="Última versão"></a>
    <img src="https://img.shields.io/badge/Firebase%20%7C%20Cloudflare%20Workers-333?style=flat-square" alt="Firebase, Cloudflare Workers">
    <img src="https://img.shields.io/badge/MCP-2026--07--28-333?style=flat-square" alt="MCP 2026-07-28">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/fasti?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/fasti/">Site</a> ·
    <a href="https://fastihq.web.app/15min">Experimentar</a> ·
    <a href="https://github.com/eyverode/fasti/releases/latest/download/fasti.zip">Baixar</a> ·
    <a href="#recursos">Recursos</a> ·
    <a href="#conectar-um-assistente">Conectar um assistente</a> ·
    <a href="https://github.com/eyverode/fasti/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · Português · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Fasti: The days you’re open. Um relógio gira para outra hora e outro dia acende no calendário" width="100%">
</p>

## Por que Fasti

“Amanhã às 3” se resolve em uma mensagem, até alguém perguntar: 3 de quem? O Fasti mostra as duas horas desde o primeiro toque e, quando um assistente marca, quem lê a data é código comum, não o modelo.

| | Fasti | [Calendly Free](https://calendly.com/pricing) | [Cal.com Free](https://cal.com/pricing) |
| --- | --- | --- | --- |
| O assistente do convidado marca sem ninguém fazer login | **Sim** | O anfitrião faz login | O anfitrião faz login |
| Código aberto | **Sim** | Não | [Cal.diy](https://github.com/calcom/cal.diy), uma edição à parte |
| Para rodar por conta própria | **Node 24 e mais nada** | – | Node, PostgreSQL, Yarn |
| Tipos de compromisso | **Ilimitados** | 1 | Ilimitados |
| Lê suas outras agendas para evitar conflitos | Não | **Sim** | **Sim** |
| Envia e-mail ao convidado | Não | **Sim** | **Sim** |
| Agenda de equipe | Não | Pago | Pago |
| Hospedagem incluída | Não | **Sim** | **Sim** |

<sub>Conferido em 31 de dezembro de 2026 nas páginas de preços, no README do Cal.diy e na documentação oficial do MCP do [Calendly](https://calendly.com/help/connect-calendly-to-your-ai-tools) e do [Cal.com](https://cal.com/docs/mcp-server). Se você precisa de equipes ou de sincronizar agendas, os dois fazem isso bem.</sub>

## Índice

- [Por que Fasti](#por-que-fasti)
- [Recursos](#recursos)
- [Demonstração](#demonstração)
- [Capturas de tela](#capturas-de-tela)
- [Conectar um assistente](#conectar-um-assistente)
- [Sua própria cópia](#sua-própria-cópia)
- [Coloque no seu site](#coloque-no-seu-site)
- [Observações](#observações)
- [Contribuir](#contribuir)
- [Licença](#licença)
- [Agradecimentos](#agradecimentos)
- [Star History](#star-history)

## Recursos

**Para quem marca**
- Cinco semanas, as horas e os minutos em uma tela. Toque em um horário ou gire os ponteiros
- A hora da pessoa e a sua, uma acima da outra, em cada etapa
- Um link privado para mudar ou cancelar, sem conta
- Inglês e espanhol, claro e escuro, teclado e celular

**Para os assistentes**
- Entende “tomorrow at half past 3”, “Friday morning”, “January 5 at 10am” ou “as soon as possible”, em inglês e espanhol
- Se a frase não estiver clara ou o horário estiver ocupado, não marca nada e oferece os horários livres mais próximos
- Funciona com o protocolo 2026-07-28 e os anteriores desde 2024-11-05

**Para você**
- Um painel com seus compromissos, horários, dias fechados e tipos de compromisso (por enquanto em espanhol)
- Conecte o Google Meet em uma etapa: cada tipo de compromisso tem sua sala, e só quem reservou vê o link
- Duas reservas no mesmo instante não podem ganhar as duas: conferir e salvar é uma etapa só

## Demonstração

https://github.com/user-attachments/assets/66871867-290b-4f36-85e9-c7bcdb59600c

<sub>22 segundos, em inglês. Começa sem som: ative-o. Com legendas em nove idiomas, no [site](https://eyver.top/fasti/).</sub>

## Capturas de tela

<table>
  <tr>
    <td colspan="2"><img src=".github/book-en.webp" alt="Cinco semanas, as horas e os minutos em uma tela. Toque em um horário ou gire os ponteiros" width="100%"><br>Cinco semanas, as horas e os minutos em uma tela. Toque em um horário ou gire os ponteiros</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/done-en.webp" alt="Um link privado para mudar ou cancelar, sem conta" width="100%"><br>Um link privado para mudar ou cancelar, sem conta</td>
    <td width="50%" valign="top"><img src=".github/panel-en.webp" alt="Um painel com seus compromissos, horários, dias fechados e tipos de compromisso (por enquanto em espanhol)" width="100%"><br>Um painel com seus compromissos, horários, dias fechados e tipos de compromisso (por enquanto em espanhol)</td>
  </tr>
</table>

## Conectar um assistente

No Claude, no ChatGPT e em outros, adicione um conector MCP remoto com este endereço e sem autenticação. Esta é a agenda real do autor; a sua cópia tem a dela.

```sh
claude mcp add --scope user --transport http fasti https://fasti.eyverode.workers.dev/mcp
```

```json
{ "mcpServers": { "fasti": { "url": "https://fasti.eyverode.workers.dev/mcp" } } }
```

| Endereço | O que pode fazer |
| --- | --- |
| `/mcp` | Ver horários livres, marcar, e mudar ou cancelar um compromisso com o link privado |
| `/mcp/<key>` | O seu, no painel. Também lista seus compromissos e pode mudar ou cancelar qualquer um. Trate como uma senha; dá para trocar no painel |

Depois peça com suas palavras: “book me fifteen minutes on Thursday morning”. As respostas chegam em espanhol e o assistente traduz.

## Sua própria cópia

Você precisa do Node 24. `npm start` abre a agenda em `localhost:4180` com um banco local e `npm test` roda os testes.

```sh
git clone https://github.com/eyverode/fasti.git
cd fasti
npm start
npm test
```

Para publicar, crie um projeto no Firebase com Hosting e login do Google, e uma conta na Cloudflare. Depois coloque seus nomes aqui:

| Arquivo | O que mudar |
| --- | --- |
| `.firebaserc`, `firebase.json` | Seu projeto, o endereço do seu Worker e os sites que podem incorporar a agenda |
| `wrangler.jsonc` | Sua conta da Cloudflare, seu endereço e seu projeto do Firebase |
| `publico/sitio.js`, `publico/index.html` | O endereço do seu Worker |
| `publico/panel.js` | A configuração web do seu Firebase |

```sh
wrangler secret put CLAVE
wrangler secret put DUENO
wrangler secret put FORMSPREE
wrangler deploy
firebase deploy --only hosting
```

`CLAVE` são 32 caracteres aleatórios, `DUENO` é o e-mail do Google que pode abrir o painel e `FORMSPREE` é opcional: o formulário que avisa você de novos compromissos.

O botão **Conectar Google Meet** precisa da [API do Google Meet](https://console.cloud.google.com/apis/library/meet.googleapis.com) ativada no seu projeto do Firebase. Ele só pede permissão para criar salas. Quem reserva o mesmo tipo de compromisso usa a mesma sala, e o Google pode desativar uma sala que ninguém use por um ano.

## Coloque no seu site

```html
<script src="https://fastihq.web.app/insertar.js" async></script>
```

Com isso, qualquer link para sua agenda abre na mesma página, crescendo a partir do botão tocado. Seu site precisa estar em `frame-ancestors`, no `firebase.json`.

## Observações

- **Não lê o Google Calendar.** Feche os dias ocupados no painel. Seus compromissos aparecem na sua agenda por um link privado.
- **O convidado não recebe e-mail.** Ele adiciona o evento à própria agenda e guarda o link.
- **Uma pessoa por agenda.** Sem equipes nem pagamentos.
- **Qualquer pessoa pode marcar.** Há um limite de 8 reservas por hora e por conexão, mas sem confirmação por e-mail.
- **O código está escrito em espanhol:** nomes, comentários e mensagens.

## Contribuir

Avisos de falhas, ideias e correções são bem-vindos: leia [CONTRIBUTING.md](CONTRIBUTING.md). Vulnerabilidades vão em particular, como explica [SECURITY.md](SECURITY.md).

## Licença

[MIT](LICENSE) © eyverode

## Agradecimentos

- O nome vem dos *dies fasti*, os dias em que os romanos podiam ir à justiça. Em 304 a.C., Cneu Flávio [publicou a lista](https://cts.perseids.org/read/latinLit/phi0914/phi001/perseus-eng3/9.46.1-10.1.5).
- Fonte: [Albert Sans](https://github.com/usted/Albert-Sans), [OFL](publico/OFL-albert-sans.txt). Barra de vidro: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Sons: um tique de relógio da sfx-library e dois impactos de [Kenney](https://kenney.nl), [CC0](publico/son/NOTICE.txt).
- Música do filme: “Digital Lemonade”, [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), encurtada, filtrada e mixada com voz e efeitos. Narração feita com ElevenLabs.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Ffasti&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
 </picture>
</a>
