// Main entry point for BSC Pair Monitor Bot

import 'dotenv/config';
import { BSCPairMonitor } from './bot/monitor.js';
import { isValidAddress } from './utils/helpers.js';

// Validate environment variables
const TOKEN_ADDRESS = process.env.TOKEN_ADDRESS;
const BSC_WSS = process.env.BSC_WSS;
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

// Check required environment variables
const missingVars = [];
if (!TOKEN_ADDRESS) missingVars.push('TOKEN_ADDRESS');
if (!BSC_WSS) missingVars.push('BSC_WSS');
if (!TELEGRAM_BOT_TOKEN) missingVars.push('TELEGRAM_BOT_TOKEN');
if (!TELEGRAM_CHAT_ID) missingVars.push('TELEGRAM_CHAT_ID');

if (missingVars.length > 0) {
  console.error('❌ Missing required environment variables:', missingVars.join(', '));
  console.error('Please check your .env file and ensure all required variables are set.');
  process.exit(1);
}

// Validate token address format
if (!isValidAddress(TOKEN_ADDRESS)) {
  console.error('❌ Invalid TOKEN_ADDRESS format. Must be a valid Ethereum address.');
  process.exit(1);
}

// Create and start monitor
const monitor = new BSCPairMonitor(TOKEN_ADDRESS, BSC_WSS);

// Start monitoring
monitor.start().catch((error) => {
  console.error('❌ Failed to start monitoring:', error);
  process.exit(1);
});

// Graceful shutdown handlers
process.on('SIGINT', async () => {
  console.log('\n🛑 Received SIGINT, shutting down gracefully...');
  await monitor.handleShutdown();
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Received SIGTERM, shutting down gracefully...');
  await monitor.handleShutdown();
});

// Handle uncaught exceptions
process.on('uncaughtException', async (error) => {
  console.error('❌ Uncaught Exception:', error);
  await monitor.handleShutdown();
});

// Handle unhandled promise rejections
process.on('unhandledRejection', async (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  await monitor.handleShutdown();
});

// Keep the process alive
process.on('exit', (code) => {
  console.log(`Process exiting with code: ${code}`);
});
