# BSC Pair Creation Monitor Bot 🚀

An advanced Telegram bot that monitors pair and pool creations across multiple DEXs on BSC (Binance Smart Chain) for comprehensive coverage of your token's liquidity deployment.

## 📁 Project Structure

```
piggy_tg_bot/
├── src/                    # Source code
│   ├── bot/               # Bot logic
│   │   ├── monitor.js     # Main monitoring class
│   │   ├── notifications.js # Telegram notifications
│   │   └── listeners.js    # Event listeners
│   ├── config/            # Configuration
│   │   ├── settings.js    # Main settings
│   │   ├── dex-factories.js # DEX factory addresses
│   │   └── index.js       # Config exports
│   ├── utils/             # Utilities
│   │   ├── constants.js    # Constants and ABIs
│   │   └── helpers.js      # Helper functions
│   └── index.js           # Main entry point
├── scripts/               # Scripts
│   └── test.js            # Test script
├── docs/                  # Documentation
│   └── README.md          # Detailed documentation
├── .env.example          # Environment template
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🚀 Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Setup environment:**
```bash
cp .env.example .env
# Edit .env with your actual values
```

3. **Run the bot:**
```bash
npm start
```

4. **Test notifications:**
```bash
npm test
```

## ⚙️ Configuration

The bot is highly configurable through the `src/config/` directory:

- **`settings.js`** - Main configuration options
- **`dex-factories.js`** - DEX factory addresses and enable/disable settings
- **`.env`** - Environment variables (see `.env.example`)

## 📊 Monitored DEXs

### V2 Factories (Traditional AMM)
- PancakeSwap v2, ApeSwap, Biswap, MDEX, BakerySwap
- JulSwap, BurgerSwap, Nerve Finance, WaultSwap
- Ellipsis Finance, Venus Protocol

### V3 Factories (Concentrated Liquidity)
- PancakeSwap v3

## 🔧 Available Scripts

- `npm start` - Start the monitoring bot
- `npm test` - Send test notification
- `npm run dev` - Start with auto-reload
- `npm run build` - No build step required
- `npm run lint` - Add linting if needed

## 📱 Features

- **Real-time monitoring** across 12+ DEX factories
- **Rich notifications** with DEX identification and links
- **Automatic reconnection** with error handling
- **Startup/shutdown notifications**
- **Modular architecture** for easy maintenance
- **Comprehensive configuration** options

## 🛡️ Reliability

- Automatic WebSocket reconnection
- Graceful error handling
- Connection monitoring with alerts
- Graceful shutdown handling
- Environment validation

## 📖 Documentation

For detailed documentation, see [`docs/README.md`](docs/README.md).

## 🔗 Links

- [BSCScan](https://bscscan.com) - Block explorer
- [PancakeSwap](https://pancakeswap.finance) - Main DEX
- [Telegram Bot API](https://core.telegram.org/bots/api) - Bot documentation

## 📄 License

MIT License - see LICENSE file for details.
