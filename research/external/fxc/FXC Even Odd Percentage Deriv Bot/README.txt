Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Even Odd Percentage Deriv Bot v1.00

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the published description of the strategy, not from any other maker's bot file.

| Version | File | SHA-256 |
|---|---|---|
| v1.00 | FXC Even Odd Percentage Deriv Bot v1.00.xml | 0ebe16ffe63fa5250968dbe4e54414e2e7346236239546c6901322cac63aa4a2 |

## What it trades
Volatility 100 (1s) Index. Digits, Even/Odd, contracts of 1 tick.

## Rules
1. On each new tick it counts each digit's share of the last *Window ticks* digits. An even setup is every odd digit at most *Max other side share* percent and the two most frequent digits even, the second at least *Top digit share* percent (an odd setup is the mirror). Side Dominant buys the leading side, Suppressed the other. Default: window 1,000, 10.1%, 10.7%, Dominant.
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
| Window ticks | 1000 | how many of the latest digits to count |
| Max other side share | 10.1 | every digit of the other side must be at most this percent |
| Top digit share | 10.7 | the second most frequent digit must reach this percent |
| Side | Dominant | Dominant (buy the leading side) or Suppressed (the other) |
| Trigger on other side digit | 0 | 1 = also wait for a digit of the other side to print; 0 = no |

## Published variants and what they did
Settings (Window, Max other side, Top digit, Side, Trigger) for the variants found on the web, with their result per $1 staked on 24 hours of real ticks: six markets for digit and Rise/Fall rules, Volatility 100 (1s) for Accumulators and Higher/Lower:

| Variant | Settings | Per $1 staked |
|---|---|---|
| Even when odd digits are each 10.1% or less and the top 2 digits are even (default) | 1000, 10.1, 10.7, Dominant, 0 | -3.8% |
| the odd mirror | same settings, odd setup | -3.9% |

## What Deriv pays
Deriv's own quote, 7 Dec 2026 14:40 UTC, $10 stake, Volatility 100 (1s): Even or Odd pays $19.23, so a trade wins $9.23 or loses $10. You need 52.00% of trades to win to break even. Deriv's quotes move.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 19:27 to 2026-12-07 19:30 UTC, Volatility 100 (1s) Index, $1 stake):** 40 trades, 19 won, 21 lost, net -$3.52 (-8.80% per $1 staked). Share won 47.5% (95% range 32.9% to 62.5%); break-even 52.08%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 1,282 trades, 49.22% won (break-even 52.08%), -5.50% per $1 staked (+-5.36 points, 2 standard errors). 2 of 12 stretches of 100 trades ended up.

On all six markets we downloaded (Volatility 10, 50 (1s), 75 (1s), 90 (1s), 100 and 100 (1s)): 7,119 trades, -3.88% per $1; 0 of 6 markets ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely to win. There is no "no loss" Deriv bot. Test it on a Demo account first.

## How to load it
Open Deriv Bot (bot.deriv.com) on your Demo account, choose Import, pick this .xml file, check the settings under "Run once at start", then press Run.

