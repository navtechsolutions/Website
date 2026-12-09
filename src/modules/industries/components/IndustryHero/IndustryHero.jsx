import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronRight, Calendar, Users,
  Compass, Droplet, Thermometer, Activity, Map, Navigation, ShieldAlert,
  CreditCard, Gauge, AlertTriangle, Scale, Settings, Cpu, Battery, Shield,
  Video, Sliders
} from 'lucide-react';
import './IndustryHero.css';

const LucideIconsMap = {
  Compass, Droplet, Thermometer, Activity, Map, Navigation, ShieldAlert,
  CreditCard, Gauge, AlertTriangle, Scale, Settings, Cpu, Battery, Shield,
  Video, Sliders
};

const IndustryHero = ({ title, subtitle, image, heroPoints }) => {
  const navigate = useNavigate();

  const handleCTAClick = () => {
    navigate('/contact');
  };

  // Easing presets
  const transitionConfig = { duration: 0.8, ease: [0.16, 1, 0.3, 1] };

  // Float animation configuration for the badges (different offsets to create dynamic depth)
  const floatVariants = (yOffset, duration) => ({
    animate: {
      y: [0, yOffset, 0],
      transition: {
        duration: duration || 4.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  });

  const renderIcon = (iconName) => {
    const IconComp = LucideIconsMap[iconName];
    return IconComp ? <IconComp size={14} style={{ flexShrink: 0 }} /> : null;
  };

  return (
    <section className="ind-hero-section">
      {/* Visual Ambient Blur Layers */}
      <div className="ind-hero-blur-glow"></div>
      
      <div className="container ind-hero-container">
        
        {/* LEFT COLUMN: Texts & Buttons */}
        <motion.div 
          className="ind-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionConfig}
        >
          <div className="ind-hero-badge">
            <span className="ind-hero-badge-tag">NavTech Solutions</span>
            <span className="ind-hero-badge-line"></span>
            <span className="ind-hero-badge-text">{subtitle}</span>
          </div>

          <h1 className="ind-hero-title">
            Smart <span className="text-gradient">{title}</span> Fleet Management Solutions
          </h1>

          <p className="ind-hero-description">
            Transform how your fleet performs, streamlines operations, and maximizes efficiency—all from a single, powerful platform designed to meet the dynamic needs of modern {title.toLowerCase()} operations.
          </p>

          <div className="ind-hero-buttons">
            <button className="btn-primary" onClick={handleCTAClick}>
              <Calendar size={18} />
              <span>Schedule Demo</span>
            </button>
            <button className="btn-secondary" onClick={handleCTAClick}>
              <Users size={18} />
              <span>Talk to our Experts</span>
              <ChevronRight size={16} className="btn-arrow" />
            </button>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Illustration & Floating Badges */}
        <div className="ind-hero-graphic-area">
          <div className="ind-hero-radial-bg"></div>
          
          <div className="ind-hero-visual-frame">
            {/* Ambient Tech Ring */}
            <div className="tech-ring"></div>

            {/* ======================================================
            // VEHICLE FEATURE POINTS
            // Change X/Y position inside industries.ts or products.ts
            // Change labels from the same data file
            // No component modification required
            // ====================================================== */}
            <motion.img 
              src={image} 
              alt={`${title} Illustration`}
              className="ind-hero-illustration"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* ======================= */}

            {/* Floating Badges Layer */}
            {heroPoints && heroPoints.map((point, idx) => {
              // Map index to original float animation durations/offsets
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
                      ease: "easeInOut",
                      delay: 0.6 + idx * 0.1
                    }
                  }
                }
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

export default IndustryHero;
