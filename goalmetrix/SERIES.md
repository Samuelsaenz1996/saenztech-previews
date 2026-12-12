# GoalMetrix series: "Matchday FC"
Weekly stick-figure episode, every **Saturday** (the Saturday Reel slot). Each episode is 10–14 s and built on the REAL numbers of the day's biggest match from data/<day>.json. The characters wear that match's team colors, but each one keeps their accessory so viewers recognize them.

## Cast
| Character | Recognize by | Personality | Running gags |
|---|---|---|---|
| **Nico**, striker | headband (small gold stripe on the head) | Confident, a showman | Knee slide after scoring. Hands on head when the shot is saved 😤 |
| **Gus**, keeper | oversized round gloves (big circles on the hands) | Dramatic, always commits to a guess | Dives the wrong way and face-plants 🤦. Once a season he makes a huge save and won't stop flexing. |
| **Uncle Ray**, fan in the stands | gold scarf, always in the front row | Trusts his gut, loud, lovable | **"Ray's Gut vs The Model"**: Ray makes a wild prediction, the model gives the numbers, and the real result decides who wins (honest receipts, misses included). |
| **Dramático**, winger | headband in a team accent color; wears whichever kit fits the joke | Goes down if the wind changes. Triple spin, four rolls, waterfall tears 😭 | "Contact detected: 0.2%". A 1.4 m gap measured on screen. The ref books the *defender* |
| **The Ref** | black, whistle, cards | Strict, easily convinced | Card-count episodes: shows cards one by one as the projected cards count up |

## Bit bank: fan in-jokes as archetypes, each tied to a REAL stat
Fans already argue about these every weekend, so the bit hooks them and the stat pays it off. Ground rules:
- Archetypes only. Never draw or name a real player, coach or ref. No real shirt numbers. No faces of real people.
- Real club names may appear only as the match label, and the kit colors make the joke land.
- Punch at situations and fan tropes. Never slurs, injuries, race, nationality or anyone's private life.
- Never imply a match is fixed or a ref is corrupt: "the ref bought it", not "the ref was paid".

| Bit | Triggered by (data) | Animation |
|---|---|---|
| **The Dive** (examples/dive.html) | high `match.cards` / `match.fouls.total` | Dramático's triple spin and tears, the ref books the innocent defender, then the cards count up |
| **Parking the Bus** | a team projected for very low shots | A literal bus drives onto the pitch and parks in front of the goal; the shots bar barely moves |
| **Corner Machine** | high projected corners | Nico takes corner after corner, each flag ticks up, Gus gets dizzy |
| **VAR Checking…** | a tight predicted score | A loading bar takes forever, Uncle Ray ages, then the predicted score appears |
| **Group Chat** | any big derby | A fake group chat of stick fans arguing (fake names), then the model's numbers end the argument |
| **Shooting Gallery** | very high projected shots on one side | A carnival duck-shooting game where the keeper is the duck; the shots counter runs |
| **Bottle It?** | a heavy favorite whose stats are closer than expected | A cork pops; "the numbers say it's tighter than you think" |
| **Ref Cam** (examples/refcam.html) | `match.referee` in the data (only when the ref is named and has enough games) | Tonight's referee as a trading card: real name and real per-game numbers vs the league. Its rarity (Card Collector / Lets It Flow / By the Book) and its "special move" line are computed from the numbers. Jokes stay on the numbers, never the person |
| **Ray's Gut vs The Model** | weekly | Ray's wild score vs the model's; the season scoreboard uses honest receipts |

## Recurring segments (rotate)
- **Ray's Gut vs The Model**: running season scoreboard (Ray X – Model Y), shown in every episode. Only real results.
- **Corner Machine**: Nico takes corners while the projected corners count up flag by flag.
- **Gus's Long Night**: the shots-on-target projection shown as saves and goals.
- **Penalty Poll**: a 5-kick shootout freezes before the last kick: "Comment who scores".

## Rules
- Numbers only from the data file. If a match isn't in the data, there's no episode about it.
- No crests, no real player names, no betting words. 21+ on the end card.
- End card: "Matchday FC · Ep. N · Every Saturday · goalmetrix.app".
- Each episode adds ONE upgrade from the Improvement backlog.

## Episode log
| Ep | Date | Match | Segment | Ray vs Model | Result |
|---|---|---|---|---|---|
| 1 | 2026-12-05 | Chelsea v Liverpool (Premier League) | The Dive (25.6 fouls: Liverpool 18.2 / Chelsea 7.3; 5.6 cards) + camera zoom/shake upgrade | Ray: Chelsea 4–0 · Model: Chelsea 1–2 Liverpool (season 0–0) | posts/2026-12-05-ep1.mp4 (built; not yet scheduled: GoalMetrix channels missing from Buffer) |
| 2 | 2026-12-12 | Fulham v Brentford (Premier League) | Corner Machine (Fulham 5.8 / Brentford 4.0 corners, 9.8 total; Gus goes dizzy) + ball motion trail and grass shadow upgrade | Ray: Fulham 3–0 · Model: Fulham 1–1 Brentford (season Ray 1–0 Model: Ep. 1 real result Chelsea 3–0, Ray had the winner) | posts/2026-12-12-ep2.mp4 (built; not scheduled: GoalMetrix channels missing from Buffer) |
| – | (template) | sample: white vs purple | The Dive | — | examples/dive.html |
| 0 | (template) | North City vs Riverside (sample) | Shot / corner / save | — | examples/stick-reel.html |

## Data fields for bits (data/<day>.json)
Each match has `shots`, `shotsOnTarget`, `corners` and `fouls` (each with home/away/total), `cards`, `predicted`, `xg`, `win`, `btts`, `over25`, `leans`, and `referee` (name, games, perGame[{stat, here, league}], penaltyGames, homeCardShare). Results include real `fouls`.
