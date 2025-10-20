// Configuration index file - exports all configuration modules

import { CONFIG } from './settings.js';
import { FACTORY_CONFIG, getEnabledFactories, getDexName, getFactoryCounts } from './dex-factories.js';

// Re-export everything
export { CONFIG, FACTORY_CONFIG, getEnabledFactories, getDexName, getFactoryCounts };

// Add factory counts to CONFIG for easy access
export const CONFIG_WITH_COUNTS = {
  ...CONFIG,
  FACTORY_COUNTS: getFactoryCounts()
};
