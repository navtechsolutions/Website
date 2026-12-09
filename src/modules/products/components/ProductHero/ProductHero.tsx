import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronDown, Calendar, Download, ShieldCheck, CheckCircle2,
  Compass, Droplet, Thermometer, Activity, Map, Navigation, ShieldAlert,
  CreditCard, Gauge, AlertTriangle, Scale, Settings, Cpu, Battery, Shield,
  Video, Sliders, Zap
} from 'lucide-react';
import { Product } from '../../types/product';
import './ProductHero.css';

const LucideIconsMap = {
  Compass, Droplet, Thermometer, Activity, Map, Navigation, ShieldAlert,
  CreditCard, Gauge, AlertTriangle, Scale, Settings, Cpu, Battery, Shield,
  Video, Sliders, Zap
};

interface ProductHeroProps {
  product: Product;
}

const ProductHero: React.FC<ProductHeroProps> = ({ product }) => {
  const navigate = useNavigate();
  const [openHighlightIndex, setOpenHighlightIndex] = useState<number | null>(0);
  const [datasheetDownloaded, setDatasheetDownloaded] = useState(false);

  // Reset states when moving between product pages
  useEffect(() => {
    setOpenHighlightIndex(0);
    setDatasheetDownloaded(false);
  }, [product.id]);

  const primaryDatasheet =
    product.downloads.find((d) => d.fileUrl && d.fileUrl !== '#') || null;
  const datasheetUrl = primaryDatasheet
    ? primaryDatasheet.fileUrl
    : `/datasheets/${product.slug}-datasheet.pdf`;
  const datasheetFilename =
    datasheetUrl.split('/').pop() || `${product.slug}-datasheet.pdf`;

  const handlePriceClick = () => {
    navigate('/contact');
  };

  const handleDatasheetClick = () => {
    setDatasheetDownloaded(true);
    setTimeout(() => setDatasheetDownloaded(false), 3000);
  };

  const toggleHighlight = (index: number) => {
    setOpenHighlightIndex(openHighlightIndex === index ? null : index);
  };

  const transitionConfig = { duration: 0.8, ease: [0.16, 1, 0.3, 1] };

  return (
    <section className="prod-hero-section">
      <div className="prod-hero-blur-glow"></div>

      <div className="container prod-hero-container">
        
        {/* LEFT COLUMN: Title, Subtitle, Description, Highlights Accordion */}
        <motion.div 
          className="prod-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionConfig}
        >
          <div className="prod-hero-badge">
            <span className="prod-hero-badge-tag">Navtech Solutions</span>
            <span className="prod-hero-badge-line"></span>
            <span className="prod-hero-badge-text">{product.subtitle}</span>
          </div>

          <h1 className="prod-hero-title">
            <span className="text-gradient">{product.name}</span>
          </h1>

          <p className="prod-hero-description">
            {product.description}
          </p>

          {/* Highlights Accordion */}
          <div className="prod-highlights-accordion">
            <h3 className="accordion-section-title">Key Highlights</h3>
            {product.highlights.map((highlight, idx) => {
              const isOpen = openHighlightIndex === idx;
              return (
                <div key={idx} className={`accordion-item ${isOpen ? 'active' : ''}`}>
                  <button 
                    className="accordion-trigger" 
                    onClick={() => toggleHighlight(idx)}
                    aria-expanded={isOpen}
                  >
                    <div className="trigger-title-wrap">
                      <ShieldCheck size={18} className="highlight-icon" />
                      <span>{highlight.title}</span>
                    </div>
                    <ChevronDown className={`chevron-indicator ${isOpen ? 'open' : ''}`} size={16} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="accordion-content-wrapper"
                      >
                        <div className="accordion-content">
                          <p>{highlight.description}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* CTAs */}
          <div className="prod-hero-buttons">
            <button className="btn-primary" onClick={handlePriceClick}>
              <Calendar size={18} />
              <span>Request Price</span>
            </button>
            <a
              href={datasheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              onClick={handleDatasheetClick}
            >
              {datasheetDownloaded ? <CheckCircle2 size={18} /> : <Download size={18} />}
              <span>{datasheetDownloaded ? 'Datasheet Opened' : 'Download Datasheet'}</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Large Product Image */}
        <div className="prod-hero-graphic-area">
          <div className="prod-hero-radial-bg"></div>
          <div className="prod-hero-visual-frame">
            <div className="tech-ring-hero"></div>
            
            <motion.img 
              src={product.heroImage} 
              alt={`${product.name} Telematics Hardware Device`}
              className="prod-hero-illustration"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Floating Badges Layer */}
            {product.heroPoints && product.heroPoints.map((point, idx) => {
              const anims = [
                { offset: -8, duration: 4.5 },
                { offset: 10, duration: 5.2 },
                { offset: -10, duration: 4.8 },
                { offset: 8, duration: 5.5 },
                { offset: -6, duration: 4.0 },
                { offset: 12, duration: 5.8 }
              ];
              const anim = anims[idx % anims.length];
              const isRight = parseFloat(point.x) > 50;
              const baseOffsetX = isRight ? '-92%' : '0%';

              // Smooth floating variants with unified translation
              const floatVariants = {
                initial: { 
                  opacity: 0, 
                  scale: 0.85,
                  x: baseOffsetX,
                  y: 0 
                },
                animate: {
                  opacity: 1,
                  scale: 1,
                  x: baseOffsetX,
                  y: [0, anim.offset, 0],
                  transition: {
                    opacity: { duration: 0.5, delay: 0.15 + idx * 0.08 },
                    scale: { duration: 0.5, delay: 0.15 + idx * 0.08 },
                    y: {
                      duration: anim.duration || 4.5,
                      repeat: Infinity,
                      ease: "easeInOut" as const,
                      delay: 0.6 + idx * 0.1
                    }
                  }
                }
              };

              const renderIcon = (iconName: string) => {
                const IconComp = LucideIconsMap[iconName as keyof typeof LucideIconsMap];
                return IconComp ? <IconComp size={14} style={{ flexShrink: 0 }} /> : null;
              };

              return (
                <motion.div 
                  key={point.id || point.title}
                  className="ind-floating-badge"
                  style={{
                    position: 'absolute',
                    left: point.x,
                    top: point.y,
                    color: point.color || 'inherit'
                  }}
                  variants={floatVariants}
                  initial="initial"
                  animate="animate"
                >
                  <span className="badge-pulse" style={{ backgroundColor: point.color || 'var(--color-royal)' }}></span>
                  <span className="badge-text" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    {point.icon && renderIcon(point.icon)}
                    {point.title}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProductHero;
