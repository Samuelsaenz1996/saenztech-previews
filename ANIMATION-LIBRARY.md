# Animation library — all brands

Every animated post is an HTML page that defines `setT(seconds)`; `reel.py` turns it into a 1080x1920 MP4.
Why these work: a skit wins when the viewer sees their own problem in it ("painfully accurate"). A Reel that loops makes the viewer watch it twice, and both watches count as signals.
Rules:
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
| **stick-reel.html** | Striker shoots and scores → corner kick headed in → shot saved by a diving keeper → predicted score end card | Projected shots, corners and shots on target per team, using real team colors |
| v2-reel.html | Team-color split screen, stat bars race | Shots, on target, corners, top lean ring |
| *Ideas to build next* | "Stat duel": two stick strikers take turns shooting; each goal adds a shot to their bar. "Corner machine": the corner count ticks up flag by flag. "Card count": the ref shows yellow cards that stack up. "Penalty shootout poll": 5 kicks, viewers guess the winner in comments. "Receipts replay": yesterday's leans tick ✓ or ✗ one by one (real results only). | |

## MyTradeDeck (`tradedeck/examples/`)
| Template | Story |
|---|---|
| **stick-story.html** | Homeowner asks for a quote → Contractor A texts a messy notes-app quote → "NO THANKS" stamp → Contractor B sends a clean MyTradeDeck quote → "ACCEPTED ✓" → end card |
| reel-quote.html | A quote builds itself line by line, then the total counts up |
| *Ideas to build next* | "The 10 PM quote": a tired contractor writing quotes at night vs one done on site. "Ghosted": the follow-up text never sent vs an automatic follow-up that gets a reply. "Deposit chase": "I'll pay you Friday…" vs a card deposit paid instantly. "Spanish customer": a homeowner who speaks Spanish gets a quote in Spanish → handshake. "Change order": the customer adds work, and the quote updates on the spot. |

Rotate trades (roofing, painting, drywall, landscaping, cleaning, remodel). Use Spanish in about 1 of every 3. Prices always say "Example job".

## Saenztech (`social/examples/`)
| Template | Story |
|---|---|
| reel-build.html | A website assembles itself, then a real client screenshot |
| *Ideas to build next* | "The customer who left": a stick customer searches Google, finds an old site, walks away to a competitor; then the same search finds the new site and they walk in the door. "Phone tag": an owner juggles calls and paper, then a Power App handles the requests. "3-second test": a stick visitor lands on a site and a timer counts; the bad site loses them, the good site gets the call. "Menu in two languages": an EN/ES toggle and two customers both smile. |
