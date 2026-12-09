import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sliders, 
  Table, 
  Cpu, 
  Download, 
  ExternalLink,
  FileText, 
  CheckCircle2, 
  Zap, 
  Battery, 
  Shield, 
  Truck, 
  Bus, 
  HardHat, 
  Recycle,
  Activity,
  Box,
  Droplet,
  Radio,
  Terminal,
  Settings,
  Compass,
  HelpCircle,
  ChevronDown,
  ArrowRight
} from 'lucide-react';
import { Product } from '../../types/product';
import './ProductTabs.css';

const LucideIconsMap: Record<string, React.ComponentType<any>> = {
  Sliders,
  Table,
  Cpu,
  Download,
  FileText,
  CheckCircle2,
  Zap,
  Battery,
  Shield,
  Truck,
  Bus,
  HardHat,
  Recycle,
  Activity,
  Box,
  Droplet,
  Radio,
  Terminal,
  Settings,
  Compass,
  HelpCircle,
  ChevronDown,
  ArrowRight
};

interface ProductTabsProps {
  product: Product;
}

type TabType = 'features' | 'specifications' | 'applications' | 'downloads';

const ProductTabs: React.FC<ProductTabsProps> = ({ product }) => {
  const [activeTab, setActiveTab] = useState<TabType>('features');

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'features', label: 'Features', icon: 'Sliders' },
    { id: 'specifications', label: 'Specifications', icon: 'Table' },
    { id: 'applications', label: 'Applications', icon: 'Cpu' },
    { id: 'downloads', label: 'Downloads', icon: 'Download' }
  ];

  // Dynamic Lucide Icon Resolver
  const resolveIcon = (iconName: string) => {
    const IconComp = LucideIconsMap[iconName] || CheckCircle2;
    return <IconComp size={18} />;
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut', staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <section className="prod-tabs-section" id="product-tabs-section">
      <div className="container">
        
        {/* Navigation Tabs Bar */}
        <div className="tabs-nav-wrapper glass">
          <div className="tabs-nav-list" role="tablist">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-btn-${tab.id}`}
                  className={`tab-nav-btn ${isActive ? 'active' : ''}`}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="tab-btn-icon-wrapper">
                    {resolveIcon(tab.icon)}
                  </span>
                  <span className="tab-btn-text">{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="active-tab-indicator"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Tab Body Render */}
        <div className="tab-body-viewport">
          <AnimatePresence mode="wait">
            
            {/* 1. FEATURES TAB */}
            {activeTab === 'features' && (
              <motion.div
                key="features-tab"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -10 }}
                className="tab-pane-content features-pane"
              >
                <div className="features-bullets-grid">
                  {product.features.map((feature, idx) => (
                    <motion.div 
                      key={idx} 
                      className="bullet-item-card glass"
                      variants={itemVariants}
                    >
                      <div className="bullet-icon-wrapper">
                        {resolveIcon(feature.iconName)}
                      </div>
                      <div className="bullet-details">
                        <h4>{feature.title}</h4>
                        <p>{feature.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 2. SPECIFICATIONS TAB */}
            {activeTab === 'specifications' && (
              <motion.div
                key="specs-tab"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -10 }}
                className="tab-pane-content specs-pane"
              >
                <div className="specs-table-wrapper glass">
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Technical Specifications Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.technicalSpecifications.map((spec, idx) => (
                        <tr key={idx}>
                          <td className="spec-param-name">{spec.parameter}</td>
                          <td className="spec-param-value">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* 3. APPLICATIONS TAB */}
            {activeTab === 'applications' && (
              <motion.div
                key="apps-tab"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -10 }}
                className="tab-pane-content apps-pane"
              >
                <div className="apps-cards-grid">
                  {product.applications.map((app, idx) => (
                    <motion.div 
                      key={idx} 
                      className="app-card glass"
                      variants={itemVariants}
                      whileHover={{ y: -6, transition: { duration: 0.2 } }}
                    >
                      <div className="app-card-header">
                        <div className="app-icon-box">
                          {resolveIcon(app.iconName)}
                        </div>
                        <h4>{app.title}</h4>
                      </div>
                      <p className="app-card-desc">{app.description}</p>
                      <div className="app-card-footer">
                        <span className="app-card-badge">Industry Solution</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 4. DOWNLOADS TAB */}
            {activeTab === 'downloads' && (
              <motion.div
                key="downloads-tab"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -10 }}
                className="tab-pane-content downloads-pane"
              >
                <div className="downloads-grid-layout">
                  {product.downloads.map((doc, idx) => {
                    const fileName =
                      doc.fileUrl.split('/').pop() || `${product.slug}-datasheet.pdf`;
                    return (
                      <motion.div 
                        key={idx} 
                        className="download-card glass"
                        variants={itemVariants}
                      >
                        <div className="download-info-section">
                          <div className="download-doc-icon">
                            <FileText size={28} />
                          </div>
                          <div className="download-text-details">
                            <h4>{doc.title}</h4>
                            <p>{doc.description}</p>
                            <span className="file-size-badge">{doc.fileSize}</span>
                          </div>
                        </div>
                        <div className="download-actions-row">
                          <a 
                            href={doc.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-download-action"
                          >
                            <Download size={16} />
                            <span>Open / Download PDF</span>
                          </a>
                          <a
                            href={doc.fileUrl}
                            download={fileName}
                            className="btn-preview-action"
                          >
                            <ExternalLink size={15} />
                            <span>Save File</span>
                          </a>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default ProductTabs;
