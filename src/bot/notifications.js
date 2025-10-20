// Telegram notification functions for BSC Pair Monitor Bot

import fetch from 'node-fetch';
import { CONFIG_WITH_COUNTS } from '../config/index.js';
import { createBSCScanLink } from '../utils/helpers.js';
import { queryExistingPools, formatPoolsSummary } from '../utils/poolQueries.js';

const TELEGRAM_URL = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

/**
 * Send a notification to Telegram
 * @param {string} text - Message text to send
 */
export async function notify(text) {
  try {
    await fetch(TELEGRAM_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ 
        chat_id: CHAT_ID, 
        text, 
        disable_web_page_preview: CONFIG_WITH_COUNTS.NOTIFICATION_SETTINGS.DISABLE_WEB_PAGE_PREVIEW 
      })
    });
  } catch (e) {
    console.error('Telegram error:', e);
  }
}

/**
 * Send startup notification with existing pools summary
 * @param {string} tokenAddress - Token address being monitored
 * @param {Object} provider - Ethers provider instance for querying existing pools
 */
export async function sendStartupNotification(tokenAddress, provider) {
  const { v2, v3, total } = CONFIG_WITH_COUNTS.FACTORY_COUNTS;
  
  let startupMsg = `🚀 **BSC Pair Monitor Started**

🎯 Monitoring token: \`${tokenAddress}\`
📊 Total factories: ${total}
   • V2 factories: ${v2}
   • V3 factories: ${v3}

✅ Bot is now actively monitoring for new pair/pool creations
🔗 WebSocket connected to BSC mainnet

*Bot started at: ${new Date().toLocaleString()}*`;

  // Query existing pools if provider is available
  if (provider) {
    try {
      console.log('🔍 Querying existing pools for startup summary...');
      const existingPools = await queryExistingPools(provider, tokenAddress);
      const poolsSummary = formatPoolsSummary(existingPools, tokenAddress);
      
      startupMsg += `\n\n${poolsSummary}`;
    } catch (error) {
      console.warn('⚠️ Failed to query existing pools for startup notification:', error.message);
      startupMsg += `\n\n⚠️ Could not retrieve existing pools summary`;
    }
  }

  console.log('📤 Sending startup notification...');
  await notify(startupMsg);
}

/**
 * Send shutdown notification
 * @param {string} tokenAddress - Token address that was being monitored
 */
export async function sendShutdownNotification(tokenAddress) {
  const { total } = CONFIG_WITH_COUNTS.FACTORY_COUNTS;
  
  const shutdownMsg = `🛑 **BSC Pair Monitor Stopped**

🎯 Was monitoring token: \`${tokenAddress}\`
📊 Total factories monitored: ${total}

❌ Bot has been stopped
🔗 WebSocket connection closed

*Bot stopped at: ${new Date().toLocaleString()}*`;

  console.log('📤 Sending shutdown notification...');
  await notify(shutdownMsg);
}

/**
 * Send V2 pair creation notification
 * @param {Object} params - Notification parameters
 */
export async function sendV2PairNotification({ dexName, pair, token0, token1, otherToken, factory, transactionHash }) {
  const msg = `🔄 **New V2 Pool Created**
🏪 DEX: ${dexName}
🔗 Pair: ${pair}
📊 Token0: ${token0}
📊 Token1: ${token1}
🎯 Other Token: ${otherToken}
🏭 Factory: ${factory}

🔍 [View Transaction](${createBSCScanLink('tx', transactionHash)})
📈 [View Pair](${createBSCScanLink('address', pair)})`;

  console.log(`✅ V2 Pool detected on ${dexName}: ${pair}`);
  await notify(msg);
}

/**
 * Send V3 pool creation notification
 * @param {Object} params - Notification parameters
 */
export async function sendV3PoolNotification({ dexName, pool, token0, token1, otherToken, fee, factory, transactionHash }) {
  const feePercent = (fee / 10000).toFixed(2);
  
  const msg = `⚡ **New V3 Pool Created**
🏪 DEX: ${dexName}
🔗 Pool: ${pool}
📊 Token0: ${token0}
📊 Token1: ${token1}
🎯 Other Token: ${otherToken}
💰 Fee: ${feePercent}%
🏭 Factory: ${factory}

🔍 [View Transaction](${createBSCScanLink('tx', transactionHash)})
📈 [View Pool](${createBSCScanLink('address', pool)})`;

  console.log(`⚡ V3 Pool detected on ${dexName}: ${pool} (${feePercent}% fee)`);
  await notify(msg);
}
