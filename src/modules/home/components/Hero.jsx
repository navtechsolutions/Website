import React, { Suspense, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { ChevronRight } from 'lucide-react';
import ParticleNetwork from '../../../shared/components/ParticleNetwork';
import TelemetryCore from '../../../shared/components/TelemetryCore';
import './Hero.css';

const Hero = () => {
  // Track window resizing to responsively reposition the 3D core inside the single canvas
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Determine core placement: [X, Y, Z] units in R3F space
  const corePosition = windowWidth > 1024 ? [1.8, 0, 0] : [0, -1.2, 0];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <section className="hero-section">
      
      {/* 🔮 SINGLE WebGL CONTEXT CANVAS (Handles background particles and interactive core together) */}
      <div className="hero-canvas-container">
        <Canvas 
          camera={{ position: [0, 0, 5.5], fov: 55 }}
          dpr={[1, 1.5]} // Performance optimization: Cap pixel density for high-DPI screens
          performance={{ min: 0.5 }} // Enable automatic adaptive performance scaling
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} color="#0ea5e9" />
          <directionalLight position={[-5, -5, -5]} intensity={0.4} color="#10b981" />
          
          <Suspense fallback={null}>
            {/* Background ambient particle network */}
            <ParticleNetwork />
            
            {/* Main Interactive Telemetry Core */}
            <TelemetryCore position={corePosition} />
          </Suspense>
        </Canvas>
      </div>

      {/* Fade mask for smooth background blending */}
      <div className="hero-gradient-overlay"></div>

      {/* HTML Content Overlay (Overlayed on top of background WebGL Canvas) */}
      <div className="container hero-container">
        
        {/* Left Side: Copywriting & CTAs */}
        <motion.div 
          className="hero-content-left"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >

          {/* Cinematic Headline */}
          <motion.h1 className="hero-title" variants={fadeUp}>
             Empowering Global Tracking <br />
             With <span className="text-gradient">Intelligent Precision.</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p className="hero-subtitle" variants={fadeUp}>
            NavTech Solutions provides state-of-the-art telemetry, ultra-accurate GPS, and resilient software infrastructure designed for modern enterprise fleets.
          </motion.p>

          {/* Action Buttons */}
          <motion.div className="hero-actions" variants={fadeUp}>
            <Link to="/about" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
              Know More <ChevronRight size={18} />
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Side: Visual Placeholder to reserve grid layout space on Desktop */}
        <div className="hero-canvas-right">
          {/* Clicks pass directly through this grid cell to the Canvas background */}
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
