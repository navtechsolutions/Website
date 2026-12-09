import React, { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getProductBySlug } from '../data/products';
import ProductSEO from '../components/seo/ProductSEO';
import ProductHero from '../components/ProductHero/ProductHero';
import ProductFeatures from '../components/ProductFeatures/ProductFeatures';
import ProductTabs from '../components/ProductTabs/ProductTabs';
import ProductFAQ from '../components/ProductFAQ/ProductFAQ';
import ProductCTA from '../components/ProductCTA/ProductCTA';

const ProductTemplate: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  // Scroll immediately to the top of the viewport when the slug changes to guarantee a clean layout mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [slug]);

  // Safe fallback redirect if the requested product slug is invalid
  if (!product) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="product-template-page" style={{ overflow: 'hidden' }}>
      {/* 1. Dynamic Meta Header & Schema Manager */}
      <ProductSEO product={product} />

      {/* 2. Hero Section (Title, Subtitle, Highlights Accordion, CTAs) */}
      <ProductHero key={`hero-${product.id}`} product={product} />

      {/* 3. Hardware Feature Connections Diagram */}
      <ProductFeatures key={`feat-${product.id}`} product={product} />

      {/* 4. Dynamic Content Tabs (Features, Specifications, Applications, Downloads) */}
      <ProductTabs key={`tabs-${product.id}`} product={product} />

      {/* 5. Product-Specific Frequently Asked Questions */}
      <ProductFAQ key={`faq-${product.id}`} product={product} />

      {/* 6. Conversion Billboard CTA */}
      <ProductCTA key={`cta-${product.id}`} product={product} />
    </main>
  );
};

export default ProductTemplate;
