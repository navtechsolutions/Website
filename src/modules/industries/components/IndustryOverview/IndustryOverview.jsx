import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import './IndustryOverview.css';

const IndustryOverview = ({ overview, title }) => {
  if (!overview) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="ind-overview-section">
      <div className="container ind-overview-container">
        
        {/* Header Title Grid */}
        <motion.div 
          className="ind-overview-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="ind-section-tag">Overview</span>
          <h2 className="ind-overview-title">
            Industry Challenges & <span className="text-gradient">Solutions</span>
          </h2>
          <p className="ind-overview-lead">
            {overview.text}
          </p>
        </motion.div>

        {/* Bento Stats & Highlights */}
        <div className="ind-overview-content-grid">
          
          {/* STATS AREA */}
          <motion.div 
            className="ind-overview-stats"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {overview.stats && overview.stats.map((stat, idx) => (
              <motion.div 
                key={stat.label} 
                className="ind-stat-card glass"
                variants={itemVariants}
              >
                <div className="ind-stat-glow"></div>
                <span className="ind-stat-value text-gradient">{stat.value}</span>
                <span className="ind-stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* BULLETS AREA */}
          <motion.div 
            className="ind-overview-bullets glass"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="ind-bullets-title">Key Deployment Targets</h3>
            <ul className="ind-bullets-list">
              {overview.bulletPoints && overview.bulletPoints.map((point) => (
                <li key={point} className="ind-bullet-item">
                  <div className="ind-bullet-icon-box">
                    <CheckCircle2 className="ind-bullet-icon" size={18} />
                  </div>
                  <span className="ind-bullet-text">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default IndustryOverview;
