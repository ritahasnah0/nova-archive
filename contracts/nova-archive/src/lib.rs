#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, Env, String};

#[contracttype]
#[derive(Clone, Debug)]
pub struct ResearchEntry {
    pub author: Address,
    pub title: String,
    pub ipfs_hash: String,
    pub timestamp: u64,
}

#[contracttype]
pub enum DataKey {
    Document(Address),
}

#[contract]
pub struct NovaArchive;

#[contractimpl]
impl NovaArchive {
    pub fn register_document(env: Env, author: Address, title: String, ipfs_hash: String) {
        author.require_auth();

        let entry = ResearchEntry {
            author: author.clone(),
            title,
            ipfs_hash,
            timestamp: env.ledger().timestamp(),
        };

        env.storage().instance().set(&DataKey::Document(author.clone()), &entry);
        env.storage().instance().extend_ttl(17280, 120960);

        env.events().publish((symbol_short!("register"), author), symbol_short!("success"));
    }

    pub fn get_document(env: Env, author: Address) -> Option<ResearchEntry> {
        env.storage().instance().get(&DataKey::Document(author))
    }
}
