import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, ArrowRight } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState('phone'); // phone | otp
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const otpRefs = useRef([]);

    const handleSendOtp = (e) => {
        e.preventDefault();
        if (mobile.length < 10) return alert("Please enter a valid mobile number");
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep('otp');
        }, 1500);
    };

    const handleOtpChange = (index, value) => {
        if (isNaN(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next
        if (value && index < 5) {
            otpRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs.current[index - 1].focus();
        }
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        if (otp.join('').length < 6) return alert("Please enter valid 6-digit OTP");

        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            navigate('/setup');
        }, 1500);
    };

    return (
        <div className="flex-center" style={{
            minHeight: '100vh',
            background: 'var(--color-bg-body)',
            padding: '1rem',
            flexDirection: 'column'
        }}>

            {/* Logo Area */}
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <div style={{
                    width: '80px', height: '80px',
                    background: 'var(--color-terra-green)',
                    borderRadius: '20px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white',
                    margin: '0 auto 1rem',
                    boxShadow: 'var(--shadow-lg)'
                }}>
                    <Leaf size={40} />
                </div>
                <h1 style={{ color: '#065f46', fontSize: '2rem', fontWeight: 'bold' }}>FARM SEEVA</h1>
                <p style={{ color: 'var(--color-text-secondary)' }}>FARM SEEVA में आपका स्वागत है</p>
            </div>

            <div className="glass-card animate-fade-in" style={{
                width: '100%',
                maxWidth: '400px',
                padding: '2rem',
                textAlign: 'center'
            }}>
                {step === 'phone' ? (
                    <form onSubmit={handleSendOtp}>
                        <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-text-primary)' }}>Login / लॉगिन</h2>
                        <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone Number</label>
                            <input
                                type="tel"
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                placeholder="Enter 10 digit number"
                                className="input-field"
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: '1.1rem'
                                }}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Sending...' : 'Get OTP'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleVerifyOtp}>
                        <h2 style={{ marginBottom: '0.5rem' }}>OTP सत्यापित करें</h2>
                        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
                            OTP sent to +91 {mobile}
                        </p>

                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '2rem' }}>
                            {otp.map((digit, i) => (
                                <input
                                    key={i}
                                    ref={el => otpRefs.current[i] = el}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleOtpChange(i, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(i, e)}
                                    style={{
                                        width: '45px', height: '50px',
                                        textAlign: 'center',
                                        fontSize: '1.25rem',
                                        border: '1px solid #e2e8f0',
                                        borderRadius: '8px',
                                        background: '#f8fafc',
                                        fontWeight: 'bold',
                                        outline: 'none'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--color-terra-green)'}
                                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                />
                            ))}
                        </div>

                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Verifying...' : 'OTP सत्यापित करें'} <ArrowRight size={18} style={{ verticalAlign: 'middle' }} />
                        </button>

                        <div style={{ marginTop: '1.5rem', color: 'var(--color-terra-green)', fontSize: '0.9rem', cursor: 'pointer' }}>
                            Resend OTP in 16s
                        </div>

                        <div
                            style={{ marginTop: '1rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem', cursor: 'pointer' }}
                            onClick={() => setStep('phone')}
                        >
                            Change phone number
                        </div>
                    </form>
                )}
            </div>

            <p style={{ marginTop: '2rem', fontSize: '0.75rem', color: '#94a3b8', textAlign: 'center' }}>
                By continuing, you agree to our Terms & Privacy Policy
            </p>
        </div>
    );
};

export default Login;
