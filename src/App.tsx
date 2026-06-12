import React, { useState } from 'react';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { Dashboard } from './components/Dashboard';
import { ModuleViewer } from './components/ModuleViewer';
import { FinalExam } from './components/FinalExam';
import { Certificate } from './components/Certificate';
import { Rocket, ShieldCheck, ArrowRight } from 'lucide-react';

const InnerApp: React.FC = () => {
  const { isLoggedIn, login, username, isDbConnected } = useProgress();
  const [userInput, setUserInput] = useState('');
  const [view, setView] = useState<'dashboard' | 'module' | 'exam' | 'certificate'>('dashboard');
  const [selectedModuleId, setSelectedModuleId] = useState<string>('gsc');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userInput.trim()) {
      login(userInput.trim());
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="welcome-screen">
        <div className="glass-panel welcome-box">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--gradient-cyber)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#06080f' }}>
              <Rocket size={32} />
            </div>
          </div>
          
          <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>VAMaster Academy</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px' }}>
            The Ultimate Flight Simulator & Training Course for Technical Virtual Assistants.
          </p>

          <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Enter your username to begin" 
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary" style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              <span>Launch Simulator Dashboard</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div style={{ marginTop: '24px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Your progress is saved automatically. You can link your own Supabase database on the settings panel once loaded.
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Navigation Header */}
      <header className="nav-header hide-on-print">
        <div className="logo" onClick={() => setView('dashboard')} style={{ cursor: 'pointer' }}>
          <Rocket size={20} className="text-gradient" />
          <span className="text-gradient">VAMaster Academy</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
            <span style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              background: isDbConnected ? 'var(--color-success)' : 'var(--color-warning)',
              boxShadow: isDbConnected ? '0 0 8px var(--color-success)' : '0 0 8px var(--color-warning)'
            }} />
            <span style={{ color: 'var(--text-secondary)' }}>
              {isDbConnected ? 'Cloud Active' : 'Offline Mode'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '20px', fontSize: '0.85rem' }}>
            <ShieldCheck size={14} style={{ color: 'var(--color-cyan)' }} />
            <span>Cadet: <strong>{username}</strong></span>
          </div>
        </div>
      </header>

      {/* Primary Routing view container */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {view === 'dashboard' && (
          <Dashboard 
            onSelectModule={(id) => {
              setSelectedModuleId(id);
              setView('module');
            }}
            onSelectExam={() => setView('exam')}
          />
        )}

        {view === 'module' && (
          <ModuleViewer 
            moduleId={selectedModuleId}
            onBack={() => setView('dashboard')}
          />
        )}

        {view === 'exam' && (
          <FinalExam 
            onComplete={() => setView('dashboard')}
          />
        )}

        {view === 'certificate' && (
          <Certificate 
            onReset={() => setView('exam')}
          />
        )}
      </main>
    </>
  );
};

function App() {
  return (
    <ProgressProvider>
      <InnerApp />
    </ProgressProvider>
  );
}

export default App;
