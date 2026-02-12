import React, { useState } from 'react';

const Onboarding = ({ onComplete }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        interests: [],
        learningStyle: '',
        strengths: [],
        weaknesses: [],
        availability: []
    });
    const [aiHint, setAiHint] = useState("");
    const [hintLoading, setHintLoading] = useState(false);

    const nextStep = () => setStep(s => s + 1);
    const skip = () => onComplete();

    const fetchAIHint = async (stepName, data) => {
        setHintLoading(true);
        setAiHint("");
        try {
            const res = await fetch("http://localhost:5000/api/agent/onboarding-hint", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ step: stepName, data }),
            });
            const json = await res.json();
            if (json.success) setAiHint(json.hint);
        } catch (err) {
            console.error("AI Hint Error:", err);
        } finally {
            setHintLoading(false);
        }
    };

    const subjects = [
        "Mathematics", "Physics", "Chemistry", "Biology",
        "Computer Science", "Data Science", "Algorithms",
        "Machine Learning", "Statistics", "Economics",
        "Literature", "Psychology", "History", "Philosophy",
        "Electrical Engineering", "Mechanical Engineering"
    ];

    const learningStyles = [
        { id: 'visual', label: 'Watching videos or diagrams', icon: '📽️' },
        { id: 'auditory', label: 'Listening to explanations', icon: '🎧' },
        { id: 'reading', label: 'Reading and taking notes', icon: '📚' },
        { id: 'kinesthetic', label: 'Learning by doing / practicing', icon: '🛠️' }
    ];

    const handleInterestToggle = (sub) => {
        const newInterests = formData.interests.includes(sub)
            ? formData.interests.filter(i => i !== sub)
            : [...formData.interests, sub];

        setFormData(prev => ({ ...prev, interests: newInterests }));

        if (newInterests.length > 0) {
            fetchAIHint("interests", { selected: newInterests });
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="fade-in">
                        <h2 style={{ fontSize: '1.85rem', marginBottom: '1rem', color: '#fff' }}>Welcome to NEXLEARN 👋</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Let’s personalize your learning experience in a few quick steps.</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <button className="btn-primary" onClick={nextStep}>Get Started</button>
                            <button className="btn-secondary" style={{ border: 'none' }} onClick={skip}>Skip for now</button>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="fade-in">
                        <div className="step-indicator">Step 1 of 4</div>
                        <h3 style={{ marginBottom: '1.5rem', color: '#fff' }}>What are you interested in learning right now?</h3>
                        <div className="grid-selection">
                            {subjects.map(sub => (
                                <div
                                    key={sub}
                                    className={`pill ${formData.interests.includes(sub) ? 'active' : ''}`}
                                    onClick={() => handleInterestToggle(sub)}
                                >
                                    {sub}
                                </div>
                            ))}
                        </div>
                        <button className="btn-primary" style={{ marginTop: '2.5rem', width: '100%' }} onClick={nextStep}>Continue</button>
                    </div>
                );
            case 3:
                return (
                    <div className="fade-in">
                        <div className="step-indicator">Step 2 of 4</div>
                        <h3 style={{ marginBottom: '1.5rem', color: '#fff' }}>How do you usually learn best?</h3>
                        <div className="options-stack">
                            {learningStyles.map(style => (
                                <div
                                    key={style.id}
                                    className={`option-card ${formData.learningStyle === style.id ? 'active' : ''}`}
                                    onClick={() => {
                                        setFormData({ ...formData, learningStyle: style.id });
                                        fetchAIHint("learning_style", { selected: style.id, interests: formData.interests });
                                    }}
                                >
                                    <span style={{ fontSize: '1.5rem' }}>{style.icon}</span>
                                    <span>{style.label}</span>
                                </div>
                            ))}
                        </div>
                        <button className="btn-primary" style={{ marginTop: '2.5rem', width: '100%' }} onClick={nextStep}>Continue</button>
                    </div>
                );
            case 4:
                return (
                    <div className="fade-in">
                        <div className="step-indicator">Step 3 of 4</div>
                        <h3 style={{ marginBottom: '1.5rem', color: '#fff' }}>Tell us what you’re good at and where you need help.</h3>
                        <div className="two-column-layout">
                            <div className="column">
                                <h4>I'm good at</h4>
                                <div className="sub-grid">
                                    {subjects.slice(0, 4).map(s => (
                                        <div key={s} className="mini-pill">{s}</div>
                                    ))}
                                </div>
                            </div>
                            <div className="column">
                                <h4>I want help with</h4>
                                <div className="sub-grid">
                                    {subjects.slice(4, 9).map(s => (
                                        <div key={s} className="mini-pill muted">{s}</div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <button className="btn-primary" style={{ marginTop: '2.5rem', width: '100%' }} onClick={nextStep}>Continue</button>
                    </div>
                );
            case 5:
                return (
                    <div className="fade-in">
                        <div className="step-indicator">Step 4 of 4</div>
                        <h3 style={{ marginBottom: '1rem', color: '#fff' }}>When are you usually free to study?</h3>
                        <div className="calendar-grid">
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                                <div key={day} className="day-col">
                                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)' }}>{day}</span>
                                    {[1, 2, 3].map(slot => (
                                        <div key={slot} className="time-slot" onClick={() => fetchAIHint("availability", { day, slot })}></div>
                                    ))}
                                </div>
                            ))}
                        </div>
                        <p style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Timezone: GMT +5:30 (India Standard Time)</p>
                        <button className="btn-primary" style={{ marginTop: '2rem', width: '100%' }} onClick={() => onComplete(formData)}>Finish Setup</button>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content glass fade-in">
                {/* AI Hint Bar */}
                {(aiHint || hintLoading) && (
                    <div className="ai-hint-bar fade-in">
                        <span style={{ color: 'var(--primary)', marginRight: '8px' }}>✨</span>
                        {hintLoading ? <span className="loading-dots">Thinking...</span> : aiHint}
                    </div>
                )}
                {renderStep()}

                <style>{`
          .step-indicator {
            font-size: 0.75rem;
            color: var(--primary);
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            margin-bottom: 0.75rem;
          }
          .grid-selection {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
          .pill {
            padding: 12px;
            background: rgba(255,255,255,0.03);
            border: 1px solid rgba(255,255,255,0.08);
            border-radius: 12px;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.2s;
            text-align: center;
            color: var(--text-muted);
          }
          .pill.active {
            background: rgba(79, 70, 229, 0.15);
            border-color: var(--primary);
            color: #fff;
            font-weight: 600;
          }
          .options-stack {
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
          .option-card {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 16px;
            background: rgba(255,255,255,0.03);
            border: 1px solid rgba(255,255,255,0.08);
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.2s;
          }
          .option-card.active {
            border-color: var(--primary);
            background: rgba(79, 70, 229, 0.1);
            color: #fff;
          }
          .two-column-layout {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            text-align: left;
          }
          .column h4 {
            font-size: 0.8rem;
            color: var(--text-muted);
            margin-bottom: 12px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
          .sub-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }
          .mini-pill {
            font-size: 0.75rem;
            padding: 6px 12px;
            background: rgba(255,255,255,0.05);
            border-radius: 8px;
            color: #d1d5db;
          }
          .mini-pill.muted { opacity: 0.4; }
          .calendar-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 8px;
            margin-top: 10px;
          }
          .day-col {
            display: flex;
            flex-direction: column;
            gap: 6px;
            align-items: center;
          }
          .time-slot {
            width: 100%;
            height: 32px;
            background: rgba(255,255,255,0.03);
            border: 1px solid rgba(255,255,255,0.08);
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.2s;
          }
          .time-slot:hover { background: rgba(255,255,255,0.08); }
          .time-slot.selected { background: var(--accent-green); border-color: var(--accent-green); }
          
          .ai-hint-bar {
            background: rgba(79, 70, 229, 0.08);
            border: 1px solid rgba(79, 70, 229, 0.2);
            border-radius: 12px;
            padding: 12px 16px;
            margin-bottom: 20px;
            font-size: 0.85rem;
            color: #d1d5db;
            line-height: 1.5;
            display: flex;
            align-items: flex-start;
          }

          .loading-dots:after {
            content: ' .';
            animation: dots 1.5s steps(5, end) infinite;
          }

          @keyframes dots {
            0%, 20% { color: rgba(0,0,0,0); text-shadow: .25em 0 0 rgba(0,0,0,0), .5em 0 0 rgba(0,0,0,0); }
            40% { color: white; text-shadow: .25em 0 0 rgba(0,0,0,0), .5em 0 0 rgba(0,0,0,0); }
            60% { text-shadow: .25em 0 0 white, .5em 0 0 rgba(0,0,0,0); }
            80%, 100% { text-shadow: .25em 0 0 white, .5em 0 0 white; }
          }
        `}</style>
            </div>
        </div>
    );
};

export default Onboarding;
