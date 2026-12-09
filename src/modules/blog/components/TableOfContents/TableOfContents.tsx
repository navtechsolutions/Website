import React, { useEffect, useState } from 'react';
import { BlogContentBlock } from '../../types/blog';

interface TableOfContentsProps {
  content: BlogContentBlock[];
}

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

const TableOfContents: React.FC<TableOfContentsProps> = ({ content }) => {
  const [activeId, setActiveId] = useState<string>('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Extract all headings from structured blocks
  const headings: TOCItem[] = content
    .filter((block) => block.type === 'heading' && block.text)
    .map((block) => {
      const text = block.text || '';
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      return {
        id,
        text,
        level: block.level || 2
      };
    });

  // Track active heading on scroll using IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-80px 0px -60% 0px', // Top offset matches floating navigation height
      threshold: 0
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) observer.observe(element);
    });

    return () => {
      headings.forEach((heading) => {
        const element = document.getElementById(heading.id);
        if (element) observer.unobserve(element);
      });
    };
  }, [content]);

  if (headings.length === 0) return null;

  const handleLinkClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset scrolling slightly to avoid heading being hidden under sticky navbar
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div style={containerStyle} className="toc-widget-container">
      {/* Desktop TOC Sidebar */}
      <div className="desktop-toc">
        <h4 style={titleStyle}>Table of Contents</h4>
        <ul style={listStyle}>
          {headings.map((heading) => {
            const isActive = activeId === heading.id;
            return (
              <li 
                key={heading.id} 
                style={{ 
                  ...itemStyle, 
                  paddingLeft: heading.level === 3 ? '1rem' : heading.level === 4 ? '2rem' : '0' 
                }}
              >
                <a
                  href={`#${heading.id}`}
                  onClick={(e) => handleLinkClick(heading.id, e)}
                  style={{
                    ...linkStyle,
                    color: isActive ? '#1e40af' : '#475569',
                    fontWeight: isActive ? 700 : 500,
                    borderLeft: isActive ? '2.5px solid #1e40af' : '2px solid #e2e8f0',
                  }}
                  className={`toc-link ${isActive ? 'active' : ''}`}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile Toggleable TOC Accordion (Future proof responsive wrapper) */}
      <div className="mobile-toc-wrapper glass" style={mobileWrapperStyle}>
        <button 
          style={mobileBtnStyle} 
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-expanded={isMobileOpen}
        >
          <span>Table of Contents</span>
          <span style={{ 
            transform: isMobileOpen ? 'rotate(180deg)' : 'rotate(0deg)', 
            transition: 'transform 0.2s ease',
            fontSize: '0.75rem'
          }}>▼</span>
        </button>
        {isMobileOpen && (
          <ul style={{ ...listStyle, padding: '1rem', borderTop: '1px solid #e2e8f0' }}>
            {headings.map((heading) => {
              const isActive = activeId === heading.id;
              return (
                <li 
                  key={heading.id} 
                  style={{ 
                    ...itemStyle, 
                    paddingLeft: heading.level === 3 ? '1rem' : heading.level === 4 ? '2rem' : '0' 
                  }}
                >
                  <a
                    href={`#${heading.id}`}
                    onClick={(e) => handleLinkClick(heading.id, e)}
                    style={{
                      ...linkStyle,
                      color: isActive ? '#1e40af' : '#475569',
                      fontWeight: isActive ? 700 : 500,
                    }}
                  >
                    {heading.text}
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

// Styling tokens for premium dark visual hierarchy
const containerStyle: React.CSSProperties = {
  width: '100%',
  fontFamily: 'system-ui, -apple-system, sans-serif',
  padding: '1.25rem',
  borderRadius: '14px',
  backgroundColor: '#f8faff',
  border: '1.5px solid #e2e8f0',
};

const titleStyle: React.CSSProperties = {
  fontSize: '0.82rem',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  color: '#1e40af',
  marginBottom: '1rem',
  fontWeight: 700,
};

const listStyle: React.CSSProperties = {
  listStyle: 'none',
  padding: 0,
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '0.6rem',
};

const itemStyle: React.CSSProperties = {
  margin: 0,
};

const linkStyle: React.CSSProperties = {
  textDecoration: 'none',
  fontSize: '0.875rem',
  padding: '0.15rem 0 0.15rem 0.75rem',
  display: 'block',
  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
  lineHeight: '1.4',
};

const mobileWrapperStyle: React.CSSProperties = {
  display: 'none',
  borderRadius: '10px',
  overflow: 'hidden',
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
};

const mobileBtnStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  padding: '0.85rem 1rem',
  backgroundColor: '#f8faff',
  border: 'none',
  color: '#0f172a',
  fontSize: '0.9rem',
  fontWeight: 700,
  cursor: 'pointer',
  textAlign: 'left',
};

export default TableOfContents;
