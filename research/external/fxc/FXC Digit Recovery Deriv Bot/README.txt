Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Digit Recovery Deriv Bot v1.00

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the published description of the strategy, not from any other maker's bot file.

| Version | File | SHA-256 |
|---|---|---|
| v1.00 | FXC Digit Recovery Deriv Bot v1.00.xml | 465bab29ca3c35fce78627cf382262382cdee8e09e15553bddaceecd65ac7dee |

## What it trades
Volatility 100 (1s) Index. Digits, Over/Under, contracts of 1 tick.

## Rules
1. It buys the *Base contract* on every new tick. After a loss it switches to the *Recovery contract* until a trade wins, then goes back to the base contract. Default: Under 9 (wins on 0 to 8), and Under 5 (wins on 0 to 4, pays more) after a loss. The stake stays the same unless you switch Martingale on.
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
| Base contract | Under | Over or Under, bought normally |
| Base prediction | 9 | its barrier digit |
| Recovery contract | Under | Over or Under, bought after a loss until a win |
| Recovery prediction | 5 | its barrier digit |
| Martingale on | false | false (default) keeps the stake; true multiplies it after each loss |
| Martingale multiplier | 2 | how much the stake grows after a loss when Martingale is on |
| Martingale max steps | 3 | the most losses in a row the stake keeps growing for; then it starts again at the Stake |

## Published variants and what they did
Settings (Base / Recovery, Martingale, multiplier) for the variants found on the web, with their result per $1 staked on 24 hours of real ticks: six markets for digit and Rise/Fall rules, Volatility 100 (1s) for Accumulators and Higher/Lower:

| Variant | Settings | Per $1 staked |
|---|---|---|
| Under 9, Under 5 after a loss (default) | Under 9 / Under 5, off | -2.05% per $ staked |
| Over 1, Over 5 after a loss, x2 on Over 5 | Over 1 / Over 5, on, 2 | -4.14% |
| Under 8, Over 2 after a loss | Under 8 / Over 2, off | -2.26% |

## What Deriv pays
Deriv's own quote, 7 Dec 2026 14:40 UTC, $10 stake, Volatility 100 (1s): Under 9 pays $10.87, so a trade wins $0.87 or loses $10. You need 92.00% of trades to win to break even. Deriv's quotes move.
After a loss it buys Under 5, which pays $19.23 on $10 (break-even 52.00%).

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 18:01 to 2026-12-07 18:40 UTC, Volatility 100 (1s) Index, $1 stake):** 600 trades, 522 won, 78 lost, net $8.82 (+1.47% per $1 staked). Share won 87.0% (95% range 84.1% to 89.5%); break-even mixed payouts.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 42,697 trades, 83.28% won, -2.31% per $1 staked (+-0.48 points, 2 standard errors). 144 of 426 stretches of 100 trades ended up.

On all six markets we downloaded (Volatility 10, 50 (1s), 75 (1s), 90 (1s), 100 and 100 (1s)): 212,978 trades, -2.20% per $1; 0 of 6 markets ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely to win. There is no "no loss" Deriv bot. Test it on a Demo account first.

## How to load it
Open Deriv Bot (bot.deriv.com) on your Demo account, choose Import, pick this .xml file, check the settings under "Run once at start", then press Run.

