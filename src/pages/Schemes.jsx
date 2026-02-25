import React, { useState } from 'react';
import { ArrowLeft, Search, ChevronRight, Building2, CreditCard, ShieldCheck, Sprout, Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SchemeCard = ({ title, type, desc, icon: IconComponent, color }) => (
    <div className="glass-card" style={{
        padding: '1rem',
        marginBottom: '1rem',
        display: 'flex',
        gap: '1rem',
        cursor: 'pointer',
        alignItems: 'start'
    }}>
        <div style={{
            width: '48px', height: '48px',
            background: color + '20',
            borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: color,
            flexShrink: 0
        }}>
            <IconComponent size={24} />
        </div>
        <div style={{ flex: 1 }}>
            <div className="flex-between" style={{ marginBottom: '0.25rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#2c3e50' }}>{title}</h3>
                <ChevronRight size={18} color="#94a3b8" />
            </div>
            <span style={{
                display: 'inline-block',
                padding: '2px 8px',
                borderRadius: '4px',
                background: '#f1f5f9',
                color: '#64748b',
                fontSize: '0.7rem',
                fontWeight: '600',
                marginBottom: '0.5rem'
            }}>
                {type}
            </span>
            <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {desc}
            </p>
        </div>
    </div>
);

const Schemes = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('central');

    const schemes = [
        {
            id: 1,
            title: "PM-KISAN",
            type: "Central",
            desc: "Pradhan Mantri Kisan Samman Nidhi provides income support of ₹6,000 per year to all landholding farmers.",
            icon: Building2,
            color: "#3498db"
        },
        {
            id: 2,
            title: "PM Fasal Bima Yojana",
            type: "Central",
            desc: "Crop insurance scheme to provide financial support to farmers suffering crop loss due to natural calamities.",
            icon: ShieldCheck,
            color: "#e67e22"
        },
        {
            id: 3,
            title: "Kisan Credit Card",
            type: "Central",
            desc: "Provides farmers with timely access to credit for agricultural needs at subsidized interest rates.",
            icon: CreditCard,
            color: "#9b59b6"
        },
        {
            id: 4,
            title: "Soil Health Card Scheme",
            type: "Central",
            desc: "Provides soil health cards to farmers with crop-wise recommendations for nutrients and fertilizers.",
            icon: Sprout,
            color: "#2ecc71"
        },
        {
            id: 5,
            title: "PM Kusum Yojana",
            type: "Central",
            desc: "Promotes solar energy use in agriculture by providing subsidies for solar pumps and grid-connected solar plants.",
            icon: Sun,
            color: "#f1c40f"
        }
    ];

    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc' }}>

            {/* Header */}
            <div style={{
                background: 'linear-gradient(135deg, #3498db, #2980b9)',
                padding: '1rem',
                color: 'white',
                paddingBottom: '4rem'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                        <ArrowLeft size={24} />
                    </button>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>सरकारी योजनाएं</h2>
                </div>

                {/* Search */}
                <div style={{ position: 'relative' }}>
                    <Search size={20} style={{ position: 'absolute', left: '1rem', top: '12px', color: 'rgba(255,255,255,0.7)' }} />
                    <input
                        type="text"
                        placeholder="Search schemes..."
                        style={{
                            width: '100%',
                            padding: '12px 12px 12px 3rem',
                            borderRadius: '12px',
                            border: 'none',
                            background: 'rgba(255,255,255,0.2)',
                            color: 'white',
                            backdropFilter: 'blur(5px)',
                            outline: 'none'
                        }}
                    />
                </div>
            </div>

            {/* Tabs */}
            <div style={{ padding: '0 1rem', marginTop: '-2rem' }}>
                <div className="glass-card" style={{
                    padding: '0.5rem',
                    display: 'flex',
                    marginBottom: '1.5rem',
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
                }}>
                    <button
                        onClick={() => setActiveTab('central')}
                        style={{
                            flex: 1,
                            padding: '0.75rem',
                            border: 'none',
                            borderRadius: '8px',
                            background: activeTab === 'central' ? 'white' : 'transparent',
                            color: activeTab === 'central' ? '#3498db' : '#64748b',
                            fontWeight: '600',
                            cursor: 'pointer',
                            boxShadow: activeTab === 'central' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none',
                            transition: 'all 0.2s'
                        }}
                    >
                        केंद्रीय योजनाएं ({schemes.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('state')}
                        style={{
                            flex: 1,
                            padding: '0.75rem',
                            border: 'none',
                            borderRadius: '8px',
                            background: activeTab === 'state' ? 'white' : 'transparent',
                            color: activeTab === 'state' ? '#3498db' : '#64748b',
                            fontWeight: '600',
                            cursor: 'pointer',
                            boxShadow: activeTab === 'state' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none',
                            transition: 'all 0.2s'
                        }}
                    >
                        राज्य योजनाएं (0)
                    </button>
                </div>

                {/* List */}
                <div className="animate-fade-in">
                    {activeTab === 'central' ? (
                        schemes.map(scheme => <SchemeCard key={scheme.id} {...scheme} />)
                    ) : (
                        <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#94a3b8' }}>
                            <Building2 size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                            <p>No state schemes available</p>
                            <span style={{ fontSize: '0.8rem' }}>State schemes vary by location</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Schemes;
