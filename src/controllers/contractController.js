import { ethers } from 'ethers';
import { config } from 'dotenv';

config();

// Arbitrum Sepolia RPC
const provider = new ethers.JsonRpcProvider(
  'https://sepolia-rollup.arbitrum.io/rpc'
);

// Smart contract configuration
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000';
const CONTRACT_ABI = [
  {
    "type": "function",
    "name": "storeIpfsHash",
    "inputs": [{"name": "ipfsHash", "type": "string"}],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "getIpfsHash",
    "inputs": [{"name": "index", "type": "uint256"}],
    "outputs": [{"name": "", "type": "string"}],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "getHashCount",
    "inputs": [],
    "outputs": [{"name": "", "type": "uint256"}],
    "stateMutability": "view"
  }
];

// Store IPFS hash in smart contract
export const storeIpfsHash = async (req, res) => {
  try {
    const { ipfsHash, walletAddress } = req.body;

    if (!ipfsHash) {
      return res.status(400).json({ error: 'ipfsHash is required' });
    }

    if (!walletAddress) {
      return res.status(400).json({ error: 'walletAddress is required' });
    }

    // Use server's wallet to send transaction (server pays gas)
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
    
    // Create contract instance
    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, wallet);

    console.log(`📤 Storing IPFS hash: ${ipfsHash} for wallet: ${walletAddress}`);

    // Call storeIpfsHash function (camelCase)
    const tx = await contract.storeIpfsHash(ipfsHash);
    console.log(`⏳ Transaction sent: ${tx.hash}`);

    // Wait for confirmation
    const receipt = await tx.wait();
    console.log(`✅ Transaction confirmed in block: ${receipt.blockNumber}`);

    // Get count to determine the ID
    const count = await contract.getHashCount();
    const componentId = (count - BigInt(1)).toString(); // Last stored index

    res.json({
      success: true,
      ipfsHash,
      componentId,
      walletAddress,
      transactionHash: tx.hash,
      blockNumber: receipt.blockNumber,
      gasUsed: receipt.gasUsed.toString(),
      contractAddress: CONTRACT_ADDRESS,
      explorerUrl: `https://sepolia.arbiscan.io/tx/${tx.hash}`
    });

  } catch (error) {
    console.error('❌ Error storing IPFS hash:', error);
    res.status(500).json({
      error: 'Failed to store IPFS hash',
      details: error.message
    });
  }
};

// Get IPFS hash from smart contract
export const getIpfsHash = async (req, res) => {
  try {
    const { componentId } = req.params;

    // Create contract instance (read-only, no wallet needed)
    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);

    console.log(`📥 Fetching IPFS hash for index: ${componentId}`);

    // Call getIpfsHash function (camelCase)
    const ipfsHash = await contract.getIpfsHash(BigInt(componentId));
    
    console.log(`✅ Retrieved IPFS: ${ipfsHash}`);

    res.json({
      success: true,
      componentId,
      ipfsHash,
      contractAddress: CONTRACT_ADDRESS
    });

  } catch (error) {
    console.error('❌ Error fetching IPFS hash:', error);
    res.status(500).json({
      error: 'Failed to fetch IPFS hash',
      details: error.message
    });
  }
};

// Get total components stored
export const getHashCount = async (req, res) => {
  try {
    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
    const count = await contract.getHashCount();
    
    res.json({
      success: true,
      total: count.toString(),
      contractAddress: CONTRACT_ADDRESS
    });
  } catch (error) {
    console.error('❌ Error fetching count:', error);
    res.status(500).json({
      error: 'Failed to fetch count',
      details: error.message
    });
  }
};
