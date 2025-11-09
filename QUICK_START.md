# 🚀 ZeroCodex Backend - Quick Start Guide

## What This Backend Powers

**ZeroCodex Backend** enables:
- ✅ Node-based visual workflow builder
- ✅ Data marketplace with blockchain ownership
- ✅ X402 micropayments (pay-per-use)
- ✅ Arbitrum storage (low gas fees)
- ✅ Stylus contracts (fast execution)

---

## 📁 Repository Structure

```
arbitrum-x402backend/
├── 📄 README.md                    ← Main documentation (updated)
├── 📄 BACKEND_ARCHITECTURE.md      ← Deep dive into system design
├── 📄 PAYMENT_SYSTEM.md            ← Payment flow & economics
├── 📄 VISION.md                    ← Complete platform vision
├── 📄 QUICK_START.md               ← This file
│
├── src/
│   ├── index.js                    ← Main backend (Port 5002)
│   ├── payment-server.js           ← Payment server (Port 4021)
│   │
│   ├── config/
│   │   └── supabase.js            ← Database client
│   │
│   ├── controllers/
│   │   ├── contractController.js   ← Arbitrum interactions
│   │   ├── componentController.js  ← Component management
│   │   └── walletController.js     ← Wallet data
│   │
│   ├── routes/
│   │   └── api.js                 ← Route definitions
│   │
│   └── types/
│       └── schemas.js             ← Data schemas
│
├── stylus-marketplace/
│   ├── src/
│   │   └── lib.rs                 ← Rust smart contract
│   ├── Cargo.toml                 ← Rust configuration
│   └── marketplace-abi.json       ← Contract ABI
│
├── package.json                   ← Dependencies
└── .env                          ← Environment variables
```

---

## ⚡ Quick Setup (5 Minutes)

### 1. Install Dependencies

```bash
npm install
```

**Installed:**
- `express` - API server
- `ethers` - Blockchain interaction
- `@supabase/supabase-js` - Database
- `x402-express` - Payment middleware
- `cors`, `dotenv` - Utilities

### 2. Configure Environment

Create `.env` file:

```env
# Wallet (for signing transactions)
ADDRESS=0x5bdf0012b83d1c7720a60bc53db303ffc932ac49
PRIVATE_KEY=0x75eb3835b9eed4001f41d92b82c258a2a0fab4b3e09487e44524f48680277b9b

# Smart Contract
CONTRACT_ADDRESS=0x17574ad15414d794eeef778e5264b8ca05d23f80

# Arbitrum Network
RPC_URL=https://sepolia-rollup.arbitrum.io/rpc
CHAIN_ID=421614
NETWORK=arbitrum-sepolia

# Servers
PORT=5002
PAYMENT_PORT=4021

# Supabase Database
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key

# X402 Protocol
FACILITATOR_URL=https://x402.org/facilitator
```

**Get Free Testnet ETH:**
- Faucet: https://faucet.quicknode.com/arbitrum/sepolia
- Send to: Your wallet address

### 3. Start Servers

```bash
# Start main backend (Port 5002)
npm run dev

# In another terminal, start payment server (Port 4021)
# (Currently both run together, but can be separated)
```

**You should see:**
```
🚀 Vibe Backend with Components Started!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 Server:      http://localhost:5002
💾 Supabase:    Connected
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 Available Endpoints:
  🆓 WALLET DATA: ...
  🎨 COMPONENTS: ...
  📦 SMART CONTRACT (IPFS Storage): ...
```

### 4. Test the API

```bash
# Health check
curl http://localhost:5002/api/health

# Should return:
{
  "status": "ok",
  "message": "Server is running",
  "supabase": "connected"
}
```

✅ **Backend is running!**

---

## 🧪 Test Workflows

### Workflow 1: Register a Component (Creator)

**Scenario:** You've created a "LinkedIn Lead Scraper" node

```bash
curl -X POST http://localhost:5002/api/register-component \
  -H "Content-Type: application/json" \
  -d '{
    "uniqueId": "linkedin-scraper-v1",
    "walletAddress": "0x6B015Df62da64A12dF2e13d2fFAb9BFd99a838a2",
    "ipfsHash": "QmLeadScraperABC123",
    "componentType": "automation-node",
    "price": "0.015"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Component registered successfully",
  "uniqueId": "linkedin-scraper-v1",
  "owner": "0x6B015Df62da64A12dF2e13d2fFAb9BFd99a838a2",
  "data": {
    "id": 1,
    "unique_id": "linkedin-scraper-v1",
    "owner_address": "0x6B015...",
    "ipfs_hash": "QmLeadScraperABC123",
    "component_type": "automation-node",
    "price": "0.015",
    "created_at": "2025-11-09T..."
  }
}
```

### Workflow 2: Store on Arbitrum Blockchain

**Scenario:** Create immutable ownership proof

```bash
curl -X POST http://localhost:5002/api/contract/store-ipfs \
  -H "Content-Type: application/json" \
  -d '{
    "ipfsHash": "QmLeadScraperABC123",
    "walletAddress": "0x6B015Df62da64A12dF2e13d2fFAb9BFd99a838a2"
  }'
```

**Response:**
```json
{
  "success": true,
  "ipfsHash": "QmLeadScraperABC123",
  "componentId": "0",
  "transactionHash": "0xabc123def456...",
  "blockNumber": 213352126,
  "gasUsed": "45821",
  "explorerUrl": "https://sepolia.arbiscan.io/tx/0xabc123..."
}
```

**View on blockchain:**
- Click the `explorerUrl` to see transaction
- **Gas cost: ~$0.50** (vs $5+ on Ethereum mainnet)

### Workflow 3: Browse Marketplace (User)

**Scenario:** User looking for automation nodes

```bash
curl http://localhost:5002/api/components
```

**Response:**
```json
{
  "success": true,
  "count": 1,
  "components": [
    {
      "unique_id": "linkedin-scraper-v1",
      "owner_address": "0x6B015...",
      "ipfs_hash": "QmLeadScraperABC123",
      "component_type": "automation-node",
      "price": "0.015",
      "created_at": "2025-11-09T..."
    }
  ]
}
```

### Workflow 4: Purchase Component (Payment Flow)

**Step 1: Request Access (Unpaid)**

```bash
curl http://localhost:4021/api/component/linkedin-scraper-v1
```

**Response: 402 Payment Required**
```json
{
  "error": "Payment required",
  "price": "0.015 ETH",
  "recipient": "0x6B015Df62da64A12dF2e13d2fFAb9BFd99a838a2",
  "network": "arbitrum-sepolia"
}
```

**Step 2: Send Payment (Use MetaMask or ethers.js)**

```javascript
// Frontend code (for reference)
const tx = await signer.sendTransaction({
  to: "0x6B015Df62da64A12dF2e13d2fFAb9BFd99a838a2",
  value: ethers.parseEther("0.015")
});
await tx.wait();
console.log("Payment hash:", tx.hash);
```

**Step 3: Retry with Proof**

```bash
curl http://localhost:4021/api/component/linkedin-scraper-v1 \
  -H "X-Payment-Hash: 0xYourTransactionHash" \
  -H "X-Wallet-Address: 0xYourWalletAddress"
```

**Response: 200 OK**
```json
{
  "success": true,
  "message": "✅ Payment received! Component unlocked.",
  "uniqueId": "linkedin-scraper-v1",
  "ipfsHash": "QmLeadScraperABC123",
  "componentData": { /* component details */ },
  "paid": true
}
```

### Workflow 5: Check Revenue (Creator)

**Scenario:** Creator wants to see earnings

```bash
curl http://localhost:5002/api/components/owned/0x6B015Df62da64A12dF2e13d2fFAb9BFd99a838a2
```

**Response:**
```json
{
  "success": true,
  "count": 1,
  "components": [
    {
      "unique_id": "linkedin-scraper-v1",
      "price": "0.015",
      "created_at": "2025-11-09T..."
    }
  ]
}
```

Then check purchases:
```bash
# This would show purchase history (future feature: aggregated revenue)
```

---

## 📊 Understanding the Flow

### Data Flow Diagram

```
Creator                Backend               Blockchain            Database
   |                      |                      |                    |
   | 1. Register         |                      |                    |
   |-------------------->|                      |                    |
   |                     | 2. Store in DB       |                    |
   |                     |------------------------------------->|     |
   |                     |                      |                    |
   |                     | 3. Store on-chain    |                    |
   |                     |--------------------->|                    |
   |                     |                      | 4. Tx Receipt      |
   |                     |<---------------------|                    |
   | 5. Success          |                      |                    |
   |<--------------------|                      |                    |
   |                     |                      |                    |

User                   Backend               Blockchain            Creator
   |                      |                      |                    |
   | 6. Request access   |                      |                    |
   |-------------------->|                      |                    |
   | 7. 402 Payment Req  |                      |                    |
   |<--------------------|                      |                    |
   |                     |                      |                    |
   | 8. Send payment     |                      |                    |
   |-------------------------------------->|                         |
   |                                       |------------------------->|
   |                                       | 9. ETH transferred       |
   |                     |                      |                    |
   | 10. Retry w/ proof |                      |                    |
   |-------------------->|                      |                    |
   |                     | 11. Verify on-chain  |                    |
   |                     |--------------------->|                    |
   |                     | 12. Confirmed        |                    |
   |                     |<---------------------|                    |
   | 13. Access granted  |                      |                    |
   |<--------------------|                      |                    |
```

---

## 💰 Economics at a Glance

### Cost Comparison

**Ethereum Mainnet:**
```
Register component: $5 gas
Store on-chain: $8 gas
User payment: $6 gas
Total: $19 in fees per workflow
```

**Arbitrum L2:**
```
Register component: $0.50 gas
Store on-chain: $0.80 gas
User payment: $0.40 gas
Total: $1.70 in fees per workflow
```

**Savings: 91% reduction**

### Revenue Example

**Creator publishes:**
- LinkedIn Scraper - 0.015 ETH ($30)
- Email Validator - 0.01 ETH ($20)
- CRM Sync Node - 0.008 ETH ($16)

**Month 1:**
- 10 + 15 + 8 purchases = 0.414 ETH ($828)

**Month 3:**
- 50 + 80 + 40 purchases = 2.47 ETH ($4,940)

**Created once, earns forever!**

---

## 🔧 Advanced Configuration

### Database Setup (Supabase)

**Create tables:**

```sql
-- Components table
CREATE TABLE components (
  id BIGSERIAL PRIMARY KEY,
  unique_id TEXT UNIQUE NOT NULL,
  owner_address TEXT NOT NULL,
  ipfs_hash TEXT NOT NULL,
  component_type TEXT,
  price TEXT DEFAULT '0.01',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Purchases table
CREATE TABLE purchases (
  id BIGSERIAL PRIMARY KEY,
  component_id BIGINT REFERENCES components(id),
  buyer_address TEXT NOT NULL,
  transaction_hash TEXT,
  price TEXT,
  purchased_at TIMESTAMPTZ DEFAULT NOW()
);

-- Wallet data table
CREATE TABLE wallet_data (
  id BIGSERIAL PRIMARY KEY,
  wallet_address TEXT NOT NULL,
  ipfs_hash TEXT,
  component_type TEXT,
  unique_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Smart Contract (Already Deployed)

**Address:** `0x17574ad15414d794eeef778e5264b8ca05d23f80`
**Network:** Arbitrum Sepolia
**Explorer:** https://sepolia.arbiscan.io/address/0x17574ad15414d794eeef778e5264b8ca05d23f80

**Functions:**
- `store_ipfs_hash(string)` - Store component hash
- `get_ipfs_hash(uint256)` - Retrieve by index
- `get_hash_count()` - Total stored

---

## 📚 Documentation Reference

**Core Docs:**
- `README.md` - Overview & API reference
- `BACKEND_ARCHITECTURE.md` - System design deep dive
- `PAYMENT_SYSTEM.md` - Payment flow & economics
- `VISION.md` - Complete platform vision
- `QUICK_START.md` - This file

**External Resources:**
- Arbitrum Docs: https://docs.arbitrum.io/
- Stylus Guide: https://docs.arbitrum.io/stylus/
- X402 Protocol: https://x402.org/
- Supabase Docs: https://supabase.com/docs

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check dependencies
npm install

# Check .env file exists
cat .env

# Check ports are available
lsof -i :5002
lsof -i :4021
```

### Supabase connection error
```bash
# Verify SUPABASE_URL and SUPABASE_ANON_KEY
# Check Supabase dashboard for correct values
# Ensure tables are created
```

### Blockchain transaction fails
```bash
# Check wallet has testnet ETH
# Verify RPC_URL is correct
# Ensure PRIVATE_KEY has 0x prefix
# Check network (should be Arbitrum Sepolia, chain ID 421614)
```

### Payment verification fails
```bash
# Ensure transaction is confirmed (wait a few seconds)
# Verify payment sent to correct address
# Check payment amount >= component price
# Ensure on Arbitrum Sepolia (not mainnet)
```

---

## 🚀 Next Steps

### For Developers
1. ✅ Backend running locally
2. ✅ Test API endpoints
3. ✅ Register sample components
4. ⏭️ Build frontend integration
5. ⏭️ Create custom workflow nodes
6. ⏭️ Deploy to production

### For Creators
1. ✅ Understand payment flow
2. ✅ Set up wallet (MetaMask)
3. ✅ Get testnet ETH
4. ⏭️ Create your first component
5. ⏭️ Publish to marketplace
6. ⏭️ Track earnings

### For Users
1. ✅ Browse components API
2. ✅ Understand pricing
3. ✅ Test payment flow
4. ⏭️ Build workflows
5. ⏭️ Automate business processes
6. ⏭️ Scale operations

---

## 📞 Support

**Documentation:**
- Read `BACKEND_ARCHITECTURE.md` for technical details
- Read `PAYMENT_SYSTEM.md` for payment specifics
- Read `VISION.md` for big picture

**Resources:**
- Contract: https://sepolia.arbiscan.io/address/0x17574ad15414d794eeef778e5264b8ca05d23f80
- Faucet: https://faucet.quicknode.com/arbitrum/sepolia
- RPC: https://sepolia-rollup.arbitrum.io/rpc

---

## 🎯 Key Takeaways

**This backend enables:**
1. ✅ Visual workflow builder (drag-and-drop automation)
2. ✅ Data marketplace (buy/sell components)
3. ✅ Blockchain ownership (Arbitrum + Stylus)
4. ✅ Fair compensation (X402 micropayments)
5. ✅ Low costs (90% gas savings)

**Platform value:**
- Build apps without coding
- Automate business operations
- Monetize your contributions
- All enabled by blockchain

**🎯 ZeroCodex: Build Faster. Operate Smarter. Earn Together.**
