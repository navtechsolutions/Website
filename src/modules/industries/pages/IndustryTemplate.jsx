import React, { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getIndustryBySlug } from '../data/industries';
import IndustrySEO from '../components/IndustrySEO/IndustrySEO';
import IndustryHero from '../components/IndustryHero/IndustryHero';
import IndustryOverview from '../components/IndustryOverview/IndustryOverview';
import IndustryDashboard from '../components/IndustryDashboard/IndustryDashboard';
import IndustryApp from '../components/IndustryApp/IndustryApp';
import IndustryAddon from '../components/IndustryAddon/IndustryAddon';
import IndustryAIS from '../components/IndustryAIS/IndustryAIS';
import IndustryFAQ from '../components/IndustryFAQ/IndustryFAQ';
import IndustryCTA from '../components/IndustryCTA/IndustryCTA';

const IndustryTemplate = () => {
  const { slug } = useParams();
  const industry = getIndustryBySlug(slug);

  // Scroll immediately to the top of the viewport when the slug changes to guarantee a clean layout mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  // Safe fallback redirect if the requested industry slug is invalid
  if (!industry) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="industry-template-page">
      {/* 1. Dynamic Meta Header Manager */}
      <IndustrySEO 
        seo={industry.seo} 
        title={industry.title} 
        slug={industry.slug} 
      />

      {/* 2. Hero Section */}
      <IndustryHero 
        key={`hero-${slug}`}
        title={industry.title} 
        subtitle={industry.subtitle} 
        image={industry.heroImage} 
        heroPoints={industry.heroPoints} 
      />

      {/* 3. General Overview Block */}
      <IndustryOverview 
        key={`overview-${slug}`}
        overview={industry.overview} 
        title={industry.title} 
      />

      {/* 4. Telematics Dashboard Showcase */}
      <IndustryDashboard 
        key={`dash-${slug}`}
        dashboard={industry.dashboard} 
        title={industry.title} 
      />

      {/* 5. Mobile Application Integration details */}
      <IndustryApp 
        key={`app-${slug}`}
        mobileApp={industry.mobileApp} 
        title={industry.title} 
      />

      {/* 6. Hardware Addon components */}
      <IndustryAddon 
        key={`addon-${slug}`}
        addons={industry.addons} 
        title={industry.title} 
      />

      {/* 6.5. AIS 140 Hardware Showcase */}
      <IndustryAIS 
        key={`ais-${slug}`}
        title={industry.title} 
      />

      {/* 7. Industry Specific Frequently Asked Questions */}
      <IndustryFAQ 
        key={`faq-${slug}`}
        faq={industry.faq} 
        title={industry.title} 
      />

      {/* 8. Conversion Billboard CTA */}
      <IndustryCTA 
        key={`cta-${slug}`}
        cta={industry.cta} 
        title={industry.title} 
      />
    </main>
  );
};

export default IndustryTemplate;
