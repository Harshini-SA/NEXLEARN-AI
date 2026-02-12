import { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Signup from './components/Signup';

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('login'); // 'login', 'signup', 'dashboard'
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
      setView('dashboard');
    }
    setInitializing(false);
  }, []);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setView('login');
  };

  if (initializing) {
    return <div className="loading-screen">Loading NEXLEARN...</div>;
  }

  return (
    <div className="app-root">
      {view === 'login' && (
        <Login
          onLogin={handleAuthSuccess}
          onSwitchToSignup={() => setView('signup')}
        />
      )}

      {view === 'signup' && (
        <Signup
          onSignup={handleAuthSuccess}
          onSwitchToLogin={() => setView('login')}
        />
      )}

      {view === 'dashboard' && (
        <Dashboard onLogout={handleLogout} />
      )}

      <style>{`
        .app-root {
          width: 100vw;
          min-height: 100vh;
        }
        .loading-screen {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #04070b;
          color: #fff;
          font-weight: 600;
          letter-spacing: 0.1em;
        }
      `}</style>
    </div>
  );
}

export default App;
