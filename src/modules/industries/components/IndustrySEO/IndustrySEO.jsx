import React, { useEffect } from 'react';

const IndustrySEO = ({ seo, title, slug }) => {
  useEffect(() => {
    if (!seo) return;

    // Save original tags to restore later (optional, but good practice)
    const originalTitle = document.title;
    
    // 1. Update Document Title
    document.title = seo.title || `${title} Fleet Solutions | NavTech Solutions`;

    // Helper to get or create a meta tag
    const setMetaTag = (attrName, attrValue, content) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
      return element;
    };

    // Helper to get or create a link tag
    const setLinkTag = (rel, href) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
      return element;
    };

    const currentUrl = `${window.location.origin}/industries/${slug}`;

    // 2. Set Meta Description & Keywords
    setMetaTag('name', 'description', seo.description);
    if (seo.keywords && seo.keywords.length > 0) {
      setMetaTag('name', 'keywords', seo.keywords.join(', '));
    }

    // 3. Set Canonical Link
    setLinkTag('canonical', currentUrl);

    // 4. Set Open Graph (Facebook / LinkedIn)
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', currentUrl);
    setMetaTag('property', 'og:image', `${window.location.origin}/images/logos/navtech-logo.png`);

    // 5. Set Twitter Cards
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);
    setMetaTag('name', 'twitter:image', `${window.location.origin}/images/logos/navtech-logo.png`);

    // 6. Inject Schema.org JSON-LD Microdata
    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'name': `${title} Solutions — NavTech Solutions`,
      'description': seo.description,
      'provider': {
        '@type': 'Organization',
        'name': 'NavTech Solutions',
        'url': window.location.origin,
        'logo': `${window.location.origin}/images/logos/navtech-logo.png`
      },
      'areaServed': 'Global',
      'url': currentUrl,
      'breadcrumb': {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': window.location.origin
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Industries',
            'item': `${window.location.origin}#industries-showcase`
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': title,
            'item': currentUrl
          }
        ]
      }
    };

    const scriptId = `schema-jsonld-${slug}`;
    let scriptElement = document.getElementById(scriptId);
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = scriptId;
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    scriptElement.textContent = JSON.stringify(schemaData);

    // Cleanup tags on unmount to prevent meta bleeding
    return () => {
      document.title = originalTitle;
      
      const scriptToRemove = document.getElementById(scriptId);
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
      
      // We don't necessarily delete the general metas to avoid empty headers on transition,
      // but we reset them to standard placeholders if wanted.
    };
  }, [seo, title, slug]);

  return null; // Side-effect only component
};

export default IndustrySEO;
