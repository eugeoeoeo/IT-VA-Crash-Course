import React, { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { Check, Settings, AlertOctagon, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';

export const WordPressSimulator: React.FC = () => {
  const { markLabComplete, progress } = useProgress();

  // WP States
  const [activeTab, setActiveTab] = useState<'plugins' | 'permalinks'>('plugins');
  
  // Plugin task states
  const [plugins, setPlugins] = useState([
    { name: 'Yoast SEO', active: true, description: 'All-in-one SEO solution for WordPress.' },
    { name: 'WooCommerce', active: true, description: 'An e-commerce toolkit for selling products.' },
    { name: 'Bad-Logger Plugin', active: true, description: 'Automated logging utility for system debug events.' },
  ]);
  const [isSiteCrashed, setIsSiteCrashed] = useState(true);

  // Permalink task states
  const [selectedPermalink, setSelectedPermalink] = useState<'plain' | 'postname'>('plain');
  const [isPermalinkSaved, setIsPermalinkSaved] = useState(false);

  // General state
  const [step, setStep] = useState<1 | 2>(1);

  const handleDeactivatePlugin = (pluginName: string) => {
    const updated = plugins.map(p => {
      if (p.name === pluginName) return { ...p, active: false };
      return p;
    });
    setPlugins(updated);

    if (pluginName === 'Bad-Logger Plugin') {
      setIsSiteCrashed(false);
      setStep(2);
      confetti({ particleCount: 30, spread: 40 });
    }
  };

  const handleSavePermalinks = () => {
    if (selectedPermalink === 'postname') {
      setIsPermalinkSaved(true);
      markLabComplete('wordpress');
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    } else {
      alert('Error: You did not select the SEO-friendly permalink structure. Choose "Post name"!');
    }
  };

  const handleReset = () => {
    setPlugins([
      { name: 'Yoast SEO', active: true, description: 'All-in-one SEO solution for WordPress.' },
      { name: 'WooCommerce', active: true, description: 'An e-commerce toolkit for selling products.' },
      { name: 'Bad-Logger Plugin', active: true, description: 'Automated logging utility for system debug events.' },
    ]);
    setIsSiteCrashed(true);
    setSelectedPermalink('plain');
    setIsPermalinkSaved(false);
    setStep(1);
    setActiveTab('plugins');
  };

  const isCompleted = progress.passedLabs.includes('wordpress');

  return (
    <div className="simulator-container">
      <div className="simulator-header">
        <div className="simulator-title">
          <Settings size={20} />
          <h3>Flight Simulator: WordPress Dashboard</h3>
        </div>
        <span className={`simulator-badge ${isCompleted ? 'completed' : ''}`}>
          {isCompleted ? 'Completed ✓' : 'Lab In Progress'}
        </span>
      </div>

      <p className="description" style={{ marginBottom: '20px' }}>
        <strong>WordPress Rescue:</strong> A client's site is crashed with a PHP compile error. You need to: 
        <br />
        1. Navigate to <strong>Plugins</strong>, find the faulty plugin (Bad-Logger) and deactivate it.
        <br />
        2. Navigate to <strong>Settings &gt; Permalinks</strong> and configure it to use "Post name" structure for SEO.
      </p>

      {/* WP Admin Console Frame */}
      <div className="wp-mock">
        {/* WP Sidebar */}
        <div className="wp-sidebar">
          <div className="wp-sidebar-header" style={{ padding: '4px 16px 15px', borderBottom: '1px solid #2c3338', fontSize: '0.75rem', color: '#c3c4c7', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            WP Admin Panel
          </div>

          <button 
            className={`wp-sidebar-item ${activeTab === 'plugins' ? 'active' : ''}`}
            onClick={() => setActiveTab('plugins')}
          >
            <Shield size={14} />
            <span>Plugins</span>
          </button>

          <button 
            className={`wp-sidebar-item ${activeTab === 'permalinks' ? 'active' : ''}`}
            onClick={() => setActiveTab('permalinks')}
            disabled={isSiteCrashed}
            style={{ opacity: isSiteCrashed ? 0.4 : 1, cursor: isSiteCrashed ? 'not-allowed' : 'pointer' }}
          >
            <Settings size={14} />
            <span>Permalinks</span>
          </button>
        </div>

        {/* WP Content Area */}
        <div className="wp-content">
          {isSiteCrashed ? (
            /* CRASH PAGE MOCK */
            <div className="wp-card" style={{ borderColor: '#ef4444', borderLeft: '4px solid #ef4444', background: '#fef2f2' }}>
              <div style={{ display: 'flex', gap: '12px', color: '#b91c1c' }}>
                <AlertOctagon size={24} style={{ flexShrink: 0 }} />
                <div>
                  <h4 style={{ color: '#991b1b', margin: '0 0 6px 0' }}>CRITICAL ERROR: Site Down (500)</h4>
                  <p style={{ fontSize: '0.85rem', color: '#7f1d1d', fontFamily: 'monospace', margin: 0 }}>
                    Fatal PHP Compile Error: Cannot redeclare log_action() in /wp-content/plugins/bad-logger/bad-logger.php on line 42.
                  </p>
                  <p style={{ fontSize: '0.8rem', color: '#7f1d1d', marginTop: '10px' }}>
                    <em>VA Tip: Go to the "Plugins" tab on the left sidebar to find and deactivate the plugin causing this conflict!</em>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* RECOVERED PAGE FEEDBACK */
            step === 2 && activeTab === 'plugins' && (
              <div className="wp-card" style={{ borderColor: '#10b981', borderLeft: '4px solid #10b981', background: '#f0fdf4', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '10px', color: '#065f46', alignItems: 'center' }}>
                  <Check size={18} />
                  <div>
                    <strong>Success!</strong> Site recovered. Now click on the <strong>Permalinks</strong> tab in the sidebar to configure SEO URL structures.
                  </div>
                </div>
              </div>
            )
          )}

          {/* TAB 1: PLUGINS MANAGER */}
          {activeTab === 'plugins' && (
            <div className="wp-card">
              <div className="wp-header">
                <span>Plugins</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 'normal', color: '#64748b' }}>Active Plugins</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {plugins.map((p, i) => (
                  <div key={i} className={`wp-plugin-row ${p.active ? 'active' : ''}`}>
                    <div>
                      <strong style={{ color: '#1d2327', fontSize: '0.9rem' }}>{p.name}</strong>
                      <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '2px' }}>{p.description}</p>
                    </div>
                    <div>
                      {p.active ? (
                        <button 
                          className="wp-btn wp-btn-secondary"
                          onClick={() => handleDeactivatePlugin(p.name)}
                          style={{ borderColor: p.name === 'Bad-Logger Plugin' ? '#ef4444' : '#2271b1', color: p.name === 'Bad-Logger Plugin' ? '#ef4444' : '#2271b1' }}
                        >
                          Deactivate
                        </button>
                      ) : (
                        <span style={{ fontSize: '0.75rem', color: '#8c8f94', fontWeight: 'bold' }}>Inactive</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: PERMALINKS CONFIG */}
          {activeTab === 'permalinks' && !isSiteCrashed && (
            <div className="wp-card">
              <div className="wp-header">
                <span>Permalink Settings</span>
              </div>

              <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '15px' }}>
                Choose the URL structure for your client's blog posts. Permalinks make URLs clean and search-engine friendly.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', color: '#1d2327' }}>
                  <input 
                    type="radio" 
                    name="permalink_opt" 
                    checked={selectedPermalink === 'plain'}
                    onChange={() => setSelectedPermalink('plain')}
                    disabled={isPermalinkSaved}
                  />
                  <div>
                    <strong>Plain</strong>
                    <span style={{ fontFamily: 'monospace', color: '#64748b', marginLeft: '10px' }}>https://clientdomain.com/?p=123</span>
                  </div>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', color: '#1d2327' }}>
                  <input 
                    type="radio" 
                    name="permalink_opt" 
                    checked={selectedPermalink === 'postname'}
                    onChange={() => setSelectedPermalink('postname')}
                    disabled={isPermalinkSaved}
                  />
                  <div>
                    <strong>Post name (SEO Recommended)</strong>
                    <span style={{ fontFamily: 'monospace', color: '#64748b', marginLeft: '10px' }}>https://clientdomain.com/sample-post/</span>
                  </div>
                </label>
              </div>

              <div style={{ marginTop: '24px', borderTop: '1px solid #f0f0f1', paddingTop: '15px' }}>
                {!isPermalinkSaved ? (
                  <button className="wp-btn" onClick={handleSavePermalinks}>
                    Save Changes
                  </button>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontSize: '0.85rem' }}>
                    <Check size={18} />
                    <span>Permalink settings updated to Post name successfully! Lab complete!</span>
                  </div>
                )}
              </div>
            </div>
          )}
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
