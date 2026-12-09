import React, { useState } from 'react';
import { Link2, Check } from 'lucide-react';

interface BlogShareProps {
  title: string;
  slug: string;
}

const BlogShare: React.FC<BlogShareProps> = ({ title, slug }) => {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${window.location.origin}/blog/${slug}`;

  const shareLinks = {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div style={containerStyle} className="share-widget glass">
      <h4 style={titleStyle}>Share Article</h4>
      <div style={actionsContainerStyle}>
        <a 
          href={shareLinks.linkedin} 
          target="_blank" 
          rel="noopener noreferrer" 
          style={iconLinkStyle} 
          className="share-icon-btn linkedin"
          title="Share on LinkedIn"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </a>
        
        <a 
          href={shareLinks.facebook} 
          target="_blank" 
          rel="noopener noreferrer" 
          style={iconLinkStyle} 
          className="share-icon-btn facebook"
          title="Share on Facebook"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
        </a>

        <a 
          href={shareLinks.twitter} 
          target="_blank" 
          rel="noopener noreferrer" 
          style={iconLinkStyle} 
          className="share-icon-btn twitter"
          title="Share on Twitter"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
          </svg>
        </a>

        <button 
          onClick={handleCopyLink} 
          style={btnCopyStyle} 
          className="share-icon-btn copy"
          title="Copy Link"
        >
          {copied ? <Check size={16} style={{ color: '#10b981' }} /> : <Link2 size={16} />}
        </button>
      </div>
    </div>
  );
};

const containerStyle: React.CSSProperties = {
  padding: '1rem 1.25rem',
  borderRadius: '14px',
  backgroundColor: '#f8faff',
  border: '1.5px solid #e2e8f0',
  fontFamily: 'system-ui, -apple-system, sans-serif',
};

const titleStyle: React.CSSProperties = {
  fontSize: '0.82rem',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  color: '#1e40af',
  marginBottom: '0.75rem',
  fontWeight: 700,
  margin: '0 0 0.75rem 0',
};

const actionsContainerStyle: React.CSSProperties = {
  display: 'flex',
  gap: '0.75rem',
};

const iconLinkStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '36px',
  height: '36px',
  borderRadius: '8px',
  backgroundColor: '#ffffff',
  border: '1.5px solid #dbeafe',
  color: '#1e40af',
  textDecoration: 'none',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
};

const btnCopyStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '36px',
  height: '36px',
  borderRadius: '8px',
  backgroundColor: '#ffffff',
  border: '1.5px solid #dbeafe',
  color: '#1e40af',
  cursor: 'pointer',
  padding: 0,
  transition: 'all 0.2s ease',
};

export default BlogShare;
