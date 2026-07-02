import { useState, useEffect, useRef } from 'react';

export function useInView(options = { threshold: 0.1 }) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        // Optional: unobserve after revealing once
        // observer.unobserve(entry.target);
      } else {
        // We might want it to reverse or just stay true. 
        // For standard reveals, we keep it true. 
        // For continuous tracking, we can set it back to false.
        setIsInView(false);
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options.threshold, options.rootMargin]);

  return { ref, isInView };
}
