# BSC Pair Creation Monitor Bot 🚀

An advanced Telegram bot that monitors pair and pool creations across multiple DEXs on BSC (Binance Smart Chain) for comprehensive coverage of your token's liquidity deployment.

## 🚀 Quick Start

### Option 1: Local Development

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

### Option 2: Docker Deployment

1. **Build Docker image:**
```bash
docker build -t pair-tg-bot .
```

2. **Run with Docker:**
```bash
docker run -d \
  --name pair-tg-bot \
  --restart=always \
  --env-file .env \
  pair-tg-bot
```

3. **Check logs:**
```bash
docker logs -f pair-tg-bot
```

### Option 3: Production Deployment (Oracle Cloud/VPS)

For production deployment on Oracle Cloud or any VPS, see [DEPLOYMENT.md](DEPLOYMENT.md) for complete instructions with secure secret management.

## ⚙️ Configuration

Required environment variables (see `.env.example`):
- `BSC_WSS` - BSC WebSocket endpoint
- `TELEGRAM_BOT_TOKEN` - Your Telegram bot token
- `TELEGRAM_CHAT_ID` - Target chat ID
- `TOKEN_ADDRESS` - Token address to monitor

## 📊 Monitored DEXs

**V2 Factories:** PancakeSwap v2, ApeSwap, Biswap, MDEX, BakerySwap, JulSwap, BurgerSwap, Nerve Finance, WaultSwap, Ellipsis Finance, Venus Protocol

**V3 Factories:** PancakeSwap v3

## 🔧 Available Scripts

- `npm start` - Start the monitoring bot
- `npm test` - Send test notification
- `npm run dev` - Start with auto-reload

## 📱 Features

- **Real-time monitoring** across 12+ DEX factories
- **Rich notifications** with DEX identification and links
- **Automatic reconnection** with error handling
- **Docker support** for easy deployment
- **Production-ready** with secure secret management

## 📖 Documentation

For detailed technical documentation, configuration options, and troubleshooting, see [`docs/README.md`](docs/README.md).

## 🔗 Links

- [BSCScan](https://bscscan.com) - Block explorer
- [PancakeSwap](https://pancakeswap.finance) - Main DEX
- [Telegram Bot API](https://core.telegram.org/bots/api) - Bot documentation

## 📄 License

MIT License - see LICENSE file for details.
