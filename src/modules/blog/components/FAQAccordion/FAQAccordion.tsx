import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { BlogFAQ } from '../../types/blog';

interface FAQAccordionProps {
  faq: BlogFAQ[];
}

const FAQAccordion: React.FC<FAQAccordionProps> = ({ faq }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!faq || faq.length === 0) return null;

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section style={sectionStyle} className="blog-faq-section">
      <h3 style={sectionTitleStyle}>Frequently Asked Questions</h3>
      <div style={listStyle}>
        {faq.map((item, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div 
              key={idx} 
              style={{
                ...cardStyle,
                border: isOpen ? '1.5px solid #1e40af' : '1.5px solid #e2e8f0',
                backgroundColor: isOpen ? '#f0f6ff' : '#ffffff',
              }}
              className="faq-accordion-card glass"
            >
              <button
                style={triggerBtnStyle}
                onClick={() => toggleAccordion(idx)}
                aria-expanded={isOpen}
              >
                <div style={questionWrapperStyle}>
                  <HelpCircle size={18} style={{ color: isOpen ? '#1e40af' : '#64748b', flexShrink: 0 }} />
                  <span style={{ ...questionStyle, color: isOpen ? '#1e40af' : '#0f172a' }}>{item.question}</span>
                </div>
                <ChevronDown 
                  size={16} 
                  style={{ 
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', 
                    transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    color: isOpen ? '#1e40af' : '#64748b',
                    flexShrink: 0
                  }} 
                />
              </button>
              
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={answerStyle}>
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const sectionStyle: React.CSSProperties = {
  marginTop: '3.5rem',
  paddingTop: '2.5rem',
  borderTop: '1.5px solid #e2e8f0',
  fontFamily: 'system-ui, -apple-system, sans-serif',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  color: '#0f172a',
  marginBottom: '1.5rem',
  fontWeight: 800,
  letterSpacing: '-0.02em',
};

const listStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const cardStyle: React.CSSProperties = {
  borderRadius: '12px',
  overflow: 'hidden',
  transition: 'border 0.25s ease, background-color 0.25s ease',
};

const triggerBtnStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  padding: '1.2rem',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  textAlign: 'left',
  gap: '1rem',
};

const questionWrapperStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
};

const questionStyle: React.CSSProperties = {
  fontSize: '0.975rem',
  fontWeight: 600,
  lineHeight: '1.4',
  transition: 'color 0.2s ease',
};

const answerStyle: React.CSSProperties = {
  padding: '0 1.2rem 1.2rem 2.75rem',
  fontSize: '0.92rem',
  color: '#475569',
  lineHeight: '1.65',
};

export default FAQAccordion;
