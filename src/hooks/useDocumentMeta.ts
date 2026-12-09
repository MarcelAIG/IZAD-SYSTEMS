import { useEffect } from 'react';

const DEFAULT_TITLE = 'IZAD SYSTEMS | More Reviews, More Trust, More Customers';
const DEFAULT_DESCRIPTION =
  'Fully managed Reputation Systems and Functional Websites for local service businesses. Collect more Google reviews automatically and turn website visitors into paying customers.';

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let meta = document.querySelector(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    return () => {
      document.title = DEFAULT_TITLE;
      upsertMeta('meta[name="description"]', 'name', 'description', DEFAULT_DESCRIPTION);
      upsertMeta('meta[property="og:title"]', 'property', 'og:title', DEFAULT_TITLE);
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', DEFAULT_DESCRIPTION);
      upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', DEFAULT_TITLE);
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', DEFAULT_DESCRIPTION);
    };
  }, [title, description]);
}
