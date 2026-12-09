import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { Blog } from '../../types/blog';
import './FeaturedArticle.css';

interface FeaturedArticleProps {
  blog: Blog;
}

const FeaturedArticle: React.FC<FeaturedArticleProps> = ({ blog }) => {
  return (
    <article className="featured-article glass">
      <div className="featured-image-side">
        {/* ===================================================
        // FEATURED ARTICLE IMAGE
        // Replace image from public/images/blogs/
        // by changing coverImage in blogs.ts
        // =================================================== */}
        <img 
          src={blog.coverImage} 
          alt={blog.title} 
          className="featured-cover-img"
          loading="eager" // Load eager since it's above the fold on listing page
        />
        <span className="featured-badge">Featured Article</span>
      </div>

      <div className="featured-content-side">
        <span className="featured-category">{blog.category}</span>
        
        <h2 className="featured-title">
          <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
        </h2>
        
        <p className="featured-excerpt">{blog.excerpt}</p>
        
        <div className="featured-meta-row">
          <div className="author-info">
            <span className="author-name">{blog.author.name}</span>
            <span className="author-role">{blog.author.role}</span>
          </div>

          <div className="meta-stats">
            <span className="meta-stat">
              <Calendar size={14} />
              {blog.publishedDate}
            </span>
            <span className="meta-stat">
              <Clock size={14} />
              {blog.readingTime}
            </span>
          </div>
        </div>

        <Link to={`/blog/${blog.slug}`} className="btn-featured-action">
          <span>Read Full Story</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
};

export default FeaturedArticle;
