import React, { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import ReadingProgress from '../components/ReadingProgress/ReadingProgress';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb';
import BlogSEO from '../components/SEO/BlogSEO';
import BlogContent from '../components/BlogContent/BlogContent';
import TableOfContents from '../components/TableOfContents/TableOfContents';
import AuthorCard from '../components/AuthorCard/AuthorCard';
import BlogShare from '../components/BlogShare/BlogShare';
import FAQAccordion from '../components/FAQAccordion/FAQAccordion';
import RelatedPosts from '../components/RelatedPosts/RelatedPosts';
import { getBlogBySlug } from '../data/blogs';
import { Calendar, Clock } from 'lucide-react';
import './BlogDetailsPage.css';

const BlogDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const blog = slug ? getBlogBySlug(slug) : undefined;

  // Scroll immediately to the top when slug changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  // Safe redirect if the requested article slug does not exist
  if (!blog) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <article className="blog-details-page">
      {/* 1. Dynamic Head Meta and JSON-LD schema builder */}
      <BlogSEO blog={blog} />

      {/* 2. Reading Progress Sticky bar */}
      <ReadingProgress />

      {/* Main Container */}
      <div className="container blog-details-container">
        
        {/* Breadcrumb links */}
        <Breadcrumb blogTitle={blog.title} />

        {/* Article Header */}
        <header className="blog-details-header">
          <span className="blog-header-category">{blog.category}</span>
          <h1 className="blog-header-title">{blog.title}</h1>
          
          <div className="blog-header-meta">
            <span className="meta-item">
              <Calendar size={14} />
              {blog.publishedDate}
            </span>
            <span className="meta-item">
              <Clock size={14} />
              {blog.readingTime}
            </span>
          </div>

          <div className="blog-cover-wrapper">
            {/* ===================================================
            // BLOG COVER IMAGE
            // Replace image from public/images/blogs/
            // by changing coverImage in blogs.ts
            // =================================================== */}
            <img 
              src={blog.coverImage} 
              alt={`${blog.title} Cover image`} 
              className="blog-details-cover"
              loading="eager" // Load eager since it's the primary above-the-fold content
            />
          </div>
        </header>

        {/* 3. Split content layout grid */}
        <div className="blog-details-layout">
          
          {/* Main left content column */}
          <div className="blog-main-column">
            
            {/* Rich Content Block Loops */}
            <BlogContent content={blog.content} />

            {/* Accordion FAQ block */}
            {blog.faq && blog.faq.length > 0 && (
              <FAQAccordion faq={blog.faq} />
            )}

            {/* Tag List Widget */}
            <div className="blog-tags-wrapper">
              <span className="tags-label">Tags:</span>
              <div className="tags-list">
                {blog.tags.map((tag) => (
                  <span key={tag} className="blog-tag-chip">
                    #{tag.replace(/\s+/g, '')}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Sticky Sidebar Right Column */}
          <aside className="blog-sidebar-column">
            <div className="sticky-sidebar-wrapper">
              
              {/* Dynamic Table of Contents */}
              <TableOfContents content={blog.content} />

              {/* Author metadata panel */}
              <AuthorCard 
                author={blog.author}
                publishedDate={blog.publishedDate}
                updatedDate={blog.updatedDate}
                readingTime={blog.readingTime}
              />

              {/* Social Link Share widget */}
              <BlogShare title={blog.title} slug={blog.slug} />

            </div>
          </aside>

        </div>

        {/* 4. Related articles section */}
        <RelatedPosts 
          currentSlug={blog.slug}
          relatedSlugs={blog.relatedPosts}
          category={blog.category}
        />

      </div>
    </article>
  );
};

export default BlogDetailsPage;
