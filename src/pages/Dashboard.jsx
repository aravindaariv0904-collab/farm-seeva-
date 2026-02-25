import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Bell, User, Cloud, TrendingUp, Calendar,
    DollarSign, BarChart3, Building2, MessageCircle, ArrowRight
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const QuickAction = ({ icon: IconComponent, label, color, onClick }) => (
    <button
        onClick={onClick}
        style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer'
        }}
    >
        <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: 'var(--shadow-sm)',
            transition: 'transform 0.2s'
        }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
            <IconComponent size={24} />
        </div>
        <span style={{ fontSize: '0.8rem', fontWeight: '500', color: 'var(--color-text-primary)' }}>
            {label}
        </span>
    </button>
);

const Dashboard = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();

    return (
        <div style={{ minHeight: '100vh', background: 'var(--color-bg-body)', paddingBottom: '80px' }}>

            {/* Header */}
            <div style={{
                background: 'var(--color-terra-green)',
                padding: '2rem 1.5rem 4rem',
                borderBottomLeftRadius: '32px',
                borderBottomRightRadius: '32px',
                color: 'white'
            }}>
                <div className="flex-between">
                    <div className="flex-center" style={{ gap: '1rem' }}>
                        <div style={{
                            width: '48px', height: '48px',
                            background: 'rgba(255,255,255,0.2)',
                            borderRadius: '12px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <User size={24} />
                        </div>
                        <div>
                            <p style={{ opacity: 0.9, fontSize: '0.9rem' }}>{t('welcomeBack')}</p>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{t('farmer')}</h2>
                        </div>
                    </div>
                    <button style={{
                        background: 'none', border: 'none', color: 'white', cursor: 'pointer'
                    }}>
                        <Bell size={24} />
                    </button>
                </div>
            </div>

            <div style={{ padding: '0 1.5rem', marginTop: '-3rem' }}>

                {/* Weather Card */}
                <div className="glass-card animate-fade-in" style={{
                    padding: '1.5rem',
                    marginBottom: '2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                            {t('weatherTitle')}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
                            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', lineHeight: 1 }}>32°C</h1>
                            <span style={{ color: 'var(--color-text-secondary)', marginBottom: '6px' }}>{t('partlyCloudy')}</span>
                        </div>
                    </div>
                    <div style={{
                        width: '64px', height: '64px',
                        background: '#ffb300',
                        borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 20px rgba(255, 179, 0, 0.4)'
                    }}>
                        <Cloud size={32} color="white" fill="white" />
                    </div>
                </div>

                {/* Quick Actions */}
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>{t('quickActions')}</h3>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '1rem',
                    marginBottom: '2rem'
                }}>
                    <QuickAction icon={Cloud} label={t('weather')} color="#3498db" onClick={() => { }} />
                    <QuickAction icon={TrendingUp} label={t('recommendations')} color="#2ecc71" onClick={() => navigate('/recommendations')} />
                    <QuickAction icon={Calendar} label={t('calendar')} color="#ff9800" onClick={() => navigate('/calendar')} />
                    <QuickAction icon={DollarSign} label={t('finance')} color="#9b59b6" onClick={() => navigate('/financial')} />
                    <QuickAction icon={BarChart3} label={t('market')} color="#e91e63" onClick={() => navigate('/market')} />
                    <QuickAction icon={Building2} label={t('schemes')} color="#3f51b5" onClick={() => navigate('/schemes')} />
                    <QuickAction icon={MessageCircle} label={t('terraAI')} color="#009688" onClick={() => navigate('/terra-ai')} />
                </div>

                {/* Notifications / Empty State */}
                <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', marginBottom: '2rem' }}>
                    <Bell size={32} color="#cbd5e0" style={{ marginBottom: '0.5rem' }} />
                    <p style={{ color: 'var(--color-text-secondary)' }}>{t('noNotifications')}</p>
                </div>

                {/* Terra AI Banner */}
                <div style={{
                    background: 'var(--color-terra-green)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.5rem',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer'
                }} onClick={() => navigate('/terra-ai')}>
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <h3 style={{ marginBottom: '0.25rem' }}>{t('terraAI')}</h3>
                        <p style={{ opacity: 0.9, fontSize: '0.9rem', marginBottom: '1rem' }}>
                            {t('askAnything')}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>
                            {t('startChatting')} <ArrowRight size={16} />
                        </div>
                    </div>

                    <div style={{
                        position: 'absolute',
                        right: '1rem', top: '50%',
                        transform: 'translateY(-50%)',
                        width: '48px', height: '48px',
                        background: 'rgba(255,255,255,0.2)',
                        borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <MessageCircle size={24} />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
