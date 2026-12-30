Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Higher Lower Deriv Bot v1.00

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the published description of the strategy, not from any other maker's bot file.

| Version | File | SHA-256 |
|---|---|---|
| v1.00 | FXC Higher Lower Deriv Bot v1.00.xml | b33a0740ce7d7d7eeb3887efbce3865e9d416a15c6b594f27b24ade6289ace16 |

## What it trades
Volatility 100 (1s) Index. Up/Down, Higher/Lower, contracts of 5 ticks with a barrier.

## Rules
1. It buys the *Contract* (Higher or Lower) with the *Barrier offset* on every tick (*Entry* "Every tick"), or (any other text) after *Ticks in a row* tick moves its way: rising for Higher, falling for Lower. Default: Higher +0.45 on every tick, 5 ticks.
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
| Contract | Higher | Higher or Lower |
| Barrier offset | 0.45 | how far above the entry price the barrier sits (+0.45) |
| Entry | Every tick | Every tick, or any other text to wait for moves |
| Ticks in a row | 3 | moves its way needed |

## Published variants and what they did
Settings (Contract, Barrier offset, Entry) for the variants found on the web, with their result per $1 staked on 24 hours of real ticks: six markets for digit and Rise/Fall rules, Volatility 100 (1s) for Accumulators and Higher/Lower:

| Variant | Settings | Per $1 staked |
|---|---|---|
| Higher +0.45 every tick (default) | Higher, 0.45, Every tick | -8.94% (12,199 trades on Volatility 100 (1s), run like a bot) |

Higher's payout moves with the index level, because the barrier is a fixed 0.45 above the entry price: $30.51 on $10 at Deriv's 14:40 UTC quote, while our live $1 trades were paid $2.95 to $2.96. The replay uses the quote; at the live payout the same wins would lose about 12% per $1.

## What Deriv pays
Deriv's own quote, 7 Dec 2026 14:40 UTC, $10 stake, Volatility 100 (1s): Higher +0.45, 5 ticks pays $30.51, so a trade wins $20.51 or loses $10. You need 32.78% of trades to win to break even. Deriv's quotes move.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 19:41 to 2026-12-07 19:54 UTC, Volatility 100 (1s) Index, $1 stake):** 102 trades, 35 won, 67 lost, net $1.38 (+1.35% per $1 staked). Share won 34.3% (95% range 25.8% to 43.9%); break-even mixed payouts.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 12,199 trades, 29.85% won (break-even 32.79%), -8.94% per $1 staked (+-2.53 points, 2 standard errors). 30 of 121 stretches of 100 trades ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely to win. There is no "no loss" Deriv bot. Test it on a Demo account first.

## How to load it
Open Deriv Bot (bot.deriv.com) on your Demo account, choose Import, pick this .xml file, check the settings under "Run once at start", then press Run.

