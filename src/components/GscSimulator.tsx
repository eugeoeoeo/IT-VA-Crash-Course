import React, { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { Check, AlertTriangle, HardDrive, Globe, Search } from 'lucide-react';
import confetti from 'canvas-confetti';

export const GscSimulator: React.FC = () => {
  const { markLabComplete, progress } = useProgress();
  
  // States
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [txtValue, setTxtValue] = useState('');
  const [dnsRecords, setDnsRecords] = useState<Array<{ type: string; name: string; value: string }>>([
    { type: 'A', name: '@', value: '192.168.1.1' },
    { type: 'MX', name: '@', value: 'mail.clientdomain.com' },
  ]);
  const [isDnsAdded, setIsDnsAdded] = useState(false);
  
  const [sitemapInput, setSitemapInput] = useState('');
  const [sitemapStatus, setSitemapStatus] = useState<'none' | 'loading' | 'success' | 'error'>('none');
  const [sitemapList, setSitemapList] = useState<Array<{ url: string; submitted: string; status: string; pages: number }>>([]);

  const txtRecordGoal = 'google-site-verification=vamaster-flight-academy-2026';

  const handleAddDns = () => {
    if (txtValue.trim() === txtRecordGoal) {
      setDnsRecords([...dnsRecords, { type: 'TXT', name: '@', value: txtValue.trim() }]);
      setIsDnsAdded(true);
    } else {
      alert('Error: The TXT record value must match the Google Search Console verification code exactly!');
    }
  };

  const handleVerify = () => {
    const hasRecord = dnsRecords.some(r => r.type === 'TXT' && r.value === txtRecordGoal);
    if (hasRecord) {
      setStep(2);
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
    } else {
      alert('Verification Failed: Google could not find the TXT record in your DNS settings. Did you add it to the DNS table?');
    }
  };

  const handleSitemapSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sitemapInput.toLowerCase().trim() === 'sitemap.xml') {
      setSitemapStatus('loading');
      setTimeout(() => {
        setSitemapStatus('success');
        setSitemapList([
          { url: 'https://clientdomain.com/sitemap.xml', submitted: new Date().toLocaleDateString(), status: 'Success', pages: 42 }
        ]);
        setStep(3);
        markLabComplete('gsc');
        confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
      }, 1500);
    } else {
      setSitemapStatus('error');
    }
  };

  const isCompleted = progress.passedLabs.includes('gsc');

  return (
    <div className="simulator-container">
      <div className="simulator-header">
        <div className="simulator-title">
          <Globe size={20} />
          <h3>Flight Simulator: Google Search Console</h3>
        </div>
        <span className={`simulator-badge ${isCompleted ? 'completed' : ''}`}>
          {isCompleted ? 'Completed ✓' : 'Lab In Progress'}
        </span>
      </div>

      <p className="description" style={{ marginBottom: '20px' }}>
        <strong>Goal:</strong> Complete the 2-step process to verify the client's domain ownership via GoDaddy DNS and submit the sitemap index to Google Search Console.
      </p>

      {/* STEP 1: DNS VERIFICATION */}
      {step === 1 && (
        <div className="step-container">
          <div className="info-alert" style={{ marginTop: 0 }}>
            <div className="info-alert-text">
              <strong>Instructions:</strong> First, copy the GSC verification code and add it as a <strong>TXT</strong> record in the client's DNS zone files inside the GoDaddy control panel.
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }} className="grid-responsive">
            {/* GSC Verification panel */}
            <div className="glass-panel" style={{ padding: '20px', background: '#1e293b' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', marginBottom: '15px' }}>
                <Search size={18} className="text-gradient" />
                <h4 style={{ color: '#f8fafc' }}>Google Search Console</h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '12px' }}>Verify ownership for <strong>clientdomain.com</strong></p>
              
              <div style={{ background: '#0f172a', padding: '12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 'bold' }}>DNS TXT Record:</span>
                <div style={{ fontFamily: 'monospace', wordBreak: 'break-all', fontSize: '0.85rem', color: '#00f2fe', margin: '4px 0', userSelect: 'all' }}>
                  {txtRecordGoal}
                </div>
                <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '4px' }}>Copy this string and paste it into the DNS host record.</p>
              </div>

              <button className="btn btn-primary" onClick={handleVerify} style={{ marginTop: '20px', width: '100%' }}>
                Verify Domain Ownership
              </button>
            </div>

            {/* GoDaddy Panel */}
            <div className="glass-panel" style={{ padding: '20px', background: '#111827' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', marginBottom: '15px' }}>
                <HardDrive size={18} style={{ color: '#10b981' }} />
                <h4 style={{ color: '#f8fafc' }}>GoDaddy: DNS Management</h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '12px' }}>DNS Records for <strong>clientdomain.com</strong></p>

              {/* DNS Table */}
              <div className="table-responsive">
                <table style={{ width: '100%', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '15px', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                      <th style={{ padding: '4px' }}>Type</th>
                      <th style={{ padding: '4px' }}>Name</th>
                      <th style={{ padding: '4px' }}>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dnsRecords.map((r, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td style={{ padding: '6px 4px', color: '#f8fafc', fontWeight: 'bold' }}>{r.type}</td>
                        <td style={{ padding: '6px 4px' }}>{r.name}</td>
                        <td style={{ padding: '6px 4px', fontFamily: 'monospace', wordBreak: 'break-all' }}>{r.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {!isDnsAdded ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '6px' }}>
                  <span style={{ fontSize: '0.8rem', color: '#f8fafc' }}>Add New DNS Record</span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <select className="input-field" style={{ width: '80px', padding: '6px', fontSize: '0.8rem' }} disabled>
                      <option>TXT</option>
                    </select>
                    <input className="input-field" style={{ width: '60px', padding: '6px', fontSize: '0.8rem' }} placeholder="@" disabled />
                    <input 
                      className="input-field" 
                      style={{ flex: 1, padding: '6px', fontSize: '0.8rem' }} 
                      placeholder="Paste TXT code here" 
                      value={txtValue}
                      onChange={(e) => setTxtValue(e.target.value)}
                    />
                  </div>
                  <button className="btn btn-secondary" onClick={handleAddDns} style={{ padding: '8px', fontSize: '0.8rem', marginTop: '4px' }}>
                    Save DNS Record
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontSize: '0.85rem', background: 'rgba(16,185,129,0.1)', padding: '10px', borderRadius: '6px' }}>
                  <Check size={16} />
                  <span>TXT Record successfully written to nameservers!</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: SITEMAP SUBMISSION */}
      {step === 2 && (
        <div className="step-container">
          <div className="tip-alert" style={{ marginTop: 0 }}>
            <div className="info-alert-text">
              <strong>DNS Verified!</strong> Now submit the XML sitemap. Type <strong>sitemap.xml</strong> into the "Add a new sitemap" input and submit.
            </div>
          </div>

          <div className="gsc-mock" style={{ marginTop: '20px' }}>
            <div className="gsc-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Search size={18} style={{ color: '#4facfe' }} />
                <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Google Search Console</span>
              </div>
              <span style={{ fontSize: '0.75rem', background: '#059669', color: '#white', padding: '2px 8px', borderRadius: '12px' }}>
                Properties: clientdomain.com
              </span>
            </div>

            <div className="gsc-body">
              <h4 style={{ marginBottom: '15px', color: '#f8fafc' }}>Sitemaps Indexing</h4>
              
              <form onSubmit={handleSitemapSubmit} style={{ display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: '#0f172a', padding: '0 12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ color: '#64748b', fontSize: '0.85rem', marginRight: '4px' }}>https://clientdomain.com/</span>
                  <input 
                    type="text" 
                    className="input-field" 
                    style={{ background: 'transparent', border: 'none', padding: '8px 0', fontSize: '0.85rem' }} 
                    placeholder="Enter sitemap URL (e.g. sitemap.xml)" 
                    value={sitemapInput}
                    onChange={(e) => setSitemapInput(e.target.value)}
                  />
                </div>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                  disabled={sitemapStatus === 'loading'}
                >
                  {sitemapStatus === 'loading' ? 'Submitting...' : 'Submit'}
                </button>
              </form>

              {sitemapStatus === 'error' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', fontSize: '0.85rem', marginTop: '8px' }}>
                  <AlertTriangle size={16} />
                  <span>Error: You must submit the standard sitemap name: <strong>sitemap.xml</strong></span>
                </div>
              )}

              {/* Sitemap History Table */}
              <div style={{ marginTop: '24px' }}>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 'bold' }}>Submitted Sitemaps</span>
                <table style={{ width: '100%', fontSize: '0.85rem', color: '#94a3b8', marginTop: '8px', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                      <th style={{ padding: '8px' }}>Sitemap</th>
                      <th style={{ padding: '8px' }}>Type</th>
                      <th style={{ padding: '8px' }}>Submitted</th>
                      <th style={{ padding: '8px' }}>Status</th>
                      <th style={{ padding: '8px' }}>Discovered URLs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sitemapList.length === 0 ? (
                      <tr>
                        <td colSpan={5} style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>No sitemaps submitted yet.</td>
                      </tr>
                    ) : (
                      sitemapList.map((s, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                          <td style={{ padding: '8px', color: '#f8fafc', fontFamily: 'monospace' }}>{s.url}</td>
                          <td style={{ padding: '8px' }}>Sitemap Index</td>
                          <td style={{ padding: '8px' }}>{s.submitted}</td>
                          <td style={{ padding: '8px' }}>
                            <span style={{ color: '#10b981', background: 'rgba(16,185,129,0.15)', padding: '2px 8px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: 'bold' }}>{s.status}</span>
                          </td>
                          <td style={{ padding: '8px', color: '#f8fafc' }}>{s.pages}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: LAB COMPLETE */}
      {step === 3 && (
        <div style={{ textAlign: 'center', padding: '30px 20px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(16,185,129,0.1)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', padding: '16px' }}>
            <Check size={32} />
          </div>
          <h4 style={{ fontSize: '1.25rem', color: '#f8fafc', marginBottom: '8px' }}>GSC Simulator Completed!</h4>
          <p style={{ color: '#94a3b8', maxWidth: '400px', margin: '0 auto 20px', fontSize: '0.9rem' }}>
            You have successfully verified domain records and submitted the XML sitemap files to search indexing pipelines.
          </p>
          <button className="btn btn-secondary" onClick={() => setStep(1)}>
            Reset & Practice Again
          </button>
        </div>
      )}
    </div>
  );
};
