import React from 'react';

import { useNavigate } from 'react-router-dom';
import { languages } from '../mockData/languages';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageSelection = () => {
    const navigate = useNavigate();
    const { changeLanguage } = useLanguage();

    const handleLanguageSelect = (langId) => {
        changeLanguage(langId);
        navigate('/login');
    };

    return (
        <div className="language-page" style={{
            minHeight: '100vh',
            padding: '2rem 1rem',
            background: 'linear-gradient(135deg, var(--color-terra-green), var(--color-scheme-blue))',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
            <div className="glass-card animate-fade-in" style={{
                padding: '2rem',
                width: '100%',
                maxWidth: '480px',
                textAlign: 'center',
                background: 'rgba(255, 255, 255, 0.95)'
            }}>
                <h1 style={{
                    color: 'var(--color-text-primary)',
                    marginBottom: '0.5rem',
                    fontSize: '1.75rem',
                    fontWeight: '700'
                }}>
                    Farm Seeva
                </h1>
                <p style={{
                    color: 'var(--color-text-secondary)',
                    marginBottom: '2rem'
                }}>
                    Select your language / अपनी भाषा चुनें
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '1rem'
                }}>
                    {languages.map((lang) => (
                        <button
                            key={lang.id}
                            onClick={() => handleLanguageSelect(lang.id)}
                            style={{
                                border: '1px solid #e2e8f0',
                                borderRadius: 'var(--radius-md)',
                                padding: '1rem',
                                background: 'white',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '0.25rem'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = 'var(--color-terra-green)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = '#e2e8f0';
                                e.currentTarget.style.transform = 'none';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--color-text-primary)' }}>
                                {lang.native}
                            </span>
                            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                                {lang.name}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LanguageSelection;
