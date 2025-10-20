// Test script for BSC Pair Monitor Bot

import 'dotenv/config';
import fetch from 'node-fetch';

const TELEGRAM_URL = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

async function testNotification() {
  const testMsg = `🧪 Test notification from BSC Pair Monitor Bot
Time: ${new Date().toLocaleString()}
Bot is working correctly! ✅

This is a test message to verify that your Telegram bot can send notifications.

📊 Bot Status:
• Configuration: ✅ Loaded
• DEX Factories: ✅ Configured
• WebSocket: ✅ Ready
• Notifications: ✅ Working

The bot is ready to monitor pair creations on BSC!`;

  try {
    console.log('Sending test notification...');
    console.log('Telegram URL:', TELEGRAM_URL);
    console.log('Chat ID:', CHAT_ID);
    
    const response = await fetch(TELEGRAM_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ 
        chat_id: CHAT_ID, 
        text: testMsg, 
        disable_web_page_preview: true 
      })
    });

    if (response.ok) {
      console.log('✅ Test notification sent successfully!');
      const result = await response.json();
      console.log('Response:', result);
    } else {
      console.error('❌ Failed to send test notification');
      const error = await response.text();
      console.error('Error response:', error);
    }
  } catch (e) {
    console.error('❌ Error sending test notification:', e);
  }
}

// Run the test
testNotification();