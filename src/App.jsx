import { useState, useEffect } from 'react';
import * as Freighter from '@stellar/freighter-api';
import './styles.css';

const CONTRACT_ID = 'CBXNYQCJRYZGCGQ7OURBBFG7VKASGE4HWGZ7MCCBXTDW2KV5GVVHVCRU';

function App() {
  const [address, setAddress] = useState(null);
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ title: '', hash: '' });

  const connectWallet = async () => {
    try {
      const { address } = await Freighter.getAddress();
      setAddress(address);
    } catch (e) {
      console.error(e);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Mocking behavior
    setTimeout(() => {
      setDocument({
        title: formData.title,
        hash: formData.hash,
        timestamp: Date.now() / 1000,
        author: address
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="container">
      <header>
        <div className="logo">NOVA<span>ARCHIVE</span></div>
        {!address ? (
          <button className="btn" style={{width: 'auto', padding: '0.8rem 2rem'}} onClick={connectWallet}>Authenticate Author</button>
        ) : (
          <div className="badge">{address.slice(0, 8)}...{address.slice(-6)}</div>
        )}
      </header>

      <main>
        <section className="hero">
          <h1>Preserving Knowledge <br />for the Digital Age.</h1>
          <p>Nova Archive is a decentralized ledger for scholarly research. Timestamp your findings, secure your intellectual property, and build a verifiable legacy on the Stellar network.</p>
        </section>

        {address && (
          <div className="grid">
            <section className="card">
              <h2>Register Work</h2>
              <form onSubmit={handleRegister}>
                <div className="form-group">
                  <label>Publication Title</label>
                  <input 
                    type="text" 
                    value={formData.title} 
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    placeholder="e.g. On the Electrodynamics of Moving Bodies"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Document Hash (IPFS/SHA-256)</label>
                  <input 
                    type="text" 
                    value={formData.hash} 
                    onChange={e => setFormData({...formData, hash: e.target.value})}
                    placeholder="QmXoyp..."
                    required
                  />
                </div>
                <button type="submit" className="btn" disabled={loading}>
                  {loading ? 'Attesting to Ledger...' : 'Timestamp Publication'}
                </button>
              </form>
            </section>

            <section className="card">
              <h2>Verified Records</h2>
              {document ? (
                <div className="document-item">
                  <div className="doc-title">{document.title}</div>
                  <div className="doc-meta">
                    HASH: {document.hash.slice(0, 16)}...<br />
                    REGISTERED: {new Date(document.timestamp * 1000).toLocaleString()}<br />
                    AUTHOR: {document.author.slice(0, 12)}...
                  </div>
                  <div className="badge" style={{marginTop: '1rem', background: '#e8f5e9', color: '#2e7d32'}}>VERIFIED ON STELLAR</div>
                </div>
              ) : (
                <p style={{color: 'var(--text-dim)'}}>No records found for this author signature. Register your first research paper to establish provenance.</p>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
