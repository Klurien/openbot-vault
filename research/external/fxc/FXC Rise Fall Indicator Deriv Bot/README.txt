Free Deriv Bot file from ForexCracked.com. The full test of all 17 bots, with every number: https://www.forexcracked.com/binary-options/best-deriv-bot-strategy/
Risk: trading Deriv's contracts can lose all the money you put in. Test on a Demo account first. No bot can predict Deriv's synthetic prices; this bot, like every bot we tested, loses on average over many trades.

# FXC Rise Fall Indicator Deriv Bot v1.00

Deriv Bot format (Blockly V10). Written from scratch by ForexCracked from the published description of the strategy, not from any other maker's bot file.

| Version | File | SHA-256 |
|---|---|---|
| v1.00 | FXC Rise Fall Indicator Deriv Bot v1.00.xml | 400c11be5f5dc92c7499fb62db7bd864264fb43419ece06ba2d611e8fb842dd8 |

## What it trades
Volatility 100 (1s) Index. Up/Down, Rise/Fall, contracts of 5 ticks.

## Rules
1. On each new tick it works out RSI over the last *RSI ticks* tick moves and Bollinger Bands over the last *Band ticks* ticks (*Band width* standard deviations). A low signal is RSI at or under *RSI low* and the price at or under the lower band (with *Need both* 0, either one); a high signal is the mirror. Reverse buys Rise on a low signal and Fall on a high one; Follow does the opposite. Default: RSI 14 at 30/70, bands 20 x 2, both needed, Reverse.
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
| RSI ticks | 14 | tick moves in the RSI |
| RSI low | 30 | RSI at or under this is low |
| RSI high | 70 | RSI at or over this is high |
| Band ticks | 20 | ticks in the Bollinger Bands |
| Band width | 2 | standard deviations from the middle |
| Need both | 1 | 1 = RSI and band; 0 = either |
| Mode | Reverse | Reverse (buy against the signal) or Follow |

## Published variants and what they did
Settings (RSI ticks, low, high, Band ticks, width, Need both, Mode) for the variants found on the web, with their result per $1 staked on 24 hours of real ticks: six markets for digit and Rise/Fall rules, Volatility 100 (1s) for Accumulators and Higher/Lower:

| Variant | Settings | Per $1 staked |
|---|---|---|
| RSI 30/70 and bands 20 x 2, Reverse (default) | 14, 30, 70, 20, 2, 1, Reverse | -6.52% (11,282 trades, run like a bot) |

On 1-minute candles, RSI (30/70, 20/80), moving-average crosses, Bollinger Bands, MACD and EMA(50), follow or fade, 5 ticks to 5 minutes: 36 variants, none made money while being picked or over the whole day.

## What Deriv pays
Deriv's own quote, 7 Dec 2026 14:40 UTC, $10 stake, Volatility 100 (1s): Rise (or Fall), 5 ticks pays $19.01, so a trade wins $9.01 or loses $10. You need 52.60% of trades to win to break even. Deriv's quotes move.

## Test results (2026-12-08)

**Live Demo test on Deriv (Deriv's own record, 2026-12-07 19:01 to 2026-12-07 19:29 UTC, Volatility 100 (1s) Index, $1 stake):** 50 trades, 29 won, 21 lost, net $5.10 (+10.20% per $1 staked). Share won 58.0% (95% range 44.2% to 70.6%); break-even 52.63%.

**Replay on 24 hours of real ticks** (Deriv's public feed; Volatility 100 (1s) from 6 Dec 14:36 to 7 Dec 14:36 UTC; the default rule run like a bot, one contract at a time, $1 stake, without the stop limits): on Volatility 100 (1s) 2,275 trades, 48.00% won (break-even 52.63%), -8.80% per $1 staked (+-3.98 points, 2 standard errors). 6 of 22 stretches of 100 trades ended up.

On all six markets we downloaded (Volatility 10, 50 (1s), 75 (1s), 90 (1s), 100 and 100 (1s)): 11,282 trades, -6.52% per $1; 0 of 6 markets ended up.

A short run can end up by luck. Over a full day of ticks this rule loses, because Deriv pays less than the true odds on every contract.

## Honest note
Deriv says its synthetic indices come from a cryptographically secure random number generator, so no bot can predict the next tick. This bot follows fixed rules and stops at your limits. It does not make a trade more likely to win. There is no "no loss" Deriv bot. Test it on a Demo account first.

## How to load it
Open Deriv Bot (bot.deriv.com) on your Demo account, choose Import, pick this .xml file, check the settings under "Run once at start", then press Run.

