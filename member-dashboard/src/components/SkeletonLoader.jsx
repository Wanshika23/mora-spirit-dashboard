import React from 'react';

const SkeletonLoader = () => {
  return (
    <div className="grid-layout">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="glass-panel" style={{ padding: '24px', height: '180px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', height: '24px', width: '70%', borderRadius: '4px', marginBottom: '12px', animation: 'pulse 1.5s infinite' }}></div>
          <div style={{ background: 'rgba(255,255,255,0.1)', height: '16px', width: '40%', borderRadius: '4px', marginBottom: '24px', animation: 'pulse 1.5s infinite' }}></div>
          <div style={{ background: 'rgba(255,255,255,0.1)', height: '36px', width: '100%', borderRadius: '8px', animation: 'pulse 1.5s infinite' }}></div>
        </div>
      ))}
      <style>{`
        @keyframes pulse {
          0% { opacity: 0.6; }
          50% { opacity: 0.3; }
          100% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
};

export default SkeletonLoader;
