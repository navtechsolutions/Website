import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sun,
  Snowflake,
  Sprout,
  Leaf,
  Clock,
  ChevronDown,
  ArrowDown,
  ArrowRight,
  ExternalLink,
  FolderGit2,
  Wrench,
  Cpu,
  Users,
  Lightbulb,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  Info,
} from 'lucide-react';
import {
  CAREER_CONFIG,
  INTERNSHIP_BATCHES,
  INTERNSHIP_BENEFITS,
} from '../../shared/config/careerConfig';
import './Career.css';

const SEASON_ICONS = {
  Sun,
  Snowflake,
  Sprout,
  Leaf,
};

const BENEFIT_ICONS = {
  FolderGit2,
  Wrench,
  Cpu,
  Users,
  Lightbulb,
  TrendingUp,
};

function Career() {
  const [expandedIds, setExpandedIds] = useState([]);
  const [showPortalNotice, setShowPortalNotice] = useState(false);

  const hasExternalForm = Boolean(
    CAREER_CONFIG.applicationFormUrl && CAREER_CONFIG.applicationFormUrl.trim()
  );

  const toggleBatchExpand = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="career-page">
      {/* 1. HERO SECTION */}
      <section className="career-hero">
        <div className="career-hero-bg-deco" aria-hidden="true">
          <div className="career-bg-orb orb-sky"></div>
          <div className="career-bg-orb orb-lavender"></div>
        </div>

        <div className="container career-hero-grid">
          <motion.div
            className="career-hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >

            <h1 className="career-hero-title">
              Build Your Future{' '}
              <span className="text-gradient">With Navtech.</span>
            </h1>

            <p className="career-hero-description">
              Start your professional journey with Navtech Solutions. Gain
              practical experience, work on real-world projects, develop your
              skills and explore the world of technology through our internship
              opportunities.
            </p>

            <div className="career-hero-actions">
              <button
                type="button"
                className="career-btn primary"
                onClick={() => scrollToSection('internship-programs')}
              >
                <span>Explore Internship Batches</span>
                <ArrowDown size={17} />
              </button>

              <button
                type="button"
                className="career-btn secondary"
                onClick={() => scrollToSection('internship-benefits')}
              >
                <span>What You&apos;ll Gain</span>
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="career-hero-highlights">
              <div className="hero-highlight-pill">
                <Clock size={15} />
                <span>4 Seasonal Batches • 3 Months Each</span>
              </div>
              <div className="hero-highlight-pill">
                <Sparkles size={15} />
                <span>Built for Students &amp; Freshers</span>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Visual Card */}
          <motion.div
            className="career-hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="career-visual-card">
              <div className="career-visual-top">
                <span className="career-visual-label">
                  NAVTECH INTERNSHIP TRACK
                </span>
                <span className="career-duration-chip">3 Months</span>
              </div>

              <div className="career-visual-art" aria-hidden="true">
                <div className="career-orbit orbit-one"></div>
                <div className="career-orbit orbit-two"></div>
                <div className="career-orbit orbit-three"></div>

                <div className="career-art-center">
                  <span>N</span>
                </div>

                <div className="career-art-dot dot-one"></div>
                <div className="career-art-dot dot-two"></div>
                <div className="career-art-dot dot-three"></div>
              </div>

              <div className="career-visual-bottom">
                <div className="visual-motto">
                  <strong>Learn.</strong>
                  <span>Build.</span>
                  <span>Collaborate.</span>
                </div>
                <span className="career-visual-arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </div>
            </div>

            <div className="career-floating-tag tag-top">
              <FolderGit2 size={15} className="career-tag-icon" />
              <span>Real-World Projects</span>
            </div>

            <div className="career-floating-tag tag-bottom">
              <Users size={15} className="career-tag-icon" />
              <span>Hands-On Learning</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. FOUR INTERNSHIP BATCHES */}
      <section className="career-programs-section" id="internship-programs">
        <div className="container">
          <div className="career-section-header centered">
            <span className="career-eyebrow">SEASONAL COHORTS</span>
            <h2 className="career-section-title">
              Our Internship <span className="text-gradient">Programs</span>
            </h2>
            <p className="career-section-subtitle">
              We offer four dedicated 3-month internship batches across the
              year for students and aspiring technologists. Select any batch
              card to view program focus areas.
            </p>
          </div>

          <div className="career-batches-grid">
            {INTERNSHIP_BATCHES.map((batch) => {
              const IconComp = SEASON_ICONS[batch.iconName] || Sun;
              const isExpanded = expandedIds.includes(batch.id);

              return (
                <article
                  key={batch.id}
                  className={`career-batch-card accent-${batch.accentKey} ${isExpanded ? 'is-expanded' : ''
                    }`}
                >
                  <div className="batch-card-top">
                    <div className={`batch-icon-box accent-${batch.accentKey}`}>
                      <IconComp size={22} />
                    </div>
                    <span className="batch-duration-pill">
                      <Clock size={13} />
                      <span>{batch.duration}</span>
                    </span>
                  </div>

                  <span className="batch-season-tag">{batch.seasonTag}</span>
                  <h3 className="batch-title">{batch.name}</h3>
                  <p className="batch-description">{batch.shortDescription}</p>

                  {/* Smooth Expand / Collapse Details Area */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="batch-details"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="batch-expand-wrapper"
                      >
                        <div className="batch-expand-inner">
                          <div className="batch-expand-meta">
                            <strong>Duration:</strong> {batch.duration}
                          </div>
                          <h4 className="batch-learnings-heading">
                            Key Focus Areas
                          </h4>
                          <ul className="batch-learnings-list">
                            {batch.learnings.map((item, idx) => (
                              <li key={idx}>
                                <CheckCircle2 size={14} className="list-check-icon" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="batch-format-note">{batch.formatNote}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="batch-card-footer">
                    <button
                      type="button"
                      className="batch-toggle-btn"
                      aria-expanded={isExpanded}
                      onClick={() => toggleBatchExpand(batch.id)}
                    >
                      <span>{isExpanded ? 'Show Less' : 'Explore Batch'}</span>
                      <ChevronDown
                        size={16}
                        className={`batch-chevron ${isExpanded ? 'rotated' : ''}`}
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERNSHIP LEARNING & BENEFITS SECTION */}
      <section className="career-benefits-section" id="internship-benefits">
        <div className="container">
          <div className="career-section-header centered">
            <span className="career-eyebrow">LEARNING &amp; GROWTH</span>
            <h2 className="career-section-title">
              What You Can <span className="text-gradient">Expect</span>
            </h2>
            <p className="career-section-subtitle">
              Our internships focus on building strong practical habits,
              technical curiosity, and collaborative project experience.
            </p>
          </div>

          <div className="career-benefits-grid">
            {INTERNSHIP_BENEFITS.map((benefit, index) => {
              const IconComp = BENEFIT_ICONS[benefit.iconName] || Sparkles;
              return (
                <article className="career-benefit-card" key={benefit.id}>
                  <div className="benefit-card-header">
                    <div className="career-benefit-icon">
                      <IconComp size={22} />
                    </div>
                    <span className="career-card-number">0{index + 1}</span>
                  </div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERNSHIP APPLICATION CTA SECTION */}
      <section className="career-cta-section" id="internship-apply">
        <div className="container">
          <div className="career-cta-card">
            <div className="career-cta-glow glow-a" aria-hidden="true"></div>
            <div className="career-cta-glow glow-b" aria-hidden="true"></div>

            <div className="career-cta-inner">
              <div className="career-cta-copy">
                <span className="career-eyebrow light-eyebrow">
                  START YOUR INTERNSHIP
                </span>
                <h2>Ready to Begin Your Journey?</h2>
                <p>
                  Take your first step towards practical learning and
                  professional growth. Explore internship opportunities at
                  Navtech Solutions.
                </p>
              </div>

              <div className="career-cta-actions">
                {hasExternalForm ? (
                  <a
                    href={CAREER_CONFIG.applicationFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="career-btn cta-primary-btn"
                  >
                    <span>Apply for Internship</span>
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="career-btn cta-primary-btn"
                    onClick={() => setShowPortalNotice((prev) => !prev)}
                    aria-expanded={showPortalNotice}
                  >
                    <span>Apply for Internship</span>
                    <ArrowRight size={17} />
                  </button>
                )}

                <Link to="/contact" className="career-btn cta-secondary-btn">
                  <span>Contact Team</span>
                </Link>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {!hasExternalForm && showPortalNotice && (
                <motion.div
                  key="portal-notice"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="career-portal-notice-wrap"
                >
                  <div className="career-portal-notice" role="status">
                    <Info size={18} className="notice-icon" />
                    <div className="notice-text">
                      <strong>Application Link Pending Official Announcement</strong>
                      <p>{CAREER_CONFIG.unconfiguredNotice}</p>
                    </div>
                    <Link to="/contact" className="notice-contact-link">
                      Go to Contact Page <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Career;
