import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Building2,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Compass
} from 'lucide-react';
import './Contact.css';

const INITIAL_FORM_DATA = {
  name: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  message: ''
};

const RECIPIENT_EMAIL = 'info@navtec.in';

const Contact = () => {
  // ==========================================
  // FORM STATES
  // ==========================================

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);

  // Store success message timer
  const successTimerRef = useRef(null);

  // Clean timer when component unmounts
  useEffect(() => {
    return () => {
      if (successTimerRef.current) {
        clearTimeout(successTimerRef.current);
      }
    };
  }, []);

  // ==========================================
  // CONTACT INFORMATION CARDS
  // ==========================================

  const contactInfoCards = [
    {
      title: 'For Sales & Dealership',
      value: '+91 9930005589',
      href: 'tel:+919930005589',
      description: 'Enterprise enquiries & dealer pricing',
      icon: Building2,
      glowClass: 'cyan-glow'
    },
    {
      title: 'Customer Support',
      value: '+91 845039678',
      href: 'tel:+91845039678',
      description: 'Technical diagnostics & activation',
      icon: Phone,
      glowClass: 'green-glow'
    },
    {
      title: 'Helpline',
      value: '+91 9321282310',
      href: 'tel:+919321282310',
      description: 'Helpline number for general enquiry',
      icon: Compass,
      glowClass: 'amber-glow'
    },
    {
      title: 'Mail Us At',
      value: RECIPIENT_EMAIL,
      href: `mailto:${RECIPIENT_EMAIL}`,
      description: 'Direct email support channels',
      icon: Mail,
      glowClass: 'purple-glow'
    }
  ];

  // ==========================================
  // SERVICE OPTIONS
  // ==========================================

  const serviceOptions = [
    'AIS 140 GPS Hardware',
    'Enterprise Fleet Software',
    'Fuel & Temperature IoT Integration',
    'RFID Transit & Logistics Systems',
    'Genset & Fuel Monitoring Solutions',
    'Custom IoT Telematics Engineering'
  ];

  // ==========================================
  // INPUT CHANGE HANDLER
  // ==========================================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Remove the validation error for the edited field
    setValidationErrors((prev) => ({
      ...prev,
      [name]: ''
    }));

    // Clear previous error message when the user edits the form
    if (submitStatus === 'error') {
      setSubmitStatus(null);
      setSubmitErrorMsg('');
    }
  };

  // ==========================================
  // FORM VALIDATION
  // ==========================================

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Full Name is required';
    }

    if (!formData.company.trim()) {
      errors.company = 'Company Name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email Address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please provide a valid email address';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone Number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number';
    }

    if (!formData.service) {
      errors.service = 'Please select a service';
    }

    if (!formData.message.trim()) {
      errors.message = 'Enquiry message cannot be empty';
    }

    setValidationErrors(errors);

    return Object.keys(errors).length === 0;
  };

  // ==========================================
  // FORM SUBMISSION
  // FormSubmit AJAX API
  // ==========================================

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (isSubmitting) return;

    // Validate form before sending
    if (!validateForm()) return;

    // Clear previous success timer
    if (successTimerRef.current) {
      clearTimeout(successTimerRef.current);
      successTimerRef.current = null;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);
    setSubmitErrorMsg('');

    try {
      const payload = {
        name: formData.name.trim(),
        company: formData.company.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        service: formData.service,
        message: formData.message.trim(),

        _replyto: formData.email.trim(),
        _subject: `New Website Enquiry from ${formData.name.trim()} - ${formData.company.trim()}`,
        _template: 'table',
        _captcha: 'false'
      };

      // Send data to FormSubmit AJAX endpoint
      const response = await fetch(
        `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        }
      );

      // Read response safely
      let result;

      try {
        result = await response.json();
      } catch {
        throw new Error(
          'The email service returned an invalid response. Please try again.'
        );
      }

      // Check HTTP response
      if (!response.ok) {
        throw new Error(
          result?.message ||
          'The email service could not accept your enquiry.'
        );
      }

      // FormSubmit returns success as a string in its AJAX response
      const isAccepted =
        result?.success === true ||
        String(result?.success).toLowerCase() === 'true';

      if (!isAccepted) {
        throw new Error(
          result?.message ||
          'Your enquiry could not be accepted. Please try again.'
        );
      }

      // ==========================================
      // SUCCESS
      // ==========================================

      setSubmitStatus('success');

      // Clear fields only after successful acceptance
      setFormData({ ...INITIAL_FORM_DATA });

      setValidationErrors({});
      setFocusedField(null);

      // Hide success message after 4 seconds
      successTimerRef.current = setTimeout(() => {
        setSubmitStatus(null);
        successTimerRef.current = null;
      }, 4000);

    } catch (error) {
      console.error('NavTech Contact Form Error:', error);

      // Do not clear form data on failure
      setSubmitStatus('error');

      setSubmitErrorMsg(
        error?.message ||
        'Unable to send your enquiry. Please check your internet connection and try again.'
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  // ==========================================
  // FRAMER MOTION VARIANTS
  // ==========================================

  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  // ==========================================
  // COMPONENT UI
  // ==========================================

  return (
    <motion.div
      className="contact-page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >

      {/* BACKGROUND EFFECTS */}

      <div className="contact-bg-layers">
        <div className="contact-cyber-grid"></div>
        <div className="contact-radial-light"></div>
        <div className="contact-accent-glow position-top"></div>
        <div className="contact-accent-glow position-bottom"></div>
      </div>

      <div className="contact-content-wrapper">

        {/* =====================================
            HEADER SECTION
        ===================================== */}

        <div className="contact-header-section">
          <h1 className="contact-title">
            Connect With Our{' '}
            <span className="title-gradient">
              Command Center
            </span>
          </h1>

          <p className="contact-subtitle">
            Need sub-meter GPS tracking devices, AIS 140 certified
            telemetry hardware, or custom IoT integrations? Deploy
            an enquiry to our engineers immediately.
          </p>
        </div>

        {/* =====================================
            CONTACT INFORMATION CARDS
        ===================================== */}

        <motion.div
          className="contact-cards-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {contactInfoCards.map((card, index) => {
            const IconComponent = card.icon;

            return (
              <motion.a
                href={card.href}
                key={index}
                className={`contact-info-card glass ${card.glowClass}`}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.25 }}
              >
                <div className="card-top-accent"></div>

                <div className="card-icon-container">
                  <IconComponent
                    size={20}
                    className="card-icon"
                  />
                </div>

                <h3 className="card-title-label">
                  {card.title}
                </h3>

                <span className="card-contact-value">
                  {card.value}
                </span>

                <p className="card-desc-detail">
                  {card.description}
                </p>
              </motion.a>
            );
          })}
        </motion.div>

        {/* =====================================
            MAIN SPLIT LAYOUT
        ===================================== */}

        <div className="contact-split-layout">

          {/* LEFT SIDE: COMPANY DETAILS */}

          <div className="contact-left-details">

            <div className="details-header-card glass">
              <h2 className="panel-section-title">
                NavTech Solutions
              </h2>

              <p className="panel-section-desc">
                Deploying IoT tracking, precision fuel diagnostics,
                and AIS 140 certified hardware. Reach our physical
                terminal details below.
              </p>
            </div>

            <div className="details-items-stack">

              {/* ADDRESS */}

              <div className="detail-item-box glass">
                <div className="item-icon-box cyan-glow">
                  <MapPin size={18} />
                </div>

                <div className="item-txt-box">
                  <span className="item-label">
                    Corporate Headquarters
                  </span>

                  <span className="item-body">
                    NavTech Solutions, Kalyan-Shilphata Rd,
                    near Dombivli east, Maharashtra 421204, India.
                  </span>
                </div>
              </div>

              {/* WORKING HOURS */}

              <div className="detail-item-box glass">
                <div className="item-icon-box green-glow">
                  <Clock size={18} />
                </div>

                <div className="item-txt-box">
                  <span className="item-label">
                    Diagnostic Working Hours
                  </span>

                  <span className="item-body">
                    Monday – Saturday: 09:30 hrs – 18:30 hrs IST
                  </span>

                  <span className="item-tag">
                    Helpline active 9:30AM - 10:30PM
                  </span>
                </div>
              </div>

              {/* PHONE NUMBERS */}

              <div className="detail-item-box glass">
                <div className="item-icon-box amber-glow">
                  <Phone size={18} />
                </div>

                <div className="item-txt-box">
                  <span className="item-label">
                    Direct Voice Call Channels
                  </span>

                  <div className="item-multiline">
                    <span className="sub-line">
                      <strong>Helpline:</strong>{' '}
                      <a href="tel:+919321282310">
                        +91-9321282310
                      </a>
                    </span>

                    <span className="sub-line">
                      <strong>Sales Hotline:</strong>{' '}
                      <a href="tel:+919930005589">
                        +91-9930005589
                      </a>
                    </span>
                  </div>
                </div>
              </div>

              {/* EMAIL */}

              <div className="detail-item-box glass">
                <div className="item-icon-box purple-glow">
                  <Mail size={18} />
                </div>

                <div className="item-txt-box">
                  <span className="item-label">
                    Secured Mail Servers
                  </span>

                  <div className="item-multiline">
                    <span className="sub-line">
                      <strong>Enquiries:</strong>{' '}
                      <a href={`mailto:${RECIPIENT_EMAIL}`}>
                        {RECIPIENT_EMAIL}
                      </a>
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* =====================================
              RIGHT SIDE: CONTACT FORM
          ===================================== */}

          <div className="contact-right-form-panel">

            <div className="form-panel-wrapper glass">

              <div className="form-header-block">
                <h2 className="form-heading-title">
                  Deploy Enquiry Protocol
                </h2>

                <p className="form-heading-desc">
                  Select your telemetry scope. All transmissions
                  are validated before submission.
                </p>
              </div>

              {/* CONTACT FORM */}

              <form
                onSubmit={handleFormSubmit}
                className="cyber-contact-form"
                noValidate
              >

                {/* NAME AND COMPANY */}

                <div className="form-row-twin">

                  <div
                    className={`form-field-wrapper ${
                      focusedField === 'name' ? 'focused' : ''
                    } ${validationErrors.name ? 'has-error' : ''}`}
                  >
                    <label className="field-label-tag">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="e.g. Vikram Malhotra"
                      className="cyber-form-input"
                      autoComplete="name"
                    />

                    {validationErrors.name && (
                      <span className="error-alert">
                        <AlertCircle size={10} />
                        {validationErrors.name}
                      </span>
                    )}
                  </div>

                  <div
                    className={`form-field-wrapper ${
                      focusedField === 'company' ? 'focused' : ''
                    } ${validationErrors.company ? 'has-error' : ''}`}
                  >
                    <label className="field-label-tag">
                      Company Name *
                    </label>

                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('company')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="e.g. NavTech Logistics"
                      className="cyber-form-input"
                      autoComplete="organization"
                    />

                    {validationErrors.company && (
                      <span className="error-alert">
                        <AlertCircle size={10} />
                        {validationErrors.company}
                      </span>
                    )}
                  </div>

                </div>

                {/* EMAIL AND PHONE */}

                <div className="form-row-twin">

                  <div
                    className={`form-field-wrapper ${
                      focusedField === 'email' ? 'focused' : ''
                    } ${validationErrors.email ? 'has-error' : ''}`}
                  >
                    <label className="field-label-tag">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="e.g. vikram@domain.com"
                      className="cyber-form-input"
                      autoComplete="email"
                    />

                    {validationErrors.email && (
                      <span className="error-alert">
                        <AlertCircle size={10} />
                        {validationErrors.email}
                      </span>
                    )}
                  </div>

                  <div
                    className={`form-field-wrapper ${
                      focusedField === 'phone' ? 'focused' : ''
                    } ${validationErrors.phone ? 'has-error' : ''}`}
                  >
                    <label className="field-label-tag">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="e.g. +91 98765 43210"
                      className="cyber-form-input"
                      autoComplete="tel"
                    />

                    {validationErrors.phone && (
                      <span className="error-alert">
                        <AlertCircle size={10} />
                        {validationErrors.phone}
                      </span>
                    )}
                  </div>

                </div>

                {/* SERVICE DROPDOWN */}

                <div
                  className={`form-field-wrapper ${
                    focusedField === 'service' ? 'focused' : ''
                  } ${validationErrors.service ? 'has-error' : ''}`}
                >
                  <label className="field-label-tag">
                    Telemetry Service Required *
                  </label>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('service')}
                    onBlur={() => setFocusedField(null)}
                    className="cyber-form-select"
                  >
                    <option value="" disabled>
                      Select Telematics Category
                    </option>

                    {serviceOptions.map((option, index) => (
                      <option key={index} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>

                  {validationErrors.service && (
                    <span className="error-alert">
                      <AlertCircle size={10} />
                      {validationErrors.service}
                    </span>
                  )}
                </div>

                {/* MESSAGE */}

                <div
                  className={`form-field-wrapper ${
                    focusedField === 'message' ? 'focused' : ''
                  } ${validationErrors.message ? 'has-error' : ''}`}
                >
                  <label className="field-label-tag">
                    Enquiry Message *
                  </label>

                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Provide details on your fleet scale, required sensors, or AIS 140 regional compliance targets..."
                    className="cyber-form-textarea"
                  />

                  {validationErrors.message && (
                    <span className="error-alert">
                      <AlertCircle size={10} />
                      {validationErrors.message}
                    </span>
                  )}
                </div>

                {/* =====================================
                    SUBMIT BUTTON
                ===================================== */}

                <div className="form-submit-panel">

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`cyber-btn-submit glass ${
                      isSubmitting ? 'is-submitting' : ''
                    }`}
                  >
                    <span className="btn-glow-bar"></span>

                    <AnimatePresence mode="wait">

                      {isSubmitting ? (

                        <motion.div
                          className="btn-status-loader"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          key="loading"
                        >
                          <Loader2
                            className="spinner-icon animate-spin"
                            size={17}
                          />

                          <span>
                            Sending Your Enquiry...
                          </span>
                        </motion.div>

                      ) : (

                        <motion.div
                          className="btn-status-idle"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          key="idle"
                        >
                          <span>
                            Deploy Command Enquiry
                          </span>

                          <Send
                            size={15}
                            className="send-arrow-icon"
                          />
                        </motion.div>

                      )}

                    </AnimatePresence>
                  </button>

                </div>

                {/* =====================================
                    SUCCESS AND ERROR MESSAGES
                ===================================== */}

                <AnimatePresence mode="wait">

                  {/* SUCCESS MESSAGE */}

                  {submitStatus === 'success' && (

                    <motion.div
                      key="success"
                      className="form-banner-alert success-banner glass"
                      initial={{
                        opacity: 0,
                        height: 0,
                        y: 15
                      }}
                      animate={{
                        opacity: 1,
                        height: 'auto',
                        y: 0
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                        y: -15
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <CheckCircle2
                        size={19}
                        className="banner-icon-success"
                      />

                      <div className="banner-txt">
                        <h4>
                          Enquiry Submitted Successfully!
                        </h4>

                        <p>
                          Thank you for contacting NavTech Solutions.
                          Our team will get in touch with you shortly.
                        </p>
                      </div>
                    </motion.div>

                  )}

                  {/* ERROR MESSAGE */}

                  {submitStatus === 'error' && (

                    <motion.div
                      key="error"
                      className="form-banner-alert error-banner glass"
                      initial={{
                        opacity: 0,
                        height: 0,
                        y: 15
                      }}
                      animate={{
                        opacity: 1,
                        height: 'auto',
                        y: 0
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                        y: -15
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <AlertCircle
                        size={19}
                        className="banner-icon-error"
                      />

                      <div className="banner-txt">
                        <h4>
                          Unable to Submit Enquiry
                        </h4>

                        <p>
                          {submitErrorMsg}
                        </p>

                        <p>
                          You can also contact us directly at{' '}
                          <a
                            href={`mailto:${RECIPIENT_EMAIL}`}
                            style={{
                              color: '#1e40af',
                              fontWeight: 700,
                              textDecoration: 'underline'
                            }}
                          >
                            {RECIPIENT_EMAIL}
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

        {/* =====================================
            GOOGLE MAP SECTION
        ===================================== */}

        <div className="contact-map-block">

          <div className="map-frame-wrapper glass">

            <div className="map-badge-overlay">

              <div className="ping-dot">
                <span className="ping-ring"></span>
              </div>

              <span className="map-label">
                NavTech Solutions Telematics Hub
              </span>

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