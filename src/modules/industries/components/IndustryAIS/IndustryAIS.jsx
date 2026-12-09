import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Radio, Cpu, Sliders, Settings } from 'lucide-react';
import './IndustryAIS.css';

const IndustryAIS = ({ title }) => {
  // Animation configurations
  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const leftFeatures = [
    {
      title: "AIS 140 Certification",
      description: "Ensuring top-notch quality and official regulatory compliance.",
      icon: <ShieldCheck size={20} />
    },
    {
      title: "Patented Product",
      description: "Only Indian company granted a patent by the Government of India.",
      icon: <Award size={20} />
    },
    {
      title: "2G & 4G Network Connectivity",
      description: "Reliable, high-speed network coverage across various geographical regions.",
      icon: <Radio size={20} />
    }
  ];

  const rightFeatures = [
    {
      title: "eSIM Support",
      description: "Seamless connectivity with embedded carrier profile SIM technology.",
      icon: <Cpu size={20} />
    },
    {
      title: "CAN OBD Available",
      description: "Direct access to real-time engine diagnostics and performance parameters.",
      icon: <Sliders size={20} />
    },
    {
      title: "Auto-grade Components",
      description: "Built using industrial automotive components to guarantee long-lasting durability.",
      icon: <Settings size={20} />
    }
  ];

  return (
    <section className="ind-ais-section">
      <div className="container ind-ais-container">
        
        {/* Header Block */}
        <motion.div 
          className="ind-ais-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="ind-section-tag">AIS140 Telematics Hardware</span>
          <h2 className="ind-ais-title">
            Get All These Unique Features Inbuilt With <br />
            <span className="text-gradient">Our Advanced AIS140 Certified Devices</span>
          </h2>
          <p className="ind-ais-subtitle">
            Experience seamless integration and enhanced functionality with our most advanced AIS140 certified devices, which come equipped with a range of inbuilt features designed to optimize performance and ensure compliance.
          </p>
        </motion.div>

        {/* 3-Column Layout: Left Features, Center Image, Right Features */}
        <div className="ind-ais-showcase-grid">
          
          {/* LEFT COLUMN: Hardware Features */}
          <motion.div 
            className="ais-features-col left-col"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {leftFeatures.map((feat) => (
              <motion.div 
                key={feat.title} 
                className="ais-feature-item-box left-align"
                variants={fadeUp}
              >
                <div className="ais-feat-icon-circle">
                  {feat.icon}
                </div>
                <div className="ais-feat-info">
                  <h4>{feat.title}</h4>
                  <p>{feat.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CENTER COLUMN: Central Product Graphic */}
          <motion.div 
            className="ais-product-visual-col"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Soft Ambient Shadow & Glow behind device */}
            <div className="ais-device-radial-glow"></div>
            
            {/* Visual Radar Rings */}
            <div className="ais-radar-ring outer"></div>
            <div className="ais-radar-ring inner"></div>

            <div className="ais-device-image-frame">
              {/* ===== GPS DEVICE IMAGE ===== */}
              {/* Central GPS Tracking device illustration. Filename is TS101Basic 4G.png placed by user. */}
              <img 
                src="/images/products/TS101Basic 4G.png" 
                alt="NavTech AIS140 Certified GPS Hardware Device" 
                className="ais-hardware-unit-img"
                loading="lazy"
              />
              {/* ============================= */}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Hardware Features */}
          <motion.div 
            className="ais-features-col right-col"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {rightFeatures.map((feat) => (
              <motion.div 
                key={feat.title} 
                className="ais-feature-item-box right-align"
                variants={fadeUp}
              >
                <div className="ais-feat-icon-circle">
                  {feat.icon}
                </div>
                <div className="ais-feat-info">
                  <h4>{feat.title}</h4>
                  <p>{feat.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default IndustryAIS;
