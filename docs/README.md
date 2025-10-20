# BSC Pair Creation Monitor Bot 🚀

An advanced Telegram bot that monitors pair and pool creations across multiple DEXs on BSC (Binance Smart Chain) for comprehensive coverage of your token's liquidity deployment.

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

## 🚀 Setup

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
node watch.js
```

## ⚙️ Configuration

| Variable | Description | Example |
|----------|-------------|---------|
| `TELEGRAM_BOT_TOKEN` | Bot token from @BotFather | `123456789:ABC...` |
| `TELEGRAM_CHAT_ID` | Target chat ID for notifications | `-1001234567890` |
| `BSC_WSS` | BSC WebSocket provider URL | `wss://bsc-ws-node.nariox.org:443/ws` |
| `TOKEN_ADDRESS` | Token address to monitor | `0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa` |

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

Test your bot configuration:
```bash
node test.js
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

### High Resource Usage
- The bot monitors 11+ factory contracts simultaneously
- Consider using a dedicated server for production use
- Monitor memory usage for long-running instances
