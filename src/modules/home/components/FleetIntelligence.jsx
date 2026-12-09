// ============================================================================
// NavTech Solutions — Fleet Command & Intelligence Component
// Displays dashboard showcase mockup + business analytics telemetry info.
// ============================================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Compass, ShieldCheck, Cpu, BarChart3, ArrowUpRight } from 'lucide-react';
import './FleetIntelligence.css';

// ============================================================================
// ASSET REGISTER & DOCUMENTATION COMMENTS
//
// 1. Fleet Dashboard Showcase Mockup
//    Replace image here:
//    /public/images/dashboard-showcase.png
//
//    Recommended format:
//    16:9 WebP or high-fidelity PNG
//    Recommended dimensions:
//    1400x900px or larger
//    Under 400KB compressed
//
//    Used in:
//    Home Page → Fleet Command Section (Left Column)
// ============================================================================

const FleetIntelligence = () => {
  
  // Framer Motion reveal variants for scroll trigger
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const handleLearnMoreClick = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    // ==========================================
    // Fleet Analytics Section Wrapper
    // ==========================================
    <section className="fleet-command-section">
      
      {/* Cinematic Cyber Grid Background */}
      <div className="fleet-grid-overlay">
        <div className="telemetry-grid"></div>
        <div className="bloom-glow bloom-blue"></div>
        <div className="bloom-glow bloom-emerald"></div>
      </div>

      <div className="container fleet-grid-container">
        
        {/* ==========================================
            LEFT COLUMN: Dashboard Device Showcase
            ========================================== */}
        <motion.div 
          className="fleet-showcase-left"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="device-mockup-wrapper">
            {/* Glossy Bevel Border Overlay */}
            <div className="glass-bevel-frame"></div>
            
            {/* Showcase Image */}
            <img 
              src="/images/software/dashboard-showcase.png" 
              alt="NavTech Enterprise Fleet Intelligence Command Dashboard showing real-time GPS tracking and sensor diagnostics" 
              className="showcase-img"
              loading="lazy"
            />
            
            {/* Holographic light accents */}
            <div className="hologram-line"></div>
            <div className="hologram-ping-1"></div>
            <div className="hologram-ping-2"></div>
          </div>
        </motion.div>

        {/* ==========================================
            RIGHT COLUMN: Telematics Value Proposition
            ========================================== */}
        <motion.div 
          className="fleet-info-right"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: {
              transition: { staggerChildren: 0.12 }
            }
          }}
        >
          {/* Tagline Badge */}
          <motion.div className="fleet-badge" variants={fadeUpVariants}>
            <Cpu className="badge-icon" size={13} />
            <span>NavTech Command Platform</span>
          </motion.div>

          {/* Heading */}
          <motion.h2 className="fleet-title" variants={fadeUpVariants}>
            Track, Analyze & Command <br />
            Your Fleet in <span className="text-gradient">Real-Time.</span>
          </motion.h2>

          {/* Core Body Content */}
          <motion.p className="fleet-description" variants={fadeUpVariants}>
            NavTech Solutions provides high-fidelity, military-grade GPS telemetry and cloud-native software layers that transform raw vehicle statistics into actionable operational intelligence. Simplify dispatch, prevent anomalies, and drive maximum bottom-line efficiency.
          </motion.p>

          {/* 2x2 Feature Diagnostics Grid */}
          <motion.div className="diagnostics-grid" variants={fadeUpVariants}>
            
            <div className="diag-item">
              <div className="diag-icon-box blue-theme">
                <Compass size={18} />
              </div>
              <div className="diag-text">
                <h4>Sub-Meter GPS Intelligence</h4>
                <p>Advanced GNSS tracking offering real-time coordinates with sub-meter spatial accuracy.</p>
              </div>
            </div>

            <div className="diag-item">
              <div className="diag-icon-box emerald-theme">
                <ShieldCheck size={18} />
              </div>
              <div className="diag-text">
                <h4>AIS 140 Certified Systems</h4>
                <p>Fully compliant tracking hardware engineered to meet strict international transit guidelines.</p>
              </div>
            </div>

            <div className="diag-item">
              <div className="diag-icon-box purple-theme">
                <Cpu size={18} />
              </div>
              <div className="diag-text">
                <h4>Advanced Edge Diagnostics</h4>
                <p>Continuous fuel tracking, real-time load diagnostics, and rollover prevention sensors.</p>
              </div>
            </div>

            <div className="diag-item">
              <div className="diag-icon-box amber-theme">
                <BarChart3 size={18} />
              </div>
              <div className="diag-text">
                <h4>Predictive Fleet Analytics</h4>
                <p>Automated engine diagnostics, idling alerts, and smart route optimization algorithms.</p>
              </div>
            </div>

          </motion.div>

          
          

        </motion.div>

      </div>
    </section>
  );
};

export default FleetIntelligence;
