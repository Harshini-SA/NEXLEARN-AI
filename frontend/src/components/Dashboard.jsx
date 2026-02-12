import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import DashboardHome from './DashboardHome';
import Onboarding from './Onboarding';

const Dashboard = () => {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [showToast, setShowToast] = useState(false);

  const handleOnboardingComplete = (data) => {
    setShowOnboarding(false);
    setShowToast(true);
    // Hide toast after 4 seconds
    setTimeout(() => setShowToast(false), 4000);
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar - Always visible */}
      <Sidebar />

      {/* Main Content Area */}
      <main className={`main-content ${showOnboarding ? 'blur-bg' : ''}`}>
        <DashboardHome />
      </main>

      {/* Onboarding Overlay */}
      {showOnboarding && (
        <Onboarding onComplete={handleOnboardingComplete} />
      )}

      {/* Success Toast */}
      {showToast && (
        <div className="success-toast fade-in glass" style={{ borderColor: 'var(--accent-green)33' }}>
          <span style={{ color: 'var(--accent-green)', marginRight: '8px' }}>✓</span>
          Your profile is ready 🎉
        </div>
      )}

      <style>{`
        .success-toast {
          position: fixed;
          bottom: 2.5rem;
          right: 2.5rem;
          background: rgba(4, 7, 11, 0.9);
          color: white;
          padding: 1rem 2rem;
          border-radius: 12px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
          z-index: 1001;
          font-weight: 600;
          font-size: 0.95rem;
          display: flex;
          align-items: center;
        }

        @media (max-width: 768px) {
          .success-toast {
            bottom: auto;
            top: 1.5rem;
            right: 1.5rem;
            left: 1.5rem;
            text-align: center;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
