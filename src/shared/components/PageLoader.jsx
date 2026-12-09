import React from 'react';

const PageLoader = () => {
  return (
    <div style={containerStyle}>
      <div style={loaderWrapperStyle}>
        <div style={spinnerStyle}></div>
        <div style={textStyle}>Loading telemetry layer...</div>
      </div>
    </div>
  );
};

// CSS-in-JS style configurations for zero-latency loading and zero layout shifts
const containerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '70vh',
  minHeight: '400px',
  backgroundColor: 'transparent',
};

const loaderWrapperStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1.5rem',
};

const spinnerStyle = {
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  border: '2.5px solid rgba(30, 64, 175, 0.15)', // Light royal blue track
  borderTopColor: '#1e40af', // Royal blue spinning arc
  animation: 'spin 0.8s linear infinite',
};

const textStyle = {
  color: '#475569', // Muted slate blue text, high contrast
  fontSize: '0.875rem',
  fontWeight: 600,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  fontFamily: 'system-ui, -apple-system, sans-serif',
};

// Add standard keyframe animation directly into a tiny style tag if not already present
if (typeof document !== 'undefined') {
  const styleId = 'page-loader-keyframes';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.innerHTML = `
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
  }
}

export default PageLoader;
