# Pen Fight: dialogue moments

Every moment below already happens in the game. The line shows in a speech bubble by the character who says it, with their name on top. Lines from **You** (the player at the desk) show near the bottom of the screen.

The lines in the tables are **starter lines I wrote**. Replace any of them with your own. You can add more lines per moment: just keep the id pattern (`pf_<moment>_01`, `_02` …) and add the line to `LINES` in `src/pen-fight.html`.

**Recorded:** all 111 clips are in `games/pen-fight/voice/` and the voices are on (`VOICE_ON = true`). They load only after the player taps 🔊; with sound off, nothing is downloaded. Each clip's volume is evened out in the game (the `VGAIN` table), so every voice sounds about as loud. To re-record a line, replace its MP3 with the same name (Eleven v3, MP3 mono 32 kbps); if the new take is much louder or quieter, ask me to re-measure the levels.

**Random events:** every 15–22 seconds something happens in class: Principal sir walks in, a power cut, a paper plane, a monkey, or Ma'am bangs the duster. Each one has its own lines below (section "Random events").

**Pacing is already handled:**
- Nobody talks over anybody, except that a big moment cuts off a small one, and Ma'am's warnings and catches cut in over anything.
- Small moments (a hit, a miss) speak only now and then.
- Big moments (duel start, knockouts, getting caught) always speak.

---

## The cast (8 voices)

| Who | Bubble name | Voice idea |
|---|---|---|
| Your friend | **Monu** | Boy, 11–13, your best friend on the side bench. Excited cricket-commentator energy, whispers the warnings. |
| The player | **You** | Kid, 11–13, the player: back-bench pen-fight champion. Cheeky, shows off, panics about their lucky pen. |
| Teacher | **Mishra ma'am** | Woman, 40–50, the science teacher. Strict, sharp, a little dramatic, secretly fond of the class. |
| Rival | **Bunty** | Boy, 10–12. Cocky, cheap pen, big talk; sulks when he loses. |
| Rival | **Sweety** | Girl, 10–12. Proud of her glitter gel pen. Sassy, a little dramatic ("Mummy ko bataungi!"). |
| Rival | **Bholu** | Boy, 11–13, chubby, slow and booming. Thinks about tiffin; laughs a big laugh. |
| Rival | **Monitor Rahul** | Boy, 12–13, the class monitor. Bossy, rules-obsessed, a bit nervous about getting caught. |
| Rival | **Topper Anjali** | Girl, 12–13, the class topper. Calm, precise, talks physics; gracious when she loses. |

The rivals come in this order: Bunty, Sweety, Bholu, Monitor Rahul, Topper Anjali. Beat all five and they come round again, a little sharper.

---

## Moments


## Round start

### 1. `start` (Monu)
When: the moment you tap Play. Always speaks.

| id | Line |
|---|---|
| `pf_start_01` | Pen fight shuru! Back bench zindabad! |
| `pf_start_02` | Ma'am board pe likh rahi hain. Chal, shuru kar! |
| `pf_start_03` | Aaj dikhate hain class ka asli champion kaun hai! |


## Rival: Bunty

### 2. `buntyIntro` (Bunty)
When: Bunty sits down across your desk for a duel (after Monu's start line for Bunty). Always speaks.

| id | Line |
|---|---|
| `pf_buntyIntro_01` | Main Bunty! Pen sasta hai, par kismat mehngi! |
| `pf_buntyIntro_02` | Aaja! Ek hi flick mein gira dunga! |

### 3. `buntyHit` (Bunty)
When: your flick hits Bunty's pen but it stays on the desk. Speaks 80% of the time, at most once every 5 seconds.

| id | Line |
|---|---|
| `pf_buntyHit_01` | Arre dheere! Pen naya hai mera! |
| `pf_buntyHit_02` | Oye! Dhakka mat de! |

### 4. `buntyOut` (Bunty)
When: you knock Bunty's pen off the desk and win the duel. Always speaks.

| id | Line |
|---|---|
| `pf_buntyOut_01` | Mera pen! Neeche gir gaya! |
| `pf_buntyOut_02` | Yeh toh cheating hai... shayad. |

### 5. `buntyWin` (Bunty)
When: Bunty knocks your pen off the desk (you lose a pen). Always speaks.

| id | Line |
|---|---|
| `pf_buntyWin_01` | Haha! Bunty ka jalwa! |
| `pf_buntyWin_02` | Dekha? Sasta pen, solid kaam! |

### 6. `buntyTaunt` (Bunty)
When: your flick misses Bunty's pen completely. Speaks 75% of the time, at most once every 6 seconds.

| id | Line |
|---|---|
| `pf_buntyTaunt_01` | Nishana kahan hai tera? |
| `pf_buntyTaunt_02` | Hawa mein flick maar raha hai kya? |


## Rival: Sweety

### 7. `sweetyIntro` (Sweety)
When: Sweety sits down across your desk for a duel (after Monu's start line for Bunty). Always speaks.

| id | Line |
|---|---|
| `pf_sweetyIntro_01` | Mera glitter pen dekho! Chamakta bhi hai, jeetta bhi hai! |
| `pf_sweetyIntro_02` | Dhyan se, yeh limited edition hai! |

### 8. `sweetyHit` (Sweety)
When: your flick hits Sweety's pen but it stays on the desk. Speaks 80% of the time, at most once every 5 seconds.

| id | Line |
|---|---|
| `pf_sweetyHit_01` | Meri glitter gir jayegi! |
| `pf_sweetyHit_02` | Itna zor se kyun maara? |

### 9. `sweetyOut` (Sweety)
When: you knock Sweety's pen off the desk and win the duel. Always speaks.

| id | Line |
|---|---|
| `pf_sweetyOut_01` | Mera pyaara gel pen! Main Mummy ko bataungi! |
| `pf_sweetyOut_02` | Theek hai, theek hai, tu jeeta. |

### 10. `sweetyWin` (Sweety)
When: Sweety knocks your pen off the desk (you lose a pen). Always speaks.

| id | Line |
|---|---|
| `pf_sweetyWin_01` | Glitter power! |
| `pf_sweetyWin_02` | Chamak se aankhein band ho gayi kya? |

### 11. `sweetyTaunt` (Sweety)
When: your flick misses Sweety's pen completely. Speaks 75% of the time, at most once every 6 seconds.

| id | Line |
|---|---|
| `pf_sweetyTaunt_01` | Tch tch, bilkul miss! |
| `pf_sweetyTaunt_02` | Mera pen toh hila bhi nahi! |


## Rival: Bholu

### 12. `bholuIntro` (Bholu)
When: Bholu sits down across your desk for a duel (after Monu's start line for Bunty). Always speaks.

| id | Line |
|---|---|
| `pf_bholuIntro_01` | Mera jumbo pen! Isse koi nahi hila sakta! |
| `pf_bholuIntro_02` | Pehle tiffin, phir pen fight. Chalo theek hai, abhi! |

### 13. `bholuHit` (Bholu)
When: your flick hits Bholu's pen but it stays on the desk. Speaks 80% of the time, at most once every 5 seconds.

| id | Line |
|---|---|
| `pf_bholuHit_01` | Hila bhi nahi! Hahaha! |
| `pf_bholuHit_02` | Bas itna hi zor? |

### 14. `bholuOut` (Bholu)
When: you knock Bholu's pen off the desk and win the duel. Always speaks.

| id | Line |
|---|---|
| `pf_bholuOut_01` | Mera bada pen bhi gir gaya? Kaise?! |
| `pf_bholuOut_02` | Ab toh samose ki shart haar gaya! |

### 15. `bholuWin` (Bholu)
When: Bholu knocks your pen off the desk (you lose a pen). Always speaks.

| id | Line |
|---|---|
| `pf_bholuWin_01` | Jumbo ka dhakka! Dhamaal! |
| `pf_bholuWin_02` | Bada pen, bada kaam! |

### 16. `bholuTaunt` (Bholu)
When: your flick misses Bholu's pen completely. Speaks 75% of the time, at most once every 6 seconds.

| id | Line |
|---|---|
| `pf_bholuTaunt_01` | Pen ko nashta nahi karaya aaj? |
| `pf_bholuTaunt_02` | Arre, chhoo bhi nahi paaya! |


## Rival: Monitor Rahul

### 17. `rahulIntro` (Monitor Rahul)
When: Monitor Rahul sits down across your desk for a duel (after Monu's start line for Bunty). Always speaks.

| id | Line |
|---|---|
| `pf_rahulIntro_01` | Main monitor hoon. Rules ke saath khelenge! |
| `pf_rahulIntro_02` | Haare toh naam board pe likhunga! |

### 18. `rahulHit` (Monitor Rahul)
When: your flick hits Monitor Rahul's pen but it stays on the desk. Speaks 80% of the time, at most once every 5 seconds.

| id | Line |
|---|---|
| `pf_rahulHit_01` | Yeh foul hai! Shayad nahi... theek hai. |
| `pf_rahulHit_02` | Mera chaar rang wala pen! |

### 19. `rahulOut` (Monitor Rahul)
When: you knock Monitor Rahul's pen off the desk and win the duel. Always speaks.

| id | Line |
|---|---|
| `pf_rahulOut_01` | Monitor bhi haar gaya? Kisi ko mat batana! |
| `pf_rahulOut_02` | Yeh baat register mein nahi jayegi! |

### 20. `rahulWin` (Monitor Rahul)
When: Monitor Rahul knocks your pen off the desk (you lose a pen). Always speaks.

| id | Line |
|---|---|
| `pf_rahulWin_01` | Monitor hamesha jeetta hai! |
| `pf_rahulWin_02` | Rules is rules. Tu out! |

### 21. `rahulTaunt` (Monitor Rahul)
When: your flick misses Monitor Rahul's pen completely. Speaks 75% of the time, at most once every 6 seconds.

| id | Line |
|---|---|
| `pf_rahulTaunt_01` | Galat angle. Bilkul galat. |
| `pf_rahulTaunt_02` | Practice karo, phir aana. |


## Rival: Topper Anjali

### 22. `anjaliIntro` (Topper Anjali)
When: Topper Anjali sits down across your desk for a duel (after Monu's start line for Bunty). Always speaks.

| id | Line |
|---|---|
| `pf_anjaliIntro_01` | Angle, force, physics. Pen fight bhi science hai. |
| `pf_anjaliIntro_02` | Main topper hoon. Har cheez mein. |

### 23. `anjaliHit` (Topper Anjali)
When: your flick hits Topper Anjali's pen but it stays on the desk. Speaks 80% of the time, at most once every 5 seconds.

| id | Line |
|---|---|
| `pf_anjaliHit_01` | Hmm. Accha shot tha. |
| `pf_anjaliHit_02` | Interesting. Yeh calculate nahi kiya tha. |

### 24. `anjaliOut` (Topper Anjali)
When: you knock Topper Anjali's pen off the desk and win the duel. Always speaks.

| id | Line |
|---|---|
| `pf_anjaliOut_01` | Impossible! Mera calculation galat kaise? |
| `pf_anjaliOut_02` | Theek hai... tum sach mein acche ho. |

### 25. `anjaliWin` (Topper Anjali)
When: Topper Anjali knocks your pen off the desk (you lose a pen). Always speaks.

| id | Line |
|---|---|
| `pf_anjaliWin_01` | Newton ka teesra niyam! |
| `pf_anjaliWin_02` | Simple physics, dost. |

### 26. `anjaliTaunt` (Topper Anjali)
When: your flick misses Topper Anjali's pen completely. Speaks 75% of the time, at most once every 6 seconds.

| id | Line |
|---|---|
| `pf_anjaliTaunt_01` | Thodi aur practice, bas. |
| `pf_anjaliTaunt_02` | Shot kamzor tha. Angle check karo. |


## Mishra ma'am

### 27. `teacherWarn` (Monu)
When: Ma'am stops writing and starts to turn round (the status pill goes amber). Always speaks, cutting in over anything.

| id | Line |
|---|---|
| `pf_teacherWarn_01` | Ssh! Ma'am mud rahi hain! |
| `pf_teacherWarn_02` | Teacher! Pen chhupao! |

### 28. `teacherLook` (Mishra ma'am)
When: Ma'am has turned and is watching the class (the pill goes red). Speaks 60% of the time.

| id | Line |
|---|---|
| `pf_teacherLook_01` | Peeche kya khusur-phusur chal rahi hai? |
| `pf_teacherLook_02` | Sab dhyan board pe! |
| `pf_teacherLook_03` | Main sab dekh rahi hoon, haan! |

### 29. `caught` (Mishra ma'am)
When: you flick while Ma'am is watching. She takes your pen to her table and you lose one. Always speaks, cutting in over anything.

| id | Line |
|---|---|
| `pf_caught_01` | Pen fight? Class mein? Pen idhar do! |
| `pf_caught_02` | Yeh pen ab mere paas rahega! |

### 30. `oppCaught` (Mishra ma'am)
When: your rival flicks while Ma'am is watching. She takes their pen and you win the duel. Always speaks, cutting in over anything.

| id | Line |
|---|---|
| `pf_oppCaught_01` | Pakde gaye! Pen meri table pe rakho! |
| `pf_oppCaught_02` | Tumhe lagta hai main dekh nahi rahi? Pen do! |

### 31. `lecture` (Mishra ma'am)
When: now and then while Ma'am is writing on the board, when nobody else is talking. Speaks 60% of the time, at most once every 12 seconds.

| id | Line |
|---|---|
| `pf_lecture_01` | Toh bachcho, patte sooraj ki roshni se khana banate hain. |
| `pf_lecture_02` | Yeh exam mein aayega, likh lo. |
| `pf_lecture_03` | Kal homework check hoga, yaad rakhna. |

### 32. `bell` (Mishra ma'am)
When: the bell rings at the end of the 120-second period. Always speaks.

| id | Line |
|---|---|
| `pf_bell_01` | Chalo, period khatam! Pen andar rakho. |
| `pf_bell_02` | Ghanti baj gayi. Kal test hai, padh ke aana! |


## You

### 33. `safe` (You)
When: you kept your finger on your pen all through Ma'am's look without flicking (+20 points). Speaks 80% of the time, if nobody else is talking.

| id | Line |
|---|---|
| `pf_safe_01` | Phew! Bach gaye. |
| `pf_safe_02` | Ma'am ne nahi dekha! |

### 34. `oneShot` (You)
When: you knock the rival's pen off with your very first flick of the duel (+100). Always speaks.

| id | Line |
|---|---|
| `pf_oneShot_01` | Ek hi vaar mein saaf! |
| `pf_oneShot_02` | Ek flick, kaam khatam! |

### 35. `closeCall` (You)
When: your pen stops right at the edge of the desk and wobbles, but stays on (+25). Speaks if nobody else is talking.

| id | Line |
|---|---|
| `pf_closeCall_01` | Bal bal bacha mera pen! |
| `pf_closeCall_02` | Kinare se laut aaya! |

### 36. `lostPen` (You)
When: right after your rival knocks your pen off the desk. Follows their win line.

| id | Line |
|---|---|
| `pf_lostPen_01` | Mera lucky pen! |
| `pf_lostPen_02` | Nahi! Mera pen! |


## Monu on the side bench

### 37. `bothOut` (Monu)
When: both pens go off the desk on the same flick. Always speaks; the pens are set up again.

| id | Line |
|---|---|
| `pf_bothOut_01` | Dono pen gire! Phir se lagao! |
| `pf_bothOut_02` | Draw! Dobara khelo! |

### 38. `selfOut` (Monu)
When: you flick your own pen off the desk. Always speaks.

| id | Line |
|---|---|
| `pf_selfOut_01` | Arre! Apna hi pen gira diya! |
| `pf_selfOut_02` | Tera pen khud hi kood gaya! |

### 39. `streak` (Monu)
When: you win 2 duels in a row, and again at 4, 6 and so on. Follows the knockout line.

| id | Line |
|---|---|
| `pf_streak_01` | Lagataar jeet! Champion! |
| `pf_streak_02` | Koi rok sakta hai isse? |

### 40. `idle` (Monu)
When: it's your turn and you haven't flicked for 9 seconds. Speaks at most once every 12 seconds.

| id | Line |
|---|---|
| `pf_idle_01` | Chal na, flick maar! |
| `pf_idle_02` | Soch kya raha hai? Period khatam ho jayega! |

### 41. `timeLow` (Monu)
When: 20 seconds left before the bell. Always speaks.

| id | Line |
|---|---|
| `pf_timeLow_01` | Ghanti bajne wali hai! Jaldi! |
| `pf_timeLow_02` | Bas thoda time bacha hai! |

### 42. `lastPen` (Monu)
When: you are down to your last pen. Follows the lost-pen line.

| id | Line |
|---|---|
| `pf_lastPen_01` | Aakhri pen bacha hai, sambhal ke! |


## Random events

### 43. `evPrincipal` (Monu)
When: Principal sir walks in across the front of the class and stops to look at everyone. Ma'am faces the class the whole time, so flicking gets you caught. Always speaks, cutting in over anything.

| id | Line |
|---|---|
| `pf_evPrincipal_01` | Principal sir aa gaye! Sab statue ban jao! |
| `pf_evPrincipal_02` | Ssh! Principal sir! Pen neeche! |

### 44. `evPrincipalSir` (Mishra ma'am)
When: right after Monu's line, Ma'am greets the principal. Always speaks.

| id | Line |
|---|---|
| `pf_evPrincipalSir_01` | Good morning sir! Bachche bilkul shaant hain. |
| `pf_evPrincipalSir_02` | Ji sir, aaj photosynthesis padha rahi hoon. |

### 45. `evPowerCut` (Monu)
When: the lights go out for 7 seconds. Ma'am can't see, and all points count double. Always speaks, cutting in over anything.

| id | Line |
|---|---|
| `pf_evPowerCut_01` | Bijli gayi! Ab Ma'am ko kuch nahi dikhega! |
| `pf_evPowerCut_02` | Andhera! Jaldi maar, double points! |

### 46. `evPowerBack` (Mishra ma'am)
When: the lights come back, and Ma'am turns round straight away. Always speaks, cutting in over anything.

| id | Line |
|---|---|
| `pf_evPowerBack_01` | Light aa gayi! Sab dhyan se, haan! |
| `pf_evPowerBack_02` | Andhere mein kya khichdi pak rahi thi? |

### 47. `evPlane` (Monu)
When: a paper plane glides in and lands on your desk. Flick your pen into it for +75. Always speaks.

| id | Line |
|---|---|
| `pf_evPlane_01` | Kaagaz ka jahaaz! Usse gira de, bonus milega! |
| `pf_evPlane_02` | Kisne jahaaz udaya? Usse nishana bana! |

### 48. `evPlaneHit` (You)
When: your flicked pen hits the paper plane (+75). Always speaks, cutting in over anything.

| id | Line |
|---|---|
| `pf_evPlaneHit_01` | Jahaaz crash! Bonus mera! |
| `pf_evPlaneHit_02` | Seedha jahaaz pe! Pilot bhi main! |

### 49. `evMonkey` (Monu)
When: a monkey runs in and sits on Ma'am's table with a banana. Your rival turns to watch it, so you get a free extra flick. Always speaks, cutting in over anything.

| id | Line |
|---|---|
| `pf_evMonkey_01` | Bandar! Ma'am ki table pe bandar! |
| `pf_evMonkey_02` | Arre, bandar chalk le ja raha hai! |

### 50. `evMonkeyMaam` (Mishra ma'am)
When: right after Monu's line, Ma'am chases the monkey with her ruler. Always speaks.

| id | Line |
|---|---|
| `pf_evMonkeyMaam_01` | Shoo! Bhaag yahan se! Mera register! |
| `pf_evMonkeyMaam_02` | Arre bandar! Chalk wapas do! |

### 51. `evFreeFlick` (You)
When: you take your free extra flick while your rival is busy watching the monkey. Always speaks.

| id | Line |
|---|---|
| `pf_evFreeFlick_01` | Sab bandar dekh rahe hain. Mera chance! |
| `pf_evFreeFlick_02` | Free flick! Thank you, bandar bhai! |

### 52. `evDuster` (Mishra ma'am)
When: Ma'am bangs the duster for silence. The desk jumps and both pens hop to new spots (never off the desk), and the sleeping kid at the back wakes up. Always speaks, cutting in over anything.

| id | Line |
|---|---|
| `pf_evDuster_01` | Silence! Ekdum shaant! |
| `pf_evDuster_02` | Itna shor? Yeh class hai ya sabzi mandi? |


## Result card

### 53. `best` (Monu)
When: on the result card, when you beat your best score.

| id | Line |
|---|---|
| `pf_best_01` | Naya record! Back bench ka badshah! |

### 54. `overGood` (Monu)
When: on the result card, when you earned 2 or 3 stars (and no new best).

| id | Line |
|---|---|
| `pf_overGood_01` | Kya fight thi! Poori class dekh rahi thi! |
| `pf_overGood_02` | Champion! Kal phir khelenge! |

### 55. `overMeh` (Monu)
When: on the result card, when you earned 0 or 1 star (and no new best).

| id | Line |
|---|---|
| `pf_overMeh_01` | Koi baat nahi, kal naya pen laana! |
| `pf_overMeh_02` | Agli baar pakka jeetenge! |

