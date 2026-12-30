Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Rise Fall Trend Deriv Bot v1.01

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the rules below.

| Version | File | SHA-256 | Note |
|---|---|---|---|
| v1.00 | FXC Rise Fall Trend Deriv Bot v1.00.xml | df9ce18a4fc93fc77a58a4a755094fd2dba2c5f7985f0bc1bd0746d5a8abf062 | built 2026-12-03; the 1,000-trade demo test of 2026-12-07 runs on these rules |
| v1.01 | FXC Rise Fall Trend Deriv Bot v1.01.xml | 115d6830fc42ba378ee5b94e8fc38eaaf151d7203c85aed740acdba971d1fb7f | built 2026-12-07; **ship this one**. Same trading rules; Duration 5 ticks stored as a number block over its shadow (Deriv Bot resets a value kept only in a shadow after loading) and Contract Type "both" |

## What it trades
Volatility 100 (1s) Index. Trade type Up/Down, Rise/Fall. Contracts of 5 ticks. Contract Type: Both.

## Rules
1. On each new tick the bot looks at the last four ticks. If each of the last three moves was up, it buys Rise.
   If each of the last three moves was down, it buys Fall. Otherwise it waits for the next tick. A tick equal to
   the one before breaks the streak.
2. Every trade uses the same stake. The stake never grows after a loss and never changes after a win.
3. After every trade it counts: trades, wins, losses, net result, the biggest drop from a high, the longest
   losing streak.
4. It stops itself when one more losing trade could take this run's loss past the Daily loss limit, when the net
   result reaches the Daily target, or after Max trades per run.
5. Every 10 trades it writes a scoreboard line in the Journal. When it stops it writes a summary line and plays
   Deriv Bot's "Job done" sound.
6. If Deriv returns an error that Deriv's engine does not retry by itself, the bot stops and shows it
   ("Restart last trade on error" is off).

## Settings and defaults
Under "Run once at start", at the top:

| Setting | Default | What it does |
|---|---|---|
| Stake | 1 | the same stake on every trade, in your account currency |
| Daily loss limit | 10 | the run stops before its loss can pass this |
| Daily target | 10 | the run stops when its net result reaches this |
| Max trades per run | 100 | the run stops after this many trades |

In Trade options: Duration 5 ticks. The limits count from the moment you press Run, and each Run starts from
zero. Once the bot stops for the day, leave it.

## What Deriv pays
Deriv's own quote, 3 Dec 2026 17:50 UTC, $10 stake, Volatility 100 (1s): Rise or Fall for 5 ticks pays $19.01,
so a trade wins $9.01 or loses $10. You need 52.6% winning trades to break even. On a random price Rise wins about
half the time, and a tie loses. At 50%, the average result is -$0.50 per $10 trade. Quotes move: re-pull before
quoting.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 08:22 to 2026-12-07 12:34 UTC, Volatility 100 (1s) Index, $1 stake):** 1,060 trades, 519 won, 541 lost, net -$73.90 (-6.97% per $1 staked). Share won 49.0% (95% range 46.0% to 52.0%); break-even 52.63%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 7,628 trades, 49.37% won (break-even 52.63%), -6.20% per $1 staked (+-2.18 points, 2 standard errors). 23 of 76 stretches of 100 trades ended up.

On all six markets we downloaded (Volatility 10, 50 (1s), 75 (1s), 90 (1s), 100 and 100 (1s)): 38,185 trades, -4.82% per $1; 0 of 6 markets ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can
predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely
to win.

