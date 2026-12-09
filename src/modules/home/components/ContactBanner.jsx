// ============================================================================
// NavTech Solutions — Contact Us Banner Component
// Wide banner with road/fleet background, dark overlay, heading and CTA.
// ============================================================================

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import './ContactBanner.css';

const ContactBanner = () => {
  return (
    <section className="contact-banner-section" id="contact-cta">
      <div className="container">
        <div className="contact-banner-card">
          {/* Background image layer */}
          <div className="banner-bg-image"></div>
          {/* Dark overlay for text readability */}
          <div className="banner-overlay"></div>

          {/* Content */}
          <div className="banner-content">
            <div className="banner-left">
              <span className="banner-eyebrow">Get In Touch</span>
              <h2 className="banner-heading">
                Ready to Upgrade Your Fleet Intelligence?
              </h2>
              <p className="banner-subtext">
                Talk to our telematics experts and discover the right AIS 140 certified GPS solution
                for your fleet — customised for your industry, budget and scale.
              </p>
            </div>

            <div className="banner-right">
              <Link to="/contact" className="banner-cta-primary">
                Contact Us <ArrowRight size={18} />
              </Link>
              <a href="tel:+918452039678" className="banner-cta-secondary">
                <Phone size={16} />
                +91 8452039678
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactBanner;
