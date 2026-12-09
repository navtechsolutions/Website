import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Database, Award, Radio, Clock, Bell, Smartphone, ShieldCheck } from 'lucide-react';
import './IndustryApp.css';

const IndustryApp = ({ mobileApp, title }) => {
  if (!mobileApp) return null;

  // Icon selector helper
  const getIcon = (name) => {
    switch (name) {
      case 'Zap': return <Zap size={20} />;
      case 'Database': return <Database size={20} />;
      case 'Award': return <Award size={20} />;
      case 'Radio': return <Radio size={20} />;
      case 'Clock': return <Clock size={20} />;
      case 'Bell': return <Bell size={20} />;
      default: return <Smartphone size={20} />;
    }
  };

  return (
    <section className="ind-app-section">
      <div className="container ind-app-container">
        
        {/* LEFT COLUMN: Features & Copy */}
        <motion.div 
          className="ind-app-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="ind-section-tag">Mobile Platforms</span>
          <h2 className="ind-app-title">{mobileApp.title}</h2>
          <span className="ind-app-subtitle">{mobileApp.subtitle}</span>
          <p className="ind-app-desc">
            {mobileApp.description}
          </p>

          <div className="ind-app-feature-list">
            {mobileApp.features && mobileApp.features.map((feat) => (
              <div key={feat.title} className="ind-app-feature-card glass">
                <div className="ind-app-feat-icon-box">
                  {getIcon(feat.iconName)}
                </div>
                <div className="ind-app-feat-details">
                  <h4>{feat.title}</h4>
                  <p>{feat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN: CSS-based Interactive Smartphone Mockups */}
        <div className="ind-app-visuals">
          <div className="app-glow-bubble"></div>
          
          <motion.div 
            className="phone-mockup-wrapper"
            initial={{ opacity: 0, y: 50, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Primary Phone Mockup */}
            <div className="phone-device primary-phone">
              <div className="phone-notch"></div>
              
              {/* Phone Content Interface */}
              <div className="phone-screen">
                <div className="app-header">
                  <span className="app-logo">NavTech</span>
                  <div className="connection-status">
                    <span className="pulse-green-dot"></span>
                    <span className="status-label">Live</span>
                  </div>
                </div>

                <div className="app-body">
                  {/* Dynamic Alert Banner */}
                  <div className="app-notification-card">
                    <Bell className="notif-bell" size={14} />
                    <div className="notif-text">
                      <strong>Speed Alert</strong>
                      <span>Vehicle TM-104 crossed 80 km/h</span>
                    </div>
                  </div>

                  {/* Telemetry Vector Widget */}
                  <div className="app-telemetry-widget">
                    <div className="widget-header">
                      <span>Vehicle Status</span>
                      <span className="widget-tag">TM-88+ 4G</span>
                    </div>
                    <div className="widget-speed">
                      <span className="speed-number">72</span>
                      <span className="speed-unit">km/h</span>
                    </div>
                    <div className="widget-metrics">
                      <div className="metric">
                        <span className="m-val">94%</span>
                        <span className="m-lbl">Ignition</span>
                      </div>
                      <div className="metric">
                        <span className="m-val">4.2v</span>
                        <span className="m-lbl">Battery</span>
                      </div>
                      <div className="metric">
                        <span className="m-val">12</span>
                        <span className="m-lbl">GPS Sats</span>
                      </div>
                    </div>
                  </div>

                  {/* Map Trace Simulation */}
                  <div className="app-map-simulation">
                    <div className="map-grid-pattern"></div>
                    <div className="map-route-line"></div>
                    <div className="map-vehicle-pointer">
                      <span className="pointer-ring"></span>
                    </div>
                    <span className="coordinates-overlay">19.0760° N, 72.8777° E</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Floating Phone Mockup for visual depth */}
            <div className="phone-device secondary-phone">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <div className="app-header">
                  <span className="app-logo">Log</span>
                </div>
                <div className="app-body logs-body">
                  <span className="body-label">Active Sensors</span>
                  <div className="sensor-chip green">
                    <ShieldCheck size={12} />
                    <span>GPS Lock Active</span>
                  </div>
                  <div className="sensor-chip blue">
                    <Radio size={12} />
                    <span>MQTT Connected</span>
                  </div>
                  <div className="mini-chart">
                    <div className="chart-bar" style={{ height: '40%' }}></div>
                    <div className="chart-bar" style={{ height: '60%' }}></div>
                    <div className="chart-bar" style={{ height: '55%' }}></div>
                    <div className="chart-bar" style={{ height: '80%' }}></div>
                    <div className="chart-bar" style={{ height: '95%' }}></div>
                  </div>
                  <span className="chart-label">Frequency (Hz)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default IndustryApp;
