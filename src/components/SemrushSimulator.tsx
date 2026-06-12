import React, { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { Check, Filter, Search } from 'lucide-react';
import confetti from 'canvas-confetti';

interface KeywordItem {
  id: number;
  keyword: string;
  volume: number;
  kd: number;
  intent: 'I' | 'N' | 'C' | 'T';
  cpc: number;
  isTarget: boolean; // meets target criteria: Vol > 1000, KD < 35, I/C intent
}

export const SemrushSimulator: React.FC = () => {
  const { markLabComplete, progress } = useProgress();

  const [keywords] = useState<KeywordItem[]>([
    { id: 1, keyword: 'best organic dog toys', volume: 1200, kd: 24, intent: 'C', cpc: 1.20, isTarget: true },
    { id: 2, keyword: 'how to clean dirty dog toys', volume: 1500, kd: 18, intent: 'I', cpc: 0.00, isTarget: true },
    { id: 3, keyword: 'eco friendly puppy chew rings', volume: 1100, kd: 28, intent: 'C', cpc: 0.80, isTarget: true },
    { id: 4, keyword: 'buy organic dog toys cheap', volume: 2500, kd: 45, intent: 'T', cpc: 2.50, isTarget: false },
    { id: 5, keyword: 'dog toys', volume: 45000, kd: 85, intent: 'I', cpc: 0.50, isTarget: false },
    { id: 6, keyword: 'chewy dog toys online store', volume: 8000, kd: 52, intent: 'N', cpc: 1.80, isTarget: false },
    { id: 7, keyword: 'are plastic toys bad for dogs', volume: 450, kd: 15, intent: 'I', cpc: 0.00, isTarget: false },
    { id: 8, keyword: 'how to make diy dog toys', volume: 900, kd: 22, intent: 'I', cpc: 0.05, isTarget: false },
    { id: 9, keyword: 'safest chew toys for small puppies', volume: 1300, kd: 42, intent: 'I', cpc: 0.35, isTarget: false },
    { id: 10, keyword: 'biodegradable dog bones reviews', volume: 1050, kd: 31, intent: 'C', cpc: 0.95, isTarget: true }
  ]);

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Filter criteria states
  const [filterKd, setFilterKd] = useState<string>('all');
  const [filterVolume, setFilterVolume] = useState<string>('all');

  const handleToggleSelect = (id: number) => {
    if (isSubmitted) return;
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(x => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleSubmit = () => {
    if (selectedIds.length === 0) {
      alert('Please select at least one keyword for your content plan.');
      return;
    }

    setIsSubmitted(true);
    
    // Check if user selected exactly the target keywords
    // The target keywords in the list are: id 1, 2, 3, 10
    const targetIds = keywords.filter(k => k.isTarget).map(k => k.id);
    const hasAllTargets = targetIds.every(id => selectedIds.includes(id));
    const hasNoIncorrects = selectedIds.every(id => targetIds.includes(id));

    if (hasAllTargets && hasNoIncorrects) {
      setIsSuccess(true);
      markLabComplete('semrush');
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    } else {
      setIsSuccess(false);
    }
  };

  const handleReset = () => {
    setSelectedIds([]);
    setIsSubmitted(false);
    setIsSuccess(false);
  };

  // Filtered keywords list
  const filteredKeywords = keywords.filter(k => {
    if (filterKd === 'easy' && k.kd >= 35) return false;
    if (filterKd === 'hard' && k.kd < 35) return false;
    if (filterVolume === 'high' && k.volume < 1000) return false;
    if (filterVolume === 'low' && k.volume >= 1000) return false;
    return true;
  });

  const isCompleted = progress.passedLabs.includes('semrush');

  return (
    <div className="simulator-container">
      <div className="simulator-header">
        <div className="simulator-title">
          <Filter size={20} />
          <h3>Flight Simulator: SEMrush Keyword Magic Tool</h3>
        </div>
        <span className={`simulator-badge ${isCompleted ? 'completed' : ''}`}>
          {isCompleted ? 'Completed ✓' : 'Lab In Progress'}
        </span>
      </div>

      <p className="description" style={{ marginBottom: '20px' }}>
        <strong>Niche Niche Niche:</strong> Your client sells <strong>"eco-friendly dog toys"</strong>. To kickstart their organic traffic, they need a content marketing plan with exactly <strong>four low-hanging fruit keywords</strong>.
      </p>

      <div className="info-alert" style={{ marginTop: 0 }}>
        <div className="info-alert-text">
          <strong>Low-Hanging Fruit Criteria:</strong>
          <ul style={{ margin: '8px 0 0 16px', fontSize: '0.85rem' }}>
            <li>Keyword Difficulty (KD%) must be **under 35%** (Easy/Medium)</li>
            <li>Search Volume must be **over 1,000 queries/month**</li>
            <li>Intent must be **Informational (I)** or **Commercial (C)** (No Transactional checkout pages or Brand searches)</li>
          </ul>
        </div>
      </div>

      <div className="semrush-mock" style={{ marginTop: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', gap: '10px' }} className="flex-responsive">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Search size={18} style={{ color: '#ff6600' }} />
            <strong style={{ color: '#fff', fontSize: '0.95rem' }}>SEMrush: Keyword Magic Tool</strong>
          </div>
          
          {/* Quick Filters */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <select 
              className="input-field" 
              style={{ width: '130px', padding: '6px', fontSize: '0.8rem', background: '#252d3a' }}
              value={filterKd}
              onChange={(e) => setFilterKd(e.target.value)}
            >
              <option value="all">All Difficulty</option>
              <option value="easy">Easy (&lt; 35% KD)</option>
              <option value="hard">Hard (&ge; 35% KD)</option>
            </select>
            <select 
              className="input-field" 
              style={{ width: '130px', padding: '6px', fontSize: '0.8rem', background: '#252d3a' }}
              value={filterVolume}
              onChange={(e) => setFilterVolume(e.target.value)}
            >
              <option value="all">All Volume</option>
              <option value="high">High (&gt; 1,000 Vol)</option>
              <option value="low">Low (&le; 1,000 Vol)</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table className="kw-table">
            <thead>
              <tr>
                <th style={{ width: '40px', textAlign: 'center' }}>Select</th>
                <th>Keyword</th>
                <th style={{ textAlign: 'right' }}>Volume</th>
                <th style={{ textAlign: 'center' }}>KD%</th>
                <th style={{ textAlign: 'center' }}>Intent</th>
                <th style={{ textAlign: 'right' }}>CPC (USD)</th>
              </tr>
            </thead>
            <tbody>
              {filteredKeywords.map((k) => {
                const isChecked = selectedIds.includes(k.id);
                return (
                  <tr 
                    key={k.id} 
                    onClick={() => handleToggleSelect(k.id)}
                    style={{ 
                      cursor: 'pointer',
                      background: isChecked ? 'rgba(255, 102, 0, 0.08)' : 'transparent',
                    }}
                  >
                    <td style={{ textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="checkbox" 
                        checked={isChecked}
                        onChange={() => handleToggleSelect(k.id)}
                        disabled={isSubmitted}
                        style={{ cursor: 'pointer' }}
                      />
                    </td>
                    <td style={{ fontWeight: '600', color: '#f8fafc' }}>{k.keyword}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'monospace' }}>{k.volume.toLocaleString()}</td>
                    <td style={{ textAlign: 'center' }}>
                      <span className={`kw-kd-badge ${k.kd < 30 ? 'kd-easy' : k.kd < 40 ? 'kd-medium' : 'kd-hard'}`}>
                        {k.kd}%
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span 
                        style={{ 
                          padding: '2px 6px', 
                          borderRadius: '4px', 
                          fontSize: '0.75rem', 
                          fontWeight: 'bold',
                          background: k.intent === 'I' ? '#3b82f6' : k.intent === 'C' ? '#a855f7' : k.intent === 'T' ? '#10b981' : '#f59e0b',
                          color: '#fff'
                        }}
                        title={k.intent === 'I' ? 'Informational' : k.intent === 'C' ? 'Commercial' : k.intent === 'T' ? 'Transactional' : 'Navigational'}
                      >
                        {k.intent}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', fontFamily: 'monospace' }}>${k.cpc.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Selected Summary */}
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="flex-responsive">
          <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            Selected: <strong>{selectedIds.length}</strong> keywords. (Need exactly 4 target keywords).
          </div>
          
          {!isSubmitted ? (
            <button className="btn btn-primary" onClick={handleSubmit} style={{ background: '#ff6600', boxShadow: '0 4px 15px rgba(255,102,0,0.3)' }}>
              Submit Content Plan
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary" onClick={handleReset}>
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Success / Failure Banner */}
        {isSubmitted && (
          <div style={{ marginTop: '20px', padding: '16px', borderRadius: '8px', border: '1px solid', borderColor: isSuccess ? '#10b981' : '#ef4444', background: isSuccess ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.08)' }}>
            {isSuccess ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#10b981' }}>
                <Check size={20} />
                <div>
                  <strong>Strategy Approved!</strong> You selected the exact 4 keywords: <em>"best organic dog toys", "how to clean dirty dog toys", "eco friendly puppy chew rings"</em>, and <em>"biodegradable dog bones reviews"</em>. Excellent keyword selection skills!
                </div>
              </div>
            ) : (
              <div style={{ color: '#ef4444' }}>
                <strong>Incorrect Selections:</strong> Your keyword list does not match the parameters. You either missed one of the target keywords, or included a term that has a high difficulty (&ge; 35%), low volume (&le; 1,000), or incorrect search intent (e.g. Transactional "buy cheap dog toys" which is a product page). Click Reset to try again.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
