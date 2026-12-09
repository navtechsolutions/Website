import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, ArrowRight } from 'lucide-react';
import './IndustryCTA.css';

const IndustryCTA = ({ cta, title }) => {
  const navigate = useNavigate();

  const handleCTAClick = () => {
    navigate('/contact');
  };

  if (!cta) return null;

  return (
    <section className="ind-cta-section">
      <div className="container ind-cta-container">
        
        {/* Cinematic Backdrop Glow */}
        <div className="ind-cta-backdrop-glow"></div>
        
        <motion.div 
          className="ind-cta-billboard glass"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Subtle Grid overlay inside card */}
          <div className="cta-grid-dots"></div>

          <h2 className="ind-cta-title">
            {cta.title || `Ready to Transform Your ${title} Fleet?`}
          </h2>
          
          <p className="ind-cta-subtitle">
            {cta.subtitle || 'Connect with our systems architects today to design a tracking telemetry ecosystem tailored for your operations.'}
          </p>

          <div className="ind-cta-buttons">
            <button className="btn-cta-primary" onClick={handleCTAClick}>
              <MessageSquare size={18} />
              <span>Schedule A Demo</span>
            </button>
            <button className="btn-cta-secondary" onClick={handleCTAClick}>
              <span>Let's Get Started</span>
              <ArrowRight size={16} className="cta-arrow" />
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default IndustryCTA;
