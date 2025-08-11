import { useEffect, useRef } from 'react';

interface ScrollTriggerOptions {
  threshold?: number;
  rootMargin?: string;
  root?: Element | null;
}

export function useScrollTrigger(callback: () => void, enabled: boolean, options: ScrollTriggerOptions = {}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          callback();
        }
      },
      {
        threshold: options.threshold ?? 0,
        rootMargin: options.rootMargin ?? '0px',
        root: options.root ?? null,
      }
    );

    const el = ref.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [callback, enabled, options.threshold, options.rootMargin, options.root]);

  return ref;
}
