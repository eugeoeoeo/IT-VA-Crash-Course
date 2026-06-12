import React, { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { modules } from '../data/courseData';
import { Award, BookOpen, CheckCircle, Database, HelpCircle, LogOut, Settings, PlayCircle } from 'lucide-react';

interface DashboardProps {
  onSelectModule: (moduleId: string) => void;
  onSelectExam: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onSelectModule, onSelectExam }) => {
  const { 
    username, 
    logout, 
    progress, 
    dbCredentials, 
    isDbConnected, 
    saveDBCredentials 
  } = useProgress();

  const [showSettings, setShowSettings] = useState(false);
  const [dbUrl, setDbUrl] = useState(dbCredentials.url);
  const [dbKey, setDbKey] = useState(dbCredentials.key);
  const [isSaving, setIsSaving] = useState(false);

  // Calculate overall metrics
  const totalChapters = modules.reduce((acc, m) => acc + m.chapters.length, 0);
  const completedChaptersCount = progress.completedChapters.length;
  const passedQuizzesCount = progress.passedQuizzes.length;
  const passedLabsCount = progress.passedLabs.length;
  
  // Total progress percentage (combining chapters, quizzes, and labs)
  const totalItems = totalChapters + modules.length + modules.length; // chapters + quizzes + labs
  const completedItems = completedChaptersCount + passedQuizzesCount + passedLabsCount;
  const progressPercent = Math.round((completedItems / totalItems) * 100);

  const isExamUnlocked = passedQuizzesCount >= modules.length && passedLabsCount >= modules.length;

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const success = await saveDBCredentials(dbUrl, dbKey);
    setIsSaving(false);
    if (success) {
      alert('Supabase credentials verified and saved successfully! Progress synced.');
      setShowSettings(false);
    } else if (dbUrl || dbKey) {
      alert('Failed to connect to Supabase. Check that your URL and Key are correct and try again.');
    } else {
      alert('Cloud Sync settings cleared. Now saving to local storage only.');
      setShowSettings(false);
    }
  };

  return (
    <div className="container dashboard-container">
      {/* Welcome Banner */}
      <div className="glass-panel flex-responsive" style={{ padding: '32px', marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--color-cyan)', fontWeight: 'bold', letterSpacing: '0.05em' }}>Welcome back, Cadet</span>
          <h1 style={{ fontSize: '2.2rem', margin: '4px 0 8px 0' }}>{username}</h1>
          <p style={{ fontSize: '0.95rem' }}>Master each flight panel below to qualify for the Tech VA Certification Exam.</p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }} className="margin-reset-mobile">
          <button className="btn btn-secondary" onClick={() => setShowSettings(true)} style={{ padding: '10px' }} title="Cloud Sync Settings">
            <Settings size={18} />
          </button>
          <button className="btn btn-danger" onClick={logout} style={{ padding: '10px' }} title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* Progress Cards */}
      <div className="stats-grid">
        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(0, 242, 254, 0.1)', color: 'var(--color-cyan)' }}>
            <BookOpen size={24} />
          </div>
          <div className="stat-info">
            <p>Lessons Completed</p>
            <h3>{completedChaptersCount} / {totalChapters}</h3>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(168, 85, 247, 0.1)', color: 'var(--color-purple)' }}>
            <HelpCircle size={24} />
          </div>
          <div className="stat-info">
            <p>Quizzes Passed</p>
            <h3>{passedQuizzesCount} / {modules.length}</h3>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)' }}>
            <Award size={24} />
          </div>
          <div className="stat-info">
            <p>Labs Mastered</p>
            <h3>{passedLabsCount} / {modules.length}</h3>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: isDbConnected ? 'rgba(16, 185, 129, 0.1)' : 'rgba(100, 116, 139, 0.1)', color: isDbConnected ? 'var(--color-success)' : 'var(--text-muted)' }}>
            <Database size={24} />
          </div>
          <div className="stat-info">
            <p>Database Status</p>
            <h3>{isDbConnected ? 'Cloud Sync' : 'Local Only'}</h3>
          </div>
        </div>
      </div>

      {/* Global Progress Bar */}
      <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
          <span>Overall Academy Progress</span>
          <strong>{progressPercent}% Complete</strong>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {/* Modules Grid */}
      <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>Flight Curriculum Modules</h2>
      <div className="modules-grid">
        {modules.map((m) => {
          // Calculate module status
          const totalChaptersMod = m.chapters.length;
          const completedChaptersMod = m.chapters.filter(c => progress.completedChapters.includes(c.id)).length;
          const isQuizPassed = progress.passedQuizzes.includes(m.id);
          const isLabPassed = progress.passedLabs.includes(m.id);

          const isModuleDone = completedChaptersMod === totalChaptersMod && isQuizPassed && isLabPassed;

          return (
            <div 
              key={m.id} 
              className={`glass-card ${isModuleDone ? 'completed' : ''}`}
              onClick={() => onSelectModule(m.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', padding: '4px 8px', borderRadius: '12px' }}>
                  {m.estimatedTime}
                </span>
                {isModuleDone && (
                  <CheckCircle size={18} style={{ color: 'var(--color-success)' }} />
                )}
              </div>

              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', color: 'var(--text-primary)' }}>{m.title}</h3>
              <p style={{ fontSize: '0.85rem', flex: 1, marginBottom: '16px' }}>{m.description}</p>

              {/* Progress breakdown */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                <span style={{ color: completedChaptersMod === totalChaptersMod ? '#10b981' : '#94a3b8' }}>
                  📖 Lessons ({completedChaptersMod}/{totalChaptersMod})
                </span>
                <span style={{ color: isQuizPassed ? '#10b981' : '#94a3b8' }}>
                  ❓ Quiz ({isQuizPassed ? 'Passed' : 'Pending'})
                </span>
                <span style={{ color: isLabPassed ? '#10b981' : '#94a3b8' }}>
                  💻 Lab ({isLabPassed ? 'Mastered' : 'Pending'})
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Final Exam Section */}
      <div className="glass-panel" style={{ marginTop: '40px', padding: '32px', textAlign: 'center', border: isExamUnlocked ? '1px solid rgba(251, 191, 36, 0.3)' : '1px solid var(--border-color)', background: isExamUnlocked ? 'rgba(251, 191, 36, 0.02)' : '' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '10px', color: isExamUnlocked ? '#fbbf24' : 'var(--text-primary)' }}>
          🎓 Cumulative Certification Exam
        </h2>
        <p style={{ maxWidth: '600px', margin: '0 auto 20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {isExamUnlocked 
            ? "You have completed all 7 modules! You are eligible to take the 35-question final exam. Passing with an 80% score or higher awards your Senior Tech VA graduation certificate."
            : "Complete all curriculum checks (lessons, quizzes, and interactive flight labs) for all 7 topics to unlock the final certification exam."
          }
        </p>
        
        {progress.examPassed ? (
          <div style={{ display: 'inline-flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓ Exam Passed (Score: {progress.examScore}%)</span>
            <button className="btn btn-accent" onClick={onSelectExam} style={{ background: 'var(--gradient-gold)', color: 'black' }}>
              View Active Certificate
            </button>
          </div>
        ) : (
          <button 
            className={`btn ${isExamUnlocked ? 'btn-accent' : 'btn-secondary'}`}
            disabled={!isExamUnlocked}
            onClick={onSelectExam}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <PlayCircle size={18} />
            <span>Launch Certification Exam</span>
          </button>
        )}
      </div>

      {/* Settings Modal (Supabase credentials configuration) */}
      {showSettings && (
        <div className="modal-overlay">
          <div className="glass-panel modal-content">
            <h3 style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Database size={20} style={{ color: 'var(--color-cyan)' }} />
              <span>Cloud Database Sync Settings</span>
            </h3>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Link your academy progress to your own Supabase database. If left blank, your progress will only save locally in your browser cache.
            </p>

            <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Supabase Project URL:
                </label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="https://your-project.supabase.co" 
                  value={dbUrl}
                  onChange={(e) => setDbUrl(e.target.value)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Supabase Anon API Key:
                </label>
                <input 
                  type="password" 
                  className="input-field" 
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." 
                  value={dbKey}
                  onChange={(e) => setDbKey(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={isSaving}>
                  {isSaving ? 'Verifying...' : 'Save Settings'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowSettings(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
