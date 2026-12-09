// ============================================================================
// NavTech Solutions — Industry Solutions Showcase Component
// Full-width auto-moving horizontal carousel with seamless infinite loop.
// Pauses on hover, resumes from current position on mouse leave.
// ============================================================================

import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Truck, HardHat, Sprout, GraduationCap, Trash2,
  Bus, Droplet, Heart, Box,
  ChevronRight
} from 'lucide-react';
import './IndustrySolutions.css';

// Helper to map homepage card IDs to dynamic 15-industry slugs
const getSlugById = (id) => {
  switch (id) {
    case 'education': return 'school-bus';
    case 'waste':     return 'waste-management';
    case 'forklift':  return 'public-transport';
    case 'tanker':    return 'oil-gas';
    case 'dumper':    return 'mining';
    case 'delivery':  return 'healthcare';
    default:          return id;
  }
};

const industriesData = [
  {
    id: 'logistics',
    title: 'Logistics',
    subtitle: 'Supply Chain & Freight Telematics',
    description: 'Optimize routing, transit integrity, and cross-docking dispatch using advanced temperature monitoring and active fuel logs.',
    icon: Box,
    filename: 'TRANSPARENT_LOGISTICS_TRUCK.png',
    accentColor: '#1e40af',
    callouts: [
      { text: 'Sub-Meter GPS', top: '15%', left: '15%' },
      { text: 'Fuel Sensor', bottom: '20%', right: '12%' },
      { text: 'Geofence Active', top: '25%', right: '15%' },
    ]
  },
  {
    id: 'construction',
    title: 'Construction',
    subtitle: 'Machinery & Heavy Equipment Log',
    description: 'Protect valuable assets on-site. Track working hours, engine loading diagnostics, hydraulic pressures, and geofence active zones.',
    icon: HardHat,
    filename: 'Excavator-Transparent-Images.png',
    accentColor: '#d97706',
    callouts: [
      { text: 'Engine Load', top: '12%', left: '25%' },
      { text: 'Ignition Log', bottom: '22%', left: '18%' },
      { text: 'Hydraulic Gauge', top: '30%', right: '12%' },
    ]
  },
  {
    id: 'agriculture',
    title: 'Agriculture',
    subtitle: 'Precision Farming & Harvesting',
    description: 'Enhance harvesting efficiency with field area analytics, moisture sensors, and automated autosteer navigation telematics.',
    icon: Sprout,
    filename: 'harvestor.png',
    accentColor: '#16a34a',
    callouts: [
      { text: 'Autopilot GNSS', top: '15%', left: '20%' },
      { text: 'Moisture Scale', bottom: '25%', left: '15%' },
      { text: 'Yield Analytics', top: '22%', right: '18%' },
    ]
  },
  {
    id: 'education',
    title: 'School Bus',
    subtitle: 'Safe Transit & RFID Logistics',
    description: 'Ensure student transit security using live speed telemetry, automated route deviance alarms, and passenger RFID tracking.',
    icon: GraduationCap,
    filename: 'school_bus.png',
    accentColor: '#7c3aed',
    callouts: [
      { text: 'Student RFID', top: '20%', left: '28%' },
      { text: 'Panic Emergency', bottom: '15%', left: '10%' },
      { text: 'Speed Tracking', top: '12%', right: '15%' },
    ]
  },
  {
    id: 'waste',
    title: 'Waste Management',
    subtitle: 'Municipal Collection Routing',
    description: 'Optimize collection frequency using vehicle payload scales, smart bin RFID scans, and lifter hydraulic sensor diagnostics.',
    icon: Trash2,
    filename: 'garbage.png',
    accentColor: '#0891b2',
    callouts: [
      { text: 'Bin RFID Lift', top: '18%', left: '15%' },
      { text: 'Payload Weight', bottom: '20%', left: '25%' },
      { text: 'Route Completion', bottom: '15%', right: '12%' },
    ]
  },
  {
    id: 'forklift',
    title: 'Public Transport',
    subtitle: 'Live Tracking & Passenger Safety',
    description: 'Ensure passenger security using live speed telemetry, automated route deviation alarms, and passenger RFID tracking.',
    icon: Bus,
    filename: 'msrtc.png',
    accentColor: '#1e40af',
    callouts: [
      { text: 'Impact Sensor', top: '22%', left: '10%' },
      { text: 'Speed Governance', bottom: '25%', right: '15%' },
      { text: 'Battery Health', top: '12%', right: '22%' },
    ]
  },
  {
    id: 'tanker',
    title: 'Tanker & Hazmat',
    subtitle: 'High-Sec Valve Closed Telemetry',
    description: 'Ensure extreme security for liquid cargo using electronic valve lock status, pressure gauges, and dynamic geo-routing.',
    icon: Droplet,
    filename: 'tanker.png',
    accentColor: '#7c3aed',
    callouts: [
      { text: 'Valve Closure', top: '12%', left: '20%' },
      { text: 'Pressure Gauge', bottom: '25%', left: '15%' },
      { text: 'Intrusion Alert', bottom: '15%', right: '30%' },
    ]
  },
  {
    id: 'dumper',
    title: 'Dumper & Mining',
    subtitle: 'Off-Road Axle Load Diagnostics',
    description: 'Protect off-road dumpers against rollover incidents with digital chassis tilt analytics and axle payload diagnostics.',
    icon: Truck,
    filename: 'dumper.png',
    accentColor: '#d97706',
    callouts: [
      { text: 'Bed Lock Sensor', top: '15%', left: '28%' },
      { text: 'Tilt Diagnostics', bottom: '12%', left: '12%' },
      { text: 'Anti-Rollover', bottom: '28%', right: '18%' },
    ]
  },
  {
    id: 'delivery',
    title: 'Health Care',
    subtitle: 'Fleet Tracking & Patient Safety',
    description: 'Fleet tracking for ambulances, patient temperature monitoring and medical transport.',
    icon: Heart,
    filename: 'ambulance.png',
    accentColor: '#dc2626',
    callouts: [
      { text: 'Door Contacts', top: '18%', left: '15%' },
      { text: 'Multi-Stop GPS', top: '28%', right: '20%' },
      { text: 'Idle Alerts', bottom: '15%', right: '30%' },
    ]
  }
];

// Duplicate for seamless infinite scroll
const carouselItems = [...industriesData, ...industriesData];

const IndustrySolutions = () => {
  const trackRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const handleMouseEnterWrapper = () => {
    setIsPaused(true);
    if (trackRef.current) {
      trackRef.current.style.animationPlayState = 'paused';
    }
  };

  const handleMouseLeaveWrapper = () => {
    setIsPaused(false);
    if (trackRef.current) {
      trackRef.current.style.animationPlayState = 'running';
    }
  };

  return (
    <section className="industry-solutions-section" id="industries-showcase">
      {/* Light decorative background */}
      <div className="ind-bg-decoration">
        <div className="ind-bg-blob-1"></div>
        <div className="ind-bg-blob-2"></div>
      </div>

      {/* Section header — fixed above carousel */}
      <div className="container">
        <div className="ind-header-block">
          <span className="section-label-badge">
            Industry Solutions
          </span>
          <h2 className="ind-section-title">
            Tailored Telematics for <span className="text-gradient">Every Industry</span>
          </h2>
          <p className="ind-section-subtitle">
            NavTech Solutions designs pre-configured, AIS 140 certified tracking telemetry ecosystems
            built specifically to secure operations and optimize yield across global industries.
          </p>
        </div>
      </div>

      {/* Full-width carousel wrapper */}
      <div
        className="ind-carousel-viewport"
        onMouseEnter={handleMouseEnterWrapper}
        onMouseLeave={handleMouseLeaveWrapper}
      >
        <div className="ind-carousel-track" ref={trackRef}>
          {carouselItems.map((ind, index) => {
            const Icon = ind.icon;
            const isHovered = hoveredCard === index;

            return (
              <Link
                to={`/industries/${getSlugById(ind.id)}`}
                key={`${ind.id}-${index}`}
                className={`ind-carousel-card ${isHovered ? 'hovered' : ''}`}
                style={{ '--accent': ind.accentColor, textDecoration: 'none' }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Vehicle image area */}
                <div className="ind-card-image-area">
                  {/* Callout tags */}
                  {ind.callouts.map((c, ci) => (
                    <div
                      key={ci}
                      className={`ind-callout-tag ${isHovered ? 'active' : ''}`}
                      style={{
                        top: c.top,
                        bottom: c.bottom,
                        left: c.left,
                        right: c.right,
                        transitionDelay: `${ci * 60}ms`
                      }}
                    >
                      <span className="ind-callout-dot" style={{ background: ind.accentColor }}></span>
                      <span className="ind-callout-text">{c.text}</span>
                    </div>
                  ))}

                  {/* Vehicle image */}
                  <img
                    src={encodeURI(`/images/industries/${ind.filename}`)}
                    alt={ind.title}
                    className="ind-vehicle-img"
                    loading="lazy"
                    draggable={false}
                  />
                </div>

                {/* Card info */}
                <div className="ind-card-info-block">
                  <div className="ind-card-icon-row">
                    <div className="ind-icon-wrap" style={{ background: `${ind.accentColor}14`, borderColor: `${ind.accentColor}30`, color: ind.accentColor }}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <h3 className="ind-card-title">{ind.title}</h3>
                      <span className="ind-card-subtitle">{ind.subtitle}</span>
                    </div>
                  </div>
                  <p className="ind-card-desc">{ind.description}</p>
                  <div className="ind-card-cta">
                    <span>Explore Solution</span>
                    <ChevronRight size={14} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Fade edge masks */}
      <div className="ind-fade-left"></div>
      <div className="ind-fade-right"></div>
    </section>
  );
};

export default IndustrySolutions;
