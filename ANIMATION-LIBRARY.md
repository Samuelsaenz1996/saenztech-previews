# Animation library — all brands

Every animated post is an HTML page that defines `setT(seconds)`; `reel.py` turns it into a 1080x1920 MP4.
Why these work: a skit wins when the viewer sees their own problem in it ("painfully accurate"). A Reel that loops makes the viewer watch it twice, and both watches count as signals.
Rules:
- **Realism (TradeDeck):** phone screens must copy the real app (repo Samuelsaenz1996/TradeDeck: index.html #formCard and #quoteDoc, api/q/[token].js for the customer page). Never invent features: no deposits or push notifications unless the app has them.
- **Humor:** one relatable joke per skit (11:47 PM texts, "the roof", the hat flying off, the keeper face-plant). Laugh at the situation, never at a customer, club or player.
- 8–13 s.
- Hook text in the first second.
- Something moves every 1–2 s.
- The last frame flows back into the first, so the Reel loops.
- Text stays in y 280–1250.
- Copy the template, change the story, data, colors and language. Don't re-invent the engine.
- Rotate the templates. Never use the same template two posts in a row.

## Stick-figure engine
Both templates use one `fig(x, color, {run, kick, jump, rot, face, hat, phone, l1/l2/a1/a2})` function. It draws a figure with round line caps and animates legs and arms by angle.

## GoalMetrix (`goalmetrix/kit/examples/`)
| Template | Story | Data it shows |
|---|---|---|
| **stick-reel.html** | "Keeper guessed. The model didn't." Striker scores, keeper face-plants 🤦, the crowd (team colors) jumps, knee slide. Corner headed in 🤯. Shot saved, striker grabs his head 😤. Ends on the predicted score. Caption numbers must come from the day's data | Projected shots, corners and shots on target per team, using real team colors |
| v2-reel.html | Team-color split screen, stat bars race | Shots, on target, corners, top lean ring |
| *Ideas to build next* | "Stat duel": two stick strikers take turns shooting; each goal adds a shot to their bar. "Corner machine": the corner count ticks up flag by flag. "Card count": the ref shows yellow cards that stack up. "Penalty shootout poll": 5 kicks, viewers guess the winner in comments. "Receipts replay": yesterday's leans tick ✓ or ✗ one by one (real results only). | |

## MyTradeDeck (`tradedeck/examples/`)
| Template | Story |
|---|---|
| **napkin-skit.html** (preferred) | "Don't send the napkin." Mike texts at 11:47 PM ("roof = 12k ish", a napkin photo, "What's included?" → "the roof"), Maria 🙅‍♀️, his hat flies off. Contractor B uses the REAL app screens: the What's the job? card, Roofing chip, Job description, Generate quote → Drafting…, the quote with Email/Text/Share link, the share sheet, the real share text, then the customer quote page → type name → Accept quote → ✓ Accepted, and the My Quotes "Accepted" status. Mike peeks: "wait… what app is that? 👀" (16.5 s) |
| stick-story.html (older) | Homeowner asks for a quote → Contractor A texts a messy notes-app quote → "NO THANKS" stamp → Contractor B sends a clean MyTradeDeck quote → "ACCEPTED ✓" → end card |
| reel-quote.html | A quote builds itself line by line, then the total counts up |
| *Ideas to build next* | "The 10 PM quote": a tired contractor writing quotes at night vs one done on site. "Ghosted": the follow-up text never sent vs an automatic follow-up that gets a reply. "Deposit chase": "I'll pay you Friday…" vs a card deposit paid instantly. "Spanish customer": a homeowner who speaks Spanish gets a quote in Spanish → handshake. "Change order": the customer adds work, and the quote updates on the spot. |

Rotate trades (roofing, painting, drywall, landscaping, cleaning, remodel). Use Spanish in about 1 of every 3. Prices always say "Example job".

## Saenztech (`social/examples/`)
| Template | Story |
|---|---|
| reel-build.html | A website assembles itself, then a real client screenshot |
| *Ideas to build next* | "The customer who left": a stick customer searches Google, finds an old site, walks away to a competitor; then the same search finds the new site and they walk in the door. "Phone tag": an owner juggles calls and paper, then a Power App handles the requests. "3-second test": a stick visitor lands on a site and a timer counts; the bad site loses them, the good site gets the call. "Menu in two languages": an EN/ES toggle and two customers both smile. |

## Series (recurring characters)
Each brand has a `SERIES.md` with its cast, looks, running gags, season arc and episode log:
- TradeDeck "Job Site Diaries" (Tue)
- Matchday FC (Sat)
- Saenztech "Open for Business" (Thu)

Before making an episode:
1. Read SERIES.md.
2. Continue the arc.
3. Reuse at least one running gag.
4. Log the episode.

Characters must look identical every time: same colors, hat and accessory.

## Improvement backlog (each new episode adds ONE, then tick it here)
- [x] Faces: blinking eyes, and mouths that open when a character talks (Saenztech Ep. 1, 2026-12-03)
- [x] Squash and stretch on jumps, and anticipation before a kick (Saenztech Ep. 2, 2026-12-10: hop() helper with anticipation squash, stretch in the air, landing squash)
- [x] Camera moves: a quick zoom-in on the punchline, a small shake on goals (Matchday FC Ep. 1, 2026-12-05: zoom + shake when the ref books the defender)
- [x] Motion trail behind the ball, and its shadow on the grass (Matchday FC Ep. 2, 2026-12-12)
- [x] Speech-bubble typing ("…") before a text appears (TradeDeck Ep. 2, 2026-12-08)
- [x] Backgrounds per trade or setting (a roof with ladder, a kitchen, a taco truck, a stadium at night) (TradeDeck Ep. 3, 2026-12-15: tiled bathroom with tub and shower)
- [x] A "Previously on…" 1-second cold open showing the last episode's gag (TradeDeck Ep. 4, 2026-12-22: dark scanline open with "el bathroom-o" and Mike's hat flying)
- [x] A seamless loop: the last frame matches the first (TradeDeck Ep. 5, 2026-12-29: end card fades back into the exact t=0 frame)
- [ ] Sound-ready: an optional SFX track (whistle, cash, crowd) mixed with ffmpeg. The video must still work muted
- [ ] A season scoreboard and episode counter as a lower-third
