import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Camera, Sparkles, Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TerraAI = () => {
    const navigate = useNavigate();
    const [messages, setMessages] = useState([
        { id: 1, text: "नमस्ते! मैं टेरा AI हूं, आपका कृषि सहायक। आज मैं आपकी कैसे मदद कर सकता हूं?", sender: 'ai', time: '02:10 PM' }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = {
            id: Date.now(),
            text: input,
            sender: 'user',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Mock AI Response
        setTimeout(() => {
            const aiMsg = {
                id: Date.now() + 1,
                text: "मैंने आपकी समस्या नोट कर ली है। क्या आप मुझे फसल की एक फोटो भेज सकते हैं ताकि मैं बेहतर सलाह दे सकूं?",
                sender: 'ai',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, aiMsg]);
        }, 1500);
    };

    return (
        <div style={{ minHeight: '100vh', background: '#e8f5e9', display: 'flex', flexDirection: 'column' }}>

            {/* Header */}
            <div style={{
                background: 'var(--color-terra-green)',
                padding: '1rem',
                color: 'white',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                position: 'sticky',
                top: 0,
                zIndex: 10
            }}>
                <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                    <ArrowLeft size={24} />
                </button>
                <div style={{
                    width: '40px', height: '40px',
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <Bot size={24} />
                </div>
                <div>
                    <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>टेरा AI</h2>
                    <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>Your Farming Assistant</p>
                </div>
            </div>

            {/* Quick Chips */}
            <div style={{ padding: '1rem', overflowX: 'auto', whiteSpace: 'nowrap', background: 'white', borderBottom: '1px solid #f1f5f9' }}>
                {['🐞 Pest Help', '☁️ Weather', '🌱 Crop Care', '💰 Market Prices'].map(chip => (
                    <button key={chip} style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        border: '1px solid #e2e8f0',
                        background: '#f8fafc',
                        marginRight: '0.5rem',
                        fontSize: '0.85rem',
                        cursor: 'pointer'
                    }}>
                        {chip}
                    </button>
                ))}
            </div>

            {/* Chat Area */}
            <div style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
                {messages.map(msg => (
                    <div key={msg.id} style={{
                        display: 'flex',
                        justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                        marginBottom: '1rem'
                    }}>
                        <div style={{
                            maxWidth: '80%',
                            padding: '1rem',
                            borderRadius: '16px',
                            borderBottomLeftRadius: msg.sender === 'ai' ? '4px' : '16px',
                            borderBottomRightRadius: msg.sender === 'user' ? '4px' : '16px',
                            background: msg.sender === 'user' ? 'var(--color-terra-green)' : 'white',
                            color: msg.sender === 'user' ? 'white' : 'var(--color-text-primary)',
                            boxShadow: 'var(--shadow-sm)'
                        }}>
                            <p style={{ margin: 0, lineHeight: 1.5 }}>{msg.text}</p>
                            <span style={{
                                display: 'block',
                                marginTop: '0.5rem',
                                fontSize: '0.7rem',
                                opacity: 0.8,
                                textAlign: 'right'
                            }}>
                                {msg.time}
                            </span>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div style={{ padding: '1rem', background: 'white', borderTop: '1px solid #f1f5f9' }}>
                <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <button type="button" style={{
                        padding: '0.75rem',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        background: 'white',
                        color: 'var(--color-terra-green)',
                        cursor: 'pointer'
                    }}>
                        <Camera size={20} />
                    </button>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="टेरा AI से पूछें..."
                        style={{
                            flex: 1,
                            padding: '0.75rem 1rem',
                            borderRadius: '24px',
                            border: '1px solid #e2e8f0',
                            outline: 'none',
                            fontSize: '1rem'
                        }}
                    />
                    <button type="submit" disabled={!input.trim()} style={{
                        padding: '0.75rem',
                        borderRadius: '12px',
                        border: 'none',
                        background: input.trim() ? 'var(--color-terra-green)' : '#cbd5e0',
                        color: 'white',
                        cursor: input.trim() ? 'pointer' : 'default',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <Send size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TerraAI;
