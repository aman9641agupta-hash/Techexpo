# Main prompt: paste this first

I'm building **bello**, a restaurant app in India. On the back of each table's QR stand there
will be a **"Play while you wait"** QR code. Guests scan it with their phone and play short, fun,
original browser games while waiting for their food. You'll design and build these games **one
at a time**, with full creative freedom. After each game, ask me whether I want changes before
starting the next. I'll paste each game's brief separately; treat the brief as a starting point
and make it better.

## Who plays and where
- Guests at a restaurant table, on **their own phone**: usually Android, often mid-range or
  budget phones, sometimes on slow mobile data.
- They have **1–10 minutes** while waiting. Rounds last **30 seconds to 2 minutes**, with an
  instant **Play again**.
- Families, friends, couples, kids and adults. Understandable in **3 seconds without reading
  instructions**, easy to start, hard to master. The goal is the "just one more try" feeling.

## How it must look and feel (very important)
The visuals are the first thing people judge. Every game must look **cosy, warm, polished and
premium**, like a well-made mobile game from a small, caring studio. Never like a programming
exercise. Follow the art direction below in every game:

- **Cosy and warm:** soft, rounded shapes; gentle shadows; warm light; a hand-made, illustrated
  feel. Think of a picture book or a cosy café game.
- **A real colour palette per game** (5–7 colours) that harmonise: warm creams, terracotta,
  turmeric yellow, chai brown, mint, soft pinks, deep teal accents. No harsh pure red/green/blue,
  no plain grey boxes, no default browser buttons.
- **Characters and objects with personality:** chai glasses with little steam curls, momos with
  sleepy faces, a cheerful auto-rickshaw. Simple but charming, with cute expressions when
  something goes right or wrong.
- **Juice everywhere:** squash-and-stretch on taps, little bounces, particles (steam, sparkles,
  crumbs, splashes), screen-shake only for big moments, smooth easing (never linear jumps),
  floating "+10" score pops, combo text that grows ("Nice!", "Perfect!", "Shaandaar!").
- **Lovely screens:** an inviting title screen with the game's name, a looping idle animation and
  one big "Tap to play" button; a satisfying game-over card with the score counting up, the best
  score, a star rating or a friendly message, and a big **Play again** button.
- **Background:** never a flat empty colour. Use a soft scene: a kitchen counter, a street
  stall at dusk, a tiled floor, bokeh lights, with slow subtle movement.
- **Typography:** use the phone's system fonts but style them well: big, bold, rounded-looking
  numbers for scores; generous spacing; text shadow or outline so it's readable on any
  background.
- **Sound (optional, off by default):** soft, pleasant, satisfying: pops, clinks, gentle chimes.
  Generate them with the Web Audio API (no files). Nothing loud or annoying.
- **Readability first:** important things are big and high-contrast. It must look good on a
  small 360 × 740 screen held at arm's length in a dim restaurant.

## Technical rules (strict, so the game drops straight into bello)
1. **One single `index.html` file per game.** All HTML, CSS, JavaScript, art and sounds go inside
   that file. Draw the art yourself with **Canvas 2D, SVG or CSS** (gradients, shapes, paths).
   If you embed any image, it must be a small data URI.
2. **No internet requests at all:** no CDNs, web fonts, external scripts, images, analytics or
   ads. The game must work in **airplane mode** once the page has loaded.
3. **Small:** under **300 KB** per game, ideally under 150 KB.
4. **Phone first:** portrait; fills the screen from 320 px to 480 px wide (and still looks fine,
   centred, on a desktop). Handle the phone's notch and safe areas. Touch controls with big
   targets (44 px or more). No hover-only controls. No accidental scrolling, zooming,
   text-selection or long-press menus while playing. Keyboard support is a bonus.
5. **Sharp on every screen:** scale the canvas for `devicePixelRatio` (cap it at 2 for speed).
6. **Smooth on cheap phones:** `requestAnimationFrame`, time-based movement (not frame-based),
   60 fps; pause automatically when the tab is hidden; resume with a "Tap to continue".
7. **Sound** stays off until the player taps a 🔊 button. Light haptics with
   `navigator.vibrate` only where supported, and only for meaningful moments.
8. **No personal data:** no names, sign-ups, cookies or tracking. Only save the **best score**
   in `localStorage`, wrapped in try/catch so the game still works if storage is blocked.
9. **No payments, ads, betting or gambling mechanics,** no "pay/watch to continue", no loot boxes.
   Fair and fun only. Difficulty rises smoothly; the first 15 seconds should feel easy and
   rewarding.
10. **Accessibility:** don't rely on colour alone (use shapes or icons too); honour
    `prefers-reduced-motion` by toning down shake and flashes; no rapid full-screen flashing.
11. **When a round ends,** show the score and best score with a big **Play again** button, and
    run exactly:
    ```js
    window.parent.postMessage({ type: 'bello-game-over', game: 'GAME-ID', score: SCORE }, '*');
    ```
    (`GAME-ID` is the game's id below.) bello will later use this for table-vs-table leaderboards;
    for now nothing listens.
12. At the very top of the file, put this info block, filled in:
    ```html
    <!-- bello-game
    id: chai-pour
    name: Chai Pour
    tagline: Fill every glass to the line. Don't spill!
    emoji: ☕
    round: 45 seconds
    -->
    ```
13. **Completely original:** your own names, characters, art, sounds and music. Don't copy or
    imitate any existing game's name, characters or look. Familiar genres and mechanics
    (tapping, timing, stacking, matching, catching, memory) are fine.
14. Clean, commented code. Test the logic carefully: no crashes, no stuck states, no way to get
    an impossible score, and restarting always resets everything.
15. The title screen's small print says: **"A bello game · Play while you wait"**.

When you deliver a game, give me the complete `index.html` in one piece (or as a file to
download), and a short note: how to play, and what makes it fun.

Reply "Ready" and I'll paste the first game's brief.
