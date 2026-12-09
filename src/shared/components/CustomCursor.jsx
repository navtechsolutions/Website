import React, { useState, useEffect, useRef } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const [cursorType, setCursorType] = useState('default'); // 'default', 'pointer', 'grab'
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const mainRef = useRef(null);

  const mousePosition = useRef({ x: 0, y: 0 });
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouch(isTouchDevice);

    if (isTouchDevice) return;

    // Hide native browser cursor globally on desktop
    document.documentElement.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      setIsVisible(true);
      mousePosition.current = { x: e.clientX, y: e.clientY };
      // Position Layer 1 instantly (hardware-accelerated, absolute zero input latency)
      if (mainRef.current) {
        mainRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      if (document.body.classList.contains('hovering-3d')) {
        setCursorType('grab');
      } else if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.bento-card') ||
        target.closest('.magnetic-btn') ||
        target.closest('.nav-item') ||
        target.closest('.cta-premium') ||
        target.closest('.btn-primary') ||
        target.closest('.btn-secondary') ||
        target.closest('.industry-card') ||
        target.closest('.product-link') ||
        target.closest('.back-link') ||
        target.closest('.mobile-dropdown-trigger') ||
        target.closest('.ind-showcase-card')
      ) {
        setCursorType('pointer');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // MutationObserver to instantly catch ThreeJS raycast boundary entry/exit class mutations
    const observer = new MutationObserver(() => {
      if (document.body.classList.contains('hovering-3d')) {
        setCursorType('grab');
      } else {
        // Fallback checks
        const target = document.elementFromPoint(mousePosition.current.x, mousePosition.current.y);
        if (target) {
          if (
            target.closest('a') ||
            target.closest('button') ||
            target.closest('.bento-card') ||
            target.closest('.magnetic-btn') ||
            target.closest('.nav-item') ||
            target.closest('.cta-premium') ||
            target.closest('.btn-primary') ||
            target.closest('.btn-secondary') ||
            target.closest('.industry-card') ||
            target.closest('.product-link') ||
            target.closest('.back-link') ||
            target.closest('.mobile-dropdown-trigger') ||
            target.closest('.ind-showcase-card')
          ) {
            setCursorType('pointer');
            return;
          }
        }
        setCursorType('default');
      }
    });

    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      observer.disconnect();
    };
  }, []);

  if (isTouch) return null;

  return (
    <div className={`custom-cursor-container ${isVisible ? 'visible' : ''}`}>
      
      {/* 💎 LAYER 1: STABLE HARDWARE CONTAINER (purely positioned by JS transform) */}
      <div 
        ref={mainRef} 
        className={`cursor-main-arrow ${cursorType}`}
      >
        {/* 💎 INNER SCALER LAYER: Handles all CSS transitions, grab scaling, and keyframes */}
        <div className={`cursor-inner-scaler ${isMouseDown ? 'dragging' : ''}`}>
          <svg className="cursor-svg-viewport" width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Premium crisp white/ice-blue fill */}
              <linearGradient id="cursor-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e0e7ff" />
              </linearGradient>
              
              {/* High-contrast royal navy border */}
              <linearGradient id="cursor-edge" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#1e40af" />
              </linearGradient>

              <filter id="premium-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#0f172a" floodOpacity="0.28" />
              </filter>
            </defs>

            {cursorType !== 'grab' ? (
              /* 1. Main Pointer (Crisp corporate pointer with deep navy outline and light fill) */
              <g filter="url(#premium-glow)">
                <path 
                  d="M2 1.5 L17.5 7.5 L10.2 9.2 L8.2 16.5 Z" 
                  fill="url(#cursor-fill)" 
                  stroke="url(#cursor-edge)" 
                  strokeWidth="1.5" 
                  strokeLinejoin="round" 
                />
                <path d="M2.5 2.2 L9.2 8.5" stroke="#1e40af" strokeWidth="0.8" strokeLinecap="round" />
              </g>
            ) : (
              /* 2. Premium Refined Hand */
              <g filter="url(#premium-glow)">
                <path 
                  d="M 5 24 C 4.2 21.5, 3 18.5, 1.8 16 C 1 14.5, 1.8 13.5, 3.2 14 C 4.5 14.5, 5.5 15.5, 6 16 C 6 14.5, 6 10, 6 7 C 6 5.5, 7.2 4.5, 8.5 4.5 C 9.8 4.5, 11 5.5, 11 7 L 11 11.5 C 11 10, 11 5.5, 11 3.5 C 11 2, 12.2 1, 13.5 1 C 14.8 1, 16 2, 16 3.5 L 16 11.5 C 16 10, 16 6, 16 4.5 C 16 3, 17.2 2, 18.5 2 C 19.8 2, 21 3, 21 4.5 L 21 11.5 C 21 10, 21 7.2, 21 6 C 21 4.5, 22.2 3.5, 23.5 3.5 C 24.8 3.5, 26 4.5, 26 6 L 26 16 C 26 20, 22.5 24, 18.5 24 Z" 
                  fill="url(#cursor-fill)" 
                  stroke="url(#cursor-edge)" 
                  strokeWidth="1.5" 
                  strokeLinejoin="round" 
                />
                {/* Three vertical stripes inside palm representing glove contours */}
                <rect x="10.5" y="14" width="1.5" height="4.5" rx="0.75" fill="rgba(15, 23, 42, 0.6)" />
                <rect x="13.5" y="14" width="1.5" height="4.5" rx="0.75" fill="rgba(15, 23, 42, 0.6)" />
                <rect x="16.5" y="14" width="1.5" height="4.5" rx="0.75" fill="rgba(15, 23, 42, 0.6)" />
              </g>
            )}
          </svg>
        </div>
      </div>

    </div>
  );
};

export default CustomCursor;
