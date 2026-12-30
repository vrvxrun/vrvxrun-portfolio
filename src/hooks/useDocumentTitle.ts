import { useEffect } from 'react';

interface DocumentTitleOptions {
  noIndex?: boolean;
  canonicalPath?: string;
}

const SITE_ORIGIN = 'https://vrvarun.pages.dev';

export function useDocumentTitle(
  title: string,
  description?: string,
  options?: DocumentTitleOptions
) {
  useEffect(() => {
    document.title = title;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }

    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', options?.noIndex ? 'noindex, nofollow' : 'index, follow');

    const path = options?.canonicalPath;
    if (path !== undefined) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      const normalized = path.startsWith('/') ? path : `/${path}`;
      canonical.setAttribute('href', `${SITE_ORIGIN}${normalized}`);
    }
  }, [title, description, options?.noIndex, options?.canonicalPath]);
}
