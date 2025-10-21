// Main monitoring class for BSC Pair Monitor Bot

import { WebSocketProvider } from 'ethers';
import { setupListeners } from './listeners.js';
import { sendStartupNotification, sendShutdownNotification } from './notifications.js';
import { queryExistingPools } from '../utils/poolQueries.js';
import { CONFIG_WITH_COUNTS } from '../config/index.js';
import { retryWithBackoff } from '../utils/helpers.js';

/**
 * BSC Pair Monitor class
 */
export class BSCPairMonitor {
  constructor(tokenAddress, webSocketUrl) {
    this.tokenAddress = tokenAddress.toLowerCase();
    this.webSocketUrl = webSocketUrl;
    this.provider = null;
    this.reconnectAttempts = 0;
    this.isRunning = false;
    this.heartbeatInterval = null;
  }

  /**
   * Start the monitoring process
   */
  async start() {
    try {
      console.log('🔍 Watching pair/pool creations on BSC for token:', this.tokenAddress);
      console.log(`📊 Monitoring ${CONFIG_WITH_COUNTS.FACTORY_COUNTS.total} factories`);
      
      // Create WebSocket provider
      this.provider = new WebSocketProvider(this.webSocketUrl);
      
      // Query existing pools for startup summary
      console.log('🔍 Querying existing pools for startup summary...');
      const existingPools = await queryExistingPools(this.provider, this.tokenAddress);
      
      // Setup event listeners
      setupListeners(this.provider, this.tokenAddress);
      
      // Send startup notification if enabled
      if (CONFIG_WITH_COUNTS.NOTIFICATION_SETTINGS.SEND_STARTUP_NOTIFICATION) {
        await sendStartupNotification(this.tokenAddress, existingPools);
      }
      
      this.isRunning = true;
      console.log('✅ BSC Pair Monitor started successfully');
      
      // Keep the process alive by setting up a heartbeat
      this.startHeartbeat();
      
    } catch (error) {
      console.error('❌ Failed to start BSC Pair Monitor:', error);
      throw error;
    }
  }

  /**
   * Stop the monitoring process
   */
  async stop() {
    try {
      console.log('🛑 Stopping BSC Pair Monitor...');
      
      // Clear heartbeat interval
      if (this.heartbeatInterval) {
        clearInterval(this.heartbeatInterval);
        this.heartbeatInterval = null;
      }
      
      // Send shutdown notification if enabled
      if (CONFIG_WITH_COUNTS.NOTIFICATION_SETTINGS.SEND_SHUTDOWN_NOTIFICATION) {
        await sendShutdownNotification(this.tokenAddress);
      }
      
      // Destroy provider
      if (this.provider) {
        await this.provider.destroy();
        this.provider = null;
      }
      
      this.isRunning = false;
      console.log('✅ BSC Pair Monitor stopped successfully');
      
    } catch (error) {
      console.error('❌ Error stopping BSC Pair Monitor:', error);
      throw error;
    }
  }

  /**
   * Restart the monitoring process
   */
  async restart() {
    console.log('🔄 Restarting BSC Pair Monitor...');
    await this.stop();
    await this.start();
  }

  /**
   * Start heartbeat to keep the process alive
   */
  startHeartbeat() {
    // Heartbeat every 10 minutes to keep the process alive
    this.heartbeatInterval = setInterval(() => {
      if (this.isRunning) {
        console.log('💓 Heartbeat - Bot is running and monitoring...');
      }
    }, 10*60000);
  }

  /**
   * Get current status
   */
  getStatus() {
    return {
      isRunning: this.isRunning,
      tokenAddress: this.tokenAddress,
      reconnectAttempts: this.reconnectAttempts,
      factoryCount: CONFIG_WITH_COUNTS.FACTORY_COUNTS.total
    };
  }

  /**
   * Handle graceful shutdown
   */
  async handleShutdown() {
    console.log('\n🛑 Graceful shutdown initiated...');
    await this.stop();
    process.exit(0);
  }
}
