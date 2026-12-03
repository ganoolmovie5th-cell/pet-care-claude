import { useEffect } from 'react';

// Crawlers that run JS see per-route meta; index.html holds the default for "/".
export function usePageMeta(title: string, description: string, path: string, index = true) {
  useEffect(() => {
    const prev = document.title;
    document.title = title;
    const set = (sel: string, make: () => HTMLElement, attr: string, val: string) => {
      let el = document.head.querySelector<HTMLElement>(sel);
      if (!el) {
        el = make();
        document.head.appendChild(el);
      }
      el.setAttribute(attr, val);
    };
    const meta = (name: string) => () => Object.assign(document.createElement('meta'), { name });
    set('meta[name="description"]', meta('description'), 'content', description);
    set('meta[name="robots"]', meta('robots'), 'content', index ? 'index, follow' : 'noindex');
    set(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
      'href',
      `https://www.pet-care.web.id${path}`,
    );
    return () => {
      document.title = prev;
    };
  }, [title, description, path, index]);
}
