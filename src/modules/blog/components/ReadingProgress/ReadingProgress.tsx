import React, { useState, useEffect } from 'react';

const ReadingProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <div style={{ ...progressBarStyle, width: `${progress}%` }} />;
};

const progressBarStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  height: '3px',
  background: 'linear-gradient(90deg, #0ea5e9 0%, #10b981 100%)', // Electric blue to Emerald gradient
  zIndex: 9999,
  transition: 'width 0.1s ease-out',
};

export default ReadingProgress;
