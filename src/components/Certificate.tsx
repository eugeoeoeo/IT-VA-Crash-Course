import React from 'react';
import { useProgress } from '../context/ProgressContext';
import { Award, Printer, Home } from 'lucide-react';

export const Certificate: React.FC<{ onReset: () => void }> = ({ onReset }) => {
  const { username, progress } = useProgress();

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div style={{ padding: '20px 0', maxWidth: '800px', margin: '0 auto' }}>
      <div className="info-alert hide-on-print" style={{ marginBottom: '30px', justifyContent: 'center' }}>
        <div className="info-alert-text" style={{ textAlign: 'center' }}>
          🎉 <strong>Congratulations, {username}!</strong> You have successfully completed all curriculum requirements and mastered all 7 flight simulation labs. You are now officially certified as a <strong>Senior Tech VA</strong>!
        </div>
      </div>

      {/* Printable Certificate Frame */}
      <div className="certificate-preview-box print-element">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <Award size={64} style={{ color: '#fbbf24' }} />
        </div>
        
        <h2 className="certificate-title">CERTIFICATE OF MASTERY</h2>
        <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', color: '#94a3b8', textTransform: 'uppercase' }}>
          This is proudly presented to
        </span>
        
        <h1 className="certificate-name">{username}</h1>

        <p style={{ color: '#e2e8f0', maxWidth: '600px', margin: '0 auto 24px', fontSize: '1.05rem', lineHeight: '1.7' }}>
          For demonstrating exceptional technical proficiency and successfully passing all evaluation modules of the 
          <strong> Technical Virtual Assistant Flight Curriculum</strong>. This includes WordPress management, Google Search Console index diagnostics, SEMrush key auditing, Google Analytics 4, Tag Manager Container deployments, HTML/CSS layouts, and Landing Page conversion optimizations.
        </p>

        <div className="certificate-footer">
          <div style={{ textAlign: 'left' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'block' }}>VALIDATION CODE</span>
            <strong style={{ fontFamily: 'monospace', color: '#fbbf24', fontSize: '1rem' }}>{progress.certificateCode || 'VA-938201'}</strong>
          </div>
          
          <div className="cert-stamp">
            VERIFIED<br />VA MASTER<br />2026
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'block' }}>DATE ISSUED</span>
            <strong style={{ color: '#f8fafc', fontSize: '0.9rem' }}>{currentDate}</strong>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex-center hide-on-print" style={{ gap: '16px', marginTop: '30px' }}>
        <button className="btn btn-primary" onClick={handlePrint} style={{ background: 'var(--gradient-gold)', boxShadow: '0 4px 15px rgba(251,191,36,0.3)', color: 'black' }}>
          <Printer size={16} />
          <span>Print / Save PDF</span>
        </button>
        
        <button className="btn btn-secondary" onClick={onReset} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Home size={16} />
          <span>Back to Dashboard</span>
        </button>
      </div>

      <style>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          .hide-on-print {
            display: none !important;
          }
          .print-element {
            border: 4px solid #fbbf24 !important;
            background: white !important;
            color: black !important;
            box-shadow: none !important;
            margin: 0 !important;
            padding: 20px !important;
            width: 100% !important;
            max-width: 100% !important;
          }
          .certificate-title {
            color: #d97706 !important;
          }
          .certificate-name {
            color: black !important;
            text-decoration-color: #d97706 !important;
          }
          .cert-stamp {
            border: 2px dashed #d97706 !important;
            color: #d97706 !important;
          }
          .certificate-footer strong {
            color: black !important;
          }
          .certificate-preview-box::before {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
