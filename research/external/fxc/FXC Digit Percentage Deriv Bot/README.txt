Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Digit Percentage Deriv Bot v1.00

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the published description of the strategy, not from any other maker's bot file.

| Version | File | SHA-256 |
|---|---|---|
| v1.00 | FXC Digit Percentage Deriv Bot v1.00.xml | f00261dd4f1320bf7da488ee3c1f6e7bd955d0ea27579f567b0162c9dea1800f |

## What it trades
Volatility 100 (1s) Index. Digits, Over/Under, contracts of 1 tick.

## Rules
1. On each new tick it counts each digit's share of the last *Window ticks* digits. It buys the *Contract* when every losing digit is at most *Max losing digit share* percent, when at least *Winning digits needed* winning digits reach *Winning digit share* percent, and (with *Trigger on losing digit* 1) when the last digit is a losing digit. Default: Over 2 when 0, 1 and 2 are each 9.8% or less of the last 1,000 digits, right after a 0, 1 or 2.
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
| Contract | Over | Over or Under |
| Prediction | 2 | the barrier digit |
| Window ticks | 1000 | how many of the latest digits to count (Deriv Bot keeps the last 1,000) |
| Max losing digit share | 9.8 | every losing digit must be at most this percent of the window |
| Winning digit share | 11 | a winning digit counts as hot at this percent or more |
| Winning digits needed | 0 | how many hot winning digits are needed (0 = no check) |
| Trigger on losing digit | 1 | 1 = also wait for a losing digit to print; 0 = no |

## Published variants and what they did
Settings (Contract, Prediction, Window, Max losing share, Winning share, Winning needed, Trigger) for the variants found on the web, with their result per $1 staked on 24 hours of real ticks: six markets for digit and Rise/Fall rules, Volatility 100 (1s) for Accumulators and Higher/Lower:

| Variant | Settings | Per $1 staked |
|---|---|---|
| Over 2 when 0-2 are each 9.8% or less of 1,000 ticks | Over, 2, 1000, 9.8, 11, 0, 0 | -2.3% |
| the same, only right after a 0 or 1 (published; this bot's trigger also takes a 2) | Over, 2, 1000, 9.8, 11, 0, 1 | -0.5% (5,312 trades) |
| this bot's default (trigger 0, 1 or 2) | Over, 2, 1000, 9.8, 11, 0, 1 | -1.49% (6,324 trades, run like a bot) |
| Under 7 when 7-9 are each 9.8% or less of 1,000 ticks | Under, 7, 1000, 9.8, 11, 0, 0 | -1.7% |
| Over 3: 0-3 each under 10%, two of 4-9 at 11% or more (published trigger: the coldest of 1-3; here any losing digit) | Over, 3, 1000, 10, 11, 2, 1 | -4.3% (930 trades) |

## What Deriv pays
Deriv's own quote, 7 Dec 2026 14:40 UTC, $10 stake, Volatility 100 (1s): Over 2 pays $13.89, so a trade wins $3.89 or loses $10. You need 71.99% of trades to win to break even. Deriv's quotes move.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 19:28 to 2026-12-07 19:39 UTC, Volatility 100 (1s) Index, $1 stake):** 77 trades, 57 won, 20 lost, net $2.23 (+2.90% per $1 staked). Share won 74.0% (95% range 63.3% to 82.5%); break-even 71.94%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 1,485 trades, 69.02% won (break-even 71.94%), -4.06% per $1 staked (+-3.34 points, 2 standard errors). 3 of 14 stretches of 100 trades ended up.

On all six markets we downloaded (Volatility 10, 50 (1s), 75 (1s), 90 (1s), 100 and 100 (1s)): 6,324 trades, -1.49% per $1; 1 of 6 markets ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely to win. There is no "no loss" Deriv bot. Test it on a Demo account first.

## How to load it
Open Deriv Bot (bot.deriv.com) on your Demo account, choose Import, pick this .xml file, check the settings under "Run once at start", then press Run.

