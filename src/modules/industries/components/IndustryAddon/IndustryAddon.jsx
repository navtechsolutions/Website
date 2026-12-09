import React from 'react';
import { motion } from 'framer-motion';
import { 
  Fuel, Thermometer, Video, ShieldAlert, Users, 
  ToggleRight, Lock, Cpu, Clock, Key, CreditCard, 
  Radio, Volume2, Shield, Calendar, Navigation, 
  Home, Activity, Sliders, AlertTriangle, MessageSquare,
  Wrench, EyeOff, AlertOctagon, Mic, QrCode, Tv, Clipboard, CheckCircle, Map, List, Camera, Weight
} from 'lucide-react';
import './IndustryAddon.css';

const IndustryAddon = ({ addons, title }) => {
  if (!addons || addons.length === 0) return null;

  // Icon mapping helper
  const getIcon = (name) => {
    const iconMap = {
      Fuel, Thermometer, Video, ShieldAlert, Users, 
      ToggleRight, Lock, Cpu, Clock, Key, CreditCard, 
      Radio, Volume2, Shield, Calendar, Navigation, 
      Home, Activity, Sliders, AlertTriangle, MessageSquare,
      Wrench, EyeOff, AlertOctagon, Mic, QrCode, Tv, Clipboard, CheckCircle, Map, List, Camera, Weight
    };
    const IconComponent = iconMap[name];
    return IconComponent ? <IconComponent size={24} /> : <Cpu size={24} />;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section className="ind-addon-section">
      <div className="container ind-addon-container">
        
        {/* Header Title */}
        <div className="ind-addon-header">
          <span className="ind-section-tag">Integrations</span>
          <h2 className="ind-addon-title">
            Hardware Add-Ons & <span className="text-gradient">Sensors</span>
          </h2>
          <p className="ind-addon-subtitle">
            Expand the core capabilities of NavTech Solutions telemetry devices by plugging in specialized vehicle sensors built to secure specific {title.toLowerCase()} operations.
          </p>
        </div>

        {/* 3-Column Responsive Grid */}
        <motion.div 
          className="ind-addon-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {addons.map((addon, idx) => (
            <motion.div 
              key={addon.title} 
              className="ind-addon-card glass"
              variants={cardVariants}
            >
              {/* Card Top / Visual Showcase */}
              <div className="addon-visual">
                {/* Visual Glow */}
                <div className="addon-glow-point"></div>
                
                {/* ===== ADDON CARD IMAGE ===== */}
                {/* Replaceable hardware component preview. Replace 'addon.image' in industries.js data file to update. */}
                <img 
                  src={addon.image || '/images/industries/tanker.png'} 
                  alt={addon.title} 
                  className="addon-hardware-image"
                  loading="lazy"
                />
                {/* ============================= */}
              </div>

              {/* Card Bottom / Details */}
              <div className="addon-info">
                <div className="addon-icon-box">
                  {getIcon(addon.iconName)}
                </div>
                <h3 className="addon-card-title">{addon.title}</h3>
                <p className="addon-card-desc">{addon.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default IndustryAddon;
