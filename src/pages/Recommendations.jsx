import React from 'react';
import { ArrowLeft, Cloud, CloudRain, Sun, Check, X, Leaf, Sprout } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WeatherCard = ({ day, temp, condition, icon: IconComponent }) => (
    <div style={{
        background: 'rgba(255,255,255,0.15)',
        backdropFilter: 'blur(5px)',
        padding: '1rem',
        borderRadius: '16px',
        textAlign: 'center',
        flex: 1,
        border: '1px solid rgba(255,255,255,0.1)'
    }}>
        <p style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>{day}</p>
        <div className="flex-center" style={{ margin: '0.5rem 0' }}><IconComponent size={24} /></div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{temp}</h3>
        <p style={{ fontSize: '0.75rem', opacity: 0.9 }}>{condition}</p>
    </div>
);

const CropCard = ({ rank, name, success, yieldVal, seed, profit, recommended }) => (
    <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1rem', border: recommended ? '2px solid var(--color-terra-green)' : '1px solid #e2e8f0' }}>
        <div className="flex-between" style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                    width: '32px', height: '32px',
                    background: recommended ? 'var(--color-terra-green)' : '#cbd5e0',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 'bold'
                }}>
                    {rank}
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{name}</h3>
            </div>
            <div style={{ textAlign: 'right' }}>
                <h2 style={{ color: 'var(--color-terra-green)', fontWeight: 'bold' }}>{success}%</h2>
                <p style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>Success Rate</p>
            </div>
        </div>

        <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', marginBottom: '1rem' }}>
            <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Seed Type</span>
                <span style={{ fontWeight: '600' }}>{seed}</span>
            </div>
            <div className="flex-between">
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Expected Yield</span>
                <span style={{ fontWeight: '600' }}>{yieldVal}</span>
            </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Expected Profit/Acre</p>
                <h3 style={{ color: 'var(--color-terra-green)', fontWeight: 'bold' }}>₹{profit}</h3>
            </div>
        </div>
    </div>
);

const Recommendations = () => {
    const navigate = useNavigate();

    return (
        <div style={{ minHeight: '100vh', background: '#e8f5e9', paddingBottom: '100px' }}>

            {/* Header & Weather */}
            <div style={{
                background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
                padding: '1rem',
                color: 'white',
                borderBottomLeftRadius: '24px',
                borderBottomRightRadius: '24px',
                paddingBottom: '2rem'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                        <ArrowLeft size={24} />
                    </button>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>सिफारिशें (Recommendations)</h2>
                </div>

                <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Sun size={20} /> Weather Forecast
                </h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <WeatherCard day="Today" temp="32°C" condition="Partly Cloudy" icon={Sun} />
                    <WeatherCard day="Tmrw" temp="30°C" condition="Light Rain" icon={CloudRain} />
                    <WeatherCard day="Wed" temp="29°C" condition="Rainy" icon={CloudRain} />
                </div>
            </div>

            <div style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', color: 'var(--color-terra-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <TrendingUp size={20} /> शीर्ष सिफारिशें (Top Crops)
                </h3>

                <CropCard
                    rank={1} name="Rice (Paddy)" success={85}
                    seed="Pusa Basmati 1121" yieldVal="18-22 q/acre" profit="25,000" recommended={true}
                />
                <CropCard
                    rank={2} name="Cotton" success={78}
                    seed="Bt Cotton" yieldVal="8-12 q/acre" profit="35,000"
                />

                <div className="glass-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1rem', color: '#d97706', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Leaf size={20} /> Manure Recommendations
                    </h3>
                    <div style={{ background: '#fffbeb', border: '1px solid #fcd34d', padding: '1rem', borderRadius: '12px', marginBottom: '0.5rem' }}>
                        <div className="flex-between">
                            <h4 style={{ color: '#92400e' }}>Farm Yard Manure</h4>
                            <span style={{ padding: '2px 8px', background: '#fef3c7', borderRadius: '4px', fontSize: '0.8rem', color: '#92400e' }}>5 tonnes/acre</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: '#b45309', marginTop: '0.5rem' }}>Improves soil structure and water retention</p>
                    </div>
                </div>
            </div>

            {/* Floating Action Buttons */}
            <div style={{
                position: 'fixed', bottom: 0, left: 0, right: 0,
                padding: '1rem', background: 'white',
                borderTop: '1px solid #f1f5f9',
                display: 'flex', gap: '1rem',
                maxWidth: '480px', margin: '0 auto',
                zIndex: 20
            }}>
                <button style={{
                    flex: 1, padding: '1rem',
                    border: '1px solid #e2e8f0', borderRadius: '12px',
                    background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                }}>
                    <X size={20} /> Reject
                </button>
                <button style={{
                    flex: 1, padding: '1rem',
                    border: 'none', borderRadius: '12px',
                    background: 'var(--color-terra-green)', color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                    fontWeight: '600'
                }}>
                    <Check size={20} /> Accept Recommendations
                </button>
            </div>
        </div>
    );
};

export default Recommendations;
