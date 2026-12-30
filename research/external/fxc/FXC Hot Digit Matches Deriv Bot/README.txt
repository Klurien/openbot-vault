Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Hot Digit Matches Deriv Bot v1.00

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the published description of the strategy, not from any other maker's bot file.

| Version | File | SHA-256 |
|---|---|---|
| v1.00 | FXC Hot Digit Matches Deriv Bot v1.00.xml | 9326e4b503f6fa37c4ed524f65475bc070c669d873d9d69ae77a8b699bb198e5 |

## What it trades
Volatility 100 (1s) Index. Digits, Matches/Differs (Matches), contracts of 1 tick.

## Rules
1. It buys Matches on its *Target digit*. When each trade ends it picks the next target from the last *Window ticks* digits: the most frequent (Hottest), the second most frequent (Second hottest) or a random digit (any other text). With *Trigger* "When hottest prints" it buys only when the last digit is the hottest. Default: the hottest digit of the last 100, every tick; the first trade uses 5.
2. After every trade it counts trades, wins, losses, the net result, the biggest drop from a high and the longest losing streak.
3. It stops itself when one more losing trade could take the run's loss past the Daily loss limit, when the net result reaches the Daily target, or after Max trades per run. Each Run starts from zero.
4. Every 10 trades it writes a scoreboard line in the Journal. When it stops it writes a summary line and plays Deriv Bot's "Job done" sound.
5. If Deriv returns an error that Deriv's engine does not retry by itself, the bot stops and shows it ("Restart last trade on error" is off).

## Settings and defaults
Under "Run once at start", at the top. Text settings must be typed exactly as shown.

| Setting | Default | What it does |
|---|---|---|
| Stake | 1 | the same stake on every trade, in your account currency |
| Daily loss limit | 10 | the run stops before one more loss could take it past this |
| Daily target | 10 | the run stops when its net result reaches this |
| Max trades per run | 100 | the run stops after this many trades |
| Window ticks | 100 | how many of the latest digits to count |
| Pick | Hottest | Hottest, Second hottest, or any other text for a random digit |
| Trigger | Always | Always, or When hottest prints |
| Target digit | 5 | the digit of the first trade; after that the bot sets it |

## Published variants and what they did
Settings (Window, Pick, Trigger) for the variants found on the web, with their result per $1 staked on 24 hours of real ticks: six markets for digit and Rise/Fall rules, Volatility 100 (1s) for Accumulators and Higher/Lower:

| Variant | Settings | Per $1 staked |
|---|---|---|
| Matches the hottest digit of 100 ticks (default) | 100, Hottest, Always | -16.9% |
| hottest of 150 or 200 ticks | 150 or 200, Hottest, Always | -16.9% |
| second hottest of 1,000 when the hottest prints | 1000, Second hottest, When hottest prints | -18.4% |

## What Deriv pays
Deriv's own quote, 7 Dec 2026 14:40 UTC, $10 stake, Volatility 100 (1s): Matches pays $83.33, so a trade wins $73.33 or loses $10. You need 12.00% of trades to win to break even. Deriv's quotes move.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 19:31 to 2026-12-07 19:42 UTC, Volatility 100 (1s) Index, $1 stake):** 125 trades, 12 won, 113 lost, net -$25.04 (-20.03% per $1 staked). Share won 9.6% (95% range 5.6% to 16.0%); break-even 12.00%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 42,697 trades, 9.73% won (break-even 12.00%), -18.98% per $1 staked (+-2.39 points, 2 standard errors). 80 of 426 stretches of 100 trades ended up.

On all six markets we downloaded (Volatility 10, 50 (1s), 75 (1s), 90 (1s), 100 and 100 (1s)): 212,978 trades, -17.14% per $1; 0 of 6 markets ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely to win. There is no "no loss" Deriv bot. Test it on a Demo account first.

## How to load it
Open Deriv Bot (bot.deriv.com) on your Demo account, choose Import, pick this .xml file, check the settings under "Run once at start", then press Run.

