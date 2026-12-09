import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbProps {
  blogTitle?: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ blogTitle }) => {
  return (
    <nav aria-label="Breadcrumb" style={breadcrumbStyle}>
      <ol style={listStyle}>
        <li style={itemStyle}>
          <Link to="/" style={linkStyle}>
            <Home size={14} style={{ marginRight: '4px' }} />
            Home
          </Link>
        </li>
        <li style={separatorStyle}>
          <ChevronRight size={12} />
        </li>
        <li style={itemStyle}>
          <Link to="/blog" style={linkStyle}>
            Blog
          </Link>
        </li>
        {blogTitle && (
          <>
            <li style={separatorStyle}>
              <ChevronRight size={12} />
            </li>
            <li style={{ ...itemStyle, color: 'var(--color-primary, #0ea5e9)', fontWeight: 500 }} aria-current="page">
              <span style={textTruncStyle}>{blogTitle}</span>
            </li>
          </>
        )}
      </ol>
    </nav>
  );
};

// Clean styling configurations matching NavTech guidelines
const breadcrumbStyle: React.CSSProperties = {
  padding: '0.75rem 0',
  marginBottom: '1.5rem',
};

const listStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  listStyle: 'none',
  padding: 0,
  margin: 0,
  fontSize: '0.85rem',
  color: '#475569',
  fontFamily: 'system-ui, -apple-system, sans-serif',
};

const itemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
};

const linkStyle: React.CSSProperties = {
  color: '#1e40af',
  textDecoration: 'none',
  display: 'flex',
  alignItems: 'center',
  fontWeight: 500,
  transition: 'color 0.2s ease',
};

const separatorStyle: React.CSSProperties = {
  margin: '0 0.5rem',
  display: 'flex',
  alignItems: 'center',
  color: '#94a3b8',
};

const textTruncStyle: React.CSSProperties = {
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: '220px',
};

export default Breadcrumb;
