# UTT UPGRADED 2026 — Upgrade Report

Generated 2026-09-08 · Source folder: ULTIMATE BLOCKS BRANDING & LICENSE LOCK · Target sites: dbot.ultimatedigits.ai + ultimateblocks.tools

**268 bots upgraded**, 2 byte-identical duplicates folded into one file, 1 unrecoverable source file(s).

Every output file cleared all five verification rungs: XML structure, live-site block vocabulary (both registries captured 2026-09-08), a rendered Blockly load against Deriv's own block definitions plus the sites' extra block definitions with **zero block loss**, and the pre-run mandatory-block check. One file was additionally loaded inside the live dbot.ultimatedigits.ai Blockly (289/289 blocks).

## What every bot now carries

- **UTT licence lock** — the stake passes through `licensed stake … for ultimateblocks.tools | dbot.ultimatedigits.ai`. On any other host the platform refuses the stake and stops the bot; deleting the block removes the stake, so the strategy will not run without it.
- **UTT branding** — start-up notifications (bot name, Ultimate Trading Tools, ultimatetrading.tools, Telegram @Ultimate_Trading_Tools) and a `UTT | Bot Name` variable. All settings are grouped as `UTT | …` variables at the top of *Run once at start*.
- **UTT Money-Management suite** — `UTT | MM System (0-7)`: 0 Flat · 1 Martingale (default, `UTT | Martingale Multiplier`) · 2 D'Alembert · 3 Oscar's Grind · 4 1-3-2-6 · 5 Reverse Martingale · 6 Reverse D'Alembert · 7 the bot's own original staking logic. Capped by `UTT | Max Stake`, floored at 0.35, reset to base after `UTT | Loss Streak Reset` consecutive losses. Runs as the `UTT | Money Management` function at the top of *After purchase*.
- **Outer safety guard** — `UTT | Take Profit` / `UTT | Stop Loss` on total session profit; when either is hit the bot notifies and stops, and the original strategy logic (including its trade-again) only runs while inside the limits. Values were lifted from the bot's own TP/SL variables where it had them.
- **Market toggles** (Volatility bots) — the sites' own *Alternate markets* (rotate through every Volatility index every N runs) and *Scan all volatility markets* trade parameters, off by default, switched on where a bot used the old fork market-switcher.
- **Live-checked markets and durations** — trade types verified against Deriv `contracts_for` for every symbol family (Volatility 1s/2s, Jump, Step, Boom/Crash, Bull/Bear, Range Break); durations forced into the live windows (digits 1 tick, Higher/Lower · Touch · Reset · Asians 5–10 ticks, Only Ups/Downs 2–5 ticks, 15 s minimum for Rise/Fall seconds).

## Families

| Trade type | Bots |
|---|---|
| overunder | 106 |
| callput | 37 |
| evenodd | 26 |
| accumulator | 23 |
| matchesdiffers | 22 |
| reset | 17 |
| callputequal | 16 |
| higherlower | 13 |
| touchnotouch | 4 |
| asians | 3 |
| runs | 1 |

| Market | Bots |
|---|---|
| R_100 | 96 |
| 1HZ10V | 34 |
| R_10 | 23 |
| R_25 | 21 |
| 1HZ100V | 17 |
| R_75 | 17 |
| R_50 | 13 |
| RDBULL | 10 |
| 1HZ75V | 8 |
| 1HZ50V | 6 |
| RDBEAR | 6 |
| 1HZ25V | 5 |
| JD10 | 2 |
| JD25 | 1 |
| BOOM300N | 1 |
| BOOM500 | 1 |
| BOOM600 | 1 |
| BOOM900 | 1 |
| JD50 | 1 |
| JD75 | 1 |
| stpRNG5 | 1 |
| stpRNG | 1 |
| JD100 | 1 |

## Per-bot notes

Three panels per bot: **Would have broken** (what the new sites would have rejected or silently dropped, and the repair) · **Strategy changes** (market / duration decisions) · **Warnings**. UTT additions are identical for every bot and are listed once above; only the per-bot MM defaults are shown.

### +007_DIGIT_BOND_ULTIMATE-DBOT

`overunder` on `1HZ10V` · duration `1t` · from `+007_DIGIT_BOND_ULTIMATE-DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.56, multiplier 3.3, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 111

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### 0,1 2 Rush-Hour Digit Over Ai D_Bot

`overunder` on `R_100` · duration `1t` · from `0,1 2 Rush-Hour Digit Over Ai D_Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 10, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 100 / UTT | Stop Loss 999

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### 10- Stat Reset Accumulator Ultimate DBot

`accumulator` on `R_100` · duration `accumulator` · from `10- Stat Reset Accumulator Ultimate DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 64, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### 2-L-D-Master -Check B-Bot Ai Strategy

`matchesdiffers` on `R_100` · duration `1t` · from `2-L-D-Master -Check B-Bot Ai Strategy.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 4, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2 / UTT | Stop Loss 100

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 2 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 2 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### 2025 END - OVER DIGITS ULTIMATE DBOT

`overunder` on `R_100` · duration `1t` · from `2025 END - OVER DIGITS ULTIMATE DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 10, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 100

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### 221-Binary Spin Over 1 Bulk Trades Version

`overunder` on `R_25` · duration `1t` · from `221-Binary Spin Over 1 Bulk Trades Version.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase; NOTE 1 of them used bulk (multiple contracts) mode, which stock purchase cannot do — one contract per run now

**Warnings**

- Bulk-trade mode (several contracts per signal) is not possible with stock blocks; the bot buys one contract per signal. Raise UTT | Base Stake to match the old exposure if wanted.

### 3-LD-Master-Check-Strategy Ai B-Bot

`matchesdiffers` on `R_100` · duration `1t` · from `3-LD-Master-Check-Strategy Ai B-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 3, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2 / UTT | Stop Loss 100

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 2 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 2 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### 4-4 Over-Under Deriv Ai D-Bot

`overunder` on `1HZ100V` · duration `1t` · from `4-4 Over-Under Deriv Ai D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 10

**Would have broken**

- 2 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### 6th DIGIT SENSE OVER 1 &2 ULTIMATE AUTO D-BOT

`overunder` on `1HZ50V` · duration `1t` · from `6th DIGIT SENSE OVER 1 &2 ULTIMATE AUTO D-BOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 11

**Would have broken**

- 4 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### 7_Sequence Digits Ai DBot

`overunder` on `R_100` · duration `1t` · from `7_Sequence Digits Ai DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.75, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 7 / UTT | Stop Loss 999

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration 7 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### 7th Estate Ai Deriv D-Bot V1.01

`overunder` on `R_75` · duration `1t` · from `7th Estate Ai Deriv D-Bot V1.01 .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 10, multiplier 3, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 30 / UTT | Stop Loss 20

### 808-Digit Lane Ai D-Bot

`overunder` on `R_10` · duration `1t` · from `808-Digit Lane Ai D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.61, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 25

### MARKET AUTO CHANGER_- OVER DBOT Mobile Version1.01

`overunder` on `1HZ10V` · duration `1t` · from `_MARKET AUTO CHANGER_- OVER DBOT Mobile Version1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 5.5, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 30
- Trade-parameter toggles: "Alternate markets" (rotate through all Volatility indices every N runs) — switched ON to replace the old market switcher and "Scan all volatility markets" (off by default)

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 3 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- active_symbol_changer (fork market switcher) is not registered on the new sites -> replaced by the sites' own "Alternate markets" trade parameter (rotates through all Volatility indices every run)

### MARKET AUTO CHANGER_- OVER DBOT V1.01

`overunder` on `1HZ10V` · duration `1t` · from `_MARKET AUTO CHANGER_- OVER DBOT V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 199 / UTT | Stop Loss 30
- Trade-parameter toggles: "Alternate markets" (rotate through all Volatility indices every N runs) — switched ON to replace the old market switcher and "Scan all volatility markets" (off by default)

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 3 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- active_symbol_changer (fork market switcher) is not registered on the new sites -> replaced by the sites' own "Alternate markets" trade parameter (rotates through all Volatility indices every run)

### RESET_PUT MARKET AUTO CHANGER_DBOT V1.01

`reset` on `1HZ10V` · duration `10t` · from `_RESET_PUT MARKET AUTO CHANGER_DBOT V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 3.4, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 30
- Trade-parameter toggles: "Alternate markets" (rotate through all Volatility indices every N runs) — switched ON to replace the old market switcher and "Scan all volatility markets" (off by default)

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 3 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- active_symbol_changer (fork market switcher) is not registered on the new sites -> replaced by the sites' own "Alternate markets" trade parameter (rotates through all Volatility indices every run)

### Accumulator Stats + Technical Analysis Ai D-Bot V1.01

`accumulator` on `R_100` · duration `accumulator` · from `Accumulator Stats + Technical Analysis Ai D-Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 50

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Accumulators 1s Speed DBot

`accumulator` on `1HZ100V` · duration `accumulator` · from `Accumulators 1s Speed DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5, multiplier 3, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2 / UTT | Stop Loss 35

**Would have broken**

- 2 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### ALPHA AUTOMATER D_BOT

`overunder` on `R_100` · duration `1t` · from `ALPHA AUTOMATER D_BOT (2).xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 10, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 100 / UTT | Stop Loss 1000

### Asians Sequence Edge DBot

`asians` on `R_100` · duration `10t` · from `Asians Sequence Edge DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### AUTO-MATIC-MOST-FREQUENT-MATCH-DIGITS D-BOT v1.02

`matchesdiffers` on `RDBULL` · duration `1t` · from `AUTO-MATIC-MOST-FREQUENT-MATCH-DIGITS D-BOT v1.02.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for matchesdiffers)

### Axis Accumulator DBot V1.02

`accumulator` on `R_100` · duration `accumulator` · from `Axis Accumulator DBot V1.02.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Bear Reversion D-Bot With Timer 1 tick

`callput` on `RDBEAR` · duration `1t` · from `Bear Reversion D-Bot With Timer 1 tick.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### BEAR_INDEX_MARKET_AUTO-MATIC DIGIT MATCH D-BOT

`matchesdiffers` on `RDBEAR` · duration `1t` · from `BEAR_INDEX_MARKET_AUTO-MATIC DIGIT MATCH D-BOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for matchesdiffers)

### Binary 1X King pro DBot

`matchesdiffers` on `R_50` · duration `1t` · from `Binary 1X King pro DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 50, multiplier 2.1, max stake 3200, loss-streak reset 6
- Guard: UTT | Take Profit 500 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration 6 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)
- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)
- duration 2 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### BINARY Z0U8 REACTOR HFT ULTIMATE D-BOT -REFINED VERSION

`overunder` on `1HZ10V` · duration `1t` · from `BINARY Z0U8 REACTOR  HFT ULTIMATE D-BOT -REFINED VERSION.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 3.8, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 111

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Binary Z0U8 Reactor HFT Ultimate D-Bot

`overunder` on `1HZ10V` · duration `1t` · from `Binary Z0U8 Reactor HFT Ultimate D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 3.8, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 1

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Bingo Digit -Differs- Jump Edition. DBot

`matchesdiffers` on `JD25` · duration `1t` · from `Bingo Digit -Differs- Jump Edition. DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 10, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 50 / UTT | Stop Loss 50

**Would have broken**

- last_digits_condition on the new sites has no compare-value socket (it silently defaults to 4) -> rebuilt with stock list blocks so the original threshold is kept
- last_digits_condition on the new sites has no compare-value socket (it silently defaults to 4) -> rebuilt with stock list blocks so the original threshold is kept
- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 2 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- active_symbol_changer (fork market switcher) is not registered on the new sites -> replaced by the sites' own "Alternate markets" trade parameter (rotates through all Volatility indices every run)

**Warnings**

- old market switcher removed; Alternate-markets toggle only works on Volatility (continuous) indices

### Bollinger Momentum - Elite DBot

`callputequal` on `R_100` · duration `1m` · from `Bollinger Momentum - Elite DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2.5 / UTT | Stop Loss 10

### Boom & Crash 300 Accumulators Ultimate D_Bot

`accumulator` on `BOOM300N` · duration `accumulator` · from `Boom & Crash 300 Accumulators Ultimate D_Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 4, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Boom - Crash 500 Accumulators_Ultimate D_Bot Set

`accumulator` on `BOOM500` · duration `accumulator` · from `Boom - Crash 500 Accumulators_Ultimate D_Bot  Set.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Boom - Crash 600 Accumulators_Ultimate D_Bot Set

`accumulator` on `BOOM600` · duration `accumulator` · from `Boom - Crash 600 Accumulators_Ultimate D_Bot  Set.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- market BOOM500 -> BOOM600 (file name says BOOM600; accumulators are live on this Boom/Crash index at 1-5% growth)

### Boom - Crash 900 Accumulators_Ultimate D_Bot Bulk Mode Set

`accumulator` on `BOOM900` · duration `accumulator` · from `Boom - Crash 900 Accumulators_Ultimate D_Bot  Bulk Mode Set.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 9, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase; NOTE 2 of them used bulk (multiple contracts) mode, which stock purchase cannot do — one contract per run now
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Warnings**

- Bulk-trade mode (several contracts per signal) is not possible with stock blocks; the bot buys one contract per signal. Raise UTT | Base Stake to match the old exposure if wanted.

### Bull Index Mean Reversion D-Bot

`callput` on `RDBULL` · duration `1t` · from `Bull Index Mean Reversion D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Bungee-Jump Even Digits Ai Bot

`evenodd` on `JD50` · duration `1t` · from `Bungee-Jump Even Digits Ai Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 34 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### Bungee-Jump Odd Digits Ai Bot V1.01

`evenodd` on `JD10` · duration `1t` · from `Bungee-Jump Odd Digits Ai Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 34 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### Call-Put Equals Normal Bot

`callputequal` on `R_75` · duration `1t` · from `Call-Put Equals Normal Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 50

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 26 Binary-Bot value-style indicator block(s) (sma/ema/rsi/bb/macd) are not registered on the new sites -> rebuilt as Deriv indicator statements writing a variable
- 4 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 52 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### ChoCH-Signal Ai D-Bot 101

`callput` on `R_25` · duration `1t` · from `ChoCH-Signal Ai D-Bot 101.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 200

### Chronograph Differ Digits Ai D_Bot

`matchesdiffers` on `R_100` · duration `1t` · from `Chronograph Differ Digits Ai D_Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 2 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Chronograph Safe Martingale Ai D-Bot

`matchesdiffers` on `R_100` · duration `1t` · from `Chronograph Safe Martingale Ai D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 2 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Cold Digit Sniper Ultimate D_Bot

`overunder` on `R_25` · duration `1t` · from `Cold Digit Sniper Ultimate D_Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 7 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### COLD DIGITS - SNIPER ULTIMATE DBOT - Refined

`overunder` on `R_100` · duration `1t` · from `COLD DIGITS - SNIPER ULTIMATE DBOT - Refined.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Common_Wealth_Digits Premium D_Bot

`overunder` on `R_25` · duration `1t` · from `Common_Wealth_Digits Premium D_Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.7, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 50

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Common_Wealth_OU Digits Ai D-Bot V2.01

`overunder` on `R_25` · duration `1t` · from `Common_Wealth_OU Digits Ai D-Bot V2.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.7, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 50

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Dandelion Over Under DBot V2.0

`overunder` on `R_100` · duration `1t` · from `Dandelion Over Under DBot V2.0.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 1000

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### DANDELION REBORN V2.0 NO V.H

`overunder` on `R_100` · duration `1t` · from `DANDELION REBORN V2.0 NO V.H.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 10, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 1000

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### DANDELION- UNDER 5 DIGITS ULTIMATE DBOT

`overunder` on `R_100` · duration `1t` · from `DANDELION- UNDER 5 DIGITS ULTIMATE DBOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 10, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Deleon Chart Analysis Binary D-Bot

`evenodd` on `R_10` · duration `1t` · from `Deleon Chart Analysis Binary D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for evenodd)

### DIFFER SPARK MARTINGALE EDITION D-BOT

`matchesdiffers` on `1HZ10V` · duration `1t` · from `DIFFER SPARK MARTINGALE EDITION D-BOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 10, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 2 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 4 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### DIFFER SPARK ULTIMATE D-BOT

`matchesdiffers` on `1HZ10V` · duration `1t` · from `DIFFER SPARK ULTIMATE D-BOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 10, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Differ Split Ai DBOT - (Semi Manual)

`matchesdiffers` on `R_10` · duration `1t` · from `Differ Split Ai DBOT - (Semi Manual) .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 4, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Digit - Accumulation Mobile DBot

`overunder` on `1HZ10V` · duration `1t` · from `Digit - Накопление Mobile DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Digit - Accumulation UNDER 9 DBot

`overunder` on `R_10` · duration `1t` · from `Digit - Накопление UNDER 9 DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Digit Direction Ai D_Bot Update-V1.02

`overunder` on `1HZ50V` · duration `1t` · from `Digit Direction Ai D_Bot Update-V1.02.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 9 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Digit Direction Ai D_Bot V1.01

`overunder` on `R_75` · duration `1t` · from `Digit Direction Ai D_Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 9 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Digit Matches (extended Fibonacci) (Ai D-Bot)

`matchesdiffers` on `R_100` · duration `1t` · from `Digit Matches (extended Fibonacci) (Ai D-Bot).xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Digit Theta D-Bot Software -Ultimate Version 1.01

`overunder` on `R_100` · duration `1t` · from `Digit Theta D-Bot Software -Ultimate Version 1.01 .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 11.1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 100 / UTT | Stop Loss 999

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Digit Under Percentage Auto-Analysis Ai Bot

`overunder` on `1HZ25V` · duration `1t` · from `Digit Under Percentage Auto-Analysis Ai Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.36, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 40

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 7 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 17 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration 8 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### DIGIT-CIPHER_-Fake Loss Version 2.0

`overunder` on `1HZ50V` · duration `1t` · from `DIGIT-CIPHER_-Fake Loss Version 2.0.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Digit-Over- Percentage Auto Analysis Ai Bot

`overunder` on `1HZ10V` · duration `1t` · from `Digit-Over- Percentage Auto Analysis Ai Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.36, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 40

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 7 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 17 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration 2 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Digit_Differential Ultimate D_Bot V1.01

`matchesdiffers` on `R_100` · duration `1t` · from `Digit_Differential Ultimate D_Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### DIGIT_DODGER x10 DBOT v1.01

`matchesdiffers` on `R_100` · duration `1t` · from `DIGIT_DODGER x10 DBOT v1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 10 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### DigitTron D-Bot Software

`overunder` on `R_100` · duration `1t` · from `DigitTron D-Bot Software .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Divisible By 3 & 7 Even Odd Trick Ai D-Bot

`evenodd` on `R_100` · duration `1t` · from `Divisible By 3 & 7 Even Odd Trick Ai D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 350 / UTT | Stop Loss 99999

### DOUBLE_AGENT_REFINED OVER 2-4 DBOT

`overunder` on `1HZ100V` · duration `1t` · from `DOUBLE_AGENT_REFINED OVER 2-4 DBOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Drag-Race Digits Ai D-Bot

`overunder` on `1HZ100V` · duration `1t` · from `Drag-Race Digits Ai D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Dragon-Bot by Alpha Snique 2025

`overunder` on `R_100` · duration `1t` · from `Dragon-Bot by Alpha Snique 2025.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 8 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### EVEN -- STOCK PROPABILITY DBOT V1.02

`evenodd` on `1HZ100V` · duration `1t` · from `EVEN -- STOCK PROPABILITY DBOT V1.02.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for evenodd)

### Even Odd Dice Bot

`evenodd` on `R_100` · duration `1t` · from `Even Odd Dice Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 10

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 4 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 1 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for evenodd)

### EVEN ODD POACHER DIGITS DBOT SOFTWARE

`evenodd` on `R_100` · duration `1t` · from `EVEN ODD POACHER DIGITS DBOT SOFTWARE.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### EVEN ODD STAT FLOW INTELLIGENCE ULTIMATE DBOT

`evenodd` on `R_100` · duration `1t` · from `EVEN ODD STAT FLOW INTELLIGENCE ULTIMATE DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 24 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### EVEN-DIGITS VOYAGER ULTIMATE D-BOT v1.01

`evenodd` on `R_10` · duration `1t` · from `EVEN-DIGITS VOYAGER ULTIMATE D-BOT v1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for evenodd)

### Even-Odd Nostalgia Ai B-Bot

`evenodd` on `JD10` · duration `1t` · from `Even-Odd Nostalgia Ai B-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 25

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 7 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 3 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration 6 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Even-Odd Nuclear Strategy Ai DBOT V1.01

`evenodd` on `R_100` · duration `1t` · from `Even-Odd Nuclear Strategy Ai DBOT V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for evenodd)

### Even-Odd- Identifier Logic D-Bot

`evenodd` on `R_50` · duration `1t` · from `Even-Odd- Identifier Logic D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### EVEN-ODD_EDGE-PICKER-ULTIMATE DBOT

`evenodd` on `1HZ10V` · duration `1t` · from `EVEN-ODD_EDGE-PICKER-ULTIMATE DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 1.01, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 11 / UTT | Stop Loss 111

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 2 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 1 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for evenodd)

### Even-Ryde-Digit DBot

`callput` on `R_25` · duration `5t` · from `Even-Ryde-Digit DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Even-Ryde-Digitbot

`evenodd` on `R_25` · duration `1t` · from `Even-Ryde-Digitbot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 4 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- trade type category did not match the trade type -> set to digits
- 1 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration 5 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Even_Odd Time_Machine Digit Bot

`evenodd` on `R_100` · duration `1t` · from `Even_Odd Time_Machine Digit Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 25

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 7 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 1 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration 5 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Even_OddExpress_Auto_ Ultimate DBot V1.01

`evenodd` on `R_100` · duration `1t` · from `Even_OddExpress_Auto_ Ultimate DBot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 6 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Ghost Digits Hunter - Over 1 Edition Dbot

`overunder` on `R_100` · duration `1t` · from `Ghost Digits Hunter - Over 1 Edition Dbot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Greater-Than Candlesticks Ai Bot

`higherlower` on `R_100` · duration `5t` · from `Greater-Than Candlesticks Ai Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 10

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 1 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form

### High R.O.I Accumulator DBot V1.01

`accumulator` on `R_10` · duration `accumulator` · from `High R.O.I Accumulator DBot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 7, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 100 / UTT | Stop Loss 999

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Higher-Lower JET Candlestick Ai Ultimate D_Bot

`higherlower` on `R_25` · duration `6t` · from `Higher-Lower JET Candlestick Ai Ultimate D_Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.36, multiplier 7, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2 / UTT | Stop Loss 333

**Would have broken**

- 3 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### HL_Bull Runner DBot

`higherlower` on `RDBULL` · duration `5m` · from `HL_Bull Runner DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### HMA+ Bollinger_ FALL Technical Entry D_Bot

`callput` on `R_100` · duration `10t` · from `HMA+ Bollinger_ FALL Technical Entry D_Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### HMA+ Bollinger_ RISE Technical Entry D_Bot V1.01

`callput` on `R_25` · duration `10t` · from `HMA+ Bollinger_ RISE Technical Entry D_Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### HMA_FALL_Tick_Auto_Signal DBot

`callput` on `R_10` · duration `15s` · from `HMA_FALL_Tick_Auto_Signal DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### HMA_RISE_Tick Auto_Signal D_Bot

`callput` on `R_75` · duration `15s` · from `HMA_RISE_Tick Auto_Signal D_Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### HORIZON 26 DIGIT TRACKING DBOT (UNDER VERSION)

`overunder` on `R_100` · duration `1t` · from `HORIZON 26 DIGIT TRACKING DBOT (UNDER VERSION).xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 20

**Would have broken**

- 12 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### HORIZON 26 DIGIT TRACKING DBOT

`overunder` on `R_100` · duration `1t` · from `HORIZON 26 DIGIT TRACKING DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 20

**Would have broken**

- 12 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### House of Rise_Fall Auto_Bots

`callput` on `RDBULL` · duration `7t` · from `House of Rise_Fall Auto_Bots.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 7 / UTT | Stop Loss 999

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 4 Binary-Bot value-style indicator block(s) (sma/ema/rsi/bb/macd) are not registered on the new sites -> rebuilt as Deriv indicator statements writing a variable
- 5 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 3 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### House of Rise_Fall DBOT Version

`callput` on `RDBULL` · duration `7t` · from `House of Rise_Fall DBOT Version.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 999

### iRace Candlesticks Patterns Ai DBOT

`callputequal` on `R_100` · duration `1t` · from `iRace Candlesticks Patterns Ai DBOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### JEDAI EVEN ODD DBOT V1.01

`evenodd` on `R_100` · duration `1t` · from `JEDAI EVEN ODD DBOT V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.14, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 14 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### June Digits Binary Bot Ai

`overunder` on `R_100` · duration `1t` · from `June Digits Binary Bot Ai.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 3, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 8 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 6 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### LDP Switcher Scaler Ultimate D_Bot

`matchesdiffers` on `1HZ100V` · duration `1t` · from `LDP Switcher Scaler Ultimate D_Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 50

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### LDP_H.O.O.K Ultimate Digits 101

`matchesdiffers` on `R_100` · duration `1t` · from `LDP_H.O.O.K Ultimate Digits 101  .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for matchesdiffers)

### LINEAR DIVERGENCE PRO DBOT (FALL)

`higherlower` on `RDBULL` · duration `5t` · from `LINEAR DIVERGENCE PRO DBOT (FALL).xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### LINEAR DIVERGENCE PRO DBOT (HIGHER-RISE) MOBILE DBOT

`higherlower` on `RDBULL` · duration `5t` · from `LINEAR DIVERGENCE PRO DBOT (HIGHER-RISE) MOBILE DBOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Lithium Even Binary D-Bot Ai

`evenodd` on `R_10` · duration `1t` · from `Lithium Even Binary D-Bot Ai .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1.1, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 100 / UTT | Stop Loss 1000

### Low-Key Trend Pro B-Bot

`higherlower` on `1HZ25V` · duration `5t` · from `Low-Key Trend Pro B-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2 / UTT | Stop Loss 2

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 3 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 3 Binary-Bot value-style indicator block(s) (sma/ema/rsi/bb/macd) are not registered on the new sites -> rebuilt as Deriv indicator statements writing a variable
- 3 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 1 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### MACD_CROSSWAVE EQ PRO DBOT

`callputequal` on `R_100` · duration `1t` · from `MACD_CROSSWAVE EQ PRO DBOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 50 / UTT | Stop Loss 5

**Would have broken**

- 4 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### MARKET CHANGER UNDER DIGITS AUTO DBOT

`overunder` on `1HZ10V` · duration `1t` · from `MARKET CHANGER UNDER DIGITS AUTO DBOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 50 / UTT | Stop Loss 30
- Trade-parameter toggles: "Alternate markets" (rotate through all Volatility indices every N runs) — switched ON to replace the old market switcher and "Scan all volatility markets" (off by default)

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 3 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- active_symbol_changer (fork market switcher) is not registered on the new sites -> replaced by the sites' own "Alternate markets" trade parameter (rotates through all Volatility indices every run)

### MARKET-SWITCHING DIFFERS DBOT EDITION

`matchesdiffers` on `1HZ10V` · duration `1t` · from `MARKET-SWITCHING DIFFERS DBOT EDITION .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 50 / UTT | Stop Loss 30
- Trade-parameter toggles: "Alternate markets" (rotate through all Volatility indices every N runs) — switched ON to replace the old market switcher and "Scan all volatility markets" (off by default)

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 3 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- active_symbol_changer (fork market switcher) is not registered on the new sites -> replaced by the sites' own "Alternate markets" trade parameter (rotates through all Volatility indices every run)

### Master Bot V6 CEO Gatimu

`overunder` on `R_100` · duration `1t` · from `Master Bot V6 CEO Gatimu.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### MASTER BOT V6 UPGRADED D-Bot

`overunder` on `1HZ75V` · duration `1t` · from `MASTER BOT V6 UPGRADED D-Bot 💯💯💯.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 6

### MASTERKEY OVER & UNDER MOBILE D-Bot

`overunder` on `1HZ75V` · duration `1t` · from `MASTERKEY OVER & UNDER  MOBILE D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 50, multiplier 2.1, max stake 3200, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### MASTERKEY OVER & UNDER VIX (1S) ULTIMATE D-BOT V1.01

`overunder` on `1HZ75V` · duration `1t` · from `MASTERKEY OVER & UNDER VIX (1S) ULTIMATE D-BOT V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### MATCH-MATIC BINARY ALGO ULTIMATE D-BOT

`matchesdiffers` on `1HZ75V` · duration `1t` · from `MATCH-MATIC BINARY ALGO ULTIMATE D-BOT  (2).xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for matchesdiffers)

### Midas RF Binary Bot

`callput` on `R_25` · duration `1t` · from `Midas RF Binary Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 1.2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 50

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 3 Binary-Bot value-style indicator block(s) (sma/ema/rsi/bb/macd) are not registered on the new sites -> rebuilt as Deriv indicator statements writing a variable
- 7 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 2 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### MODEFIED-SR TICK RESET-CALL TECHNICAL D-BOT

`reset` on `R_75` · duration `10t` · from `MODEFIED-SR TICK RESET-CALL TECHNICAL D-BOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 8 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Modified Digit - Accumulation Ultimate DBot

`overunder` on `1HZ10V` · duration `1t` · from `Modified Digit - Накопление Ultimate DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### MODIFIED SR_TICK-RESET_PU-TECHNICAL DBOT V1.03

`reset` on `R_100` · duration `10t` · from `MODIFIED SR_TICK-RESET_PU-TECHNICAL DBOT V1.03.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 8 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Mr -S1_R1_Tick Cross Ai Bot

`callput` on `R_50` · duration `5t` · from `Mr -S1_R1_Tick Cross Ai Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 13 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 43 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### MULTI-PURPOSE ASIAN SCALPER DBOT SOFTWARE V1.02

`asians` on `1HZ75V` · duration `10t` · from `MULTI-PURPOSE ASIAN SCALPER DBOT SOFTWARE V1.02.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 3, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10000 / UTT | Stop Loss 10000

**Would have broken**

- 6 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### MULTI-PURPOSE ULTIMATE DBOT SOFTWARE V1.01

`reset` on `R_75` · duration `10t` · from `MULTI-PURPOSE ULTIMATE DBOT SOFTWARE V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 3, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10000 / UTT | Stop Loss 10000

**Would have broken**

- 6 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### NaNo% Digits - Under 6 Percentile Smart_Bot

`overunder` on `R_100` · duration `1t` · from `NaNo% Digits - Under 6 Percentile Smart_Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 6 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 6 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### NaNo_Burst HFT - Ultimate D_Bot 101

`overunder` on `1HZ75V` · duration `1t` · from `NaNo_Burst HFT - Ultimate D_Bot 101.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### New The 888 Binary Spin Ultimate DBot (Under Version)

`overunder` on `R_25` · duration `1t` · from `New The 888 Binary Spin Ultimate DBot (Under Version) .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### ODD - STOCK PROPABILITY DBOT V1.01

`evenodd` on `1HZ10V` · duration `1t` · from `ODD - STOCK PROPABILITY DBOT V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for evenodd)

### ODD-PRIME SEQUENCE-N DBOT SOFTWARE

`evenodd` on `1HZ75V` · duration `1t` · from `ODD-PRIME SEQUENCE-N DBOT SOFTWARE.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 5 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### ODD-VOYAGER ULTIMATE-AI D_BOT v1.01

`evenodd` on `R_100` · duration `1t` · from `ODD-VOYAGER ULTIMATE-AI D_BOT v1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for evenodd)

### ODD_Money Digits Ai D-Bot

`evenodd` on `R_100` · duration `1t` · from `ODD_Money Digits Ai D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 50

**Strategy changes**

- duration 5 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### OMNI STEALTH DIGIT DIFFERS DBOT

`matchesdiffers` on `1HZ10V` · duration `1t` · from `OMNI STEALTH DIGIT DIFFERS DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 30
- Trade-parameter toggles: "Alternate markets" (rotate through all Volatility indices every N runs) — switched ON to replace the old market switcher and "Scan all volatility markets" (off by default)

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 3 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- active_symbol_changer (fork market switcher) is not registered on the new sites -> replaced by the sites' own "Alternate markets" trade parameter (rotates through all Volatility indices every run)

### OMNITRIX OVER-RIDE B-BOT

`callput` on `RDBEAR` · duration `5t` · from `OMNITRIX OVER-RIDE B-BOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 1 / UTT | Stop Loss 30

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 4 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 1 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### OMNITRIX OVER-RIDE DBOT

`callput` on `RDBEAR` · duration `5t` · from `OMNITRIX OVER-RIDE DBOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 1 / UTT | Stop Loss 30

### Over 0 Solitaire Ultimate Digit DBot Mobile Version

`overunder` on `R_100` · duration `1t` · from `Over 0 Solitaire Ultimate Digit DBot Mobile Version.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Over 0 Solitaire Ultimate Digit DBot V1.01

`overunder` on `R_100` · duration `1t` · from `Over 0 Solitaire Ultimate Digit DBot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Over 0 Under 8 Blizzard Recovery DBot

`overunder` on `R_75` · duration `1t` · from `Over 0 Under 8 Blizzard Recovery DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 4.5, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 4 / UTT | Stop Loss 10

**Would have broken**

- last_digits_condition on the new sites has no compare-value socket (it silently defaults to 4) -> rebuilt with stock list blocks so the original threshold is kept
- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### OVER 0 UNDER 9 ARBITRAGE ULTIMATE D-BOT

`overunder` on `1HZ10V` · duration `1t` · from `OVER 0 UNDER 9 ARBITRAGE ULTIMATE D-BOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 5

**Would have broken**

- 3 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 2 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 6 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Over 1 Under 8 Double Agent Series D_Bot

`overunder` on `1HZ100V` · duration `1t` · from `Over 1 Under 8 Double Agent Series D_Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1.55, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2 / UTT | Stop Loss 333
- Trade-parameter toggles: "Alternate markets" (rotate through all Volatility indices every N runs) — switched ON to replace the old market switcher and "Scan all volatility markets" (off by default)

**Would have broken**

- 3 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- active_symbol_changer (fork market switcher) is not registered on the new sites -> replaced by the sites' own "Alternate markets" trade parameter (rotates through all Volatility indices every run)

### Over 1 Under 8 Double_Agent Compounding Version 1.03

`overunder` on `1HZ10V` · duration `1t` · from `Over 1 Under 8 Double_Agent Compounding Version 1.03.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2 / UTT | Stop Loss 333
- Trade-parameter toggles: "Alternate markets" (rotate through all Volatility indices every N runs) — switched ON to replace the old market switcher and "Scan all volatility markets" (off by default)

**Would have broken**

- 3 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- active_symbol_changer (fork market switcher) is not registered on the new sites -> replaced by the sites' own "Alternate markets" trade parameter (rotates through all Volatility indices every run)

### OVER 1 Accumulation Ultimate D-Bot

`overunder` on `1HZ100V` · duration `1t` · from `OVER 1 Накопление Ultimate D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Over 3 Akili Ai Digit Bot V1.01

`overunder` on `R_10` · duration `1t` · from `Over 3 Akili Ai Digit Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 1.7, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 5 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 5 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Over 3 Akili Digits Ultimate D_Bot V1.03

`overunder` on `1HZ75V` · duration `1t` · from `Over 3 Akili Digits Ultimate D_Bot V1.03.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 20, multiplier 1.7, max stake 1280, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### OVER 3 DIGIT HACK Ultimate DBot

`overunder` on `R_75` · duration `1t` · from `OVER 3 DIGIT HACK Ultimate DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 1.5, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### OVER 5 DIGIT TIMER AI DBOT

`overunder` on `R_100` · duration `1t` · from `OVER 5  DIGIT TIMER AI DBOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 100

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### OVER 5 UNDER 5 ARBITRAGE ULTIMATE D-BOT

`overunder` on `R_100` · duration `1t` · from `OVER 5 UNDER 5 ARBITRAGE ULTIMATE D-BOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 5

**Would have broken**

- 3 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 2 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### OVER DIGITS CHAMBER AUTO Ai D-Bot

`overunder` on `R_10` · duration `1t` · from `OVER DIGITS CHAMBER AUTO Ai D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 10, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Over Guide Ultimate D-Bot

`overunder` on `R_100` · duration `1t` · from `Over Guide Ultimate D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 2 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### OVER UNDER 4 QUBITS ULTIMATE DBOT

`overunder` on `R_10` · duration `1t` · from `OVER UNDER 4 QUBITS ULTIMATE DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 25

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### OVER UNDER ARBITRAGE ULTIMATE_D-BOT V1.01

`overunder` on `1HZ10V` · duration `1t` · from `OVER UNDER ARBITRAGE ULTIMATE_D-BOT V1.01..xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 5

**Would have broken**

- 3 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 2 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### OVER UNDER MASTERKEY ULTIMATE D-BOT V1.01

`overunder` on `R_100` · duration `1t` · from `OVER UNDER MASTERKEY ULTIMATE D-BOT V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Over-2- Colony Ai D-Bot V1.01

`overunder` on `R_75` · duration `1t` · from `Over-2- Colony Ai D-Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 3, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 20

### Over-3-Juggler Ai-Binary Bot V1.01

`overunder` on `R_100` · duration `1t` · from `Over-3-Juggler Ai-Binary Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 8 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 6 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Over-3-Juggler Ai-D-Bot v1.01

`overunder` on `R_100` · duration `1t` · from `Over-3-Juggler Ai-D-Bot v1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Over-Digits Recon Auto DBOt

`overunder` on `1HZ10V` · duration `1t` · from `Over-Digits Recon Auto DBOt ✅️ .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### OVER-SELECTIVE DIGITS ULTIMATE DBOT MOD V1.01

`overunder` on `R_100` · duration `1t` · from `OVER-SELECTIVE DIGITS ULTIMATE DBOT MOD V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Over-Sight-Digit 2 Ai DBot

`overunder` on `1HZ10V` · duration `1t` · from `Over-Sight-Digit 2 Ai DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 0.5 / UTT | Stop Loss 30

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Over-Under Digit Hold Ai Binary Bot

`overunder` on `R_100` · duration `1t` · from `Over-Under Digit Hold Ai Binary Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.4, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 5 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 1 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Over1_Under8_Digit Switcher Ai DBot V1

`overunder` on `1HZ10V` · duration `1t` · from `Over1_Under8_Digit Switcher Ai DBot V1.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 3, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 100

**Would have broken**

- 3 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Over1Under 8 CROWN_SWITCH 1_8

`overunder` on `R_100` · duration `1t` · from `Over1Under 8 CROWN_SWITCH 1_8 .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Over2_Over4 DoubleAgent Digit DBot V1.01

`overunder` on `1HZ100V` · duration `1t` · from `Over2_Over4 DoubleAgent Digit DBot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Over_2 Alliance Digits Ai D_Bot

`overunder` on `JD75` · duration `1t` · from `Over_2 Alliance Digits Ai D_Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 1.7, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Over_2 Canopy. 9-Ticks Ai DBot

`overunder` on `R_100` · duration `1t` · from `Over_2 Canopy. 9-Ticks Ai DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.75, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 7 / UTT | Stop Loss 999

**Strategy changes**

- duration 9 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Pending Digits Ai Binary D-Bot

`overunder` on `R_100` · duration `1t` · from `Pending Digits Ai Binary D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 3.5, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 27

**Strategy changes**

- duration 2 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Powerline_Down_Trend D_Bot Version

`higherlower` on `R_75` · duration `5t` · from `Powerline_Down_Trend D_Bot Version.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 111

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### Powerline_Up_Trend_Binary_Bot

`higherlower` on `R_100` · duration `5t` · from `Powerline_Up_Trend_Binary_Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 111

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 1 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### Powerline_Up_Trend_D_Bot Version

`higherlower` on `R_25` · duration `5t` · from `Powerline_Up_Trend_D_Bot Version .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 111

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### PowerlineTrend Binary Bot (Downtrend) Version 1.01

`higherlower` on `R_100` · duration `5t` · from `PowerlineTrend Binary Bot (Downtrend) Version 1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 111

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 1 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### RED MOON DIGITS DBOT

`overunder` on `R_50` · duration `1t` · from `RED MOON DIGITS DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2.5 / UTT | Stop Loss 3

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### RED_MOON_DIGITS 2 ULTIMATE DBOT

`overunder` on `R_50` · duration `1t` · from `RED_MOON_DIGITS 2 ULTIMATE DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2.5 / UTT | Stop Loss 3

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### RESET CALL AUTO MARKET CHANGER V1.0.01

`reset` on `1HZ10V` · duration `10t` · from `RESET CALL AUTO MARKET CHANGER V1.0.01 .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 3.5, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 111
- Trade-parameter toggles: "Alternate markets" (rotate through all Volatility indices every N runs) — switched ON to replace the old market switcher and "Scan all volatility markets" (off by default)

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 3 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- active_symbol_changer (fork market switcher) is not registered on the new sites -> replaced by the sites' own "Alternate markets" trade parameter (rotates through all Volatility indices every run)

### RESET LUX Vix-Trend DBot FEB 02

`reset` on `R_100` · duration `20s` · from `RESET LUX Vix-Trend DBot FEB 02.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 6, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### RESET POINT PRO ULTIMATE DBOT

`reset` on `R_25` · duration `10t` · from `RESET POINT PRO ULTIMATE DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 4 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### Reset Rush MACD Pro - Momentum Ultimate DBot

`reset` on `R_100` · duration `10t` · from `Reset Rush MACD Pro - Momentum Ultimate DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.4, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 200

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### RESET VELOCITY ULTIMATE DBOT

`reset` on `1HZ100V` · duration `10t` · from `RESET VELOCITY ULTIMATE DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 6 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### Reset-Tick Planner Vix Ai D-Bot

`reset` on `R_10` · duration `5t` · from `Reset-Tick Planner Vix Ai D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Strategy changes**

- duration was a formula -> fixed to 5 tick(s) (strategy-honest window for reset)

### RF Candlestick Tracking D-Bot Software V1.01

`callput` on `1HZ50V` · duration `10t` · from `RF Candlestick Tracking D-Bot Software V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### RF CONTIGENCY DERIV D-BOT 1.0

`callput` on `RDBEAR` · duration `1t` · from `RF CONTIGENCY DERIV D-BOT 1.0.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### RF Equals Fusion Ai D-Bot 101

`callputequal` on `R_100` · duration `formula` · from `RF Equals Fusion Ai D-Bot 101 .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### RF Geo-Trend DBot Ai

`callput` on `R_100` · duration `10t` · from `RF Geo-Trend DBot Ai .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 999

### Rf Stellar BinaryBot

`callput` on `R_10` · duration `1t` · from `Rf Stellar BinaryBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.66, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 11 / UTT | Stop Loss 70

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 6 Binary-Bot value-style indicator block(s) (sma/ema/rsi/bb/macd) are not registered on the new sites -> rebuilt as Deriv indicator statements writing a variable
- 9 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form

### RF-Commas Bear-Trend Ai D-Bot

`callput` on `RDBEAR` · duration `1t` · from `RF-Commas Bear-Trend Ai D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### RF-Confluence Edge-Dbot

`callputequal` on `R_100` · duration `60s` · from `RF-Confluence Edge-Dbot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 50 / UTT | Stop Loss 80

### RF-Cosine Ai B_Bot V1.01

`callput` on `R_100` · duration `5t` · from `RF-Cosine Ai B_Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 2 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 10 Binary-Bot value-style indicator block(s) (sma/ema/rsi/bb/macd) are not registered on the new sites -> rebuilt as Deriv indicator statements writing a variable
- 1 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form

### RF_Bull-Ring Ai B-Bot V1.01

`callput` on `RDBULL` · duration `1t` · from `RF_Bull-Ring Ai B-Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.75, multiplier 10, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 999

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 14 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 7 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### RF_Nan0 Trend Detector Ai D_Bot V1.01

`callput` on `R_75` · duration `formula` · from `RF_Nan0 Trend Detector Ai D_Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Rise & Fall Candle-Edge_DBot

`callput` on `R_100` · duration `1m` · from `Rise & Fall Candle-Edge_DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 20

### Rise & Fall Price Bidder Ultimate D-Bot

`callput` on `R_100` · duration `6t` · from `Rise & Fall Price Bidder Ultimate D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 1.5, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Rise & Fall Price Bidder Ultimate Mobile D-Bot

`callput` on `R_100` · duration `6t` · from `Rise & Fall Price Bidder Ultimate Mobile D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 1.5, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Rise-Fal Tick Trend Switcher v1.01

`callputequal` on `R_25` · duration `formula` · from `Rise-Fal Tick Trend Switcher v1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 100

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Rise-Fall Chart Patterns Normal B-Bot

`callput` on `R_50` · duration `5t` · from `Rise-Fall Chart Patterns Normal B-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 5 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 13 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### Rise-Fall Tick Momentum Ai Dbot- (Reversal Mode)

`callput` on `R_10` · duration `10t` · from `Rise-Fall Tick Momentum Ai Dbot- (Reversal Mode).xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Rise-Fall Tick Momentum Ai Dbot- (Trend-Following Mode)

`callput` on `R_10` · duration `10t` · from `Rise-Fall Tick Momentum Ai Dbot- (Trend-Following Mode).xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Rise-Fall Tick Trend Switcher VIX 50 Edition

`callputequal` on `R_50` · duration `formula` · from `Rise-Fall Tick Trend Switcher VIX 50 Edition. .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 100

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Rise_Fall_Equals Antenna Ai Ultimate D_Bot

`callputequal` on `R_100` · duration `3m` · from `Rise_Fall_Equals Antenna Ai Ultimate D_Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### Risk-Manager Auto D-Bot

`callput` on `R_75` · duration `15s` · from `Risk-Manager Auto D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 999

### RS_Decline_Ai D-Bot

`higherlower` on `R_10` · duration `5t` · from `RS_Decline_Ai D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.75, multiplier 4, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 10

### RSI CenterLine Timed Entry Accumulator DBot

`accumulator` on `1HZ100V` · duration `accumulator` · from `RSI CenterLine Timed Entry Accumulator DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 4 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### RSI_Center_Line Accumulator Ai D_Bot V1.01

`accumulator` on `1HZ100V` · duration `accumulator` · from `RSI_Center_Line Accumulator Ai D_Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 4 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### S-Class Market Reset Ai Software B-Bot

`reset` on `1HZ10V` · duration `5t` · from `S-Class Market Reset Ai Software B-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 5 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 7 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 3 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration was a formula -> fixed to 5 tick(s) (strategy-honest window for reset)

### SELECTIVE UNDER DIGITS ULTIMATE PRO DBOT

`overunder` on `R_100` · duration `1t` · from `SELECTIVE UNDER DIGITS ULTIMATE PRO DBOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Signal Tick Ultimate Auto D_Bot

`callputequal` on `R_100` · duration `1t` · from `Signal Tick Ultimate Auto D_Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### SPOT_TREND_EQUALIZER PLAY DBOT v2.0.01

`callputequal` on `R_75` · duration `60s` · from `SPOT_TREND_EQUALIZER PLAY DBOT v2.0.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### SR_TICK-RESET_CALL TECHNICAL AUTO DBOT

`reset` on `R_75` · duration `10t` · from `SR_TICK-RESET_CALL TECHNICAL AUTO DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 8 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### SR_TICK-RESET_PU-TECHNICAL AUTO DBOT V1.02

`reset` on `R_100` · duration `10t` · from `SR_TICK-RESET_PU-TECHNICAL AUTO DBOT  V1.02.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 8 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Step- Vortex Equalizer D_Bot V1.01

`callputequal` on `stpRNG5` · duration `1t` · from `Step- Vortex Equalizer D_Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 50

### Step-100-500 Ai Vortex Bot V1.01

`callput` on `stpRNG` · duration `1t` · from `Step-100-500 Ai Vortex Bot V1.01 .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 50

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 4 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form

### Stoch-Touch Sniper Ultimate DBot

`touchnotouch` on `R_100` · duration `2m` · from `Stoch-Touch Sniper Ultimate DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 50

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 4 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### Stochastic Equilibrium Ultimate DBot

`callputequal` on `R_10` · duration `1m` · from `Stochastic Equilibrium Ultimate DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 8 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Sub_Nine_Under Digits Ultimate Auto_DBot V1.03

`overunder` on `1HZ10V` · duration `1t` · from `Sub_Nine_Under Digits Ultimate Auto_DBot  V1.03.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 999

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Sub_Zerr0_Digits Ultimate Auto_DBot V1.02

`overunder` on `1HZ100V` · duration `1t` · from `Sub_Zerr0_Digits Ultimate Auto_DBot  V1.02.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 999

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### SURGE BREAKER 5M DBot Strategy

`callputequal` on `R_100` · duration `5m` · from `SURGE BREAKER 5M DBot Strategy.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Tayari-Rf DBot

`callput` on `1HZ25V` · duration `1t` · from `Tayari-Rf DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.75, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### The 1% Accumulator Ultimate DBot V1.01

`accumulator` on `R_25` · duration `accumulator` · from `The 1% Accumulator Ultimate DBot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### THE 12X RECOVERY DIGIT SNIPER ULTIMATE DBOT

`matchesdiffers` on `R_50` · duration `1t` · from `THE 12X RECOVERY DIGIT SNIPER ULTIMATE DBOT.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 4 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for matchesdiffers)

### The 2% Accumulator Club Ultimate D_Bot Update

`accumulator` on `R_25` · duration `accumulator` · from `The 2% Accumulator Club Ultimate  D_Bot Update.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### THE 20% ANOMALY DIGIT D-BOT

`overunder` on `1HZ10V` · duration `1t` · from `THE 20% ANOMALY DIGIT D-BOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 2 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### The 222 Binary Spin Ultimate DBot

`overunder` on `R_25` · duration `1t` · from `The 222 Binary Spin Ultimate DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### The 3% Accumulator Club Ultimate D_Bot Set

`accumulator` on `R_100` · duration `accumulator` · from `The 3% Accumulator Club Ultimate  D_Bot Set.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 4, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### The 6th Sense Digit Auto DBot JUMP INDEX Settings

`overunder` on `JD100` · duration `1t` · from `The 6th Sense Digit Auto DBot JUMP INDEX Settings.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 3 / UTT | Stop Loss 11

**Would have broken**

- 4 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### The 6Th_Digit_Sense_Ultimate Auto_Dbot

`overunder` on `R_100` · duration `1t` · from `The 6Th_Digit_Sense_Ultimate Auto_Dbot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 2000

**Would have broken**

- 4 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### The 888 Binary Spin Ultimate DBot (Under Version)

`overunder` on `R_25` · duration `1t` · from `The 888 Binary Spin Ultimate DBot (Under Version) .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### The E_Zone_Signal Digit_DBot

`evenodd` on `R_50` · duration `1t` · from `The E_Zone_Signal Digit_DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 20 / UTT | Stop Loss 25

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### The O_Zone_Signal DBot

`evenodd` on `1HZ10V` · duration `1t` · from `The O_Zone_Signal DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 20 / UTT | Stop Loss 25

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### The_OVER_DRIVE Digits Ultimate D_Bot (Grinch_edition-2025)

`overunder` on `R_100` · duration `1t` · from `The_OVER_DRIVE Digits Ultimate D_Bot (Grinch_edition-2025) .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 100

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### The_UNDER_DRIVE Digits Ultimate D_Bot (Grinch_edition-2025)

`overunder` on `R_100` · duration `1t` · from `The_UNDER_DRIVE Digits Ultimate D_Bot (Grinch_edition-2025) .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 20 / UTT | Stop Loss 100

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Tick by Tick Ai Analyzer D_Bot Tool

`reset` on `R_100` · duration `5t` · from `Tick by Tick Ai Analyzer D_Bot Tool.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Tick Synapse Up-Trend Ai D-Bot V1.01

`callputequal` on `R_10` · duration `1t` · from `Tick Synapse Up-Trend Ai D-Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Tick-Resetter- Ai B-Bot V1.01

`reset` on `R_100` · duration `6t` · from `Tick-Resetter- Ai B-Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 12 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 8 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### Tick-Turbo Touch Upgrade D-Bot V3.0.1

`touchnotouch` on `R_10` · duration `2m` · from `Tick-Turbo Touch Upgrade D-Bot V3.0.1 .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Titanium Touch No Touch BBot

`touchnotouch` on `R_100` · duration `2m` · from `Titanium Touch No Touch BBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 50

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 3 Binary-Bot value-style indicator block(s) (sma/ema/rsi/bb/macd) are not registered on the new sites -> rebuilt as Deriv indicator statements writing a variable
- 2 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 2 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### Touchee Binary Ai D-Bot

`touchnotouch` on `R_25` · duration `2m` · from `Touchee Binary Ai D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 50 / UTT | Stop Loss 1000

### Trade Trekker

`higherlower` on `R_10` · duration `5t` · from `Trade Trekker.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.75, multiplier 4, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 10

### Trend Aspiration Call-Put Analysis Ai D-Bot

`callput` on `R_100` · duration `20s` · from `Trend Aspiration Call-Put Analysis Ai D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 0.35

### Trend Descend Ai DBot

`higherlower` on `R_10` · duration `10t` · from `Trend Descend Ai DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### TRIDROP_OVER_1 2 Mobile

`overunder` on `R_50` · duration `1t` · from `TRIDROP_OVER_1 2 Mobile.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 50, multiplier 2.1, max stake 3200, loss-streak reset 6
- Guard: UTT | Take Profit 30 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Tripple Digits Ultimate D-Bot Strategy

`overunder` on `R_100` · duration `1t` · from `Tripple Digits Ultimate D-Bot Strategy.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Tripple_Break_Digit Differ DBot

`matchesdiffers` on `1HZ100V` · duration `1t` · from `Tripple_Break_Digit Differ DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)
- duration 2 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Two-Mbili- Digit Over Ai D-Bot

`overunder` on `R_25` · duration `1t` · from `Two-Mbili- Digit Over Ai D-Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 30 / UTT | Stop Loss 1000

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)
- duration 2 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Ultimate Candle-Lit RF Ai DBot

`callput` on `RDBULL` · duration `50s` · from `Ultimate Candle-Lit RF Ai DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.35, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Ultimate Even ODD Switcher Ai DBot

`evenodd` on `R_100` · duration `1t` · from `Ultimate Even ODD Switcher Ai DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### Ultimate_AUTO_C4_VOLT__3__AI_PREMIUM_ROBOT_Mod

`overunder` on `1HZ10V` · duration `1t` · from `Ultimate_AUTO_C4_VOLT_🇬🇧_3_🇬🇧_AI_PREMIUM_ROBOT_Mod.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 1000

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Ultimates_Digit Differ Finale V24 Ai DBot

`matchesdiffers` on `1HZ25V` · duration `1t` · from `Ultimates_Digit Differ Finale V24 Ai DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Under Guide Ultimate D-Bot

`overunder` on `1HZ50V` · duration `1t` · from `Under  Guide Ultimate D-Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 2 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### UNDER 8 BURST - HFT MARTINGALE (NANO)_DBOT 101

`overunder` on `1HZ25V` · duration `1t` · from `UNDER 8 BURST - HFT MARTINGALE (NANO)_DBOT  101.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### UNDER 8 DIGIT-CIPHER_-Fake Loss Version 2.0

`overunder` on `1HZ50V` · duration `1t` · from `UNDER 8 DIGIT-CIPHER_-Fake Loss Version 2.0.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 2 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Under 9 Solitaire Ultimate Digit DBot

`overunder` on `R_100` · duration `1t` · from `Under 9 Solitaire Ultimate Digit DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 6 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### UNDER C4 DIGIT D-BOT

`overunder` on `R_100` · duration `1t` · from `UNDER C4 DIGIT D-BOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.45, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 20 / UTT | Stop Loss 50

**Would have broken**

- 4 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Under-8 Tripple Prediction Ai DBot (Safe-Mode)

`overunder` on `R_50` · duration `1t` · from `Under-8 Tripple Prediction Ai DBot  (Safe-Mode).xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 3, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### UNDER-DIGITS CHAMBER AUTO- Ai D-Bot V1.01

`overunder` on `R_10` · duration `1t` · from `UNDER-DIGITS CHAMBER AUTO- Ai D-Bot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 10, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Under-Rated Digits 9,8,7 Ai DBot

`overunder` on `1HZ10V` · duration `1t` · from `Under-Rated Digits 9,8,7 Ai DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 999

**Would have broken**

- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration was a formula -> fixed to 1 tick(s) (strategy-honest window for overunder)

### Unicorn Only Up-Down BinaryBot

`runs` on `R_100` · duration `2t` · from `Unicorn Only Up-Down BinaryBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 4 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 1 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### Up-Down Tick Advisor Ai Bot

`callputequal` on `RDBULL` · duration `15s` · from `Up-Down Tick Advisor Ai Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 50

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- fork risk_managment block is not registered on the new sites -> its martingale/TP/SL now live in the UTT MM variables
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Up-Down-Periodic-Trend Ai Bot

`callput` on `R_100` · duration `1m` · from `Up-Down-Periodic-Trend Ai Bot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.36, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 999

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 1 Binary-Bot value-style indicator block(s) (sma/ema/rsi/bb/macd) are not registered on the new sites -> rebuilt as Deriv indicator statements writing a variable
- 5 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 3 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### Up-Down-Periodic-Trend Ai DBot Version 1.01

`callput` on `R_100` · duration `1t` · from `Up-Down-Periodic-Trend Ai DBot Version 1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.36, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 7 / UTT | Stop Loss 999

### V100 Quant Pro- Systematic Under Digits DBot

`overunder` on `R_100` · duration `1t` · from `V100 Quant Pro- Systematic Under Digits DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 6, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- last_digits_condition on the new sites has no compare-value socket (it silently defaults to 4) -> rebuilt with stock list blocks so the original threshold is kept
- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

**Strategy changes**

- duration 2 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### V100 Quant Pro- Ultimate DBot

`overunder` on `R_100` · duration `1t` · from `V100 Quant Pro- Ultimate DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 6, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- last_digits_condition on the new sites has no compare-value socket (it silently defaults to 4) -> rebuilt with stock list blocks so the original threshold is kept
- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### VH-Over 0 Under 8 Blizzard DBot

`overunder` on `R_75` · duration `1t` · from `VH-Over 0 Under 8 Blizzard DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 5, multiplier 4.5, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 4 / UTT | Stop Loss 3

**Would have broken**

- last_digits_condition on the new sites has no compare-value socket (it silently defaults to 4) -> rebuilt with stock list blocks so the original threshold is kept
- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### VH_8_Under Digits Binary Bot Ultimate Version

`overunder` on `1HZ100V` · duration `1t` · from `VH_8_Under Digits Binary Bot Ultimate Version .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 2, multiplier 4, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 20
- Virtual Hook (paper-trade first) enabled with the original settings

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- VirtualHook fork vh_settings block is not registered on the new sites -> rebuilt with the sites' own Virtual Hook blocks (virtual losses before real trades / real wins before going back to virtual)

### Vix (1s) Over_3 Akili Digits Ai Bot {Mobile Version}

`overunder` on `1HZ10V` · duration `1t` · from `Vix (1s) Over_3 Akili Digits Ai Bot {Mobile Version}.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.45, multiplier 1.7, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify
- 5 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 5 duplicate block id(s) (one block silently overwrote another) -> re-keyed

**Strategy changes**

- duration 3 ticks -> 1 tick (digit contracts settle on the very next tick, which is the only window where last-digit analysis maps 1:1 to the outcome)

### Vix 10 Index - Axis Accumulator DBot

`accumulator` on `R_10` · duration `accumulator` · from `Vix 10 Index - Axis Accumulator DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Vix 10(1s) Reverse Axis Accumulator D_Bot 4.0

`accumulator` on `1HZ10V` · duration `accumulator` · from `Vix 10(1s) Reverse Axis Accumulator D_Bot 4.0.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Vix 100 (1s) Axis Accumulators D_Bot

`accumulator` on `1HZ100V` · duration `accumulator` · from `Vix 100 (1s) Axis Accumulators D_Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### VIX 50 MULTI-PURPOSE ASIAN SCALPER DBOT

`asians` on `R_50` · duration `10t` · from `VIX 50 MULTI-PURPOSE ASIAN SCALPER DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 3, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 30

**Would have broken**

- 6 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Vix 75 HMA Rise Bot Settings

`callput` on `R_75` · duration `15s` · from `Vix 75 HMA Rise Bot Settings.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### VIX BARRICADE ACCUMULATOR D-BOT V2.01

`accumulator` on `1HZ10V` · duration `accumulator` · from `VIX BARRICADE ACCUMULATOR D-BOT V2.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 3, multiplier 3, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 35

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Vix-25 Trend Hedge Strategy Bot Ai

`callput` on `R_25` · duration `5t` · from `Vix-25 Trend Hedge Strategy Bot Ai.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 111

**Would have broken**

- Binary Bot (2019) trade/tradeOptions dialect is not registered on the new sites -> rebuilt as Deriv trade_definition + trade_definition_tradeoptions
- 3 Binary-Bot value-style indicator block(s) (sma/ema/rsi/bb/macd) are not registered on the new sites -> rebuilt as Deriv indicator statements writing a variable
- 8 old-shape text_join / create-list block(s) would load with their pieces silently dropped -> rebuilt as the statement form
- 2 duplicate block id(s) (one block silently overwrote another) -> re-keyed

### VIX_100_1S_BARRICADE ACCUMULATOR ULTIMATE DBOT

`accumulator` on `1HZ100V` · duration `accumulator` · from `VIX_100_1S_BARRICADE ACCUMULATOR ULTIMATE DBOT .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 3, multiplier 3, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 35

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### VIX_10_1S_BARRICADE ACCUMULATOR MOBILE_DBOT V2.0

`accumulator` on `1HZ10V` · duration `accumulator` · from `VIX_10_1S_BARRICADE ACCUMULATOR MOBILE_DBOT V2.0.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 3, multiplier 3, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 35

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Vix_75_O-Zone Digit Signal D_Bot

`evenodd` on `R_75` · duration `1t` · from `Vix_75_O-Zone Digit Signal D_Bot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 20 / UTT | Stop Loss 25

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase

### VIX_BARRICADE_ACCUMULATOR AUTO_DBOT V2.0

`accumulator` on `1HZ10V` · duration `accumulator` · from `VIX_BARRICADE_ACCUMULATOR AUTO_DBOT V2.0.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 3, multiplier 3, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 5 / UTT | Stop Loss 35

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Vix_Under8_Base Ai DBot

`overunder` on `R_100` · duration `1t` · from `Vix_Under8_Base Ai DBot.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

### Zer0_G on Reset Accumulators D_Bot Strategy

`accumulator` on `R_50` · duration `accumulator` · from `Zer0_G on Reset Accumulators D_Bot Strategy.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 30, multiplier 2.1, max stake 1920, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Zero_G Stat Reset Accumulator Ultimate DBot V1.01

`accumulator` on `R_100` · duration `accumulator` · from `Zero_G Stat Reset Accumulator Ultimate DBot V1.01.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 2.1, max stake 64, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 1 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### ZM_Reset Trend Strategy Ultimate DBot

`reset` on `R_100` · duration `10t` · from `ZM_Reset Trend Strategy Ultimate DBot .xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 1, multiplier 1.2, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

### Reset Call _Put Watcher DBot

`reset` on `R_100` · duration `5t` · from `∇ Reset Call _Put Watcher DBot ▷.xml`

- MM defaults: UTT | MM System (0-7), default 1 (Martingale); base stake 0.5, multiplier 2.1, max stake 50, loss-streak reset 6
- Guard: UTT | Take Profit 10 / UTT | Stop Loss 20

**Would have broken**

- 2 apollo_purchase block(s) — rejected by the new sites ("unsupported elements") -> stock purchase
- 1 fork notification block(s) (btnotify/bt_notify/apollo_notify) -> stock notify

## Duplicates folded

- ALPHA AUTOMATER D_BOT.xml — byte-identical duplicate of ALPHA AUTOMATER D_BOT (2).xml
- MATCH-MATIC BINARY ALGO ULTIMATE D-BOT .xml — byte-identical duplicate of MATCH-MATIC BINARY ALGO ULTIMATE D-BOT  (2).xml

## Could not be upgraded

- Poverty X Pro DBot (Tradecity) .xml — file is empty / corrupted (all null bytes)
