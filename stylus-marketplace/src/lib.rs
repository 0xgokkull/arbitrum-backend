// Arbitrum Stylus IPFS Hash Storage Contract
#![cfg_attr(not(feature = "export-abi"), no_main)]
extern crate alloc;

use alloc::string::String;
use alloc::vec::Vec;
use stylus_sdk::prelude::*;
use stylus_sdk::alloy_primitives::U256;
use stylus_sdk::storage::{StorageMap, StorageU256, StorageBytes};

sol_storage! {
    #[entrypoint]
    pub struct IpfsStorage {
        StorageMap<U256, StorageBytes> ipfs_hashes;
        StorageU256 hash_count;
    }
}

#[public]
impl IpfsStorage {
    pub fn store_ipfs_hash(&mut self, ipfs_hash: String) {
        let current_count = self.hash_count.get();
        let mut storage_bytes = self.ipfs_hashes.setter(current_count);
        storage_bytes.set_bytes(ipfs_hash.as_bytes());
        self.hash_count.set(current_count + U256::from(1));
    }

    pub fn get_ipfs_hash(&self, index: U256) -> String {
        let bytes = self.ipfs_hashes.getter(index).get_bytes();
        String::from_utf8(bytes).unwrap_or_default()
    }

    pub fn get_hash_count(&self) -> U256 {
        self.hash_count.get()
    }

    pub fn get_all_hashes(&self) -> Vec<String> {
        let count = self.hash_count.get();
        let mut hashes = Vec::new();
        let max = if count > U256::from(100) { U256::from(100) } else { count };
        
        for i in 0..max.as_limbs()[0] as usize {
            let bytes = self.ipfs_hashes.getter(U256::from(i)).get_bytes();
            if let Ok(hash) = String::from_utf8(bytes) {
                hashes.push(hash);
            }
        }
        hashes
    }
}