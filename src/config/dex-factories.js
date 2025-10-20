// DEX factory addresses and configuration for BSC Pair Monitor Bot

import { CONFIG } from './settings.js';

export const FACTORY_CONFIG = {
  V2_FACTORIES: [
    { address: '0xca143ce32fe78f1f7019d7d551a6402fc5350c73', name: 'PancakeSwap v2', enabled: CONFIG.DEX_SETTINGS.PANCAKESWAP_V2 },
    { address: '0x0841bd0b734e4f5853f0dd8d7ea041c241fb0da6', name: 'ApeSwap', enabled: CONFIG.DEX_SETTINGS.APESWAP },
    { address: '0x858e3312ed3a876947ea49d572a7c42de08af7ee', name: 'Biswap', enabled: CONFIG.DEX_SETTINGS.BISWAP },
    { address: '0x3cd1c46068aaecee0b329b4cde9d4ac26c9a50da', name: 'MDEX', enabled: CONFIG.DEX_SETTINGS.MDEX },
    { address: '0x01bfd82675dbcc7762c84019ca518e701c0cd07e', name: 'BakerySwap', enabled: CONFIG.DEX_SETTINGS.BAKERYSWAP },
    { address: '0x553990f2cba90272390f62c5bdb6881cfe4b5765', name: 'JulSwap', enabled: CONFIG.DEX_SETTINGS.JULSWAP },
    { address: '0x8a1e9d3aeb343d5d9b88b8c8c5c9c5c9c5c9c5c9', name: 'BurgerSwap', enabled: CONFIG.DEX_SETTINGS.BURGERSWAP },
    { address: '0x1f36d2b234c484555f78f5f5dfb84677ae302b21', name: 'Nerve Finance', enabled: CONFIG.DEX_SETTINGS.NERVE_FINANCE },
    { address: '0xd8b2e41cd15528a024b5f95a1d3c7c9ccd529a77', name: 'WaultSwap', enabled: CONFIG.DEX_SETTINGS.WAULTSWAP },
    { address: '0x160caed03795365f3a589f10c379ffa7d75d4e76', name: 'Ellipsis Finance', enabled: CONFIG.DEX_SETTINGS.ELLIPSIS_FINANCE },
    { address: '0x3d1b3c9e73ddfa6e3ef23db2cb3bd2dfd35e6b81', name: 'Venus Protocol', enabled: CONFIG.DEX_SETTINGS.VENUS_PROTOCOL }
  ],
  
  V3_FACTORIES: [
    { address: '0x0bfbcf9fa4f9c56b0f40a671ad40e0805a091865', name: 'PancakeSwap v3', enabled: CONFIG.DEX_SETTINGS.PANCAKESWAP_V3 }
  ]
};

/**
 * Get enabled factory addresses
 * @returns {Object} - Object with v2 and v3 factory arrays
 */
export function getEnabledFactories() {
  const enabledV2 = FACTORY_CONFIG.V2_FACTORIES
    .filter(factory => factory.enabled)
    .map(factory => factory.address.toLowerCase());
    
  const enabledV3 = FACTORY_CONFIG.V3_FACTORIES
    .filter(factory => factory.enabled)
    .map(factory => factory.address.toLowerCase());
    
  return { v2: enabledV2, v3: enabledV3 };
}

/**
 * Get DEX name by factory address
 * @param {string} address - Factory address
 * @returns {string} - DEX name or 'Unknown DEX'
 */
export function getDexName(address) {
  const allFactories = [...FACTORY_CONFIG.V2_FACTORIES, ...FACTORY_CONFIG.V3_FACTORIES];
  const factory = allFactories.find(f => f.address.toLowerCase() === address.toLowerCase());
  return factory ? factory.name : 'Unknown DEX';
}

/**
 * Get factory counts for notifications
 * @returns {Object} - Object with factory counts
 */
export function getFactoryCounts() {
  const { v2, v3 } = getEnabledFactories();
  return {
    v2: v2.length,
    v3: v3.length,
    total: v2.length + v3.length
  };
}
