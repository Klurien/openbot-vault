# Free Deriv Trading Bots (XML)

**Eleven ready-made trading bots for Deriv, free.** Download the `.xml`, import it into any Deriv bot builder, change the market and stake, and run it. No payment, no Telegram group, no "contact me for the premium version."

Every bot here is also loadable in one click at **[binarypro.app/free-deriv-bots](https://www.binarypro.app/free-deriv-bots)**, along with a plain-English explanation of how each one behaves.

---

## Download

| Bot | Strategy | What it does | File |
|---|---|---|---|
| **Binary Matrix AI** | Martingale + max stake | Doubles the stake after each loss so one win recovers the run. Drops back to base when the cap is hit. Most aggressive here. | [`binary-matrix-ai.xml`](bots/binary-matrix-ai.xml) |
| **Apex Switcher** | D'Alembert + max stake | One unit up after a loss, one down after a win. Much smoother escalation. | [`apex-switcher.xml`](bots/apex-switcher.xml) |
| **Grind Master Pro** | Oscar's Grind + max stake | Targets one unit of profit per session, raising stake only after a win that follows a loss. | [`grind-master-pro.xml`](bots/grind-master-pro.xml) |
| **Entry Scanner Bot** | 1-3-2-6 | Fixed four-step sequence across consecutive wins. Most predictable worst case here. | [`entry-scanner-bot.xml`](bots/entry-scanner-bot.xml) |
| **Momentum Rider** | Reverse Martingale | Doubles into a winning streak, resets on a loss. | [`momentum-rider.xml`](bots/momentum-rider.xml) |
| **Balanced Unit Bot** | Reverse D'Alembert | One unit up per win, one down per loss. Suits high win-rate digit contracts. | [`balanced-unit-bot.xml`](bots/balanced-unit-bot.xml) |
| **Accumulator Edge** | Martingale (Accumulators) | Recovery staking built for Accumulator contracts. | [`accumulator-edge.xml`](bots/accumulator-edge.xml) |
| **Steady Climb Accumulator** | D'Alembert (Accumulators) | Gradual unit staking for Accumulators. | [`steady-climb-accumulator.xml`](bots/steady-climb-accumulator.xml) |
| **Surge Catcher** | Reverse Martingale (Accumulators) | Presses into Accumulator runs while they last. | [`surge-catcher.xml`](bots/surge-catcher.xml) |
| **Profit Pro — Even/Odd** | Capped recovery (V100) | Even/Odd on Volatility 100 at a $10 base. One recovery attempt at 2.1x, ceiling $21; a second loss is banked and the stake resets. Stops at +$20 or −$60. | [`profit-pro-even-odd.xml`](bots/profit-pro-even-odd.xml) |
| **Profit Pro — Rise/Fall** | Capped recovery (V100) | The same ladder on Rise/Fall over 5 ticks — five rather than one, because Rise/Fall loses on an unchanged tick. | [`profit-pro-rise-fall.xml`](bots/profit-pro-rise-fall.xml) |

---

## How to use one

1. Download the `.xml` file you want (click it above, then **Download raw file**).
2. Open a Deriv bot builder — [binarypro.app](https://www.binarypro.app/#bot_builder) or Deriv's own.
3. Hit **Import → Local** and pick the file. You can also drag the file straight onto the workspace.
4. Set your market, starting stake, and **profit and loss thresholds**. The values in these files are examples, not recommendations.
5. Switch to a **demo account** and run it for a few hundred trades before you consider anything else.

Full walkthrough: **[How to build a trading bot](https://www.binarypro.app/how-to-build-a-trading-bot)**

---

## Read this before you run anything

Every bot in this repository — and every Deriv bot you will find anywhere else — is a **staking plan**. It decides how much to stake next based on whether the last trade won or lost. None of them predict the market.

Deriv's synthetic indices are produced by a random number generator, and every contract carries a published house edge:

| Contract | Win probability | Typical payout | Break-even payout | House edge |
|---|---|---|---|---|
| Digit Even / Odd | 50% | 1.95 | 2.00 | **2.5%** |
| Rise / Fall | 50% | 1.95 | 2.00 | **2.5%** |
| Digit Differs | 90% | 1.06 | 1.11 | 4.6% |
| Digit Over 1 / Under 8 | 80% | 1.19 | 1.25 | 4.8% |
| Digit Over 2 / Under 7 | 70% | 1.36 | 1.43 | 4.8% |
| Digit Matches | 10% | 9.50 | 10.00 | 5.0% |
| Digit Over 3 / Under 6 | 60% | 1.58 | 1.67 | 5.2% |

Two things follow from that table:

- **No staking plan has a positive expected return.** Any bot advertised as "no loss" or "guaranteed profit" is misrepresented. What a staking plan changes is the *shape* of your results — how often you win small versus how hard the bad runs hit.
- **Contract choice matters more than strategy choice.** Even/Odd costs roughly half what the digit barriers do. That difference will outweigh whichever staking system you pick.

If you want the numbers for your own settings rather than a general warning, the [backtester](https://www.binarypro.app/tools/backtester) runs your exact stake, multiplier and limits through 2,000 simulations and reports the probability of ruin.

**Always set a loss threshold. Always test on a demo account first. Never trade money you cannot afford to lose.**

---

## Strategy explainers

Each strategy has a full guide with worked examples:

- [Martingale](https://www.binarypro.app/guides/martingale-strategy)
- [D'Alembert](https://www.binarypro.app/guides/dalembert-strategy)
- [Oscar's Grind](https://www.binarypro.app/guides/oscars-grind-strategy)
- [Reverse Martingale](https://www.binarypro.app/guides/reverse-martingale-strategy)
- [Reverse D'Alembert](https://www.binarypro.app/guides/reverse-dalembert-strategy)
- [1-3-2-6](https://www.binarypro.app/guides/1-3-2-6-strategy)

And the contracts and markets they trade:

- [Synthetic indices explained](https://www.binarypro.app/guides/synthetic-indices) — V10 to V300
- [Digit contracts explained](https://www.binarypro.app/guides/digit-contracts) — Even/Odd, Over/Under, Matches
- [Accumulators explained](https://www.binarypro.app/guides/accumulators)

---

## FAQ

**Do these actually work?**
They do what they say — they execute a staking plan without hesitation. None of them beat the house edge, and nothing does. See the table above.

**Can I sell or republish these?**
Yes. MIT licensed. Modify them, rename them, redistribute them. A link back is appreciated, never required.

**Will they load in Deriv's own bot builder?**
Yes. Standard Deriv bot XML, so they move freely between builders.

**Do I need to pay for anything?**
No. The bots are free, the [builder](https://www.binarypro.app) is free, and a Deriv demo account is free.

**Where do I get help?**
Open an issue on this repo, or see the [FAQ](https://www.binarypro.app/faq).

---

## About

These bots are built with [Binary Pro](https://www.binarypro.app), a free web-based bot builder for Deriv synthetic indices with digit analysis tools and a Monte Carlo backtester built in.

Binary Pro and this repository are **independent** — built on Deriv's open-source bot project and public API, and **not affiliated with, endorsed by, or operated by Deriv**. You need your own Deriv account to trade, and Deriv is unavailable in some countries including the United States and United Kingdom.

## Licence

MIT. Based on Deriv's open-source bot (MIT, © 2024 deriv.com). See [LICENSE](LICENSE).

---

> **Risk warning.** Trading digital options and synthetic indices carries a high risk of losing your money and is not suitable for everyone. Past results do not predict future results. Nothing in this repository is financial advice. [Full risk disclosure.](https://www.binarypro.app/risk-disclosure)
