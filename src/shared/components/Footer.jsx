// ==========================================
// Footer Section
// NavTech Solutions Enterprise Footer
// ==========================================

import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone, Mail, Award, Shield, Cpu, ArrowUpRight, CheckCircle2
} from 'lucide-react';
import { products } from '../../modules/products/data/products';
import './Footer.css';

const Footer = () => {
  // Smooth scroll to anchor helper
  const handleAnchorClick = (e, targetId) => {
    if (targetId.startsWith('#')) {
      const element = document.getElementById(targetId.substring(1));
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-futuristic">
      {/* 🔮 Background Cinematic Lighting Overlay */}
      <div className="footer-glows">
        <div className="footer-glow-cyan"></div>
        <div className="footer-glow-purple"></div>
      </div>

      <div className="container footer-container">

        {/* ==========================================
        // Main Columns Grid (5-Column Balanced Layout)
        // ========================================== */}
        <div className="footer-grid">

          {/* Column 1: Company Branding & Trust Badges */}
          <div className="footer-col branding-col">
            <div className="footer-logo-wrapper">
              {/* ==========================================
              // NavTech Logo Asset
              // Replace here:
              // /public/images/logo/navtech-logo.png
              // ========================================== */}
              <img
                src="/images/logos/navtech-logo.png"
                alt="NavTech Solutions Logo"
                className="footer-logo-img"
                loading="lazy"
              />
            </div>

            <p className="branding-text">
              Delivering intelligent L1/L5 GPS telemetry, AIS 140 certified hardware, and real-time fleet analytics infrastructure for modern global enterprises.
            </p>

            {/* Futuristic Trust & Certification Badge */}
            <div className="trust-badge glass">
              <Award size={16} className="badge-glow-icon" />
              <div className="badge-info">
                <span className="badge-title">AIS 140 CERTIFIED</span>
                <span className="badge-subtitle">ARAI Approved Telematics</span>
              </div>
            </div>

            <div className="trust-badge glass patent-badge">
              <Shield size={16} className="badge-glow-icon-green" />
              <div className="badge-info">
                <span className="badge-title">PATENTED HARDWARE</span>
                <span className="badge-subtitle">Intellectual Property India</span>
              </div>
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div className="footer-col links-col">
            <h4 className="col-title">
              <span>Useful Links</span>
              <span className="col-title-bar"></span>
            </h4>
            <ul className="footer-links-list">
              <li>
                <Link to="/" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Home</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">About Us</span>
                </Link>
              </li>
              <li>
                <Link to="/blog" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Blog</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Contact Us</span>
                </Link>
              </li>
              <li>
                <Link to="/career" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Careers</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Privacy Policy</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Industries Showcase */}
          <div className="footer-col links-col">
            <h4 className="col-title">
              <span>Industries</span>
              <span className="col-title-bar"></span>
            </h4>
            <ul className="footer-links-list">
              <li>
                <Link to="/industries/logistics" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Logistics</span>
                </Link>
              </li>
              <li>
                <Link to="/industries/construction" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Construction</span>
                </Link>
              </li>
              <li>
                <Link to="/industries/agriculture" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Agriculture</span>
                </Link>
              </li>
              <li>
                <Link to="/industries/school-bus" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Education</span>
                </Link>
              </li>
              <li>
                <Link to="/industries/waste-management" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Waste & Recycling</span>
                </Link>
              </li>
              <li>
                <Link to="/industries/public-transport" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Public Transport</span>
                </Link>
              </li>
              <li>
                <Link to="/industries/oil-gas" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Tankers</span>
                </Link>
              </li>
              <li>
                <Link to="/industries/mining" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Dumpers</span>
                </Link>
              </li>
              <li>
                <Link to="/industries/healthcare" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">HealthCare</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Telematics Products */}
          <div className="footer-col links-col">
            <h4 className="col-title">
              <span>Products</span>
              <span className="col-title-bar"></span>
            </h4>
            <ul className="footer-links-list">
              {products
                .filter((prod) =>
                  prod.slug !== 'tm100-4g' &&
                  prod.slug !== 'mdvr-ai' &&
                  prod.slug !== 'can-obd' &&
                  prod.slug !== 'temperature-sensor' &&
                  prod.slug !== 'fuel-sensor' &&
                  prod.slug !== 'panic-button' &&
                  prod.slug !== 'navtech-fms'
                )
                .map((prod) => (
                  <li key={prod.id}>
                    <Link to={`/products/${prod.slug}`} className="footer-link">
                      <span className="link-arrow"></span>
                      <span className="link-text">{prod.name}</span>
                    </Link>
                  </li>
                ))}
              <li>
                <Link to="/products/navtech-fms" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Fleet Management System</span>
                </Link>
              </li>
              <li>
                <Link to="/products/fuel-sensor" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Fuel Sensor</span>
                </Link>
              </li>
              <li>
                <Link to="/products/panic-button" className="footer-link">
                  <span className="link-arrow"></span>
                  <span className="link-text">Panic Button</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Let's Talk Section */}
          <div className="footer-col contact-col">
            <h4 className="col-title">
              <span>Let's Talk</span>
              <span className="col-title-bar"></span>
            </h4>

            <div className="contact-items-stack">

              {/* Sales Callcard */}
              <div className="contact-card glass">
                <div className="contact-icon-wrapper cyan-glow">
                  <Phone size={14} />
                </div>
                <div className="contact-info-block">
                  <span className="contact-label">For Sales & Dealership</span>
                  <a href="tel:+919930005589" className="contact-value">+91-9930005589</a>
                </div>
              </div>

              {/* Support Callcard */}
              <div className="contact-card glass">
                <div className="contact-icon-wrapper purple-glow">
                  <Phone size={14} />
                </div>
                <div className="contact-info-block">
                  <span className="contact-label">Customer Support</span>
                  <a href="tel:+918452039678" className="contact-value">+91-8452039678</a>
                </div>
              </div>

              {/* VLT Helpline Callcard */}
              <div className="contact-card glass">
                <div className="contact-icon-wrapper amber-glow">
                  <Phone size={14} />
                </div>
                <div className="contact-info-block">
                  <span className="contact-label">Helpline</span>
                  <a href="tel:+919321282310" className="contact-value">+91-9321282310</a>
                </div>
              </div>

              {/* Email Address */}
              <div className="contact-card glass">
                <div className="contact-icon-wrapper green-glow">
                  <Mail size={14} />
                </div>
                <div className="contact-info-block">
                  <span className="contact-label">Mail us at</span>
                  <a href="mailto:info@navtec.in" className="contact-value">info@navtec.in</a>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 🗺️ Interactive Bottom Border / Neon Line Divider */}
        <div className="footer-neon-divider"></div>

        {/* ==========================================
        // Sub-Footer: Copyright and Social Actions
        // ========================================== */}
        <div className="sub-footer-wrapper">

          <div className="copyright-block">
            <span>© {currentYear} NavTech Solutions All rights reserved.</span>
            <span className="separator-dot"></span>
            <Link to="/contact" className="sub-footer-link">Terms of Service</Link>
            <span className="separator-dot"></span>
            <span className="regulatory-text">AIS-140 Certified Seller</span>
          </div>

          {/* Social Links Panel */}
          <div className="social-links-panel">
            <span className="social-label-text">Follow us on</span>

            <div className="social-icons-row">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn facebook-btn" aria-label="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                <span className="social-glow-layer"></span>
              </a>

              <a href="https://www.instagram.com/navtechsolutions_?bqrl=MWJ6N3ppNzk5MTI1dA==" target="_blank" rel="noopener noreferrer" className="social-icon-btn instagram-btn" aria-label="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                <span className="social-glow-layer"></span>
              </a>

              <a href="https://linkedin.com/company/navtec-solutions" target="_blank" rel="noopener noreferrer" className="social-icon-btn linkedin-btn" aria-label="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                <span className="social-glow-layer"></span>
              </a>

              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn youtube-btn" aria-label="YouTube">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></svg>
                <span className="social-glow-layer"></span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
