# 🎯 Deriv XML Bot with Entry Point Strategy

## Quick Download & Setup

### Option 1: Direct Download (EASIEST)
1. Click the **Green Code Button** above ⬆️
2. Click **Download ZIP**
3. Extract the ZIP file
4. Open **Deriv-EntryPoint-Bot.xml** in Deriv Bot Builder

### Option 2: Copy File Link
- Right-click **Deriv-EntryPoint-Bot.xml** → Copy Link → Paste in your bot builder

---

## 🚀 Features

✅ **Entry Point Activation**
- Set a specific entry number (default: 5)
- Bot waits for cursor to hit your entry point
- Trading starts ONLY when entry condition is met
- Trades continuously after activation without searching for new entry points

✅ **Automatic Trading Loop**
- Continuous trading after entry point is triggered
- Martingale progression on losses (doubles stake)
- Automatic stake adjustment
- Profit target system

✅ **Risk Management**
- Max loss limit (default: 50 USD)
- Consecutive loss tracking
- Profit target (default: 20 USD)
- Automatic stake resets on win

✅ **Real-time Notifications**
- Entry point detection alerts
- Win/Loss notifications
- Trade counting
- Profit progress updates
- Final profit summary

---

## 📊 Configuration Guide

### Initial Setup Variables (Edit Before Running)

| Variable | Default | Description |
|----------|---------|-------------|
| Entry Point Number | 5 | The digit cursor must hit to start trading |
| Initial Stake | 0.35 USD | Starting bet amount |
| Expected Profit | 20 USD | Target profit to stop bot |
| Max Loss | 50 USD | Maximum loss limit |

### How to Edit Settings

1. Open **Deriv-EntryPoint-Bot.xml** in your Deriv Bot Builder
2. Find the **INITIALIZATION** block
3. Change the values in these lines:
   - `<field name="NUM">5</field>` = Entry Point (change 5 to your number)
   - `<field name="NUM">0.35</field>` = Initial Stake
   - `<field name="NUM">20</field>` = Expected Profit
   - `<field name="NUM">50</field>` = Max Loss

---

## 🎮 How It Works

### Step 1: Bot Initialization
- Loads all variables and settings
- Shows notification: "Entry Point Bot Ready! Entry Number Set To: [X]"
- Waits for entry point condition

### Step 2: Entry Point Detection
- Monitors the cursor/candle last digit
- When digit matches your entry point number...
- Shows success notification: "✅ ENTRY POINT HIT! Trading Started"
- Enables continuous trading

### Step 3: Continuous Trading
- Places trades automatically
- Each trade is tracked
- Wins reset the loss counter
- Losses trigger Martingale progression (2x stake increase)

### Step 4: Profit Management
- Keeps trading until expected profit is reached
- Shows notifications for each trade result
- Stops when profit target is achieved
- Displays final summary

---

## 📈 Martingale Strategy Explained

- **Win**: Stake returns to initial amount, loss counter resets
- **Loss**: Stake doubles for next trade
- Example:
  - Trade 1 (Loss): 0.35 USD lost
  - Trade 2 (Loss): 0.70 USD lost
  - Trade 3 (Loss): 1.40 USD lost
  - Trade 4 (Win): 2.80 USD won (recovers all losses + profit)

---

## ⚠️ Important Notes

1. **Entry Point Required**: Bot will NOT trade until cursor hits your entry point number
2. **Continuous Trading**: Once entry point is hit, bot trades continuously
3. **Risk Management**: Always set max loss limits and expected profit targets
4. **Testing**: Test with small amounts first (0.05-0.35 USD)
5. **Monitoring**: Watch the notifications to track bot performance

---

## 🔧 Trade Settings

- **Market**: Volatility Index (Random Index)
- **Symbol**: R_50 (Volatility 50)
- **Trade Type**: Digits - Matches/Differs
- **Prediction Type**: DIGITDIFF
- **Duration**: 1 Tick
- **Currency**: USD

---

## 📱 Notifications Guide

| Icon | Meaning |
|------|----------|
| ℹ️ | Information/Setup |
| ✅ | Entry point activated or Win |
| ❌ | Loss occurred |
| 🎉 | Profit target reached, bot completed |

---

## 🆘 Troubleshooting

### Bot Not Trading After Entry Point
- Ensure entry point number matches your digit
- Check that Initial Stake has enough balance
- Verify market is open and trading is allowed

### Trades Not Continuous
- Check if profit target was already reached
- Verify expected profit value isn't too low
- Ensure max loss limit isn't triggered

### Not Seeing Entry Point Notification
- Verify entry point number is set correctly
- Monitor the cursor digit more carefully
- Ensure notifications are enabled in Deriv

---

## 📞 Support

For Deriv Bot Builder support:
- Visit: https://deriv.com
- Forum: https://deriv.com/community
- Documentation: https://deriv.com/help/dbot

---

## 📄 License

MIT License - Feel free to modify and use this bot.

---

**Happy Trading! 🚀**