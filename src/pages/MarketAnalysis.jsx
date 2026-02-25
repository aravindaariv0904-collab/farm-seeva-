import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, ChevronDown, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MarketAnalysis = () => {
    const navigate = useNavigate();
    const [selectedCrop, setSelectedCrop] = useState('Rice');

    const prices = [
        { location: 'Dahod APMC', state: 'Gujarat', min: 5000, max: 6000, modal: 5500, trend: 'up' },
        { location: 'Alibag APMC', state: 'Maharashtra', min: 2500, max: 2700, modal: 2600, trend: 'up' },
        { location: 'Mekhliganj', state: 'West Bengal', min: 4000, max: 4000, modal: 4000, trend: 'stable' },
        { location: 'Kalipur', state: 'West Bengal', min: 4800, max: 4800, modal: 4800, trend: 'stable' },
        { location: 'Egra/Contai', state: 'West Bengal', min: 3700, max: 3700, modal: 3700, trend: 'up' },
    ];

    return (
        <div style={{ minHeight: '100vh', background: '#ffebee' }}>

            {/* Header */}
            <div style={{
                background: 'var(--color-market-pink)',
                padding: '1rem',
                color: 'white',
                borderBottomLeftRadius: '24px',
                borderBottomRightRadius: '24px',
                marginBottom: '1rem'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                        <ArrowLeft size={24} />
                    </button>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>बाजार विश्लेषण</h2>
                </div>

                {/* Crop Selector */}
                <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                    <select
                        value={selectedCrop}
                        onChange={(e) => setSelectedCrop(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: '12px',
                            border: 'none',
                            background: 'rgba(255,255,255,0.2)',
                            color: 'white',
                            fontSize: '1rem',
                            appearance: 'none',
                            outline: 'none',
                            fontWeight: '500'
                        }}
                    >
                        {['Rice', 'Wheat', 'Cotton', 'Maize', 'Soybean'].map(c => <option key={c} value={c} style={{ color: 'black' }}>{c}</option>)}
                    </select>
                    <ChevronDown style={{ position: 'absolute', right: '1rem', top: '1rem', pointerEvents: 'none' }} />
                </div>

                {/* Current Price Card */}
                <div className="glass-card" style={{
                    background: 'white',
                    color: 'var(--color-text-primary)',
                    padding: '1.5rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '-3rem',
                    boxShadow: '0 4px 12px rgba(233, 30, 99, 0.2)'
                }}>
                    <div>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Current Average Price</p>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', margin: '0.25rem 0' }}>₹3743.51<span style={{ fontSize: '1rem', fontWeight: 'normal' }}>/quintal</span></h1>
                        <span style={{ background: '#d1fae5', color: '#065f46', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>MSP: ₹2369</span>
                    </div>
                    <div style={{
                        width: '48px', height: '48px',
                        background: 'var(--color-terra-green)',
                        borderRadius: '12px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <TrendingUp color="white" />
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '4rem', padding: '1rem' }}>

                {/* Tabs */}
                <div className="flex-center" style={{ gap: '1rem', marginBottom: '1.5rem', overflowX: 'auto', justifyContent: 'flex-start' }}>
                    {['दैनिक भाव', 'मूल्य इतिहास (4 वर्ष)', 'भविष्यवाणी'].map((tab, i) => (
                        <button key={tab} style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '20px',
                            border: 'none',
                            background: i === 0 ? 'white' : 'transparent',
                            fontWeight: i === 0 ? 'bold' : 'normal',
                            boxShadow: i === 0 ? 'var(--shadow-sm)' : 'none',
                            whiteSpace: 'nowrap'
                        }}>
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Price List */}
                <div className="animate-fade-in">
                    {prices.map((item, i) => (
                        <div key={i} className="glass-card" style={{ padding: '1rem', marginBottom: '1rem', background: 'white' }}>
                            <div className="flex-between" style={{ marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <MapPin size={16} color="var(--color-market-pink)" />
                                    <div>
                                        <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>{item.location}</h3>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>{item.state}</p>
                                    </div>
                                </div>
                                <div style={{ background: '#d1fae5', padding: '4px 8px', borderRadius: '12px', color: '#065f46', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                    <TrendingUp size={14} style={{ marginRight: '4px', verticalAlign: 'text-bottom' }} /> 0
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', textAlign: 'center' }}>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Min</p>
                                    <p style={{ fontWeight: '600' }}>₹{item.min}</p>
                                </div>
                                <div style={{ background: 'var(--color-market-light)', padding: '0.5rem 1rem', borderRadius: '8px' }}>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--color-market-pink)' }}>Modal</p>
                                    <p style={{ fontWeight: 'bold', color: 'var(--color-market-pink)', fontSize: '1.1rem' }}>₹{item.modal}</p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Max</p>
                                    <p style={{ fontWeight: '600' }}>₹{item.max}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default MarketAnalysis;
