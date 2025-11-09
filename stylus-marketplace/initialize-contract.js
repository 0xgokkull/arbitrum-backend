import { ethers } from 'ethers';

const CONTRACT_ADDRESS = '0xd3215799fb97296853bc07203c369e2611be55f3';
const PRIVATE_KEY = process.env.PRIVATE_KEY || '0x75eb3835b9eed4001f41d92b82c258a2a0fab4b3e09487e44524f48680277b9b';
const RPC_URL = 'https://sepolia-rollup.arbitrum.io/rpc'\;

const ABI = [
    "function initialize(address platform_wallet, uint256 platform_fee) external"
];

async function main() {
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);
    
    console.log('Initializing contract...');
    console.log('Platform wallet:', wallet.address);
    console.log('Platform fee: 30%');
    
    const tx = await contract.initialize(wallet.address, 30);
    console.log('Transaction hash:', tx.hash);
    
    await tx.wait();
    console.log('✅ Contract initialized!');
}

main().catch(console.error);
