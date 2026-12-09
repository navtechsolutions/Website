import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { Product } from '../../types/product';
import './ProductFAQ.css';

interface ProductFAQProps {
  product: Product;
}

const ProductFAQ: React.FC<ProductFAQProps> = ({ product }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // SEO: Inject FAQ Schema dynamically on mount
  useEffect(() => {
    if (!product.faq || product.faq.length === 0) return;

    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': product.faq.map((item) => ({
        '@type': 'Question',
        'name': item.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': item.answer
        }
      }))
    };

    const scriptId = `faq-schema-jsonld-${product.slug}`;
    let scriptElement = document.getElementById(scriptId) as HTMLScriptElement | null;
    
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = scriptId;
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    
    scriptElement.textContent = JSON.stringify(schemaData);

    return () => {
      const scriptToRemove = document.getElementById(scriptId);
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [product]);

  return (
    <section className="prod-faq-section">
      <div className="container prod-faq-container">
        
        {/* Header Block */}
        <div className="faq-header-wrap">
          <div className="faq-badge">
            <HelpCircle size={16} />
            <span>Support & FAQ</span>
          </div>
          <h2 className="faq-title">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="faq-subtitle">
            Find answers to commonly asked questions about the {product.name} telemetry hardware, installation protocols, and sensor options.
          </p>
        </div>

        {/* Accordion Questions Stack */}
        <div className="faq-accordion-stack">
          {product.faq.map((item, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div 
                key={idx} 
                className={`faq-accordion-item glass ${isOpen ? 'open' : ''}`}
                itemScope 
                itemProp="mainEntity" 
                itemType="https://schema.org/Question"
              >
                <button
                  className="faq-accordion-trigger"
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isOpen}
                  itemProp="name"
                >
                  <span className="faq-question-text">{item.question}</span>
                  <ChevronDown className={`faq-chevron ${isOpen ? 'rotate' : ''}`} size={18} />
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="faq-content-wrapper"
                      itemScope 
                      itemProp="acceptedAnswer" 
                      itemType="https://schema.org/Answer"
                    >
                      <div className="faq-content-body" itemProp="text">
                        <p>{item.answer}</p>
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

export default ProductFAQ;
