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
import { ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, Info, Menu } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ModuleViewerProps {
  moduleId: string;
  onBack: () => void;
}

export const ModuleViewer: React.FC<ModuleViewerProps> = ({ moduleId, onBack }) => {
  const { markChapterComplete, submitQuizScore } = useProgress();
  const module = modules.find(m => m.id === moduleId) as Module;

  // Nav states: 'c1', 'c2', 'c3', 'lab', 'quiz'
  const [activeTab, setActiveTab] = useState<string>('c1');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Quiz states
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Auto-mark chapters as complete when they land on it
  useEffect(() => {
    if (activeTab.startsWith('c')) {
      const chapterNum = activeTab.substring(1);
      markChapterComplete(`${module.id}_c${chapterNum}`);
    }
  }, [activeTab, module.id]);

  const handleNextTab = () => {
    if (activeTab === 'c1') setActiveTab('c2');
    else if (activeTab === 'c2') setActiveTab('c3');
    else if (activeTab === 'c3') setActiveTab('lab');
    else if (activeTab === 'lab') setActiveTab('quiz');
  };

  const handleSelectQuizOption = (questionId: number, optionIdx: number) => {
    if (isQuizSubmitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: optionIdx
    });
  };

  const handleSubmitQuiz = () => {
    if (Object.keys(selectedAnswers).length < module.quiz.length) {
      alert('Please answer all quiz questions before submitting.');
      return;
    }

    let correctCount = 0;
    module.quiz.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const percent = Math.round((correctCount / module.quiz.length) * 100);
    setQuizScore(percent);
    setIsQuizSubmitted(true);
    submitQuizScore(module.id, percent);

    if (percent >= 80) {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.8 } });
    }
  };

  const handleRetakeQuiz = () => {
    setSelectedAnswers({});
    setIsQuizSubmitted(false);
    setQuizScore(0);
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
          {activeTab === 'c1' ? 'Ch 1: Foundations' : activeTab === 'c2' ? 'Ch 2: Methods' : activeTab === 'c3' ? 'Ch 3: Diagnostics' : activeTab === 'lab' ? 'Flight Lab' : 'Topic Quiz'}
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
          <button 
            className={`sidebar-nav-item ${activeTab === 'c1' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('c1');
              setIsSidebarOpen(false);
            }}
          >
            <span>Chapter 1: Foundations</span>
          </button>
          <button 
            className={`sidebar-nav-item ${activeTab === 'c2' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('c2');
              setIsSidebarOpen(false);
            }}
          >
            <span>Chapter 2: Methods</span>
          </button>
          <button 
            className={`sidebar-nav-item ${activeTab === 'c3' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('c3');
              setIsSidebarOpen(false);
            }}
          >
            <span>Chapter 3: Diagnostics</span>
          </button>
          <button 
            className={`sidebar-nav-item ${activeTab === 'lab' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('lab');
              setIsSidebarOpen(false);
            }}
          >
            <span>Flight Simulator Lab</span>
          </button>
          <button 
            className={`sidebar-nav-item ${activeTab === 'quiz' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('quiz');
              setIsSidebarOpen(false);
            }}
          >
            <span>Topic Assessment Quiz</span>
          </button>
        </div>
      </div>

      {/* Course Content Body */}
      <div className="module-content-pane">
        <div className="module-inner-content">
          {/* Chapter Text Tabs */}
          {activeTab === 'c1' && (
            <div className="module-text-section">
              {formatMarkdown(module.chapters[0].content)}
              <button className="btn btn-primary" onClick={handleNextTab} style={{ marginTop: '30px' }}>
                <span>Next Chapter</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          {activeTab === 'c2' && (
            <div className="module-text-section">
              {formatMarkdown(module.chapters[1].content)}
              <button className="btn btn-primary" onClick={handleNextTab} style={{ marginTop: '30px' }}>
                <span>Next Chapter</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          {activeTab === 'c3' && (
            <div className="module-text-section">
              {formatMarkdown(module.chapters[2].content)}
              <button className="btn btn-primary" onClick={handleNextTab} style={{ marginTop: '30px' }}>
                <span>Launch Flight Simulator</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          {/* Interactive Lab Tab */}
          {activeTab === 'lab' && (
            <div>
              {renderSimulator()}
              <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn btn-primary" onClick={handleNextTab}>
                  <span>Proceed to Quiz</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Quiz Tab */}
          {activeTab === 'quiz' && (
            <div className="quiz-container glass-panel">
              <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', marginBottom: '20px' }}>
                Topic Quiz: {module.title}
              </h3>

              {!isQuizSubmitted ? (
                <div>
                  {module.quiz.map((q, qIdx) => (
                    <div key={q.id} style={{ marginBottom: '24px' }}>
                      <p style={{ fontWeight: '600', color: '#f8fafc', marginBottom: '10px' }}>
                        Q{qIdx + 1}. {q.question}
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {q.options.map((opt, oIdx) => (
                          <button 
                            key={oIdx}
                            className={`quiz-option ${selectedAnswers[q.id] === oIdx ? 'selected' : ''}`}
                            onClick={() => handleSelectQuizOption(q.id, oIdx)}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}

                  <button className="btn btn-primary" onClick={handleSubmitQuiz} style={{ marginTop: '20px' }}>
                    Submit Quiz Answers
                  </button>
                </div>
              ) : (
                /* QUIZ RESULT PANEL */
                <div style={{ textAlign: 'center' }}>
                  {quizScore >= 80 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <CheckCircle2 size={54} style={{ color: '#10b981', marginBottom: '15px' }} />
                      <h4 style={{ fontSize: '1.5rem', color: '#10b981' }}>Quiz Passed! ({quizScore}%)</h4>
                      <p style={{ color: 'var(--text-secondary)', marginTop: '8px', maxWidth: '500px' }}>
                        Awesome work! You have cleared this topic assessment with an 80% passing grade. This topic is now marked as unlocked and complete.
                      </p>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <AlertCircle size={54} style={{ color: '#ef4444', marginBottom: '15px' }} />
                      <h4 style={{ fontSize: '1.5rem', color: '#ef4444' }}>Quiz Failed ({quizScore}%)</h4>
                      <p style={{ color: 'var(--text-secondary)', marginTop: '8px', maxWidth: '500px' }}>
                        You scored below the 80% passing threshold (requires at least 4/5 correct). Review the explanations below and try again.
                      </p>
                    </div>
                  )}

                  {/* Answers Explanation Review */}
                  <div style={{ textAlign: 'left', marginTop: '30px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
                    <h4 style={{ marginBottom: '15px' }}>Answers Review:</h4>
                    {module.quiz.map((q, qIdx) => {
                      const userAns = selectedAnswers[q.id];
                      const isCorrect = userAns === q.correctAnswer;
                      return (
                        <div key={q.id} style={{ marginBottom: '20px', padding: '16px', borderRadius: '8px', border: '1px solid', borderColor: isCorrect ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)', background: isCorrect ? 'rgba(16,185,129,0.02)' : 'rgba(239,68,68,0.02)' }}>
                          <p style={{ fontWeight: 'bold', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                            {qIdx + 1}. {q.question}
                          </p>
                          <p style={{ fontSize: '0.8rem', color: isCorrect ? '#10b981' : '#ef4444', marginTop: '4px' }}>
                            Your Answer: {q.options[userAns]} {isCorrect ? '(Correct)' : `(Incorrect - Correct: ${q.options[q.correctAnswer]})`}
                          </p>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '8px', fontStyle: 'italic' }}>
                            💡 {q.explanation}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex-center" style={{ gap: '12px', marginTop: '20px' }}>
                    {quizScore < 80 && (
                      <button className="btn btn-primary" onClick={handleRetakeQuiz}>
                        Retake Quiz
                      </button>
                    )}
                    <button className="btn btn-secondary" onClick={onBack}>
                      Back to Dashboard
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
