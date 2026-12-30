Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Even Odd Deriv Bot v1.01

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the rules below.

| Version | File | SHA-256 | Note |
|---|---|---|---|
| v1.00 | FXC Even Odd Deriv Bot v1.00.xml | f4d5e66cc6f9cbc9539909daeefa888b22556392d8b32337e979c74fe79544bf | built 2026-12-03; the 1,000-trade demo test of 2026-12-07 runs on these rules |
| v1.01 | FXC Even Odd Deriv Bot v1.01.xml | 666845f1b7607ab6d0750bdf3e346bf4a987913de90ff6c456343c1f775c43b4 | built 2026-12-07; **ship this one**. Same trading rules; Duration 1 stored as a number block over its shadow (Deriv Bot resets a value kept only in a shadow after loading) and Contract Type "both" |

## What it trades
Volatility 100 (1s) Index. Trade type Digits, Even/Odd. Contract Type: Both, so the Purchase block can be set to
Even or Odd. Ships buying Even. Contracts of 1 tick.

## Rules
1. It buys Even on every new tick, one contract at a time. To buy Odd instead, change Even to Odd in the Purchase
   block under "2. Purchase conditions".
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

In Trade options: Duration 1 tick. The limits count from the moment you press Run, and each Run starts from zero.
Once the bot stops for the day, leave it.

## What Deriv pays
Deriv's own quote, 3 Dec 2026 17:50 UTC, $10 stake, Volatility 100 (1s): Even (or Odd) pays $19.23, so a trade
wins $9.23 or loses $10. The true chance is 50%; you need 52.0% to break even. The average result is -$0.385 per
$10 trade. Deriv's quotes move.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 08:21 to 2026-12-07 09:39 UTC, Volatility 100 (1s) Index, $1 stake):** 1,012 trades, 472 won, 540 lost, net -$105.76 (-10.45% per $1 staked). Share won 46.6% (95% range 43.6% to 49.7%); break-even 52.08%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 42,697 trades, 49.69% won (break-even 52.08%), -4.60% per $1 staked (+-0.93 points, 2 standard errors). 129 of 426 stretches of 100 trades ended up.

On all six markets we downloaded (Volatility 10, 50 (1s), 75 (1s), 90 (1s), 100 and 100 (1s)): 212,978 trades, -4.23% per $1; 0 of 6 markets ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can
predict the next digit. This bot follows fixed rules and stops at your limits. It does not make a trade more
likely to win.

