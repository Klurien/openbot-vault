Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Staking Systems Deriv Bot v1.00

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the published description of the strategy, not from any other maker's bot file.

| Version | File | SHA-256 |
|---|---|---|
| v1.00 | FXC Staking Systems Deriv Bot v1.00.xml | 661bc988154d585a720a888aec6533deef4ad2164b25dfa0f9215418d7b2fd0f |

## What it trades
Volatility 100 (1s) Index. Digits, Even/Odd, contracts of 1 tick.

## Rules
1. It buys *Side* (Even or Odd) on every new tick. With Martingale on, the *Staking system* sets the next stake: Martingale (multiply after a loss), DAlembert (one Stake more after a loss, one less after a win), Oscars Grind (one Stake more after a win until a cycle earns one Stake), 1-3-2-6 (that sequence after wins) or Reverse Martingale (multiply after a win). Default: Even, flat stake.
2. After every trade it counts trades, wins, losses, the net result, the biggest drop from a high and the longest losing streak.
3. It stops itself when one more losing trade could take the run's loss past the Daily loss limit, when the net result reaches the Daily target, or after Max trades per run. Each Run starts from zero.
4. Every 10 trades it writes a scoreboard line in the Journal. When it stops it writes a summary line and plays Deriv Bot's "Job done" sound.
5. If Deriv returns an error that Deriv's engine does not retry by itself, the bot stops and shows it ("Restart last trade on error" is off).

**Martingale warning.** Martingale and the other staking systems are OFF in this file (Martingale on = false). Switched on, they raise the stake after a loss (or a win) for at most Martingale max steps, then start again at the Stake. They change how a losing streak ends, not the odds: in our test every system lost about the contract's own price per dollar staked, and the bigger stakes make each losing streak cost more. Keep the Daily loss limit small if you try one.

## Settings and defaults
Under "Run once at start", at the top. Text settings must be typed exactly as shown.

| Setting | Default | What it does |
|---|---|---|
| Stake | 1 | the same stake on every trade, in your account currency |
| Daily loss limit | 10 | the run stops before one more loss could take it past this |
| Daily target | 10 | the run stops when its net result reaches this |
| Max trades per run | 100 | the run stops after this many trades |
| Side | Even | Even or Odd |
| Martingale on | false | false (default) = flat stake; true = use the system |
| Staking system | Martingale | Martingale, DAlembert, Oscars Grind, 1-3-2-6 or Reverse Martingale |
| Martingale multiplier | 2 | used by Martingale and Reverse Martingale |
| Martingale max steps | 3 | the most steps above the Stake; then it starts again at the Stake |

## Published variants and what they did
Settings (Martingale on, system, multiplier) for the variants found on the web, with their result per $1 staked on 24 hours of real ticks: six markets for digit and Rise/Fall rules, Volatility 100 (1s) for Accumulators and Higher/Lower:

| Variant | Settings | Per $1 staked |
|---|---|---|
| Flat (default) | off | -3.6% to -4.0% per $ staked on Even |
| Martingale x2 | on, Martingale, 2 | -3.6% to -4.0% |
| DAlembert, Oscars Grind, 1-3-2-6, Reverse Martingale | on, each system | -3.6% to -4.0% |

## What Deriv pays
Deriv's own quote, 7 Dec 2026 14:40 UTC, $10 stake, Volatility 100 (1s): Even or Odd pays $19.23, so a trade wins $9.23 or loses $10. You need 52.00% of trades to win to break even. Deriv's quotes move.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 18:59 to 2026-12-07 19:07 UTC, Volatility 100 (1s) Index, $1 stake):** 129 trades, 58 won, 71 lost, net -$17.64 (-13.67% per $1 staked). Share won 45.0% (95% range 36.6% to 53.6%); break-even 52.08%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 42,697 trades, 49.69% won (break-even 52.08%), -4.60% per $1 staked (+-0.93 points, 2 standard errors). 129 of 426 stretches of 100 trades ended up.

On all six markets we downloaded (Volatility 10, 50 (1s), 75 (1s), 90 (1s), 100 and 100 (1s)): 212,978 trades, -4.23% per $1; 0 of 6 markets ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely to win. There is no "no loss" Deriv bot. Test it on a Demo account first.

## How to load it
Open Deriv Bot (bot.deriv.com) on your Demo account, choose Import, pick this .xml file, check the settings under "Run once at start", then press Run.

