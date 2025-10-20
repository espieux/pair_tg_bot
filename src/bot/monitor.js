// Main monitoring class for BSC Pair Monitor Bot

import { WebSocketProvider } from 'ethers';
import { setupListeners } from './listeners.js';
import { sendStartupNotification, sendShutdownNotification } from './notifications.js';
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
      
      // Setup event listeners
      setupListeners(this.provider, this.tokenAddress);
      
      // Send startup notification if enabled
      if (CONFIG_WITH_COUNTS.NOTIFICATION_SETTINGS.SEND_STARTUP_NOTIFICATION) {
        await sendStartupNotification(this.tokenAddress, this.provider);
      }
      
      this.isRunning = true;
      console.log('✅ BSC Pair Monitor started successfully');
      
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
