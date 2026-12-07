# Techexpo: bello "Play while you wait" games

Short, cosy browser games that guests at a **bello** restaurant table open by scanning the
"Play while you wait" QR code. Each game is one self-contained `index.html` (no network
requests, works offline once loaded, under 300 KB) and reports the final score with:

```js
window.parent.postMessage({ type: 'bello-game-over', game: 'GAME-ID', score: SCORE }, '*');
```

## Games

| # | Game | id | Status |
|---|------|----|--------|
| 1 | ☕ Chai Pour | `chai-pour` | [games/chai-pour/index.html](games/chai-pour/index.html) |
| 2 | 🔥 Tandoor Timing | `tandoor-timing` | to do |
| 3 | 🍽️ Thali Stack (3D) | `thali-stack` | [games/thali-stack/index.html](games/thali-stack/index.html) |
| 4 | 🥟 Momo Catch | `momo-catch` | to do |
| 5 | 🥙 Gol Gappa Rush | `gol-gappa-rush` | to do |
| 6 | 🌶️ Spice Sort | `spice-sort` | to do |
| 7 | 🥞 Dosa Flip | `dosa-flip` | to do |
| 8 | 🧾 Waiter Memory | `waiter-memory` | to do |
| 9 | 🛺 Auto Dash (3D) | `auto-dash` | [games/auto-dash/index.html](games/auto-dash/index.html) |
| 10 | 🍛 Biryani Match | `biryani-match` | to do |
| 11 | 🏏 Gully Sixer (3D) | `gully-cricket` | [games/gully-cricket/index.html](games/gully-cricket/index.html) |
| 12 | 🎈 Holi Splash (3D) | `holi-splash` | [games/holi-splash/index.html](games/holi-splash/index.html) |
| 13 | 🖊️ Pen Fight (3D) | `pen-fight` | [games/pen-fight/index.html](games/pen-fight/index.html) |

The briefs and the rules every game follows are in [docs/game-prompts](docs/game-prompts).
Holi Splash dialogue moments (13 characters, 41 moments, clip ids `hs_<moment>_NN`): [docs/holi-splash-dialogues.md](docs/holi-splash-dialogues.md); all 88 lines grouped by voice for ElevenLabs: [docs/holi-splash-elevenlabs.md](docs/holi-splash-elevenlabs.md). The recorded voices (88 clips in `games/holi-splash/voice/`) load only after the player taps 🔊.
Pen Fight dialogue moments (8 characters, 55 moments including the 5 random events, clip ids `pf_<moment>_NN`): [docs/pen-fight-dialogues.md](docs/pen-fight-dialogues.md); all 111 lines grouped by voice for ElevenLabs: [docs/pen-fight-elevenlabs.md](docs/pen-fight-elevenlabs.md). The recorded voices (111 clips in `games/pen-fight/voice/`) load only after the player taps 🔊.
Gully Sixer dialogue moments (who speaks, when, and the clip ids to record): [docs/gully-cricket-dialogues.md](docs/gully-cricket-dialogues.md). The voiced lines in the game (86 clips in `games/gully-cricket/voice/`, loaded only after the player taps 🔊): [docs/gully-cricket-voice-pack.md](docs/gully-cricket-voice-pack.md).
Auto Dash voice script for ElevenLabs (our own lines, grouped by voice): [docs/auto-dash-elevenlabs.md](docs/auto-dash-elevenlabs.md); the same lines with notes: [docs/my-dialogues.md](docs/my-dialogues.md). Earlier drafts: [docs/dialogues-auto-dash-thali-stack.md](docs/dialogues-auto-dash-thali-stack.md). More voice lines for ElevenLabs (shared cast for all games): [docs/voice-lines-funny.md](docs/voice-lines-funny.md) (main, funny set, each line labelled with its voice) and [docs/voice-lines.md](docs/voice-lines.md) (gentler set).

## 3D games

The 3D games use `engine/mini3d.js`, a tiny (~15 KB) WebGL renderer written for these games, instead of
a library such as three.js, which alone would be several hundred KB and could not be fetched from a CDN
under the no-network rule. Their source lives in `src/<id>.html`; build the single-file games with:

```sh
python3 tools/build.py   # src/<id>.html + engine/mini3d.js -> games/<id>/index.html
```

To try a game, open its `index.html` in a phone browser (or any browser; it centres itself on desktop).
