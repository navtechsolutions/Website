import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu, X, ChevronDown,
  Truck, HardHat, Sprout, GraduationCap, Recycle, Zap, Droplet, Activity, Box,
  Radio, Terminal, Sliders,
  Bus, Snowflake, Car, Briefcase, Landmark, Factory, Fuel,
  Code
} from 'lucide-react';
import './Navbar.css';

// -------------------------------------------------------------
// Mega Dropdown Data Definition
// -------------------------------------------------------------
const industriesData = [
  {
    title: "Logistics",
    slug: "logistics",
    description: "Streamline your fleet telemetry, routing, and supply chain logistics in real-time.",
    icon: Box
  },
  {
    title: "Construction",
    slug: "construction",
    description: "Heavy equipment telemetry, engine hours, and asset utilization monitoring.",
    icon: HardHat
  },
  {
    title: "Agriculture",
    slug: "agriculture",
    description: "Centimeter RTK GNSS guidance and tractor telemetry.",
    icon: Sprout
  },
  {
    title: "Education",
    slug: "school-bus",
    description: "Safe, smart, and fully connected school bus tracking and fleet management systems.",
    icon: GraduationCap
  },
  {
    title: "Waste & Recycling",
    slug: "waste-management",
    description: "Route optimization, bin load sensors, and dynamic waste management logistics.",
    icon: Recycle
  },
  {
    title: "Public Transport",
    slug: "public-transport",
    description: "Real-time passenger tracking, OTP based attendance and vehicle health.",
    icon: Bus
  },
  {
    title: "Tankers",
    slug: "oil-gas",
    description: "Liquid cargo tracking, temperature sensing, and high-security valve monitoring.",
    icon: Droplet
  },
  {
    title: "Dumpers",
    slug: "mining",
    description: "Off-road dumper tracking, rollover prevention, and load capacity analytics.",
    icon: Truck
  },
  {
    title: "HealthCare",
    slug: "healthcare",
    description: "Fleet tracking for ambulances, patient temperature monitoring and medical transport.",
    icon: Activity
  }
];

const productsData = {
  trackmaster: {
    title: "Trackmaster Series",
    icon: Radio,
    items: [
      "TS101Basic 4G (AIS140)",
      "BHARAT101 PLUS 4G (AIS140)",
      "UX101 - AL (AIS140)",
      "UX101 - AL++ (AIS140)",
      "BHARAT101 WITH IRNSS (AIS140)",
      "TS101 BASIC EV",
      "AT101 4G"
    ]
  },
  software: {
    title: "Software (Upcoming)",
    icon: Code,
    items: [
      "NavTrack",
      "LAVO"
    ]
  },
  accessories: {
    title: "Accessories",
    icon: Sliders,
    items: [
      "Panic Button",
      "Fuel Sensor"
    ]
  }
};

// -------------------------------------------------------------
// Main Nav Component
// -------------------------------------------------------------
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Dropdown States for Desktop & Mobile Accordions
  const [activeDropdown, setActiveDropdown] = useState(null); // 'industries' | 'products' | null
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null); // 'industries' | 'products' | null

  const hoverTimeoutRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleMouseEnterDropdown = (type) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveDropdown(type);
  };

  const handleMouseLeaveDropdown = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 120); // 120ms grace period for smooth aiming path transition
  };

  const toggleMobileDropdown = (type) => {
    setMobileDropdownOpen(mobileDropdownOpen === type ? null : type);
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Industries", dropdownType: "industries" },
    { label: "Products", dropdownType: "products" },
    { label: "Careers", href: "/career" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" }
  ];

  // Monitor scroll for the liquid glass transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle client-side anchor jumps without flicker or page reload
  const handleLinkClick = (link, e) => {
    setIsMobileMenuOpen(false);

    if (link.dropdownType) {
      e.preventDefault();
      return;
    }

    if (link.href.startsWith('#') || link.href.includes('#')) {
      e.preventDefault();
      const targetId = link.href.split('#')[1];

      if (location.pathname !== '/') {
        navigate('/');
        // Wait briefly for home page layout mounting, then smooth scroll
        setTimeout(() => {
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 150);
      } else {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  // Dropdown panel Framer Motion variants
  const dropdownVariants = {
    hidden: {
      opacity: 0,
      y: 12,
      scale: 0.98,
      transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 220,
        damping: 24,
        mass: 0.8,
        staggerChildren: 0.03,
        delayChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <motion.header
      className={`navbar-liquid ${isScrolled ? 'scrolled' : ''} ${activeDropdown ? 'dropdown-active' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="nav-content">

        {/* Brand Logo */}
        <Link to="/" className="brand" aria-label="NavTech Home" onClick={() => setIsMobileMenuOpen(false)}>
          <img
            src="/images/logos/navtech-logo.png"
            alt="NavTech Solutions"
            className="brand-logo-img"
          />
        </Link>

        {/* Desktop Nav */}
        <nav
          className="desktop-nav"
          onMouseLeave={() => {
            setHoveredIndex(null);
            handleMouseLeaveDropdown();
          }}
        >
          {navLinks.map((link, index) => {
            const hasDropdown = !!link.dropdownType;

            return (
              <div
                key={link.label}
                className={`nav-item-wrapper ${hasDropdown ? 'has-submenu' : ''}`}
                onMouseEnter={() => {
                  setHoveredIndex(index);
                  if (hasDropdown) {
                    handleMouseEnterDropdown(link.dropdownType);
                  } else {
                    handleMouseLeaveDropdown();
                  }
                }}
              >
                {hasDropdown ? (
                  <button
                    className={`nav-item dropdown-trigger ${activeDropdown === link.dropdownType ? 'active' : ''}`}
                    aria-expanded={activeDropdown === link.dropdownType}
                  >
                    <span className="nav-text">{link.label}</span>
                    <ChevronDown className={`chevron-indicator ${activeDropdown === link.dropdownType ? 'open' : ''}`} size={14} />
                  </button>
                ) : (
                  <Link
                    to={link.href}
                    className={`nav-item ${location.pathname === link.href ? 'active-route' : ''}`}
                    onClick={(e) => handleLinkClick(link, e)}
                  >
                    <span className="nav-text">{link.label}</span>
                  </Link>
                )}

                {/* Liquid Sliding Indicator */}
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="nav-indicator"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </div>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Navigation"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* 🔮 DESKTOP MEGA DROPDOWN SYSTEM */}
      <AnimatePresence>
        {activeDropdown === 'industries' && (
          <motion.div
            className="mega-dropdown-panel industries-panel glass"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onMouseEnter={() => handleMouseEnterDropdown('industries')}
            onMouseLeave={handleMouseLeaveDropdown}
          >
            <div className="dropdown-bridge"></div>
            <div className="dropdown-container">
              <div className="industries-grid">
                {industriesData.map((ind) => {
                  const IconComp = ind.icon;
                  return (
                    <Link
                      to={`/industries/${ind.slug}`}
                      key={ind.title}
                      onClick={() => setActiveDropdown(null)}
                      style={{ textDecoration: 'none' }}
                    >
                      <motion.div
                        className="industry-card"
                        variants={cardVariants}
                      >
                        <div className="ind-icon-box">
                          <IconComp size={20} />
                        </div>
                        <div className="ind-card-info">
                          <h4>{ind.title}</h4>
                          <p>{ind.description}</p>
                        </div>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {activeDropdown === 'products' && (
          <motion.div
            className="mega-dropdown-panel products-panel glass"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onMouseEnter={() => handleMouseEnterDropdown('products')}
            onMouseLeave={handleMouseLeaveDropdown}
          >
            <div className="dropdown-bridge"></div>
            <div className="dropdown-container">
              <div className="products-columns">
                {Object.keys(productsData).map((key) => {
                  const col = productsData[key];
                  const IconComp = col.icon;
                  return (
                    <motion.div key={key} className="product-column" variants={cardVariants}>
                      <div className="column-header">
                        <IconComp size={16} />
                        <h5>{col.title}</h5>
                      </div>
                      <ul className="product-list">
                        {col.items.map((item) => (
                          <li key={item}>
                            <a
                              href={`#product-${item.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                              className="product-link"
                              onClick={() => setActiveDropdown(null)}
                            >
                              <span className="product-text">{item}</span>
                              <span className="sliding-underline"></span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 📱 MOBILE NAVIGATION DROPDOWN PANEL */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-panel"
            initial={{ opacity: 0, y: -20, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, y: 0, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, y: -10, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="mobile-nav-stack">
              {navLinks.map((link) => {
                const isDropdown = !!link.dropdownType;

                if (isDropdown) {
                  const isOpen = mobileDropdownOpen === link.dropdownType;
                  return (
                    <div key={link.label} className="mobile-dropdown-group">
                      <button
                        className="mobile-link mobile-dropdown-trigger"
                        onClick={() => toggleMobileDropdown(link.dropdownType)}
                      >
                        <span>{link.label}</span>
                        <ChevronDown className={`chevron-indicator ${isOpen ? 'open' : ''}`} size={16} />
                      </button>

                      {/* Accordion Sub-Menu */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="mobile-sub-menu"
                          >
                            {link.dropdownType === 'industries' ? (
                              <div className="mobile-industries-list">
                                {industriesData.map((ind) => (
                                  <Link
                                    to={`/industries/${ind.slug}`}
                                    key={ind.title}
                                    className="mobile-sub-item"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    style={{ textDecoration: 'none', display: 'block' }}
                                  >
                                    <span className="mobile-sub-title">{ind.title}</span>
                                    <span className="mobile-sub-desc">{ind.description}</span>
                                  </Link>
                                ))}
                              </div>
                            ) : (
                              <div className="mobile-products-list">
                                {Object.keys(productsData).map((k) => (
                                  <div key={k} className="mobile-prod-col">
                                    <span className="mobile-prod-group-title">{productsData[k].title}</span>
                                    <ul>
                                      {productsData[k].items.map((item) => (
                                        <li key={item}>
                                          <a
                                            href={`#product-${item.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                                            className="mobile-prod-item"
                                            style={{ textDecoration: 'none', display: 'block', padding: '0.2rem 0' }}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                          >
                                            {item}
                                          </a>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="mobile-link"
                    onClick={(e) => handleLinkClick(link, e)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
