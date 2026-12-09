import React, { useState, useEffect } from 'react';
import BlogHero from '../components/BlogHero/BlogHero';
import FeaturedArticle from '../components/FeaturedArticle/FeaturedArticle';
import BlogCard from '../components/BlogCard/BlogCard';
import { blogs } from '../data/blogs';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './BlogListingPage.css';

const POSTS_PER_PAGE = 6;

const BlogListingPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  // Scroll to top on page mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Reset page number when search/category filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory]);

  // Dynamic filter query resolver (Title, excerpts, category, and tags matching)
  const filteredBlogs = blogs.filter((blog) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesQuery = query === '' ||
      blog.title.toLowerCase().includes(query) ||
      blog.excerpt.toLowerCase().includes(query) ||
      blog.category.toLowerCase().includes(query) ||
      blog.tags.some(tag => tag.toLowerCase().includes(query));

    const matchesCategory = activeCategory === 'All' ||
      blog.category.toLowerCase() === activeCategory.toLowerCase() ||
      blog.tags.some(tag => tag.toLowerCase() === activeCategory.toLowerCase());

    return matchesQuery && matchesCategory;
  });

  // Identify featured article on load (only when no active filter query is present on page 1)
  const isFilterActive = searchQuery !== '' || activeCategory !== 'All';
  const featuredBlog = !isFilterActive ? blogs.find(blog => blog.featured) : undefined;

  // Filter grid blogs to avoid rendering the featured blog twice
  const gridBlogs = featuredBlog 
    ? filteredBlogs.filter(blog => blog.slug !== featuredBlog.slug)
    : filteredBlogs;

  // Pagination calculation
  const totalPages = Math.ceil(gridBlogs.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedBlogs = gridBlogs.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <main className="blog-listing-page">
      {/* Page Title & Headings for SEO */}
      <h1 className="visually-hidden">NavTech Solutions Telematics & Fleet Management Blog</h1>

      <BlogHero 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <div className="container blog-listing-container">
        
        {/* Render Featured Article above grid (Only on first page when filters are idle) */}
        {featuredBlog && currentPage === 1 && (
          <div className="featured-section-wrapper">
            <FeaturedArticle blog={featuredBlog} />
          </div>
        )}

        {/* Blog Grid Section */}
        <section className="blog-grid-section">
          {filteredBlogs.length === 0 ? (
            <div className="no-results-card glass">
              <h3>No articles found</h3>
              <p>We couldn't find any articles matching your search query. Try checking your spelling or selecting another category.</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }} 
                className="reset-filters-btn"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              {isFilterActive && (
                <div className="filter-results-info">
                  Showing {filteredBlogs.length} {filteredBlogs.length === 1 ? 'article' : 'articles'} 
                  {activeCategory !== 'All' && <span> in <strong>{activeCategory}</strong></span>}
                  {searchQuery && <span> matching "<strong>{searchQuery}</strong>"</span>}
                </div>
              )}

              <div className="blog-cards-grid">
                {paginatedBlogs.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} />
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <nav className="blog-pagination" aria-label="Blog pagination">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="pagination-arrow-btn"
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <div className="pagination-numbers">
                    {Array.from({ length: totalPages }).map((_, idx) => {
                      const pageNum = idx + 1;
                      const isActive = currentPage === pageNum;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`pagination-number-btn ${isActive ? 'active' : ''}`}
                          aria-current={isActive ? 'page' : undefined}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="pagination-arrow-btn"
                    aria-label="Next page"
                  >
                    <ChevronRight size={16} />
                  </button>
                </nav>
              )}
            </>
          )}
        </section>

      </div>
    </main>
  );
};

export default BlogListingPage;
