import React, { useState } from 'react';
import { Author } from '../../types/blog';

interface AuthorCardProps {
  author: Author;
  publishedDate: string;
  updatedDate?: string;
  readingTime: string;
}

const AuthorCard: React.FC<AuthorCardProps> = ({ author, publishedDate, updatedDate, readingTime }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = author.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <div style={containerStyle} className="author-card glass">
      <div style={headerStyle}>
        {imgFailed || !author.avatar ? (
          <div className="avatar-fallback" style={{ ...avatarStyle, ...fallbackStyle, display: 'flex' }}>
            {initials}
          </div>
        ) : (
          <img
            src={author.avatar}
            alt={author.name}
            style={avatarStyle}
            onError={() => setImgFailed(true)}
          />
        )}

        <div style={infoStyle}>
          <h4 style={nameStyle}>{author.name}</h4>
          <span style={roleStyle}>{author.role}</span>
        </div>
      </div>

      <p style={bioStyle}>{author.bio}</p>

      <div style={metaGridStyle}>
        <div style={metaItemStyle}>
          <span style={metaLabelStyle}>Published</span>
          <span style={metaValueStyle}>{publishedDate}</span>
        </div>
        {updatedDate && (
          <div style={metaItemStyle}>
            <span style={metaLabelStyle}>Updated</span>
            <span style={metaValueStyle}>{updatedDate}</span>
          </div>
        )}
        <div style={metaItemStyle}>
          <span style={metaLabelStyle}>Reading Time</span>
          <span style={metaValueStyle}>{readingTime}</span>
        </div>
      </div>
    </div>
  );
};

const containerStyle: React.CSSProperties = {
  padding: '1.25rem',
  borderRadius: '14px',
  backgroundColor: '#f8faff',
  border: '1.5px solid #e2e8f0',
  fontFamily: 'system-ui, -apple-system, sans-serif',
};

const headerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  marginBottom: '1rem',
};

const avatarStyle: React.CSSProperties = {
  width: '50px',
  height: '50px',
  borderRadius: '50%',
  objectFit: 'cover',
  border: '1.5px solid #bfdbfe',
  boxShadow: '0 4px 12px rgba(30, 64, 175, 0.12)',
};

const fallbackStyle: React.CSSProperties = {
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#eff6ff',
  color: '#1e40af',
  fontSize: '1rem',
  fontWeight: 700,
};

const infoStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
};

const nameStyle: React.CSSProperties = {
  margin: 0,
  fontSize: '0.95rem',
  color: '#0f172a',
  fontWeight: 700,
};

const roleStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  color: '#1e40af',
  fontWeight: 600,
  marginTop: '2px',
};

const bioStyle: React.CSSProperties = {
  margin: '0 0 1rem 0',
  fontSize: '0.84rem',
  color: '#475569',
  lineHeight: '1.55',
};

const metaGridStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  paddingTop: '0.85rem',
  borderTop: '1px solid #e2e8f0',
};

const metaItemStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '0.78rem',
};

const metaLabelStyle: React.CSSProperties = {
  color: '#64748b',
};

const metaValueStyle: React.CSSProperties = {
  color: '#0f172a',
  fontWeight: 600,
};

export default AuthorCard;
