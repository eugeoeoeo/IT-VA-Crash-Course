import React, { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { Check, Columns, Play, Calculator, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

export const LandingPageBuilder: React.FC = () => {
  const { markLabComplete, progress } = useProgress();

  // Layout builder states
  const [headline, setHeadline] = useState<number>(0);
  const [placement, setPlacement] = useState<number>(0);
  const [cta, setCta] = useState<number>(0);
  
  const [showResult, setShowResult] = useState(false);
  const [simulatedRate, setSimulatedRate] = useState(0);
  const [isLayoutPassed, setIsLayoutPassed] = useState(false);

  // A/B test states
  const [rateAInput, setRateAInput] = useState('');
  const [rateBInput, setRateBInput] = useState('');
  const [winnerSelection, setWinnerSelection] = useState<'none' | 'A' | 'B'>('none');
  const [isAbPassed, setIsAbPassed] = useState(false);

  const handleSimulateLayout = () => {
    // Calculators
    let baseRate = 0;
    if (headline === 1) baseRate = 2; // Generic
    else if (headline === 2) baseRate = 8; // Powerful USP
    else if (headline === 3) baseRate = 1; // Navigational

    let placementMult = 0;
    if (placement === 1) placementMult = 0.3; // Footer
    else if (placement === 2) placementMult = 1.0; // Above the fold

    let ctaMult = 0;
    if (cta === 1) ctaMult = 0.7; // Submit
    else if (cta === 2) ctaMult = 1.2; // Value driven

    const rate = Number((baseRate * placementMult * ctaMult).toFixed(2));
    setSimulatedRate(rate);
    setShowResult(true);

    if (rate >= 9.6) {
      setIsLayoutPassed(true);
      confetti({ particleCount: 30, spread: 40 });
    } else {
      setIsLayoutPassed(false);
    }
  };

  const handleVerifyAbTest = () => {
    const rateA = parseFloat(rateAInput);
    const rateB = parseFloat(rateBInput);

    if (isNaN(rateA) || isNaN(rateB)) {
      alert('Please enter numerical conversion rates for both versions.');
      return;
    }

    if (rateA === 3 && rateB === 4 && winnerSelection === 'B') {
      setIsAbPassed(true);
      markLabComplete('landing');
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    } else {
      alert('Incorrect: Please re-calculate the conversion rates. Remember: Conversion Rate = (Conversions / Visitors) * 100. Also ensure you select the correct winning version.');
    }
  };

  const handleReset = () => {
    setHeadline(0);
    setPlacement(0);
    setCta(0);
    setShowResult(false);
    setSimulatedRate(0);
    setIsLayoutPassed(false);
    setRateAInput('');
    setRateBInput('');
    setWinnerSelection('none');
    setIsAbPassed(false);
  };

  const isCompleted = progress.passedLabs.includes('landing');

  return (
    <div className="simulator-container">
      <div className="simulator-header">
        <div className="simulator-title">
          <Columns size={20} />
          <h3>Flight Simulator: Landing Page Optimizer & A/B Tester</h3>
        </div>
        <span className={`simulator-badge ${isCompleted ? 'completed' : ''}`}>
          {isCompleted ? 'Completed ✓' : 'Lab In Progress'}
        </span>
      </div>

      <p className="description" style={{ marginBottom: '20px' }}>
        <strong>Double Conversions:</strong> This simulator has two parts: 
        <br />
        1. Construct a high-converting layout above/below the fold.
        <br />
        2. Perform A/B test metric calculations on an active client campaign.
      </p>

      {/* PART 1: THE VISUAL BUILDER */}
      {!isLayoutPassed ? (
        <div className="step-container">
          <div className="info-alert" style={{ marginTop: 0 }}>
            <div className="info-alert-text">
              <strong>Instructions:</strong> Configure the landing page options to maximize the conversion rate. You need to achieve an estimated conversion rate of **9.6%** or higher to unlock the A/B test metrics sheet.
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
            {/* Headline selection */}
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.8rem', color: '#00f2fe', fontWeight: 'bold', textTransform: 'uppercase' }}>1. Headline & USP selection</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                <label style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input type="radio" name="headline_opt" checked={headline === 1} onChange={() => setHeadline(1)} />
                  <span>"We Sell Professional CRM Tools"</span>
                </label>
                <label style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input type="radio" name="headline_opt" checked={headline === 2} onChange={() => setHeadline(2)} />
                  <span>"Double Your Sales in 30 Days With Our AI CRM or Your Money Back"</span>
                </label>
                <label style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input type="radio" name="headline_opt" checked={headline === 3} onChange={() => setHeadline(3)} />
                  <span>"CRM System - Login Here"</span>
                </label>
              </div>
            </div>

            {/* Form placement */}
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.8rem', color: '#00f2fe', fontWeight: 'bold', textTransform: 'uppercase' }}>2. Lead Form Placement</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                <label style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input type="radio" name="placement_opt" checked={placement === 1} onChange={() => setPlacement(1)} />
                  <span>Below the fold, in the website footer</span>
                </label>
                <label style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input type="radio" name="placement_opt" checked={placement === 2} onChange={() => setPlacement(2)} />
                  <span>Above the fold, next to the main header hero (visible instantly)</span>
                </label>
              </div>
            </div>

            {/* CTA button text */}
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.8rem', color: '#00f2fe', fontWeight: 'bold', textTransform: 'uppercase' }}>3. Call to Action (CTA) Button Text</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                <label style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input type="radio" name="cta_opt" checked={cta === 1} onChange={() => setCta(1)} />
                  <span>"Submit"</span>
                </label>
                <label style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input type="radio" name="cta_opt" checked={cta === 2} onChange={() => setCta(2)} />
                  <span>"Get My Free AI Demo & Guide"</span>
                </label>
              </div>
            </div>

            <button 
              className="btn btn-primary" 
              onClick={handleSimulateLayout}
              disabled={headline === 0 || placement === 0 || cta === 0}
              style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}
            >
              <Play size={16} />
              <span>Run Conversion Simulator</span>
            </button>

            {showResult && (
              <div style={{ padding: '16px', borderRadius: '8px', border: '1px solid', borderColor: isLayoutPassed ? '#10b981' : '#f59e0b', background: isLayoutPassed ? 'rgba(16,185,129,0.08)' : 'rgba(245,158,11,0.08)', color: isLayoutPassed ? '#10b981' : '#f59e0b', fontSize: '0.9rem', textAlign: 'center' }}>
                {isLayoutPassed ? (
                  <div>
                    <strong>Layout Optimized!</strong> Conversion Rate: <strong>{simulatedRate}%</strong>.
                    <br />
                    You placed a strong USP benefit headline, nested the lead form above the fold, and used value-focused CTA text! Scroll down or proceed to the next step.
                  </div>
                ) : (
                  <div>
                    <strong>Suboptimal Page Layout:</strong> Conversion Rate is only <strong>{simulatedRate}%</strong>.
                    <br />
                    This is below our target of 9.6%. Think about placing forms above the fold, and writing benefit-focused headings. Tweak settings and simulate again.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* PART 2: THE A/B TEST CALCULATOR */
        <div className="step-container">
          <div className="tip-alert" style={{ marginTop: 0 }}>
            <div className="info-alert-text">
              <strong>Part 1 Complete!</strong> Now let's analyze a live A/B test. Given the views and conversions, calculate the conversion rates and select the winning campaign.
            </div>
          </div>

          <div className="table-responsive">
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', fontSize: '0.9rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <th style={{ padding: '8px' }}>Version</th>
                  <th style={{ padding: '8px' }}>Variable Changed</th>
                  <th style={{ padding: '8px', textAlign: 'right' }}>Total Visitors (Views)</th>
                  <th style={{ padding: '8px', textAlign: 'right' }}>Total Conversions (Signups)</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '12px 8px', color: '#f59e0b', fontWeight: 'bold' }}>Version A</td>
                  <td style={{ padding: '12px 8px' }}>Orange CTA Button</td>
                  <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: 'monospace' }}>10,000</td>
                  <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: 'monospace' }}>300</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '12px 8px', color: '#10b981', fontWeight: 'bold' }}>Version B</td>
                  <td style={{ padding: '12px 8px' }}>Green CTA Button</td>
                  <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: 'monospace' }}>8,000</td>
                  <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: 'monospace' }}>320</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '25px' }} className="grid-responsive">
            <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#00f2fe' }}>
                <Calculator size={16} />
                <strong style={{ fontSize: '0.9rem' }}>Calculate Conversion Rates</strong>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>Version A Rate (%):</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="e.g. 2.5" 
                  value={rateAInput} 
                  onChange={(e) => setRateAInput(e.target.value)}
                  disabled={isAbPassed}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>Version B Rate (%):</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="e.g. 3.8" 
                  value={rateBInput} 
                  onChange={(e) => setRateBInput(e.target.value)}
                  disabled={isAbPassed}
                />
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#00f2fe' }}>
                <Award size={16} />
                <strong style={{ fontSize: '0.9rem' }}>Choose Winner</strong>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '6px' }}>Which page is more profitable?</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ display: 'flex', gap: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
                    <input 
                      type="radio" 
                      name="winner_opt" 
                      checked={winnerSelection === 'A'} 
                      onChange={() => setWinnerSelection('A')}
                      disabled={isAbPassed}
                    />
                    <span>Version A (Orange Button)</span>
                  </label>
                  <label style={{ display: 'flex', gap: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
                    <input 
                      type="radio" 
                      name="winner_opt" 
                      checked={winnerSelection === 'B'} 
                      onChange={() => setWinnerSelection('B')}
                      disabled={isAbPassed}
                    />
                    <span>Version B (Green Button)</span>
                  </label>
                </div>
              </div>

              {!isAbPassed ? (
                <button className="btn btn-primary" onClick={handleVerifyAbTest} style={{ marginTop: '10px' }}>
                  Verify A/B Test Metrics
                </button>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontWeight: 'bold', fontSize: '0.85rem', marginTop: '10px' }}>
                  <Check size={18} />
                  <span>A/B Analysis Verified! Lab Complete.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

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
