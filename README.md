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
| 3 | 🍽️ Thali Stack | `thali-stack` | to do |
| 4 | 🥟 Momo Catch | `momo-catch` | to do |
| 5 | 🥙 Gol Gappa Rush | `gol-gappa-rush` | to do |
| 6 | 🌶️ Spice Sort | `spice-sort` | to do |
| 7 | 🥞 Dosa Flip | `dosa-flip` | to do |
| 8 | 🧾 Waiter Memory | `waiter-memory` | to do |
| 9 | 🛺 Auto Dash | `auto-dash` | to do |
| 10 | 🍛 Biryani Match | `biryani-match` | to do |

The briefs and the rules every game follows are in [docs/game-prompts](docs/game-prompts).

To try a game, open its `index.html` in a phone browser (or any browser; it centres itself on desktop).
