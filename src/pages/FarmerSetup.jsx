import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Check, AlertCircle, Droplets, Leaf } from 'lucide-react';
import { statesAndDistricts } from '../mockData/locations';

const FarmerSetup = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        state: '',
        district: '',
        village: '',
        farmSize: '',
        soil: {
            ph: '7.2', ec: '0.5', organicCarbon: '0.6',
            nitrogen: '140', phosphorus: '18', potassium: '240',
            sulphur: '12', zinc: '0.8', boron: '0.6',
            iron: '4.5', manganese: '3.2', copper: '0.4'
        },
        croppingSystem: '',
        irrigation: [],
        interestedInDrip: false
    });

    // Scroll to top on step change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [step]);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSoilChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            soil: { ...prev.soil, [field]: value }
        }));
    };

    const toggleIrrigation = (method) => {
        setFormData(prev => {
            const current = prev.irrigation;
            if (current.includes(method)) {
                return { ...prev, irrigation: current.filter(i => i !== method) };
            } else {
                return { ...prev, irrigation: [...current, method] };
            }
        });
    };

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
        else navigate('/dashboard');
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--color-bg-body)', paddingBottom: '80px' }}>
            {/* Header */}
            <div style={{
                padding: '1rem',
                background: 'white',
                position: 'sticky',
                top: 0,
                zIndex: 10,
                boxShadow: 'var(--shadow-sm)'
            }}>
                <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '1rem' }}>
                    <div style={{
                        width: '40px', height: '40px',
                        background: 'var(--color-terra-green)',
                        borderRadius: '12px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white'
                    }}>
                        <Leaf size={20} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Farm Setup / खेत सेटअप</h1>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Step {step} of 3</p>
                    </div>
                </div>

                {/* Progress Bar */}
                <div style={{
                    height: '6px',
                    background: '#e2e8f0',
                    borderRadius: '3px',
                    marginTop: '1rem',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        height: '100%',
                        width: `${(step / 3) * 100}%`,
                        background: 'var(--color-terra-green)',
                        transition: 'width 0.3s ease'
                    }} />
                </div>
            </div>

            <div style={{ padding: '1rem', maxWidth: '600px', margin: '0 auto' }}>

                {/* STEP 1: Personal Details */}
                {step === 1 && (
                    <div className="animate-fade-in">
                        <h2 style={{ marginBottom: '1.5rem' }}>Personal Details</h2>

                        <div className="form-group" style={{ marginBottom: '1rem' }}>
                            <label>Farmer Name / किसान का नाम</label>
                            <input
                                type="text"
                                className="input-field"
                                value={formData.name}
                                onChange={(e) => handleInputChange('name', e.target.value)}
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '1rem' }}>
                            <label>State / राज्य</label>
                            <select
                                className="input-field"
                                value={formData.state}
                                onChange={(e) => handleInputChange('state', e.target.value)}
                            >
                                <option value="">Select State</option>
                                {Object.keys(statesAndDistricts).map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>

                        {formData.state && (
                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label>District / ज़िला</label>
                                <select
                                    className="input-field"
                                    value={formData.district}
                                    onChange={(e) => handleInputChange('district', e.target.value)}
                                >
                                    <option value="">Select District</option>
                                    {statesAndDistricts[formData.state].map(d => (
                                        <option key={d} value={d}>{d}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className="form-group" style={{ marginBottom: '1rem' }}>
                            <label>Village / गाँव</label>
                            <input
                                type="text"
                                className="input-field"
                                value={formData.village}
                                onChange={(e) => handleInputChange('village', e.target.value)}
                                placeholder="Enter village name"
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '1rem' }}>
                            <label>Farm Size (Acres)</label>
                            <input
                                type="number"
                                className="input-field"
                                value={formData.farmSize}
                                onChange={(e) => handleInputChange('farmSize', e.target.value)}
                                placeholder="e.g. 2.5"
                            />
                        </div>
                    </div>
                )}

                {/* STEP 2: Soil Health */}
                {step === 2 && (
                    <div className="animate-fade-in">
                        <h2 style={{ marginBottom: '0.5rem' }}>Soil Test Results</h2>
                        <p style={{ color: 'var(--color-terra-green)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                            ℹ️ Auto-filled from satellite data. Please verify.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {Object.entries(formData.soil).map(([key, value]) => (
                                <div key={key} className="form-group">
                                    <label style={{ textTransform: 'capitalize' }}>{key} {key === 'ph' ? '' : key === 'ec' ? '(dS/m)' : '(kg/ha)'}</label>
                                    <input
                                        type="number"
                                        className="input-field"
                                        value={value}
                                        onChange={(e) => handleSoilChange(key, e.target.value)}
                                    />
                                </div>
                            ))}
                        </div>

                        <div style={{
                            marginTop: '2rem',
                            padding: '1rem',
                            background: '#fff3cd',
                            border: '1px solid #ffeeba',
                            borderRadius: 'var(--radius-md)',
                            display: 'flex',
                            gap: '1rem',
                            alignItems: 'center'
                        }}>
                            <AlertCircle color="#856404" />
                            <div>
                                <h4 style={{ color: '#856404', margin: 0 }}>Don't have exact results?</h4>
                                <p style={{ color: '#856404', fontSize: '0.9rem', margin: 0 }}>
                                    Tap here to find nearest soil testing labs.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 3: Crop & Irrigation */}
                {step === 3 && (
                    <div className="animate-fade-in">
                        <h2 style={{ marginBottom: '1.5rem' }}>Cropping System</h2>

                        <div className="selection-grid" style={{ display: 'grid', gap: '1rem' }}>
                            {[
                                { id: 'single', label: 'Single Crop / एकल फसल', sub: 'One crop per season' },
                                { id: 'multi', label: 'Multi-Cropping / बहु-फसल', sub: 'Multiple crops together', recommended: true },
                                { id: 'horticulture', label: 'Horticulture / बागवानी', sub: 'Fruits, vegetables, flowers' }
                            ].map(opt => (
                                <div
                                    key={opt.id}
                                    onClick={() => handleInputChange('croppingSystem', opt.id)}
                                    style={{
                                        padding: '1.5rem',
                                        borderRadius: 'var(--radius-md)',
                                        border: `2px solid ${formData.croppingSystem === opt.id ? 'var(--color-terra-green)' : '#e2e8f0'}`,
                                        background: 'white',
                                        cursor: 'pointer',
                                        position: 'relative'
                                    }}
                                >
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{opt.label}</h3>
                                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{opt.sub}</p>
                                    {opt.recommended && (
                                        <span style={{
                                            position: 'absolute', top: '1rem', right: '1rem',
                                            background: '#d1fae5', color: '#065f46',
                                            fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '1rem'
                                        }}>
                                            Recommended
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>

                        <h2 style={{ margin: '2rem 0 1rem' }}>Irrigation Facilities / सिंचाई</h2>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {['Rainfed', 'Borewell', 'Canal', 'Drip Irrigation', 'Sprinkler', 'Other'].map(method => (
                                <button
                                    key={method}
                                    onClick={() => toggleIrrigation(method)}
                                    style={{
                                        padding: '0.75rem 1.5rem',
                                        borderRadius: '2rem',
                                        border: '1px solid',
                                        borderColor: formData.irrigation.includes(method) ? 'var(--color-terra-green)' : '#e2e8f0',
                                        background: formData.irrigation.includes(method) ? '#f0fdf4' : 'white',
                                        color: formData.irrigation.includes(method) ? 'var(--color-terra-dark)' : 'var(--color-text-secondary)',
                                        fontWeight: '500',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {method}
                                </button>
                            ))}
                        </div>

                        {!formData.irrigation.includes('Drip Irrigation') && (
                            <div style={{
                                marginTop: '1.5rem',
                                padding: '1rem',
                                background: 'var(--color-scheme-light)',
                                borderRadius: 'var(--radius-md)',
                                display: 'flex',
                                gap: '1rem',
                                alignItems: 'start'
                            }}>
                                <input
                                    type="checkbox"
                                    checked={formData.interestedInDrip}
                                    onChange={(e) => handleInputChange('interestedInDrip', e.target.checked)}
                                    style={{ marginTop: '0.25rem', width: '20px', height: '20px' }}
                                />
                                <div>
                                    <h4 style={{ color: 'var(--color-scheme-blue)', margin: 0 }}>Interested in Drip Irrigation?</h4>
                                    <p style={{ color: '#546e7a', fontSize: '0.9rem', margin: '0.25rem 0' }}>
                                        We'll suggest best low-cost drip systems for your farm.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                )}

            </div>

            {/* Footer Actions */}
            <div style={{
                position: 'fixed', bottom: 0, left: 0, right: 0,
                padding: '1rem', background: 'white',
                borderTop: '1px solid #f1f5f9',
                display: 'flex', gap: '1rem',
                maxWidth: '480px', margin: '0 auto'
            }}>
                <button
                    onClick={prevStep}
                    disabled={step === 1}
                    style={{
                        flex: 1,
                        padding: '1rem',
                        border: '1px solid #e2e8f0',
                        borderRadius: 'var(--radius-md)',
                        background: 'white',
                        color: step === 1 ? '#cbd5e0' : 'var(--color-text-primary)',
                        cursor: step === 1 ? 'not-allowed' : 'pointer'
                    }}
                >
                    Back / पीछे
                </button>
                <button
                    onClick={nextStep}
                    className="btn-primary"
                    style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: '0.5rem' }}
                >
                    {step === 3 ? 'Finish / पुष्टि करें' : 'Next / अगला'}
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* Global Input Styles */}
            <style>{`
        .input-field {
          width: 100%;
          padding: 12px;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius-md);
          font-size: 1rem;
          outline: none;
          background: white;
          transition: border-color 0.2s;
        }
        .input-field:focus {
          border-color: var(--color-terra-green);
        }
        label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: var(--color-text-secondary);
        }
      `}</style>
        </div>
    );
};

export default FarmerSetup;
