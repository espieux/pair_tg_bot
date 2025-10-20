// Main configuration settings for BSC Pair Monitor Bot

export const CONFIG = {
  // Reconnection settings
  MAX_RECONNECT_ATTEMPTS: 5,
  RECONNECT_DELAY: 5000, // milliseconds
  
  // Notification settings
  NOTIFICATION_SETTINGS: {
    DISABLE_WEB_PAGE_PREVIEW: true,
    PARSE_MODE: 'Markdown', // or 'HTML' or 'None'
    DISABLE_NOTIFICATION: false,
    SEND_STARTUP_NOTIFICATION: true,
    SEND_SHUTDOWN_NOTIFICATION: true
  },
  
  // Monitoring settings
  MONITORING: {
    ENABLE_V2_MONITORING: true,
    ENABLE_V3_MONITORING: true,
    LOG_ALL_EVENTS: false, // Set to true to log all events, not just your token
    INCLUDE_FACTORY_ADDRESS: true,
    INCLUDE_TRANSACTION_LINKS: true
  },
  
  // DEX-specific settings
  DEX_SETTINGS: {
    // You can disable specific DEXs by setting them to false
    PANCAKESWAP_V2: true,
    PANCAKESWAP_V3: true,
    APESWAP: true,
    BISWAP: true,
    MDEX: true,
    BAKERYSWAP: true,
    JULSWAP: true,
    BURGERSWAP: true,
    NERVE_FINANCE: true,
    WAULTSWAP: true,
    ELLIPSIS_FINANCE: true,
    VENUS_PROTOCOL: true
  },
  
  // Advanced settings
  ADVANCED: {
    BATCH_NOTIFICATIONS: false, // Group multiple detections into one notification
    BATCH_TIMEOUT: 30000, // milliseconds
    RATE_LIMIT_NOTIFICATIONS: true,
    MAX_NOTIFICATIONS_PER_MINUTE: 10
  }
};
