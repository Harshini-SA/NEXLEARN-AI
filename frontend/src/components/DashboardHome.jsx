import React from 'react';

const DashboardHome = () => {
  const matches = [
    { name: 'Sarah Chen', initials: 'SC', subject: 'Calculus • Physics • Visual', score: 97, color: '#4f46e5' },
    { name: 'Marcus Thorne', initials: 'MT', subject: 'Linear Algebra • Algorithms • Logical', score: 94, color: '#10b981' },
    { name: 'Elena Rodriguez', initials: 'ER', subject: 'Chemistry • Biology • Kinesthetic', score: 91, color: '#a855f7' },
  ];

  const sessions = [
    { title: 'Advanced Calculus Review', time: 'Today, 4:00 PM', participants: 4, isLive: true },
    { title: 'Quantum Mechanics Prep', time: 'Tomorrow, 2:00 PM', participants: 3 },
    { title: 'Data Structures Sprint', time: 'Wed, 6:00 PM', participants: 5 },
  ];

  const quickActions = [
    { label: 'FIND STUDY PARTNER', icon: '🔍', color: '#4f46e5' },
    { label: 'BECOME A TUTOR', icon: '🎓', color: '#10b981' },
    { label: 'SCHEDULE SESSION', icon: '📅', color: '#4f46e5' },
    { label: 'BROWSE SUBJECTS', icon: '📚', color: '#10b981' },
  ];

  return (
    <div className="dashboard-home">
      <header className="welcome-header fade-in">
        <h1>Good Evening, Ajay</h1>
        <p>Computer Science • Year 1</p>
      </header>

      {/* Quick Actions Row */}
      <div className="actions-header-row fade-in">
        {quickActions.map(action => (
          <div key={action.label} className="action-pill glass" style={{ borderColor: `${action.color}33` }}>
            <span className="action-icon" style={{ color: action.color }}>{action.icon}</span>
            <span className="action-label">{action.label}</span>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Main Content (Left) */}
        <div className="main-col">
          <section className="dashboard-section fade-in">
            <div className="section-header">
              <h3>Your Top Matches</h3>
              <button className="text-btn">VIEW ALL →</button>
            </div>
            <div className="matches-stack">
              {matches.map(match => (
                <div key={match.name} className="match-card-hf glass">
                  <div className="avatar-circle" style={{ background: `${match.color}15`, color: match.color }}>
                    {match.initials}
                  </div>
                  <div className="match-details">
                    <h4>{match.name}</h4>
                    <p>{match.subject}</p>
                  </div>
                  <div className="match-meta">
                    <button className="why-link">✨ WHY THIS MATCH?</button>
                    <div className="match-score-pill">
                      <span className="score-num">{match.score}%</span>
                      <span className="score-label">MATCH</span>
                    </div>
                    <svg className="arrow-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar (Right) */}
        <div className="side-col">
          <section className="sidebar-section fade-in">
            <h3>Upcoming Sessions</h3>
            <div className="session-stack">
              {sessions.map(session => (
                <div key={session.title} className="session-card-hf glass">
                  <div className="session-main">
                    <h4>{session.title}</h4>
                    <p><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg> {session.time} • <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg> {session.participants}</p>
                  </div>
                  {session.isLive && <span className="live-indicator"><span className="dot"></span> LIVE</span>}
                </div>
              ))}
            </div>
          </section>

          <section className="sidebar-section fade-in" style={{ marginTop: '2rem' }}>
            <h3>Recommended Groups</h3>
            <div className="group-card-hf glass">
              <h4>Quantum Physics Lab</h4>
              <p>12 Members • Active Now</p>
            </div>
          </section>
        </div>
      </div>

      <style>{`
        .dashboard-home {
          max-width: 1400px;
          margin: 0 auto;
        }

        .welcome-header {
          margin-bottom: 2rem;
        }

        .welcome-header h1 {
          font-size: 2.25rem;
          color: #ffffff;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }

        .welcome-header p {
          color: var(--text-muted);
          font-size: 1.1rem;
          letter-spacing: 0.02em;
        }

        /* Actions Header Row */
        .actions-header-row {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .action-pill {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1.25rem;
          border-radius: 12px;
          cursor: pointer;
          border: 1px solid rgba(255,255,255,0.05);
          transition: all 0.3s ease;
        }

        .action-pill:hover {
          background: rgba(255,255,255,0.05);
          transform: translateY(-2px);
        }

        .action-label {
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #d1d5db;
        }

        /* Grid Layout */
        .dashboard-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 3rem;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .section-header h3 {
          font-size: 1.25rem;
          color: #ffffff;
        }

        .text-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          font-weight: 700;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          cursor: pointer;
          transition: color 0.2s;
        }

        .text-btn:hover { color: #ffffff; }

        /* Match Cards */
        .matches-stack { display: flex; flex-direction: column; gap: 1rem; }

        .match-card-hf {
          display: flex;
          align-items: center;
          padding: 1.5rem;
          border-radius: 16px;
        }

        .avatar-circle {
          width: 56px;
          height: 56px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1rem;
          margin-right: 1.25rem;
        }

        .match-details { flex: 1; }
        .match-details h4 { font-size: 1.1rem; margin-bottom: 0.25rem; color: #ffffff; }
        .match-details p { font-size: 0.9rem; color: var(--text-muted); }

        .match-meta { 
          display: flex; 
          align-items: center; 
          gap: 1.5rem; 
        }

        .why-link {
          background: none;
          border: none;
          color: var(--primary);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          cursor: pointer;
          text-transform: uppercase;
        }

        .match-score-pill {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .score-num { font-size: 1.25rem; font-weight: 700; color: var(--accent-green); line-height: 1; }
        .score-label { font-size: 0.6rem; font-weight: 700; color: var(--text-muted); letter-spacing: 0.05em; }

        .arrow-icon { color: var(--text-muted); transition: transform 0.2s; }
        .match-card-hf:hover .arrow-icon { transform: translateX(4px); color: #ffffff; }

        /* Sidebar Sections */
        .sidebar-section h3 { font-size: 1.1rem; margin-bottom: 1.5rem; color: #ffffff; }

        .session-stack { display: flex; flex-direction: column; gap: 0.75rem; }

        .session-card-hf {
          padding: 1.25rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .session-main h4 { font-size: 0.95rem; margin-bottom: 0.4rem; }
        .session-main p { font-size: 0.8rem; color: var(--text-muted); display: flex; align-items: center; gap: 0.5rem; }

        .live-indicator {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--accent-green);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        .dot { width: 6px; height: 6px; background: var(--accent-green); border-radius: 50%; display: inline-block; box-shadow: 0 0 8px var(--accent-green); }

        .group-card-hf { padding: 1.25rem; margin-top: 1rem; }
        .group-card-hf h4 { font-size: 0.95rem; margin-bottom: 0.4rem; }
        .group-card-hf p { font-size: 0.8rem; color: var(--text-muted); }

        @media (max-width: 1100px) {
          .dashboard-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default DashboardHome;
