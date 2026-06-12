import React, { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { examQuestions } from '../data/courseData';
import { AlertCircle, ChevronRight, RefreshCw, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

export const FinalExam: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const { setExamResult } = useProgress();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [passed, setPassed] = useState(false);

  const handleSelectOption = (optIdx: number) => {
    setSelectedAns(optIdx);
  };

  const handleNext = () => {
    if (selectedAns === null) return;
    
    // Save current answer
    const currentQuestion = examQuestions[currentIdx];
    setUserAnswers({
      ...userAnswers,
      [currentQuestion.id]: selectedAns
    });

    // Reset selection and move next or submit
    if (currentIdx < examQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedAns(null);
    } else {
      // Last question - calculate final score!
      handleSubmitExam({
        ...userAnswers,
        [currentQuestion.id]: selectedAns
      });
    }
  };

  const handleSubmitExam = async (finalAnswers: Record<number, number>) => {
    let correctCount = 0;
    examQuestions.forEach((q) => {
      if (finalAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const percent = Math.round((correctCount / examQuestions.length) * 100);
    const hasPassed = percent >= 80;

    setScore(percent);
    setPassed(hasPassed);
    setIsExamSubmitted(true);
    
    await setExamResult(percent, hasPassed);

    if (hasPassed) {
      confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
    }
  };

  const handleRetake = () => {
    setCurrentIdx(0);
    setSelectedAns(null);
    setUserAnswers({});
    setIsExamSubmitted(false);
    setScore(0);
    setPassed(false);
  };

  const currentQuestion = examQuestions[currentIdx];

  return (
    <div className="exam-layout">
      {!isExamSubmitted ? (
        <div className="glass-panel" style={{ padding: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '15px' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--color-cyan)' }}>Cumulative Final Exam</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Tech VA Certification Program</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                Q: {currentIdx + 1} / {examQuestions.length}
              </span>
            </div>
          </div>

          {/* Progress fill */}
          <div className="progress-bar-container" style={{ marginBottom: '30px' }}>
            <div 
              className="progress-bar-fill" 
              style={{ width: `${((currentIdx + 1) / examQuestions.length) * 100}%` }} 
            />
          </div>

          <h3 style={{ fontSize: '1.2rem', marginBottom: '24px', lineHeight: '1.5' }}>
            {currentQuestion.question}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {currentQuestion.options.map((opt, i) => (
              <button 
                key={i}
                className={`quiz-option ${selectedAns === i ? 'selected' : ''}`}
                onClick={() => handleSelectOption(i)}
              >
                {opt}
              </button>
            ))}
          </div>

          <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              className="btn btn-primary" 
              onClick={handleNext} 
              disabled={selectedAns === null}
              style={{ padding: '12px 30px' }}
            >
              <span>{currentIdx === examQuestions.length - 1 ? 'Submit Exam' : 'Next Question'}</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      ) : (
        /* RESULT VIEW */
        <div className="glass-panel animate-fade-in" style={{ padding: '40px', textAlign: 'center' }}>
          {passed ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                <Trophy size={64} style={{ color: '#fbbf24' }} />
              </div>
              <h2 style={{ fontSize: '2rem', color: '#fbbf24', marginBottom: '10px' }}>Congratulations, Certified Tech VA!</h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 24px' }}>
                You scored a fantastic <strong>{score}%</strong> on the flight assessment exam. You are now officially certified to manage client SEO dashboards, WP plugins, GTM containers, and visual landing pages!
              </p>
              
              <button className="btn btn-primary" onClick={onComplete} style={{ background: 'var(--gradient-gold)', color: 'black' }}>
                View & Save Certificate
              </button>
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px', color: '#ef4444' }}>
                <AlertCircle size={64} />
              </div>
              <h2 style={{ fontSize: '1.75rem', color: '#ef4444', marginBottom: '10px' }}>Exam Unsuccessful</h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 24px' }}>
                You scored <strong>{score}%</strong> on this attempt. You need a score of <strong>80%</strong> or higher to pass and receive your graduation certificate.
              </p>
              
              <div className="info-alert" style={{ maxWidth: '550px', margin: '0 auto 24px', textAlign: 'left' }}>
                <div className="info-alert-text">
                  💡 <strong>Tip for next time:</strong> Review the GSC index coverage errors, GTM trigger logic, and WordPress plugin debugging folders in the course panels before retaking.
                </div>
              </div>

              <div className="flex-center" style={{ gap: '12px' }}>
                <button className="btn btn-primary" onClick={handleRetake}>
                  <RefreshCw size={16} />
                  <span>Retake Exam</span>
                </button>
                <button className="btn btn-secondary" onClick={onComplete}>
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
