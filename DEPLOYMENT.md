# Oracle Cloud VM Deployment Guide

This guide will help you deploy your BSC Pair Monitor Bot on an Oracle Cloud VM using Docker, keeping your secrets secure.

## Prerequisites

- Oracle Cloud "Always Free" VM instance (or any VPS)
- SSH access to your VM
- Your bot's repository URL

## Step 1: Set Up Your VM

### Connect to your VM
```bash
ssh -i your-key.pem ubuntu@your-vm-ip
```

### Update system and install Docker
```bash
sudo apt-get update && sudo apt-get install -y docker.io
sudo systemctl enable --now docker
```

### Add your user to docker group (optional, for convenience)
```bash
sudo usermod -aG docker $USER
# Log out and back in for changes to take effect
```

## Step 2: Clone Your Repository

```bash
# Clone your repo (no .env files will be included)
git clone https://github.com/espieux/piggy_tg_bot
cd piggy_tg_bot
```

## Step 3: Set Up Secure Environment Variables

### Create a secure directory for secrets
```bash
sudo mkdir -p /etc/piggy-bot
```

### Create the environment file
```bash
sudo nano /etc/piggy-bot/.env
```

### Add your secrets to the file
```bash
# Paste the following content and replace with your actual values:
BSC_WSS=wss://bsc-ws-node.nariox.org:443/ws
BSC_HTTP=https://bsc-dataseed.binance.org/
TELEGRAM_BOT_TOKEN=your_actual_bot_token
TELEGRAM_CHAT_ID=your_actual_chat_id
TOKEN_ADDRESS=0xYourActualTokenAddress
```

### Secure the environment file
```bash
sudo chown root:root /etc/piggy-bot/.env
sudo chmod 600 /etc/piggy-bot/.env
```

## Step 4: Build and Run with Docker

### Build the Docker image
```bash
sudo docker build -t piggy-bot .
```

### Run the container
```bash
sudo docker run -d \
  --name piggy-bot \
  --restart=always \
  --env-file /etc/piggy-bot/.env \
  piggy-bot
```

## Step 5: Verify Deployment

### Check if the container is running
```bash
sudo docker ps
```

### View logs
```bash
sudo docker logs piggy-bot
```

### Follow logs in real-time
```bash
sudo docker logs -f piggy-bot
```

## Step 6: Management Commands

### Stop the bot
```bash
sudo docker stop piggy-bot
```

### Start the bot
```bash
sudo docker start piggy-bot
```

### Restart the bot
```bash
sudo docker restart piggy-bot
```

### Update the bot (when you have new code)
```bash
# Pull latest changes
git pull origin main

# Rebuild the image
sudo docker build -t piggy-bot .

# Stop and remove old container
sudo docker stop piggy-bot
sudo docker rm piggy-bot

# Run new container
sudo docker run -d \
  --name piggy-bot \
  --restart=always \
  --env-file /etc/piggy-bot/.env \
  piggy-bot
```

### Remove the bot completely
```bash
sudo docker stop piggy-bot
sudo docker rm piggy-bot
sudo docker rmi piggy-bot
```

## Security Notes

✅ **Secrets are secure**: Your environment variables are stored in `/etc/piggy-bot/.env` with root-only access (600 permissions)

✅ **No secrets in Git**: The `.env` file is excluded from version control

✅ **No secrets in Docker image**: Environment variables are injected at runtime, not baked into the image

✅ **Non-root container**: The Docker container runs as a non-root user for additional security

## Troubleshooting

### Container won't start
```bash
# Check logs for errors
sudo docker logs piggy-bot

# Check if environment file exists and has correct permissions
ls -la /etc/piggy-bot/.env
```

### Bot not receiving notifications
- Verify your Telegram bot token and chat ID
- Check if the token address is correct
- Ensure BSC WebSocket endpoint is accessible

### High memory usage
```bash
# Monitor container resource usage
sudo docker stats piggy-bot
```

### Update environment variables
```bash
# Edit the environment file
sudo nano /etc/piggy-bot/.env

# Restart the container to apply changes
sudo docker restart piggy-bot
```

## Optional: Set Up Monitoring

### Create a simple health check script
```bash
sudo nano /etc/piggy-bot/health-check.sh
```

Add this content:
```bash
#!/bin/bash
if ! sudo docker ps | grep -q piggy-bot; then
    echo "Bot is not running, restarting..."
    sudo docker start piggy-bot
fi
```

Make it executable:
```bash
sudo chmod +x /etc/piggy-bot/health-check.sh
```

### Add to crontab for automatic monitoring
```bash
sudo crontab -e
```

Add this line to check every 5 minutes:
```bash
*/5 * * * * /etc/piggy-bot/health-check.sh
```

## Success! 🎉

Your BSC Pair Monitor Bot is now running securely on your Oracle Cloud VM with Docker. The bot will automatically restart if it crashes, and your secrets remain secure on the VM only.
