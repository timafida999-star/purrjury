<div align="center">

<img src="public/og-image.png" alt="Purrjury — put your cat on trial" width="100%" />

# ⚖️ Purrjury

### Every cat is innocent — *until proven overthinking.*

A comic courtroom game where you put your cat on trial, every answer grows a live decision tree,<br/>and your cat can overthink its way into a galaxy-brain defence.

**[▶ Play now](https://timafida999-star.github.io/purrjury/)**

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)
<br/>
![Languages](https://img.shields.io/badge/🌍_Languages-EN_·_RU_·_KZ-ff4f5e?style=for-the-badge)
![No backend](https://img.shields.io/badge/Backend-none_·_100%25_client--side-ffd23f?style=for-the-badge&labelColor=15121e)
![Made with AI](https://img.shields.io/badge/Generated-100%25_by_AI-8b5cf6?style=for-the-badge)

</div>

---

## 🎬 Demo

<div align="center">
  <img src="docs/demo.gif" alt="Gameplay: creating a cat, overthinking, galaxy-brain answer, verdict and court recording" width="100%" />
</div>

## 💡 The idea

Purrjury mixes two ideas into one game:

1. **A cat courtroom.** Your cat stands trial for crimes every cat owner knows: knocking a mug off the table, 3 AM zoomies, eating the houseplant, sitting on the laptop during an online exam, the Great Sausage Heist, toppling the New Year tree, a secret sock stash, refusing to leave a cardboard box.
2. **An overthinking simulator.** At any moment the cat can *overthink*. Thoughts escalate from "What if the judge is secretly a cat person?" to "What if guilt is a human invention, like baths?". It annoys the judge — but three thoughts in a row unlock a secret **galaxy-brain** answer.

Every trial is drawn live as a **decision tree**: the trunk is the path you took, the leaves are answers you skipped, and purple bubbles are the thought spirals you fell into.

## ✨ Features

| | Feature | What it does |
|---|---|---|
| 🐱 | **Cat creator** | Name, 6 coats, 5 patterns, 4 eye colours, 6 accessories, 5 personalities. The cat is hand-drawn in SVG and changes its expression. |
| ⚖️ | **5-stage trial** | Arraignment → Evidence → Witness → random Twist → Closing statement, with a bulldog judge and a pigeon jury. |
| 📊 | **4 stats** | Jury Sympathy, Judge Patience, Cat Dignity and Chaos. Answers that match the cat's personality are 50% stronger. |
| 🌀 | **Overthink mechanic** | Escalating "what if…" spirals and a secret galaxy-brain answer in every stage. |
| 🌳 | **Live case tree** | An interactive SVG tree of the whole trial. Every branch, leaf and thought can be clicked and read. |
| 📜 | **10 verdicts** | From *Not Guilty, Extremely Majestic* to *Guilty — No Tuna for a Week*, plus instant endings for contempt of court and mistrial. |
| 🖼️ | **Verdict card** | A comic verdict card that downloads as a PNG, with the game fonts embedded into the image. |
| 🎥 | **Court recording** | Replays any trial as an animated cartoon: the tree grows step by step, with subtitles, voices, pause and a timeline scrubber. |
| 🗣️ | **Voice acting** | Every line is read aloud (Web Speech API). Each character has its own voice: a deep slow judge, a squeaky pigeon prosecutor, a curious cat. |
| 🎵 | **Adaptive music** | A generated courtroom theme in D minor that speeds up and gets denser as the judge loses patience, and ducks under the voices. |
| 🏆 | **16 achievements** | From *Zen Master* (never overthink) to *Polyglot Paws* (finish a case in all three languages), with pop-up toasts. |
| 🌍 | **3 languages** | English, Русский, Қазақша. Everything switches instantly — even in the middle of a trial. |
| 💥 | **Comic-book style** | Halftone backgrounds, ink outlines, hard shadows, speech bubbles and impact stamps (*OBJECTION!*, *CRASH!*, *GUILTY!*) with screen shake. |
| 📱 | **Responsive** | On phones the court and the case tree become separate tabs. |
| 🔗 | **Link preview** | Open Graph image and meta tags, so the link shows a card in messengers and social networks. |

## 📸 Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/home.png" alt="Home page" /><br/><sub><b>Home</b> — the cat court is now in session</sub></td>
    <td width="50%"><img src="docs/create.png" alt="Cat creator" /><br/><sub><b>Cat creator</b> — looks, personality and crime</sub></td>
  </tr>
  <tr>
    <td><img src="docs/trial-ru.png" alt="Trial in Russian" /><br/><sub><b>Trial (RU)</b> — a chaos answer, stamp and screen shake</sub></td>
    <td><img src="docs/verdict-kk.png" alt="Verdict in Kazakh" /><br/><sub><b>Verdict (KZ)</b> — acquitted by pure cuteness</sub></td>
  </tr>
  <tr>
    <td><img src="docs/replay.png" alt="Court recording" /><br/><sub><b>Court recording</b> — the trial replayed as a cartoon</sub></td>
    <td><img src="docs/achievements.png" alt="Achievements" /><br/><sub><b>Archive</b> — achievements and collected verdicts</sub></td>
  </tr>
</table>

<div align="center">
  <img src="docs/mobile.png" alt="Mobile version" width="90%" /><br/>
  <sub><b>Mobile</b> — home, trial and the case tree tab</sub>
</div>

## 🛠️ Tech stack

- **React 19 + Vite** — function components and hooks only
- **React Router** (HashRouter) — Home, New case, Trial, Verdict, Archive, How to play, 404
- **useReducer + Context** — the whole game state, persisted to `localStorage`
- **Custom i18n layer** — full English, Russian and Kazakh dictionaries with placeholders
- **Hand-written SVG** — every character, prop and the courtroom are drawn in code, no image assets
- **Web Audio API** — sound effects and a procedurally generated, adaptive music track
- **Web Speech API** — per-character voices in three languages
- **Fontsource** — self-hosted Bangers, Rubik and Nunito (Cyrillic and Kazakh included)
- **GitHub Actions → GitHub Pages** — automatic deployment on every push

## 🗂️ Project structure

```
src/
├── components/   CatAvatar, Characters, Courtroom, ThoughtTree, Replay,
│                 VerdictCard, StatBars, Stamp, Typewriter
├── game/         engine (trial logic, replay builder), store (reducer + context),
│                 content, achievements, audio, music, speech
├── i18n/         en.js, ru.js, kk.js, index.js (fill, formatDate)
├── pages/        Home, Create, Trial, Verdict, Archive, HowTo, NotFound
└── index.css     comic-book design system
```

## 🚀 Run locally

```bash
npm install
npm run dev
```

## 🌐 Deploy

The workflow in `.github/workflows/deploy.yml` builds the project and publishes it to GitHub Pages on every push to `main`. In the repository settings, open **Settings → Pages** and set **Source** to **GitHub Actions**.

## 🤖 The exact prompts

The whole application was generated with AI. The main prompt:

> Build a complete, original React (Vite) web app called "Purrjury" — a courtroom comedy game that combines a cat trial with an overthinking simulator. The player creates a defendant cat (name, coat color, pattern, eye color, accessory and one of five personalities: Drama Queen, Philosopher, Chaos Gremlin, Lazy Aristocrat, Sweet Angel), picks one of eight crimes (knocking a mug off the table, 3 AM zoomies, eating the houseplant, sitting on the laptop during an online exam, stealing a sausage, toppling the New Year tree, a secret sock stash, refusing to leave a cardboard box) and goes through a 5-stage trial: arraignment, evidence, witness, a random surprise twist and closing statement. At every stage the cat picks a response; each choice changes four stats — Jury Sympathy, Judge Patience, Cat Dignity and Chaos — and choices that match the cat's personality are stronger. The core twist is an "Overthink" button: the cat spirals into absurd, escalating "what if…" thoughts that cost Judge Patience, and after three thoughts a secret galaxy-brain answer unlocks. The whole trial is visualised live as a growing decision tree (the chosen path as the trunk, untaken options as leaves, thought spirals as side branches) that the player can click to explore. The trial ends with one of 10 verdicts based on the stats, shown as a verdict card that can be downloaded as a PNG, and every case and unlocked ending is saved to a Case Archive in localStorage. Requirements: React Router with Home, Create Cat, Trial, Verdict, Archive, How to play and 404 pages; useReducer + Context state persisted to localStorage; every illustration (cat, bulldog judge, pigeon jury, courtroom, twist props) drawn as SVG in code with moods and animations; typewriter dialogue; synthesized gavel/meow/thought sounds via the Web Audio API with a mute toggle; fully responsive (on mobile the tree becomes its own tab); a polished, warm courtroom visual style; deployment to GitHub Pages via GitHub Actions using HashRouter.

Follow-up prompts, in order:

> Добавь смену языков что еще модно заменитт?

> Какие крутые идеи есть добавить в проект предложи?

> Ок 1+ 2 + 7а какой визуальный стиль посоветуешь?

> Давай стиль яркий как в комиксах

> что еще можно добавить в проект чтобы получить бонусы?

> 1+2+7 сделай и потом начнем пушить и деплоить

<details>
<summary>How the main prompt was born</summary>

The main prompt was written by the AI from this conversation. First, the assignment text was sent, then:

> нет мот ты будешь обьснять на русском и предложешь более 20 разных вариков а изъодя из этого создашь промбт и выполнишь задание

The AI proposed 25 ideas. Then:

> а можно ли обьеденить 23 и 2 типо суд и выбор кота как древо

Idea 2 was *Cat Courtroom* and idea 23 was *Overthinking Simulator*. The combination became Purrjury, and the AI wrote the main prompt above.

</details>
