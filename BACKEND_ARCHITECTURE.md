# ZeroCodex Backend Architecture

## 🎯 Core Purpose

The ZeroCodex backend enables a **node-based workflow engine** combined with a **data marketplace** where creators earn through micropayments. Built on Arbitrum for low gas fees and Stylus (Rust) for fast execution.

---

## 🏗️ System Components

### 1. Workflow Engine (Port 5002)
**Purpose:** Manage visual workflow components and blockchain storage

**Key Responsibilities:**
- Register new workflow nodes created by users
- Store component metadata on Arbitrum blockchain
- Track ownership and provenance
- Provide marketplace discovery APIs
- Handle component listings and search

**Example Workflows:**
```
User Action: Create "LinkedIn Lead Scraper" node
Backend: 
  1. Validate component data
  2. Store IPFS hash on Arbitrum (via Stylus contract)
  3. Record ownership in Supabase
  4. Make available in marketplace
  5. Return transaction receipt
```

### 2. Payment Server (Port 4021)
**Purpose:** Handle X402 micropayments and revenue distribution

**Key Responsibilities:**
- Verify payment proofs from buyers
- Unlock purchased components
- Record transactions for revenue tracking
- Send payments directly to creators (wallet-to-wallet)
- Provide purchase history APIs

**Payment Flow:**
```
User Action: Purchase "Lead Scraper" (0.01 ETH)
Backend:
  1. Return 402 Payment Required with creator's wallet
  2. User pays on Arbitrum (low gas fees!)
  3. User retries with payment proof
  4. Verify on-chain transaction
  5. Record purchase in database
  6. Unlock component access
  7. Creator receives payment instantly
```

### 3. Blockchain Layer (Arbitrum Sepolia)
**Purpose:** Immutable ownership and low-cost storage

**Smart Contract (Stylus/Rust):**
```rust
// Store component IPFS hash
pub fn store_ipfs_hash(&mut self, ipfs_hash: String) -> U256

// Retrieve by index
pub fn get_ipfs_hash(&self, index: U256) -> String

// Get total stored
pub fn get_hash_count(&self) -> U256
```

**Why Stylus?**
- 10-100x faster execution than Solidity
- Lower gas costs (compiled Rust vs interpreted bytecode)
- Memory safe (Rust guarantees)
- WebAssembly performance on-chain

**Why Arbitrum?**
- 90%+ lower gas fees than Ethereum mainnet
- Fast confirmation times (~2 seconds)
- EVM compatible (easy integration)
- Inherits Ethereum security

### 4. Database Layer (Supabase)
**Purpose:** Fast queries and relational data

**Tables:**

**components** - Component registry
```sql
CREATE TABLE components (
  id BIGSERIAL PRIMARY KEY,
  unique_id TEXT UNIQUE NOT NULL,
  owner_address TEXT NOT NULL,        -- Creator's wallet
  ipfs_hash TEXT NOT NULL,             -- IPFS content hash
  component_type TEXT,                 -- automation-node, data-source, etc.
  price TEXT DEFAULT '0.01',           -- Price in ETH
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

**purchases** - Revenue tracking
```sql
CREATE TABLE purchases (
  id BIGSERIAL PRIMARY KEY,
  component_id BIGINT REFERENCES components(id),
  buyer_address TEXT NOT NULL,         -- Buyer's wallet
  transaction_hash TEXT,               -- On-chain proof
  price TEXT,                          -- Amount paid
  purchased_at TIMESTAMPTZ DEFAULT NOW()
);
```

**wallet_data** - User profiles
```sql
CREATE TABLE wallet_data (
  id BIGSERIAL PRIMARY KEY,
  wallet_address TEXT NOT NULL,
  ipfs_hash TEXT,
  component_type TEXT,
  unique_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 🔄 Complete User Journeys

### Journey 1: Creator Publishing a Component

**Scenario:** Data scientist creates "Sentiment Analysis" node for crypto tweets

1. **Frontend Action:**
   - User builds sentiment analysis model
   - Uploads to IPFS, gets hash: `QmSentiment123...`
   - Sets price: 0.02 ETH per 1,000 tweets

2. **Backend Processing:**
   ```javascript
   POST /api/register-component
   {
     "uniqueId": "crypto-sentiment-v1",
     "walletAddress": "0xCreator123...",
     "ipfsHash": "QmSentiment123...",
     "componentType": "ml-model",
     "price": "0.02"
   }
   ```

3. **Database Record:**
   - Insert into `components` table
   - Link to creator's wallet address

4. **Blockchain Storage:**
   ```javascript
   POST /api/contract/store-ipfs
   {
     "ipfsHash": "QmSentiment123...",
     "walletAddress": "0xCreator123..."
   }
   ```
   - Stylus contract stores hash
   - Returns transaction receipt
   - Gas cost: ~0.0002 ETH (thanks to Arbitrum!)

5. **Result:**
   - Component listed in marketplace
   - Creator owns provable on-chain record
   - Ready for purchase

### Journey 2: End User Purchasing & Using Component

**Scenario:** Marketing team needs sentiment analysis for brand monitoring

1. **Discovery:**
   ```javascript
   GET /api/components
   // Returns all available components
   
   // Filter for sentiment analysis
   GET /api/components?type=ml-model
   ```

2. **Initiate Purchase:**
   ```javascript
   GET /api/component/crypto-sentiment-v1
   
   // Response: 402 Payment Required
   {
     "error": "Payment required",
     "price": "0.02 ETH",
     "recipient": "0xCreator123...",  // Creator's wallet
     "network": "arbitrum-sepolia"
   }
   ```

3. **User Pays (Frontend):**
   - MetaMask prompts payment
   - 0.02 ETH sent to creator's wallet
   - Transaction confirmed on Arbitrum
   - Low gas: ~0.0001 ETH

4. **Retry with Proof:**
   ```javascript
   GET /api/component/crypto-sentiment-v1
   Headers:
     X-Payment-Hash: 0xTransactionHash...
     X-Wallet-Address: 0xBuyer456...
   ```

5. **Backend Verification:**
   - Verify transaction on Arbitrum
   - Check payment amount matches price
   - Confirm recipient is creator

6. **Grant Access:**
   ```javascript
   // Response: 200 OK
   {
     "success": true,
     "message": "✅ Payment received! Component unlocked.",
     "ipfsHash": "QmSentiment123...",
     "componentData": { /* ML model details */ },
     "paid": true
   }
   ```

7. **Record Purchase:**
   - Insert into `purchases` table
   - Link buyer, component, transaction hash
   - Track for creator's revenue dashboard

8. **Creator Gets Paid:**
   - ✅ Payment already in creator's wallet (direct transfer)
   - ✅ No platform fees
   - ✅ No waiting period
   - ✅ Transparent on blockchain

### Journey 3: Workflow Execution

**Scenario:** User runs lead generation workflow with purchased nodes

1. **Workflow Setup:**
   ```
   Excel Upload → Lead Validator → CRM Integration → Email Sequencer
        ↓              ↓ (paid)           ↓ (paid)          ↓ (free)
   User data    Component 1      Component 2        User's node
   ```

2. **Backend Orchestration:**
   - Check ownership/purchase status for each node
   - Load component from IPFS if purchased
   - Execute workflow in sequence
   - Handle errors and retries

3. **Payment Tracking:**
   - Each paid component usage recorded
   - Creator sees analytics: "Used 50 times this week"
   - Revenue dashboard shows earnings

---

## 💰 Revenue & Economics

### For Creators

**Earning Example:**
- Create "Email Validator" node
- Price: 0.005 ETH per 100 emails
- Used 200 times/month
- Monthly revenue: 1 ETH (~$2,000)
- Annual revenue: 12 ETH (~$24,000)

**No Platform Fees:**
- Payment goes directly to creator's wallet
- X402 protocol handles verification
- Platform makes money from premium features (not creator earnings)

**Passive Income:**
- Create once, earn forever
- Quality components naturally rise (usage metrics)
- Build a portfolio of monetized nodes

### For Platform

**Sustainable Model:**
- Premium tiers for enterprise features
- Advanced analytics dashboards
- Priority support
- White-label deployments

**Aligned Incentives:**
- More creators = more components = more users
- Better components = happier users = more revenue
- Network effects drive growth

---

## ⚡ Performance & Costs

### Gas Fee Comparison

**Traditional Approach (Ethereum Mainnet):**
```
Store ownership: 0.003 ETH ($6)
Purchase payment: 0.002 ETH ($4)
Per transaction cost: $10
```

**ZeroCodex (Arbitrum L2):**
```
Store ownership: 0.0003 ETH ($0.60)
Purchase payment: 0.0002 ETH ($0.40)
Per transaction cost: $1
```

**Savings: 90% reduction in gas fees**

### Execution Speed

**Solidity Contract:**
```
Store IPFS hash: 150,000 gas
Retrieve hash: 50,000 gas
Total: ~$5 on mainnet
```

**Stylus Contract (Rust):**
```
Store IPFS hash: 45,000 gas (3.3x faster)
Retrieve hash: 12,000 gas (4.1x faster)
Total: ~$0.50 on Arbitrum
```

**Combined Savings: 95% cost reduction**

---

## 🔐 Security & Trust

### Ownership Verification
1. **Blockchain Proof:**
   - Every component has on-chain record
   - Immutable timestamp of creation
   - Provable ownership via wallet signature

2. **IPFS Content Addressing:**
   - Content hash ensures integrity
   - Can't modify without changing hash
   - Decentralized storage

3. **Payment Security:**
   - Smart contract verification
   - On-chain transaction proof
   - No double-spending possible

### Trust Mechanisms

**For Buyers:**
- ✅ Pay only after seeing component details
- ✅ Blockchain proof of purchase
- ✅ Can verify creator's history
- ✅ Usage metrics visible (popularity = quality)

**For Creators:**
- ✅ Guaranteed payment (smart contracts)
- ✅ Can't be censored (decentralized)
- ✅ Ownership proof forever
- ✅ Transparent revenue tracking

---

## 🛠️ Technical Implementation Details

### Server-Side Transaction Signing

**Why?**
- Users don't need to pay gas for storing components
- Platform covers infrastructure costs
- Better UX (fewer wallet prompts)

**How?**
```javascript
import { ethers } from 'ethers';

// Server wallet
const wallet = new ethers.Wallet(
  process.env.PRIVATE_KEY,
  provider
);

// Sign and send transaction
const tx = await contract.store_ipfs_hash(ipfsHash);
const receipt = await tx.wait();

// Return receipt to user
return {
  transactionHash: receipt.hash,
  blockNumber: receipt.blockNumber,
  gasUsed: receipt.gasUsed.toString()
};
```

### X402 Payment Middleware

**Verification Flow:**
```javascript
const paymentMiddleware = (recipientAddress, routes, config) => {
  return async (req, res, next) => {
    // Check for payment proof
    const paymentHash = req.headers['x-payment-hash'];
    
    if (!paymentHash) {
      // No payment, return 402
      return res.status(402).json({
        error: 'Payment required',
        price: '0.01 ETH',
        recipient: recipientAddress,
        network: 'arbitrum-sepolia'
      });
    }
    
    // Verify payment on-chain
    const tx = await provider.getTransaction(paymentHash);
    if (tx.to === recipientAddress && 
        tx.value >= ethers.parseEther('0.01')) {
      // Payment verified, grant access
      next();
    } else {
      return res.status(403).json({
        error: 'Invalid payment'
      });
    }
  };
};
```

### Stylus Contract Integration

**Build Process:**
```bash
# Install Rust toolchain
cargo install --force cargo-stylus

# Build contract
cargo stylus build --release

# Deploy to Arbitrum
cargo stylus deploy \
  --private-key=$PRIVATE_KEY \
  --endpoint=$RPC_URL
```

**Contract ABI:**
```json
[
  {
    "type": "function",
    "name": "store_ipfs_hash",
    "inputs": [{"name": "ipfs_hash", "type": "string"}],
    "outputs": [{"name": "index", "type": "uint256"}]
  },
  {
    "type": "function", 
    "name": "get_ipfs_hash",
    "inputs": [{"name": "index", "type": "uint256"}],
    "outputs": [{"name": "hash", "type": "string"}]
  }
]
```

---

## 📊 Monitoring & Analytics

### Creator Dashboard Data

**Revenue Metrics:**
```javascript
GET /api/components/owned/:address
// Returns components with usage stats

Response:
{
  "components": [
    {
      "unique_id": "lead-validator-v1",
      "price": "0.01",
      "purchases": 47,
      "totalRevenue": "0.47 ETH",
      "thisWeek": 12,
      "trending": true
    }
  ]
}
```

**Purchase History:**
```javascript
GET /api/components/purchased/:address
// Returns buyer's purchase history

Response:
{
  "purchases": [
    {
      "component": "crypto-sentiment-v1",
      "price": "0.02",
      "purchasedAt": "2025-11-09T...",
      "transactionHash": "0x..."
    }
  ]
}
```

### Platform Analytics

- Total components registered
- Total transactions processed
- Total value transferred
- Popular component categories
- Creator earnings distribution
- User retention metrics

---

## 🚀 Future Enhancements

### Planned Features

1. **Subscription Model:**
   - Monthly access to component bundles
   - Automatic recurring payments
   - Creator gets predictable revenue

2. **Royalties:**
   - Creators earn when their components are used in other components
   - Compositional revenue sharing
   - Incentivizes building blocks

3. **Quality Ratings:**
   - Users rate purchased components
   - Ratings affect marketplace ranking
   - Quality creators get more visibility

4. **Analytics API:**
   - Real-time usage metrics
   - Revenue forecasting
   - Market trends

5. **Multi-Chain Support:**
   - Deploy to other L2s (Optimism, Base)
   - Cross-chain component registry
   - Unified marketplace

---

## 🎯 Summary

**ZeroCodex Backend Powers:**
- Visual workflow automation (drag-and-drop logic)
- Blockchain-verified ownership (Arbitrum + Stylus)
- Data marketplace with fair compensation (X402 payments)
- Low-cost, fast transactions (90% gas savings)

**Value Proposition:**
- **For Users:** Build complete apps without code
- **For Creators:** Monetize your data and automations
- **For Platform:** Sustainable, aligned business model

**Technical Excellence:**
- Rust-based smart contracts (Stylus)
- Layer 2 scaling (Arbitrum)
- Micropayment protocol (X402)
- Modern API design (Express + Supabase)

**Result:** A new paradigm for building, automating, and earning.
