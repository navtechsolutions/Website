import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { Blog } from '../../types/blog';
import './BlogCard.css';

interface BlogCardProps {
  blog: Blog;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: 'spring' as const,
        stiffness: 80,
        damping: 15
      }
    }
  };

  return (
    <motion.article 
      className="blog-card glass"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      <div className="card-image-wrapper">
        {/* ===================================================
        // BLOG CARD THUMBNAIL
        // Replace image from public/images/blogs/
        // by changing thumbnail in blogs.ts
        // =================================================== */}
        <img 
          src={blog.thumbnail || blog.coverImage} 
          alt={blog.title} 
          className="card-thumbnail-img"
          loading="lazy"
        />
        <span className="card-category-badge">{blog.category}</span>
      </div>

      <div className="card-body-content">
        <h3 className="card-post-title">
          <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
        </h3>
        
        <p className="card-post-excerpt">{blog.excerpt}</p>
        
        <div className="card-meta-footer">
          <div className="meta-author-info">
            <span className="meta-author-name">{blog.author.name}</span>
          </div>
          
          <div className="meta-timestamp-row">
            <span className="meta-icon-item">
              <Calendar size={12} />
              {blog.publishedDate}
            </span>
            <span className="meta-icon-item">
              <Clock size={12} />
              {blog.readingTime}
            </span>
          </div>
        </div>

        <Link to={`/blog/${blog.slug}`} className="btn-read-more">
          <span>Read Full Article</span>
          <ArrowRight size={14} className="arrow-icon" />
        </Link>
      </div>
    </motion.article>
  );
};

export default BlogCard;
