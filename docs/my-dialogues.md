# Our dialogues (written by us)

These are ready to paste into ElevenLabs (Eleven v3):

- The `[tags]` stay in English.
- Export MP3, mono, 32 kbps.
- Name each file after its id, for example `ad_start_01.mp3`.

## In the game

Auto Dash already uses these lines.

- Each line pops up in a speech bubble under the auto when its moment happens, so the jokes land even with sound off.
- The bubble sits under the auto so it never hides what's coming down the road.

**To add the voice clips:**

1. Export each line as an MP3 named after its id, for example `ad_start_01.mp3`.
2. Put the files in `games/auto-dash/voice/`.
3. Run `python3 tools/build.py` (the voice is already switched on).

Each line then plays its clip whenever the player has sound on. A missing clip just shows the bubble.

**To add or change a line:** edit the `LINES` list in `src/auto-dash.html`.

**How often he talks:** he's a character, not a commentator, so most moments pass in silence.
- He speaks about once every 10–15 seconds.
- Small moments need 12 seconds of quiet first. Crashes and the low-fuel warning need none.
- The same moment never speaks twice in a row.
- A moment with only one line waits twice as long before repeating.
- He never talks over himself, so a recorded line is never cut off. A delivery or the fuel warning that comes up while he's talking waits for him to finish; anything else, a crash included, passes in silence. The one exception: a crash cuts his song off mid-note.

The `QUIET` and `SAY` settings next to `LINES` control all this.

**Recorded:** all 76 lines are recorded and in `games/auto-dash/voice/`, and the voice is on (`VOICE_ON = true`).
The 34 lines that arrived with the recordings were typed up from the audio, so if a bubble doesn't match what he says, fix the text in `LINES`.

## Voices

| Character | Voice |
|---|---|
| **Auto driver** | 👨 Male, 35–45. A lazy, sleepy, carefree desi auto driver with a thick street accent. Nothing scares him and nothing excites him much. |
| **Customer aunty** | 👩 Female, 40s–50s. A sharp, judgy aunty in a pink saree, unimpressed by everything. |

---

# 🛺 AUTO DASH

### 1. Round starts (the player taps Play or Play again)

**`ad_start_01`** · 👨 Male, lazy carefree auto driver
> [stretching, cheerful] Chalo janaab, aaj ki mazdoori shuru karte hain!

**`ad_start_02`** · 👨 Male, lazy carefree auto driver
> [groggy, annoyed] Arre, already start kar diya? Mujhe theek se sone toh dete!

**`ad_start_03`** · 👨 Male, lazy carefree auto driver
> [casual] Abe yaar, aaj phir brake fail ho gaya. [sighs] Chalo, koi nahi.

**`ad_start_04`** · 👨 Male, lazy carefree auto driver
> [cheeky, determined] Aaj toh pakka accident karke hi maanunga main!

**`ad_start_05`** · 👨 Male, lazy carefree auto driver
> [yawning] Yaar, bina chai piye rickshaw chalana achha nahi lagta.

### 2. Picks up a tiffin (happens every few seconds, so keep it short)

**`ad_tiffin_01`** · 👨 Male, lazy carefree auto driver
> [cheerful] Aaja, meri gaadi mein baith ja!

**`ad_tiffin_02`** · 👨 Male, lazy carefree auto driver
> [happy] Tu bhi aaja!

**`ad_tiffin_03`** · 👨 Male, lazy carefree auto driver
> [casual] Chal, gaadi mein!

### 3. Tiffin combo (3 or more in a row)

**`ad_combo_01`** · 👨 Male, lazy carefree auto driver
> [excited, fast] Tu bhi! Tu bhi! Tu bhi!

**`ad_combo_02`** · 👨 Male, lazy carefree auto driver
> Ek, do, teen... arre sab aa jao, jagah bahut hai!

**`ad_combo_03`** · 👨 Male, lazy carefree auto driver
> Aaj toh bumper kamaai hai! Chalo chalo chalo!

**`ad_combo_04`** · 👨 Male, lazy carefree auto driver
> Yeh auto hai ya railway ka general dabba?

### 4. Grabs petrol (the tank fills up)

**`ad_petrol_01`** · 👨 Male, lazy carefree auto driver
> [sniffs, delighted] Aahaa! Yeh petrol hai ya ganne ka juice?

**`ad_petrol_02`** · 👨 Male, lazy carefree auto driver
> [relieved, casual] Achha hua petrol mil gaya. Varna main ganne ke juice se bhi kaam chala leta.

**`ad_petrol_03`** · 👨 Male, lazy carefree auto driver
> [sly, whispering] Thoda petrol gaadi mein... aur thoda meri gaadi mein.

### 5. Fuel running low (warning, plays once)

**`ad_lowfuel_01`** · 👨 Male, lazy carefree auto driver
> [panicking] Arreee! Meri tanki khaali ho rahi hai! Ab main kya karoon!

**`ad_lowfuel_02`** · 👨 Male, lazy carefree auto driver
> [plotting, pleased] Agar tanki khaali ho gayi, toh yeh saare tiffin main khud kha jaunga.

**`ad_lowfuel_03`** · 👨 Male, lazy carefree auto driver
> [dismissive, yawning] Arre, abhi bahut petrol hai.

### 6. Cow walks into the road from the side (he honks; plays as she steps in)

**`ad_cow_01`** · 👨 Male, lazy carefree auto driver
> [confused] Arre, yeh kiski mausi hain?

**`ad_cow_02`** · 👨 Male, lazy carefree auto driver
> [scandalised] Arre, kapde pehen lo behen ji!

**`ad_cow_03`** · 👨 Male, lazy carefree auto driver
> [suddenly remembering] Mmmm... yaar, doodh bhi lena hai abhi.

### 7. Slow bus ahead in his lane (he's catching up on it fast)

**`ad_bus_01`** · 👨 Male, lazy carefree auto driver
> [irritated, muttering] Chalana aata nahi hai, aur aa jaate hain road pe!

**`ad_bus_02`** · 👨 Male, lazy carefree auto driver
> [shouting] Abeee! Dekh ke chalaaaa!

**`ad_bus_03`** · 👨 Male, lazy carefree auto driver
> Arre bhai, side de! Bus hai toh kya, road tere baap ki hai?

### 8. Crash, loses a life

**`ad_crash_01`** · 👨 Male, lazy carefree auto driver
> [relieved, brushing it off] Chalo, kam se kam iss baar police ne nahi pakda.

**`ad_crash_02`** · 👨 Male, lazy carefree auto driver
> Arre kuch nahi hua, bas thodi si duniya ghoom rahi hai.

**`ad_crash_03`** · 👨 Male, lazy carefree auto driver
> Koi baat nahi, gaadi pe pehle se itne dent hain. Ek aur sahi!

**`ad_crash_04`** · 👨 Male, lazy carefree auto driver
> Aah! Meri kamar! Chalo, gaadi toh theek hai.

### 9. Pothole (bump, auto hops, loses a little petrol; no life lost)

**`ad_pothole_01`** · 👨 Male, lazy carefree auto driver
> [sarcastic, bouncing] Yeh development dekh ke toh meri rooh kaanp jaati hai.

**`ad_pothole_02`** · 👨 Male, lazy carefree auto driver
> Yeh sadak hai ya oont ki sawaari?

**`ad_pothole_03`** · 👨 Male, lazy carefree auto driver
> Chaand pe jaane ki kya zaroorat? Chaand ki zameen toh yahin hai!

**`ad_pothole_04`** · 👨 Male, lazy carefree auto driver
> Haaye, meri ek-ek haddi bol rahi hai... development, development!

### 10. Puddle (splash, auto spins a little, loses a little petrol)

**`ad_puddle_01`** · 👨 Male, lazy carefree auto driver
> [sarcastic, spluttering] Yaar, kya development kar rahe ho, kasam se!

**`ad_puddle_02`** · 👨 Male, lazy carefree auto driver
> Chhee! Munh mein chala gaya! Yeh paani hai ya nagar nigam ka sharbat?

**`ad_puddle_03`** · 👨 Male, lazy carefree auto driver
> Chalo, aaj nahaane ka jhanjhat khatam.

**`ad_puddle_04`** · 👨 Male, lazy carefree auto driver
> Smart city hai bhai, swimming pool bhi free mein!

### 11. Jump (airborne for about a second)

**`ad_jump_01`** · 👨 Male, lazy carefree auto driver, heavy Indian-English accent
> [smug, airborne] Aahaa! Light work!

**`ad_jump_02`** · 👨 Male, lazy carefree auto driver, heavy Indian-English accent
> [cheeky, sing-song] Redeem the codeee, sarrr!

### 12. Near miss (whooshes past by centimetres)

**`ad_close_01`** · 👨 Male, lazy carefree auto driver
> [dramatic, filmy] Abhi ek gunaah aur ho jaata!

**`ad_close_02`** · 👨 Male, lazy carefree auto driver
> [menacing, filmy villain] Aaj toh bach gaya tu, beta.

### 13. Delivery gate comes into view (marigold gate across the road, customer waving on the right)

**`ad_gate_01`** · 👨 Male, lazy carefree auto driver
> [mischievous] Aahaa... iske upar gaadi chadha doon?

**`ad_gate_02`** · 👨 Male, lazy carefree auto driver
> Lagta hai yahi ghar hai. Ya shaayad agla waala... koi nahi, yahi sahi.

**`ad_gate_03`** · 👨 Male, lazy carefree auto driver
> Brake toh hai nahi, toh rukne ka sawaal hi nahi uthta.

**`ad_gate_04`** · 👨 Male, lazy carefree auto driver
> Aunty ji, tiffin pakdo! Main rukne waala nahi hoon.

### 14. Delivered (zooms through the gate without stopping, tiffins tossed to the customer)

**`ad_deliver_01`** · 👨 Male, lazy carefree auto driver
> [fed up, tossing it over] Yeh pakdo, aur meri jaan chhodo!

**`ad_deliver_02`** · 👨 Male, lazy carefree auto driver
> Lo, garma garam khaana! Waise ab tak thanda ho gaya hoga.

**`ad_deliver_03`** · 👨 Male, lazy carefree auto driver
> Catch! Arre waah, kya catch hai aunty!

**`ad_deliver_04`** · 👨 Male, lazy carefree auto driver
> Tip online bhej dena, number wahi hai.

**`ad_deliver_05`** · 👨 Male, lazy carefree auto driver
> Dabba pahunch gaya. Ab daal giri hai toh meri galti nahi hai.

### 14b. Customer shouts after him as he zooms past (pink bubble)

**`ad_cust_01`** · 👩 Female, judgy aunty (customer)
> [bewildered, shouting after him] Ajeeb rickshaw wala hai!

**`ad_cust_02`** · 👩 Female, judgy aunty (customer)
> Arre ruko, chhutta toh le ja!

**`ad_cust_03`** · 👩 Female, judgy aunty (customer)
> Saari daal gira di! Ek star doongi, ek star!

**`ad_cust_04`** · 👩 Female, judgy aunty (customer)
> Haaye! Mere gamle pe chadha diya!

**`ad_cust_05`** · 👩 Female, judgy aunty (customer)
> Tumhari mummy ko phone karoongi main!

**`ad_cust_06`** · 👩 Female, judgy aunty (customer)
> Sharma ji ka beta hota toh ruk ke deta!

### 15. Road barrier ahead in his lane (he can jump it or swerve)

**`ad_barrier_01`** · 👨 Male, lazy carefree auto driver
> [annoyed, disbelieving] Yeh kya mazaak hai? Beech road pe!

**`ad_barrier_02`** · 👨 Male, lazy carefree auto driver
> Kaun rakh gaya yeh yahan? Kal tak toh nahi tha!

**`ad_barrier_03`** · 👨 Male, lazy carefree auto driver
> Waah! Ab road pe deewar bhi bana do. Poori Great Wall bana do!

**`ad_barrier_04`** · 👨 Male, lazy carefree auto driver
> Har saal naya kaam, har saal naya khamba!

### 16. Round over: out of lives (third crash; shows on the score card)

**`ad_over_crash_01`** · 👨 Male, lazy carefree auto driver
> [puzzled, then superstitious] Arre, yeh meri gaadi ruk kyun gayi? [pause] Lagta hai kisi ki nazar lag gayi.

**`ad_over_crash_02`** · 👨 Male, lazy carefree auto driver
> Zindagi bhi auto jaisi hai yaar, kabhi bhi ruk jaati hai.

**`ad_over_crash_03`** · 👨 Male, lazy carefree auto driver
> Chalo, achha hua. Waise bhi neend aa rahi thi.

### 17. Round over: out of petrol (shows on the score card)

**`ad_over_fuel_01`** · 👨 Male, lazy carefree auto driver
> [long sigh, defeated] Ab dhakka dena padega, yaar.

**`ad_over_fuel_02`** · 👨 Male, lazy carefree auto driver
> Koi hai? Bhaiya, zara dhakka laga do, chai pilaunga!

**`ad_over_fuel_03`** · 👨 Male, lazy carefree auto driver
> Petrol bhi khatam, ganne ka juice bhi khatam. Aaj ka din hi kharaab hai.

### 18. Round over with a new best score (shows on the score card under the green "New best!" sticker)

**`ad_best_01`** · 👨 Male, lazy carefree auto driver
> Dekha? Bina chai piye bhi record tod diya!

**`ad_best_02`** · 👨 Male, lazy carefree auto driver
> Record-vecord sab theek hai. Ab do ghante so jaata hoon.

**`ad_best_03`** · 👨 Male, lazy carefree auto driver
> Aaj maa hoti toh kitna khush hoti... meter bhi chalta hota toh!

**`ad_best_04`** · 👨 Male, lazy carefree auto driver
> Arre, itna toh main neend mein bhi kar leta hoon.

**`ad_best_05`** · 👨 Male, lazy carefree auto driver
> Isko frame karwa ke rickshaw ke peeche chipka doonga!

### 🎵 Driver sings to his auto (after 20–30 seconds without crashing; a crash cuts him off)

These are original lyrics in a 90s filmy love-song style. He sings to his auto as if it's his heroine.

Tips for ElevenLabs:
- Start each line with `[sings]`.
- If v3 speaks it flat instead of singing, try `[singing softly]` or `[humming, then singing]`.
- Slightly off-key is fine. He's an auto driver, not Kishore Kumar.

**`ad_sing_01`** · 👨 Male, lazy carefree auto driver
> [sings, dreamy, slightly off-key] Na brake hai, na meter hai... phir bhi tu sabse better hai!

**`ad_sing_02`** · 👨 Male, lazy carefree auto driver
> [sings, romantic, dramatic] O meri peeli rani, teri chaal mastaani... tu petrol pee ke chale, main chai pee ke!

**`ad_sing_03`** · 👨 Male, lazy carefree auto driver
> [sings, filmy, full of feeling] O meri auto, tu hi meri jaan... teen pahiyon pe chale mera armaan!

**`ad_sing_04`** · 👨 Male, lazy carefree auto driver
> [sings, swaying] Gaddhe mein bhi tu, chhapaak mein bhi tu... har signal pe yaad aaye bas tu!

**`ad_sing_05`** · 👨 Male, lazy carefree auto driver
> [sings, emotional, over the top] Duniya bole dhakka maar, main bolun pyaar... meri auto, tu hi mera parivaar!

**`ad_sing_06`** · 👨 Male, lazy carefree auto driver
> [sings, building up, then honks] Chaand bhi dekhe, sooraj bhi dekhe... jab meri auto bole pom pom!
