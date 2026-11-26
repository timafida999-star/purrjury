# ⚖️ Purrjury — The Cat Trial

**Every cat is innocent until proven overthinking.**

Purrjury is a courtroom comedy game built with React. You create a cat, accuse it of a household crime and guide it through a full trial in front of a bulldog judge and a jury of pigeons. The twist: the cat can *overthink*. Every answer and every anxious "what if…" spiral grows into a live decision tree, so by the end of the case you can see the whole story of the trial — the path you took, the answers you skipped and every thought your cat got lost in.

**Live demo:** _add your GitHub Pages link here_

## Project idea

The project combines two ideas into one game:

1. **A cat courtroom.** A cat stands trial for crimes every cat owner knows: knocking a mug off the table, 3 AM zoomies, eating the houseplant, sitting on the laptop during an online exam, stealing a sausage, toppling the New Year tree, running a secret sock stash, or refusing to leave a cardboard box.
2. **An overthinking simulator.** At any moment the cat can overthink. The thoughts get more absurd ("What if the courtroom is just a very large box?" → "What if guilt is a human invention, like baths?"). Overthinking annoys the judge, but three thoughts in a row unlock a secret galaxy-brain answer.

The whole trial is drawn as a growing tree: the trunk is your chosen path, leaves are the options you did not take, and purple bubbles are thought spirals.

## Features

- **Cat creator** — name, 6 coats, 5 patterns, 4 eye colours, 6 accessories and 5 personalities. The cat is drawn entirely in SVG and changes its expression (happy, smug, shocked, sad, sleepy).
- **8 crimes**, each with its own evidence and its own witness (the Roomba, the Webcam, the Lonely Left Sock…).
- **5-stage trial** — Arraignment, Evidence, Witness, a random Twist (laser dot, mystery box, tuna, cucumber, sparrow) and the Closing statement.
- **4 stats** — Jury Sympathy, Judge Patience, Cat Dignity and Chaos. Answers that match the cat's personality are 50% stronger.
- **Overthink mechanic** — escalating thought spirals and a secret galaxy-brain answer in every stage.
- **Live case tree** — an interactive SVG tree. Every node can be clicked to read it.
- **10 verdicts**, from "Not Guilty, Extremely Majestic" to "Guilty — No Tuna for a Week", plus instant endings (contempt of court, mistrial by zoomies).
- **Verdict card** that can be downloaded as a PNG.
- **Case Archive** — unlocked endings and past cases are saved in `localStorage`.
- **Synthesized sound effects** (gavel, meow, thought, fanfare) made with the Web Audio API, with a mute toggle.
- **Animated SVG courtroom** with a spotlight on the current speaker, bobbing pigeons and twist props.
- **Fully responsive** — on mobile the court and the case tree become separate tabs.

## Tech stack

- React 19 + Vite
- React Router (HashRouter): Home, New case, Trial, Verdict, Archive, How to play, 404
- `useReducer` + Context for game state, persisted to `localStorage`
- All graphics are hand-written SVG; no image assets
- Web Audio API for sounds
- GitHub Actions → GitHub Pages deployment

## Run locally

```bash
npm install
npm run dev
```

## Deploy

The workflow in `.github/workflows/deploy.yml` builds the project and publishes it to GitHub Pages on every push to `main`. In the repository settings, open **Settings → Pages** and set **Source** to **GitHub Actions**.

## The exact prompt

The whole application was generated with AI from this prompt:

> Build a complete, original React (Vite) web app called "Purrjury" — a courtroom comedy game that combines a cat trial with an overthinking simulator. The player creates a defendant cat (name, coat color, pattern, eye color, accessory and one of five personalities: Drama Queen, Philosopher, Chaos Gremlin, Lazy Aristocrat, Sweet Angel), picks one of eight crimes (knocking a mug off the table, 3 AM zoomies, eating the houseplant, sitting on the laptop during an online exam, stealing a sausage, toppling the New Year tree, a secret sock stash, refusing to leave a cardboard box) and goes through a 5-stage trial: arraignment, evidence, witness, a random surprise twist and closing statement. At every stage the cat picks a response; each choice changes four stats — Jury Sympathy, Judge Patience, Cat Dignity and Chaos — and choices that match the cat's personality are stronger. The core twist is an "Overthink" button: the cat spirals into absurd, escalating "what if…" thoughts that cost Judge Patience, and after three thoughts a secret galaxy-brain answer unlocks. The whole trial is visualised live as a growing decision tree (the chosen path as the trunk, untaken options as leaves, thought spirals as side branches) that the player can click to explore. The trial ends with one of 10 verdicts based on the stats, shown as a verdict card that can be downloaded as a PNG, and every case and unlocked ending is saved to a Case Archive in localStorage. Requirements: React Router with Home, Create Cat, Trial, Verdict, Archive, How to play and 404 pages; useReducer + Context state persisted to localStorage; every illustration (cat, bulldog judge, pigeon jury, courtroom, twist props) drawn as SVG in code with moods and animations; typewriter dialogue; synthesized gavel/meow/thought sounds via the Web Audio API with a mute toggle; fully responsive (on mobile the tree becomes its own tab); a polished, warm courtroom visual style; deployment to GitHub Pages via GitHub Actions using HashRouter.
