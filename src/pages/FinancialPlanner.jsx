import React, { useState } from 'react';
import { ArrowLeft, PieChart as PieIcon, Calculator } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const FinancialPlanner = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Rice');

    const data = [
        { name: 'Seeds', value: 3000, color: '#2ecc71' },
        { name: 'Fertilizers', value: 5500, color: '#3498db' },
        { name: 'Pesticides', value: 2000, color: '#9b59b6' },
        { name: 'Labor', value: 8000, color: '#f1c40f' },
        { name: 'Irrigation', value: 3500, color: '#e74c3c' },
        { name: 'Machinery', value: 4000, color: '#e91e63' }
    ];

    const totalCost = data.reduce((sum, item) => sum + item.value, 0);
    const expectedRevenue = 48400;

    return (
        <div style={{ minHeight: '100vh', background: '#f3e5f5' }}>
            {/* Header */}
            <div style={{
                background: 'var(--color-finance-purple)',
                padding: '1rem',
                color: 'white',
                borderBottomLeftRadius: '24px',
                borderBottomRightRadius: '24px',
                paddingBottom: '3rem'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                        <ArrowLeft size={24} />
                    </button>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>वित्तीय योजनाकार</h2>
                </div>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: '1rem' }}>
                    {['Rice', 'Cotton'].map(crop => (
                        <button key={crop}
                            onClick={() => setActiveTab(crop)}
                            style={{
                                padding: '0.5rem 1.5rem',
                                borderRadius: '8px',
                                border: 'none',
                                background: activeTab === crop ? 'white' : 'rgba(255,255,255,0.2)',
                                color: activeTab === crop ? 'var(--color-finance-purple)' : 'white',
                                fontWeight: '600',
                                cursor: 'pointer'
                            }}
                        >
                            {crop}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ padding: '0 1rem', marginTop: '-2rem' }}>

                {/* Summary Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div className="glass-card" style={{ padding: '1rem', textAlign: 'center', background: 'white' }}>
                        <p style={{ color: '#e74c3c', fontSize: '0.8rem', fontWeight: 'bold' }}>📉 कुल खर्च</p>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹{totalCost.toLocaleString()}</h2>
                        <p style={{ fontSize: '0.7rem', color: '#95a5a6' }}>per acre</p>
                    </div>
                    <div className="glass-card" style={{ padding: '1rem', textAlign: 'center', background: 'white' }}>
                        <p style={{ color: '#2ecc71', fontSize: '0.8rem', fontWeight: 'bold' }}>📈 अपेक्षित लाभ</p>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹{(expectedRevenue - totalCost).toLocaleString()}</h2>
                        <p style={{ fontSize: '0.7rem', color: '#95a5a6' }}>per acre</p>
                    </div>
                </div>

                {/* Chart Section */}
                <div className="glass-card" style={{ padding: '1.5rem', background: 'white', marginBottom: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <PieIcon size={20} color="var(--color-finance-purple)" /> Expense Breakdown
                    </h3>

                    <div style={{ height: '200px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                        {data.map((item, i) => (
                            <div key={i} className="flex-center" style={{ justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />
                                    <span>{item.name}</span>
                                </div>
                                <span style={{ fontWeight: '600' }}>₹{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Profit Analysis */}
                <div className="glass-card" style={{ padding: '1.5rem', background: 'white', paddingBottom: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calculator size={20} color="var(--color-finance-purple)" /> Profit Analysis
                    </h3>

                    <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#64748b' }}>Yield</span>
                        <span style={{ fontWeight: 'bold' }}>22 quintals/acre</span>
                    </div>
                    <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#64748b' }}>Mandi Price</span>
                        <span style={{ fontWeight: 'bold' }}>₹2200/quintal</span>
                    </div>
                    <div style={{ background: '#d1fae5', padding: '1rem', borderRadius: '8px', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', color: '#065f46' }}>
                        <span>Revenue</span>
                        <span style={{ fontWeight: 'bold' }}>₹{expectedRevenue.toLocaleString()}</span>
                    </div>
                    <div style={{ background: '#f3e5f5', padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', color: 'var(--color-finance-purple)' }}>
                        <span>Break-even Price</span>
                        <span style={{ fontWeight: 'bold' }}>₹1182/quintal</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default FinancialPlanner;
