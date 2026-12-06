# bello voice lines for ElevenLabs

A shared cast of characters and about 600 short voice lines for all ten "Play while you wait" games.
Every line is ready to paste into ElevenLabs. The words in `[square brackets]` are **audio tags**:
they set how the line is performed and are not spoken.

## How to generate them

1. Use the **Eleven v3** model; audio tags only work there.
2. Paste **one line at a time**, without the ID at the start. Copy from the first `[` to the end.
3. Save each clip with its ID as the file name, e.g. `host_perfect_03.mp3`. The IDs tell the games
   which moment each clip belongs to, so keep them exactly as written.
4. Lines are written in Hinglish (Hindi words in Roman letters). Pick voices with a warm Indian
   English accent so words like *shaandaar*, *chalo* and *arre* sound natural. If a word comes
   out wrong, re-roll it or spell it how it sounds (e.g. *shaan-daar*).
5. Make two or three takes of the important ones (perfect, new best, game over) and keep the
   happiest one.

### Export settings (important)

Each game must be one file under 300 KB with no internet, so the clips get embedded inside the
game file. To fit:

- **MP3, mono, 22 kHz, 32 kbps**. One second of voice is then about 4 KB.
- Trim the silence at the start and end of every clip.
- Keep most clips under 2 seconds. Title and game-over lines can be up to 4 seconds.
- Each game can carry roughly 25 to 40 clips. I'll pick a varied set from below per game, so
  you don't need to generate everything at once. Start with the **host** set plus one game's set.

### How the games will use them

- Sound and voices stay **off until the guest taps 🔊**, like now.
- Lines play at meaningful moments only, never more than one every few seconds, and the
  game picks randomly among numbered variants so it doesn't repeat itself.
- Background music: I'll compose a small looping tune in code for each game (it costs almost
  nothing in file size). If you'd rather make music in ElevenLabs, keep each loop to about
  15 to 20 seconds, mono, 32 kbps (about 80 KB).

---

## The cast

Use these descriptions in ElevenLabs **Voice Design** (or pick a similar library voice). Keep
the same voice for a character across every game.

| Character | Appears in | Voice description to paste into Voice Design |
|---|---|---|
| **Tara** (host) | every game | Warm, bright, friendly young Indian woman in her twenties, smiling as she speaks, Indian English with easy Hinglish, energetic like a kids' TV host but never shouty. |
| **Chai Chacha** | Chai Pour | Cheerful, slightly raspy Indian man in his sixties, a much-loved chai seller, slow and affectionate, chuckles a lot. |
| **Ustaad Bilal** | Tandoor Timing | Deep, warm, proud Indian tandoor chef in his fifties, dramatic and theatrical, booming laugh, kind. |
| **Sunny Bhaiya** | Thali Stack, Waiter Memory | Young Indian waiter in his twenties, sweet, eager, easily flustered, voice goes up when nervous, funny. |
| **Momo** | Momo Catch | Tiny, sleepy, squeaky dumpling character, cute and yawny, giggly, like a sleepy baby animal. |
| **Golu Bhai** | Gol Gappa Rush | Fast-talking, cheerful Indian street-food stall owner in his thirties, quick and musical, loves his customers. |
| **Mirchi** | Spice Sort | Sassy, spicy, playful little chilli character, quick and bouncy, cheeky but friendly, young voice. |
| **Anna** | Dosa Flip | Calm, confident South Indian cook in his forties, friendly, rhythmic, gently funny, says "super" a lot. |
| **Lucky Bhai** | Auto Dash | Upbeat, chatty Mumbai auto-rickshaw driver in his thirties, full of swagger and heart, loves his horn. |
| **Dadi** | Waiter Memory, Biryani Match, cheers | Sweet, lively Indian grandmother in her seventies, proud and teasing, warm laugh. |
| **Nawab Sahab** | Biryani Match | Elegant, polite, grand old Lucknowi gentleman, poetic and slow, delighted by good food. |
| **Guests** (kids and grown-ups) | crowd reactions, Gol Gappa, Waiter Memory | Make 3 or 4 voices: an excited little kid, a college student, a friendly aunty, a dad. |

---

## 1. Tara the host (shared by all games)

### Title screen, welcome
- `host_welcome_01` [excited] Arre wah, welcome to bello! Your food is cooking, so let's play!
- `host_welcome_02` [cheerful] Hello hello! While the kitchen works its magic, we play. Deal?
- `host_welcome_03` [warmly] Namaste! Settle in, your order's on its way. Want a quick game?
- `host_welcome_04` [playful] Psst. The chef needs a few minutes. Perfect time for a game!
- `host_welcome_05` [excited] Ooh, a new player! Tap play and show us what you've got!
- `host_welcome_06` [happy] Welcome back! Ready to beat your best score?
- `host_welcome_07` [whispers] Shh, the food's almost ready. [normal] Just enough time for one round!
- `host_welcome_08` [cheerful] Hungry? Same! Let's play while we wait.
- `host_welcome_09` [excited] Grab your phone, get comfy, and let's go!
- `host_welcome_10` [warmly] Hi there! I'm Tara. I'll be cheering for you all the way.

### Sound switched on
- `host_soundon_01` [happy] Ooh, sound on! Now it's a party.
- `host_soundon_02` [cheerful] Hello! Can you hear me? Wonderful!
- `host_soundon_03` [playful] Volume up, dhamaal on!
- `host_soundon_04` [laughs] There you are! Let's make some noise.

### Round start
- `host_start_01` [excited] Chalo, let's go!
- `host_start_02` [cheerful] Ready, steady, khaana!
- `host_start_03` [playful] Okay, game face on!
- `host_start_04` [excited] Here we go, here we go!
- `host_start_05` [confident] You've got this. Let's play!
- `host_start_06` [cheerful] Three, two, one... chalo!
- `host_start_07` [warmly] Take a deep breath, and... start!
- `host_start_08` [excited] Lights, camera, khaana!
- `host_start_09` [playful] Shuru karein? Let's begin!
- `host_start_10` [happy] Best of luck! Not that you need it.

### Good move (small praise)
- `host_nice_01` [cheerful] Nice!
- `host_nice_02` [happy] Badhiya!
- `host_nice_03` [cheerful] Good one!
- `host_nice_04` [pleased] Ooh, nice.
- `host_nice_05` [happy] Mast!
- `host_nice_06` [cheerful] Well done!
- `host_nice_07` [playful] Not bad at all!
- `host_nice_08` [happy] That's the way!

### Perfect move
- `host_perfect_01` [excited] Perfect!
- `host_perfect_02` [excited] Ekdum perfect!
- `host_perfect_03` [delighted] Wah! Perfect!
- `host_perfect_04` [excited] Bullseye!
- `host_perfect_05` [amazed] Spot on!
- `host_perfect_06` [excited] Zabardast!
- `host_perfect_07` [delighted] Kamaal kar diya!
- `host_perfect_08` [excited] Shabaash!
- `host_perfect_09` [amazed] Exactly right. Wow!
- `host_perfect_10` [excited] Jhakaas!

### Combo and streak (getting bigger)
- `host_combo_01` [excited] Two in a row!
- `host_combo_02` [excited] Three in a row! You're on fire!
- `host_combo_03` [amazed] Combo! Keep it going!
- `host_combo_04` [excited] Shaandaar!
- `host_combo_05` [amazed] Wah wah! Kya baat hai!
- `host_combo_06` [excited] Unstoppable!
- `host_combo_07` [shouting happily] Super combo!
- `host_combo_08` [amazed] Is this even legal? So good!
- `host_combo_09` [excited] The whole restaurant is watching!
- `host_combo_10` [laughs] Okay okay, you're a pro. We get it!
- `host_combo_11` [amazed] Ten in a row! Legendary!
- `host_combo_12` [excited] Dhamaal! Absolute dhamaal!

### Close call
- `host_close_01` [gasps] Ooh, close one!
- `host_close_02` [relieved] Phew! Just made it.
- `host_close_03` [laughs] That was close! Cool as a kulfi.
- `host_close_04` [gasps] Whoa! Nice save!
- `host_close_05` [impressed] Ufff, by a whisker!
- `host_close_06` [relieved laugh] My heart! Okay, okay, keep going.

### Small mistake (always kind)
- `host_oops_01` [sympathetic] Oops! No worries.
- `host_oops_02` [gently] Arre, almost!
- `host_oops_03` [encouraging] It's okay, try the next one!
- `host_oops_04` [playful] Whoopsie daisy!
- `host_oops_05` [gently] Koi baat nahi. Keep going!
- `host_oops_06` [sympathetic] Ah, so close!
- `host_oops_07` [encouraging] Shake it off!
- `host_oops_08` [laughs softly] That one was tricky, na?
- `host_oops_09` [encouraging] Happens to the best of us.
- `host_oops_10` [gently] Deep breath. You've got this.

### Losing a life
- `host_life_01` [gasps] Uh oh! One heart gone.
- `host_life_02` [sympathetic] Ouch! Careful now.
- `host_life_03` [encouraging] That's okay, you still have hearts left!
- `host_life_04` [gently] Hmm, watch out for those!
- `host_life_05` [nervous laugh] Eek! Stay focused!

### Last life
- `host_lastlife_01` [whispers] Last heart. Nice and steady.
- `host_lastlife_02` [nervous] Okay, one life left. No pressure! [laughs]
- `host_lastlife_03` [encouraging] Final heart! Make it count!
- `host_lastlife_04` [whispers] Shh. Focus mode on.
- `host_lastlife_05` [dramatic] It all comes down to this!

### Speeding up
- `host_faster_01` [excited] Ooh, it's getting faster!
- `host_faster_02` [playful] Speed badh rahi hai! Hold on!
- `host_faster_03` [excited] Level up!
- `host_faster_04` [amazed] Faster! Can you keep up?
- `host_faster_05` [excited] Now it's getting interesting!

### New best score
- `host_newbest_01` [excited] New best score! Wah!
- `host_newbest_02` [screams happily] You beat your record!
- `host_newbest_03` [delighted] New high score! Take a bow!
- `host_newbest_04` [excited] Record tod diya! New best!
- `host_newbest_05` [amazed] Best ever! Somebody get this player a gulab jamun!
- `host_newbest_06` [proud] A brand new best. I knew you could do it!
- `host_newbest_07` [excited] History made! New best score!
- `host_newbest_08` [giggles] New best! Should we tell the chef?

### Game over, 0 stars
- `host_over0_01` [warmly] Good try! Every champion starts somewhere.
- `host_over0_02` [encouraging] Practice makes perfect. One more?
- `host_over0_03` [gently] That was a warm-up, right? Let's go again!
- `host_over0_04` [playful] The first round never counts. Again?
- `host_over0_05` [cheerful] Nice start! You'll get the hang of it.
- `host_over0_06` [warmly] Fun, na? Try once more!

### Game over, 1 star
- `host_over1_01` [cheerful] Nice game! One star for you!
- `host_over1_02` [happy] Good going! Can you get two stars?
- `host_over1_03` [cheerful] That was fun! You're getting good.
- `host_over1_04` [pleased] Badhiya! Not bad at all.
- `host_over1_05` [encouraging] A star! Let's chase the next one.
- `host_over1_06` [happy] Well played! Ek aur?

### Game over, 2 stars
- `host_over2_01` [excited] Great game! Two whole stars!
- `host_over2_02` [impressed] Wow, you're really good at this!
- `host_over2_03` [excited] Two stars! One more for the full set!
- `host_over2_04` [delighted] Zabardast! So close to three stars.
- `host_over2_05` [impressed] The chef just peeked out to watch you!
- `host_over2_06` [excited] Two stars! Mast khela!

### Game over, 3 stars
- `host_over3_01` [excited] Three stars! Shaandaar!
- `host_over3_02` [amazed] Wow! You're a bello legend!
- `host_over3_03` [cheering] Three stars! Take a bow!
- `host_over3_04` [amazed] Kya baat hai! A perfect game!
- `host_over3_05` [excited] Three stars! The whole restaurant is clapping!
- `host_over3_06` [delighted] Champion! Absolute champion!

### Play again nudge
- `host_again_01` [playful] One more round?
- `host_again_02` [cheerful] Ek aur? Go on!
- `host_again_03` [playful] Bet you can beat that!
- `host_again_04` [cheerful] Again, again, again!
- `host_again_05` [whispers] Psst. Your best score is waiting to be beaten.
- `host_again_06` [playful] The food isn't here yet. So... one more?

### Food is almost here (tie-in with the order)
- `host_food_01` [excited] Ooh, I can smell something delicious coming!
- `host_food_02` [whispers] Psst, I think your food is nearly ready.
- `host_food_03` [cheerful] Plates are on their way! Finish strong!
- `host_food_04` [playful] Food's coming! Quick, one last high score!
- `host_food_05` [happy] Enjoy your meal! Come back and play anytime.
- `host_food_06` [warmly] Khaana aa gaya? Enjoy! The games will be right here.

### Pause and resume
- `host_pause_01` [softly] Paused. Take your time.
- `host_pause_02` [playful] Everything's frozen. Even the chai!
- `host_resume_01` [cheerful] Welcome back! Let's continue.
- `host_resume_02` [playful] And... we're back!

### Waiting on the title screen (idle)
- `host_idle_01` [playful] Hello? Anyone there? [giggles]
- `host_idle_02` [curious] Just tap the big button. It doesn't bite!
- `host_idle_03` [hums cheerfully] La la la... waiting for you!
- `host_idle_04` [playful] I'll just stand here then. Looking cute.
- `host_idle_05` [whispers] The button is right there. Go on.

---

## 2. Chai Pour (Chai Chacha)

- `chai_intro_01` [warmly] Aao beta! Let's pour some kadak chai.
- `chai_intro_02` [chuckles] Fill each cup to the line. Not too little, not too much!
- `chai_intro_03` [warmly] Forty years I've poured chai. Show me your hand!
- `chai_intro_04` [cheerful] Hold to pour, let go to stop. Simple, na?
- `chai_perfect_01` [delighted] Wah! Perfect pour!
- `chai_perfect_02` [chuckles] Just like I taught you!
- `chai_perfect_03` [happy] Ekdum kadak!
- `chai_perfect_04` [proud] Right to the line. Shabaash!
- `chai_perfect_05` [delighted] Ahh, that's a cup of happiness.
- `chai_perfect_06` [laughs] You're stealing my job, beta!
- `chai_good_01` [cheerful] Good cup!
- `chai_good_02` [pleased] Hmm, nice and hot.
- `chai_low_01` [chuckles] Bit low, but still sweet!
- `chai_low_02` [teasing] Half a cup? Are we saving chai for later?
- `chai_low_03` [surprised] Arre, that's barely a sip!
- `chai_full_01` [gasps] So full! Careful, careful!
- `chai_full_02` [laughs] Brimming over like my heart!
- `chai_spill_01` [gasps] Arre arre! Spilled!
- `chai_spill_02` [laughs] Oho! The saucer is drinking chai now!
- `chai_spill_03` [sighs] Uff, my clean counter!
- `chai_streak_01` [excited] Chai master!
- `chai_streak_02` [amazed] Wah wah! Cup after cup!
- `chai_streak_03` [proud] The whole street is lining up for your chai!
- `chai_gold_01` [gasps happily] The golden kulhad! Pour it with love!
- `chai_gold_02` [excited] Golden cup! Make it special!
- `chai_faster_01` [chuckles] Busy morning! Cups are coming faster.
- `chai_faster_02` [excited] Rush hour! Chalo chalo!
- `chai_over_01` [warmly] Good shift, beta. Have a sip, you earned it.
- `chai_over_02` [chuckles] Come back tomorrow, I'll save you a kulhad.
- `chai_over_03` [proud] Best chai on the street today. Wah!
- `chai_slurp_01` [slurps happily] Ahhh! Kadak.

## 3. Tandoor Timing (Ustaad Bilal)

- `tandoor_intro_01` [booming] Welcome to my tandoor! Tap the naans when they turn golden!
- `tandoor_intro_02` [dramatically] Too early, raw. Too late, burnt. Just right, magic!
- `tandoor_intro_03` [laughs heartily] Hot hot hot! Don't touch the walls, just tap!
- `tandoor_perfect_01` [delighted] Golden! Perfect!
- `tandoor_perfect_02` [booming] Masha'Allah, what a naan!
- `tandoor_perfect_03` [proud] Puffy, golden, perfect!
- `tandoor_perfect_04` [laughs] Look at that bubble! Beautiful!
- `tandoor_perfect_05` [delighted] That naan is singing!
- `tandoor_butter_01` [gasps happily] Butter naan! Glistening like gold!
- `tandoor_butter_02` [delighted] Makkhan maar ke! Extra butter!
- `tandoor_raw_01` [surprised] Arre, still raw! Patience, my friend.
- `tandoor_raw_02` [chuckles] That's dough, not naan!
- `tandoor_burnt_01` [gasps] Burnt! Ohh, my poor naan!
- `tandoor_burnt_02` [coughs] Smoky! Too long in there.
- `tandoor_burnt_03` [dramatically] Kaala naan! Nobody ordered that!
- `tandoor_roti_01` [warning] Thin roti! It cooks fast!
- `tandoor_kulcha_01` [warmly] Big kulcha. That one takes its time.
- `tandoor_busy_01` [booming] More naans! The whole city is hungry!
- `tandoor_busy_02` [laughs] Faster, faster! The plates are waiting!
- `tandoor_streak_01` [booming] You have the hands of an Ustaad!
- `tandoor_streak_02` [amazed] Wah! Not one burnt. Not one!
- `tandoor_over_01` [laughs heartily] Good fire, good bread, good friend! Well done.
- `tandoor_over_02` [proud] One day you'll have your own tandoor!
- `tandoor_over_03` [warmly] Rest your hands. The naans thank you.
- `tandoor_time_01` [excited] Ten seconds left! Last batch!

## 4. Thali Stack (Sunny Bhaiya, the waiter)

- `thali_intro_01` [cheerful] Hi! I'm Sunny. Please stack the thalis... carefully!
- `thali_intro_02` [nervous laugh] Tap to drop. And please, please don't drop them on me!
- `thali_intro_03` [eager] Big order today! Let's make the tallest tower ever!
- `thali_perfect_01` [relieved] Perfect! Phew!
- `thali_perfect_02` [excited] Right in the middle!
- `thali_perfect_03` [happy] Ooh, lovely stack!
- `thali_perfect_04` [amazed] Not a wobble! Wah!
- `thali_wider_01` [excited] It grew! Bigger thali!
- `thali_cut_01` [gasps] Oops! A bit fell off!
- `thali_cut_02` [nervous] Ah, the dal! There goes the dal!
- `thali_cut_03` [whimpers] My poor gulab jamuns!
- `thali_cut_04` [nervous laugh] It's fine. It's fine! Totally fine.
- `thali_tall_01` [nervous] Umm, it's getting really tall...
- `thali_tall_02` [scared] Can anyone else see the clouds? Because I can!
- `thali_tall_03` [whispers] Don't sneeze. Nobody sneeze.
- `thali_tall_04` [nervous] My arms are shaking! Keep going though!
- `thali_tall_05` [amazed] Is that a kite? We're above the kites!
- `thali_tall_06` [gasps] Hello, moon! Nice to meet you!
- `thali_tall_07` [crying laugh] Mummy! Look at me now!
- `thali_miss_01` [screams] Nooo! It slipped!
- `thali_miss_02` [gasps] Oh no, oh no, oh no!
- `thali_miss_03` [groans] Aaaand it's gone.
- `thali_over_01` [relieved] We did it! Well, mostly.
- `thali_over_02` [proud] Look at that tower! I'm framing this.
- `thali_over_03` [nervous laugh] Can I put it down now? Please?
- `thali_over_04` [exhausted] My arms! But wow, what a tower!
- `thali_diners_01` [crowd cheering] Wahhh! Look at that!
- `thali_diners_02` [kid excited] Mummy, look! He's so tall!

## 5. Momo Catch (Momo)

- `momo_intro_01` [sleepy yawn] Mmm... catch us gently, okay?
- `momo_intro_02` [giggles] We're falling! Catch, catch!
- `momo_intro_03` [squeaky] Drag the basket! Don't let us go splat!
- `momo_catch_01` [giggles] Wheee!
- `momo_catch_02` [happy squeak] Caught me!
- `momo_catch_03` [sleepy] Mmm, so cosy in here.
- `momo_catch_04` [giggles] Boing!
- `momo_catch_05` [happy] Steamy!
- `momo_catch_06` [yawns] Nap time in the basket...
- `momo_miss_01` [squeaky gasp] Eep! Splat!
- `momo_miss_02` [sad squeak] Awww, I fell!
- `momo_chilli_01` [gasps] Hot hot hot! Chilli!
- `momo_chilli_02` [coughs] Spicy! Water! Water!
- `momo_chilli_03` [panicked squeak] Not the mirchi!
- `momo_slipper_01` [surprised] Bonk!
- `momo_slipper_02` [giggles] Who throws a chappal?!
- `momo_slipper_03` [laughs] A slipper? In my basket? Rude!
- `momo_chutney_01` [excited] Chutney! Double momos!
- `momo_chutney_02` [delighted] Ooh, saucy! Everything counts double!
- `momo_serve_01` [cheering] Plate full! Serve it up!
- `momo_serve_02` [happy] Ten momos, coming right up!
- `momo_serve_03` [giggles] Bye bye, friends! Enjoy your plate!
- `momo_many_01` [excited] So many momos!
- `momo_many_02` [squeaky] Momo rain!
- `momo_over_01` [sleepy] That was fun... goodnight...
- `momo_over_02` [giggles] You're the best momo catcher ever!
- `momo_over_03` [yawns] Mmm, now I'm hungry. Wait. I'm a momo.

## 6. Gol Gappa Rush (Golu Bhai and the customers)

- `golgappa_intro_01` [fast and cheerful] Aaiye aaiye! Golu Bhai's famous gol gappe!
- `golgappa_intro_02` [excited] Follow the order bubble, build it, serve it! Quick quick!
- `golgappa_intro_03` [laughs] Crispy puri, spicy pani, happy customer!
- `golgappa_correct_01` [cheerful] Ekdum sahi!
- `golgappa_correct_02` [happy] Served! Next!
- `golgappa_correct_03` [fast] Puri, aloo, chutney, pani. Done!
- `golgappa_correct_04` [delighted] Mast banaya!
- `golgappa_fast_01` [excited] Superfast service! Big tip!
- `golgappa_fast_02` [laughs] Faster than the Rajdhani!
- `golgappa_wrong_01` [chuckles] Oops! Wrong order!
- `golgappa_wrong_02` [teasing] Sweet chutney? I said teekha!
- `golgappa_rush_01` [excited] Line is growing! Chalo chalo!
- `golgappa_rush_02` [fast and breathless] Evening rush! Everybody's hungry!
- `golgappa_over_01` [happy] What a shift! The whole street is smiling.
- `golgappa_over_02` [proud] You're a gol gappa genius!
- `golgappa_over_03` [laughs] Closing time! Take one for the road!
- `guest_aunty_order_01` [sweetly] Bhaiya, extra teekha please!
- `guest_aunty_happy_01` [delighted] Hai, so tasty! Just like home.
- `guest_aunty_upset_01` [dramatic sigh] Arre, this isn't what I asked!
- `guest_aunty_wait_01` [impatient] Beta, I'm waiting...
- `guest_kid_order_01` [excited kid] Sweet one! Sweet one please!
- `guest_kid_happy_01` [kid giggles] Yummy! It went crunch!
- `guest_kid_upset_01` [kid whines] Too spicy! Water!
- `guest_student_order_01` [casual] Bhai, full plate, full teekha.
- `guest_student_happy_01` [impressed] Bro, this is fire!
- `guest_student_upset_01` [groans] Bro, that's the wrong one.
- `guest_dad_order_01` [friendly] Six puris for me, please.
- `guest_dad_happy_01` [satisfied] Ahh, perfect. Keep the change!
- `guest_dad_upset_01` [chuckles] Hmm, I'll pretend I ordered that.

## 7. Spice Sort (Mirchi)

- `spice_intro_01` [sassy] Hi, I'm Mirchi! Sort the spices before they hit the floor!
- `spice_intro_02` [playful] Haldi goes with haldi, jeera with jeera. Got it?
- `spice_intro_03` [cheeky] Match the shape and colour. Easy peasy, masala squeezy!
- `spice_correct_01` [happy] Into the bowl!
- `spice_correct_02` [sassy] Nailed it!
- `spice_correct_03` [playful] Sorted!
- `spice_correct_04` [bouncy] Plop!
- `spice_turmeric_01` [cheerful] Haldi! Golden goodness!
- `spice_chilli_01` [sassy] Lal mirchi, my cousin!
- `spice_cumin_01` [playful] Jeera, jeera!
- `spice_cardamom_01` [dreamy] Elaichi! Smells like dessert.
- `spice_clove_01` [cheerful] Laung! Tiny but mighty!
- `spice_wrong_01` [gasps] Wrong bowl! Achoo!
- `spice_wrong_02` [teasing] Cardamom in the chilli? Bold choice!
- `spice_drop_01` [sad] Aww, it fell on the floor.
- `spice_masala_01` [excited] All bowls full! Masala complete!
- `spice_masala_02` [sneezes] Achoo! That's some strong masala! [laughs]
- `spice_faster_01` [excited] Two at once! Spicy!
- `spice_faster_02` [sassy] Things are heating up!
- `spice_over_01` [cheeky] You're officially a spice master. Hot stuff!
- `spice_over_02` [playful] The dabba is proud of you!
- `spice_over_03` [laughs] My eyes are watering. That was amazing!

## 8. Dosa Flip (Anna)

- `dosa_intro_01` [calm and friendly] Vanakkam! Welcome to my tawa. Let's make dosas!
- `dosa_intro_02` [rhythmic] Pour, wait, swipe up to flip, swipe to the plate. Super!
- `dosa_intro_03` [chuckles] Watch the edges. When they're golden, you flip!
- `dosa_perfect_01` [delighted] Super crispy! Super!
- `dosa_perfect_02` [proud] Golden like the morning sun!
- `dosa_perfect_03` [happy] Aha! That's a real dosa!
- `dosa_perfect_04` [amazed] Paper-thin, perfect crunch!
- `dosa_dark_01` [gently] Bit dark. Still tasty!
- `dosa_dark_02` [chuckles] Extra crispy, we'll call it.
- `dosa_raw_01` [gently] Too soon, too soft. Wait for gold.
- `dosa_masala_01` [cheerful] Masala dosa! Potato first, then fold!
- `dosa_paper_01` [warning] Paper dosa! Very thin, very fast!
- `dosa_sizzle_01` [happy] Listen to that sizzle! Music!
- `dosa_busy_01` [calm] Three on the tawa. No tension, one by one.
- `dosa_busy_02` [laughs] Breakfast rush! Super busy!
- `dosa_streak_01` [amazed] Ayyo! Perfect again!
- `dosa_streak_02` [proud] You're a natural dosa master!
- `dosa_over_01` [warmly] Super job! Have some sambar, you deserve it.
- `dosa_over_02` [chuckles] Not bad! Tomorrow, you run the tawa.
- `dosa_over_03` [proud] Crispy, golden, perfect. Like you!

## 9. Waiter Memory (Sunny Bhaiya, Dadi and the customers)

The customer reads the order aloud, so this game needs a clip for each dish. Record the dish
names in two voices (Sunny and a guest) so the game can switch voices when the customer changes.

### Dish names (record each in Sunny's voice and in one guest voice)
- `dish_paneer_tikka` [clearly] Paneer tikka!
- `dish_naan` [clearly] Naan!
- `dish_lassi` [clearly] Lassi!
- `dish_biryani` [clearly] Biryani!
- `dish_dal_makhani` [clearly] Dal makhani!
- `dish_samosa` [clearly] Samosa!
- `dish_dosa` [clearly] Dosa!
- `dish_chai` [clearly] Chai!
- `dish_gulab_jamun` [clearly] Gulab jamun!
- `dish_raita` [clearly] Raita!
- `dish_butter_chicken` [clearly] Butter chicken!
- `dish_jalebi` [clearly] Jalebi!
- `dish_mango_lassi` [clearly] Mango lassi!
- `dish_pav_bhaji` [clearly] Pav bhaji!
- `dish_kulfi` [clearly] Kulfi!
- `dish_momos` [clearly] Momos!

### Around the order
- `memory_intro_01` [eager] Listen carefully! Then tap the dishes in the same order.
- `memory_intro_02` [cheerful] I'll say it once. Okay, maybe once. [laughs]
- `memory_order_01` [friendly] I would like...
- `memory_order_02` [thinking] Hmm, let me see... I'll have...
- `memory_order_03` [cheerful] For our table...
- `memory_order_04` [quickly] Okay, write this down...
- `memory_and_01` [casually] ...and...
- `memory_thatsall_01` [satisfied] That's all!
- `memory_thatsall_02` [cheerful] And that's it, thank you!
- `memory_your_turn_01` [encouraging] Your turn! What did they order?
- `memory_correct_01` [happy] Correct!
- `memory_correct_02` [relieved] Phew, got it all!
- `memory_correct_03` [excited] Order perfect! Next table!
- `memory_wrong_01` [confused] Hmm? I didn't order that!
- `memory_wrong_02` [laughs] Lassi? I said naan, beta!
- `memory_wrong_03` [teasing] Somebody's hungry and distracted!
- `memory_longer_01` [excited] One more dish this time!
- `memory_longer_02` [nervous laugh] Big family, big order!
- `memory_newguest_01` [cheerful] New table! Say hello!
- `memory_newguest_02` [playful] The menu board shuffled! Stay sharp!
- `memory_dadi_01` [sweet grandma] Beta, write it down, I'll say it only once!
- `memory_dadi_02` [proud grandma laugh] What a memory! Better than my grandson!
- `memory_dadi_03` [teasing grandma] Arre, I said kheer, not chai!
- `memory_over_01` [impressed] What a memory! Elephant-level!
- `memory_over_02` [cheerful] Great service! Five stars from table four!
- `memory_over_03` [laughs] My brain is full of paneer now.

## 10. Auto Dash (Lucky Bhai)

- `auto_intro_01` [swaggering] Lucky Bhai here! Hop in, let's deliver some tiffins!
- `auto_intro_02` [excited] Swipe to steer, swipe up to hop. Fasten your seat belt!
- `auto_intro_03` [laughs] Meter down! Let's go!
- `auto_start_01` [revving] Brrrm brrrm! Chalo!
- `auto_tiffin_01` [happy] Tiffin!
- `auto_tiffin_02` [cheerful] Got it! Hot and fresh!
- `auto_tiffin_03` [excited] Tiffin train!
- `auto_petrol_01` [relieved] Petrol! Glug glug, ahhh.
- `auto_petrol_02` [cheerful] Tank full, heart full!
- `auto_lowfuel_01` [nervous] Petrol is low! Find a can!
- `auto_lowfuel_02` [worried] My auto is getting thirsty!
- `auto_cow_01` [calmly] Gau mata crossing. We wait, we steer.
- `auto_cow_02` [laughs] Excuse me, madam cow! Coming through!
- `auto_moo_01` [sheepish] Sorry, sorry, sorry, cow ji!
- `auto_bus_01` [gasps] Bus! Big bus!
- `auto_crash_01` [groans] Oof! My poor auto!
- `auto_crash_02` [dizzy] Whoa, whoa! Okay, I'm fine!
- `auto_pothole_01` [bouncy] Dhad-dhad! Pothole!
- `auto_puddle_01` [laughs] Splash! Free car wash!
- `auto_hop_01` [excited] Wheee! Flying auto!
- `auto_close_01` [laughs] Close one! Lucky by name, lucky by nature!
- `auto_honk_01` [playful] Pom pom! Pom pom!
- `auto_stop_ahead_01` [excited] Delivery stop ahead!
- `auto_deliver_01` [cheerful] Delivered! Enjoy your lunch, ji!
- `auto_deliver_02` [proud] Right on time! Lucky never late!
- `auto_deliver_03` [delighted] So many tiffins! Party at that house!
- `auto_customer_01` [happy aunty] Thank you, bhaiya! Still hot!
- `auto_customer_02` [kid excited] Yay! Lunch is here!
- `auto_faster_01` [excited] Traffic's clearing! Full speed!
- `auto_over_crash_01` [laughs] Shift's over! Auto needs a rest, and so do I.
- `auto_over_fuel_01` [sighs] Out of petrol! We'll push it home. [laughs]
- `auto_over_01` [proud] Best driver in the city. After me, of course!

## 11. Biryani Match (Nawab Sahab and Dadi)

- `biryani_intro_01` [grandly] Adaab! Let us cook a biryani worthy of a king.
- `biryani_intro_02` [warmly] Swap the ingredients, match three, fill the handi.
- `biryani_intro_03` [poetically] Patience and saffron, my friend. That is the secret.
- `biryani_match_01` [pleased] Wonderful.
- `biryani_match_02` [delighted] Ah, splendid!
- `biryani_match_03` [warmly] Into the handi!
- `biryani_four_01` [excited] A masala burst!
- `biryani_five_01` [amazed] Dum! Magnificent!
- `biryani_five_02` [grandly] Subhanallah, what a move!
- `biryani_saffron_01` [dreamy] Saffron... the gold of the kitchen.
- `biryani_recipe_01` [grandly] The recipe is complete! Lift the lid!
- `biryani_recipe_02` [sniffs deeply] Ahh, that aroma! Heavenly!
- `biryani_moves_01` [gently] Only a few moves left. Think wisely.
- `biryani_nomoves_01` [sighs] The handi needs a little more. Try again!
- `biryani_level_01` [excited] A new recipe! Even grander!
- `biryani_dadi_01` [proud grandma] My biryani recipe, and you made it better!
- `biryani_dadi_02` [grandma laughs] Extra aloo! That's how we do it.
- `biryani_over_01` [grandly] A feast fit for a Nawab. Shukriya!
- `biryani_over_02` [warmly] Your biryani shall be remembered for generations.

---

## 12. Crowd and little reactions (shared)

Short sounds with no real words, great for layering under any game.

- `crowd_cheer_01` [crowd cheering] Wahhhh!
- `crowd_cheer_02` [crowd applause] Yayyy!
- `crowd_ooh_01` [crowd] Ooooh!
- `crowd_aww_01` [crowd sympathetic] Awwww!
- `crowd_gasp_01` [crowd gasps] Haaa!
- `crowd_laugh_01` [crowd laughing] Hahaha!
- `react_wah_01` [impressed] Wah!
- `react_arre_01` [surprised] Arre!
- `react_oho_01` [amused] Oho!
- `react_uff_01` [sighs] Uff!
- `react_haye_01` [delighted] Haaye!
- `react_yay_01` [kid excited] Yaaay!
- `react_yum_01` [happy] Mmm, yum!
- `react_oops_01` [giggles] Oopsie!
- `react_phew_01` [relieved] Phew!
- `react_hmm_01` [thinking] Hmmm...
- `react_woohoo_01` [excited] Woohoo!
- `react_ouch_01` [playful] Ouchie!
- `dadi_cheer_01` [proud grandma] Shabaash beta! Shabaash!
- `dadi_cheer_02` [grandma laughs] That's my champion!
- `dadi_cheer_03` [sweet grandma] Nazar na lage! So talented!
- `dadi_tease_01` [teasing grandma] In my day, we did it with our eyes closed!

## 13. Seasonal and special days (optional)

Use these on festival weeks or special days to make regulars smile.

- `season_diwali_01` [warmly] Happy Diwali! May your scores sparkle like diyas!
- `season_diwali_02` [excited] Diwali special! Every perfect is a phuljhadi!
- `season_holi_01` [laughing] Happy Holi! Bura na mano, Holi hai!
- `season_holi_02` [excited] Colours everywhere! Let's play!
- `season_eid_01` [warmly] Eid Mubarak! Sweet seviyan and sweeter scores!
- `season_christmas_01` [cheerful] Merry Christmas! Ho ho ho, high scores!
- `season_newyear_01` [excited] Happy New Year! New year, new best score!
- `season_monsoon_01` [cosy] Rain outside, chai inside. Perfect game weather!
- `season_summer_01` [cheerful] Summer special! Mango lassi for everyone! Well... imagine it.
- `season_cricket_01` [commentator voice] And it's a SIX! What a score!
- `season_cricket_02` [excited] Match day! Let's score some runs!
- `season_birthday_01` [singing softly] Happy birthday to you! [laughs] Enjoy your special meal!
- `season_weekend_01` [relaxed] Weekend vibes. No rush, just fun.
- `season_morning_01` [cheerful] Good morning! First chai, then games!
- `season_night_01` [softly] Late dinner? Cosy game time.
