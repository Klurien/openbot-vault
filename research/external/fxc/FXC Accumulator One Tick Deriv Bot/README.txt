Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Accumulator One Tick Deriv Bot v1.00

**Approved for the Deriv bot strategies page (owner, 2026-12-07).** Built on 2026-12-07 as a candidate after the owner asked for "one" more bot following the
edge test. It has the smallest average loss per trade the test found on
Deriv. It still loses on average. Trade types are the owner's call (brief rule 9).

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the rules below.

| Version | File | SHA-256 | Note |
|---|---|---|---|
| v1.00 | FXC Accumulator One Tick Deriv Bot v1.00.xml | 5f762887a686c9427e6443162380635d7013bda571418665cd3dedb4944610cb | built 2026-12-07; loads in the live Deriv Bot exactly as built |

## What it trades
Volatility 100 (1s) Index. Trade type Accumulators, Growth Rate 1%. Take Profit is 1% of the stake, so every contract
closes after its first tick if the price stays inside Deriv's barrier (±0.0433% of the previous price at 1%). If
that tick breaks the barrier, the whole stake is lost.

## Rules
1. It buys one Accumulator contract on every new tick, one contract at a time.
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
| Stake | 1 | the same stake on every trade, in your account currency (Deriv's minimum for Accumulators is 1) |
| Daily loss limit | 10 | the run stops before its loss can pass this |
| Daily target | 10 | the run stops when its net result reaches this |
| Max trades per run | 100 | the run stops after this many trades |

In "Trade options": Growth Rate 1%, Take Profit = Stake x 0.01. Deriv Bot loads every Accumulator file at 1%,
whatever the file says (live import, 2026-12-07). You can switch Growth Rate by hand after loading: each contract
still closes after one tick, because one tick earns at least 1%.

## What Deriv pays
Deriv's own barrier (quote of 7 Dec 2026, 14:40 UTC) checked against 86,403 real ticks of Volatility 100 (1s), 6 to
7 Dec 2026:

| Growth Rate | A win pays | A tick stayed inside | Needed to break even | Average result per trade |
|---|---|---|---|---|
| 1% (as loaded) | +1% of the stake | 98.51% | 99.01% | -0.51% of the stake |
| 2% | +2% | 97.75% | 98.04% | -0.29% |
| 3% | +3% | 96.69% | 97.09% | -0.41% |
| 4% | +4% | 95.32% | 96.15% | -0.87% |
| 5% | +5% | 94.29% | 95.24% | -0.99% |

At 1%, a loss comes about once in 67 trades and costs as much as 100 wins. So most runs of a few dozen trades end
slightly up, but most runs of 100 end down (75 of 284 in the 24-hour replay, 2 of 10 in the live test), and the
losses arrive in single big steps. A short demo test can look profitable. Over many trades it is not.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 14:57 to 2026-12-07 16:05 UTC, Volatility 100 (1s) Index, $1 stake):** 1,000 trades, 982 won, 18 lost, net -$8.18 (-0.82% per $1 staked). Share won 98.2% (95% range 97.2% to 98.9%); break-even 99.01%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 28,465 trades, 98.57% won (break-even 99.01%), -0.44% per $1 staked (+-0.14 points, 2 standard errors). 75 of 284 stretches of 100 trades ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can
predict the next tick. There is no "no loss" Deriv bot. This bot follows fixed rules and stops at your limits. It
loses less per trade than the four digit and Rise/Fall bots (about -0.5% against -1.9% to -5.6%), and it still
loses.

