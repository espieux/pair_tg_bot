// Constants and ABI definitions for BSC Pair Monitor Bot

export const PAIR_CREATED_ABI = 'event PairCreated(address indexed token0, address indexed token1, address pair, uint)';
export const POOL_CREATED_ABI = 'event PoolCreated(address indexed token0, address indexed token1, uint24 indexed fee, int24 tickSpacing, address pool)';

// Factory contract ABIs for querying existing pairs/pools
export const V2_FACTORY_ABI = [
  'function allPairsLength() external view returns (uint)',
  'function allPairs(uint) external view returns (address)',
  'function getPair(address, address) external view returns (address)'
];

export const V3_FACTORY_ABI = [
  'function getPool(address, address, uint24) external view returns (address)'
];

// Pair/Pool contract ABIs for getting token information
export const V2_PAIR_ABI = [
  'function token0() external view returns (address)',
  'function token1() external view returns (address)',
  'function getReserves() external view returns (uint112, uint112, uint32)'
];

export const V3_POOL_ABI = [
  'function token0() external view returns (address)',
  'function token1() external view returns (address)',
  'function fee() external view returns (uint24)',
  'function liquidity() external view returns (uint128)'
];

// BSC WebSocket providers (for fallback/redundancy)
export const BSC_WSS_PROVIDERS = [
  'wss://bsc-ws-node.nariox.org:443/ws',
  'wss://bsc.publicnode.com',
  'wss://bsc-mainnet.nodereal.io/ws/v1/your-api-key'
];

// Common token addresses on BSC (for reference)
export const COMMON_TOKENS = {
  WBNB: '0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c',
  BUSD: '0xe9e7cea3dedca5984780bafc599bd69add087d56',
  USDT: '0x55d398326f99059ff775485246999027b3197955',
  CAKE: '0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82',
  ETH: '0x2170ed0880ac9a755fd29b2688956bd959f933f8'
};

// Event topics (calculated from ABI)
export const EVENT_TOPICS = {
  PAIR_CREATED: '0x0d3648bd0f6ba80134a33ba9275ac585d9d315f0ad8355cddefde31afa28d0e9',
  POOL_CREATED: '0x783cca1c0412dd0d695e784568c96da2e9c22ff989357a2e8b1d9b2b4e70bcd'
};
