import React, { useState, useEffect } from 'react';
import { useProgress } from '../context/ProgressContext';
import { modules } from '../data/courseData';
import type { Module } from '../data/courseData';
import { GscSimulator } from './GscSimulator';
import { SemrushSimulator } from './SemrushSimulator';
import { WordPressSimulator } from './WordPressSimulator';
import { CodeEditorSimulator } from './CodeEditorSimulator';
import { LandingPageBuilder } from './LandingPageBuilder';
import { SeoAuditor } from './SeoAuditor';
import { AnalyticsSimulator } from './AnalyticsSimulator';
import { ChevronLeft, ChevronRight, CheckCircle2, Info, Menu } from 'lucide-react';

interface ModuleViewerProps {
  moduleId: string;
  onBack: () => void;
}

export const ModuleViewer: React.FC<ModuleViewerProps> = ({ moduleId, onBack }) => {
  const { markChapterComplete, progress } = useProgress();
  const module = modules.find(m => m.id === moduleId) as Module;

  // Nav states: 'c1', 'c2', 'c3', 'c4', 'lab'
  const [activeTab, setActiveTab] = useState<string>('c1');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Auto-mark chapters as complete when they land on it
  useEffect(() => {
    if (activeTab.startsWith('c')) {
      const chapterNum = activeTab.substring(1);
      markChapterComplete(`${module.id}_c${chapterNum}`);
    }
  }, [activeTab, module.id]);

  const handleNextTab = () => {
    if (activeTab.startsWith('c')) {
      const currentChapterNum = parseInt(activeTab.substring(1));
      if (currentChapterNum < module.chapters.length) {
        setActiveTab(`c${currentChapterNum + 1}`);
      } else {
        setActiveTab('lab');
      }
    }
  };

  // Render Simulator Component based on module ID
  const renderSimulator = () => {
    switch (module.id) {
      case 'gsc': return <GscSimulator />;
      case 'semrush': return <SemrushSimulator />;
      case 'wordpress': return <WordPressSimulator />;
      case 'updates': return <CodeEditorSimulator />;
      case 'landing': return <LandingPageBuilder />;
      case 'seo': return <SeoAuditor />;
      case 'analytics': return <AnalyticsSimulator />;
      default: return <div>Simulator config missing</div>;
    }
  };

  // Simple Markdown to HTML formatter
  const formatMarkdown = (text: string) => {
    return text.split('\n').map((line, idx) => {
      const trimmed = line.trim();
      
      // Headers
      if (trimmed.startsWith('### ')) {
        return <h3 key={idx} style={{ marginTop: '24px', marginBottom: '10px', color: 'var(--color-cyan)', fontSize: '1.25rem' }}>{trimmed.substring(4)}</h3>;
      }
      if (trimmed.startsWith('## ')) {
        return <h2 key={idx} style={{ marginTop: '30px', marginBottom: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', fontSize: '1.5rem' }}>{trimmed.substring(3)}</h2>;
      }
      
      // Bullets
      if (trimmed.startsWith('* ')) {
        return <li key={idx} style={{ marginLeft: '20px', marginBottom: '6px', color: 'var(--text-secondary)' }}>{trimmed.substring(2)}</li>;
      }
      if (trimmed.startsWith('    * ')) {
        return <li key={idx} style={{ marginLeft: '40px', marginBottom: '6px', color: 'var(--text-secondary)', listStyleType: 'circle' }}>{trimmed.substring(6)}</li>;
      }

      // Code blocks block
      if (trimmed.startsWith('```')) {
        return null; // hide code tags
      }

      // Alerts
      if (trimmed.startsWith('> [!TIP]')) {
        return null; // Handle tag header
      }
      if (trimmed.startsWith('> [!IMPORTANT]') || trimmed.startsWith('> [!WARNING]')) {
        return null; // Handle tag header
      }
      
      if (line.startsWith('> ')) {
        // Render custom alert content
        const alertContent = line.substring(2);
        return (
          <div key={idx} className="info-alert" style={{ margin: '15px 0' }}>
            <Info size={16} style={{ color: 'var(--color-info)', flexShrink: 0 }} />
            <div className="info-alert-text">{alertContent}</div>
          </div>
        );
      }

      if (trimmed === '') return <div key={idx} style={{ height: '12px' }} />;

      // Parse bold/italic strings
      const parseInline = (str: string): React.ReactNode[] => {
        let parts: React.ReactNode[] = [str];
        
        // Handle bold **text**
        const boldRegex = /\*\*(.*?)\*\*/g;
        if (str.match(boldRegex)) {
          const splitParts = str.split(boldRegex);
          parts = splitParts.map((p, i) => i % 2 === 1 ? <strong key={i} style={{ color: '#fff' }}>{p}</strong> : p);
        }

        // Handle inline code `code`
        const codeRegex = /`(.*?)`/g;
        const result: React.ReactNode[] = [];
        parts.forEach((part) => {
          if (typeof part !== 'string') {
            result.push(part);
          } else {
            const splitParts = part.split(codeRegex);
            splitParts.forEach((p, i) => {
              if (i % 2 === 1) {
                result.push(<code key={i}>{p}</code>);
              } else {
                result.push(p);
              }
            });
          }
        });

        return result;
      };

      return <p key={idx} style={{ marginBottom: '12px', fontSize: '0.95rem' }}>{parseInline(line)}</p>;
    });
  };

  return (
    <div className="module-layout">
      {/* Mobile Top Bar */}
      <div className="mobile-nav-toggle-bar">
        <button 
          className="btn btn-secondary" 
          onClick={() => setIsSidebarOpen(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 14px', fontSize: '0.85rem' }}
        >
          <Menu size={16} />
          <span>Syllabus Menu</span>
        </button>
        <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-cyan)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '180px' }}>
          {activeTab.startsWith('c') 
            ? `Chapter ${activeTab.substring(1)}` 
            : 'Flight Lab'}
        </div>
        <button 
          className="btn btn-secondary" 
          onClick={onBack}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', fontSize: '0.85rem' }}
        >
          <ChevronLeft size={14} />
          <span>Exit</span>
        </button>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Sidebar Navigation */}
      <div className={`module-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="module-sidebar-header">
          <button className="btn btn-secondary" onClick={onBack} style={{ width: '100%', padding: '8px' }}>
            <ChevronLeft size={16} />
            <span>Dashboard</span>
          </button>
          
          <div style={{ marginTop: '15px' }}>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Syllabus:</span>
            <h4 style={{ fontSize: '1rem', marginTop: '2px', color: 'var(--text-primary)' }}>{module.title}</h4>
          </div>
        </div>

        <div className="module-sidebar-nav">
          {module.chapters.map((ch, idx) => (
            <button 
              key={ch.id}
              className={`sidebar-nav-item ${activeTab === `c${idx+1}` ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(`c${idx+1}`);
                setIsSidebarOpen(false);
              }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px', padding: '10px 16px' }}
            >
              <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>{ch.title.split(':')[0]}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'left', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%' }}>
                {ch.title.split(':')[1] || ''}
              </span>
            </button>
          ))}
          <button 
            className={`sidebar-nav-item ${activeTab === 'lab' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('lab');
              setIsSidebarOpen(false);
            }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px', padding: '10px 16px' }}
          >
            <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>Flight Simulator</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'left' }}>
              Interactive Lab Check
            </span>
          </button>
        </div>
      </div>

      {/* Course Content Body */}
      <div className="module-content-pane">
        <div className="module-inner-content">
          {/* Chapter Text Tabs */}
          {activeTab.startsWith('c') && (
            <div className="module-text-section">
              {formatMarkdown(module.chapters[parseInt(activeTab.substring(1)) - 1]?.content || '')}
              <button className="btn btn-primary" onClick={handleNextTab} style={{ marginTop: '30px' }}>
                <span>
                  {parseInt(activeTab.substring(1)) < module.chapters.length 
                    ? 'Next Chapter' 
                    : 'Launch Flight Simulator'}
                </span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          {/* Interactive Lab Tab */}
          {activeTab === 'lab' && (
            <div>
              {renderSimulator()}
              <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
                {progress.passedLabs.includes(module.id) && (
                  <button className="btn btn-success" onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>Complete Module & Exit</span>
                    <CheckCircle2 size={16} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
