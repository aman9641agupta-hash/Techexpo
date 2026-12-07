# Holi Splash: dialogue moments

Every moment below already happens in the game. The line shows in a speech bubble by the character who says it, with their name on top. Lines from **You** (the player on the roof) show near the bottom of the screen.

The lines in the tables are **starter lines I wrote**. Replace any of them with your own. You can add more lines per moment: just keep the id pattern (`hs_<moment>_01`, `_02` …) and add the line to `LINES` in `src/holi-splash.html`.

**Recording:** use Eleven v3 and paste one line at a time, with English tags such as `[laughs]` or `[shouting]`. Export MP3, mono, 32 kbps. Name each file after its id (for example `hs_start_01.mp3`) and put them in `games/holi-splash/voice/`. When the clips are in, set `VOICE_ON = true` near the top of the dialogue section in `src/holi-splash.html` and rebuild (`python3 tools/build.py`). Clips load only after the player taps 🔊, so they do not count toward the 300 KB page limit. A missing clip is fine: the bubble still shows.

**Pacing is already handled:**
- Nobody talks over anybody, except that a big moment (always-speaks) cuts off a small one.
- Small moments (a single hit, a miss) speak only now and then.
- Big moments (Sharma ji, Dadi, Mummy, Kalu, events) always speak.

---

## The cast (13 voices)

| Who | Bubble name | Voice idea |
|---|---|---|
| Dhol player | **Raju bhaiya** | Young man, 20–25, the mohalla's party starter. Loud, warm, MC energy. Also does the round start and end. |
| Friend | **Tinku** | Boy, 11–13. Cheeky, teases you when you miss. |
| Friend | **Gudiya** | Girl, 9–11. Giggly, loves the colours, protective of Kalu. |
| Friend | **Golu** | Boy, 10–12, chubby and dramatic, loves food. |
| The player | **You** | Kid, 12–14, on the roof with a bucket of balloons. Show-off. |
| Grandmother | **Dadi** | Woman, 70–80. Sweet but fierce when splashed. |
| Neighbour | **Sharma ji** | Man, 50–60, proud of his brand-new white kurta. Fussy, then a good sport. |
| Twin | **Bablu** | Boy, 8–10, with a pichkari. Mischievous. |
| Twin | **Pappu** | Boy, 8–10, Bablu's twin (can share Bablu's voice, a little higher). |
| Milkman | **Doodhwala** | Man, 40–50, on his cycle with milk cans. Sing-song street voice. |
| Big cousin | **Pinky didi** | Young woman, 18–20, always taking selfies. Dramatic, then delighted. |
| Mother | **Mummy** | Woman, 35–45, brings gujiya. Loving but strict about laundry. |
| Neighbour | **Verma aunty** | Woman, 45–55, on her balcony above the washing line. Shocked, then joins in. |

---

## Moments


## Round start

### 1. `start` (Raju bhaiya)
When: the moment you tap Play. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_start_01` | Holi hai! Rang barsao! |
| `hs_start_02` | Bura na mano, Holi hai! Shuru karo! |
| `hs_start_03` | Chhat waale, dikhao apna nishana! |


## Splashing the gang

### 2. `tinkuHit` (Tinku)
When: your balloon hits Tinku in the dance ring. Speaks 75% of the time, at most once every 7 seconds.

| id | Line |
|---|---|
| `hs_tinkuHit_01` | Arre! Pura neela kar diya! |
| `hs_tinkuHit_02` | Thanda paani! Brrr! |
| `hs_tinkuHit_03` | Ruk ja, neeche aa tu! |

### 3. `gudiyaHit` (Gudiya)
When: your balloon hits Gudiya. Speaks 75% of the time, at most once every 7 seconds.

| id | Line |
|---|---|
| `hs_gudiyaHit_01` | Meri choti gulabi ho gayi! |
| `hs_gudiyaHit_02` | Hihi! Ek aur maaro! |
| `hs_gudiyaHit_03` | Mummy! Dekho na! |

### 4. `goluHit` (Golu)
When: your balloon hits Golu. Speaks 75% of the time, at most once every 7 seconds.

| id | Line |
|---|---|
| `hs_goluHit_01` | Main toh pehle se rangeen hoon! |
| `hs_goluHit_02` | Meri topi! Meri pyaari topi! |
| `hs_goluHit_03` | Oye! Seedha pet pe! |

### 5. `rajuHit` (Raju bhaiya)
When: you splash Raju bhaiya, who is playing the dhol in the middle. Speaks 80% of the time, at most once every 10 seconds.

| id | Line |
|---|---|
| `hs_rajuHit_01` | Dhol pe nahi yaar! |
| `hs_rajuHit_02` | Rang daalo, par taal mat todo! |

### 6. `miss` (Tinku)
When: you miss three throws in a row. Tinku teases you. Speaks 70% of the time, at most once every 12 seconds.

| id | Line |
|---|---|
| `hs_miss_01` | Nishana kahan hai, bhai? |
| `hs_miss_02` | Itna bada aangan, phir bhi chook gaya! |
| `hs_miss_03` | Haha! Nahi laga! |

### 7. `idle` (Golu)
When: you stop throwing for about 6 seconds. Golu dares you. Speaks every time, at most once every 14 seconds.

| id | Line |
|---|---|
| `hs_idle_01` | Upar se sirf dekhega kya? Phek! |
| `hs_idle_02` | Darr gaya kya? Maar na! |

### 8. `combo` (You)
When: you hit 6 in a row (and again every 12 after that). Speaks 80% of the time, at most once every 15 seconds.

| id | Line |
|---|---|
| `hs_combo_01` | Ek ke baad ek! Koi nahi bachega! |
| `hs_combo_02` | Nishana ekdum pakka! |
| `hs_combo_03` | Aaj toh main hi Holi ka raja hoon! |

### 9. `megaReady` (You)
When: every 8 hits in a row: the Rainbow balloon is ready. Always speaks (waits if someone is already talking).

| id | Line |
|---|---|
| `hs_megaReady_01` | Rainbow balloon ready! Ab dekho! |
| `hs_megaReady_02` | Sabse bada gubbara aa gaya! |

### 10. `mega` (Raju bhaiya)
When: the Rainbow balloon bursts and paints everyone near it. Speaks 80% of the time.

| id | Line |
|---|---|
| `hs_mega_01` | Rainbow bomb! Sab rangeen! |
| `hs_mega_02` | Yeh hui na Holi! |


## Never splash these three

### 11. `dadiHit` (Dadi)
When: you hit Dadi on her charpai. −50 points. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_dadiHit_01` | Arre! Dadi ko bhi nahi chhoda? |
| `hs_dadiHit_02` | Badmaash! Ruk, abhi batati hoon! |
| `hs_dadiHit_03` | Hai Ram! Meri saari! |

### 12. `dadiBless` (Dadi)
When: the round ends and you never hit Dadi. +100 bonus. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_dadiBless_01` | Jeete raho beta! Dadi ko bachaya! |
| `hs_dadiBless_02` | Shabaash! Lo, gujiya khao. |

### 13. `dogHit` (Gudiya)
When: you hit Kalu the dog. −30 points. Gudiya tells you off (no colour on animals). Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_dogHit_01` | Kalu ko nahi! Jaanwaron pe rang nahi! |
| `hs_dogHit_02` | Bechara Kalu! Animals ko rang mat lagao! |

### 14. `mummyHit` (Mummy)
When: you hit Mummy while she serves gujiya. −30 points. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_mummyHit_01` | Kapde kaun dhoega?! |
| `hs_mummyHit_02` | Gujiya bhi gulabi ho gayi! |


## Event: Sharma ji in his new white kurta

### 15. `sharma` (Sharma ji)
When: sharma ji walks out of the side gali, through the courtyard to the gate. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_sharma_01` | Khabardaar! Bilkul naya safed kurta hai! |
| `hs_sharma_02` | Main toh bas doodh lene jaa raha hoon. Door raho! |

### 16. `sharmaDodge` (Sharma ji)
When: he dodges one of your balloons (he is quick!). Speaks 80% of the time, at most once every 5 seconds.

| id | Line |
|---|---|
| `hs_sharmaDodge_01` | Ha! Itna aasaan nahi! |
| `hs_sharmaDodge_02` | Bach gaya! |

### 17. `sharmaHit` (Sharma ji)
When: your first hit on him. +100. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_sharmaHit_01` | Mera kurta! Mera safed kurta! |
| `hs_sharmaHit_02` | Kaun hai upar? Abhi aata hoon! |

### 18. `sharmaJoin` (Sharma ji)
When: your second hit: he gives up and joins the dance. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_sharmaJoin_01` | Achha theek hai... Holi hai! |
| `hs_sharmaJoin_02` | Ab rang laga hi diya, toh naachte hain! |

### 19. `sharmaEscape` (Sharma ji)
When: he reaches the gate still white. Always speaks (waits if someone is already talking).

| id | Line |
|---|---|
| `hs_sharmaEscape_01` | Haha! Kurta ekdum safed! |
| `hs_sharmaEscape_02` | Agle saal dekhna! |


## Event: the pichkari twins

### 20. `pichkari` (Bablu)
When: bablu and Pappu run in with water guns. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_pichkari_01` | Pichkari gang aa gayi! |
| `hs_pichkari_02` | Chhat waale, ab teri baari! |

### 21. `squirt` (Bablu)
When: A twin finishes aiming and squirts you (paint lands on your screen; your streak breaks). Speaks 70% of the time.

| id | Line |
|---|---|
| `hs_squirt_01` | Le! Pichkari ka vaar! |
| `hs_squirt_02` | Seedha nishane pe! |

### 22. `squirted` (You)
When: right after the squirt: you react. Always speaks (waits if someone is already talking).

| id | Line |
|---|---|
| `hs_squirted_01` | Chhee! Seedha muh pe! |
| `hs_squirted_02` | Kuch dikh nahi raha! |

### 23. `saved` (You)
When: you hit a twin while he is still aiming. +25. Speaks 80% of the time.

| id | Line |
|---|---|
| `hs_saved_01` | Pehle main! Haha! |
| `hs_saved_02` | Pichkari neeche, bhai! |

### 24. `pichkariHit` (Pappu or Bablu)
When: you hit a twin any other time. The bubble shows the name of the twin you hit. Speaks 70% of the time, at most once every 6 seconds.

| id | Line |
|---|---|
| `hs_pichkariHit_01` | Uff! Thanda thanda paani! |
| `hs_pichkariHit_02` | Meri pichkari bhi geeli! |


## Event: the doodhwala

### 25. `doodh` (Doodhwala)
When: the milkman rides his cycle through the courtyard. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_doodh_01` | Doodh le lo! Rang mat daalna, bhai! |
| `hs_doodh_02` | Side do, side do! Doodh aa raha hai! |

### 26. `doodhHit` (Doodhwala)
When: you hit him (his cycle wobbles). Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_doodhHit_01` | Arre! Ab strawberry doodh bechna padega! |
| `hs_doodhHit_02` | Meri cycle bhi rangeen! |

### 27. `doodhEscape` (Doodhwala)
When: he rides out without a splash. Always speaks (waits if someone is already talking).

| id | Line |
|---|---|
| `hs_doodhEscape_01` | Ghanti bajao, nikal jao! |
| `hs_doodhEscape_02` | Doodh safed, main safed! |


## Event: Pinky didi's selfie

### 28. `selfie` (Pinky didi)
When: pinky didi walks in and poses for a selfie. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_selfie_01` | Koi rang mat daalna, selfie le rahi hoon! |
| `hs_selfie_02` | Ek perfect Holi selfie, bas! |

### 29. `selfieHit` (Pinky didi)
When: your first hit on her. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_selfieHit_01` | Meri selfie! |
| `hs_selfieHit_02` | Phone geela ho gaya! |

### 30. `selfieLike` (Pinky didi)
When: your second hit: she decides she likes it. Always speaks (waits if someone is already talking).

| id | Line |
|---|---|
| `hs_selfieLike_01` | Wait... rangeen selfie toh aur cute hai! |
| `hs_selfieLike_02` | Ek aur! Is baar hara! |


## Event: Dadi dances

### 31. `dadiDance` (Dadi)
When: dadi gets up from the charpai and dances for a bit. Still no-splash! Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_dadiDance_01` | Hato hato, Dadi bhi naachegi! |
| `hs_dadiDance_02` | Mere zamaane mein hum bhi naachte the! |


## Event: dance break

### 32. `dance` (Raju bhaiya)
When: 7 seconds of double points while the dhol goes fast. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_dance_01` | Dance break! Double points! |
| `hs_dance_02` | Dhol tez! Sab naacho! |


## Event: gujiya time

### 33. `gujiya` (Mummy)
When: mummy comes out with a plate of gujiya. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_gujiya_01` | Gujiya taiyaar hai! Mujh pe rang mat daalna! |
| `hs_gujiya_02` | Garam garam gujiya! Plate sambhaal ke! |

### 34. `gujiyaKids` (Golu)
When: A second after Mummy speaks: the kids crowd around her. Always speaks (waits if someone is already talking).

| id | Line |
|---|---|
| `hs_gujiyaKids_01` | Gujiya!! |
| `hs_gujiyaKids_02` | Pehle mujhe, Mummy! |


## Event: Kalu's zoomies

### 35. `zoomies` (Gudiya)
When: kalu runs laps round the courtyard. Don't hit him! Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_zoomies_01` | Kalu ko zoomies aa gaye! |
| `hs_zoomies_02` | Dhyan se, Kalu bhaag raha hai! |


## The washing line

### 36. `sheets` (Verma aunty)
When: you have coloured all three white sheets. Verma aunty comes out on her balcony. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_sheets_01` | Meri safed chaadarein! Haaye! |
| `hs_sheets_02` | Kisne meri chaadar rangi? |

### 37. `auntyHit` (Verma aunty)
When: you splash Verma aunty on the balcony. Always speaks (waits if someone is already talking).

| id | Line |
|---|---|
| `hs_auntyHit_01` | Mujhe bhi? Ab toh main bhi khelungi! |
| `hs_auntyHit_02` | Arre baba re! |


## End of round

### 38. `timeLow` (Raju bhaiya)
When: 10 seconds left. Always speaks, and cuts in over smaller lines.

| id | Line |
|---|---|
| `hs_timeLow_01` | Aakhri das second! Sab rang do! |
| `hs_timeLow_02` | Jaldi! Gubbare khatam karo! |

### 39. `best` (Raju bhaiya)
When: game over with a new best score. Shows on the score card. Always speaks (waits if someone is already talking).

| id | Line |
|---|---|
| `hs_best_01` | Naya record! Mohalle ka Holi king! |

### 40. `overGood` (Raju bhaiya)
When: game over with 2 or 3 stars (1,000 points or more). Always speaks (waits if someone is already talking).

| id | Line |
|---|---|
| `hs_overGood_01` | Kya Holi thi! Poora mohalla rangeen! |
| `hs_overGood_02` | Shaandaar! Agle saal bhi tu hi chhat pe! |

### 41. `overMeh` (Raju bhaiya)
When: game over with fewer than 2 stars. Always speaks (waits if someone is already talking).

| id | Line |
|---|---|
| `hs_overMeh_01` | Thoda aur nishana lagao, phir aana! |
| `hs_overMeh_02` | Koi baat nahi, Holi toh saal bhar chalegi... nahi? |

---

## Checklist

- 41 moments, 88 starter lines.
- Ids: `hs_<moment>_NN`. Files: `games/holi-splash/voice/<id>.mp3`.
- Family-friendly: no line asks anyone to colour animals; Kalu's line says the opposite.
