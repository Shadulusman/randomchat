#!/bin/bash
set -e

echo "=== Omeelo Deployment to Oracle Cloud ==="
echo ""

# Pull latest code
echo "1. Pulling latest code..."
git pull origin main

# Build and start containers
echo "2. Building Docker images..."
docker compose build

echo "3. Starting services..."
docker compose up -d

echo ""
echo "=== Deployment complete! ==="
echo "Frontend: https://omeelo.com"
echo "Server:   https://omeelo.com/socket"
echo ""
echo "Check status: docker compose ps"
echo "View logs:    docker compose logs -f"
