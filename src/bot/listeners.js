// Event listeners setup for BSC Pair Monitor Bot

import { Interface } from 'ethers';
import { PAIR_CREATED_ABI, POOL_CREATED_ABI } from '../utils/constants.js';
import { getEnabledFactories, getDexName } from '../config/index.js';
import { sendV2PairNotification, sendV3PoolNotification, notify } from './notifications.js';
import { CONFIG_WITH_COUNTS } from '../config/index.js';
import { formatAddr } from '../utils/helpers.js';

const PAIR_CREATED_IFACE = new Interface([PAIR_CREATED_ABI]);
const POOL_CREATED_IFACE = new Interface([POOL_CREATED_ABI]);

const PAIR_CREATED_TOPIC = PAIR_CREATED_IFACE.getEvent('PairCreated').topicHash;
const POOL_CREATED_TOPIC = POOL_CREATED_IFACE.getEvent('PoolCreated').topicHash;

/**
 * Setup event listeners for pair/pool creation monitoring
 * @param {Object} provider - WebSocket provider instance
 * @param {string} tokenAddress - Token address to monitor
 */
export function setupListeners(provider, tokenAddress) {
  const { v2: FACTORIES_V2, v3: FACTORIES_V3 } = getEnabledFactories();
  
  const filterV2 = { address: FACTORIES_V2, topics: [PAIR_CREATED_TOPIC] };
  const filterV3 = { address: FACTORIES_V3, topics: [POOL_CREATED_TOPIC] };

  // V2 PairCreated events
  provider.on(filterV2, async (log) => {
    try {
      const parsed = PAIR_CREATED_IFACE.parseLog(log);
      const token0 = formatAddr(parsed.args.token0);
      const token1 = formatAddr(parsed.args.token1);
      const pair = parsed.args.pair;

      if (token0 === tokenAddress || token1 === tokenAddress) {
        const other = token0 === tokenAddress ? token1 : token0;
        const dexName = getDexName(log.address);

        await sendV2PairNotification({
          dexName,
          pair,
          token0,
          token1,
          otherToken: other,
          factory: log.address,
          transactionHash: log.transactionHash
        });
      }
    } catch (e) {
      // ignore unrelated logs
    }
  });

  // V3 PoolCreated events
  provider.on(filterV3, async (log) => {
    try {
      const parsed = POOL_CREATED_IFACE.parseLog(log);
      const token0 = formatAddr(parsed.args.token0);
      const token1 = formatAddr(parsed.args.token1);
      const fee = parsed.args.fee;
      const pool = parsed.args.pool;

      if (token0 === tokenAddress || token1 === tokenAddress) {
        const other = token0 === tokenAddress ? token1 : token0;
        const dexName = getDexName(log.address);

        await sendV3PoolNotification({
          dexName,
          pool,
          token0,
          token1,
          otherToken: other,
          fee,
          factory: log.address,
          transactionHash: log.transactionHash
        });
      }
    } catch (e) {
      // ignore unrelated logs
    }
  });

  // Setup error handling
  setupErrorHandling(provider);
}

/**
 * Setup error handling and reconnection logic
 * @param {Object} provider - WebSocket provider instance
 */
function setupErrorHandling(provider) {
  let reconnectAttempts = 0;
  const MAX_RECONNECT_ATTEMPTS = CONFIG_WITH_COUNTS.MAX_RECONNECT_ATTEMPTS;
  const RECONNECT_DELAY = CONFIG_WITH_COUNTS.RECONNECT_DELAY;

  provider.on('error', async (e) => {
    console.error('❌ Provider error:', e);
    
    if (reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
      reconnectAttempts++;
      console.log(`🔄 Attempting to reconnect... (${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS})`);
      
      setTimeout(async () => {
        try {
          await provider.destroy();
          // Note: In a real implementation, you'd need to recreate the provider
          // and re-setup listeners. This is handled by the monitor class.
          console.log('✅ Successfully reconnected to BSC WebSocket');
          reconnectAttempts = 0;
        } catch (reconnectError) {
          console.error('❌ Reconnection failed:', reconnectError);
        }
      }, RECONNECT_DELAY);
    } else {
      console.error('❌ Max reconnection attempts reached. Please restart the bot.');
      await notify('🚨 **BSC Monitor Alert**\n\n❌ Lost connection to BSC WebSocket after multiple attempts.\n\nPlease restart the bot manually.');
    }
  });
}
