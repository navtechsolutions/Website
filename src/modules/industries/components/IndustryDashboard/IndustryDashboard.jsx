import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Eye, Shield, FileSpreadsheet } from 'lucide-react';
import './IndustryDashboard.css';

const IndustryDashboard = ({ dashboard, title }) => {
  if (!dashboard) return null;

  // Icon mapping helper for dashboard points
  const getFeatureIcon = (idx) => {
    switch (idx) {
      case 0: return <Eye size={18} />;
      case 1: return <AreaChart size={18} />;
      case 2: return <Shield size={18} />;
      case 3: return <FileSpreadsheet size={18} />;
      default: return <Eye size={18} />;
    }
  };

  return (
    <section className="ind-dashboard-section">
      <div className="container ind-dashboard-container">
        
        {/* LEFT COLUMN: Visual HUD Mockup */}
        <motion.div 
          className="ind-dashboard-visual-area"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Ambient Glow behind screen */}
          <div className="ind-screen-glow"></div>
          
          <div className="ind-screen-frame glass">
            {/* Screen Top Bar / Window Controls */}
            <div className="ind-screen-header">
              <div className="window-dots">
                <span className="window-dot red"></span>
                <span className="window-dot yellow"></span>
                <span className="window-dot green"></span>
              </div>
              <div className="window-title">NavTech Solutions — {title} Command Center</div>
            </div>

            {/* ===== DASHBOARD IMAGE ===== */}
            {/* Replaceable screenshot inside the frame. Edit 'dashboard.image' path in data source to replace. */}
            <img 
              src="/images/software/dashboard-showcase.png" 
              alt={`${title} Fleet Dashboard`} 
              className="ind-dashboard-screenshot"
              loading="lazy"
            />
            {/* =========================== */}

            {/* Schematic Overlay HUD Lines */}
            <div className="hud-corner top-left"></div>
            <div className="hud-corner top-right"></div>
            <div className="hud-corner bottom-left"></div>
            <div className="hud-corner bottom-right"></div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Copy & Telemetry Core Items */}
        <motion.div 
          className="ind-dashboard-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="ind-section-tag">Software Suite</span>
          <h2 className="ind-dashboard-title">{dashboard.title}</h2>
          <span className="ind-dashboard-subtitle">{dashboard.subtitle}</span>
          <p className="ind-dashboard-desc">
            {dashboard.description}
          </p>

          <div className="ind-dashboard-features-grid">
            {dashboard.features && dashboard.features.map((feature, idx) => (
              <div key={feature} className="ind-dashboard-feature-item">
                <div className="ind-feature-icon-box">
                  {getFeatureIcon(idx)}
                </div>
                <span className="ind-feature-text">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default IndustryDashboard;
