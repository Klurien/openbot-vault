Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Entry Point Deriv Bot v1.00

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the published description of the strategy, not from any other maker's bot file.

| Version | File | SHA-256 |
|---|---|---|
| v1.00 | FXC Entry Point Deriv Bot v1.00.xml | 17484bfb3c7f23ff52c41e20ace6f0ef8fd8c7cb645b3357e1b69615c7514732 |

## What it trades
Volatility 100 (1s) Index. Digits, Over/Under, contracts of 1 tick.

## Rules
1. On each new tick it looks at the last digits. When the last *Trigger ticks in a row* digits all sit between *Trigger from digit* and *Trigger to digit*, it buys the *Contract* with the *Prediction* digit. Otherwise it waits for the next tick. Default: Over 2 after a 0 or 1 (the trade wins when the next digit is 3 to 9).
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
| Prediction | 2 | the barrier digit: Over 2 wins on 3 to 9, Under 8 on 0 to 7 |
| Trigger from digit | 0 | lowest digit of the trigger range |
| Trigger to digit | 1 | highest digit of the trigger range |
| Trigger ticks in a row | 1 | how many of the latest digits must all sit in the trigger range |

## Published variants and what they did
Settings (Contract, Prediction, Trigger from, Trigger to, Ticks in a row) for the variants found on the web, with their result per $1 staked on 24 hours of real ticks: six markets for digit and Rise/Fall rules, Volatility 100 (1s) for Accumulators and Higher/Lower:

| Variant | Settings | Per $1 staked |
|---|---|---|
| Over 2 after a 0 or 1 (default) | Over, 2, 0, 1, 1 | -2.5% |
| Under 8 after a 9 | Under, 8, 9, 9, 1 | -2.3% |
| Over 3 after two digits under 3 | Over, 3, 0, 2, 2 | -4.2% |
| Under 7 after an 8 or 9 | Under, 7, 8, 9, 1 | -2.9% |
| Over 1 when the last digit is 0 | Over, 1, 0, 0, 1 | -2.0% |

## What Deriv pays
Deriv's own quote, 7 Dec 2026 14:40 UTC, $10 stake, Volatility 100 (1s): Over 2 pays $13.89, so a trade wins $3.89 or loses $10. You need 71.99% of trades to win to break even. Deriv's quotes move.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 18:59 to 2026-12-07 19:15 UTC, Volatility 100 (1s) Index, $1 stake):** 120 trades, 87 won, 33 lost, net $0.93 (+0.78% per $1 staked). Share won 72.5% (95% range 63.9% to 79.7%); break-even 71.94%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 14,279 trades, 70.94% won (break-even 71.94%), -1.40% per $1 staked (+-1.06 points, 2 standard errors). 60 of 142 stretches of 100 trades ended up.

On all six markets we downloaded (Volatility 10, 50 (1s), 75 (1s), 90 (1s), 100 and 100 (1s)): 71,150 trades, -2.38% per $1; 0 of 6 markets ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely to win. There is no "no loss" Deriv bot. Test it on a Demo account first.

## How to load it
Open Deriv Bot (bot.deriv.com) on your Demo account, choose Import, pick this .xml file, check the settings under "Run once at start", then press Run.

