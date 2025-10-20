// Utility functions for BSC Pair Monitor Bot

/**
 * Format an Ethereum address to lowercase
 * @param {string} address - The address to format
 * @returns {string} - Lowercase address
 */
export function formatAddr(address) {
  return address.toLowerCase();
}

/**
 * Format fee from basis points to percentage
 * @param {number} fee - Fee in basis points (e.g., 3000 = 0.30%)
 * @returns {string} - Formatted percentage string
 */
export function formatFee(fee) {
  return (fee / 10000).toFixed(2);
}

/**
 * Validate if a string is a valid Ethereum address
 * @param {string} address - Address to validate
 * @returns {boolean} - True if valid address
 */
export function isValidAddress(address) {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

/**
 * Truncate an address for display purposes
 * @param {string} address - Full address
 * @param {number} start - Characters to show at start
 * @param {number} end - Characters to show at end
 * @returns {string} - Truncated address
 */
export function truncateAddress(address, start = 6, end = 4) {
  if (!address || address.length < start + end) return address;
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}

/**
 * Create BSCScan links for addresses and transactions
 * @param {string} type - 'address' or 'tx'
 * @param {string} hash - Address or transaction hash
 * @returns {string} - BSCScan URL
 */
export function createBSCScanLink(type, hash) {
  const baseUrl = 'https://bscscan.com';
  return `${baseUrl}/${type}/${hash}`;
}

/**
 * Sleep for a specified number of milliseconds
 * @param {number} ms - Milliseconds to sleep
 * @returns {Promise} - Promise that resolves after delay
 */
export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry a function with exponential backoff
 * @param {Function} fn - Function to retry
 * @param {number} maxRetries - Maximum number of retries
 * @param {number} baseDelay - Base delay in milliseconds
 * @returns {Promise} - Promise that resolves with function result
 */
export async function retryWithBackoff(fn, maxRetries = 3, baseDelay = 1000) {
  let lastError;
  
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (i === maxRetries) break;
      
      const delay = baseDelay * Math.pow(2, i);
      await sleep(delay);
    }
  }
  
  throw lastError;
}
