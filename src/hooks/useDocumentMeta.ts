import { useEffect } from 'react';

const DEFAULT_TITLE = 'Izad Systems';
const DEFAULT_DESCRIPTION =
  'Websites, 5-star Google review automation, and AI voice systems built to help local service businesses win more jobs.';

export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);

    return () => {
      document.title = DEFAULT_TITLE;
      const existing = document.querySelector('meta[name="description"]');
      if (existing) {
        existing.setAttribute('content', DEFAULT_DESCRIPTION);
      }
    };
  }, [title, description]);
}
