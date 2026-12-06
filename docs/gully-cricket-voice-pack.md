# Gully Sixer: dialogue moments (voiced pack)

Every moment below already happens in the game. The line shows in a speech bubble by the character who says it, with their name on top.

This file lists only the 86 lines that have audio in `voice/`, so the game never picks a line without a clip. The full 125-line script is in the other file; voice the rest later with the same ids.

**How to use the lines**
- Paste each line into **Eleven v3** exactly as written, tags included. The `[tags]` tell v3 how to act it; they are never spoken.
- The **bubble** should show the line with the tags removed. One regex does it: `line.replace(/\[[^\]]*\]\s*/g, '')`
- CAPS = extra punch. `...` = a pause. Keep both, v3 acts on them.
- v3 stability: **Creative** for Chintu, Aunty, Golu, Kulfi wala (big performances). **Natural** for everyone else.
- If a Hindi word comes out with an English accent, generate it again (each take differs), or write just that word in Devanagari.
- Export MP3, mono, 32 kbps. Name each file after its id (e.g. `gc_six_01.mp3`) and put it in `games/gully-cricket/voice/`. Then set `VOICE_ON = true`.

**Pacing (already in the game):** nobody talks over anybody, small moments speak only sometimes, big moments always speak.

---

## The cast and their voices

The voice column is written so you can paste it straight into ElevenLabs **Voice Design** as the description.

| Who | Bubble name | Voice to make |
|---|---|---|
| Bowler | **Golu** | Indian boy around 13, high and cocky, fast Hindi-English street slang, loves the sound of his own voice, smug laugh. |
| Commentator | **Chintu** | Indian boy around 11, very high energy, talks like a TV cricket commentator, stretches big words ("CHHAKKAAA!"), squeaks when excited. |
| Near fielder | **Bittu** | Indian boy around 12, lazy and whiny, drags his words, complains about everything, easily disgusted. |
| Deep fielder | **Bunty** | Bittu's best friend. Can reuse Bittu's voice with a slightly lower, sleepier take. |
| Batter | **You** | Indian kid around 13, cheeky and quick, always has an excuse, gets nervous around adults. |
| Aunty | **Aunty** | Indian woman around 50, loud, dramatic TV-serial energy, shrill when angry, "haaye" type wails. |
| Mummy | **Mummy** | Indian woman around 40, warm but strict, calls from far away, sweet voice that turns dangerous on the last word. |
| Big brother | **Pappu bhaiya** | Indian teen around 17, voice just cracked, fake-deep and show-offy, thinks he's a district-level star. |
| Little sister | **Chhutki** | Indian girl around 6, tiny and sweet, giggles a lot, very proud of herself. |
| Scooter rider | **Scooter uncle** | Indian man around 50, grumpy office-goer, always in a hurry, mutters and shouts. |
| Kulfi wala | **Kulfi wala** | Indian man around 55, sing-song street-seller voice, warm and jolly, long musical calls. |

**Kid voices:** if Voice Design won't make a child's voice, search the Voice Library for "cartoon", "young" or "Hindi animation" voices and pick high, youthful ones. The tags do most of the comedy anyway.

**Budget version (6 voices):** Golu + Pappu bhaiya (play Pappu lower and slower) · Chintu + Chhutki · Bittu + Bunty + You · Aunty + Mummy · Scooter uncle + Kulfi wala. Keep Golu and Chintu different, they talk the most.

---

## Moments

### 1. Innings starts (Golu)
When: the moment you tap Play. Always speaks.

| id | Line |
|---|---|
| `gc_start_01` | [mischievously] Aaja aaja... aaj tera crate seedha Gorakhpur bhejunga! |
| `gc_start_02` | [excited] Pehli ball, 150 ki speed! [laughs] Radar mere ghar pe hai. |

### 2. You swing and miss: dot ball (Golu)
When: the ball goes past and misses the crate. Speaks about half the time.

| id | Line |
|---|---|
| `gc_dot_01` | [laughs] Bat hai ya belan? Ghar jaa, mummy ko roti belni hai! |
| `gc_dot_04` | [sarcastic] Ball idhar thi bhai... tu Instagram pe tha kya? |

### 3. Edge for no run (Golu)
When: you get a thin edge but score nothing. Speaks about half the time.

| id | Line |
|---|---|
| `gc_edge_01` | [gasps] Bach gaya! Aaj subah mandir gaya tha kya? |

### 4. Wide ball (Golu, apologising or bluffing)
When: Golu sprays one way outside, from over 2 onward. You get +1.

| id | Line |
|---|---|
| `gc_wide_03` | [mischievously] Woh... woh warm-up ball thi. Count mat karna! |

### 5. Bowled: the crate flies (Golu)
When: you miss and the ball smashes the crate (our stumps). Always speaks.

| id | Line |
|---|---|
| `gc_bowled_01` | [shouting] Crate UDD GAYA! Chal nikal, bat idhar de! |
| `gc_bowled_02` | [laughs] Clean bowled! Ghar jaake YouTube pe batting seekh. |

### 6. You take runs (You)
When: 1, 2 or 3 runs. Speaks only now and then.

| id | Line |
|---|---|
| `gc_run_04` | [panting] Teen run! Main toh gully ka Usain Bolt hoon! |

### 7. FOUR, the ball hits the bello house wall (Chintu)
When: your shot hits the house at the end of the lane. Speaks most of the time.

| id | Line |
|---|---|
| `gc_four_01` | [excited] CHAUKA! Deewar ne bhi bola... "aah!" |
| `gc_four_03` | [shouting] FOUR! Ab deewar ko painting chahiye! |

### 8. SIX, over the bello house roof (Chintu)
When: the ball sails over the end house. Confetti. Almost always speaks.

| id | Line |
|---|---|
| `gc_six_01` | [shouting] CHHAKKAAA! Ball gayi bello ki chhat pe! |
| `gc_six_02` | [excited] Upar se gayi! NASA wale bhi dhoondh rahe hain! |

### 9. After a six: who'll fetch it? (Bunty, deep fielder)
When: right after Chintu's six line, about 6 times in 10.

| id | Line |
|---|---|
| `gc_sixafter_02` | [annoyed] Upar Sharma aunty ka kutta hai. Tu ja! |
| `gc_sixafter_03` | [whining] Har baar main hi jaaun? Mera bhi koi ghar hai! |

### 10. Caught out (the fielder who caught it)
When: a fielder catches your edge before it bounces. Always speaks.

| id | Line |
|---|---|
| `gc_caught_01` | [shouting] Pakad liya! Chal nikal, Dhoni banne chala tha! |
| `gc_caught_03` | [laughs] Ball khud aake gale lag gayi! OUT! |

### 11. Window smashed: OUT, and Aunty appears (Aunty)
When: your shot breaks a window. Aunty leans out waving a rolling pin. Always speaks.

| id | Line |
|---|---|
| `gc_window_01` | [furious] KISKA SHOT THA? Abhi bahar aati hoon, belan leke! |
| `gc_window_02` | [screaming] Mera shisha! Teesri baar! Tumhari mummy ko abhi phone karti hoon! |

### 12. Your reply to Aunty (You)
When: right after Aunty's line, every time.

| id | Line |
|---|---|
| `gc_windowreply_01` | [nervously] Aunty... bas ball de do? Aap duniya ki best aunty ho! |
| `gc_windowreply_03` | [whispers] Bhaago bhaago... aunty neeche aa rahi hai! |

### 13. Ball lands on a side roof: OUT (Chintu)
When: you loft it wide and it lands on a house roof beside the lane (gully rule: out). Always speaks.

| id | Line |
|---|---|
| `gc_roof_02` | [sarcastic] Maarna tha chhakka, gayi Verma ji ki chhat pe. Out! |

### 14. Ball rolls into the nali (Bittu)
When: the ball rolls into the drain along the wall. Speaks most of the time.

| id | Line |
|---|---|
| `gc_nali_01` | [disgusted] Chheee! Nali mein gayi! Ab tu hi nikaal. |
| `gc_nali_03` | [disgusted] Main nahi chhoonga! Usme kal ka samosa pada hai! |

### 15. Moti the street dog steals the ball (Bittu)
When: a slow ball rolls past the sleeping dog. He grabs it and runs off. You get the runs. Always speaks.

| id | Line |
|---|---|
| `gc_dog_01` | [shouting] Arre Moti! Ball wapas de! Biscuit dunga! |
| `gc_dog_03` | [laughs] Moti ne ball bhi li, aur run bhi bhaag liye! |

### 16. Mummy calls from the balcony (Mummy)
When: one of the random events (see below), so not every innings.

| id | Line |
|---|---|
| `gc_mummy_01` | [calling out] Beta, khaana thanda ho raha hai! Teesri baar bol rahi hoon! |
| `gc_mummy_03` | [sweetly] Beta... upar aao. Abhi. [stern] Warna chappal neeche aayegi. |

### 17. Your reply to Mummy (You)
When: right after Mummy's line, every time.

| id | Line |
|---|---|
| `gc_mummyreply_02` | [shouting] Aaya mummy, paanch minute! [whispers] ...ghante. |
| `gc_mummyreply_03` | [nervously] Mummy, main century ke paas hoon! Bas... 97 aur chahiye. |

### 18. Last over (Chintu)
When: the start of over 3, before its first ball.

| id | Line |
|---|---|
| `gc_lastover_02` | [excited] Aakhri over! Ab ya toh hero... ya zero! |

### 19–21. On the score card (Chintu's voice works best)

| id | When | Line |
|---|---|---|
| `gc_overout_01` | All out (3 wickets) | [sighs] Teen out. Koi baat nahi, kal phir khelenge! |
| `gc_overballs_01` | 3 overs done | Mummy ne bula liya. Match kal continue! |
| `gc_best_01` | New best score | [excited] Aaj toh poori gully meri fan hai! |

---

## Random gully events

Now and then, between balls, something happens in the lane. You usually get 3 or 4 per innings, never two at once. Each starts with an orange pill at the bottom, then its character's line and a reply.

### 🐄 Gaay on the pitch (lasts 3 balls)
A cow stands chewing beside the pitch. Any shot into her stops dead: a dot ball.

**22. Golu spots her**

| id | Line |
|---|---|
| `gc_cow_01` | [gasps] Arre! Gaay mata pitch pe! Sab ruk jao! |
| `gc_cow_02` | [politely] Gaay mata, thoda side... nahi? [sighs] Theek hai, aap hi khelo. |

**23. Chintu's reply**

| id | Line |
|---|---|
| `gc_cowreply_01` | [excited] Aaj gaay mata bhi fielding karengi! |
| `gc_cowreply_02` | [laughs] Ab toh team mein barah khiladi! |

**24. Your shot hits the cow (Chintu)**

| id | Line |
|---|---|
| `gc_cowstop_01` | [shouting] Gaay ne rok liya! Kya fielding hai! |
| `gc_cowstop_02` | [laughs] Shot seedha gaay pe! Gaay ne bola "mooo"... dot ball! |

### 🪁 Kati patang (lasts 1 ball)
A cut kite floats down. All the fielders chase it, so for one ball nobody fields: free runs!

**25. Bittu shouts**

| id | Line |
|---|---|
| `gc_kite_01` | [shouting] KAATE! Patang loot lo! |
| `gc_kite_02` | [excited] Woh dekho, kati patang! MERI HAI! |

**26. Your reply**

| id | Line |
|---|---|
| `gc_kitereply_01` | [annoyed] Arre, fielding kaun karega?! |
| `gc_kitereply_02` | [laughs] Haan haan, jao jao... free runs, thank you! |

**27. A fielder grabs the kite**

| id | Line |
|---|---|
| `gc_kitegot_01` | [excited] Patang meri! Patang meri! Patang MERI! |
| `gc_kitegot_02` | [proudly] Pakad li! Aaj toh lottery lag gayi! |

### 💡 Light gayi: power cut (lasts 3 balls)
The lights die and the lane turns blue. The ball glows so you can still see it.

**28. Chintu**

| id | Line |
|---|---|
| `gc_power_01` | [groans] Light gayi! Ab ball kaise dikhegi? |
| `gc_power_02` | [sighs] Phir se light gayi... bijli wale ko bhi humse jalan hai. |

**29. Golu's reply**

| id | Line |
|---|---|
| `gc_powerreply_01` | [mischievously] Andhere mein meri ball aur khatarnaak hai... |
| `gc_powerreply_02` | [laughs] Koi baat nahi, ball toh chamak rahi hai. Radium wali hai! |

**30. The light comes back (Chintu)**

| id | Line |
|---|---|
| `gc_powerback_01` | [cheering] Light aa gayi! YAAAY! |
| `gc_powerback_02` | [excited] Aa gayi, aa gayi! Ab dikhega asli khel! |

### 🍦 Kulfi challenge (lasts 1 ball)
The kulfi wala rings his bell. Hit a SIX on the next ball for +6 bonus runs and a kulfi party.

**31. Kulfi wala calls out**

| id | Line |
|---|---|
| `gc_kulfi_01` | [sings] Kulfiii! Malai kulfiii! |
| `gc_kulfi_02` | [sings] Thandi thandi kulfi! Kesar pista kulfiii! |

**32. Chintu sets the challenge**

| id | Line |
|---|---|
| `gc_kulfireply_01` | [excited] Agli ball pe chhakka, toh kulfi party! |
| `gc_kulfireply_02` | [shouting] Chhakka maar! Kulfi meri taraf se... [laughs] matlab tere paise se. |

**33. You hit the six (Kulfi wala)**

| id | Line |
|---|---|
| `gc_kulfiwin_01` | [laughs heartily] Wah beta! Aaj sabko kulfi free! |
| `gc_kulfiwin_02` | [proudly] Kya chhakka! Lo beta, pehli kulfi tumhari! |

**34. You miss the six (Chintu)**

| id | Line |
|---|---|
| `gc_kulfilose_01` | [sighs] Kulfi gayi haath se... |
| `gc_kulfilose_02` | [crying] Meri kulfi... [sobs] meri malai kulfi... |

### 🛵 Scooter uncle
Honk honk! Uncle rides right through the pitch. The kids jump aside.

**35. Uncle**

| id | Line |
|---|---|
| `gc_scooter_01` | [shouting] Side do bachcho! Office ke liye late ho raha hoon! |
| `gc_scooter_02` | [grumbling] Hato hato! Yeh gully hai ya Wankhede stadium? |

**36. Golu's reply**

| id | Line |
|---|---|
| `gc_scooterreply_01` | [shouting] Uncle, jaldi niklo, over chal raha hai! |
| `gc_scooterreply_02` | [laughs] Uncle, aaj toh Sunday hai! Kaunsa office? |

### 💪 Pappu bhaiya bowls (lasts 3 balls)
Golu's big brother pushes him aside and bowls 3 faster balls. Golu sulks by the wall.

**37. Pappu bhaiya**

| id | Line |
|---|---|
| `gc_bhaiya_01` | [cocky] Hat Golu! Ab asli bowling dekh. |
| `gc_bhaiya_02` | [cocky] Chhote, ball de. District level aa gaya! |

**38. Your reply**

| id | Line |
|---|---|
| `gc_bhaiyareply_01` | [nervously] Bhaiya, thoda dheere daalna... please! |
| `gc_bhaiyareply_02` | [whining] Bhaiya, aap toh bade ho! Yeh cheating hai! |

**39. You hit him for 4 or 6 (Chintu)**

| id | Line |
|---|---|
| `gc_bhaiyahit_01` | [shouting] Bhaiya ki bhi dhulai ho gayi! |
| `gc_bhaiyahit_02` | [laughs] District level... gully mein fail! |

**40. Golu takes the ball back**

| id | Line |
|---|---|
| `gc_bhaiyabye_01` | [sulking] Bas bhaiya, ab meri baari! |
| `gc_bhaiyabye_02` | [annoyed] Bhaiya, ghar jao. Ball meri hai, bat bhi meri hai! |

### 🎀 Chhutki joins in (rest of the innings)
Your little sister becomes a fielder close to you. She catches half the edges she gets to and drops the other half.

**41. Chhutki**

| id | Line |
|---|---|
| `gc_chhutki_01` | [sweetly] Bhaiya, main bhi khelungi! |
| `gc_chhutki_02` | [whining] Mujhe bhi khilao na! Warna mummy ko bataungi! |

**42. Golu's reply**

| id | Line |
|---|---|
| `gc_chhutkireply_01` | [sighs] Theek hai, tu wahan khadi ho ja. Hilna mat. |
| `gc_chhutkireply_02` | [laughs] Chal, tu fielding kar. Ball aaye toh bhaagna mat! |

**43. She catches you out (Chhutki)**

| id | Line |
|---|---|
| `gc_chhutkicatch_01` | [giggles] Maine pakda! Maine pakda! |
| `gc_chhutkicatch_02` | [excited] Main jeet gayi! Bhaiya out! [giggles] |

**44. She drops it (Chhutki)**

| id | Line |
|---|---|
| `gc_chhutkidrop_01` | [giggles] Oops! Ball phisal gayi! |
| `gc_chhutkidrop_02` | [giggles] Hehe, ball bhaag gayi... usko bhi khelna tha! |

### 🐒 Bandar on the wire (lasts 3 balls)
A monkey sits on the electric wire. A high shot that flies past him gets snatched: no runs.

**45. Chintu spots him**

| id | Line |
|---|---|
| `gc_monkey_01` | [gasps] Arre, bandar aa gaya taar pe! |
| `gc_monkey_02` | [excited] Dekho, bandar mama match dekhne aaye! VIP seat! |

**46. Bunty's reply**

| id | Line |
|---|---|
| `gc_monkeyreply_01` | [whispers] Upar mat maarna... bandar pakad lega. |
| `gc_monkeyreply_02` | [laughs] Bandar mama, aap kis team mein ho? |

**47. The monkey grabs your shot (Bittu)**

| id | Line |
|---|---|
| `gc_monkeycatch_02` | [shocked] Bandar mama ball le ke bhaag gaye! |
| `gc_monkeycatch_03` | [laughs] Bandar ki fielding humse achhi hai! |

---

**Total:** 86 voiced lines, one MP3 each in `voice/` (mono, 32 kbps), named by id.
