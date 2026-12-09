import React from 'react';
import { BlogContentBlock } from '../../types/blog';
import './BlogContent.css';

interface BlogContentProps {
  content: BlogContentBlock[];
}

const BlogContent: React.FC<BlogContentProps> = ({ content }) => {
  return (
    <div className="blog-rich-content">
      {content.map((block, idx) => {
        switch (block.type) {
          case 'heading': {
            const HeadingTag = (`h${block.level || 2}`) as keyof React.JSX.IntrinsicElements;
            const headingId = block.text ? block.text.toLowerCase().replace(/[^a-z0-9]+/g, '-') : `h-${idx}`;
            return (
              <HeadingTag key={idx} id={headingId} className={`blog-heading h${block.level || 2}`}>
                {block.text}
              </HeadingTag>
            );
          }

          case 'paragraph':
            return (
              <p key={idx} className="blog-paragraph">
                {block.text}
              </p>
            );

          case 'list':
            return (
              <ul key={idx} className="blog-list">
                {block.items?.map((item, itemIdx) => (
                  <li key={itemIdx}>{item}</li>
                ))}
              </ul>
            );

          case 'quote':
            return (
              <blockquote key={idx} className="blog-blockquote">
                <span className="quote-mark">“</span>
                <p>{block.text}</p>
              </blockquote>
            );

          case 'callout':
            return (
              <div key={idx} className={`blog-callout ${block.calloutType || 'info'}`}>
                <div className="callout-indicator"></div>
                <p className="callout-text">{block.text}</p>
              </div>
            );

          case 'table':
            return (
              <div key={idx} className="blog-table-container glass">
                <table className="blog-table">
                  {block.headers && (
                    <thead>
                      <tr>
                        {block.headers.map((h, hIdx) => (
                          <th key={hIdx}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  {block.rows && (
                    <tbody>
                      {block.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  )}
                </table>
              </div>
            );

          case 'image':
            return (
              <figure key={idx} className="blog-figure">
                {/* ===================================================
                // BLOG INLINE IMAGE
                // Replace image from public/images/blogs/
                // by changing imageUrl in blogs.ts
                // =================================================== */}
                <img 
                  src={block.imageUrl} 
                  alt={block.caption || 'Blog illustration'} 
                  className="blog-inline-img"
                  loading="lazy"
                />
                {block.caption && <figcaption className="blog-figcaption">{block.caption}</figcaption>}
              </figure>
            );

          case 'code':
            return (
              <div key={idx} className="blog-code-container glass">
                <div className="code-header">
                  <span className="code-lang">{block.language || 'code'}</span>
                </div>
                <pre className="blog-pre">
                  <code>{block.code}</code>
                </pre>
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
};

export default BlogContent;
