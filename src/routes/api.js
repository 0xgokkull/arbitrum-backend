import express from 'express';
import { storeWalletData, getWalletData, getAllWalletData } from '../controllers/walletController.js';
import { 
  registerComponent, 
  getComponentOwner, 
  getComponentsOwned, 
  getComponentsPurchased, 
  getAllComponents,
  purchaseComponent,
  purchaseComponentById
} from '../controllers/componentController.js';
import {
  storeIpfsHash,
  getIpfsHash,
  getHashCount
} from '../controllers/contractController.js';

const router = express.Router();

// ============================================================================
// WALLET DATA ENDPOINTS
// ============================================================================

// POST - Store wallet data
router.post('/wallet-data', storeWalletData);
router.post('/wallet-data/', storeWalletData);

// GET ALL - Retrieve all wallet data
router.get('/all-wallet-data', getAllWalletData);

// GET - Retrieve wallet data by wallet address
router.get('/wallet-data/:wallet_address', getWalletData);
router.get('/wallet-data/:wallet_address/', getWalletData);

// ============================================================================
// COMPONENT ENDPOINTS
// ============================================================================

// POST - Register component ownership
router.post('/register-component', registerComponent);

// GET - Get all components
router.get('/components', getAllComponents);

// POST - Purchase component by numeric ID (must come before :uniqueId route)
router.post('/component/:id(\\d+)/purchase', purchaseComponentById);

// POST - Purchase component by UUID
router.post('/component/:uniqueId/purchase', purchaseComponent);

// GET - Get component owner
router.get('/component/:uniqueId/owner', getComponentOwner);

// GET - Get components owned by address
router.get('/components/owned/:address', getComponentsOwned);

// GET - Get components purchased by address
router.get('/components/purchased/:address', getComponentsPurchased);

// ============================================================================
// SMART CONTRACT IPFS STORAGE ENDPOINTS
// ============================================================================

// POST - Store IPFS hash in smart contract
router.post('/contract/store-ipfs', storeIpfsHash);

// GET - Get IPFS hash from smart contract by ID
router.get('/contract/get-ipfs/:componentId', getIpfsHash);

// GET - Get total count of stored hashes
router.get('/contract/total', getHashCount);

export default router;
