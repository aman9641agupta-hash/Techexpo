# Gully Sixer: dialogue moments

Every moment below already happens in the game. The line shows in a speech bubble by the character who says it, with their name on top.

The lines in the tables are **starter lines I wrote**. Replace any of them with your own. You can add more lines per moment: just keep the id pattern (`gc_<moment>_01`, `_02` …).

**Recording:** use Eleven v3 and paste one line at a time, with English tags such as `[excited]`. Export MP3, mono, 32 kbps. Name each file after its id (for example `gc_six_01.mp3`) and put them in `games/gully-cricket/voice/`. When the clips are in, the game switches voice on (`VOICE_ON = true`).

**Pacing is already handled:**
- Nobody talks over anybody. Important lines wait for the current one to finish.
- Small moments (a single run, a dot ball) speak only now and then.
- Big moments (out, six, window, mummy) always speak.

---

## The cast (6 voices)

| Who | Bubble name | Voice idea |
|---|---|---|
| Bowler | **Golu** | Boy, 12–14. Show-off fast bowler and loud trash-talker; thinks he's a star. |
| Commentator | **Chintu** | Boy, 10–12, sits on a step. Over-excited TV-commentator energy. |
| Fielders | **Bittu** | Boy, 11–13. Lazy, complains about fetching the ball. |
| Batter | **You** | Kid, 12–14 (the player). Cheeky, makes excuses. |
| Aunty | **Aunty** | Woman, 45–55, at the window you just smashed. Furious, dramatic. |
| Mummy | **Mummy** | Woman, 35–45, on her balcony. Loving but strict. |

---

## Moments

### 1. Innings starts (Golu)
When: the moment you tap Play. Always speaks.

| id | Line |
|---|---|
| `gc_start_01` | Aaja! Aaj tera crate udaata hoon. |
| `gc_start_02` | Dhyaan se, yeh ball seedha ghar jaayegi. |
| `gc_start_03` | Pehli ball, seedha crate pe! |

### 2. You swing and miss: dot ball (Golu)
When: the ball goes past and misses the crate. Speaks about half the time.

| id | Line |
|---|---|
| `gc_dot_01` | Bat hai ya belan? |
| `gc_dot_02` | Hawa mein talwaar chala raha hai kya? |
| `gc_dot_03` | Ball dikhi bhi? |

### 3. Edge for no run (Golu)
When: you get a thin edge but score nothing. Speaks about half the time.

| id | Line |
|---|---|
| `gc_edge_01` | Kismat se bach gaya! |
| `gc_edge_02` | Bat ka kinara! Lucky hai tu. |

### 4. Wide ball (Golu, apologising or bluffing)
When: Golu sprays one way outside, from over 2 onward. You get +1.

| id | Line |
|---|---|
| `gc_wide_01` | Sorry sorry, haath phisal gaya! |
| `gc_wide_02` | Wide hai toh kya, speed toh dekh! |

### 5. Bowled: the crate flies (Golu)
When: you miss and the ball smashes the crate (our stumps). It tumbles over. Always speaks.

| id | Line |
|---|---|
| `gc_bowled_01` | Crate udd gaya! Chal, bahar nikal! |
| `gc_bowled_02` | Clean bowled! Kuch seekh le. |

### 6. You take runs (You)
When: 1, 2 or 3 runs. Speaks only now and then.

| id | Line |
|---|---|
| `gc_run_01` | Bhaag! Ek aur! |
| `gc_run_02` | Do run, aaram se. |
| `gc_run_03` | Chalo, khaata toh khula. |

### 7. FOUR, the ball hits the bello house wall (Chintu)
When: your shot hits the house at the end of the lane. Speaks most of the time.

| id | Line |
|---|---|
| `gc_four_01` | Chauka! Seedha deewar pe! |
| `gc_four_02` | Kya shot hai! Chaar run! |
| `gc_four_03` | Deewar ne bhi taali bajaayi! |

### 8. SIX, over the bello house roof (Chintu)
When: the ball sails over the end house. Confetti. Almost always speaks.

| id | Line |
|---|---|
| `gc_six_01` | Chhakka! Ball gayi bello ki chhat pe! |
| `gc_six_02` | Upar se gayi! Kya maara hai! |
| `gc_six_03` | Yeh toh chaand tak gayi! |

### 9. After a six: who'll fetch it? (Bittu, deep fielder)
When: right after Chintu's six line, about 6 times in 10.

| id | Line |
|---|---|
| `gc_sixafter_01` | Ab ball kaun laayega? |
| `gc_sixafter_02` | Main nahi jaa raha upar. Tu laa! |

### 10. Caught out (the fielder who caught it)
When: a fielder catches your edge before it bounces. He jumps for joy. Always speaks.

| id | Line |
|---|---|
| `gc_caught_01` | Pakad liya! Chal nikal! |
| `gc_caught_02` | Seedha haath mein! Out! |

### 11. Window smashed: OUT, and Aunty appears (Aunty)
When: your shot breaks a window. Glass flies and Aunty leans out waving a rolling pin. You're out ("jo todega, wohi out"). Always speaks.

| id | Line |
|---|---|
| `gc_window_01` | Kiska shot tha? Abhi bahar aati hoon! |
| `gc_window_02` | Mera shisha! Tumhari mummy ko bolti hoon! |

### 12. Your reply to Aunty (You)
When: right after Aunty's line, every time.

| id | Line |
|---|---|
| `gc_windowreply_01` | Aunty, bas ball de do... please? |
| `gc_windowreply_02` | Galti se lag gayi aunty, sorry! |

### 13. Ball lands on a side roof: OUT (Chintu)
When: you loft it wide and it lands on a house roof beside the lane (gully rule: out). Always speaks.

| id | Line |
|---|---|
| `gc_roof_01` | Chhat pe gayi! Gully rule: out! |
| `gc_roof_02` | Ghar ke upar gayi, chal out! |

### 14. Ball rolls into the nali (Bittu)
When: the ball rolls into the drain along the wall. Speaks most of the time.

| id | Line |
|---|---|
| `gc_nali_01` | Nali mein gayi! Ab tu nikaal. |
| `gc_nali_02` | Chhee! Ball kaun dhoyega? |

### 15. Moti the street dog steals the ball (Bittu)
When: a slow ball rolls past the sleeping dog. He wakes up, grabs it and runs off down the lane. You get the runs. Always speaks.

| id | Line |
|---|---|
| `gc_dog_01` | Arre Moti! Ball wapas de! |
| `gc_dog_02` | Moti ball le ke bhaag gaya! |

### 16. Mummy calls from the balcony (Mummy)
When: once per innings, somewhere in the middle (between balls 6 and 14). She pops out on her balcony and waves.

| id | Line |
|---|---|
| `gc_mummy_01` | Beta, khaana thanda ho raha hai! |
| `gc_mummy_02` | Homework kab karega? Andar aa! |

### 17. Your reply to Mummy (You)
When: right after Mummy's line, every time.

| id | Line |
|---|---|
| `gc_mummyreply_01` | Bas ek over, mummy! |
| `gc_mummyreply_02` | Aaya mummy, paanch minute! |

### 18. Last over (Chintu)
When: the start of over 3, before its first ball.

| id | Line |
|---|---|
| `gc_lastover_01` | Last over! Ab dikha kuch! |
| `gc_lastover_02` | Aakhri over, match bacha le! |

### 19–21. On the score card (any voice you like; shown as the quote)

| id | When | Line |
|---|---|---|
| `gc_overout_01` | All out (3 wickets) | Teen out. Kal phir khelenge! |
| `gc_overballs_01` | 3 overs done | Mummy ne bula liya. Match kal continue! |
| `gc_best_01` | New best score | Aaj toh poori gully meri fan hai! |

---

**Total:** 21 moments and 41 starter lines. Write as many or as few as you like, one situation at a time.
