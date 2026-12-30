Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Even Odd Streak Deriv Bot v1.00

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the published description of the strategy, not from any other maker's bot file.

| Version | File | SHA-256 |
|---|---|---|
| v1.00 | FXC Even Odd Streak Deriv Bot v1.00.xml | e1190aa3f027823bbf6e4a64dded77ad6d831d17fd031d88343b8264c944d7e2 |

## What it trades
Volatility 100 (1s) Index. Digits, Even/Odd, contracts of 1 tick.

## Rules
1. On each new tick it counts how many of the latest digits in a row were even (or odd). After *Streak length* of the same kind, Reverse buys the other side and Follow buys the same side. Default: after 3 evens buy Odd, after 3 odds buy Even.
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
| Streak length | 3 | how many even (or odd) digits in a row start a trade |
| Mode | Reverse | Reverse (buy the other side) or Follow (buy the same side) |

## Published variants and what they did
Settings (Streak length, Mode) for the variants found on the web, with their result per $1 staked on 24 hours of real ticks: six markets for digit and Rise/Fall rules, Volatility 100 (1s) for Accumulators and Higher/Lower:

| Variant | Settings | Per $1 staked |
|---|---|---|
| Odd after 3 even digits (the published rule; the bot also buys Even after 3 odds) | 3, Reverse | -3.4% |
| both sides, as the bot runs by default | 3, Reverse | -3.06% (70,914 trades, run like a bot) |

## What Deriv pays
Deriv's own quote, 7 Dec 2026 14:40 UTC, $10 stake, Volatility 100 (1s): Even or Odd pays $19.23, so a trade wins $9.23 or loses $10. You need 52.00% of trades to win to break even. Deriv's quotes move.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 19:32 to 2026-12-07 19:43 UTC, Volatility 100 (1s) Index, $1 stake):** 100 trades, 51 won, 49 lost, net -$2.08 (-2.08% per $1 staked). Share won 51.0% (95% range 41.3% to 60.6%); break-even 52.08%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 14,215 trades, 50.39% won (break-even 52.08%), -3.25% per $1 staked (+-1.61 points, 2 standard errors). 54 of 142 stretches of 100 trades ended up.

On all six markets we downloaded (Volatility 10, 50 (1s), 75 (1s), 90 (1s), 100 and 100 (1s)): 70,914 trades, -3.06% per $1; 0 of 6 markets ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely to win. There is no "no loss" Deriv bot. Test it on a Demo account first.

## How to load it
Open Deriv Bot (bot.deriv.com) on your Demo account, choose Import, pick this .xml file, check the settings under "Run once at start", then press Run.

