import React, { useState, useEffect } from 'react';

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isNearEdge, setIsNearEdge] = useState(false);

  // Sidebar items based on requirements
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg> },
    { id: 'matches', label: 'Find Matches', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><polyline points="16 11 18 13 22 9" /></svg> },
    { id: 'groups', label: 'Study Groups', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg> },
    { id: 'sessions', label: 'Sessions', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg> },
    { id: 'settings', label: 'Settings', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1-2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg> },
  ];

  // Interaction 1: Mouse movement near edge
  useEffect(() => {
    const handleMouseMove = (e) => {
      // Trigger if within 16px of left edge
      if (e.clientX <= 16) {
        setIsNearEdge(true);
        setIsExpanded(true);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const sidebarClass = `sidebar-nav glass-dark ${isExpanded ? 'expanded' : ''}`;

  return (
    <>
      {/* Edge Trigger Zone (Invisible) */}
      <div
        className="edge-trigger"
        onMouseEnter={() => setIsExpanded(true)}
      />

      <aside
        className={sidebarClass}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => {
          setIsExpanded(false);
          setIsNearEdge(false);
        }}
      >
        <div className="sidebar-header">
          <div className="logo-box">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#4f46e5" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 17L12 22L22 17" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 12L12 17L22 12" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="logo-text">NEXLEARN</span>
        </div>

        <nav className="nav-menu">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className={`nav-item ${item.id === 'dashboard' ? 'active' : ''}`}
              tabIndex="0"
            >
              <div className="nav-icon">{item.icon}</div>
              <span className="nav-label">{item.label}</span>
            </div>
          ))}
        </nav>

        <style>{`
                    .edge-trigger {
                        position: fixed;
                        left: 0;
                        top: 0;
                        bottom: 0;
                        width: 16px;
                        z-index: 101;
                        pointer-events: auto;
                    }

                    .sidebar-nav {
                        position: fixed;
                        left: 0;
                        top: 0;
                        bottom: 0;
                        width: 56px;
                        background: rgba(4, 7, 11, 0.85);
                        backdrop-filter: blur(20px);
                        -webkit-backdrop-filter: blur(20px);
                        border-right: 1px solid rgba(255, 255, 255, 0.03);
                        display: flex;
                        flex-direction: column;
                        transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                        z-index: 100;
                        overflow: hidden;
                        padding-top: 2rem;
                        color: #9ca3af;
                    }

                    .sidebar-nav.expanded {
                        width: 240px;
                        box-shadow: 20px 0 50px rgba(0, 0, 0, 0.5);
                        background: rgba(4, 7, 11, 0.95);
                    }

                    .sidebar-header {
                        display: flex;
                        align-items: center;
                        padding: 0 16px;
                        margin-bottom: 3rem;
                        height: 48px;
                    }

                    .logo-box {
                        min-width: 24px;
                        display: flex;
                        justify-content: center;
                    }

                    .logo-text {
                        margin-left: 16px;
                        font-weight: 800;
                        font-size: 1.1rem;
                        color: #ffffff;
                        letter-spacing: 0.08em;
                        white-space: nowrap;
                        opacity: 0;
                        transform: translateX(-10px);
                        transition: opacity 0.3s ease, transform 0.3s ease;
                    }

                    .sidebar-nav.expanded .logo-text {
                        opacity: 1;
                        transform: translateX(0);
                    }

                    .nav-menu {
                        display: flex;
                        flex-direction: column;
                        gap: 8px;
                        padding: 0 10px;
                    }

                    .nav-item {
                        display: flex;
                        align-items: center;
                        padding: 12px;
                        border-radius: 12px;
                        cursor: pointer;
                        color: #9ca3af;
                        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                        outline: none;
                        border: 1px solid transparent;
                    }

                    .nav-item:hover, .nav-item:focus {
                        background: rgba(255, 255, 255, 0.03);
                        color: #ffffff;
                        border-color: rgba(255, 255, 255, 0.05);
                    }

                    .nav-item.active {
                        background: rgba(79, 70, 229, 0.1);
                        color: var(--primary);
                        border-color: rgba(79, 70, 229, 0.2);
                        font-weight: 600;
                    }

                    .nav-icon {
                        min-width: 24px;
                        display: flex;
                        justify-content: center;
                        transition: transform 0.2s ease;
                    }

                    .nav-label {
                        margin-left: 16px;
                        white-space: nowrap;
                        opacity: 0;
                        transform: translateX(-15px);
                        transition: opacity 0.2s ease, transform 0.3s ease;
                        font-size: 0.875rem;
                        font-weight: 500;
                    }

                    .sidebar-nav.expanded .nav-label {
                        opacity: 1;
                        transform: translateX(0);
                        transition-delay: 0.05s;
                    }

                    /* Responsive: Bottom Nav on Mobile */
                    @media (max-width: 768px) {
                        .edge-trigger { display: none; }
                        .sidebar-nav {
                            top: auto;
                            bottom: 0;
                            width: 100% !important;
                            height: 64px;
                            flex-direction: row;
                            padding-top: 0;
                            border-right: none;
                            border-top: 1px solid rgba(255, 255, 255, 0.1);
                            align-items: center;
                            justify-content: space-around;
                            background: rgba(15, 23, 42, 0.95);
                        }
                        .sidebar-header { display: none; }
                        .nav-menu {
                            flex-direction: row;
                            width: 100%;
                            justify-content: space-around;
                            padding: 0;
                            gap: 0;
                        }
                        .nav-item { 
                            flex-direction: column; 
                            padding: 8px;
                            background: none !important;
                        }
                        .nav-label { display: none; }
                        .nav-icon { margin-bottom: 2px; }
                        .nav-item.active { color: var(--primary); }
                    }
                `}</style>
      </aside>
    </>
  );
};

export default Sidebar;
