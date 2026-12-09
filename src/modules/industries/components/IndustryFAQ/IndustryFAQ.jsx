import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import './IndustryFAQ.css';

const IndustryFAQ = ({ faq, title }) => {
  if (!faq || faq.length === 0) return null;

  // Track the index of the expanded accordion item
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleAccordion = (idx) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section 
      className="ind-faq-section" 
      itemScope 
      itemType="https://schema.org/FAQPage"
    >
      <div className="container ind-faq-container">
        
        {/* Header Block */}
        <div className="ind-faq-header">
          <span className="ind-section-tag">Support</span>
          <h2 className="ind-faq-title">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="ind-faq-subtitle">
            Find technical specifications, deployment logs, and integration details for our {title.toLowerCase()} telemetry setups.
          </p>
        </div>

        {/* Accordion Stack */}
        <div className="ind-faq-accordion-stack">
          {faq.map((item, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <div 
                key={item.question} 
                className={`ind-faq-item-card glass ${isExpanded ? 'expanded' : ''}`}
                itemProp="mainEntity" 
                itemScope 
                itemType="https://schema.org/Question"
              >
                {/* Accordion Toggle Trigger */}
                <button 
                  className="ind-faq-trigger"
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isExpanded}
                >
                  <div className="ind-faq-question-wrap">
                    <HelpCircle className="faq-question-icon" size={18} />
                    <span className="faq-question-text" itemProp="name">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown className={`faq-chevron ${isExpanded ? 'rotated' : ''}`} size={16} />
                </button>

                {/* Animated Accordion Panel */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="ind-faq-answer-panel"
                      itemProp="acceptedAnswer"
                      itemScope
                      itemType="https://schema.org/Answer"
                    >
                      <div className="ind-faq-answer-content" itemProp="text">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default IndustryFAQ;
