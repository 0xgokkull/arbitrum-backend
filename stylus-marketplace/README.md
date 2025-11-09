# Arbitrum Stylus UI Marketplace

Complete UI component marketplace with encrypted storage and automatic payment splits.

## Features

- 🔐 **Encrypted Storage**: Content encrypted in browser, stored on Walrus
- 💰 **Automatic Splits**: 70% to provider, 30% to platform
- ⛓️ **On-Chain Access**: All access control on Arbitrum
- 🚀 **Low Gas Costs**: 10-100x cheaper than Ethereum mainnet

## Build & Deploy

### Prerequisites

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install Stylus CLI
cargo install --force cargo-stylus

# Add WASM target
rustup target add wasm32-unknown-unknown
```

### Build Contract

```bash
cd stylus-marketplace
cargo stylus check
```

### Deploy to Arbitrum Sepolia

```bash
# Deploy
cargo stylus deploy \
  --private-key-path=<PRIVATE_KEY_FILE> \
  --endpoint=https://sepolia-rollup.arbitrum.io/rpc

# Initialize after deployment
cast send <CONTRACT_ADDRESS> "init()" \
  --rpc-url https://sepolia-rollup.arbitrum.io/rpc \
  --private-key <YOUR_PRIVATE_KEY>
```

### Export ABI

```bash
cargo stylus export-abi
```

## Contract Functions

### For Providers

- `upload_component()` - Upload encrypted component to marketplace
- `deactivate_component()` - Remove component from marketplace
- `update_price()` - Change component price

### For Consumers

- `purchase_component()` - Buy component (auto-splits payment)
- `has_access()` - Check if user owns component
- `get_decryption_info()` - Get decryption keys (only after purchase)

### Admin Functions

- `update_platform_wallet()` - Change platform wallet
- `update_fees()` - Adjust revenue split
- `transfer_admin()` - Transfer admin rights

## Architecture

```
Provider Browser:
  1. Encrypt file (AES-256-GCM)
  2. Upload to Walrus
  3. Call upload_component()

Consumer Browser:
  1. Call purchase_component() [pays ETH]
  2. Download from Walrus
  3. Call get_decryption_info()
  4. Decrypt locally
```

## Gas Costs (Approximate)

- Upload component: ~100,000 gas (~$0.10 on Arbitrum)
- Purchase: ~150,000 gas (~$0.15 on Arbitrum)
- View functions: FREE (read-only)

## Networks

### Arbitrum Sepolia (Testnet)
- RPC: https://sepolia-rollup.arbitrum.io/rpc
- Chain ID: 421614
- Faucet: https://faucet.quicknode.com/arbitrum/sepolia

### Arbitrum One (Mainnet)
- RPC: https://arb1.arbitrum.io/rpc
- Chain ID: 42161

## Testing

```bash
cargo test
```

## Security

- ✅ Encryption happens client-side (zero-knowledge)
- ✅ Keys only accessible after purchase
- ✅ Immutable payment splits
- ✅ Non-custodial (no funds held in contract)

## License

MIT
