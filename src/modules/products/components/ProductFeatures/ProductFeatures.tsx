import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { 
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
} from 'lucide-react';
import { Product } from '../../types/product';
import './ProductFeatures.css';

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


interface ProductFeaturesProps {
  product: Product;
}

interface ConnectionLine {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  labelPosition: 'left' | 'right' | 'top' | 'bottom';
}

const ProductFeatures: React.FC<ProductFeaturesProps> = ({ product }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [lines, setLines] = useState<ConnectionLine[]>([]);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 992);

  // Dynamic line calculator based on element bounding boxes
  const calculateLines = () => {
    if (!containerRef.current || !imageRef.current || window.innerWidth <= 992) {
      setLines([]);
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const imageRect = imageRef.current.getBoundingClientRect();

    const newLines = product.features.map((feature, idx) => {
      const card = cardsRef.current[idx];
      if (!card || !feature.coordinates) return null;
      const cardRect = card.getBoundingClientRect();

      const pos = feature.coordinates.labelPosition;
      const isLeftCol = pos === 'left' || pos === 'top';
      
      // Calculate start coordinate on the actual column inner edge of the card
      let startX = cardRect.left - containerRect.left;
      const startY = cardRect.top - containerRect.top + cardRect.height / 2;

      if (isLeftCol) {
        startX += cardRect.width; // right edge of left-column card
      }

      // Calculate end coordinate on the image canvas
      const endX = imageRect.left - containerRect.left + (imageRect.width * feature.coordinates.x) / 100;
      const endY = imageRect.top - containerRect.top + (imageRect.height * feature.coordinates.y) / 100;

      return {
        startX,
        startY,
        endX,
        endY,
        labelPosition: isLeftCol ? 'left' : 'right'
      };
    });

    setLines(newLines.filter((l): l is ConnectionLine => l !== null));
  };

  useEffect(() => {
    cardsRef.current = [];
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 992);
      calculateLines();
    };

    calculateLines();
    const t1 = setTimeout(calculateLines, 100);
    const t2 = setTimeout(calculateLines, 300);
    const t3 = setTimeout(calculateLines, 600);
    const t4 = setTimeout(calculateLines, 1000);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      observer = new ResizeObserver(() => {
        calculateLines();
      });
      observer.observe(containerRef.current);
      if (imageRef.current) {
        observer.observe(imageRef.current);
      }
    }

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      if (observer) observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [product.id, isDesktop]);

  // Dynamic Lucide Icon Resolver
  const renderIcon = (iconName: string) => {
    const IconComp = LucideIconsMap[iconName] || Cpu;
    return <IconComp size={20} />;
  };

  return (
    <section className="prod-features-section" id="product-schematic-section">
      <div className="features-grid-overlay">
        <div className="telemetry-grid-pattern"></div>
        <div className="glow-point glow-left"></div>
        <div className="glow-point glow-right"></div>
      </div>

      <div className="container">
        <div className="features-header">
          <h2 className="features-section-title">
            Intelligent <span className="text-gradient">Hardware Architecture</span>
          </h2>
          <p className="features-section-subtitle">
            Engineered with high-grade electrical layouts and telemetry components to ensure continuous performance.
          </p>
        </div>

        {/* =======================================================
        // PRODUCT FEATURE DIAGRAM
        // Replace diagram elements by modifying features array inside products.ts
        // ======================================================= */}
        <div className="schematic-viewport-wrapper" ref={containerRef}>
          {/* Animated Connection Lines (Desktop Only) */}
          {isDesktop && (
            <svg className="schematic-svg-overlay" aria-hidden="true">
              {lines.map((line, idx) => {
                // Curved Path Calculation
                const dx = Math.abs(line.endX - line.startX);
                const controlX1 = line.startX + (line.labelPosition === 'left' ? dx * 0.4 : -dx * 0.4);
                const controlX2 = line.endX + (line.labelPosition === 'left' ? -dx * 0.2 : dx * 0.2);
                
                const pathD = `M ${line.startX} ${line.startY} C ${controlX1} ${line.startY}, ${controlX2} ${line.endY}, ${line.endX} ${line.endY}`;

                return (
                  <g key={idx}>
                    {/* Background faint path for contrast */}
                    <path
                      d={pathD}
                      fill="none"
                      stroke="rgba(30, 64, 175, 0.1)"
                      strokeWidth={3}
                    />
                    {/* Main animated glowing path */}
                    <motion.path
                      d={pathD}
                      fill="none"
                      stroke="url(#line-grad-primary)"
                      strokeWidth={2}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.0, delay: idx * 0.1, ease: 'easeOut' }}
                    />
                    {/* Anchor point at the card interface */}
                    <circle
                      cx={line.startX}
                      cy={line.startY}
                      r={4}
                      fill="var(--color-royal)"
                    />
                    {/* Pulse point target on the image */}
                    <motion.circle
                      cx={line.endX}
                      cy={line.endY}
                      r={5}
                      fill="var(--color-royal)"
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.4, 1] }}
                      transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                    />
                    <motion.circle
                      cx={line.endX}
                      cy={line.endY}
                      r={10}
                      fill="none"
                      stroke="var(--color-royal)"
                      strokeWidth={1.5}
                      animate={{ scale: [1, 2.2], opacity: [0.8, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: idx * 0.3 }}
                    />
                  </g>
                );
              })}
              <defs>
                <linearGradient id="line-grad-primary" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e40af" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0.9" />
                </linearGradient>
              </defs>
            </svg>
          )}

          {/* Features Layout Grid */}
          <div className="schematic-layout-grid">
            {/* Left Column Features */}
            <div className="schematic-col col-left">
              {product.features
                .map((feature, idx) => ({ feature, idx }))
                .filter(({ feature }) => feature.coordinates?.labelPosition === 'left' || feature.coordinates?.labelPosition === 'top')
                .map(({ feature, idx }) => (
                  <div
                    key={idx}
                    className="feature-node-card glass"
                    ref={(el) => { cardsRef.current[idx] = el; }}
                  >
                    <div className="node-icon-box color-blue">
                      {renderIcon(feature.iconName)}
                    </div>
                    <div className="node-content">
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
            </div>

            {/* Central Product Image */}
            <div className="schematic-center-visual">
              <div className="hud-radar-background"></div>
              <img
                src={product.heroImage}
                alt={`${product.name} Hardware Assembly Schematic`}
                className="center-schematic-img"
                ref={imageRef}
                onLoad={calculateLines}
              />
            </div>

            {/* Right Column Features */}
            <div className="schematic-col col-right">
              {product.features
                .map((feature, idx) => ({ feature, idx }))
                .filter(({ feature }) => feature.coordinates?.labelPosition === 'right' || feature.coordinates?.labelPosition === 'bottom')
                .map(({ feature, idx }) => (
                  <div
                    key={idx}
                    className="feature-node-card glass"
                    ref={(el) => { cardsRef.current[idx] = el; }}
                  >
                    <div className="node-icon-box color-emerald">
                      {renderIcon(feature.iconName)}
                    </div>
                    <div className="node-content">
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;
