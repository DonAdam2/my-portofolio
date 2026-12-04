import { useEffect, useRef, useState } from 'react';

// becomes true once the element scrolls into view, and stays true
const useInView = ({ threshold = 0.12 } = {}) => {
  const ref = useRef(null),
    [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element || isInView) return;

    if (!('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [isInView, threshold]);

  return [ref, isInView];
};

export default useInView;
