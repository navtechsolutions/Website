import React from 'react';
import { Search } from 'lucide-react';
import './BlogHero.css';

interface BlogHeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

const categories = [
  'All',
  'Fleet Management',
  'GPS',
  'AI',
  'IoT',
  'School Bus',
  'Waste Management',
  'Cold Chain',
  'Mining',
  'Logistics',
  'Agriculture'
];

const BlogHero: React.FC<BlogHeroProps> = ({
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory
}) => {
  return (
    <section className="blog-hero-section">
      {/* Visual background glows */}
      <div className="blog-hero-glows">
        <div className="blog-glow-1"></div>
        <div className="blog-glow-2"></div>
        <div className="blog-grid-overlay"></div>
      </div>

      <div className="container blog-hero-container">
        <div className="blog-hero-content">
          <h1 className="blog-hero-title">
            NavTech Solutions <span className="text-gradient">Blog</span>
          </h1>
          <p className="blog-hero-subtitle">
            Latest insights on Fleet Management, GPS Tracking, IoT, AI, Industrial Automation, Vehicle Safety, Logistics, Waste Management, Cold Chain, Mining, School Transport, and Fuel Monitoring.
          </p>

          {/* 🔍 Search Input Widget */}
          <div className="blog-search-wrapper glass">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search articles by title, tags, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="blog-search-input"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')} 
                className="clear-search-btn"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* 🏷️ Filter Chips Bar */}
          <div className="blog-categories-bar">
            <div className="categories-scroll-container">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`category-chip ${isActive ? 'active' : ''}`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BlogHero;
