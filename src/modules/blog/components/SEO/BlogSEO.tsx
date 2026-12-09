import React from 'react';
import { Blog } from '../../types/blog';

interface BlogSEOProps {
  blog: Blog;
}

const BlogSEO: React.FC<BlogSEOProps> = ({ blog }) => {
  const siteUrl = 'https://navtech.solutions';
  const canonicalUrl = `${siteUrl}/blog/${blog.slug}`;
  const coverImageAbs = blog.coverImage.startsWith('http') ? blog.coverImage : `${siteUrl}${blog.coverImage}`;

  // 1. Article / Technical Article Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${canonicalUrl}#article`,
    "isPartOf": {
      "@type": "WebPage",
      "@id": canonicalUrl,
      "url": canonicalUrl,
      "name": blog.seo.title
    },
    "headline": blog.title,
    "description": blog.seo.description,
    "image": [coverImageAbs],
    "datePublished": new Date(blog.publishedDate).toISOString(),
    "dateModified": blog.updatedDate ? new Date(blog.updatedDate).toISOString() : new Date(blog.publishedDate).toISOString(),
    "author": {
      "@type": "Person",
      "name": blog.author.name,
      "jobTitle": blog.author.role,
      "image": `${siteUrl}${blog.author.avatar}`
    },
    "publisher": {
      "@type": "Organization",
      "name": "NavTech Solutions",
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/images/logos/navtech-logo.png`
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl
    }
  };

  // 2. FAQ Schema
  const faqSchema = blog.faq && blog.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": blog.faq.map((q) => ({
      "@type": "Question",
      "name": q.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": q.answer
      }
    }))
  } : null;

  // 3. Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": siteUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": `${siteUrl}/blog`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": blog.title,
        "item": canonicalUrl
      }
    ]
  };

  return (
    <>
      {/* Structural Metadata (Hoisted by React 19 directly to document head) */}
      <title>{blog.seo.title}</title>
      <meta name="description" content={blog.seo.description} />
      <meta name="keywords" content={blog.seo.keywords.join(', ')} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph Meta Tags */}
      <meta property="og:locale" content="en_US" />
      <meta property="og:type" content="article" />
      <meta property="og:title" content={blog.seo.title} />
      <meta property="og:description" content={blog.seo.description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="NavTech Solutions" />
      <meta property="og:image" content={coverImageAbs} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/webp" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={blog.seo.title} />
      <meta name="twitter:description" content={blog.seo.description} />
      <meta name="twitter:image" content={coverImageAbs} />
      <meta name="twitter:creator" content="@NavTechSol" />

      {/* Structured Schema Injections */}
      <script type="application/ld+json">
        {JSON.stringify(articleSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>
      {faqSchema && (
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      )}
    </>
  );
};

export default BlogSEO;
