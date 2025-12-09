import React, { useState } from 'react';
import { ethers } from 'ethers';
import Link from 'next/link';
import { fetchBnbPrice } from '../hooks/useWeb3';

const API_BASE_URL = 'http://localhost:3001';
const RECEIVER_WALLET = '0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B';
const USD_RATE = 1.0;

const Header = () => (
    <div className="header-container compact">
        <div className="header-top">
            <div className="brand-mark">
                <img src="/eqoschain_logo.png" alt="EQOSChain" className="site-logo" />
                <div>
                    <p className="brand-subtitle">EQOS Presale</p>
                    <strong>Wallet-First Ecosystem</strong>
                </div>
            </div>
            <div className="link-group">
                <Link href="/" className="ghost-btn">Walletverse</Link>
                <Link href="/presale" className="btn-primary">Presale</Link>
            </div>
        </div>
    </div>
);

const Presale = () => {
    const [amount, setAmount] = useState(10);
    const [status, setStatus] = useState('');

    const handlePresaleBuy = async () => {
        if (typeof window.ethereum === 'undefined') return setStatus("Please connect a Web3 wallet.");
        if (amount <= 0) return setStatus("Please enter a valid amount.");

        setStatus("Processing Presale purchase...");
        try {
            const requiredUSD = amount * USD_RATE;
            const bnbPrice = await fetchBnbPrice();
            const bnbAmount = requiredUSD / bnbPrice;

            const provider = new ethers.BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();

            const tx = await signer.sendTransaction({
                to: RECEIVER_WALLET,
                value: ethers.parseEther(bnbAmount.toFixed(8)),
            });

            setStatus(`Transaction sent for $${requiredUSD.toFixed(2)}. Waiting confirmation...`);
            await tx.wait();

            const buyerAddress = await signer.getAddress();
            await fetch(`${API_BASE_URL}/api/wallet/presale/track`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ buyerAddress, usdAmount: requiredUSD, eqosAmount: amount })
            });

            setStatus(`Success! Purchased ${amount} EQOS. Transaction confirmed. ✨`);
        } catch (error) {
            console.error("Presale Payment Error:", error);
            setStatus(`Payment Failed: User cancelled, insufficient funds, or transaction error.`);
        }
    };

    return (
        <div className="container presale-shell">
            <Header />

            <div className="presale-hero">
                <div className="hero-copy">
                    <div className="accent-chip">Presale Live</div>
                    <h1>Claim your EQOS allocation before the crowd.</h1>
                    <p>Secure early tokens, lock in the $1 EQOS rate, and fuel the wallet-powered hype cycle.</p>
                    <div className="hero-tags">
                        <span className="pill">BSC Network</span>
                        <span className="pill">BNB Payments</span>
                        <span className="pill">Killer UI</span>
                    </div>
                </div>
                <div className="hero-visual">
                    <img src="/presale_banner.jpg" alt="Presale" className="presale-banner" />
                </div>
            </div>

            <div className="presale-layout">
                <div className="glass-card presale-card">
                    <div className="card-header">
                        <div className="accent-chip gold">Purchase</div>
                        <h2>EQOS COIN PRESALE</h2>
                    </div>
                    <p className="subtle-text">
                        Welcome to the pre-sale round. Secure your EQOS tokens at the initial price before the public launch.
                    </p>
                    <div className="divider" />
                    <div className="presale-metrics">
                        <div className="metric">
                            <span className="label">Rate</span>
                            <strong>1 EQOS = 1 USD</strong>
                        </div>
                        <div className="metric">
                            <span className="label">Network</span>
                            <strong>BSC · BNB</strong>
                        </div>
                        <div className="metric">
                            <span className="label">Minimum</span>
                            <strong>1 EQOS</strong>
                        </div>
                    </div>

                    <h4>Purchase EQOS Tokens</h4>
                    <input
                        type="number"
                        placeholder="EQOS Amount (Min 1)"
                        value={amount}
                        onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                        min={1}
                        className="input-control"
                    />
                    <p className="subtle-text">You will pay: ${amount.toFixed(2)} USD equivalent in BNB.</p>
                    <button
                        onClick={handlePresaleBuy}
                        className="btn-primary full-width"
                    >
                        BUY NOW ({amount} EQOS)
                    </button>
                    {status && <p className={`status-text ${status.includes('Success') ? 'success' : 'error'}`}>{status}</p>}
                </div>

                <div className="glass-card info-card">
                    <div className="card-header">
                        <div className="accent-chip">Why EQOS</div>
                        <h3>Wallet-centric hype, professional polish.</h3>
                    </div>
                    <ul className="list-checks">
                        <li>Wallet-first reputation layer with boosts and donations.</li>
                        <li>Referral rewards and social proof baked into every action.</li>
                        <li>Calibrated for BSC with streamlined WalletConnect + MetaMask flows.</li>
                    </ul>
                    <div className="callout gradient">
                        <p><strong>Reminder:</strong> Connect a Web3 wallet on BSC before purchasing.</p>
                        <Link href="/" className="ghost-btn">Back to Walletverse</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Presale;
