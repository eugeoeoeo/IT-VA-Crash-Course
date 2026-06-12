import React, { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { Check, BarChart2, Tag, UploadCloud } from 'lucide-react';
import confetti from 'canvas-confetti';

export const AnalyticsSimulator: React.FC = () => {
  const { markLabComplete, progress } = useProgress();

  // GTM Task states
  const [gtmStep, setGtmStep] = useState<1 | 2 | 3>(1);
  const [tagType, setTagType] = useState('none');
  const [measurementId, setMeasurementId] = useState('');
  const [triggerType, setTriggerType] = useState('none');
  const [versionName, setVersionName] = useState('');

  // GA4 Task states
  const [selectedChannel, setSelectedChannel] = useState<'none' | 'direct' | 'organic' | 'social'>('none');
  const [isGa4Passed, setIsGa4Passed] = useState(false);

  const handleCreateTag = () => {
    if (tagType !== 'googletag') {
      alert('Error: You must select tag type "Google Tag" for GA4 integration.');
      return;
    }
    if (measurementId.trim() !== 'G-9X7P3H5') {
      alert('Error: You did not enter the correct Measurement ID. Check instructions: "G-9X7P3H5".');
      return;
    }
    if (triggerType !== 'allpages') {
      alert('Error: GA4 configuration tags must trigger on "All Pages".');
      return;
    }
    setGtmStep(2);
    confetti({ particleCount: 20, spread: 30 });
  };

  const handlePublishContainer = () => {
    if (!versionName.trim()) {
      alert('Please write a brief Version Name (e.g. Deploy GA4 Google Tag) before publishing.');
      return;
    }
    setGtmStep(3);
    confetti({ particleCount: 40, spread: 50 });
    checkOverallSuccess(selectedChannel === 'organic');
  };

  const handleAnswerGa4 = (channel: 'direct' | 'organic' | 'social') => {
    setSelectedChannel(channel);
    const passed = channel === 'organic';
    setIsGa4Passed(passed);
    
    if (passed) {
      confetti({ particleCount: 30, spread: 40 });
    }
    checkOverallSuccess(passed);
  };

  const checkOverallSuccess = (ga4Passed: boolean) => {
    if (gtmStep === 3 && ga4Passed) {
      markLabComplete('analytics');
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    }
  };

  const handleReset = () => {
    setGtmStep(1);
    setTagType('none');
    setMeasurementId('');
    setTriggerType('none');
    setVersionName('');
    setSelectedChannel('none');
    setIsGa4Passed(false);
  };

  const isCompleted = progress.passedLabs.includes('analytics');

  return (
    <div className="simulator-container">
      <div className="simulator-header">
        <div className="simulator-title">
          <BarChart2 size={20} />
          <h3>Flight Simulator: Analytics (GA4) & Tag Manager (GTM)</h3>
        </div>
        <span className={`simulator-badge ${isCompleted ? 'completed' : ''}`}>
          {isCompleted ? 'Completed ✓' : 'Lab In Progress'}
        </span>
      </div>

      <p className="description" style={{ marginBottom: '20px' }}>
        <strong>Tracking Launch:</strong> Deploy a tracking container via Google Tag Manager and analyze traffic report statistics inside Google Analytics 4.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="grid-responsive">
        {/* LEFT PANE: GTM MOCK */}
        <div className="glass-panel" style={{ padding: '20px', background: '#111827' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', marginBottom: '15px' }}>
            <Tag size={18} style={{ color: '#3b82f6' }} />
            <h4 style={{ color: '#f8fafc' }}>Google Tag Manager</h4>
          </div>

          {gtmStep === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span style={{ fontSize: '0.8rem', color: '#3b82f6', fontWeight: 'bold' }}>Step 1: Configure GA4 Google Tag</span>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Tag Type:</label>
                <select 
                  className="input-field" 
                  value={tagType}
                  onChange={(e) => setTagType(e.target.value)}
                  style={{ fontSize: '0.8rem', background: '#1e293b' }}
                >
                  <option value="none">-- Select Tag Type --</option>
                  <option value="googletag">Google Tag (GA4 Configuration)</option>
                  <option value="customhtml">Custom HTML Code</option>
                  <option value="fb_pixel">Meta Pixel Tag</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Measurement ID (Tag ID):</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="G-XXXXXXXXXX" 
                  value={measurementId}
                  onChange={(e) => setMeasurementId(e.target.value)}
                  style={{ fontSize: '0.8rem' }}
                />
                <span style={{ fontSize: '0.7rem', color: '#64748b' }}>Target ID: <strong>G-9X7P3H5</strong></span>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Trigger:</label>
                <select 
                  className="input-field" 
                  value={triggerType}
                  onChange={(e) => setTriggerType(e.target.value)}
                  style={{ fontSize: '0.8rem', background: '#1e293b' }}
                >
                  <option value="none">-- Select Trigger --</option>
                  <option value="allpages">Initialization - All Pages</option>
                  <option value="clicks">All Clicks</option>
                  <option value="forms">Form Submissions</option>
                </select>
              </div>

              <button className="btn btn-primary" onClick={handleCreateTag} style={{ fontSize: '0.85rem', padding: '8px' }}>
                Save Tag Configuration
              </button>
            </div>
          )}

          {gtmStep === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f59e0b', background: 'rgba(245,158,11,0.1)', padding: '10px', borderRadius: '6px', fontSize: '0.8rem' }}>
                <UploadCloud size={16} />
                <span>Container has 1 unpublished Workspace change!</span>
              </div>

              <span style={{ fontSize: '0.8rem', color: '#f8fafc', fontWeight: 'bold' }}>Step 2: Publish GTM Version Container</span>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Version Name:</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="e.g. Deploy GA4 configuration tag" 
                  value={versionName}
                  onChange={(e) => setVersionName(e.target.value)}
                  style={{ fontSize: '0.8rem' }}
                />
              </div>

              <button className="btn btn-accent" onClick={handlePublishContainer} style={{ fontSize: '0.85rem', padding: '8px' }}>
                Publish Live Version
              </button>
            </div>
          )}

          {gtmStep === 3 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', background: 'rgba(16,185,129,0.1)', padding: '15px', borderRadius: '6px', fontSize: '0.85rem' }}>
              <Check size={18} />
              <div>
                <strong>Container Published!</strong>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>GA4 Google Tag (ID: G-9X7P3H5) is successfully running on all pages.</p>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT PANE: GA4 CHART */}
        <div className="glass-panel" style={{ padding: '20px', background: '#0f172a' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', marginBottom: '15px' }}>
            <BarChart2 size={18} style={{ color: '#10b981' }} />
            <h4 style={{ color: '#f8fafc' }}>GA4: Session Acquisition Report</h4>
          </div>

          <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '15px' }}>
            Monthly session counts by First User Primary Channel Grouping:
          </p>

          {/* Bar Chart Mock */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '6px', marginBottom: '20px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>
                <span>Organic Search (SEO)</span>
                <span>12,000 views</span>
              </div>
              <div style={{ height: '16px', background: '#3b82f6', width: '100%', borderRadius: '4px' }} />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>
                <span>Direct Traffic</span>
                <span>4,000 views</span>
              </div>
              <div style={{ height: '16px', background: '#f59e0b', width: '33%', borderRadius: '4px' }} />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>
                <span>Referral Links</span>
                <span>2,500 views</span>
              </div>
              <div style={{ height: '16px', background: '#10b981', width: '20%', borderRadius: '4px' }} />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>
                <span>Organic Social</span>
                <span>1,500 views</span>
              </div>
              <div style={{ height: '16px', background: '#a855f7', width: '12%', borderRadius: '4px' }} />
            </div>
          </div>

          {/* Question selection */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '15px' }}>
            <span style={{ fontSize: '0.85rem', color: '#f8fafc', fontWeight: 'bold' }}>Question: Which channel generated the highest traffic volume?</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '10px' }}>
              <button 
                className={`btn ${selectedChannel === 'direct' ? 'btn-danger' : 'btn-secondary'}`}
                onClick={() => handleAnswerGa4('direct')}
                disabled={isGa4Passed}
                style={{ fontSize: '0.8rem', padding: '6px 12px', justifyContent: 'flex-start' }}
              >
                Direct Traffic (4,000)
              </button>
              <button 
                className={`btn ${selectedChannel === 'organic' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleAnswerGa4('organic')}
                disabled={isGa4Passed}
                style={{ fontSize: '0.8rem', padding: '6px 12px', justifyContent: 'flex-start', background: selectedChannel === 'organic' ? '#10b981' : '' }}
              >
                Organic Search (12,000)
              </button>
              <button 
                className={`btn ${selectedChannel === 'social' ? 'btn-danger' : 'btn-secondary'}`}
                onClick={() => handleAnswerGa4('social')}
                disabled={isGa4Passed}
                style={{ fontSize: '0.8rem', padding: '6px 12px', justifyContent: 'flex-start' }}
              >
                Organic Social (1,500)
              </button>
            </div>

            {isGa4Passed && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontSize: '0.85rem', marginTop: '12px' }}>
                <Check size={16} />
                <span>Correct! Organic search is the largest traffic channel.</span>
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
