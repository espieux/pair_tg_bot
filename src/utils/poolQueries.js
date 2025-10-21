// Pool query utilities for BSC Pair Monitor Bot

import { Contract } from 'ethers';
import { V2_FACTORY_ABI, V3_FACTORY_ABI, V2_PAIR_ABI, V3_POOL_ABI } from './constants.js';
import { FACTORY_CONFIG } from '../config/dex-factories.js';
import { formatAddr, retryWithBackoff, sleep } from './helpers.js';

// Common token addresses for checking existing pools
const COMMON_PAIRS = [
  '0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c', // WBNB
  '0xe9e7cea3dedca5984780bafc599bd69add087d56', // BUSD
  '0x55d398326f99059ff775485246999027b3197955', // USDT
  '0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82', // CAKE
  '0x2170ed0880ac9a755fd29b2688956bd959f933f8'  // ETH
];

/**
 * Query existing V2 pairs for a token
 * @param {Object} provider - Ethers provider instance
 * @param {string} tokenAddress - Token address to search for
 * @param {string} factoryAddress - Factory contract address
 * @param {string} dexName - DEX name for identification
 * @returns {Array} - Array of existing pairs
 */
async function queryV2Pairs(provider, tokenAddress, factoryAddress, dexName) {
  const pairs = [];
  
  try {
    const factory = new Contract(factoryAddress, V2_FACTORY_ABI, provider);
    
    // Check common trading pairs first (more efficient)
    for (const commonToken of COMMON_PAIRS) {
      try {
        const pairAddress = await retryWithBackoff(() => factory.getPair(tokenAddress, commonToken));
        
        if (pairAddress && pairAddress !== '0x0000000000000000000000000000000000000000') {
          const pair = new Contract(pairAddress, V2_PAIR_ABI, provider);
          const [token0, token1] = await Promise.all([
            retryWithBackoff(() => pair.token0()),
            retryWithBackoff(() => pair.token1())
          ]);
          
          pairs.push({
            address: pairAddress,
            token0: formatAddr(token0),
            token1: formatAddr(token1),
            dexName,
            type: 'V2',
            otherToken: token0.toLowerCase() === tokenAddress.toLowerCase() ? token1 : token0
          });
        }
      } catch (error) {
        // Skip if pair doesn't exist or error occurs
        continue;
      }
    }
    
    // If we found pairs with common tokens, return them
    // Otherwise, we could scan all pairs, but that's very expensive
    if (pairs.length > 0) {
      return pairs;
    }
    
  } catch (error) {
    console.warn(`⚠️ Error querying V2 pairs for ${dexName}:`, error.message);
  }
  
  return pairs;
}

/**
 * Query existing V3 pools for a token
 * @param {Object} provider - Ethers provider instance
 * @param {string} tokenAddress - Token address to search for
 * @param {string} factoryAddress - Factory contract address
 * @param {string} dexName - DEX name for identification
 * @returns {Array} - Array of existing pools
 */
async function queryV3Pools(provider, tokenAddress, factoryAddress, dexName) {
  const pools = [];
  
  try {
    const factory = new Contract(factoryAddress, V3_FACTORY_ABI, provider);
    
    // Common fee tiers for V3 pools
    const feeTiers = [100, 500, 2500, 10000]; // 0.01%, 0.05%, 0.25%, 1%
    
    // Check common trading pairs with different fee tiers
    for (const commonToken of COMMON_PAIRS) {
      for (const fee of feeTiers) {
        try {
          const poolAddress = await retryWithBackoff(() => factory.getPool(tokenAddress, commonToken, fee));
          
          if (poolAddress && poolAddress !== '0x0000000000000000000000000000000000000000') {
            const pool = new Contract(poolAddress, V3_POOL_ABI, provider);
            const [token0, token1, liquidity] = await Promise.all([
              retryWithBackoff(() => pool.token0()),
              retryWithBackoff(() => pool.token1()),
              retryWithBackoff(() => pool.liquidity()).catch(() => 0) // Liquidity might not be available
            ]);
            
            // Only include pools with liquidity
            if (liquidity > 0) {
              pools.push({
                address: poolAddress,
                token0: formatAddr(token0),
                token1: formatAddr(token1),
                dexName,
                type: 'V3',
                fee: fee,
                feeFormatted: (fee / 10000).toFixed(2) + '%',
                otherToken: token0.toLowerCase() === tokenAddress.toLowerCase() ? token1 : token0
              });
            }
          }
        } catch (error) {
          // Skip if pool doesn't exist or error occurs
          continue;
        }
      }
    }
    
  } catch (error) {
    console.warn(`⚠️ Error querying V3 pools for ${dexName}:`, error.message);
  }
  
  return pools;
}

/**
 * Query all existing pools for a token across all enabled DEXs
 * @param {Object} provider - Ethers provider instance
 * @param {string} tokenAddress - Token address to search for
 * @returns {Object} - Object containing V2 and V3 pools grouped by DEX
 */
export async function queryExistingPools(provider, tokenAddress) {
  console.log('🔍 Querying existing pools for token:', tokenAddress);
  
  const results = {
    v2: [],
    v3: [],
    total: 0,
    byDex: {}
  };
  
  // Query V2 factories
  for (const factory of FACTORY_CONFIG.V2_FACTORIES) {
    if (!factory.enabled) continue;
    
    console.log(`📊 Checking V2 pairs on ${factory.name}...`);
    const pairs = await queryV2Pairs(provider, tokenAddress, factory.address, factory.name);
    
    if (pairs.length > 0) {
      results.v2.push(...pairs);
      results.byDex[factory.name] = pairs;
    }
    
    // Small delay to avoid rate limiting
    await sleep(100);
  }
  
  // Query V3 factories
  for (const factory of FACTORY_CONFIG.V3_FACTORIES) {
    if (!factory.enabled) continue;
    
    console.log(`⚡ Checking V3 pools on ${factory.name}...`);
    const pools = await queryV3Pools(provider, tokenAddress, factory.address, factory.name);
    
    if (pools.length > 0) {
      results.v3.push(...pools);
      if (!results.byDex[factory.name]) {
        results.byDex[factory.name] = [];
      }
      results.byDex[factory.name].push(...pools);
    }
    
    // Small delay to avoid rate limiting
    await sleep(100);
  }
  
  results.total = results.v2.length + results.v3.length;
  
  console.log(`✅ Found ${results.total} existing pools (${results.v2.length} V2, ${results.v3.length} V3)`);
  
  return results;
}

/**
 * Format existing pools summary for notification
 * @param {Object} poolsData - Pool data from queryExistingPools
 * @param {string} tokenAddress - Token address being monitored
 * @returns {string} - Formatted summary text
 */
export function formatPoolsSummary(poolsData, tokenAddress) {
  if (poolsData.total === 0) {
    return `📊 **Existing Pools Summary**
    
❌ No existing pools found for this token
🔍 Bot will monitor for new pool creations`;
  }
  
  let summary = `📊 **Existing Pools Summary**
  
Found **${poolsData.total}** existing pools for token \`${tokenAddress}\`

`;
  
  // Group by DEX
  for (const [dexName, pools] of Object.entries(poolsData.byDex)) {
    if (pools.length === 0) continue;
    
    summary += `🏪 **${dexName}** (${pools.length} pools)\n`;
    
    pools.forEach((pool, index) => {
      const otherToken = pool.otherToken;
      const truncatedOther = otherToken.slice(0, 6) + '...' + otherToken.slice(-4);
      
      if (pool.type === 'V2') {
        summary += `  • V2 Pair: \`${pool.address.slice(0, 6)}...${pool.address.slice(-4)}\`\n`;
        summary += `    └─ With: \`${truncatedOther}\`\n`;
      } else {
        summary += `  • V3 Pool: \`${pool.address.slice(0, 6)}...${pool.address.slice(-4)}\`\n`;
        summary += `    └─ With: \`${truncatedOther}\` (Fee: ${pool.feeFormatted})\n`;
      }
    });
    
    summary += '\n';
  }
  
  summary += `🔍 Bot will continue monitoring for new pool creations`;
  
  return summary;
}

