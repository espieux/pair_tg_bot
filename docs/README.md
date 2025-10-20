# BSC Pair Creation Monitor Bot - Technical Documentation 📚

Detailed technical documentation for the BSC Pair Creation Monitor Bot, including architecture, configuration, deployment options, and troubleshooting.

## ✨ Features

### 🏪 **Multi-DEX Coverage**
- **PancakeSwap v2 & v3**: Traditional AMM pairs and concentrated liquidity pools
- **ApeSwap**: Community-driven DEX with competitive fees
- **Biswap**: Low-fee DEX with innovative features
- **MDEX**: Multi-chain DEX with advanced trading features
- **BakerySwap**: NFT-focused DEX with unique tokenomics
- **JulSwap**: Fast and efficient trading platform
- **BurgerSwap**: Community governance DEX
- **Nerve Finance**: Cross-chain liquidity protocol
- **WaultSwap**: DeFi yield farming platform
- **Ellipsis Finance**: Curve-style stablecoin swaps
- **Venus Protocol**: Lending and borrowing protocol

### 🔔 **Enhanced Notifications**
- **Rich formatting** with emojis and markdown
- **DEX identification** for each detected pool
- **Fee information** for V3 pools
- **Direct links** to BSCScan transactions and contracts
- **Pool type indicators** (V2 vs V3)

### 🛡️ **Reliability Features**
- **Automatic reconnection** on WebSocket failures
- **Graceful error handling** with detailed logging
- **Connection monitoring** with alert notifications
- **Graceful shutdown** handling

## 🚀 Setup Options

### Local Development Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Create a `.env` file:**
```env
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
TELEGRAM_CHAT_ID=your_telegram_chat_id_here
BSC_WSS=wss://bsc-ws-node.nariox.org:443/ws
TOKEN_ADDRESS=0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
```

3. **Run the bot:**
```bash
npm start
```

### Docker Deployment

#### Local Docker Setup

1. **Build the Docker image:**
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

3. **Docker management commands:**
```bash
# Check container status
docker ps

# View logs
docker logs -f pair-tg-bot

# Stop container
docker stop pair-tg-bot

# Start container
docker start pair-tg-bot

# Restart container
docker restart pair-tg-bot

# Remove container
docker stop pair-tg-bot && docker rm pair-tg-bot
```

#### Production Docker Deployment

For production deployment on Oracle Cloud or VPS with secure secret management, see [DEPLOYMENT.md](../DEPLOYMENT.md) for complete instructions.

**Key security features:**
- Secrets stored in `/etc/pair-tg-bot/.env` with root-only access (600 permissions)
- No secrets baked into Docker image layers
- Non-root container execution
- Automatic restart on failure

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
│   │   ├── helpers.js      # Helper functions
│   │   └── poolQueries.js  # Pool query utilities
│   └── index.js           # Main entry point
├── scripts/               # Scripts
│   └── test.js            # Test script
├── docs/                  # Documentation
│   └── README.md          # This file
├── .env.example          # Environment template
├── Dockerfile            # Docker configuration
├── .dockerignore         # Docker ignore file
├── DEPLOYMENT.md         # Production deployment guide
├── package.json           # Dependencies and scripts
└── README.md             # Main project README
```

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `TELEGRAM_BOT_TOKEN` | Bot token from @BotFather | `123456789:ABC...` | ✅ |
| `TELEGRAM_CHAT_ID` | Target chat ID for notifications | `-1001234567890` | ✅ |
| `BSC_WSS` | BSC WebSocket provider URL | `wss://bsc-ws-node.nariox.org:443/ws` | ✅ |
| `BSC_HTTP` | BSC HTTP provider URL (fallback) | `https://bsc-dataseed.binance.org/` | ❌ |
| `TOKEN_ADDRESS` | Token address to monitor | `0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa` | ✅ |

### Configuration Files

- **`src/config/settings.js`** - Main configuration options
- **`src/config/dex-factories.js`** - DEX factory addresses and enable/disable settings
- **`.env`** - Environment variables (see `.env.example`)

## 📊 Monitored DEXs

### V2 Factories (Traditional AMM)
- PancakeSwap v2
- ApeSwap
- Biswap
- MDEX
- BakerySwap
- JulSwap
- BurgerSwap
- Nerve Finance
- WaultSwap
- Ellipsis Finance
- Venus Protocol

### V3 Factories (Concentrated Liquidity)
- PancakeSwap v3

## 🔍 How It Works

The bot monitors `PairCreated` and `PoolCreated` events from multiple DEX factory contracts on BSC. When a new pair/pool is created that includes your specified token, it:

1. **Identifies the DEX** and pool type
2. **Extracts relevant information** (tokens, fees, addresses)
3. **Formats a rich notification** with links and details
4. **Sends to Telegram** with proper formatting

## 📱 Notification Examples

### V2 Pool Notification
```
🔄 **New V2 Pool Created**
🏪 DEX: PancakeSwap v2
🔗 Pair: 0x1234...
📊 Token0: 0xabcd...
📊 Token1: 0xefgh...
🎯 Other Token: 0xefgh...
🏭 Factory: 0xca14...

🔍 [View Transaction](https://bscscan.com/tx/0x...)
📈 [View Pair](https://bscscan.com/address/0x...)
```

### V3 Pool Notification
```
⚡ **New V3 Pool Created**
🏪 DEX: PancakeSwap v3
🔗 Pool: 0x5678...
📊 Token0: 0xabcd...
📊 Token1: 0xefgh...
🎯 Other Token: 0xefgh...
💰 Fee: 0.30%
🏭 Factory: 0x0bfb...

🔍 [View Transaction](https://bscscan.com/tx/0x...)
📈 [View Pool](https://bscscan.com/address/0x...)
```

## 🛠️ Testing

### Local Testing

Test your bot configuration:
```bash
npm test
```

### Docker Testing

Test your Docker setup:
```bash
# Build and run test
docker build -t pair-tg-bot-test .
docker run --rm --env-file .env pair-tg-bot-test npm test

# Or run the test script directly
docker run --rm --env-file .env pair-tg-bot-test node scripts/test.js
```

### Health Checks

Monitor your running bot:
```bash
# Local
npm run dev  # Watch mode for development

# Docker
docker logs -f pair-tg-bot  # Follow logs
docker stats pair-tg-bot    # Monitor resource usage
```

## 🔧 Advanced Usage

### Custom WebSocket Providers
You can use different BSC WebSocket providers for better reliability:
- `wss://bsc-ws-node.nariox.org:443/ws`
- `wss://bsc.publicnode.com`
- `wss://bsc-mainnet.nodereal.io/ws/v1/your-api-key`

### Monitoring Multiple Tokens
To monitor multiple tokens, run multiple instances with different `TOKEN_ADDRESS` values.

## 📈 Coverage Benefits

This enhanced monitoring provides:

1. **Complete visibility** across all major BSC DEXs
2. **Early detection** of new liquidity deployments
3. **DEX-specific insights** for strategic planning
4. **Fee structure awareness** for V3 pools
5. **Reliable operation** with automatic recovery

## 🚨 Troubleshooting

### Connection Issues
- The bot automatically attempts reconnection up to 5 times
- Check your WebSocket provider URL
- Verify your internet connection

### Missing Notifications
- Ensure your Telegram bot token is correct
- Verify the chat ID is valid
- Check that the token address is properly formatted

### Docker Issues

#### Container won't start
```bash
# Check logs for errors
docker logs pair-tg-bot

# Check if environment file exists and has correct permissions
ls -la .env
```

#### High resource usage
```bash
# Monitor container resource usage
docker stats pair-tg-bot

# Check container processes
docker exec pair-tg-bot ps aux
```

#### Environment variable issues
```bash
# Verify environment variables are loaded
docker exec pair-tg-bot env | grep -E "(BSC_|TELEGRAM_|TOKEN_)"

# Test with a simple environment check
docker run --rm --env-file .env pair-tg-bot node -e "console.log(process.env.TELEGRAM_BOT_TOKEN ? 'Token loaded' : 'Token missing')"
```

#### Container keeps restarting
```bash
# Check restart policy
docker inspect pair-tg-bot | grep -A 5 "RestartPolicy"

# Check exit code
docker inspect pair-tg-bot | grep "ExitCode"

# View all logs including previous runs
docker logs --tail 100 pair-tg-bot
```

### High Resource Usage
- The bot monitors 11+ factory contracts simultaneously
- Consider using a dedicated server for production use
- Monitor memory usage for long-running instances
- Use Docker resource limits if needed:
```bash
docker run -d \
  --name pair-tg-bot \
  --restart=always \
  --env-file .env \
  --memory="512m" \
  --cpus="0.5" \
  pair-tg-bot
```
