import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, HelpCircle } from 'lucide-react';
import { Product } from '../../types/product';
import './ProductCTA.css';

interface ProductCTAProps {
  product: Product;
}

const ProductCTA: React.FC<ProductCTAProps> = ({ product }) => {
  const navigate = useNavigate();

  const handleCTANavigation = () => {
    navigate('/contact');
  };

  return (
    <section className="prod-cta-section container">
      <motion.div 
        className="prod-cta-card glass"
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Glow ambient spots */}
        <div className="cta-glow glow-cyan"></div>
        <div className="cta-glow glow-green"></div>

        <div className="cta-content-grid">
          
          <div className="cta-text-side">
            <h2 className="cta-title">
              Need a <span className="text-gradient">Custom Solution?</span>
            </h2>
            <p className="cta-subtitle">
              We're here to help. {product.cta.subtitle || 'Get in touch with our engineering team today to review specific telemetry requirements, custom configurations, or firmware integration services.'}
            </p>
          </div>

          <div className="cta-actions-side">
            <button className="btn-primary" onClick={handleCTANavigation}>
              <span>{product.cta.primaryBtnText || 'Request Price'}</span>
              <ArrowRight size={16} />
            </button>
            
            <button className="btn-secondary-cta" onClick={handleCTANavigation}>
              <HelpCircle size={16} />
              <span>{product.cta.secondaryBtnText || "Let's Get Started"}</span>
            </button>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default ProductCTA;
