#!/bin/bash

# Stylus Contract Deployment Script
# This script deploys the UI Marketplace contract to Arbitrum Sepolia

set -e

echo "🚀 Arbitrum Stylus Contract Deployment"
echo "======================================"
echo ""

# Navigate to contract directory
cd "$(dirname "$0")"

# Load .env file if it exists
if [ -f .env ]; then
    echo "📂 Loading configuration from .env file..."
    export $(grep -v '^#' .env | xargs)
fi

# Check if private key is provided (command line, .env, or environment variable)
if [ -n "$1" ]; then
    PRIVATE_KEY=$1
    echo "📌 Using PRIVATE_KEY from command line"
elif [ -n "$PRIVATE_KEY" ]; then
    echo "📌 Using PRIVATE_KEY from .env or environment"
else
    echo "❌ Error: Private key required"
    echo ""
    echo "Usage (Option 1 - Edit .env file):"
    echo "  1. Edit .env file and add your PRIVATE_KEY"
    echo "  2. Run: ./deploy.sh"
    echo ""
    echo "Usage (Option 2 - Command line):"
    echo "  ./deploy.sh <YOUR_PRIVATE_KEY>"
    echo ""
    echo "Usage (Option 3 - Environment variable):"
    echo "  export PRIVATE_KEY=0xabc123def456..."
    echo "  ./deploy.sh"
    echo ""
    exit 1
fi

# Validate private key format
if [[ ! $PRIVATE_KEY =~ ^0x[a-fA-F0-9]{64}$ ]]; then
    echo "⚠️  Warning: Private key should start with 0x and be 64 hex characters"
fi
RPC_URL="https://sepolia-rollup.arbitrum.io/rpc"

echo "📋 Configuration:"
echo "  Network: Arbitrum Sepolia"
echo "  RPC: $RPC_URL"
echo "  Chain ID: 421614"
echo ""

# Navigate to contract directory
cd "$(dirname "$0")"

echo "🔧 Building contract..."
cargo build --release --target wasm32-unknown-unknown

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build successful"
echo ""

echo "📤 Deploying contract to Arbitrum Sepolia..."
echo ""

# Deploy using cargo stylus
cargo stylus deploy \
    --private-key=$PRIVATE_KEY \
    --endpoint=$RPC_URL

if [ $? -ne 0 ]; then
    echo "❌ Deployment failed"
    exit 1
fi

echo ""
echo "✅ Contract deployed successfully!"
echo ""
echo "📝 Next steps:"
echo "  1. Copy the contract address from above"
echo "  2. Update ui-marketplace/src/config.js with the contract address"
echo "  3. Run: npm install && npm run dev"
echo ""
