import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Compass, Award, Users, Cpu, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  // Scroll to top on page mount to ensure no weird pagination offset
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <main className="about-page">
      {/* Cinematic Glowing Background Gradients */}
      <div className="about-glows">
        <div className="about-glow-1"></div>
        <div className="about-glow-2"></div>
      </div>

      <div className="container about-container">
        
        {/* Navigation Breadcrumb / Back Link */}
        <motion.div 
          className="back-btn-container"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
        </motion.div>

        {/* Hero Section */}
        <motion.section 
          className="about-hero"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          <motion.h1 className="about-title" variants={itemVariants}>
            Architecting the <span className="text-gradient">Futuristic Layer</span> of Global Intelligence.
          </motion.h1>

          <motion.p className="about-subtitle" variants={itemVariants}>
            NavTech Solutions designs, builds, and deploys high-fidelity telemetry hardware and sub-meter GPS infrastructure for the world's most demanding enterprises.
          </motion.p>
        </motion.section>

        {/* Grid Stats / Highlights */}
        <motion.section 
          className="about-stats-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="stat-card glass" variants={itemVariants}>
            <span className="stat-number text-gradient">99.99%</span>
            <span className="stat-label">Telemetry Uptime</span>
          </motion.div>
          <motion.div className="stat-card glass" variants={itemVariants}>
            <span className="stat-number text-gradient">&lt;1.0m</span>
            <span className="stat-label">GPS Spatial Accuracy</span>
          </motion.div>
          <motion.div className="stat-card glass" variants={itemVariants}>
            <span className="stat-number text-gradient">500M+</span>
            <span className="stat-label">Data Points Processed Daily</span>
          </motion.div>
          <motion.div className="stat-card glass" variants={itemVariants}>
            <span className="stat-number text-gradient">24/7</span>
            <span className="stat-label">Active Threat Monitoring</span>
          </motion.div>
        </motion.section>

        {/* Mission and Vision Bento */}
        <motion.section 
          className="about-bento"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Card 1: Our Mission (Wide) */}
          <motion.div className="bento-card card-wide glass" variants={itemVariants}>
            <div className="card-icon-wrapper cyan-glow">
              <Target size={24} />
            </div>
            <h3>Our Mission</h3>
            <p>
              To deliver absolute telemetry precision. We enable organizations to command, monitor, and optimize their complex physical fleets and remote assets through highly robust IoT infrastructure and bulletproof software layers.
            </p>
          </motion.div>

          {/* Card 2: Core Technology */}
          <motion.div className="bento-card glass" variants={itemVariants}>
            <div className="card-icon-wrapper emerald-glow">
              <Cpu size={24} />
            </div>
            <h3>Next-Gen Tech</h3>
            <p>
              Harnessing multi-frequency L1/L5 GNSS modules, advanced sensor fusion algorithms, and low-latency edge computing to solve tracking constraints instantly.
            </p>
          </motion.div>

          {/* Card 3: Our Vision */}
          <motion.div className="bento-card glass" variants={itemVariants}>
            <div className="card-icon-wrapper violet-glow">
              <Compass size={24} />
            </div>
            <h3>Our Vision</h3>
            <p>
              To build a seamless, fully-connected physical network where every asset streams its real-time telemetry securely to a centralized enterprise intelligence system.
            </p>
          </motion.div>

          {/* Card 4: Security Priority (Wide) */}
          <motion.div className="bento-card card-wide glass" variants={itemVariants}>
            <div className="card-icon-wrapper amber-glow">
              <Shield size={24} />
            </div>
            <h3>Military-Grade Cybersecurity</h3>
            <p>
              We treat telemetry data with zero-trust validation. Every packet flowing from our Trackmaster hardware through the NavTech Cloud is protected using state-of-the-art end-to-end hardware encryption keys and strict device access tokens.
            </p>
          </motion.div>
        </motion.section>

        {/* Team & Integrity Statement */}
        <motion.section 
          className="about-integrity glass"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="integrity-header">
            <Award className="integrity-icon" size={32} />
            <h2>Built on Technical Excellence</h2>
          </div>
          <p>
            At NavTech, we hold ourselves to rigorous standards of quality. From soldering specialized micro-components in our IoT modules to deploying auto-scaling Kubernetes nodes on the cloud, we obsess over every frame, packet, and byte. That is why enterprise fleets across transport, waste management, agriculture, and emergency services trust NavTech for mission-critical operations.
          </p>
        </motion.section>

      </div>
    </main>
  );
};

export default About;
