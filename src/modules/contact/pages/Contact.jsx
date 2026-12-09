// ============================================================================
// NavTech Solutions — Enterprise Contact Center Component
// Handles customer enquiries, interactive maps, and secure email submission.
// Coordinates: 19.220670243866834, 73.13125268024118
// ============================================================================

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, Mail, MapPin, Building2, Clock, Send, 
  CheckCircle2, AlertCircle, Loader2, Compass 
} from 'lucide-react';
import './Contact.css';

const Contact = () => {
  // Form State Definitions
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  // UX State Controllers
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  // Input Field Focus Tracking (For premium micro-glow effects)
  const [focusedField, setFocusedField] = useState(null);

  // Mapped Contact Information (sales number matching updated footer)
  const contactInfoCards = [
    {
      title: "For Sales & Dealership",
      value: "+91 9930005589",
      href: "tel:+919930005589",
      description: "Enterprise enquiries & dealer pricing",
      icon: Building2,
      glowClass: "cyan-glow"
    },
    {
      title: "Customer Support",
      value: "+91 845039678",
      href: "tel:+918452039678",
      description: "Technical diagnostics & activation",
      icon: Phone,
      glowClass: "green-glow"
    },
    {
      title: "Helpline",
      value: "+91 9321282310",
      href: "tel:+919321282310",
      description: "Helpline number for general enquiry",
      icon: Compass,
      glowClass: "amber-glow"
    },
    {
      title: "Mail Us At",
      value: "info@navtec.in",
      href: "mailto:info@navtec.in",
      description: "Direct email support channels",
      icon: Mail,
      glowClass: "purple-glow"
    }
  ];

  // Services dropdown choices
  const serviceOptions = [
    "AIS 140 GPS Hardware",
    "Enterprise Fleet Software",
    "Fuel & Temperature IoT Integration",
    "RFID Transit & Logistics Systems",
    "Genset & Fuel Monitoring Solutions",
    "Custom IoT Telematics Engineering"
  ];

  // Handle Form Change Events
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear validation error when user types
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Run Input Validations
  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Full Name is required';
    if (!formData.company.trim()) errors.company = 'Company Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email Address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email address';
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Phone Number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number';
    }
    if (!formData.service) errors.service = 'Please select a service';
    if (!formData.message.trim()) errors.message = 'Enquiry message cannot be empty';
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ==========================================
  // Contact Form Submission Block
  // Handles Customer Enquiries & Email Submissions
  // Using formsubmit.co secure AJAX pipeline
  // ==========================================
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    // Prevent double submission
    if (isSubmitting) return;

    // Validate inputs
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);
    setSubmitErrorMsg('');

    try {
      // Submit via a hidden native HTML form + iframe target to bypass browser fetch/CORS blocks
      let iframe = document.getElementById('navtech-formsubmit-iframe');
      if (!iframe) {
        iframe = document.createElement('iframe');
        iframe.id = 'navtech-formsubmit-iframe';
        iframe.name = 'navtech-formsubmit-iframe';
        iframe.style.display = 'none';
        document.body.appendChild(iframe);
      }

      const nativeForm = document.createElement('form');
      nativeForm.method = 'POST';
      nativeForm.action = 'https://formsubmit.co/info@navtec.in';
      nativeForm.target = '_blank';
      nativeForm.style.display = 'none';

      const fields = {
        name: formData.name,
        company: formData.company,
        email: formData.email,
        phone: formData.phone,
        service: formData.service,
        message: formData.message,
        _replyto: formData.email,
        _captcha: 'false',
        _template: 'table',
        _subject: `New Enterprise Enquiry from ${formData.name} (${formData.company})`,
      };

      Object.entries(fields).forEach(([key, val]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = val;
        nativeForm.appendChild(input);
      });

      document.body.appendChild(nativeForm);
      nativeForm.submit();
      setTimeout(() => nativeForm.remove(), 1000);

      setSubmitStatus('success');
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
    } catch (err) {
      console.error('Form Submit Failure:', err);
      setSubmitErrorMsg(err?.message || 'Unable to submit enquiry.');
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Motion variants for container and card grid
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <motion.div 
      className="contact-page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Cinematic Cyber Space Background Glows */}
      <div className="contact-bg-layers">
        <div className="contact-cyber-grid"></div>
        <div className="contact-radial-light"></div>
        <div className="contact-accent-glow position-top"></div>
        <div className="contact-accent-glow position-bottom"></div>
      </div>

      <div className="contact-content-wrapper">
        {/* Header Block Section */}
        <div className="contact-header-section">
          <h1 className="contact-title">
            Connect With Our <span className="title-gradient">Command Center</span>
          </h1>
          <p className="contact-subtitle">
            Need sub-meter GPS tracking devices, AIS 140 certified telemetry hardware, or custom IoT integrations? Deploy an enquiry to our engineers immediately.
          </p>
        </div>

        {/* 1. TOP CONTACT INFO CARDS SECTION */}
        <motion.div 
          className="contact-cards-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {contactInfoCards.map((card, i) => {
            const IconComponent = card.icon;
            return (
              <motion.a 
                href={card.href}
                key={i}
                className={`contact-info-card glass ${card.glowClass}`}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.25 }}
              >
                <div className="card-top-accent"></div>
                <div className="card-icon-container">
                  <IconComponent size={20} className="card-icon" />
                </div>
                <h3 className="card-title-label">{card.title}</h3>
                <span className="card-contact-value">{card.value}</span>
                <p className="card-desc-detail">{card.description}</p>
              </motion.a>
            );
          })}
        </motion.div>

        {/* 2. SPLIT LAYOUT SECTION */}
        <div className="contact-split-layout">
          
          {/* LEFT SIDE PANEL: Company Info Block */}
          <div className="contact-left-details">
            <div className="details-header-card glass">
              <h2 className="panel-section-title">NavTech Solutions </h2>
              <p className="panel-section-desc">
                Deploying IoT tracking, precision fuel diagnostics, and AIS 140 certified hardware. Reach our physical terminal details below.
              </p>
            </div>

            <div className="details-items-stack">
              {/* Address card */}
              <div className="detail-item-box glass">
                <div className="item-icon-box cyan-glow">
                  <MapPin size={18} />
                </div>
                <div className="item-txt-box">
                  <span className="item-label">Corporate Headquarters</span>
                  <span className="item-body">
                    NavTech Solutions, Kalyan-Shilphata Rd, near Dombivli east, Maharashtra 421204, India.
                  </span>
                </div>
              </div>

              {/* Working Hours */}
              <div className="detail-item-box glass">
                <div className="item-icon-box green-glow">
                  <Clock size={18} />
                </div>
                <div className="item-txt-box">
                  <span className="item-label">Diagnostic Working Hours</span>
                  <span className="item-body">
                    Monday – Saturday: 09:30 hrs – 18:30 hrs IST
                  </span>
                  <span className="item-tag">Helpline active 9:30AM - 10:30PM</span>
                </div>
              </div>

              {/* Helpline info */}
              <div className="detail-item-box glass">
                <div className="item-icon-box amber-glow">
                  <Phone size={18} />
                </div>
                <div className="item-txt-box">
                  <span className="item-label">Direct Voice Call Channels</span>
                  <div className="item-multiline">
                    <span className="sub-line"><strong>Helpline:</strong> <a href="tel:+919321282310  ">+91-9321282310</a></span>
                    <span className="sub-line"><strong>Sales Hotline:</strong> <a href="tel:+919930005589">+91-9930005589</a></span>
                  </div>
                </div>
              </div>

              {/* Direct Mail Channels */}
              <div className="detail-item-box glass">
                <div className="item-icon-box purple-glow">
                  <Mail size={18} />
                </div>
                <div className="item-txt-box">
                  <span className="item-label">Secured Mail Servers</span>
                  <div className="item-multiline">
                    <span className="sub-line"><strong>Enquiries:</strong> <a href="mailto:info@navtec.in">info@navtec.in</a></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE PANEL: Premium Form Block */}
          <div className="contact-right-form-panel">
            <div className="form-panel-wrapper glass">
              
              <div className="form-header-block">
                <h2 className="form-heading-title">Deploy Enquiry Protocol</h2>
                <p className="form-heading-desc">
                  Select your telemetry scope. All transmissions are validated and logged immediately.
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="cyber-contact-form" noValidate>
                
                {/* 1. Name and Company Row */}
                <div className="form-row-twin">
                  <div className={`form-field-wrapper ${focusedField === 'name' ? 'focused' : ''} ${validationErrors.name ? 'has-error' : ''}`}>
                    <label className="field-label-tag">Full Name *</label>
                    <input 
                      type="text" 
                      name="name" 
                      value={formData.name}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="e.g. Vikram Malhotra" 
                      className="cyber-form-input"
                    />
                    {validationErrors.name && (
                      <span className="error-alert"><AlertCircle size={10} /> {validationErrors.name}</span>
                    )}
                  </div>

                   <div className={`form-field-wrapper ${focusedField === 'company' ? 'focused' : ''} ${validationErrors.company ? 'has-error' : ''}`}>
                    <label className="field-label-tag">Company Name *</label>
                    <input 
                      type="text" 
                      name="company" 
                      value={formData.company}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('company')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="e.g. NavTech Logistics" 
                      className="cyber-form-input"
                    />
                    {validationErrors.company && (
                      <span className="error-alert"><AlertCircle size={10} /> {validationErrors.company}</span>
                    )}
                  </div>
                </div>

                {/* 2. Email and Phone Row */}
                <div className="form-row-twin">
                  <div className={`form-field-wrapper ${focusedField === 'email' ? 'focused' : ''} ${validationErrors.email ? 'has-error' : ''}`}>
                    <label className="field-label-tag">Email Address *</label>
                    <input 
                      type="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="e.g. vikram@domain.com" 
                      className="cyber-form-input"
                    />
                    {validationErrors.email && (
                      <span className="error-alert"><AlertCircle size={10} /> {validationErrors.email}</span>
                    )}
                  </div>

                  <div className={`form-field-wrapper ${focusedField === 'phone' ? 'focused' : ''} ${validationErrors.phone ? 'has-error' : ''}`}>
                    <label className="field-label-tag">Phone Number *</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      value={formData.phone}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="e.g. +91 98765 43210" 
                      className="cyber-form-input"
                    />
                    {validationErrors.phone && (
                      <span className="error-alert"><AlertCircle size={10} /> {validationErrors.phone}</span>
                    )}
                  </div>
                </div>

                {/* 3. Dropdown Service Selection */}
                <div className={`form-field-wrapper ${focusedField === 'service' ? 'focused' : ''} ${validationErrors.service ? 'has-error' : ''}`}>
                  <label className="field-label-tag">Telemetry Service Required *</label>
                  <select 
                    name="service" 
                    value={formData.service}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('service')}
                    onBlur={() => setFocusedField(null)}
                    className="cyber-form-select"
                  >
                    <option value="" disabled>Select Telematics Category</option>
                    {serviceOptions.map((opt, idx) => (
                      <option key={idx} value={opt}>{opt}</option>
                    ))}
                  </select>
                  {validationErrors.service && (
                    <span className="error-alert"><AlertCircle size={10} /> {validationErrors.service}</span>
                  )}
                </div>

                {/* 4. Text Message Box */}
                <div className={`form-field-wrapper ${focusedField === 'message' ? 'focused' : ''} ${validationErrors.message ? 'has-error' : ''}`}>
                  <label className="field-label-tag">Enquiry Message *</label>
                  <textarea 
                    name="message" 
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Provide details on your fleet scale, required sensors, or AIS 140 regional compliance targets..." 
                    className="cyber-form-textarea"
                  ></textarea>
                  {validationErrors.message && (
                    <span className="error-alert"><AlertCircle size={10} /> {validationErrors.message}</span>
                  )}
                </div>

                {/* Submit Action Block */}
                <div className="form-submit-panel">
                  <button 
                    type="submit" 
                    disabled={isSubmitting} 
                    className="cyber-btn-submit glass"
                    href="info@navtec.in"
                  >
                    <span className="btn-glow-bar"></span>
                    <AnimatePresence mode="wait">
                      {isSubmitting ? (
                        <motion.div 
                          className="btn-status-loader"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          key="loading"
                        >
                          <Loader2 className="spinner-icon animate-spin" size={16} />
                          <span>Encrypting Transmission...</span>
                        </motion.div>
                      ) : (
                        <motion.div 
                          className="btn-status-idle"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          key="idle"
                        >
                          <span>Deploy Command Enquiry</span>
                          <Send size={14} className="send-arrow-icon" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                {/* Success / Error Message Banner */}
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div 
                      className="form-banner-alert success-banner glass"
                      initial={{ opacity: 0, height: 0, y: 15 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                    >
                      <CheckCircle2 size={18} className="banner-icon-success" />
                      <div className="banner-txt">
                        <h4>Transmission Successful!</h4>
                        <p>Your enquiry is logged inside our servers. A telematics engineer will establish contact shortly.</p>
                      </div>
                    </motion.div>
                  )}

                  {submitStatus === 'error' && (
                    <motion.div 
                      className="form-banner-alert error-banner glass"
                      initial={{ opacity: 0, height: 0, y: 15 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                    >
                      <AlertCircle size={18} className="banner-icon-error" />
                      <div className="banner-txt">
                        <h4>Direct Email Fallback</h4>
                        <p>
                          {submitErrorMsg || 'FormSubmit could not deliver directly.'}{' '}
                          <a
                            href={`mailto:info@navtec.in?subject=${encodeURIComponent(`Enquiry from ${formData.name || 'Website'} (${formData.company || 'NavTech'})`)}&body=${encodeURIComponent(`Name: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\n\nMessage:\n${formData.message}`)}`}
                            style={{ color: '#1e40af', fontWeight: 700, textDecoration: 'underline' }}
                          >
                            Click here to send via your Email App
                          </a>
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>

            </div>
          </div>

        </div>

        {/* 3. GOOGLE MAP SECTION */}
        {/* ==========================================
        // Google Map Embed
        // Coordinates:
        // Latitude: 19.220670243866834
        // Longitude: 73.13125268024118
        // Dombivli, Maharashtra, India
        // ========================================== */}
        <div className="contact-map-block">
          <div className="map-frame-wrapper glass">
            <div className="map-badge-overlay">
              <div className="ping-dot">
                <span className="ping-ring"></span>
              </div>
              <span className="map-label">NavTech Solutions Telematics Hub</span>
            </div>
            
            <iframe 
              src="https://maps.google.com/maps?q=19.220670243866834,73.13125268024118&z=15&output=embed"
              className="map-iframe-dark"
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="NavTech Solutions Dombivli HQ Coordinates"
            ></iframe>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default Contact;
