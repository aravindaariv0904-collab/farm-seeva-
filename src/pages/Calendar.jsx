import React, { useState } from 'react';
import { ArrowLeft, Calendar as CalIcon, CheckCircle2, Circle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Calendar = () => {
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([
        { id: 1, date: '15 June', title: 'Land Preparation', desc: 'Ploughing and levelling of field', status: 'completed' },
        { id: 2, date: '20 June', title: 'Seed Sowing', desc: 'Sowing of Pusa Basmati seeds', status: 'completed' },
        { id: 3, date: '05 July', title: 'First Irrigation', desc: 'Ensure 2 inches of standing water', status: 'pending' },
        { id: 4, date: '15 July', title: 'Fertilizer Application', desc: 'Apply Urea (Top Dressing)', status: 'upcoming' },
        { id: 5, date: '10 Aug', title: 'Pest Check', desc: 'Check for Stem Borer symptoms', status: 'upcoming' },
        { id: 6, date: '25 Oct', title: 'Harvesting', desc: 'Grain is golden yellow and hard', status: 'upcoming' },
    ]);

    const toggleTask = (id) => {
        setTasks(prev => prev.map(t => {
            if (t.id === id && t.status !== 'upcoming') {
                return { ...t, status: t.status === 'completed' ? 'pending' : 'completed' };
            }
            return t;
        }));
    };

    return (
        <div style={{ minHeight: '100vh', background: '#fff3e0' }}>

            {/* Header */}
            <div style={{
                background: 'var(--color-calendar-orange)',
                padding: '1rem',
                color: 'white',
                borderBottomLeftRadius: '24px',
                borderBottomRightRadius: '24px',
                marginBottom: '2rem'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                        <ArrowLeft size={24} />
                    </button>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>फसल कैलेंडर</h2>
                </div>

                <div className="flex-center" style={{
                    background: 'rgba(255,255,255,0.2)',
                    padding: '1rem',
                    borderRadius: '16px',
                    justifyContent: 'space-between'
                }}>
                    <div>
                        <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>Current Crop</p>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Rice (Kharif)</h3>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>Day</p>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>22 <span style={{ fontSize: '0.9rem', fontWeight: 'normal' }}>of 120</span></h3>
                    </div>
                </div>
            </div>

            <div style={{ padding: '1rem' }}>
                <h3 style={{ marginBottom: '1.5rem', color: '#e65100', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CalIcon size={20} /> आगामी कार्य (Upcoming Tasks)
                </h3>

                <div style={{ position: 'relative', paddingLeft: '1.5rem' }}>
                    {/* Vertical Line */}
                    <div style={{
                        position: 'absolute', left: '7px', top: '10px', bottom: '20px',
                        width: '2px', background: '#e2e8f0'
                    }} />

                    {tasks.map((task) => {
                        const isCompleted = task.status === 'completed';
                        const isPending = task.status === 'pending';

                        return (
                            <div key={task.id}
                                onClick={() => toggleTask(task.id)}
                                className="animate-fade-in"
                                style={{
                                    position: 'relative',
                                    marginBottom: '2rem',
                                    opacity: task.status === 'upcoming' ? 0.7 : 1,
                                    transition: 'all 0.3s'
                                }}
                            >
                                {/* Dot */}
                                <div style={{
                                    position: 'absolute', left: '-1.5rem', top: '4px',
                                    width: '16px', height: '16px',
                                    borderRadius: '50%',
                                    background: isCompleted ? 'var(--color-terra-green)' : isPending ? 'var(--color-calendar-orange)' : '#cbd5e0',
                                    border: '2px solid white',
                                    boxShadow: '0 0 0 2px ' + (isCompleted ? 'var(--color-terra-green)' : isPending ? 'var(--color-calendar-orange)' : '#cbd5e0'),
                                    zIndex: 1
                                }} />

                                <div className="glass-card" style={{
                                    padding: '1rem',
                                    background: 'white',
                                    borderLeft: `4px solid ${isCompleted ? 'var(--color-terra-green)' : isPending ? 'var(--color-calendar-orange)' : '#cbd5e0'}`
                                }}>
                                    <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                                        <span style={{
                                            fontSize: '0.8rem', fontWeight: 'bold',
                                            color: isCompleted ? 'var(--color-terra-green)' : '#64748b'
                                        }}>
                                            {task.date}
                                        </span>
                                        {isCompleted ? <CheckCircle2 size={18} color="var(--color-terra-green)" /> :
                                            isPending ? <Clock size={18} color="var(--color-calendar-orange)" /> :
                                                <Circle size={18} color="#cbd5e0" />}
                                    </div>

                                    <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem', textDecoration: isCompleted ? 'line-through' : 'none', color: isCompleted ? '#94a3b8' : 'inherit' }}>
                                        {task.title}
                                    </h4>
                                    <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{task.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
};

export default Calendar;
