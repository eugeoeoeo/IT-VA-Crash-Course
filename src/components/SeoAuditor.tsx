import React, { useState, useEffect } from 'react';
import { useProgress } from '../context/ProgressContext';
import { Check, ShieldAlert, Award, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';

export const SeoAuditor: React.FC = () => {
  const { markLabComplete, progress } = useProgress();

  // Inputs
  const [title, setTitle] = useState('Welcome to Our Website where we sell the most high quality organic eco-friendly puppy toys for all dog breeds at cheap wholesale price');
  const [description, setDescription] = useState('');
  const [altText, setAltText] = useState('');

  // Scores
  const [score, setScore] = useState(30);
  const [passedChecklist, setPassedChecklist] = useState({
    titleLength: false,
    titleKeyword: false,
    descLength: false,
    altFilled: false
  });
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const checks = {
      titleLength: title.length > 0 && title.length <= 60,
      titleKeyword: title.toLowerCase().includes('dog toys') || title.toLowerCase().includes('puppy toys'),
      descLength: description.length >= 100 && description.length <= 160,
      altFilled: altText.trim().length >= 5
    };

    setPassedChecklist(checks);

    // Calculate score
    let calculatedScore = 30; // base score
    if (checks.titleLength) calculatedScore += 20;
    if (checks.titleKeyword) calculatedScore += 15;
    if (checks.descLength) calculatedScore += 20;
    if (checks.altFilled) calculatedScore += 15;

    setScore(calculatedScore);

    if (calculatedScore === 100 && !isSuccess) {
      // Don't auto-pass to allow them to click submit and feel rewarded
    }
  }, [title, description, altText]);

  const handleSubmit = () => {
    if (score === 100) {
      setIsSuccess(true);
      markLabComplete('seo');
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    } else {
      alert('Your SEO score is not 100/100 yet. Review the checklist warnings and adjust your inputs.');
    }
  };

  const handleReset = () => {
    setTitle('Welcome to Our Website where we sell the most high quality organic eco-friendly puppy toys for all dog breeds at cheap wholesale price');
    setDescription('');
    setAltText('');
    setIsSuccess(false);
  };

  const isCompleted = progress.passedLabs.includes('seo');

  return (
    <div className="simulator-container">
      <div className="simulator-header">
        <div className="simulator-title">
          <FileText size={20} />
          <h3>Flight Simulator: On-Page SEO Auditor</h3>
        </div>
        <span className={`simulator-badge ${isCompleted ? 'completed' : ''}`}>
          {isCompleted ? 'Completed ✓' : 'Lab In Progress'}
        </span>
      </div>

      <p className="description" style={{ marginBottom: '20px' }}>
        <strong>Meta Tag Editor:</strong> Audit and optimize a draft webpage to reach a perfect **100/100 SEO Score**. Look at the requirements and update the inputs.
      </p>

      {/* SEO Score Meter */}
      <div style={{ background: '#1e293b', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} className="flex-responsive">
        <div>
          <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>SEO Audit Performance</span>
          <h3 style={{ fontSize: '2rem', color: score === 100 ? '#10b981' : '#f59e0b', margin: '4px 0 0 0' }}>
            {score}/100 Score
          </h3>
        </div>
        <div style={{ flex: 1, maxWidth: '300px', marginLeft: '24px' }} className="margin-reset-mobile">
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill" 
              style={{ 
                width: `${score}%`, 
                background: score === 100 ? 'var(--gradient-success)' : 'var(--gradient-cyber)' 
              }} 
            />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '20px' }} className="grid-responsive">
        {/* Editor Inputs */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: '#f8fafc', marginBottom: '6px', fontWeight: 'bold' }}>
              1. Title Tag (Meta Title)
            </label>
            <input 
              type="text" 
              className="input-field" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              disabled={isSuccess}
              style={{ fontSize: '0.9rem' }}
            />
            <span style={{ fontSize: '0.75rem', color: title.length > 60 ? '#ef4444' : '#10b981', display: 'block', marginTop: '4px' }}>
              Length: {title.length} / 60 characters limit {title.length > 60 && '(Too long!)'}
            </span>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: '#f8fafc', marginBottom: '6px', fontWeight: 'bold' }}>
              2. Meta Description
            </label>
            <textarea 
              className="input-field" 
              rows={3}
              placeholder="Write a compelling call-to-action summary of the page..."
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSuccess}
              style={{ fontSize: '0.9rem', resize: 'none' }}
            />
            <span style={{ fontSize: '0.75rem', color: (description.length < 100 || description.length > 160) ? '#f59e0b' : '#10b981', display: 'block', marginTop: '4px' }}>
              Length: {description.length} characters (Target: 100 - 160 chars)
            </span>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: '#f8fafc', marginBottom: '6px', fontWeight: 'bold' }}>
              3. Image alt attribute (&lt;img src="dog-ball.webp" alt="..." /&gt;)
            </label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. Durable natural rubber ball toy for dogs"
              value={altText} 
              onChange={(e) => setAltText(e.target.value)}
              disabled={isSuccess}
              style={{ fontSize: '0.9rem' }}
            />
            <span style={{ fontSize: '0.75rem', color: altText.trim().length < 5 ? '#f59e0b' : '#10b981', display: 'block', marginTop: '4px' }}>
              ALT text length: {altText.trim().length} chars (Target: &ge; 5 characters)
            </span>
          </div>
        </div>

        {/* Audit Checklist */}
        <div className="glass-panel" style={{ padding: '20px', background: '#0c111d' }}>
          <h4 style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px', marginBottom: '12px' }}>SEO Warnings</h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem' }}>
              {passedChecklist.titleLength ? (
                <Check size={16} style={{ color: '#10b981', marginTop: '2px', flexShrink: 0 }} />
              ) : (
                <ShieldAlert size={16} style={{ color: '#ef4444', marginTop: '2px', flexShrink: 0 }} />
              )}
              <span style={{ color: passedChecklist.titleLength ? '#94a3b8' : '#f8fafc' }}>
                Title length is under 60 characters.
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem' }}>
              {passedChecklist.titleKeyword ? (
                <Check size={16} style={{ color: '#10b981', marginTop: '2px', flexShrink: 0 }} />
              ) : (
                <ShieldAlert size={16} style={{ color: '#ef4444', marginTop: '2px', flexShrink: 0 }} />
              )}
              <span style={{ color: passedChecklist.titleKeyword ? '#94a3b8' : '#f8fafc' }}>
                Title contains primary keyword ("dog toys" or "puppy toys").
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem' }}>
              {passedChecklist.descLength ? (
                <Check size={16} style={{ color: '#10b981', marginTop: '2px', flexShrink: 0 }} />
              ) : (
                <ShieldAlert size={16} style={{ color: '#ef4444', marginTop: '2px', flexShrink: 0 }} />
              )}
              <span style={{ color: passedChecklist.descLength ? '#94a3b8' : '#f8fafc' }}>
                Description length is between 100 and 160 characters.
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem' }}>
              {passedChecklist.altFilled ? (
                <Check size={16} style={{ color: '#10b981', marginTop: '2px', flexShrink: 0 }} />
              ) : (
                <ShieldAlert size={16} style={{ color: '#ef4444', marginTop: '2px', flexShrink: 0 }} />
              )}
              <span style={{ color: passedChecklist.altFilled ? '#94a3b8' : '#f8fafc' }}>
                Image ALT description is descriptive (&ge; 5 characters).
              </span>
            </div>
          </div>

          <div style={{ marginTop: '24px' }}>
            {!isSuccess ? (
              <button 
                className="btn btn-primary" 
                onClick={handleSubmit} 
                disabled={score < 100} 
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Confirm SEO Fixes
              </button>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontSize: '0.9rem', justifyContent: 'center', background: 'rgba(16,185,129,0.1)', padding: '10px', borderRadius: '6px' }}>
                <Award size={18} />
                <span>On-page Audit Perfect! ✓</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {isCompleted && (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button className="btn btn-secondary" onClick={handleReset}>
            Reset Flight Simulator
          </button>
        </div>
      )}
    </div>
  );
};
