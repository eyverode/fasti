<div align="center">
  <img src=".github/logo.svg" alt="Fasti" width="96">
  <h1>Fasti</h1>
  <p><strong>Les jours où c’est possible.</strong></p>
  <p>Une page de réservation utilisable sans compte, et un serveur MCP pour que n’importe quel assistant IA réserve à partir d’une phrase ordinaire. Elle tourne sur vos propres Firebase et Cloudflare.</p>

  <p>
    <a href="https://github.com/eyverode/fasti/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/fasti?style=flat-square&color=a3201a" alt="Dernière version"></a>
    <img src="https://img.shields.io/badge/Firebase%20%7C%20Cloudflare%20Workers-333?style=flat-square" alt="Firebase, Cloudflare Workers">
    <img src="https://img.shields.io/badge/MCP-2026--07--28-333?style=flat-square" alt="MCP 2026-07-28">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/fasti?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/fasti/">Site web</a> ·
    <a href="https://fastihq.web.app/15min">Essayer</a> ·
    <a href="https://github.com/eyverode/fasti/releases/latest/download/fasti.zip">Télécharger</a> ·
    <a href="#fonctions">Fonctions</a> ·
    <a href="#connecter-un-assistant">Connecter un assistant</a> ·
    <a href="https://github.com/eyverode/fasti/issues">Tickets</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · français · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Fasti : The days you’re open. Une horloge tourne vers une autre heure et un autre jour s’allume sur le calendrier" width="100%">
</p>

## Pourquoi Fasti

« Demain à 3 h » se règle en un message, jusqu’à ce que quelqu’un demande : 3 h chez qui ? Fasti montre les deux heures dès le premier geste et, quand un assistant réserve, c’est du code ordinaire qui lit la date, pas le modèle.

| | Fasti | [Calendly Free](https://calendly.com/pricing) | [Cal.com Free](https://cal.com/pricing) |
| --- | --- | --- | --- |
| L’assistant de l’invité réserve sans que personne se connecte | **Oui** | L’hôte se connecte | L’hôte se connecte |
| Code ouvert | **Oui** | Non | [Cal.diy](https://github.com/calcom/cal.diy), une édition à part |
| Pour l’héberger soi-même | **Node 24, rien d’autre** | – | Node, PostgreSQL, Yarn |
| Types de rendez-vous | **Illimités** | 1 | Illimités |
| Lit vos autres agendas pour éviter les conflits | Non | **Oui** | **Oui** |
| Envoie un e-mail à l’invité | Non | **Oui** | **Oui** |
| Planification d’équipe | Non | Payant | Payant |
| Hébergement inclus | Non | **Oui** | **Oui** |

<sub>Vérifié le 31 décembre 2026 sur les pages de tarifs, dans le README de Cal.diy et dans la documentation MCP officielle de [Calendly](https://calendly.com/help/connect-calendly-to-your-ai-tools) et [Cal.com](https://cal.com/docs/mcp-server). S’il vous faut des équipes ou la synchronisation d’agendas, ces deux-là le font bien.</sub>

## Sommaire

- [Pourquoi Fasti](#pourquoi-fasti)
- [Fonctions](#fonctions)
- [Démo](#démo)
- [Captures d’écran](#captures-décran)
- [Connecter un assistant](#connecter-un-assistant)
- [Votre propre copie](#votre-propre-copie)
- [L’intégrer à votre site](#lintégrer-à-votre-site)
- [Remarques](#remarques)
- [Contribuer](#contribuer)
- [Licence](#licence)
- [Remerciements](#remerciements)
- [Star History](#star-history)

## Fonctions

**Pour la personne qui réserve**
- Cinq semaines, les heures et les minutes sur un seul écran. Touchez une heure ou tournez les aiguilles
- Son heure et la vôtre, l’une au-dessus de l’autre, à chaque étape
- Un lien privé pour déplacer ou annuler le rendez-vous, sans compte
- Anglais et espagnol, clair et sombre, clavier et téléphone

**Pour les assistants**
- Comprend « tomorrow at half past 3 », « Friday morning », « January 5 at 10am » ou « as soon as possible », en anglais et en espagnol
- Si la phrase n’est pas claire ou l’heure est prise, rien n’est réservé et les créneaux les plus proches sont proposés
- Compatible avec le protocole 2026-07-28 et les précédents depuis 2024-11-05

**Pour vous**
- Un panneau avec vos rendez-vous, vos horaires, vos jours fermés et vos types de rendez-vous (en espagnol pour l’instant)
- Google Meet se connecte en une étape : chaque type de rendez-vous a sa salle, et seules les personnes qui ont réservé voient le lien
- Deux réservations au même instant ne peuvent pas gagner toutes les deux : vérifier et enregistrer ne font qu’une étape

## Démo

https://github.com/user-attachments/assets/66871867-290b-4f36-85e9-c7bcdb59600c

<sub>22 secondes, en anglais. La vidéo démarre sans le son : activez-le. Avec des sous-titres en neuf langues sur [le site](https://eyver.top/fasti/).</sub>

## Captures d’écran

<table>
  <tr>
    <td colspan="2"><img src=".github/book-en.webp" alt="Cinq semaines, les heures et les minutes sur un seul écran. Touchez une heure ou tournez les aiguilles" width="100%"><br>Cinq semaines, les heures et les minutes sur un seul écran. Touchez une heure ou tournez les aiguilles</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/done-en.webp" alt="Un lien privé pour déplacer ou annuler le rendez-vous, sans compte" width="100%"><br>Un lien privé pour déplacer ou annuler le rendez-vous, sans compte</td>
    <td width="50%" valign="top"><img src=".github/panel-en.webp" alt="Un panneau avec vos rendez-vous, vos horaires, vos jours fermés et vos types de rendez-vous (en espagnol pour l’instant)" width="100%"><br>Un panneau avec vos rendez-vous, vos horaires, vos jours fermés et vos types de rendez-vous (en espagnol pour l’instant)</td>
  </tr>
</table>

## Connecter un assistant

Dans Claude, ChatGPT et d’autres, ajoutez un connecteur MCP distant avec cette adresse et sans authentification. C’est le vrai agenda de l’auteur ; votre copie a la sienne.

```sh
claude mcp add --scope user --transport http fasti https://fasti.eyverode.workers.dev/mcp
```

```json
{ "mcpServers": { "fasti": { "url": "https://fasti.eyverode.workers.dev/mcp" } } }
```

| Adresse | Ce qu’elle permet |
| --- | --- |
| `/mcp` | Voir les créneaux, réserver, et déplacer ou annuler un rendez-vous avec son lien privé |
| `/mcp/<key>` | La vôtre, dans le panneau. Elle liste aussi vos rendez-vous et peut en déplacer ou annuler n’importe lequel. Traitez-la comme un mot de passe ; elle se change dans le panneau |

Demandez ensuite avec vos mots : « book me fifteen minutes on Thursday morning ». Les réponses arrivent en espagnol et votre assistant les traduit.

## Votre propre copie

Il vous faut Node 24. `npm start` ouvre l’agenda sur `localhost:4180` avec une base locale et `npm test` lance les tests.

```sh
git clone https://github.com/eyverode/fasti.git
cd fasti
npm start
npm test
```

Pour la publier, créez un projet Firebase avec Hosting et connexion Google, et un compte Cloudflare. Mettez ensuite vos noms ici :

| Fichier | Ce qu’il faut changer |
| --- | --- |
| `.firebaserc`, `firebase.json` | Votre projet, l’adresse de votre Worker et les sites autorisés à intégrer l’agenda |
| `wrangler.jsonc` | Votre compte Cloudflare, votre adresse et votre projet Firebase |
| `publico/sitio.js`, `publico/index.html` | L’adresse de votre Worker |
| `publico/panel.js` | Votre configuration web Firebase |

```sh
wrangler secret put CLAVE
wrangler secret put DUENO
wrangler secret put FORMSPREE
wrangler deploy
firebase deploy --only hosting
```

`CLAVE` : 32 caractères au hasard ; `DUENO` : l’adresse Google qui peut ouvrir le panneau ; `FORMSPREE`, facultatif : le formulaire qui vous prévient des nouveaux rendez-vous.

Le bouton **Conectar Google Meet** nécessite l’[API Google Meet](https://console.cloud.google.com/apis/library/meet.googleapis.com) activée dans votre projet Firebase. Il demande seulement l’autorisation de créer des salles. Les rendez-vous du même type partagent la même salle, et Google peut retirer une salle inutilisée pendant un an.

## L’intégrer à votre site

```html
<script src="https://fastihq.web.app/insertar.js" async></script>
```

Ainsi, tout lien vers votre agenda s’ouvre dans la même page, en grandissant depuis le bouton touché. Votre site doit figurer dans `frame-ancestors`, dans `firebase.json`.

## Remarques

- **Google Calendar n’est pas lu.** Fermez les jours occupés dans le panneau. Vos rendez-vous apparaissent dans votre agenda grâce à un flux privé.
- **L’invité ne reçoit pas d’e-mail.** Il ajoute l’événement à son agenda et garde son lien.
- **Une personne par agenda.** Ni équipes ni paiements.
- **N’importe qui peut réserver.** La limite est de 8 réservations par heure et par connexion, sans confirmation par e-mail.
- **Le code est écrit en espagnol :** noms, commentaires et messages.

## Contribuer

Signalements, idées et corrections sont les bienvenus : lisez [CONTRIBUTING.md](CONTRIBUTING.md). Les vulnérabilités se signalent en privé, comme l’explique [SECURITY.md](SECURITY.md).

## Licence

[MIT](LICENSE) © eyverode

## Remerciements

- Le nom vient des *dies fasti*, les jours où les Romains pouvaient aller en justice. En 304 av. J.-C., Gnaeus Flavius [publia la liste](https://cts.perseids.org/read/latinLit/phi0914/phi001/perseus-eng3/9.46.1-10.1.5).
- Police : [Albert Sans](https://github.com/usted/Albert-Sans), [OFL](publico/OFL-albert-sans.txt). Barre de verre : [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Sons : un tic d’horloge de sfx-library et deux impacts de [Kenney](https://kenney.nl), [CC0](publico/son/NOTICE.txt).
- Musique du film : “Digital Lemonade”, [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), raccourcie, filtrée et mixée avec voix et effets. Narration réalisée avec ElevenLabs.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Ffasti&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/fasti&type=date&legend=bottom-right" />
 </picture>
</a>
