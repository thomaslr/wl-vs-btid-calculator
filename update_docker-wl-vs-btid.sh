#!/bin/bash

# Configuration
IMAGE_NAME="thomaslr/wl-vs-btid-calculator"
CONTAINER_NAME="wl-vs-btid-calculator"
PORT="5174"

echo "🚀 Starting update for $CONTAINER_NAME..."

# 1. Pull the latest image
echo "📥 Pulling latest image..."
docker pull $IMAGE_NAME:latest

# 2. Stop the running container (if it exists)
echo "🛑 Stopping old container..."
docker stop $CONTAINER_NAME 2>/dev/null || echo "   Container was not running."

# 3. Remove the old container (if it exists)
echo "🗑️  Removing old container..."
docker rm $CONTAINER_NAME 2>/dev/null || echo "   Container did not exist."

# 4. Run the new container
echo "✨ Starting new container..."
docker run -d \
  --name $CONTAINER_NAME \
  -p $PORT:80 \
  --restart unless-stopped \
  $IMAGE_NAME:latest

echo "✅ Update complete! App is running on port $PORT"
