// pages/index.js (Enhanced UI)

import React, { useState } from 'react';
import useWeb3 from '../hooks/useWeb3';
import Link from 'next/link';
import dynamic from 'next/dynamic';

// Components and Views
import Header from '../components/Header';
import MyProfileComponent from '../components/MyProfile';
const RefWalletTab = dynamic(() => Promise.resolve(({ children }) => <>{children}</>), { ssr: false });

const API_BASE_URL = 'https://api.eqoschain.com';

// --- SOSYAL MEDYA FOOTER COMPONENT (YENİ BUTONLARLA) ---
const SocialMediaFooter = () => (
    <div className="social-footer-container">
        <h3>Follow the Movement</h3>
        <div className="social-links">
            <a
                href="YOUR_TELEGRAM_LINK"
                target="_blank"
                rel="noopener noreferrer"
                className="social-media-button btn-telegram"
            >
                Telegram
            </a>
            <a
                href="YOUR_X_TWITTER_LINK"
                target="_blank"
                rel="noopener noreferrer"
                className="social-media-button btn-x-twitter"
            >
                X (Twitter)
            </a>
        </div>
        <p className="footer-meta">© 2025 EQOSChain. All rights reserved.</p>
    </div>
);

// --- REF WALLET COMPONENT ---
const RefWalletTabContent = () => (
    <div className="glass-card">
        <div className="card-header">
            <div className="accent-chip gold">Referral Wallet</div>
            <h3>RefWallet (Referral Wallet)</h3>
        </div>
        <p>Your referral link, earnings, and code will be displayed here soon.</p>
    </div>
);

// --- FOLLOW BUTON MANTIĞI (İNGİLİZCE) ---
const FollowButton = ({ followerAddress, targetAddress, onSuccess }) => {
    const handleFollow = async () => {
        // ... (API logic - remains the same)
        alert("Follow logic executed!");
    };
    return <button onClick={handleFollow} className="btn-follow">Follow (+1 EQOS)</button>;
};

// --- FEATURE GRID (LANDING) ---
const FeatureGrid = () => (
    <div className="feature-grid">
        {[{
            title: 'Wallet-Centric Economy',
            desc: 'Boost, donate and follow addresses to build a living network of value.',
            icon: '🛰️',
        }, {
            title: 'Presale-Ready',
            desc: 'Secure early EQOS allocation with the integrated pre-sale experience.',
            icon: '🚀',
        }, {
            title: 'Gamified Reputation',
            desc: 'Earn points, badges, and climb leaderboards as you engage.',
            icon: '🎖️',
        }].map((item) => (
            <div key={item.title} className="glass-card feature-card">
                <div className="feature-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
            </div>
        ))}
    </div>
);

// --- ANA BİLEŞEN ---
const Home = () => {
    const { handleConnectWallet, address, isConnected, profile, fetchProfile, proWallets, allProfiles, fetchAllData, handleContractCall, disconnect } = useWeb3();
    const [activeTab, setActiveTab] = useState('My Profile');

    const renderTab = () => {
        if (!isConnected) return null;

        switch (activeTab) {
            case 'Profiles':
                return (
                     <div className="glass-card">
                        <div className="card-header">
                            <div className="accent-chip">Network</div>
                            <h3>Profiles (All Registered Wallets)</h3>
                        </div>
                        <p className="subtle-text">The payment logic for Boost/Donate must use `handleContractCall`.</p>
                    </div>
                );
            case 'Pro Wallet':
                return (
                    <div className="glass-card">
                        <div className="card-header">
                            <div className="accent-chip emerald">Top</div>
                            <h3>⭐ ProWallet (Top 10 Recipients)</h3>
                        </div>
                        <p className="subtle-text">Showcasing the most supported wallets across the ecosystem.</p>
                    </div>
                );
            case 'RefWallet':
                return <RefWalletTabContent />;
            case 'My Profile':
            default:
                return (
                    <div className="glass-card">
                        <div className="card-header">
                            <div className="accent-chip gold">You</div>
                            <h3>My Profile Panel</h3>
                        </div>
                        {profile ? (
                            <MyProfileComponent
                                profile={profile}
                                address={address}
                            />
                        ) : (<p className="subtle-text">Loading profile data...</p>)}
                    </div>
                );
        }
    };

    if (!isConnected) {
        return (
            <div className="container landing-shell">
                <Header isConnected={isConnected} handleConnectWallet={handleConnectWallet} address={address} setView={setActiveTab}/>

                <div className="hero-grid">
                    <div className="hero-left">
                        <div className="hero-badge">EQOSChain · Walletverse</div>
                        <h1 className="hero-title">Build Hype. Elevate Wallet Value. Join the Presale.</h1>
                        <p className="hero-description">
                            A premium, wallet-first ecosystem that rewards engagement. Boost, donate, follow—and claim your EQOS allocation before launch.
                        </p>
                        <div className="hero-actions">
                            <button
                                onClick={() => handleConnectWallet()}
                                className="btn-primary hero-btn"
                            >
                                Connect Wallet (BSC)
                            </button>
                            <Link href="/presale" className="ghost-btn">Presale Portal</Link>
                        </div>
                        <div className="hero-tags">
                            <span className="pill">BSC Native</span>
                            <span className="pill">Boost & Donate</span>
                            <span className="pill">Referral Rewards</span>
                        </div>
                    </div>

                    <div className="hero-right">
                        <div className="glass-card spotlight-card">
                            <img src="/eqoschain_logo.png" alt="EQOS Logo" className="hero-logo" />
                            <p className="subtle-text">Live metrics, secure wallet auth, and a streamlined pre-sale.</p>
                            <div className="stat-grid">
                                <div className="stat-pill">
                                    <span className="label">Current Focus</span>
                                    <strong>BSC Network</strong>
                                </div>
                                <div className="stat-pill">
                                    <span className="label">Presale Rate</span>
                                    <strong>1 EQOS = 1 USD</strong>
                                </div>
                                <div className="stat-pill">
                                    <span className="label">Next Milestone</span>
                                    <strong>Boosted Wallet Leaderboard</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <FeatureGrid />

                <div className="glass-card whitepaper-card">
                    <div className="card-header">
                        <div className="accent-chip">Manifesto</div>
                        <h2>EQOSChain Whitepaper Overview</h2>
                    </div>
                    <p>
                        Welcome to <strong>EQOSChain</strong>. The primary objective of this project is not merely to create another cryptocurrency, but to establish a <strong>value network between wallets</strong>.
                    </p>
                    <p>
                        Through the <strong>Boost</strong> and <strong>Donate</strong> options, your wallet address will effectively become a new value network. Instead of focusing solely on cryptocurrencies, <strong>wallet addresses are prioritized</strong>. There's an opportunity to gain further attention by following other wallets, making your wallet address the <strong>skeleton of the project</strong>.
                    </p>
                    <p>
                        Currently, the <strong>BSC network</strong> is the focus, but in the future, the <strong>EQOS Coin</strong> will serve as the site's native currency. I foresee growing our community further through a <strong>pre-sale system</strong> before the coin is listed. The supply of EQOS Coin will be integrated to align with a value of <strong>$1 USD</strong>. However, our priority is definitely not money, but <strong>money traffic</strong>, as we plan to build a long-term ecosystem.
                    </p>
                    <p className="highlight-quote">
                        You can truly see how promising a new system and social value are in the crypto and blockchain universe.
                        <br/>
                        <strong>IT IS TIME FOR EQONOMY, NOT ECONOMY...</strong>
                    </p>
                    <div className="callout warning">
                        <strong>CRITICAL SYSTEM NOTE</strong>
                        <p>
                            The essential systems for using this site are <strong>Metamask Wallet</strong> and the <strong>Binance Smart Chain (BSC)</strong> network. Both components must be installed and active to perform all transactions.
                        </p>
                    </div>
                </div>

                <SocialMediaFooter />
            </div>
        );
    }

    return (
        <div className="container connected-shell">
            <Header
                currentView={activeTab}
                setView={setActiveTab}
                isConnected={isConnected}
                address={address}
                handleConnectWallet={handleConnectWallet}
            />

            <div className="glass-card dashboard-hero">
                <div>
                    <div className="accent-chip">Live</div>
                    <h2>Welcome back to EQOSChain</h2>
                    <p className="subtle-text">Drive value to your wallet, manage referrals, and elevate your network presence.</p>
                </div>
                <Link href="/presale" className="ghost-btn">Presale Hub</Link>
            </div>

            <div className="tab-row">
                {['My Profile', 'Profiles', 'Pro Wallet', 'RefWallet'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {renderTab()}

            <SocialMediaFooter />
        </div>
    );
};

export default Home;
