Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Accumulator Deriv Bot v1.00

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the published description of the strategy, not from any other maker's bot file.

| Version | File | SHA-256 |
|---|---|---|
| v1.00 | FXC Accumulator Deriv Bot v1.00.xml | 40fd2abda14f77f620dea1a01a8040c420553be4f365ec8bd0b6e41def55b070 |

## What it trades
Volatility 100 (1s) Index. Accumulators, Growth Rate 1% (Deriv Bot loads every Accumulator file at 1%).

## Rules
1. It buys one Accumulator contract on every tick (*Entry* "Every tick"), after *Entry ticks* calm ticks ("After calm ticks": each move under *Calm move percent* of the price), or right after a move of at least *Knock out move percent* (any other text). Take profit is Stake x *Take profit share*; with *Random target* 1 it is a new random *Random from* to *Random to* cents per $1 on every contract. Default: every tick, take profit 1% of the stake, which closes the contract after one tick.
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
| Take profit share | 0.01 | take profit as a share of the stake (0.01 = one tick at 1%) |
| Random target | 0 | 1 = a random take profit on every contract; 0 = no |
| Random from | 1 | lowest random take profit, cents per $1 |
| Random to | 4 | highest, cents per $1 |
| Entry | Every tick | Every tick, After calm ticks, or any other text for after a knock-out move |
| Entry ticks | 3 | calm ticks needed |
| Calm move percent | 0.02 | a tick moving less than this percent is calm |
| Knock out move percent | 0.0433 | a move this big would have closed a 1% Accumulator (Deriv's barrier 0.0433%) |

## Published variants and what they did
Settings (Take profit share, Random target, Entry) for the variants found on the web, with their result per $1 staked on 24 hours of real ticks: six markets for digit and Rise/Fall rules, Volatility 100 (1s) for Accumulators and Higher/Lower:

| Variant | Settings | Per $1 staked |
|---|---|---|
| every tick, take profit 1% (default; the FXC Accumulator One Tick rule) | 0.01, 0, Every tick | -0.44% (28,465 trades on Volatility 100 (1s), run like a bot) |
| take profit 4% (4 ticks) | 0.04, 0, Every tick | -2.25% (14,443 trades, run like a bot) |
| random 1-4 cents per $1 | 0.01, 1, Every tick | -1.28% (19,142 trades, run like a bot) |
| after 3 calm ticks | 0.01, 0, After calm ticks | next tick inside 98.50% of 40,120 starts (98.51% at any tick): no change |
| right after a knock-out | 0.01, 0, After knock out | next tick inside 98.60% of 1,290 starts: no change |

The take-profit variants were run like a bot on 24 hours of real Volatility 100 (1s) ticks; the calm and knock-out entries were judged by the next tick's chance of staying inside Deriv's barrier.

## What Deriv pays
Deriv's 1% barrier on Volatility 100 (1s) (quote of 7 Dec 2026, 14:40 UTC) is +-0.0433% of the previous price. A one-tick contract wins 1% of the stake; it needs the tick to stay inside 99.01% of the time to break even, and 98.51% of 86,403 real ticks stayed inside.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 19:43 to 2026-12-07 19:50 UTC, Volatility 100 (1s) Index, $1 stake):** 100 trades, 100 won, 0 lost, net $1.00 (+1.00% per $1 staked). Share won 100.0% (95% range 96.3% to 100.0%); break-even 99.01%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 28,465 trades, 98.57% won (break-even 99.01%), -0.44% per $1 staked (+-0.14 points, 2 standard errors). 75 of 284 stretches of 100 trades ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely to win. There is no "no loss" Deriv bot. Test it on a Demo account first.

## How to load it
Open Deriv Bot (bot.deriv.com) on your Demo account, choose Import, pick this .xml file, check the settings under "Run once at start", then press Run.

