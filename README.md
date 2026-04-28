# 📚 Nova Archive
### Decentralized Academic Research & Intellectual Property Registry

![Nova Preview](nova_preview.png)

## 📖 What is this?
Nova Archive is a decentralized infrastructure for timestamping and archiving academic research and intellectual property. Built on the Stellar network using Soroban smart contracts, it allows researchers and authors to create an immutable proof of discovery by registering their work's metadata and cryptographic hashes directly on the blockchain.

## ⚠️ The Problem
The current academic publishing system is slow, expensive, and often lacks transparency. Authors struggle to establish early provenance for their ideas without undergoing lengthy peer-review processes, and digital intellectual property remains vulnerable to plagiarism or tampering before official publication.

## 🚀 The Vision
Our vision is to provide a "zero-barrier" layer for global knowledge preservation. By allowing anyone to instantly attest to their findings on a public, immutable ledger, Nova Archive democratizes intellectual property rights and ensures that every discovery has a verifiable birth date that cannot be altered or suppressed.

## ✨ Key Features
- **Immutable Provenance**: Establish a permanent, timestamped record of your research.
- **Scholarly Interface**: A clean, high-contrast UI designed for academic clarity with zero animations.
- **Privacy-First Hash Storage**: Store only cryptographic hashes (IPFS/SHA-256) to prove existence without exposing sensitive data.
- **Decentralized Verifiability**: Anyone can verify the authenticity of a registered work using its on-chain signature.

---

## 🏗 Smart Contract Details
- **Network**: Stellar Testnet
- **Contract ID**: `CBXNYQCJRYZGCGQ7OURBBFG7VKASGE4HWGZ7MCCBXTDW2KV5GVVHVCRU`
- **Language**: Rust (Soroban SDK)

### Contract Functions
- `register_document(author, title, hash)`: Create an immutable attestation for a work.
- `get_document(author)`: Retrieve the latest verified record for a specific author.

---

## 💻 Local Deployment Guide

### Prerequisites
- Node.js v18+
- [Stellar CLI](https://developers.stellar.org/docs/build/smart-contracts/getting-started/setup)
- [Freighter Wallet](https://www.freighter.app/)

### Installation & Run
1. **Clone & Install**:
   ```bash
   git clone https://github.com/ritahasnah0/nova-archive.git
   cd nova-archive
   npm install
   ```

2. **Run Frontend**:
   ```bash
   npm run dev
   ```

3. **Build Contract (Optional)**:
   ```bash
   cd contracts/nova-archive
   stellar contract build
   ```

---

## 📂 Project Structure
- `contracts/nova-archive`: Soroban smart contract source code.
- `src/App.jsx`: Main React application logic (Zero Animations).
- `src/styles.css`: Scholarly "Nova" design system.
- `dist/`: Production build output.

---
*Preserving knowledge for 🖋️ generations to come on Stellar.*
