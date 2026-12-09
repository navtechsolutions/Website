import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { blogs } from '../../data/blogs';

interface RelatedPostsProps {
  currentSlug: string;
  relatedSlugs: string[];
  category: string;
}

const RelatedPosts: React.FC<RelatedPostsProps> = ({ currentSlug, relatedSlugs, category }) => {
  // 1. Fetch posts by explicit slug matches
  let matches = blogs.filter((blog) => relatedSlugs.includes(blog.slug) && blog.slug !== currentSlug);

  // 2. If fewer than 3 matches, pad with posts from the same category
  if (matches.length < 3) {
    const categoryMatches = blogs.filter(
      (blog) => blog.category === category && blog.slug !== currentSlug && !matches.some((m) => m.slug === blog.slug)
    );
    matches = [...matches, ...categoryMatches];
  }

  // 3. Limit to max 3 items
  const displayPosts = matches.slice(0, 3);

  if (displayPosts.length === 0) return null;

  return (
    <section style={sectionStyle} className="blog-related-section">
      <h3 style={sectionTitleStyle}>Related Articles</h3>
      <div style={gridStyle}>
        {displayPosts.map((post) => (
          <article key={post.id} style={cardStyle} className="related-post-card glass">
            <div style={imageWrapperStyle}>
              {/* ===================================================
              // RELATED POST THUMBNAIL
              // Replace image from public/images/blogs/
              // by changing thumbnail in blogs.ts
              // =================================================== */}
              <img 
                src={post.thumbnail || post.coverImage} 
                alt={post.title} 
                style={imageStyle} 
                loading="lazy"
              />
              <span style={badgeStyle}>{post.category}</span>
            </div>
            
            <div style={bodyStyle}>
              <h4 style={titleStyle}>
                <Link to={`/blog/${post.slug}`} style={titleLinkStyle}>
                  {post.title}
                </Link>
              </h4>
              <p style={excerptStyle}>{post.excerpt}</p>
              
              <div style={footerStyle}>
                <span style={timeStyle}>
                  <Clock size={12} style={{ marginRight: '4px' }} />
                  {post.readingTime}
                </span>
                <Link to={`/blog/${post.slug}`} style={actionLinkStyle}>
                  Read <ArrowRight size={12} style={{ marginLeft: '4px' }} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

const sectionStyle: React.CSSProperties = {
  marginTop: '4rem',
  paddingTop: '3rem',
  borderTop: '1.5px solid #e2e8f0',
  fontFamily: 'system-ui, -apple-system, sans-serif',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  color: '#0f172a',
  marginBottom: '2rem',
  fontWeight: 800,
  letterSpacing: '-0.02em',
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '1.5rem',
};

const cardStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '14px',
  overflow: 'hidden',
  border: '1.5px solid #e2e8f0',
  backgroundColor: '#ffffff',
  boxShadow: '0 4px 16px rgba(30, 64, 175, 0.05)',
  transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
};

const imageWrapperStyle: React.CSSProperties = {
  position: 'relative',
  paddingTop: '56.25%',
  width: '100%',
  overflow: 'hidden',
};

const imageStyle: React.CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

const badgeStyle: React.CSSProperties = {
  position: 'absolute',
  top: '0.75rem',
  left: '0.75rem',
  padding: '0.25rem 0.65rem',
  fontSize: '0.72rem',
  fontWeight: 700,
  color: '#1e40af',
  backgroundColor: 'rgba(255, 255, 255, 0.94)',
  border: '1px solid #bfdbfe',
  borderRadius: '100px',
};

const bodyStyle: React.CSSProperties = {
  padding: '1.25rem',
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
};

const titleStyle: React.CSSProperties = {
  margin: '0 0 0.5rem 0',
  fontSize: '1.05rem',
  fontWeight: 700,
  lineHeight: '1.4',
};

const titleLinkStyle: React.CSSProperties = {
  color: '#0f172a',
  textDecoration: 'none',
  transition: 'color 0.2s ease',
};

const excerptStyle: React.CSSProperties = {
  margin: '0 0 1.25rem 0',
  fontSize: '0.84rem',
  color: '#475569',
  lineHeight: '1.55',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
};

const footerStyle: React.CSSProperties = {
  marginTop: 'auto',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingTop: '0.75rem',
  borderTop: '1px solid #f1f5f9',
};

const timeStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  fontSize: '0.76rem',
  color: '#64748b',
};

const actionLinkStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  fontSize: '0.82rem',
  fontWeight: 700,
  color: '#1e40af',
  textDecoration: 'none',
};

export default RelatedPosts;
