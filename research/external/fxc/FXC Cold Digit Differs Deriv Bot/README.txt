Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Cold Digit Differs Deriv Bot v1.00

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the published description of the strategy, not from any other maker's bot file.

| Version | File | SHA-256 |
|---|---|---|
| v1.00 | FXC Cold Digit Differs Deriv Bot v1.00.xml | f26e2b31d345ebfa92e2257094312ac2edfc9875bb2265972563ec04a4c008d8 |

## What it trades
Volatility 100 (1s) Index. Digits, Matches/Differs (Differs), contracts of 3 ticks.

## Rules
1. It buys Differs on its *Target digit* while that digit appears between *Min count in window* and *Max count in window* times in the last *Window ticks* digits. When each trade ends the target becomes the least frequent digit of the window. Default: window 25, 1 to 2 times, 3-tick contracts; the first trade uses 5.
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
| Window ticks | 25 | how many of the latest digits to count |
| Min count in window | 1 | the target must appear at least this many times |
| Max count in window | 2 | and at most this many times |
| Target digit | 5 | the digit of the first trade; after that the bot sets it |

## Published variants and what they did
Settings (Window, Min count, Max count) for the variants found on the web, with their result per $1 staked on 24 hours of real ticks: six markets for digit and Rise/Fall rules, Volatility 100 (1s) for Accumulators and Higher/Lower:

| Variant | Settings | Per $1 staked |
|---|---|---|
| Differs the coldest digit of 25 ticks while it shows 1-2 times, 3 ticks (published) | 25, 1, 2 | -1.9% |
| this bot's default, run like a bot | 25, 1, 2 | -1.94% (60,116 trades, run like a bot) |

## What Deriv pays
Deriv's own quote, 7 Dec 2026 14:40 UTC, $10 stake, Volatility 100 (1s): Differs pays $10.87, so a trade wins $0.87 or loses $10. You need 92.00% of trades to win to break even. Deriv's quotes move.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 19:16 to 2026-12-07 19:30 UTC, Volatility 100 (1s) Index, $1 stake):** 100 trades, 93 won, 7 lost, net $1.37 (+1.37% per $1 staked). Share won 93.0% (95% range 86.3% to 96.6%); break-even 91.74%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 12,288 trades, 90.05% won (break-even 91.74%), -1.85% per $1 staked (+-0.59 points, 2 standard errors). 35 of 122 stretches of 100 trades ended up.

On all six markets we downloaded (Volatility 10, 50 (1s), 75 (1s), 90 (1s), 100 and 100 (1s)): 60,116 trades, -1.94% per $1; 0 of 6 markets ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely to win. There is no "no loss" Deriv bot. Test it on a Demo account first.

## How to load it
Open Deriv Bot (bot.deriv.com) on your Demo account, choose Import, pick this .xml file, check the settings under "Run once at start", then press Run.

