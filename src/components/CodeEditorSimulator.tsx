import React, { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { Check, Code, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

const initialCode = `<div style="background-color: #1f2937; padding: 20px; border-radius: 8px; text-align: center;">
  <h2>WARNING: Special Deals Ahead!</h2>
  <p style="color: #9ca3af; margin-bottom: 15px;">Get 50% off all SEO audit consultations this week only.</p>
  <button style="background-color: grey; padding: 8px 16px; border: none; border-radius: 4px;">
    Claim Your Deal
  </button>
</div>`;

export const CodeEditorSimulator: React.FC = () => {
  const { markLabComplete, progress } = useProgress();
  
  const [code, setCode] = useState(initialCode);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [editorTab, setEditorTab] = useState<'editor' | 'preview'>('editor');

  const handleVerify = () => {
    // Validation checks
    const lowerCode = code.toLowerCase();
    
    // Check 1: Did they wrap warning in strong tag?
    const hasStrongWarning = lowerCode.includes('<strong>warning</strong>') || 
                             lowerCode.includes('<strong>warning:');
    
    // Check 2: Did they change the button background color to #00f2fe?
    // Matches background-color: #00f2fe or background: #00f2fe
    const hasCyanBg = lowerCode.includes('#00f2fe');

    // Check 3: Did they add black color and bold weight?
    const hasBlackColor = lowerCode.includes('color: black') || lowerCode.includes('color: #000') || lowerCode.includes('color:#000000');
    const hasBoldWeight = lowerCode.includes('font-weight: bold') || lowerCode.includes('font-weight:bold') || lowerCode.includes('font-weight: 700');

    if (!hasStrongWarning) {
      setErrorMessage('Verification Failed: You did not wrap the word "WARNING" in <strong> tags (e.g. <strong>WARNING: Special Deals Ahead!</strong> or <strong>WARNING</strong>).');
      setIsSuccess(false);
      return;
    }

    if (!hasCyanBg) {
      setErrorMessage('Verification Failed: The button style attribute must contain "background-color: #00f2fe;" (or similar background definition with the exact hex #00f2fe).');
      setIsSuccess(false);
      return;
    }

    if (!hasBlackColor) {
      setErrorMessage('Verification Failed: The button style attribute is missing "color: black;" to ensure readability against the cyan background.');
      setIsSuccess(false);
      return;
    }

    if (!hasBoldWeight) {
      setErrorMessage('Verification Failed: The button style attribute is missing "font-weight: bold;" (or 700) to make the text stand out.');
      setIsSuccess(false);
      return;
    }

    setErrorMessage('');
    setIsSuccess(true);
    markLabComplete('updates');
    confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
  };

  const handleReset = () => {
    setCode(initialCode);
    setIsSuccess(false);
    setErrorMessage('');
  };

  const isCompleted = progress.passedLabs.includes('updates');

  return (
    <div className="simulator-container">
      <div className="simulator-header">
        <div className="simulator-title">
          <Code size={20} />
          <h3>Flight Simulator: HTML & CSS Live Editor</h3>
        </div>
        <span className={`simulator-badge ${isCompleted ? 'completed' : ''}`}>
          {isCompleted ? 'Completed ✓' : 'Lab In Progress'}
        </span>
      </div>

      <p className="description" style={{ marginBottom: '20px' }}>
        <strong>Task:</strong> The client wants to highlight the word "WARNING" and style their CTA button to use their branding color <strong>#00f2fe</strong> (neon cyan) with bold black text.
      </p>

      <div className="info-alert" style={{ marginTop: 0 }}>
        <div className="info-alert-text">
          <strong>Instructions:</strong>
          <ol style={{ margin: '8px 0 0 16px', fontSize: '0.85rem' }}>
            <li>In the editor, wrap the header word <code>WARNING</code> in <code>&lt;strong&gt;</code> tags.</li>
            <li>Find the <code>&lt;button&gt;</code> tag and modify its style attribute from <code>background-color: grey;</code> to:
              <br />
              <code style={{ background: '#0f172a', padding: '2px 6px', borderRadius: '4px', color: '#00f2fe', display: 'inline-block', marginTop: '4px' }}>
                background-color: #00f2fe; color: black; font-weight: bold;
              </code>
            </li>
          </ol>
        </div>
      </div>

      {/* Editor Panel Grid */}
      <div className="code-editor-mock" style={{ marginTop: '20px' }}>
        {/* Tab Selector on Mobile */}
        <div className="editor-mobile-tabs">
          <button 
            type="button"
            className={`editor-tab-btn ${editorTab === 'editor' ? 'active' : ''}`}
            onClick={() => setEditorTab('editor')}
          >
            Code Editor
          </button>
          <button 
            type="button"
            className={`editor-tab-btn ${editorTab === 'preview' ? 'active' : ''}`}
            onClick={() => setEditorTab('preview')}
          >
            Live Preview
          </button>
        </div>

        {/* Input Textarea */}
        <textarea 
          className={`editor-input ${editorTab !== 'editor' ? 'mobile-hidden' : ''}`}
          value={code} 
          onChange={(e) => setCode(e.target.value)}
          disabled={isSuccess}
        />

        {/* Live HTML Preview Box */}
        <div className={`editor-preview ${editorTab !== 'preview' ? 'mobile-hidden' : ''}`}>
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#94a3b8', borderBottom: '1px solid #e2e8f0', paddingBottom: '6px', marginBottom: '15px', fontWeight: 'bold' }}>
            Live Preview Frame (clientwebsite.com)
          </div>
          <div dangerouslySetInnerHTML={{ __html: code }} />
        </div>
      </div>

      {/* Control Actions */}
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="btn btn-secondary" onClick={handleReset} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <RotateCcw size={14} />
          <span>Reset Code</span>
        </button>

        {!isSuccess ? (
          <button className="btn btn-primary" onClick={handleVerify}>
            Verify Code Updates
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontWeight: 'bold' }}>
            <Check size={18} />
            <span>Updates Verified! Lab Complete.</span>
          </div>
        )}
      </div>

      {errorMessage && (
        <div style={{ marginTop: '15px', padding: '12px', borderRadius: '6px', background: 'rgba(239, 68, 68, 0.08)', border: '1px solid #ef4444', color: '#ef4444', fontSize: '0.85rem' }}>
          {errorMessage}
        </div>
      )}
    </div>
  );
};
