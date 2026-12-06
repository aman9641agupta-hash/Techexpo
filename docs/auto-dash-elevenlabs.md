# Auto Dash: ElevenLabs recording script

**Model:** Eleven v3. Paste **one line at a time**, tags included.

**Export:** MP3, mono, 32 kbps. Save each clip **named after its id**, for example `ad_start_01.mp3`. Put all the files in `games/auto-dash/voice/`.

The game shows every line as a speech bubble, so a clip you haven't recorded yet just shows the bubble silently.

---

## 👨 Voice 1: Auto driver (29 lines)

**Voice:** male, 35–45. A lazy, sleepy, carefree desi auto driver with a thick street accent. Nothing scares him and nothing excites him much.

| id | Line to paste |
|---|---|
| `ad_start_01` | [stretching, cheerful] Chalo janaab, aaj ki mazdoori shuru karte hain! |
| `ad_start_02` | [groggy, annoyed] Arre, already start kar diya? Mujhe theek se sone toh dete! |
| `ad_start_03` | [casual] Abe yaar, aaj phir brake fail ho gaya. [sighs] Chalo, koi nahi. |
| `ad_start_04` | [cheeky, determined] Aaj toh pakka accident karke hi maanunga main! |
| `ad_start_05` | [yawning] Yaar, bina chai piye rickshaw chalana achha nahi lagta. |
| `ad_tiffin_01` | [cheerful] Aaja, meri gaadi mein baith ja! |
| `ad_tiffin_02` | [happy] Tu bhi aaja! |
| `ad_tiffin_03` | [casual] Chal, gaadi mein! |
| `ad_combo_01` | [excited, fast] Tu bhi! Tu bhi! Tu bhi! |
| `ad_petrol_01` | [sniffs, delighted] Aahaa! Yeh petrol hai ya ganne ka juice? |
| `ad_petrol_02` | [relieved, casual] Achha hua petrol mil gaya. Varna main ganne ke juice se bhi kaam chala leta. |
| `ad_petrol_03` | [sly, whispering] Thoda petrol gaadi mein... aur thoda meri gaadi mein. |
| `ad_lowfuel_01` | [panicking] Arreee! Meri tanki khaali ho rahi hai! Ab main kya karoon! |
| `ad_lowfuel_02` | [plotting, pleased] Agar tanki khaali ho gayi, toh yeh saare tiffin main khud kha jaunga. |
| `ad_lowfuel_03` | [dismissive, yawning] Arre, abhi bahut petrol hai. |
| `ad_cow_01` | [confused] Arre, yeh kiski mausi hain? |
| `ad_cow_02` | [scandalised] Arre, kapde pehen lo behen ji! |
| `ad_cow_03` | [suddenly remembering] Mmmm... yaar, doodh bhi lena hai abhi. |
| `ad_bus_01` | [irritated, muttering] Chalana aata nahi hai, aur aa jaate hain road pe! |
| `ad_bus_02` | [shouting] Abeee! Dekh ke chalaaaa! |
| `ad_barrier_01` | [annoyed, disbelieving] Yeh kya mazaak hai? Beech road pe! |
| `ad_crash_01` | [relieved, brushing it off] Chalo, kam se kam iss baar police ne nahi pakda. |
| `ad_pothole_01` | [sarcastic, bouncing] Yeh development dekh ke toh meri rooh kaanp jaati hai. |
| `ad_puddle_01` | [sarcastic, spluttering] Yaar, kya development kar rahe ho, kasam se! |
| `ad_close_01` | [dramatic, filmy] Abhi ek gunaah aur ho jaata! |
| `ad_close_02` | [menacing, filmy villain] Aaj toh bach gaya tu, beta. |
| `ad_gate_01` | [mischievous] Aahaa... iske upar gaadi chadha doon? |
| `ad_deliver_01` | [fed up, tossing it over] Yeh pakdo, aur meri jaan chhodo! |
| `ad_over_crash_01` | [puzzled, then superstitious] Arre, yeh meri gaadi ruk kyun gayi? [pause] Lagta hai kisi ki nazar lag gayi. |
| `ad_over_fuel_01` | [long sigh, defeated] Ab dhakka dena padega, yaar. |

**Same driver, heavier Indian-English accent** for these two (add "strong Indian-English accent" to the voice prompt, or just exaggerate the "sarrr"):

| id | Line to paste |
|---|---|
| `ad_jump_01` | [smug, airborne] Aahaa! Light work! |
| `ad_jump_02` | [cheeky, sing-song] Redeem the codeee, sarrr! |

---

## 🎵 Voice 1 again: the driver singing (6 lines)

Use the same driver voice.

- If v3 speaks a line instead of singing it, change the first tag to `[singing softly]` or `[humming, then singing]`.
- A little off-key is perfect.

| id | Line to paste |
|---|---|
| `ad_sing_01` | [sings, dreamy, slightly off-key] Na brake hai, na meter hai... phir bhi tu sabse better hai! |
| `ad_sing_02` | [sings, romantic, dramatic] O meri peeli rani, teri chaal mastaani... tu petrol pee ke chale, main chai pee ke! |
| `ad_sing_03` | [sings, filmy, full of feeling] O meri auto, tu hi meri jaan... teen pahiyon pe chale mera armaan! |
| `ad_sing_04` | [sings, swaying] Gaddhe mein bhi tu, chhapaak mein bhi tu... har signal pe yaad aaye bas tu! |
| `ad_sing_05` | [sings, emotional, over the top] Duniya bole dhakka maar, main bolun pyaar... meri auto, tu hi mera parivaar! |
| `ad_sing_06` | [sings, building up, then honks] Chaand bhi dekhe, sooraj bhi dekhe... jab meri auto bole pom pom! |

---

## 👩 Voice 2: Customer aunty (1 line)

**Voice:** female, 40s–50s. A sharp, judgy aunty in a pink saree, unimpressed by everything.

| id | Line to paste |
|---|---|
| `ad_cust_01` | [bewildered, shouting after him] Ajeeb rickshaw wala hai! |

---

## ✍️ Still to write (the game is ready for these)

The ids continue from what's already there.

| Moment | What happens on screen | Next id |
|---|---|---|
| **New best score** | A green "New best!" sticker pops up on the score card, and his quote shows under it. | `ad_best_01` |
| **More of any moment above** | More lines for a moment means less repetition. The crash, pothole, puddle, gate, delivery, barrier and combo moments have only one line each. | `ad_crash_02`, `ad_pothole_02` … |
| **More customer shouts** | She shouts as he zooms through the delivery gate without stopping. | `ad_cust_02` |
