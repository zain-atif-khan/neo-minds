import { useEffect } from 'react';

/**
 * Dynamic SEO Head Manager
 * Updates document title, meta description, canonical link, OpenGraph tags,
 * and injects structured JSON-LD data dynamically per route.
 */
export default function SEOHead({
  title,
  description,
  canonicalUrl,
  ogType = 'website',
  ogImage = '/images/neo_minds_logo.png',
  schema,
}) {
  useEffect(() => {
    // 1. Update Document Title
    if (title) {
      document.title = title;
    }

    // 2. Helper to set or create meta tags
    const setMetaTag = (selector, attributeName, attributeValue, content) => {
      let meta = document.querySelector(selector);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attributeName, attributeValue);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Description
    if (description) {
      setMetaTag('meta[name="description"]', 'name', 'description', description);
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
      setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }

    // Title OpenGraph
    if (title) {
      setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
      setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    }

    // Type
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);

    // Image
    if (ogImage) {
      const fullImageUrl = ogImage.startsWith('http')
        ? ogImage
        : `${window.location.origin}${ogImage}`;
      setMetaTag('meta[property="og:image"]', 'property', 'og:image', fullImageUrl);
      setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', fullImageUrl);
    }

    // Twitter Card
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');

    // 3. Canonical Link
    const currentUrl = canonicalUrl
      ? (canonicalUrl.startsWith('http') ? canonicalUrl : `${window.location.origin}${canonicalUrl}`)
      : window.location.href;

    setMetaTag('meta[property="og:url"]', 'property', 'og:url', currentUrl);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentUrl);

    // 4. Structured Data (JSON-LD)
    let schemaScript = document.getElementById('neominds-schema-jsonld');
    if (schema) {
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.id = 'neominds-schema-jsonld';
        schemaScript.type = 'application/ld+json';
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(schema);
    } else if (schemaScript) {
      schemaScript.remove();
    }
  }, [title, description, canonicalUrl, ogType, ogImage, schema]);

  return null;
}

