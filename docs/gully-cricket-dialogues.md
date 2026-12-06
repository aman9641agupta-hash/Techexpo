# Gully Sixer: dialogue moments

Every moment below already happens in the game. The line shows in a speech bubble by the character who says it, with their name on top.

The lines in the tables are **starter lines I wrote**. Replace any of them with your own. You can add more lines per moment: just keep the id pattern (`gc_<moment>_01`, `_02` …).

**Recording:** use Eleven v3 and paste one line at a time, with English tags such as `[excited]`. Export MP3, mono, 32 kbps. Name each file after its id (for example `gc_six_01.mp3`) and put them in `games/gully-cricket/voice/`. When the clips are in, the game switches voice on (`VOICE_ON = true`).

**Pacing is already handled:**
- Nobody talks over anybody. Important lines wait for the current one to finish.
- Small moments (a single run, a dot ball) speak only now and then.
- Big moments (out, six, window, mummy) always speak.

---

## The cast (11 voices)

| Who | Bubble name | Voice idea |
|---|---|---|
| Bowler | **Golu** | Boy, 12–14. Show-off fast bowler and loud trash-talker; thinks he's a star. |
| Commentator | **Chintu** | Boy, 10–12, sits on an upturned crate by the wall and talks into a steel glass like a mic. Over-excited TV-commentator energy. |
| Near fielder | **Bittu** | Boy, 11–13. Lazy, complains about fetching the ball. |
| Deep fielder | **Bunty** | Boy, 11–13. Bittu's best friend; can share Bittu's voice. |
| Batter | **You** | Kid, 12–14 (the player). Cheeky, makes excuses. |
| Aunty | **Aunty** | Woman, 45–55, at the window you just smashed. Furious, dramatic. |
| Mummy | **Mummy** | Woman, 35–45, on her balcony. Loving but strict. |
| Big brother | **Pappu bhaiya** | Teen, 16–17, voice just broken. Thinks he's a pro. |
| Little sister | **Chhutki** | Girl, 6–7. Sweet, giggly, very proud of herself. |
| Scooter rider | **Scooter uncle** | Man, 45–55. Always late for office, always grumbling. |
| Kulfi seller | **Kulfi wala** | Man, 50–60. Sing-song street-seller voice. |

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

### 9. After a six: who'll fetch it? (Bunty, deep fielder)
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
When: one of the random events (see below), so not every innings. She pops out on her balcony and waves.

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

## Random gully events

Now and then, between balls, something happens in the lane. Each innings shuffles them, so every game is different; you usually get 3 or 4 per innings, never two at once. Mummy calling from the balcony (moments 16–17 above) is one of these events too.

Each event starts with an orange pill at the bottom that says what's going on, then its character's line and a reply. While a longer event lasts, the pill counts the balls left.

### 🐄 Gaay on the pitch (lasts 3 balls)
A cow wanders in from down the lane and stands chewing beside the pitch, with a marigold garland round her neck. Any shot into her stops dead: a dot ball.

**22. Golu spots her**

| id | Line |
|---|---|
| `gc_cow_01` | Arre! Gaay pitch pe aa gayi! |
| `gc_cow_02` | Ruko ruko, gaay mata ko jagah do! |

**23. Chintu's reply**

| id | Line |
|---|---|
| `gc_cowreply_01` | Aaj gaay mata bhi fielding karengi! |
| `gc_cowreply_02` | Ab toh team mein barah khiladi! |

**24. Your shot hits the cow (Chintu)**

| id | Line |
|---|---|
| `gc_cowstop_01` | Gaay ne rok liya! Kya fielding hai! |
| `gc_cowstop_02` | Shot seedha gaay pe! Dot ball! |

### 🪁 Kati patang (lasts 1 ball)
A cut kite floats down into the lane. All the fielders run after it, so for one ball nobody fields: free runs! The first kid under it grabs it and waves it about.

**25. Bittu shouts**

| id | Line |
|---|---|
| `gc_kite_01` | Kaate! Patang loot lo! |
| `gc_kite_02` | Woh dekho, kati patang! Meri hai! |

**26. Your reply**

| id | Line |
|---|---|
| `gc_kitereply_01` | Arre, fielding kaun karega? |
| `gc_kitereply_02` | Patang chhodo, match chal raha hai! |

**27. A fielder grabs the kite**

| id | Line |
|---|---|
| `gc_kitegot_01` | Patang meri! Patang meri! |
| `gc_kitegot_02` | Pakad li! Aaj toh lottery lag gayi! |

### 💡 Light gayi: power cut (lasts 3 balls)
The fairy lights flicker and die, the bello sign goes dark and the lane turns blue. The ball glows so you can still see it.

**28. Chintu**

| id | Line |
|---|---|
| `gc_power_01` | Light gayi! Ab ball kaise dikhegi? |
| `gc_power_02` | Arre, phir se light chali gayi! |

**29. Golu's reply**

| id | Line |
|---|---|
| `gc_powerreply_01` | Andhere mein meri ball aur khatarnaak hai! |
| `gc_powerreply_02` | Koi baat nahi, ball toh chamak rahi hai! |

**30. The light comes back (Chintu)**

| id | Line |
|---|---|
| `gc_powerback_01` | Light aa gayi! Yaaay! |
| `gc_powerback_02` | Aa gayi, aa gayi! Ab dikhega asli khel! |

### 🍦 Kulfi challenge (lasts 1 ball)
The kulfi wala pushes his cart in, ringing his bell. Hit a SIX on the next ball for +6 bonus runs and a kulfi party.

**31. Kulfi wala calls out**

| id | Line |
|---|---|
| `gc_kulfi_01` | Kulfiii! Malai kulfiii! |
| `gc_kulfi_02` | Thandi thandi kulfi! Kesar pista kulfi! |

**32. Chintu sets the challenge**

| id | Line |
|---|---|
| `gc_kulfireply_01` | Agli ball pe chhakka, toh kulfi party! |
| `gc_kulfireply_02` | Chhakka maar! Kulfi meri taraf se! |

**33. You hit the six (Kulfi wala)**

| id | Line |
|---|---|
| `gc_kulfiwin_01` | Wah beta! Aaj sabko kulfi free! |
| `gc_kulfiwin_02` | Kya chhakka! Lo, pehli kulfi tumhari! |

**34. You miss the six (Chintu)**

| id | Line |
|---|---|
| `gc_kulfilose_01` | Kulfi gayi haath se! |
| `gc_kulfilose_02` | Koi baat nahi, agli baar kulfi pakki! |

### 🛵 Scooter uncle
Honk honk! Uncle rides his scooter right through the pitch. The kids jump aside.

**35. Uncle**

| id | Line |
|---|---|
| `gc_scooter_01` | Side do bachcho! Office ke liye late ho raha hoon! |
| `gc_scooter_02` | Arre hato hato! Yeh gully hai ya stadium? |

**36. Golu's reply**

| id | Line |
|---|---|
| `gc_scooterreply_01` | Uncle, jaldi niklo, over chal raha hai! |
| `gc_scooterreply_02` | Uncle, aaj toh Sunday hai! |

### 💪 Pappu bhaiya bowls (lasts 3 balls)
Golu's big brother pushes him aside and bowls 3 faster balls. Golu sulks by the wall.

**37. Pappu bhaiya**

| id | Line |
|---|---|
| `gc_bhaiya_01` | Hat Golu! Ab asli bowling dekh. |
| `gc_bhaiya_02` | Chhote, ball de. Bhaiya aa gaya! |

**38. Your reply**

| id | Line |
|---|---|
| `gc_bhaiyareply_01` | Bhaiya, thoda dheere daalna! |
| `gc_bhaiyareply_02` | Bhaiya, aap toh bade ho, yeh cheating hai! |

**39. You hit him for 4 or 6 (Chintu)**

| id | Line |
|---|---|
| `gc_bhaiyahit_01` | Bhaiya ki bhi dhulai ho gayi! |
| `gc_bhaiyahit_02` | Bade bhaiya ko bhi nahi chhoda! |

**40. Golu takes the ball back**

| id | Line |
|---|---|
| `gc_bhaiyabye_01` | Bas bhaiya, ab meri baari! |
| `gc_bhaiyabye_02` | Bhaiya, ab ghar jao. Ball meri hai! |

### 🎀 Chhutki joins in (rest of the innings)
Your little sister skips out of her door and becomes a fielder, close to you. She catches half the edges she gets to and drops the other half.

**41. Chhutki**

| id | Line |
|---|---|
| `gc_chhutki_01` | Bhaiya, main bhi khelungi! |
| `gc_chhutki_02` | Mujhe bhi khilao na! Please! |

**42. Golu's reply**

| id | Line |
|---|---|
| `gc_chhutkireply_01` | Theek hai, tu wahan khadi ho ja. |
| `gc_chhutkireply_02` | Chal, tu fielding kar. Dhyaan se! |

**43. She catches you out (Chhutki)**

| id | Line |
|---|---|
| `gc_chhutkicatch_01` | Maine pakda! Maine pakda! |
| `gc_chhutkicatch_02` | Main jeet gayi! Bhaiya out! |

**44. She drops it (Chhutki)**

| id | Line |
|---|---|
| `gc_chhutkidrop_01` | Oops! Ball phisal gayi! |
| `gc_chhutkidrop_02` | Hehe, ball bhaag gayi! |

### 🐒 Bandar on the wire (lasts 3 balls)
A monkey scampers along the electric wire and sits there. A high shot that flies past him gets snatched: no runs.

**45. Chintu spots him**

| id | Line |
|---|---|
| `gc_monkey_01` | Arre, bandar aa gaya taar pe! |
| `gc_monkey_02` | Dekho, bandar mama match dekhne aaye! |

**46. Bunty's reply**

| id | Line |
|---|---|
| `gc_monkeyreply_01` | Upar mat maarna, bandar pakad lega! |
| `gc_monkeyreply_02` | Bandar mama, aap kis team mein ho? |

**47. The monkey grabs your shot (Bittu)**

| id | Line |
|---|---|
| `gc_monkeycatch_01` | Bandar ne catch kar liya! |
| `gc_monkeycatch_02` | Bandar mama ball le ke bhaag gaye! |

---

**Total:** 47 moments and 96 starter lines. Write as many or as few as you like, one situation at a time.
