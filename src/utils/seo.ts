export interface SeoMetaProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  canonicalUrl?: string;
}

/**
 * Sets HTML meta tags for SEO and social media.
 *
 * @param {Object} options - Options to set meta tags.
 * @param {string} options.title - Page title.
 * @param {string} options.description - Page description.
 * @param {string} [options.keywords] - Page keywords.
 * @param {string} [options.image] - Page image.
 * @param {string} [options.url] - Page canonical URL.
 * @param {string} [options.canonicalUrl] - Page canonical URL.
 */
export function setMetaTags({
  title,
  description,
  keywords,
  image,
  url,
  canonicalUrl,
}: SeoMetaProps) {
  if (title) {
    document.title = title;
    setOrUpdateMetaTag('og:title', title);
    setOrUpdateMetaTag('twitter:title', title);
  }

  if (description) {
    setOrUpdateMetaTag('description', description);
    setOrUpdateMetaTag('og:description', description);
    setOrUpdateMetaTag('twitter:description', description);
  }

  if (keywords) {
    setOrUpdateMetaTag('keywords', keywords);
  }

  if (image) {
    setOrUpdateMetaTag('og:image', image);
    setOrUpdateMetaTag('twitter:image', image);
  }

  if (url) {
    setOrUpdateMetaTag('og:url', url);
  }

  // Open Graph & Twitter card
  setOrUpdateMetaTag('og:type', 'website');
  setOrUpdateMetaTag('twitter:card', 'summary_large_image');
  if (canonicalUrl) {
    setCanonical(canonicalUrl);
  }
}

function setOrUpdateMetaTag(nameOrProperty: string, content: string) {
  const selector = nameOrProperty.startsWith('og:') || nameOrProperty.startsWith('twitter:')
    ? `meta[property="${nameOrProperty}"]`
    : `meta[name="${nameOrProperty}"]`;

  let element = document.head.querySelector(selector) as HTMLMetaElement;

  if (!element) {
    element = document.createElement('meta');
    if (nameOrProperty.startsWith('og:') || nameOrProperty.startsWith('twitter:')) {
      element.setAttribute('property', nameOrProperty);
    } else {
      element.setAttribute('name', nameOrProperty);
    }
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);

}
 function setCanonical(url: string) {
  let link = document.querySelector("link[rel='canonical']") as HTMLLinkElement;

  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }

  link.setAttribute('href', url);
}
