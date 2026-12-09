import React, { useEffect } from 'react';
import { Product } from '../../types/product';

interface ProductSEOProps {
  product: Product;
}

const ProductSEO: React.FC<ProductSEOProps> = ({ product }) => {
  useEffect(() => {
    if (!product || !product.seo) return;

    const originalTitle = document.title;
    
    // 1. Update Document Title
    document.title = product.seo.title || `${product.name} | NavTech Solutions`;

    // Helper to get or create a meta tag
    const setMetaTag = (attrName: string, attrValue: string, content: string) => {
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
    const setLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
      return element;
    };

    const currentUrl = `${window.location.origin}/products/${product.slug}`;

    // 2. Set Meta Description & Keywords
    setMetaTag('name', 'description', product.seo.description);
    if (product.seo.keywords && product.seo.keywords.length > 0) {
      setMetaTag('name', 'keywords', product.seo.keywords.join(', '));
    }

    // 3. Set Canonical Link
    setLinkTag('canonical', currentUrl);

    // 4. Set Open Graph (Facebook / LinkedIn)
    setMetaTag('property', 'og:title', product.seo.title);
    setMetaTag('property', 'og:description', product.seo.description);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', currentUrl);
    setMetaTag('property', 'og:image', `${window.location.origin}${product.heroImage}`);

    // 5. Set Twitter Cards
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', product.seo.title);
    setMetaTag('name', 'twitter:description', product.seo.description);
    setMetaTag('name', 'twitter:image', `${window.location.origin}${product.heroImage}`);

    // 6. Inject Schema.org JSON-LD Microdata (Product and Breadcrumb)
    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          'name': product.name,
          'image': `${window.location.origin}${product.heroImage}`,
          'description': product.description,
          'sku': product.id,
          'brand': {
            '@type': 'Brand',
            'name': 'Navtech Solutions'
          },
          'offers': {
            '@type': 'AggregateOffer',
            'priceCurrency': 'INR',
            'lowPrice': '0',
            'priceConstraint': 'Contact for pricing',
            'url': currentUrl,
            'seller': {
              '@type': 'Organization',
              'name': 'Navtech Solutions'
            }
          }
        },
        {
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
              'name': 'Products',
              'item': `${window.location.origin}#products`
            },
            {
              '@type': 'ListItem',
              'position': 3,
              'name': product.name,
              'item': currentUrl
            }
          ]
        }
      ]
    };

    const scriptId = `schema-jsonld-product-${product.slug}`;
    let scriptElement = document.getElementById(scriptId) as HTMLScriptElement | null;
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
    };
  }, [product]);

  return null; // Side-effect only component
};

export default ProductSEO;
